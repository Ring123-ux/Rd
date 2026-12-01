const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");
const map = require("../world-map");
const root = path.join(__dirname, "..");
const owner = "a".repeat(32);

async function page(signed = false, settings = {}) {
  const dom = new JSDOM(
    fs.readFileSync(path.join(root, "world.html"), "utf8"),
    {
      url: "https://local.invalid/world.html",
      runScripts: "outside-only",
      pretendToBeVisual: true,
    },
  );
  const w = dom.window,
    calls = [],
    timers = [];
  let logged = signed,
    expiry = false,
    joined = false;
  let clock = 10000,
    raf,
    finishSync;
  const draws = [],
    cameraViews = [];
  w.Date.now = () => clock;
  const home = {
    owner: { id: owner, display_name: "本机测试" },
    mine: true,
    title: "测试小家",
    access: "friends",
    show_wardrobe: false,
    palette: "rose",
    outfit: "sage",
    hair: "brown",
    skin: "peach",
    lot: 0,
    neighborhood: 0,
    welcome: "",
  };
  let state = {
    room: "home:" + owner,
    x: 11,
    y: 14,
    home,
    visiting: home,
    houses: [home],
    neighborhood: 0,
    neighborhoods: 1,
    players: [
      {
        user: home.owner,
        x: 11,
        y: 14,
        outfit: "sage",
        hair: "brown",
        skin: "peach",
      },
    ],
  };
  w.HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  w.HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
    this.dispatchEvent(new w.Event("close"));
  };
  w.HTMLCanvasElement.prototype.getContext = () => ({ setTransform() {} });
  w.HTMLCanvasElement.prototype.getBoundingClientRect = () => ({
    left: 0,
    top: 0,
    width: 900,
    height: 600,
  });
  w.HTMLElement.prototype.setPointerCapture = function () {};
  w.requestAnimationFrame = (callback) => {
    raf = callback;
    return 1;
  };
  w.cancelAnimationFrame = () => {};
  w.setInterval = (callback, ms) => {
    timers.push({ callback, ms });
    return timers.length;
  };
  w.clearInterval = () => {};
  w.matchMedia = () => ({ matches: true });
  w.fetch = async (url, options = {}) => {
    const body = options.body ? JSON.parse(options.body) : undefined;
    calls.push({ url, body });
    let result = {},
      status = 200;
    if (url === "/api/bootstrap")
      result = {
        user: logged ? { id: owner, name: "local_owner", admin: false } : null,
        token: "test-token",
        test_entry: !!settings.testEntry,
        profiles: [],
        ephemeral_storage: true,
        features: { pixel_world: true,walkable_homes:!!settings.living },
      };
    else if (url === "/api/auth/login" || url === "/api/auth/play")
      logged = true;
    else if (url === "/api/social/world/bootstrap")
      result = { enrolled: joined };
    else if (url === "/api/social/world/join") {
      joined = true;
      result = state;
    } else if (url === "/api/social/world/sync") {
      if (settings.offline) throw new TypeError("Failed to fetch");
      if (expiry) {
        status = 401;
        result = { error: "请先登录。" };
      } else {
        [state.x, state.y] = body.target;
        state.players[0] = { ...state.players[0], x: state.x, y: state.y };
        result = state;
      }
    } else if (url === "/api/social/world/heartbeat") result = state;
    else if (url === "/api/social/world/enter") {
      state = {
        ...state,
        room: body.room,
        x: body.room === "city" ? 21 : 11,
        y: body.room === "city" ? 32 : 14,
      };
      state.players[0] = { ...state.players[0], x: state.x, y: state.y };
      result = state;
    } else if (url === "/api/social/world/settings") {
      Object.assign(home, body);
      result = home;
    } else if (url === "/api/social/world/room-save") {
      home.room_layout = body.layout;
      home.layout_revision = (home.layout_revision || 0) + 1;
      result = home;
    } else if (url === "/api/social/conversations")
      result = { conversations: [] };
    else if (url === "/api/social/member-settings") result = { ok: true };
    else throw Error("Unexpected request " + url);
    const snapshot = JSON.parse(JSON.stringify(result));
    if (url === "/api/social/world/sync" && settings.slow)
      await new Promise((resolve) => (finishSync = resolve));
    return {
      ok: status === 200,
      status,
      json: async () => snapshot,
    };
  };
  w.eval(fs.readFileSync(path.join(root, "world-room.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "mosslight-art.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-art.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-town-data.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-terrain.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-landscape.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-camera.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-collision.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-map.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-features.js"), "utf8"));
  w.DollTown.draw = (ctx, s, width, height, options) => {
    draws.push(s);
    cameraViews.push({ ...options.camera });
    return {
      ...map.projection(s, width, height, options.camera),
      hit: () => null,
    };
  };
  w.eval(fs.readFileSync(path.join(root, "world-motion.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-joystick.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-pets.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world.js"), "utf8"));
  const settle = async () => {
    for (let n = 0; n < 25; n++) await new Promise((r) => setImmediate(r));
  };
  await settle();
  const click = (id) => w.document.querySelector(id).click();
  return {
    w,
    calls,
    timers,
    click,
    settle,
    async advance(ms) {
      for (let t = 0; t < ms; t += 16) {
        clock += Math.min(16, ms - t);
        raf?.(clock);
      }
      await settle();
    },
    poll: () => timers[0].callback(true),
    self: () => draws.at(-1)?.players.find((p) => p.user.id === owner),
    camera: () => cameraViews.at(-1),
    resolveSync() {
      finishSync?.();
    },
    expire() {
      expiry = true;
      logged = false;
    },
    close() {
      dom.window.close();
    },
  };
}

test("pathfinder routes around houses, furniture and fountain without diagonal teleporting", () => {
  for (const [room, start, end] of [
    ["city", [21, 32], [8, 10]],
    ["home:x", [11, 14], [18, 5]],
  ]) {
    const result = map.path(room, start, end);
    assert.ok(result.length);
    let previous = start;
    for (const point of result) {
      assert.ok(map.walkable(room, ...point));
      assert.equal(
        Math.abs(point[0] - previous[0]) + Math.abs(point[1] - previous[1]),
        1,
      );
      previous = point;
    }
    assert.deepEqual(previous, end);
  }
  assert.deepEqual(map.path("home:x", [11, 14], [18, 3]), []);
  assert.equal(map.walkable("city", 37, 41), false);
});

test("web and native town share the exact isometric renderer", () => {
  assert.equal(
    fs.readFileSync(path.join(root, "world-map.js"), "utf8"),
    fs.readFileSync(
      path.join(root, "../mobile/wechat/services/world-map.js"),
      "utf8",
    ),
  );
});

test("the real model library filters six preview cards and returns the chosen furniture to the room draft", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    p.click("#settings");
    await p.settle();
    [...p.w.document.querySelectorAll("#dialog-body button")]
      .find((b) => b.textContent === "布置家具")
      .click();
    await p.settle();
    [...p.w.document.querySelectorAll(".editor-heading button")]
      .find((b) => b.textContent === "家具小集")
      .click();
    await p.settle();
    assert.equal(
      p.w.document.querySelectorAll(".furniture-cards>button").length,
      6,
    );
    [...p.w.document.querySelectorAll(".furniture-categories button")]
      .find((b) => b.textContent === "绿意")
      .click();
    await p.settle();
    assert.ok(
      p.w.document
        .querySelectorAll(".furniture-thumb")[0]
        .style.backgroundImage.includes("/assets/mosslight/"),
    );
    p.w.document.querySelector('[aria-label="添加窗边小雏菊"]').click();
    await p.settle();
    assert.equal(p.w.document.querySelector("#world-dialog").open, false);
    [...p.w.document.querySelectorAll(".editor-heading button")]
      .find((b) => b.textContent === "保存")
      .click();
    await p.settle();
    assert.equal(
      p.calls.find((c) => c.url.endsWith("/room-save")).body.layout.items.at(-1)
        .type,
      "flowers",
    );
  } finally {
    p.close();
  }
});

