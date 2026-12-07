const { test } = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path");
const T = require("../world-terrain"),
  map = require("../world-map"),
  Camera = require("../world-camera");
test("the expanded town has connected bridges and park amenities", () => {
  assert.ok(map.town.width * map.town.height > 110 * 72);
  for (const id of [
    "swing",
    "slide",
    "seesaw",
    "sandbox",
    "gazebo",
    "fountain",
    "bus",
  ])
    assert.ok(map.town.props.find((p) => p.type === id));
  for (const p of map.town.places) {
    const route = map.path("city", map.town.spawn, p.target);
    assert.ok(route.length || p.target.join() === map.town.spawn.join(), p.id);
    for (const at of route) assert.ok(T.walkable(...at));
  }
  assert.equal(T.walkable(40, Math.floor(T.riverY(40))), false);
  assert.ok(T.walkable(65, 50));
});
test("full overview fits all corners of the enlarged town and locating stays a one-time camera action", () => {
  for (const [w, h] of [
    [1280, 540],
    [390, 650],
    [320, 320],
  ]) {
    const s = { room: "city", x: 21, y: 32 },
      g = map.projection(s, w, h);
    for (const [x, y] of [
      [0, 0],
      [map.town.width, 0],
      [0, map.town.height],
      [map.town.width, map.town.height],
    ]) {
      const p = g.project(x, y);
      assert.ok(p[0] >= 0 && p[0] <= w && p[1] >= 0 && p[1] <= h);
    }
    const c = Camera.create();
    c.locate(s);
    assert.equal(c.get(s).zoom, 6);
    const saved = { ...c.get(s) };
    assert.deepEqual(c.get({ ...s, x: 50, y: 40 }), saved);
  }
});
test("the real renderer draws the entire new town without a per-cell repaint loop", () => {
  let fills = 0;
  const ctx = new Proxy(
    {
      measureText: (t) => ({ width: t.length * 6 }),
      createRadialGradient: () => ({ addColorStop() {} }),
      fill: () => fills++,
    },
    { get: (o, k) => (k in o ? o[k] : () => {}) },
  );
  const result = map.draw(
    ctx,
    { room: "city", neighborhood: 0, x: 21, y: 32, players: [], houses: [] },
    1200,
    540,
    { time: 0, artImages: new Map() },
  );
  assert.ok(result.at);
  assert.ok(fills < 5000, `Excessive ground repaint: ${fills}`);
  assert.ok(fills > 50);
});
test("canonical JSON, generated public metadata, and native copies stay in sync", () => {
  assert.deepEqual(
    T.data,
    JSON.parse(
      fs.readFileSync(path.join(__dirname, "../world-town.json"), "utf8"),
    ),
  );
  for (const name of [
    "world-town-data.js",
    "world-terrain.js",
    "world-landscape.js",
    "world-map.js",
    "world-camera.js",
  ])
    assert.equal(
      fs.readFileSync(path.join(__dirname, "..", name), "utf8"),
      fs.readFileSync(
        path.join(__dirname, "../../mobile/wechat/services", name),
        "utf8",
      ),
    );
});
test("viewing a district fits its entire grounds instead of zooming into only the entrance", () => {
  const park = map.town.places.find((p) => p.id === "park");
  for (const [w, h] of [
    [1280, 540],
    [390, 650],
  ]) {
    const c = Camera.create(),
      s = { room: "city" };
    c.frame(s, w, h, park.view);
    const g = Camera.projection(s, w, h, c.get(s));
    const [x, y, rw, rh] = park.view;
    for (const p of [
      [x, y],
      [x + rw, y],
      [x, y + rh],
      [x + rw, y + rh],
    ]) {
      const a = g.project(...p);
      assert.ok(a[0] >= 0 && a[0] <= w && a[1] >= 0 && a[1] <= h);
    }
  }
});
test('foreground houses turn translucent around the local avatar without changing collisions',()=>{
 const [left,top] = map.lots[0];
 const self={user:{id:'me',display_name:'自己'},x:left+2,y:top-1};let faded=0;
 const ctx=new Proxy({measureText:t=>({width:t.length*6}),createRadialGradient:()=>({addColorStop(){}})}, {get:(o,k)=>k in o?o[k]:()=>{},set:(o,k,v)=>{if(k==='globalAlpha'&&v<1)faded++;o[k]=v;return true;}});
 map.draw(ctx,{room:'city',x:self.x,y:self.y,players:[self],houses:[]},900,600,{myId:'me',artImages:new Map(),time:0});
 assert.ok(faded>0);assert.equal(map.walkable('city',self.x,self.y),true);
});
