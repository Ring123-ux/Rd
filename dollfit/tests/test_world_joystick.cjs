const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Stick = require("../world-joystick"),
  Motion = require("../world-motion"),
  map = require("../world-map");
function advance(m, ms, start = 0) {
  for (let t = start; t <= ms; t += 16) m.advance(t);
  return m.position(ms);
}
test("thumb clamping and a neutral dead zone prevent accidental movement", () => {
  for (const [x, y] of [
    [0, 0],
    [3, 2],
    [-2, 4],
  ])
    assert.equal(Stick.sample(x, y, 36).strength, 0);
  const s = Stick.sample(100, 100, 36);
  assert.ok(Math.abs(Math.hypot(s.x, s.y) - 36) < 1e-8);
  assert.equal(s.strength, 1);
  assert.equal(Stick.sample(NaN, 2).strength, 0);
});
test("joystick headings correspond to screen directions on the isometric map", () => {
  for (const [x, y] of [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
    [1, 1],
    [-1, -1],
  ]) {
    const s = Stick.sample(x * 36, y * 36),
      sx = s.vx - s.vy,
      sy = (s.vx + s.vy) / 2;
    assert.ok(Math.abs(sx * y - sy * x) < 1e-8);
    assert.ok(sx * x + sy * y > 0);
  }
});
test("analog travel uses precise collision-safe coordinates with a fixed speed cap", () => {
  const room = "home:stick-open";
  map.configure(room, { items: [] });
  const m = Motion.create({ room, x: 11, y: 10 }),
    s = Stick.sample(36, 0);
  m.steer(s.vx, s.vy, 1, 0);
  let previous = m.position(),
    distance = 0;
  const Collision = require("../world-collision");
  for (let t = 16; t <= 1600; t += 16) {
    const p = m.advance(t);
    distance += Math.hypot(p.x - previous.x, p.y - previous.y);
    assert.ok(Collision.stand((x, y) => map.walkable(room, x, y), p.x, p.y));
    previous = p;
  }
  assert.ok(Math.abs(distance - 10) < 1e-7);
  assert.ok(Math.abs(previous.x - 11 - 10 / Math.sqrt(2)) < 1e-7);
  assert.ok(Math.abs(previous.y - 10 + 10 / Math.sqrt(2)) < 1e-7);
  assert.equal(previous.direction, "right");
  m.release();
  advance(m, 3200, 1616);
  assert.ok(m.idle());
  assert.equal(m.position().x, previous.x);
});

test("gentle push is slower and a blocked diagonal component slides along the wall", () => {
  const room = "home:stick-speed";
  map.configure(room, { items: [], wall: "cream", floor: "oak" });
  const slow = Motion.create({ room, x: 5, y: 5 }),
    fast = Motion.create({ room, x: 5, y: 5 });
  slow.steer(1, 0, 0.1, 0);
  fast.steer(1, 0, 1, 0);
  assert.ok(advance(fast, 1600).x > advance(slow, 1600).x);
  const wall = "home:stick-wall";
  map.configure(wall, {
    wall: "cream",
    floor: "oak",
    items: [
      { id: "w", type: "wardrobe", x: 12, y: 6, rotation: 0, tone: "cream" },
    ],
  });
  const m = Motion.create({ room: wall, x: 11, y: 7 });
  m.steer(1, 1, 1, 0);
  const p = advance(m, 480);
  assert.ok(
    require("../world-collision").stand(
      (x, y) => map.walkable(wall, x, y),
      p.x,
      p.y,
    ),
  );
  assert.ok(p.y > 7);
  assert.ok(p.x < 12 || p.y >= 9);
});
test("changing heading and pausing cannot create a teleport or keep a stuck analog input", () => {
  const room = "home:stick-open",
    m = Motion.create({ room, x: 11, y: 10 });
  m.steer(1, 0, 1, 0);
  m.advance(80);
  const before = m.position(80);
  m.steer(-1, 0, 0.3, 80);
  assert.equal(m.position(80).drawX, before.drawX);
  m.pause();
  m.advance(5000);
  assert.ok(m.idle());
  assert.equal(m.position(5000).moving, false);
});
test("web and WeChat share joystick math and the movement engine", () => {
  for (const name of ["world-joystick.js", "world-motion.js"])
    assert.equal(
      fs.readFileSync(path.join(__dirname, "..", name), "utf8"),
      fs.readFileSync(
        path.join(__dirname, "../../mobile/wechat/services", name),
        "utf8",
      ),
    );
});
