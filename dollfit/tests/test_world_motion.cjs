const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const Motion = require("../world-motion"),
  Collision = require("../world-collision"),
  map = require("../world-map");
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, `${a} != ${b}`);
function run(m, end, start = 0) {
  for (let t = start + 16; t < end; t += 16) m.advance(t);
  return m.advance(end);
}
test("fractional walking starts locally and stops immediately between cells", () => {
  const m = Motion.create({ room: "home:x", x: 11, y: 14 });
  m.press("up", 0);
  near(m.advance(80).y, 13.5);
  m.release("up", 80);
  near(m.advance(160).y, 13.5);
  assert.ok(m.idle());
});
test("offline routing rounds fractional starts and takes clear diagonal shortcuts", () => {
  const m = Motion.create({ room: "home:x", x: 11, y: 14 });
  m.press("up", 0);
  m.advance(80);
  m.release();
  assert.ok(m.route([18, 5], 80));
  run(m, 4080, 80);
  near(m.position().x, 18);
  near(m.position().y, 5);
  assert.ok(m.idle());
  const cabinet=require("../world-room").initial().items.find(i=>i.type==="wardrobe");
  assert.equal(m.route([cabinet.x,cabinet.y+1],4080),false);
});
test("rerouting mid-stride preserves the exact position without finishing a cell", () => {
  const m = Motion.create({ room: "home:x", x: 11, y: 14 });
  m.press("up", 0);
  m.advance(80);
  assert.ok(m.route([18, 14], 80));
  near(m.position().y, 13.5);
  run(m, 2400, 80);
  near(m.position().x, 18);
  near(m.position().y, 14);
});
test("background suspension preserves fractional feet and never fast-forwards held input", () => {
  const m = Motion.create({ room: "city", x: 21, y: 32 });
  m.press("left", 0);
  m.advance(80);
  const before = m.position();
  m.pause();
  m.advance(10000);
  near(m.position().x, before.x);
  assert.ok(m.idle());
});
test("simultaneous keys travel diagonally without gaining speed or dropping the held second key", () => {
  const room = "home:keys";
  map.configure(room, { items: [] });
  const m = Motion.create({ room, x: 5, y: 5 });
  m.press("up", 0);
  m.press("right", 0);
  const p = run(m, 160);
  near(Math.hypot(p.x - 5, p.y - 5), 1);
  near(p.x - 5, 5 - p.y);
  m.release("up", 160);
  run(m, 320, 160);
  near(m.position().y, p.y);
  near(m.position().x, p.x + 1);
});
test("arbitrary analog angles stay straight with no cardinal staircase at any frame", () => {
  const room = "home:angles";
  map.configure(room, { items: [] });
  for (const angle of [0.17, 0.37, 0.63, 1.09, 1.47]) {
    const m = Motion.create({ room, x: 4, y: 4 });
    m.steer(Math.cos(angle), Math.sin(angle), 1, 0);
    for (let t = 16; t <= 640; t += 16) {
      const p = m.advance(t);
      near((p.x - 4) * Math.sin(angle), (p.y - 4) * Math.cos(angle));
      assert.ok(Collision.stand((x, y) => map.walkable(room, x, y), p.x, p.y));
    }
    near(Math.hypot(m.position().x - 4, m.position().y - 4), 4);
  }
});
test("acknowledging an in-flight packet retains movement made while the network waited", () => {
  const room = "home:ack";
  map.configure(room, { items: [] });
  const m = Motion.create({ room, x: 4, y: 4 });
  m.steer(1, 0.37, 1, 0);
  run(m, 320);
  const first = m.packet();
  run(m, 640, 320);
  const before = m.position();
  m.ack(first);
  const next = m.packet();
  assert.deepEqual(next.origin, first.target);
  assert.deepEqual(next.target, [before.x, before.y]);
  assert.ok(next.trail.length);
  m.reset({ room, x: 6, y: 6 });
  m.ack(first);
  assert.deepEqual(m.packet().origin, [6, 6]);
});
test("swept foot collision never skips a blocked corner regardless of segment length", () => {
  const open = (x, y) =>
    x >= 0 && y >= 0 && x < 10 && y < 10 && !(x === 4 && y === 4);
  assert.equal(Collision.straight(open, [3, 4], [4, 3]), false);
  assert.ok(Collision.straight(open, [2, 2], [3, 3]));
  const p = Collision.move(open, [3, 4], 2, 0);
  assert.ok(p.x < 3.33);
  assert.ok(Collision.stand(open, p.x, p.y));
});
test("web and WeChat share collision rules", () => {
  for (const name of ["world-collision.js"])
    assert.equal(
      fs.readFileSync(__dirname + "/../" + name, "utf8"),
      fs.readFileSync(
        __dirname + "/../../mobile/wechat/services/" + name,
        "utf8",
      ),
    );
});
