const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");

const root = path.join(__dirname, "..");
const user = { id: "a".repeat(32), name: "reader" };
const look = {
  id: 9,
  author: { ...user, display_name: "真实娃友" },
  text: "春日小裙子",
  photos: ["/api/social/photo/9/0"],
  saved: false,
  liked: false,
  likes: 2,
  look: { source: "real", model: "17cm", style: "森系", allow_reference: true },
};
const maker = {
  user: { id: "b".repeat(32), display_name: "棉花手作" },
  style: "森系",
  availability: "open",
  portfolio: [],
  reviews: [],
};

async function page(options = {}) {
  const dom = new JSDOM(
    fs.readFileSync(path.join(root, "atelier.html"), "utf8"),
    {
      url: "https://local.invalid/atelier.html" + (options.search || ""),
      runScripts: "outside-only",
      pretendToBeVisual: true,
    },
  );
  const w = dom.window,
    calls = [],
    observers = [],
    media = new Map();
  const state = {
    loggedIn: Boolean(options.loggedIn),
    failList: false,
    delayFeed: null,
  };
  w.HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  w.HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new w.Event("close"));
  };
  w.scrollTo = () => {};
  w.matchMedia = (query) => {
    if (!media.has(query))
      media.set(query, {
        matches: query.includes("reduced-motion")
          ? Boolean(options.reduced)
          : Boolean(options.fine),
        listeners: [],
        addEventListener(type, fn) {
          this.listeners.push(fn);
        },
      });
    return media.get(query);
  };
  if (options.observer) {
    const baseStyle = w.getComputedStyle.bind(w);
    w.getComputedStyle = (el) =>
      el.id === "studio-cards"
        ? { gridTemplateColumns: "300px 300px 300px" }
        : baseStyle(el);
    w.HTMLElement.prototype.getBoundingClientRect = () => ({
      top: options.firstVisible ? 100 : 1000,
      bottom: options.firstVisible ? 600 : 1500,
      left: 0,
      right: 300,
      width: 300,
      height: 500,
    });
    w.IntersectionObserver = class {
      constructor(callback, settings) {
        this.callback = callback;
        this.settings = settings;
        this.targets = new Set();
        observers.push(this);
      }
      observe(el) {
        this.targets.add(el);
      }
      unobserve(el) {
        this.targets.delete(el);
      }
      disconnect() {
        this.targets.clear();
      }
    };
  }
  const bootstrap = () => ({
    user: state.loggedIn ? user : null,
    token: state.loggedIn ? "member-csrf" : "guest-csrf",
    invitation_required: true,
    ephemeral_storage: true,
    profiles: [{ id: "c".repeat(32), name: "草莓" }],
    measurement_fields: [],
  });
  w.fetch = async (url, init = {}) => {
    const payload = init.body && JSON.parse(init.body);
    calls.push({
      url,
      method: init.method || "GET",
      body: payload,
      headers: init.headers,
    });
    let status = 200,
      data;
    if (url === "/api/bootstrap") {
      if (options.cold) return new Promise(() => {});
      data = bootstrap();
    } else if (url.startsWith("/api/auth/")) {
      if (url.endsWith("/register") && payload.invite_code !== "valid-invite") {
        status = 400;
        data = { error: "邀请码无效，请向网站管理员获取。" };
      } else {
        state.loggedIn = true;
        data = { user };
      }
    } else if (!state.loggedIn) {
      status = 401;
      data = { error: "请先登录。" };
    } else if (url.startsWith("/api/social/feed")) {
      if (state.delayFeed)
        await new Promise((resolve) => {
          state.releaseFeed = resolve;
        });
      if (state.failList) {
        status = 503;
        data = { error: "服务暂时不可用" };
      } else if (url.includes("before="))
        data = { posts: [{ ...look, id: 7 }], next: null };
      else data = { posts: [look], next: 8 };
    } else if (url.includes("/studio/makers")) data = { makers: [maker] };
    else if (url.includes("/studio/dolls")) data = { dolls: [] };
    else if (url.includes("/groups")) data = { groups: [] };
    else if (url.includes("/member/")) data = { posts: [] };
    else if (url.includes("/look/")) data = look;
    else data = { ok: true };
    return { ok: status < 400, status, json: async () => data };
  };
  for (const name of ["studio-ui.js", "atelier-preview.js", "atelier.js"])
    w.eval(fs.readFileSync(path.join(root, name), "utf8"));
  if (options.motion)
    w.eval(fs.readFileSync(path.join(root, "atelier-motion.js"), "utf8"));
  const settle = () => new Promise((resolve) => setTimeout(resolve, 25));
  await settle();
  return { w, calls, state, media, observers, settle, close: () => w.close() };
}

