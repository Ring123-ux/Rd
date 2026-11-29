const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const Motion = require("../world-motion");

test("a short tap animates within a tile before any network response", () => {
  const m = Motion.create({ room: "home:x", x: 11, y: 14 });
  m.press("up", 0);
  m.release();
  assert.equal(m.advance(80).drawY, 13.5);
  assert.equal(m.advance(160).y, 13);
  assert.ok(m.idle());
});
test("fixed-clock walking follows collision-safe routes through long offline periods", () => {
  const m = Motion.create({ room: "home:x", x: 11, y: 14 });
  assert.ok(m.route([18, 5], 0));
  for (let t = 0; t <= 4000; t += 16) m.advance(t);
  const p = m.position(4000);
  assert.equal(p.x, 18);
  assert.equal(p.y, 5);
  assert.ok(m.idle());
  assert.equal(m.route([18, 3], 4000), false);
});
test("rerouting mid-step finishes the current cell without a position jump", () => {
  const m = Motion.create({ room: "home:x", x: 11, y: 14 });
  m.press("up", 0);
  m.advance(80);
  assert.ok(m.route([15, 14], 80));
  assert.equal(m.position(80).drawY, 13.5);
  for (let t = 96; t <= 1600; t += 16) m.advance(t);
  assert.equal(m.position(1600).x, 15);
  assert.equal(m.position(1600).y, 14);
});
test("background suspension never fast-forwards a held key on resume", () => {
  const m = Motion.create({ room: "city", x: 21, y: 32 });
  m.press("left", 0);
  m.advance(80);
  m.pause();
  m.advance(10000);
  assert.equal(m.position(10000).x, 21);
  assert.ok(m.idle());
});
test("web and WeChat use the same local movement clock", () => {
  assert.equal(
    fs.readFileSync(require.resolve("../world-motion"), "utf8"),
    fs.readFileSync(
      __dirname + "/../../mobile/wechat/services/world-motion.js",
      "utf8",
    ),
  );
});
