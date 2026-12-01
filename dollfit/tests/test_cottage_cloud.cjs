const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path");
const { JSDOM } = require("jsdom");
const root = path.join(__dirname, ".."),
  owner = "a".repeat(32);
const sample = () =>
  JSON.parse(fs.readFileSync(path.join(root, "cottage-catalog.json"), "utf8"))
    .defaults.blank;
async function page(options = {}) {
  const dom = new JSDOM(
    fs.readFileSync(path.join(root, "cottage.html"), "utf8"),
    {
      url:
        "https://test.invalid/cottage.html" +
        (options.live ? "?live=1&client=" + owner : ""),
      runScripts: "outside-only",
      pretendToBeVisual: true,
    },
  );
  const w = dom.window,
    calls = [];
  let revision = 0,
    mode = options.mode || "",
    finish;
  let record = {
    mine: !options.readonly,
    owner_id: owner,
    revision,
    design: sample(),
    slots: [],
    pet: {
      name: "奶糖",
      enabled: true,
      follow: true,
      coat: "honey",
      interactions: 0,
      feeds: 0,
    },
    photos: [],
  };
  w.setInterval = () => 0;
  if (options.draft) {
    let stored = JSON.parse(JSON.stringify(options.draft));
    const database = {
      transaction() {
        return {
          objectStore() {
            return {
              get(key) {
                assert.equal(key, owner + ":" + owner);
                const req = {};
                setImmediate(() => {
                  req.result = stored;
                  req.onsuccess();
                });
                return req;
              },
              put(value, key) {
                assert.equal(key, owner + ":" + owner);
                stored = JSON.parse(JSON.stringify(value));
              },
            };
          },
        };
      },
    };
    w.indexedDB = {
      open() {
        const req = { result: database };
        setImmediate(() => req.onsuccess());
        return req;
      },
    };
  }
  w.fetch = async (url, request = {}) => {
    const body = request.body && JSON.parse(request.body);
    calls.push({ url, body, headers: request.headers });
    let out = {},
      status = 200;
    if (url === "/api/bootstrap")
      out = { user: { id: owner }, token: "test-csrf", test_entry: true };
    else if (url === "/api/social/world/bootstrap") out = { enrolled: true };
    else if (url === "/api/social/world/cottage/" + owner) out = record;
    else if (url === "/api/social/world/house-sync")
      out = {
        revision,
        players: [],
        position: { x: 1, y: 0.045, z: 1, level: 0 },
      };
    else if (url === "/api/social/world/cottage-save") {
      if (mode === "offline") throw TypeError("network offline");
      if (mode === "conflict") {
        status = 409;
        out = { error: "小家已在其他窗口更新。" };
      } else {
        if (mode === "hold") {
          mode = "";
          await new Promise((r) => (finish = r));
        }
        assert.equal(body.revision, revision);
        revision++;
        record = {
          ...record,
          revision,
          design: body.design,
          slots: body.slots,
        };
        out = { revision, summary: {} };
      }
    } else throw Error("Unexpected " + url);
    return {
      ok: status === 200,
      status,
      json: async () => JSON.parse(JSON.stringify(out)),
    };
  };
  w.eval(fs.readFileSync(path.join(root, "cottage-cloud.js"), "utf8"));
  const settle = async () => {
    for (let i = 0; i < 20; i++) await new Promise((r) => setImmediate(r));
  };
  await settle();
  let current = JSON.parse(JSON.stringify(w.DollCottage.initial || sample()));
  await w.DollCottage.ready({
    getState: () => JSON.parse(JSON.stringify(current)),
    pet() {},
    applyPet() {},
  });
  return {
    w,
    calls,
    settle,
    close: () => dom.window.close(),
    design: (d) => (current = d),
    mode: (v) => (mode = v),
    finish: () => finish?.(),
  };
}
test("account bridge saves immutable in-flight data then the newest edit with the acknowledged revision", async () => {
  const p = await page({ mode: "hold" });
  try {
    const a = sample();
    a.name = "第一份";
    const pending = p.w.DollCottage.save(a);
    await p.settle();
    const b = sample();
    b.name = "第二份";
    await p.w.DollCottage.save(b);
    a.name = "不可污染已提交请求";
    p.finish();
    await pending;
    await p.settle();
    const saves = p.calls.filter((c) => c.url.endsWith("cottage-save"));
    assert.equal(saves.length, 2);
    assert.equal(saves[0].body.design.name, "第一份");
    assert.equal(saves[1].body.design.name, "第二份");
    assert.equal(saves[1].body.revision, 1);
    assert.equal(saves[1].body.owner_id, owner);
    assert.match(
      p.w.document.querySelector("#save-status").textContent,
      /已保存/,
    );
  } finally {
    p.close();
  }
});
test("network retry reuses the same idempotency key and payload instead of overwriting a later draft", async () => {
  const p = await page({ mode: "offline" });
  try {
    const d = sample();
    d.name = "离线草稿";
    await p.w.DollCottage.save(d);
    assert.match(
      p.w.document.querySelector("#save-status").textContent,
      /尚未同步/,
    );
    p.mode("");
    p.w.dispatchEvent(new p.w.Event("online"));
    await p.settle();
    const saves = p.calls.filter((c) => c.url.endsWith("cottage-save"));
    assert.equal(saves.length, 2);
    assert.equal(
      saves[0].headers["Idempotency-Key"],
      saves[1].headers["Idempotency-Key"],
    );
    assert.deepEqual(saves[0].body, saves[1].body);
    assert.match(
      p.w.document.querySelector("#save-status").textContent,
      /已保存/,
    );
  } finally {
    p.close();
  }
});
test("visitor views cannot save or see private album and wardrobe actions", async () => {
  const p = await page({ readonly: true });
  try {
    await p.w.DollCottage.save(sample());
    assert.ok(p.w.document.body.classList.contains("cottage-readonly"));
    assert.ok(p.w.document.querySelector("#cloud-album").hidden);
    assert.ok(p.w.document.querySelector("#cloud-wardrobe").hidden);
    assert.equal(p.calls.filter((c) => c.body).length, 0);
  } finally {
    p.close();
  }
});
test("revision conflicts retain the draft and never silently retry over the remote house", async () => {
  const p = await page({ mode: "conflict" });
  try {
    await p.w.DollCottage.save(sample());
    const count = p.calls.length;
    p.mode("");
    p.w.dispatchEvent(new p.w.Event("online"));
    await p.settle();
    assert.equal(p.calls.length, count);
    assert.match(
      p.w.document.querySelector("#cloud-notice").textContent,
      /导出/,
    );
    assert.match(
      p.w.document.querySelector("#save-status").textContent,
      /请先导出草稿/,
    );
  } finally {
    p.close();
  }
});
test("six account slots use the account save queue and never browser shared localStorage", async () => {
  const p = await page();
  try {
    const slots = [sample(), null, sample()];
    p.w.DollCottage.storage.setItem(
      "mosslight.slots.v2",
      JSON.stringify(slots),
    );
    await p.settle();
    assert.equal(
      JSON.parse(p.w.DollCottage.storage.getItem("mosslight.slots.v2")).length,
      3,
    );
    assert.equal(p.w.localStorage.length, 0);
    assert.equal(
      p.calls.find((c) => c.url.endsWith("cottage-save")).body.slots.length,
      3,
    );
  } finally {
    p.close();
  }
});