function click(w, selector) {
  w.document.querySelector(selector).click();
}
function submit(w, selector) {
  w.document
    .querySelector(selector)
    .dispatchEvent(new w.Event("submit", { cancelable: true }));
}
function credentials(w) {
  w.document.querySelector("#auth-username").value = "reader";
  w.document.querySelector("#auth-password").value = "test-password-long";
}

test("guest first paint has readonly illustrations even while the server is cold", async () => {
  const p = await page({ cold: true, search: "?section=looks" });
  try {
    assert.equal(p.w.document.querySelectorAll(".studio-tile").length, 3);
    assert.equal(p.w.document.querySelector("#studio-content").hidden, false);
    assert.ok(
      p.w.document
        .querySelector("#hero-stats")
        .textContent.includes("风格示例"),
    );
    assert.equal(
      p.calls.filter((call) => call.url.startsWith("/api/social/")).length,
      0,
    );
    click(p.w, "#new-look");
    await p.settle();
    assert.ok(p.w.document.querySelector("#studio-auth").open);
    assert.equal(p.w.document.querySelector("#new-look").disabled, false);
  } finally {
    p.close();
  }
});

test("guest details and mutation controls do not send sample IDs to private APIs", async () => {
  const p = await page({ search: "?section=looks" });
  try {
    const card = p.w.document.querySelector(".studio-tile");
    [...card.querySelectorAll("button")]
      .find((el) => el.textContent === "查看穿搭")
      .click();
    await p.settle();
    assert.ok(p.w.document.querySelector("#studio-detail").open);
    assert.ok(
      p.w.document
        .querySelector("#detail-content")
        .textContent.includes("功能示意"),
    );
    click(p.w, '[data-close="studio-detail"]');
    [...card.querySelectorAll("button")]
      .find((el) => el.textContent === "收藏")
      .click();
    await p.settle();
    assert.ok(p.w.document.querySelector("#studio-auth").open);
    assert.equal(p.calls.filter((call) => call.method === "POST").length, 0);
    assert.equal(
      p.calls.filter((call) => call.url.includes("/studio/look/preview"))
        .length,
      0,
    );
    assert.ok(
      [...p.w.document.querySelectorAll(".studio-tile img")].every(
        (img) => img.alt.length > 8,
      ),
    );
  } finally {
    p.close();
  }
});

test("modal login preserves filters and the original route, then resumes sharing", async () => {
  const p = await page({ search: "?section=looks#studio-content" });
  try {
    p.w.document.querySelector("[name=brand]").value = "自制";
    click(p.w, "#new-look");
    await p.settle();
    credentials(p.w);
    submit(p.w, "#auth-form");
    await p.settle();
    await p.settle();
    assert.equal(p.w.document.querySelector("#studio-auth").open, false);
    assert.ok(p.w.document.querySelector("#studio-editor").open);
    assert.equal(p.w.document.querySelector("[name=brand]").value, "自制");
    assert.equal(p.w.location.hash, "#studio-content");
    assert.ok(p.w.location.search.includes("section=looks"));
    const login = p.calls.find((call) => call.url === "/api/auth/login");
    assert.deepEqual(Object.keys(login.body).sort(), [
      "invite_code",
      "password",
      "username",
    ]);
    assert.equal(login.headers["X-DollFit-Token"], "guest-csrf");
    assert.ok(p.calls.some((call) => call.url.includes("social/feed?brand=")));
  } finally {
    p.close();
  }
});

