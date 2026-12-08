const { test } = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path");
const T = require("../world-terrain"),
  map = require("../world-map"),
  Camera = require("../world-camera");
test("the illustrated streets connect the bridges, parks and every home entrance", () => {
  for (const id of ["stone-bridge","middle-bridge","pond-bridge","park","orchard","fountain"])
    assert.ok(map.town.places.some(p=>p.id===id));
  for (const p of [...map.town.places,...map.town.homes]) {
    const route = map.path("city", map.town.spawn, p.target);
    assert.ok(route.length || p.target.join() === map.town.spawn.join(), p.id);
    for (const at of route) assert.ok(T.walkable(...at));
  }
  assert.equal(T.walkable(37, 41), false);
  assert.ok(T.walkable(...map.town.spawn));
});
test("full overview fits all corners of the enlarged town and locating stays a one-time camera action", () => {
  for (const [w, h] of [
    [1280, 540],
    [390, 650],
    [320, 320],
  ]) {
    const s = { room: "city", x: 21, y: 32 },
      g = map.projection(s, w, h);
    const {left,right,top,bottom}=Camera.bounds(s);
    for (const [x,y] of [[left,top],[right,top],[left,bottom],[right,bottom]]) {
      const p=[g.ox+x*g.u,g.oy+y*g.u];
      assert.ok(p[0] >= 0 && p[0] <= w && p[1] >= 0 && p[1] <= h);
    }
    const c = Camera.create();
    c.locate(s);
    assert.equal(c.get(s).zoom, 2.4);
    const saved = { ...c.get(s) };
    assert.deepEqual(c.get({ ...s, x: 50, y: 40 }), saved);
  }
});
test("the real renderer draws the entire new town without a per-cell repaint loop", () => {
  let painted = 0;
  const ctx = new Proxy(
    {
      measureText: (t) => ({ width: t.length * 6 }),
      createRadialGradient: () => ({ addColorStop() {} }),
      drawImage: () => painted++,
    },
    { get: (o, k) => (k in o ? o[k] : () => {}) },
  );
  const result = map.draw(
    ctx,
    { room: "city", neighborhood: 0, x: 21, y: 32, players: [], houses: [] },
    1200,
    540,
    { time: 0, artImages: new Map([['/assets/town-illustration/street.webp',{}]]) },
  );
  assert.ok(result.at);
  assert.equal(painted,1+map.town.illustration.foreground.length);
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
test('illustrated bridge and tree foregrounds are clipped in front of the actors',()=>{
 const [x,y]=map.town.spawn;
 let clipped=0;
 const ctx=new Proxy({measureText:t=>({width:t.length*6}),clip(){clipped++;}}, {get:(o,k)=>k in o?o[k]:()=>{}});
 map.draw(ctx,{room:'city',x,y,players:[],houses:[]},900,600,{myId:'me',artImages:new Map([['/assets/town-illustration/street.webp',{}]]),time:0});
 assert.equal(clipped,map.town.illustration.foreground.length);
 assert.equal(map.walkable('city',x,y),true);
});
