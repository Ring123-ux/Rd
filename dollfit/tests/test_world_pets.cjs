const test = require("node:test"),
  assert = require("node:assert/strict");
const map = require("../world-map"),
  Pets = require("../world-pets"),
  Collision = require("../world-collision");
test("local companion follows around furniture without networking or cutting solid cells", () => {
  const room = "home:pet-test";
  map.configure(room, { items: [], wall: "cream", floor: "oak" });
  const c = Pets.create(),
    player = {
      user: { id: "me" },
      x: 5,
      y: 5,
      pet: { enabled: true, follow: true, name: "布丁", coat: "cream" },
    };
  let pets = c.update({ room, neighborhood: 0, players: [player] }, "me", 0);
  assert.equal(pets[0].name, "布丁");
  player.x = 11;
  player.y = 9;
  for (let t = 16; t < 4000; t += 16) {
    pets = c.update({ room, neighborhood: 0, players: [player] }, "me", t);
    assert.ok(
      Collision.stand((x, y) => map.walkable(room, x, y), pets[0].x, pets[0].y),
    );
  }
  assert.ok(Math.hypot(pets[0].x - player.x, pets[0].y - player.y) < 2);
  player.pet.enabled = false;
  assert.equal(
    c.update({ room, neighborhood: 0, players: [player] }, "me", 4000).length,
    0,
  );
});
test("town follow switch and scene changes never leave another accounts companions behind", () => {
  const c = Pets.create(),
    p = {
      user: { id: "me" },
      x: map.town.spawn[0],
      y: map.town.spawn[1],
      pet: { enabled: true, follow: false, name: "奶糖" },
    };
  assert.equal(
    c.update({ room: "city", neighborhood: 0, players: [p] }, "me", 0).length,
    0,
  );
  p.pet.follow = true;
  assert.equal(
    c.update({ room: "city", neighborhood: 0, players: [p] }, "me", 16).length,
    1,
  );
  c.clear();
  assert.equal(
    c.update({ room: "city", neighborhood: 0, players: [] }, "other", 32)
      .length,
    0,
  );
});
