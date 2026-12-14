const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Stage = require("../world-stage");
const town = require("../world-town-data");
const Motion = require("../world-motion");

test("every venue has a return street on the correct side of the town map", () => {
  const inverse = {left:"right", right:"left", up:"down", down:"up"};
  const places = new Map(town.places.map(p=>[p.id,p]));
  const seen = new Set([town.places[0].id]);
  const center = ([a,b,c,d]) => [(a+c)/2,(b+d)/2];
  for (const source of seen) {
    const p = places.get(source), [x,y] = center(p.box);
    const [top,bottom,edge] = p.floor;
    const edges = {left:[edge,5], right:[28-edge,5], up:[14,top], down:[14,bottom]};
    assert.deepEqual(Stage.exits(p,14,5), []);
    for (const [side,xy] of Object.entries(edges)) {
      for (const {dir,id} of Stage.exits(p,...xy)) {
        assert.equal(dir,side);
        const [xx,yy] = center(places.get(id).box);
        const actual = Math.abs(xx-x)>=Math.abs(yy-y) ? xx>x?"right":"left" : yy>y?"down":"up";
        assert.equal(side,actual);
        assert.ok(Stage.routes.get(id)[inverse[side]].includes(source));
        seen.add(id);
      }
    }
  }
  assert.equal(seen.size,places.size);
});

test("portrait venues use their own art and all four corners of the floor fit", () => {
  for (const [w,h] of [[320,470],[390,720],[430,825],[1280,710]]) {
    const g=Stage.placeProjection(w,h);
    for (const p of town.places) {
      const url=Stage.picture(p.id,w,h);
      assert.equal(url.includes("/portrait/"),h>w);
      assert.ok(fs.statSync(path.join(__dirname,"..",url)).size>1000);
      const [top,bottom,e]=p.floor;
      for(const x of [e,28-e]) for(const y of [top,bottom]) {
        const point=g.project(x+.5,y+.5);
        assert.ok(point[0]>0 && point[0]<w && point[1]>0 && point[1]<h);
        assert.deepEqual(g.at(...point),[x,y]);
      }
    }
  }
});

test("holding the stick against an edge stops the walk, reversing starts immediately", () => {
  const motion=Motion.create({room:"place:photo-studio",x:14,y:5});
  motion.steer(-1,0,1,0);
  for(let t=16;t<=3200;t+=16) {
    motion.advance(t);
    if(t===160) assert.ok(Math.abs(motion.position().x-13)<1e-8);
  }
  const wall=motion.position();
  assert.equal(wall.blocked,true);
  assert.equal(wall.moving,false);
  assert.equal(motion.advance(3216).x,wall.x);
  motion.steer(1,0,1,3216);
  const next=motion.advance(3248);
  assert.ok(next.x>wall.x && next.moving && !next.blocked);
});