test("registration explains invitation source, retains errors, and uses the existing endpoint", async () => {
  const p = await page();
  try {
    click(p.w, "#header-account");
    click(p.w, "[data-auth-mode=register]");
    credentials(p.w);
    assert.equal(p.w.document.querySelector("#auth-invite").required, true);
    assert.ok(
      p.w.document
        .querySelector("#invite-help")
        .textContent.includes("网站管理员"),
    );
    p.w.document.querySelector("#auth-invite").value = "wrong";
    submit(p.w, "#auth-form");
    await p.settle();
    assert.ok(p.w.document.querySelector("#studio-auth").open);
    assert.ok(
      p.w.document
        .querySelector("#auth-error")
        .textContent.includes("邀请码无效"),
    );
    assert.equal(p.w.document.querySelector("#auth-submit").disabled, false);
    p.w.document.querySelector("#auth-invite").value = "valid-invite";
    submit(p.w, "#auth-form");
    await p.settle();
    assert.equal(p.w.document.querySelector("#studio-auth").open, false);
    assert.equal(p.w.document.querySelector("#auth-password").value, "");
    assert.equal(
      p.calls.filter((call) => call.url === "/api/auth/register").length,
      2,
    );
  } finally {
    p.close();
  }
});

test("failures expose a retry control and pagination still sends the server cursor", async () => {
  const p = await page({ loggedIn: true, search: "?section=looks" });
  try {
    click(p.w, "#studio-more");
    await p.settle();
    assert.ok(p.calls.some((call) => call.url.includes("before=8")));
    assert.equal(p.w.document.querySelectorAll(".studio-tile").length, 2);
    p.state.failList = true;
    submit(p.w, "#studio-filters");
    await p.settle();
    assert.ok(
      p.w.document
        .querySelector(".studio-empty")
        .textContent.includes("暂时不可用"),
    );
    assert.equal(p.w.document.querySelector("#studio-retry").hidden, false);
    p.state.failList = false;
    click(p.w, "#studio-retry");
    await p.settle();
    assert.equal(p.w.document.querySelectorAll(".studio-tile").length, 1);
  } finally {
    p.close();
  }
});

test("a late response cannot replace the newly selected board", async () => {
  const p = await page({ loggedIn: true });
  try {
    p.state.delayFeed = true;
    click(p.w, ".studio-tabs [data-section=looks]");
    await p.settle();
    click(p.w, ".studio-tabs [data-section=makers]");
    await p.settle();
    p.state.releaseFeed();
    await p.settle();
    assert.equal(
      p.w.document.querySelector("#section-title").textContent,
      "手作工作室",
    );
    assert.ok(
      p.w.document
        .querySelector("#studio-cards")
        .textContent.includes("棉花手作"),
    );
    assert.equal(
      p.w.document
        .querySelector(".studio-tabs [data-section=makers]")
        .getAttribute("aria-pressed"),
      "true",
    );
  } finally {
    p.close();
  }
});

test("session expiry clears private content and asks for login without retrying a mutation", async () => {
  const p = await page({ loggedIn: true, search: "?section=looks" });
  try {
    p.state.loggedIn = false;
    [...p.w.document.querySelector(".studio-tile").querySelectorAll("button")]
      .find((el) => el.textContent === "收藏")
      .click();
    await p.settle();
    assert.ok(p.w.document.querySelector("#studio-auth").open);
    assert.equal(
      p.calls.filter((call) => call.url.endsWith("/save-look")).length,
      1,
    );
    assert.ok(
      p.w.document
        .querySelector("#content-source")
        .textContent.includes("风格示例"),
    );
    assert.ok(
      !p.w.document
        .querySelector("#studio-cards")
        .textContent.includes("真实娃友"),
    );
  } finally {
    p.close();
  }
});

test("return targets are same-origin allowlisted and API calls never use tripo_base", async () => {
  const p = await page({
    search: "?next=https%3A%2F%2Fevil.invalid%2Fatelier.html",
  });
  try {
    click(p.w, "#header-account");
    credentials(p.w);
    submit(p.w, "#auth-form");
    await p.settle();
    assert.equal(p.w.location.origin, "https://local.invalid");
    assert.ok(p.calls.every((call) => call.url.startsWith("/api/")));
  } finally {
    p.close();
  }
});

test("touch and reduced-motion keep content visible and disable pointer decoration", async () => {
  for (const settings of [{ fine: false }, { fine: true, reduced: true }]) {
    const p = await page({ ...settings, motion: true });
    try {
      const event = new p.w.MouseEvent("pointermove", {
        bubbles: true,
        clientX: 200,
        clientY: 200,
      });
      Object.defineProperty(event, "pointerType", { value: "touch" });
      p.w.document.body.dispatchEvent(event);
      await p.settle();
      assert.equal(p.w.document.querySelectorAll(".reveal-pending").length, 0);
      assert.equal(
        p.w.document.body.classList.contains("has-custom-cursor"),
        false,
      );
      assert.equal(
        p.w.document.querySelector(".magnetic-shell").style.transform,
        "",
      );
      assert.equal(p.w.document.querySelectorAll(".spotlight-ready").length, 0);
    } finally {
      p.close();
    }
  }
});

