const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Camera = require("../world-camera");
const map = require("../world-map");
const city = { room: "city", neighborhood: 0, x: 21, y: 32 };
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, `${a} != ${b}`);
const point = (x, y) => ({ x, y });

test("town overview fits the whole island and walking never changes its projection", () => {
  for (const [w, h] of [
    [1280, 540],
    [390, 650],
    [320, 320],
  ]) {
    const a = map.projection(city, w, h),
      b = map.projection({ ...city, x: 4, y: 8 }, w, h);
    assert.deepEqual(a.project(22, 18), b.project(22, 18));
    const {left,right,top,bottom}=Camera.bounds(city);
    for (const [x,y] of [[left,top],[right,top],[left,bottom],[right,bottom]]) {
      const [px,py]=[a.ox+x*a.u,a.oy+y*a.u];
      assert.ok(px >= 0 && px <= w && py >= 0 && py <= h);
    }
  }
});
test("wheel zoom anchors the same world point and projected taps still hit the right ground cell", () => {
  const camera = Camera.create(),
    s = { room: "home:a" },
    w = 1000,
    h = 600;
  const before = Camera.projection(s, w, h, camera.get(s)),
    anchor = before.project(16.5, 8.5);
  camera.zoomAt(s, w, h, 2.7, ...anchor);
  const after = Camera.projection(s, w, h, camera.get(s));
  close(after.project(16.5, 8.5)[0], anchor[0]);
  close(after.project(16.5, 8.5)[1], anchor[1]);
  camera.pan(s, w, h, 123, -71);
  const p = Camera.projection(s, w, h, camera.get(s));
  assert.deepEqual(p.at(...p.project(16.5, 8.5)), [16, 8]);
});
test("pinch preserves its moving midpoint and lifting one finger cannot become a walk tap", () => {
  const camera = Camera.create(),
    g = Camera.gesture(camera),
    w = 800,
    h = 600;
  const a = Camera.projection(city, w, h, camera.get(city)),
    before = a.project(...map.town.spawn);
  const p = [
    point(before[0] - 40, before[1]),
    point(before[0] + 40, before[1]),
  ];
  g.start(city, p);
  g.move(city, w, h, [
    point(p[0].x - 40 + 20, p[0].y + 15),
    point(p[1].x + 40 + 20, p[1].y + 15),
  ]);
  assert.equal(camera.get(city).zoom, 2);
  const b = Camera.projection(city, w, h, camera.get(city)).project(...map.town.spawn);
  close(b[0], before[0] + 20);
  close(b[1], before[1] + 15);
  assert.equal(g.end([point(400, 300)]), false);
  g.move(city, w, h, [point(430, 330)]);
  assert.equal(g.end([]), false);
});
test("dragging back to its origin and cancelled gestures never become clicks", () => {
  const c = Camera.create(),
    g = Camera.gesture(c);
  g.start(city, [point(100, 100)]);
  g.move(city, 800, 600, [point(180, 160)]);
  g.move(city, 800, 600, [point(100, 100)]);
  assert.equal(g.end([]), false);
  g.start(city, [point(100, 100)]);
  g.cancel();
  assert.equal(g.end([]), false);
  g.start(city, [point(100, 100)]);
  g.move(city, 800, 600, [point(102, 103)]);
  assert.equal(g.end([]), true);
});
test("zoom limits and finite pan bounds keep the scene recoverable", () => {
  const c = Camera.create();
  c.zoomAt(city, 800, 600, 1e50);
  assert.equal(c.get(city).zoom, 8);
  c.zoomAt(city, 800, 600, 1e-50);
  assert.equal(c.get(city).zoom, 0.5);
  c.pan(city, 800, 600, 1e100, -1e100);
  assert.ok(Number.isFinite(c.get(city).cx));
  const old = { ...c.get(city) };
  c.pan(city, 800, 600, NaN, 0);
  c.zoomAt(city, 800, 600, Infinity);
  assert.deepEqual(c.get(city), old);
  c.reset(city);
  assert.deepEqual(c.get(city), Camera.initial(city));
});
test("each home and neighborhood retains its own camera, and locating does not follow later walking", () => {
  const c = Camera.create(),
    house = { room: "home:a", x: 11, y: 14 };
  c.zoomAt(city, 800, 600, 2);
  c.pan(city, 800, 600, 35, -20);
  const saved = { ...c.get(city) };
  assert.equal(c.get(house).zoom, 1);
  assert.equal(c.get({ ...city, neighborhood: 1 }).zoom, 1);
  assert.deepEqual(c.get(city), saved);
  c.locate(house);
  const located = { ...c.get(house) };
  assert.deepEqual(c.get({ ...house, x: 12, y: 12 }), located);
  assert.equal(c.get(city).zoom, 2);
});
test("web and native share the same camera and multitouch math", () => {
  assert.equal(
    fs.readFileSync(path.join(__dirname, "../world-camera.js"), "utf8"),
    fs.readFileSync(
      path.join(__dirname, "../../mobile/wechat/services/world-camera.js"),
      "utf8",
    ),
  );
});