test("furniture pagination stays outside the clipped grid and keeps six visible cards", async () => {
  const p = await page();
  try {
    const grid = p.w.document.querySelector("#catalog-grid");
    for (let i = 0; i < 14; i++) {
      const card = p.w.document.createElement("button");
      card.textContent = "家具 " + i;
      grid.append(card);
    }
    await p.settle();
    const pager = grid.nextElementSibling;
    assert.ok(pager.classList.contains("cottage-pager"));
    assert.equal(grid.querySelector(".cottage-pager"), null);
    assert.equal([...grid.children].filter((e) => !e.hidden).length, 6);
    pager.lastElementChild.click();
    assert.equal(pager.querySelector("span").textContent, "2 / 3");
    assert.equal(
      [...grid.children].filter((e) => !e.hidden)[0].textContent,
      "家具 6",
    );
  } finally {
    p.close();
  }
});
test("unavailable browser draft storage gives an explicit export instruction on network failure", async () => {
  const p = await page({ mode: "offline" });
  try {
    await p.w.DollCottage.save(sample());
    assert.match(
      p.w.document.querySelector("#cloud-notice").textContent,
      /浏览器未提供本机存储/,
    );
    assert.equal(p.w.document.querySelector("#cloud-export").hidden, false);
  } finally {
    p.close();
  }
});

test("same-revision offline draft recovers its actual design and auto-saves after reopening", async () => {
  const design = sample();
  design.name = "窗边的小家";
  const p = await page({
    draft: { design, slots: [design], revision: 0, dirty: true },
  });
  try {
    const save = p.calls.find((c) => c.url.endsWith("cottage-save"));
    assert.equal(save.body.design.name, "窗边的小家");
    assert.equal(save.body.slots[0].name, "窗边的小家");
    assert.match(
      p.w.document.querySelector("#save-status").textContent,
      /已保存/,
    );
  } finally {
    p.close();
  }
});
test("older offline draft remains exportable and cannot be reported as saved over a newer house", async () => {
  const design = sample();
  design.name = "旧窗口的草稿";
  const p = await page({
    draft: { design, slots: [], revision: 99, dirty: true },
  });
  try {
    assert.equal(
      p.calls.filter((c) => c.url.endsWith("cottage-save")).length,
      0,
    );
    assert.notEqual(p.w.DollCottage.initial.name, "旧窗口的草稿");
    assert.match(
      p.w.document.querySelector("#save-status").textContent,
      /请先导出本机草稿/,
    );
    assert.equal(p.w.document.querySelector("#cloud-export").hidden, false);
  } finally {
    p.close();
  }
});

test("short live-home viewports page three furniture cards and retain a reachable pager", async () => {
  const p = await page({ live: true });
  try {
    Object.defineProperty(p.w, "innerHeight", {
      value: 420,
      configurable: true,
    });
    const grid = p.w.document.querySelector("#catalog-grid");
    for (let i = 0; i < 10; i++) {
      const b = p.w.document.createElement("button");
      b.textContent = String(i);
      grid.append(b);
    }
    p.w.dispatchEvent(new p.w.Event("resize"));
    await p.settle();
    assert.equal([...grid.children].filter((e) => !e.hidden).length, 3);
    assert.equal(
      grid.nextElementSibling.querySelector("span").textContent,
      "1 / 4",
    );
    grid.nextElementSibling.lastElementChild.click();
    assert.equal([...grid.children].find((e) => !e.hidden).textContent, "3");
  } finally {
    p.close();
  }
});