test("guest preview never enrolls users or claims fabricated online players", async () => {
  const p = await page();
  try {
    assert.equal(p.w.document.querySelector("#intro").hidden, false);
    p.click("#preview");
    p.click("#go-home");
    await p.settle();
    assert.equal(
      p.w.document.querySelector("#scene-name").textContent,
      "示意小家",
    );
    assert.match(
      p.w.document.querySelector("#presence").textContent,
      /示意.*未联网/,
    );
    assert.equal(p.w.document.querySelector("#storage-warning").hidden, true);
    assert.ok(!p.calls.some((c) => c.url.includes("/world/join")));
  } finally {
    p.close();
  }
});

test("logging in from wardrobe resumes the same-origin embedded workbench", async () => {
  const p = await page();
  try {
    p.click("#my-wardrobe");
    assert.equal(p.w.document.querySelector("#world-auth").open, true);
    p.w.document.querySelector("#auth-name").value = "local_owner";
    p.w.document.querySelector("#auth-password").value = "local-password-long";
    p.w.document
      .querySelector("#auth-form")
      .dispatchEvent(
        new p.w.Event("submit", { bubbles: true, cancelable: true }),
      );
    await p.settle();
    assert.equal(p.w.document.querySelector("#world-tools").open, true);
    assert.equal(
      p.w.document.querySelector("#tools-frame").getAttribute("src"),
      "workbench.html?entry=studio",
    );
    assert.equal(
      p.calls.filter((c) => c.url === "/api/social/world/join").length,
      1,
    );
    assert.equal(p.w.document.querySelector("#auth-password").value, "");
  } finally {
    p.close();
  }
});

