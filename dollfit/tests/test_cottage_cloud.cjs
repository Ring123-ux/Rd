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
  w.eval(fs.readFileSync(path.join(root, "decor-strip.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "cottage-cloud.js"), "utf8"));
  const settle = async () => {
    for (let i = 0; i < 20; i++) await new Promise((r) => setImmediate(r));
  };
  await settle();
  if (options.modeButton) {
    const life = w.document.createElement("nav"),
      b = w.document.createElement("button");
    life.id = "house-life-tools";
    life.append(b);
    w.document.body.append(life);
    options.modeButton(b, w);
  }
  let current = JSON.parse(JSON.stringify(w.DollCottage.initial || sample()));
  await w.DollCottage.ready({
    getState: () => JSON.parse(JSON.stringify(current)),
    pet() {},
    applyPet() {},
    walk: options.modeButton ? {} : null,
    deselect() {
      w.document.querySelector("#inspector").classList.add("hidden");
    },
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

test("furniture choices remain a single horizontally browsable lane without pagination", async () => {
  const p = await page();
  try {
    const grid = p.w.document.querySelector("#catalog-grid");
    for (let i = 0; i < 14; i++) {
      const b = p.w.document.createElement("button");
      b.textContent = "家具 " + i;
      grid.append(b);
    }
    await p.settle();
    assert.ok(grid.classList.contains("decor-lane"));
    assert.equal(
      p.w.document.querySelector("#furniture-pane .cottage-pager"),
      null,
    );
    assert.equal([...grid.children].filter((e) => !e.hidden).length, 14);
    Object.defineProperties(grid, {
      scrollWidth: { value: 1400 },
      clientWidth: { value: 300 },
    });
    const wheel = new p.w.WheelEvent("wheel", {
      deltaY: 120,
      bubbles: true,
      cancelable: true,
    });
    grid.dispatchEvent(wheel);
    assert.equal(grid.scrollLeft, 120);
    assert.ok(wheel.defaultPrevented);
    grid.dispatchEvent(
      new p.w.KeyboardEvent("keydown", { key: "End", bubbles: true }),
    );
    assert.equal(grid.scrollLeft, 1400);
    grid.dispatchEvent(
      new p.w.KeyboardEvent("keydown", { key: "Home", bubbles: true }),
    );
    assert.equal(grid.scrollLeft, 0);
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

test("all furniture stay reachable in short live-home viewports and placement folds the strip", async () => {
  const p = await page({ live: true });
  try {
    Object.defineProperty(p.w, "innerHeight", {
      value: 420,
      configurable: true,
    });
    const grid = p.w.document.querySelector("#catalog-grid");
    for (let i = 0; i < 10; i++) {
      const b = p.w.document.createElement("button");
      b.dataset.item = String(i);
      grid.append(b);
    }
    p.w.dispatchEvent(new p.w.Event("resize"));
    await p.settle();
    assert.equal([...grid.children].filter((e) => !e.hidden).length, 10);
    grid.firstElementChild.click();
    await p.settle();
    assert.ok(p.w.document.body.classList.contains("decor-folded"));
    const fold = p.w.document.querySelector("#decor-fold");
    assert.equal(fold.getAttribute("aria-expanded"), "false");
    fold.click();
    assert.ok(!p.w.document.body.classList.contains("decor-folded"));
  } finally {
    p.close();
  }
});
test("mouse drag browses furniture without invoking source placement or accidental clicks", async () => {
  const p = await page();
  try {
    const grid = p.w.document.querySelector("#catalog-grid"),
      b = p.w.document.createElement("button");
    b.dataset.item = "sofa";
    grid.append(b);
    await p.settle();
    let downs = 0,
      clicks = 0;
    grid.addEventListener("pointerdown", () => downs++);
    b.onclick = () => clicks++;
    const pointer = (type, x) => {
      const e = new p.w.MouseEvent(type, {
        bubbles: true,
        cancelable: true,
        button: 0,
        clientX: x,
        clientY: 20,
      });
      Object.defineProperties(e, {
        pointerId: { value: 1 },
        pointerType: { value: "mouse" },
      });
      b.dispatchEvent(e);
    };
    pointer("pointerdown", 180);
    pointer("pointermove", 80);
    pointer("pointerup", 80);
    b.click();
    assert.equal(grid.scrollLeft, 100);
    assert.equal(downs, 0);
    assert.equal(clicks, 0);
  } finally {
    p.close();
  }
});
test("compact filters invoke source categories and selected furniture can return to the list", async () => {
  const p = await page();
  try {
    const doc = p.w.document,
      cats = doc.querySelector("#categories");
    let selected = "";
    for (const name of ["全部", "绿植"]) {
      const b = doc.createElement("button");
      b.textContent = name;
      b.onclick = () => {
        selected = name;
        [...cats.children].forEach((e) =>
          e.classList.toggle("active", e === b),
        );
      };
      cats.append(b);
    }
    await p.settle();
    const filter = doc.querySelector("#decor-filter");
    filter.value = "1";
    filter.dispatchEvent(new p.w.Event("change"));
    assert.equal(selected, "绿植");
    const inspector = doc.querySelector("#inspector");
    inspector.classList.remove("hidden");
    await p.settle();
    assert.ok(doc.body.classList.contains("decor-inspecting"));
    assert.equal(doc.querySelector("#decor-back").hidden, false);
    doc.querySelector("#decor-back").click();
    await p.settle();
    assert.ok(inspector.classList.contains("hidden"));
    assert.ok(!doc.body.classList.contains("decor-inspecting"));
    const rail = doc.createElement("nav");
    rail.id = "floor-rail";
    doc.body.append(rail);
    await p.settle();
    assert.equal(rail.parentElement.id, "decor-tools-scroll");
    doc.body.classList.add("house-walking");
    await p.settle();
    assert.equal(rail.parentElement, doc.body);
    doc.body.classList.remove("house-walking");
    await p.settle();
    assert.equal(rail.parentElement.id, "decor-tools-scroll");
  } finally {
    p.close();
  }
});

test("mode button keeps its asynchronous save guard when moving between walking and editing", async () => {
  let original;
  const p = await page({
    modeButton: (b, w) => {
      original = b;
      b.onclick = async () => {
        await Promise.resolve();
        w.document.body.classList.toggle("house-walking");
      };
    },
  });
  try {
    const doc = p.w.document;
    assert.equal(doc.querySelector("#decor-finish"), original);
    original.click();
    await p.settle();
    assert.ok(doc.body.classList.contains("house-walking"));
    assert.equal(original.parentElement.id, "house-life-tools");
    assert.equal(original.textContent, "装修这个家");
    original.click();
    await p.settle();
    assert.equal(original.parentElement.id, "decor-utilities");
    assert.equal(original.textContent, "完成装修");
  } finally {
    p.close();
  }
});
test("search reopens a folded list and save slots keep import/export in the same row", async () => {
  const p = await page();
  try {
    const d = p.w.document;
    d.querySelector("#decor-fold").click();
    d.querySelector("#decor-search-toggle").click();
    assert.ok(!d.body.classList.contains("decor-folded"));
    assert.ok(d.body.classList.contains("decor-searching"));
    d.querySelector("#modal-content").innerHTML =
      '<div class="save-actions"><button id="export-design">导出</button><button id="import-design">导入</button></div><div class="save-slots"><div>收藏槽</div></div>';
    let exports = 0;
    d.querySelector("#export-design").onclick = () => exports++;
    await p.settle();
    const row = d.querySelector(".save-slots");
    assert.equal(row.children.length, 3);
    assert.equal(row.firstElementChild.id, "export-design");
    row.firstElementChild.click();
    assert.equal(exports, 1);
  } finally {
    p.close();
  }
});