test("reveal uses the 15 percent threshold, 80ms group stagger and once-only IDs", async () => {
  const p = await page({
    fine: true,
    motion: true,
    observer: true,
    search: "?section=looks",
  });
  try {
    const observer = p.observers[0];
    assert.equal(observer.settings.threshold, 0.15);
    const wrappers = [...p.w.document.querySelectorAll(".tile-reveal")];
    assert.equal(wrappers[1].style.getPropertyValue("--reveal-delay"), "80ms");
    observer.callback(
      wrappers.map((target) => ({
        target,
        isIntersecting: true,
        intersectionRatio: 0.15,
      })),
    );
    assert.equal(p.w.document.querySelectorAll(".reveal-pending").length, 0);
    submit(p.w, "#studio-filters");
    await p.settle();
    assert.equal(p.w.document.querySelectorAll(".reveal-pending").length, 0);
  } finally {
    p.close();
  }
});

test("text and action palette meets WCAG 4.5:1 and costume covers use contain", () => {
  const luminance = (hex) =>
    hex
      .match(/[a-f\d]{2}/gi)
      .map((pair) => parseInt(pair, 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
      .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => {
    const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (values[0] + 0.05) / (values[1] + 0.05);
  };
  for (const [text, bg] of [
    ["#684c59", "#fffdf9"],
    ["#735e62", "#fffdf9"],
    ["#735e62", "#f4dfdf"],
    ["#ffffff", "#995e79"],
    ["#526044", "#edf0e2"],
    ["#79505e", "#f5e5e8"],
    ["#76666b", "#fffdf9"],
  ])
    assert.ok(ratio(text, bg) >= 4.5, text + " on " + bg);
  const css = fs.readFileSync(path.join(root, "atelier.css"), "utf8");
  assert.match(css, /aspect-ratio:\s*3\s*\/\s*4/);
  assert.match(css, /object-fit:\s*contain/);
  assert.match(css, /font-display:\s*swap/);
  assert.match(css, /prefers-reduced-motion/);
});

test("failed cover retries remain usable and never nest a button inside the cover button", async () => {
  const p = await page({ search: "?section=looks" });
  try {
    const image = p.w.document.querySelector(".studio-tile img");
    const cover = image.parentElement;
    image.dispatchEvent(new p.w.Event("error"));
    assert.equal(cover.hidden, true);
    assert.equal(p.w.document.querySelectorAll("button button").length, 0);
    assert.equal(p.w.document.querySelectorAll(".media-fallback").length, 1);
    click(p.w, ".media-fallback button");
    await p.settle();
    assert.equal(cover.hidden, false);
    assert.equal(p.w.document.querySelector("#studio-detail").open, false);
    image.dispatchEvent(new p.w.Event("error"));
    assert.equal(p.w.document.querySelectorAll(".media-fallback").length, 1);
  } finally {
    p.close();
  }
});

test('first-paint visible cards do not wait invisibly for the reveal threshold',async()=>{
  const p=await page({fine:true,motion:true,observer:true,firstVisible:true});
  try {
    assert.ok(p.w.document.querySelectorAll('.studio-tile').length>0);
    assert.equal(p.w.document.querySelectorAll('.reveal-pending').length,0);
  }finally{p.close();}
});

test('keyboard Escape closes the menu without reopening on focus return',async()=>{
  const p=await page({motion:true});
  try {
    const toggle=p.w.document.querySelector('#explore-toggle'),menu=p.w.document.querySelector('#explore-menu');
    toggle.dispatchEvent(new p.w.KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}));await p.settle();
    assert.equal(toggle.getAttribute('aria-expanded'),'true');
    const first=menu.querySelector('a');assert.equal(p.w.document.activeElement,first);
    first.dispatchEvent(new p.w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));await p.settle();
    assert.equal(toggle.getAttribute('aria-expanded'),'false');
    assert.equal(p.w.document.activeElement,toggle);
    assert.ok([...menu.querySelectorAll('a')].every(link=>link.tabIndex===-1));
  }finally{p.close();}
});
