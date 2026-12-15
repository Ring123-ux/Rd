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
  const seen = new Set(["home"]);
  for(const source of seen){
    const [x,y]=Stage.atlas[source];
    for(const [dir,list] of Object.entries(Stage.routes.get(source))) for(const id of list){
      const [xx,yy]=Stage.atlas[id];
      assert.ok({left:xx<x,right:xx>x,up:yy<y,down:yy>y}[dir]);
      assert.ok(Stage.routes.get(id)[inverse[dir]].includes(source));
      seen.add(id);
    }
    if(source==="home")continue;
    const p=places.get(source), [top,bottom,edge]=p.floor;
    assert.deepEqual(Stage.exits(p,14,5),[]);
    for(const [side,point] of Object.entries({left:[edge,5],right:[28-edge,5],up:[14,top],down:[14,bottom]})){
      assert.deepEqual(Stage.exits(p,...point).map(e=>e.id),Stage.routes.get(source)[side]||[]);
    }
  }
  assert.equal(seen.size,11);
  assert.equal(seen.size,Object.keys(Stage.atlas).length);
});

test("portrait, desktop and diagonal movement cover equal distances on screen",()=>{
 for(const wh of [[390,720],[1360,720],[320,600]]){
   const g=Stage.placeProjection(...wh);
   const distances=[[1,0],[0,1],[.6,.8],[-.8,.6]].map(([x,y])=>{
     const m=Motion.create({room:"place:clinic",x:14,y:5},(a,b)=>Stage.pace(g,a,b));
     m.steer(x,y,1,0);m.advance(0);
     const p=m.advance(90),start=g.project(14,5),end=g.project(p.x,p.y);
     return Math.hypot(start[0]-end[0],start[1]-end[1]);
   });
   assert.ok(distances[0]>0 && Math.max(...distances)-Math.min(...distances)<1e-6);
 }
});

test("portrait venues use their own art and all four corners of the floor fit", () => {
  for (const [w,h] of [[320,470],[390,720],[430,825],[1280,710]]) {
    const g=Stage.placeProjection(w,h);
    for (const p of town.places) {
      const url=Stage.picture(p.id,w,h);
      assert.equal(url.includes("/portrait/"),h>w||p.id==="clinic");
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