test("a held pointer moves fractionally and release stops before the next cell", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    const b = p.w.document.querySelector('[data-move="up"]');
    b.dispatchEvent(
      new p.w.Event("pointerdown", { bubbles: true, cancelable: true }),
    );
    await p.advance(80);
    b.dispatchEvent(new p.w.Event("pointerup", { bubbles: true }));
    assert.ok(Math.abs(p.self().drawY - 13.5) < 1e-8);
    assert.equal(p.calls.filter((c) => c.url.endsWith("/sync")).length, 0);
    await p.advance(80);
    await p.poll();
    const calls = p.calls.filter((c) => c.url === "/api/social/world/sync");
    assert.equal(calls.length, 1);
    assert.ok(Math.abs(calls[0].body.target[1] - 13.5) < 1e-8);
    assert.equal(calls[0].body.motion_mode, "continuous-v1");
  } finally {
    p.close();
  }
});

test("settings persist actual privacy flags and palette rather than only changing local graphics", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    p.click("#settings");
    await p.settle();
    p.w.document.querySelector('[name="nickname"]').value = "新的账户昵称";
    p.w.document.querySelector('[name="access"]').value = "private";
    p.w.document.querySelector('[name="show_wardrobe"]').checked = false;
    p.w.document
      .querySelector(".settings-form")
      .dispatchEvent(new p.w.Event("submit", { cancelable: true }));
    await p.settle();
    const request = p.calls.find((c) => c.url === "/api/social/world/settings");
    assert.equal(request.body.title, "测试小家");
    assert.equal(
      p.calls.find((c) => c.url.endsWith("/member-settings")).body.nickname,
      "新的账户昵称",
    );
    assert.equal(
      p.w.document.querySelector("#account").textContent,
      "新的账户昵称",
    );
    assert.equal(request.body.access, "private");
    assert.equal(request.body.show_wardrobe, false);
  } finally {
    p.close();
  }
});

