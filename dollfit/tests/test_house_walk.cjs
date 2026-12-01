const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path");
const { JSDOM } = require("jsdom"),
  P = require("../world-house-physics");
const c = require("../cottage-catalog.json"),
  specs = Object.fromEntries(c.furniture.map((s) => [s.id, s]));
test("all house presets have matching floors and every connected stair has a continuous valid slope", () => {
  for (const d of Object.values(c.defaults)) {
    const g = P.build(d, specs);
    assert.ok(g.nodes.size > 0);
    if(d.levels.length>1){const spawn=g.nearest({x:5.5,z:6.75,level:0});assert.ok(g.stairs.some(s=>s.to===1&&g.route(spawn,g.nodes.get(s.b))),'Preset stairs must be reachable from its entry');}
    for (const s of g.stairs) {
      assert.ok(
        s.path.some(
          (p) => p.y > g.bases[s.from] + 0.2 && p.y < g.bases[s.to] - 0.2,
        ),
      );
      assert.ok(s.path.every((p, i) => !i || g.segment(s.path[i - 1], p)));
    }
  }
});
test("mid-stair movement can reverse toward the previous floor instead of teleporting to a landing", () => {
  const g = P.build(c.defaults.forest, specs),
    stair = g.stairs[1],
    start = { ...stair.path[12] };
  const route = g.route(start, stair.path[0]);
  assert.ok(route && route.length > 3);
  assert.ok(route.every((p, i) => g.segment(i ? route[i - 1] : start, p)));
  assert.equal(route.at(-1).level, 1);
});
test("unconnected upper floors cannot be reached by clicking their floor buttons", () => {
  const d = JSON.parse(JSON.stringify(c.defaults.forest));
  for (const l of d.levels)
    l.items = l.items.filter((i) => i.type !== "stairs");
  const g = P.build(d, specs),
    a = g.nearest({ x: 4, z: 6, level: 0 }),
    b = g.nearest({ x: 4, z: 2, level: 1 });
  assert.equal(g.route(a, b), null);
  assert.equal(g.segment(a, { ...a, level: 1, y: g.bases[1] + 0.045 }), false);
});
async function fixture(
  sync = async () => {
    throw Error("offline");
  },
) {
  const T = require(
    process.env.COTTAGE_THREE_PATH ||
      "E:/game/mosslight-cottage/node_modules/three/build/three.cjs",
  );
  const dom = new JSDOM(
      fs.readFileSync(path.join(__dirname, "../cottage.html"), "utf8"),
      { url: "https://test.invalid/cottage.html", pretendToBeVisual: true },
    ),
    w = dom.window;
  w.HTMLCanvasElement.prototype.getContext = () => null;
  global.window = w;
  global.document = w.document;
  const d = JSON.parse(JSON.stringify(c.defaults.forest));
  Object.defineProperty(d, "items", {
    get() {
      return d.levels[d.activeLevel].items;
    },
  });
  const g = P.build(d, specs),
    position = g.nearest({ x: 4, z: 6, level: 0 }),
    user = { id: "a".repeat(32), display_name: "测试娃友" },
    player = { user, house_position: position };
  w.DollCottage = {
    house: { viewerId: user.id, position, players: [player], player },
    specs,
    readonly: false,
    active: true,
    syncHouse: sync,
  };
  const scene = {
    world: new T.Scene(),
    nav: new Map(),
    controls: {
      target: new T.Vector3(4, 0.6, 3),
      mouseButtons: {},
      touches: {},
    },
    camera: { position: new T.Vector3(16, 13, 17) },
    canvas: w.document.querySelector("#scene"),
  };
  const { mountHouseWalk } = await import(
    require("node:url").pathToFileURL(path.join(__dirname, "../house-walk.js"))
      .href
  );
  const walk = mountHouseWalk({
    T,
    scene,
    getState: () => d,
    showFloor: (l) => {
      d.activeLevel = l;
      d.viewMode = "edit";
    },
    toast() {},
    interactItem() {},
  });
  return {
    w,
    d,
    walk,
    scene,
    close() {
      walk.clear();
      w.close();
      delete global.window;
      delete global.document;
    },
  };
}
test("stairs animate local position through intermediate heights before reaching the next floor", async () => {
  const p = await fixture();
  try {
    p.walk.goFloor(1);
    const before = p.walk.position();
    p.walk.tick(0.016, 16);
    assert.equal(p.walk.position().level, before.level);
    assert.ok(P.distance(before, p.walk.position()) < 0.05);
    let slope = false;
    for (let i = 1; i < 1100; i++) {
      p.walk.tick(0.016, 16);
      const at = p.walk.position();
      if (at.y > 0.2 && at.y < 2.8) slope = true;
    }
    assert.ok(slope);
    assert.equal(p.walk.position().level, 1);
  } finally {
    p.close();
  }
});
test("keyboard walks locally during network failure and stops on key release", async () => {
  const p = await fixture();
  try {
    const start = p.walk.position();
    p.w.document.dispatchEvent(
      new p.w.KeyboardEvent("keydown", { code: "KeyS" }),
    );
    for (let i = 0; i < 15; i++) p.walk.tick(0.016, 16);
    assert.ok(P.distance(start, p.walk.position()) > 0.1);
    p.w.document.dispatchEvent(
      new p.w.KeyboardEvent("keyup", { code: "KeyS" }),
    );
    const end = p.walk.position();
    p.walk.tick(0.016, 16);
    assert.deepEqual(p.walk.position(), end);
  } finally {
    p.close();
  }
});
test("a lost movement reply retries the same sequence and immutable trail", async () => {
  const packets = [];
  const p = await fixture(async (body) => {
    packets.push(JSON.parse(JSON.stringify(body)));
    if (packets.length === 1) throw Error("lost reply");
    return { players: [], corrected: false };
  });
  try {
    p.w.document.dispatchEvent(
      new p.w.KeyboardEvent("keydown", { code: "KeyS" }),
    );
    p.walk.tick(0.016, 900);
    await new Promise((r) => setImmediate(r));
    p.walk.tick(0.016, 1800);
    await new Promise((r) => setImmediate(r));
    assert.equal(packets.length, 2);
    assert.deepEqual(packets[0], packets[1]);
  } finally {
    p.close();
  }
});

test("two-finger camera gestures cannot turn the released finger into a walking click", async () => {
  const p = await fixture();
  try {
    let clicks = 0;
    p.scene.screenRay = () => ({ intersectObject: () => [] });
    p.scene.pickCat = () => false;
    p.scene.pick = () => {
      clicks++;
      return null;
    };
    p.scene.floorPoint = () => null;
    function pointer(type, id) {
      const e = new p.w.Event(type);
      for (const [k, v] of Object.entries({
        pointerId: id,
        button: 0,
        clientX: 40,
        clientY: 40,
      }))
        Object.defineProperty(e, k, { value: v });
      p.scene.canvas.dispatchEvent(e);
    }
    pointer("pointerdown", 1);
    pointer("pointerdown", 2);
    pointer("pointerup", 2);
    pointer("pointerup", 1);
    assert.equal(clicks, 0);
  } finally {
    p.close();
  }
});