test("expired sessions clear private frames and presence before asking for sign-in", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    p.click("#my-wardrobe");
    await p.settle();
    p.w.document.querySelector("#world-tools").close();
    p.expire();
    const b = p.w.document.querySelector('[data-move="up"]');
    b.dispatchEvent(
      new p.w.Event("pointerdown", { bubbles: true, cancelable: true }),
    );
    b.dispatchEvent(new p.w.Event("pointerup", { bubbles: true }));
    await p.advance(160);
    await p.poll();
    await p.settle();
    assert.equal(
      p.w.document.querySelector("#tools-frame").getAttribute("src"),
      null,
    );
    assert.equal(p.w.document.querySelector("#world-auth").open, true);
    assert.match(p.w.document.querySelector("#presence").textContent, /示意/);
  } finally {
    p.close();
  }
});

test("closing workbench after its logout clears the previous owners town state", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    p.click("#my-wardrobe");
    await p.settle();
    p.expire();
    p.w.document.querySelector("#world-tools").close();
    await p.settle();
    assert.equal(
      p.w.document.querySelector("#tools-frame").getAttribute("src"),
      null,
    );
    assert.equal(p.w.document.querySelector("#intro").hidden, false);
    assert.match(p.w.document.querySelector("#presence").textContent, /示意/);
  } finally {
    p.close();
  }
});

test("restoring the page from browser cache resumes the town sync loop", async () => {
  const p = await page(true);
  try {
    p.w.dispatchEvent(new p.w.Event("pagehide"));
    const count = p.timers.length;
    const show = new p.w.Event("pageshow");
    Object.defineProperty(show, "persisted", { value: true });
    p.w.dispatchEvent(show);
    assert.equal(p.timers.length, count + 1);
    assert.equal(p.timers.at(-1).ms, 420);
  } finally {
    p.close();
  }
});

test("a delayed server response cannot freeze or rewind locally predicted walking", async () => {
  const p = await page(true, { slow: true });
  try {
    p.click("#join");
    await p.settle();
    const b = p.w.document.querySelector('[data-move="up"]');
    b.dispatchEvent(
      new p.w.Event("pointerdown", { bubbles: true, cancelable: true }),
    );
    await p.advance(160);
    const pending = p.poll();
    await p.settle();
    await p.advance(480);
    assert.ok(Math.abs(p.self().y - 10) < 1e-8);
    b.dispatchEvent(new p.w.Event("pointerup", { bubbles: true }));
    p.resolveSync();
    await pending;
    await p.advance(16);
    assert.ok(
      p.self().y <= 10 + 1e-8,
      "older acknowledged tile must not rewind the local avatar",
    );
    assert.equal(p.calls.filter((c) => c.url.endsWith("/sync")).length, 1);
  } finally {
    p.resolveSync();
    p.close();
  }
});

test("network failure leaves local walking active and prevents offline room changes", async () => {
  const p = await page(true, { offline: true });
  try {
    p.click("#join");
    await p.settle();
    await p.poll();
    assert.match(p.w.document.querySelector("#presence").textContent, /离线/);
    const b = p.w.document.querySelector('[data-move="left"]');
    b.dispatchEvent(
      new p.w.Event("pointerdown", { bubbles: true, cancelable: true }),
    );
    await p.advance(480);
    b.dispatchEvent(new p.w.Event("pointerup", { bubbles: true }));
    assert.ok(Math.abs(p.self().x - 8) < 1e-8);
    p.click("#go-city");
    await p.settle();
    assert.ok(!p.calls.some((c) => c.url.endsWith("/enter")));
    assert.equal(p.w.document.querySelector("#world-auth").open, false);
    p.click("#my-wardrobe");
    await p.settle();
    assert.equal(p.w.document.querySelector("#world-tools").open, false);
  } finally {
    p.close();
  }
});

test("nickname-only entry resumes the intended wardrobe without password or invitation", async () => {
  const p = await page(false, { testEntry: true });
  try {
    p.click("#my-wardrobe");
    assert.equal(p.w.document.querySelector("#auth-password").required, false);
    p.w.document.querySelector("#auth-nickname").value = "奶油棉花";
    p.w.document
      .querySelector("#auth-form")
      .dispatchEvent(new p.w.Event("submit", { cancelable: true }));
    await p.settle();
    const call = p.calls.find((c) => c.url === "/api/auth/play");
    assert.equal(call.body.nickname, "奶油棉花");
    assert.equal(p.w.document.querySelector("#world-tools").open, true);
    assert.equal(
      p.calls.filter((c) => c.url === "/api/social/world/join").length,
      1,
    );
  } finally {
    p.close();
  }
});
test("decoration saves a real layout and cancel never sends another save", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    p.click("#settings");
    await p.settle();
    [...p.w.document.querySelectorAll("#dialog-body button")]
      .find((b) => b.textContent === "布置家具")
      .click();
    await p.settle();
    [...p.w.document.querySelectorAll(".furniture-catalog button")]
      .find((b) => b.textContent.includes("龟背竹"))
      .click();
    await p.settle();
    [...p.w.document.querySelectorAll(".editor-heading button")]
      .find((b) => b.textContent === "保存")
      .click();
    await p.settle();
    const save = p.calls.find((c) => c.url.endsWith("/room-save"));
    assert.equal(
      save.body.layout.items.length,
      require("../world-room").initial().items.length + 1,
    );
    assert.equal(save.body.revision, 0);
    p.click("#settings");
    await p.settle();
    [...p.w.document.querySelectorAll("#dialog-body button")]
      .find((b) => b.textContent === "布置家具")
      .click();
    await p.settle();
    [...p.w.document.querySelectorAll(".editor-heading button")]
      .find((b) => b.textContent === "取消")
      .click();
    await p.settle();
    assert.equal(p.calls.filter((c) => c.url.endsWith("/room-save")).length, 1);
  } finally {
    p.close();
  }
});
test("isometric projection converts ground cells without losing coordinates", () => {
  for (const room of ["city", "home:test"]) {
    const g = map.projection({ room, x: 11, y: 14 }, 390, 500);
    for (const [x, y] of [
      [3, 3],
      [11, 14],
      [18, 6],
    ])
      assert.deepEqual(g.at(...g.project(x + 0.5, y + 0.5)), [x, y]);
  }
  const Room = require("../world-room"),
    layout = Room.initial();
  layout.items.find((i) => i.type === "wardrobe").x = 12;
  map.configure("home:moved", layout);
  assert.equal(map.walkable("home:moved", 12, 3), false);
  assert.equal(map.walkable("home:moved", 20, 3), true);
  assert.equal(
    fs.readFileSync(path.join(root, "world-room.js"), "utf8"),
    fs.readFileSync(
      path.join(root, "../mobile/wechat/services/world-room.js"),
      "utf8",
    ),
  );
});
const pointer = (w, target, type, x, y, id = 1) => {
  const e = new w.Event(type, { bubbles: true, cancelable: true });
  Object.assign(e, {
    clientX: x,
    clientY: y,
    pointerId: id,
    pointerType: "mouse",
    button: 0,
  });
  target.dispatchEvent(e);
};
test("web drag pans without walking or sending commands, including a drag back to the start", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    const canvas = p.w.document.querySelector("#town");
    canvas.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      width: 900,
      height: 600,
    });
    await p.advance(32);
    const before = JSON.stringify(p.self()),
      view = { ...p.camera() },
      requests = p.calls.length;
    pointer(p.w, canvas, "pointerdown", 400, 320);
    pointer(p.w, canvas, "pointermove", 470, 360);
    await p.advance(32);
    assert.notEqual(p.camera().cx, view.cx);
    pointer(p.w, canvas, "pointermove", 400, 320);
    pointer(p.w, canvas, "pointerup", 400, 320);
    await p.advance(32);
    assert.equal(JSON.stringify(p.self()), before);
    assert.equal(p.calls.length, requests);
  } finally {
    p.close();
  }
});
test("web wheel, reset and locate controls change only the local camera", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    const canvas = p.w.document.querySelector("#town");
    canvas.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      width: 900,
      height: 600,
    });
    await p.advance(32);
    const requests = p.calls.length;
    const e = new p.w.WheelEvent("wheel", {
      clientX: 500,
      clientY: 300,
      deltaY: -220,
      cancelable: true,
    });
    canvas.dispatchEvent(e);
    await p.advance(32);
    assert.ok(e.defaultPrevented);
    assert.ok(p.camera().zoom > 1);
    p.click("#camera-reset");
    await p.advance(32);
    assert.equal(p.camera().zoom, 1);
    p.click("#camera-locate");
    await p.advance(32);
    const view = { ...p.camera() };
    const up = p.w.document.querySelector("[data-move=up]");
    up.dispatchEvent(new p.w.Event("pointerdown"));
    up.dispatchEvent(new p.w.Event("pointerup"));
    await p.advance(160);
    assert.deepEqual(p.camera(), view);
    assert.equal(p.calls.length, requests);
  } finally {
    p.close();
  }
});
test("web two-touch zoom and finger handoff never become a map action", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    const canvas = p.w.document.querySelector("#town");
    canvas.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      width: 900,
      height: 600,
    });
    await p.advance(32);
    const before = JSON.stringify(p.self()),
      requests = p.calls.length;
    const finger = (type, x, y, id) => {
      const e = new p.w.Event(type, { bubbles: true, cancelable: true });
      Object.assign(e, {
        clientX: x,
        clientY: y,
        pointerId: id,
        pointerType: "touch",
        button: 0,
      });
      canvas.dispatchEvent(e);
    };
    finger("pointerdown", 300, 300, 1);
    finger("pointerdown", 400, 300, 2);
    finger("pointermove", 250, 300, 1);
    finger("pointermove", 450, 300, 2);
    await p.advance(32);
    assert.equal(p.camera().zoom, 2);
    finger("pointerup", 450, 300, 2);
    finger("pointermove", 260, 320, 1);
    finger("pointerup", 260, 320, 1);
    await p.advance(32);
    assert.equal(JSON.stringify(p.self()), before);
    assert.equal(p.calls.length, requests);
  } finally {
    p.close();
  }
});
test("web joystick steers locally, clamps the thumb, and releases even outside its base", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    const s = p.w.document.querySelector("#joystick");
    s.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      width: 100,
      height: 100,
    });
    await p.advance(32);
    const before = p.self();
    pointer(p.w, s, "pointerdown", 50, 50);
    pointer(p.w, s, "pointermove", 140, 50);
    await p.advance(800);
    assert.ok(p.self().x > before.x);
    assert.ok(s.classList.contains("engaged"));
    assert.equal(p.calls.filter((c) => c.url.endsWith("/sync")).length, 0);
    pointer(p.w, s, "pointerup", 180, 40);
    await p.advance(500);
    const stopped = JSON.stringify(p.self());
    await p.advance(1000);
    assert.equal(JSON.stringify(p.self()), stopped);
    assert.equal(s.style.getPropertyValue("--stick-x"), "0px");
  } finally {
    p.close();
  }
});
test("web joystick ignores a second finger and cancels on interruption or opening a dialog", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    const s = p.w.document.querySelector("#joystick");
    s.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      width: 100,
      height: 100,
    });
    pointer(p.w, s, "pointerdown", 90, 50, 1);
    pointer(p.w, s, "pointerdown", 50, 5, 2);
    pointer(p.w, s, "pointerup", 50, 5, 2);
    assert.ok(s.classList.contains("engaged"));
    pointer(p.w, s, "pointercancel", 90, 50, 1);
    assert.equal(s.classList.contains("engaged"), false);
    pointer(p.w, s, "pointerdown", 90, 50, 3);
    p.click("#settings");
    await p.settle();
    assert.equal(s.classList.contains("engaged"), false);
    await p.advance(500);
    const stopped = JSON.stringify(p.self());
    await p.advance(800);
    assert.equal(JSON.stringify(p.self()), stopped);
  } finally {
    p.close();
  }
});
test("town guide pages stay compact and viewing a place does not teleport the player", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    p.click("#go-city");
    await p.settle();
    await p.advance(32);
    const before = JSON.stringify(p.self());
    p.click("#camera-places");
    assert.equal(p.w.document.querySelectorAll(".town-place-row").length, 4);
    const park = [...p.w.document.querySelectorAll(".town-place-row")].find(
      (row) => row.textContent.includes("风铃公园"),
    );
    [...park.querySelectorAll("button")]
      .find((b) => b.textContent === "查看")
      .click();
    await p.settle();
    await p.advance(32);
    assert.ok(p.camera().zoom > 1);
    assert.equal(JSON.stringify(p.self()), before);
    p.click("#camera-places");
    [...p.w.document.querySelectorAll(".town-place-row")]
      .find((row) => row.textContent.includes("风铃公园"))
      .querySelector(".primary")
      .click();
    await p.settle();
    await p.advance(160 * 140);
    assert.equal(
      p.w.document.querySelector("#dialog-title").textContent,
      "风铃公园",
    );
  } finally {
    p.close();
  }
});
test('entering town focuses self once, while subsequent walking and sync preserve a panned camera',async()=>{
 const p=await page(true);try{
  p.click('#join');await p.settle();p.click('#go-city');await p.settle();await p.advance(32);
  assert.ok(p.camera().zoom>=6);assert.equal(p.camera().cx,21-32);assert.equal(p.camera().cy,(21+32)/2);
  const canvas=p.w.document.querySelector('#town');pointer(p.w,canvas,'pointerdown',400,300);pointer(p.w,canvas,'pointermove',460,340);pointer(p.w,canvas,'pointerup',460,340);await p.advance(16);
  const view={...p.camera()};const b=p.w.document.querySelector('[data-move="left"]');b.dispatchEvent(new p.w.Event('pointerdown',{bubbles:true,cancelable:true}));await p.advance(160);b.dispatchEvent(new p.w.Event('pointerup',{bubbles:true}));await p.poll();await p.advance(16);assert.deepEqual(p.camera(),view);
  p.click('#go-home');await p.settle();p.click('#go-city');await p.settle();await p.advance(16);assert.equal(p.camera().cx,-11);
 }finally{p.close();}
});

test('returning home uses the original game surface and decoration changes mode without creating a second room',async()=>{
 const p=await page(true,{living:true});try{p.click('#join');await p.settle();const frame=p.w.document.querySelector('#cottage-frame'),src=frame.getAttribute('src');assert.equal(frame.parentElement.id,'game');assert.match(src,/live=1&owner=/);assert.ok(p.w.document.querySelector('#game').classList.contains('home-live'));assert.equal(p.w.document.querySelector('#world-cottage'),null);const messages=[];frame.contentWindow.postMessage=m=>messages.push(m);p.w.dispatchEvent(new p.w.MessageEvent('message',{source:frame.contentWindow,origin:'https://local.invalid',data:{type:'dollfit:cottage-ready'}}));p.click('#my-cottage');await p.settle();assert.equal(frame.getAttribute('src'),src);assert.ok(messages.some(m=>m.type==='dollfit:house-command'&&m.command==='edit'));assert.equal(p.w.document.querySelector('dialog[open]'),null);}finally{p.close();}
});
