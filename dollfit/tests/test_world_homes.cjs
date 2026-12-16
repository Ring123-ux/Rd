"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path");
const Homes=require("../town-homes"),Room=require("../world-room"),Town=require("../world-map");
const {TownCreatures}=require("../town-creatures");

test("the fitted pillows and seats use separate art anchors on the same floor",()=>{
  for(const [id,plan] of Object.entries(Homes.plans)){
    for(const point of [...(plan.points||[]),...(plan.props||[])]){
      if(!["sit","sleep"].includes(point.kind))continue;
      const c=point.contact;
      assert.ok(c && Number.isFinite(c.dir) && c.x>0 && c.x<1122 && c.y>0 && c.y<1402,id);
      assert.ok(Math.hypot(point.x-c.x,point.y-c.y)<260,"wrong fixture "+id);
      assert.ok(point.kind==="sleep"?Math.abs(c.dir)<=40:Number.isInteger(c.dir)&&c.dir>=0&&c.dir<8);
    }
  }
  const bench=Homes.plans[18].points.find(p=>p.kind==="sit");
  assert.equal(bench.contact.dir,7);
  assert.ok(bench.contact.y<bench.y);
  assert.equal(Homes.plans[18].props.filter(p=>p.kind==="sit").length,2);
});

test("furniture prompts use the nearest side of every footprint and vanish in open space",()=>{
  const room="home:near";
  for(const type of Object.keys(Room.catalog)){
    const i={id:"test",type,x:9,y:7,rotation:0};
    Town.configure(room,{items:[i]});
    const [w,h]=Room.dimensions(i);
    for(const [x,y] of [[8,7],[9,6],[9+w,7],[9,7+h]]){
      const p=Town.nearest({room,x,y});
      assert.equal(p?.itemId,i.id,type);
      assert.equal(p.kind,Room.interactions[Room.baseType(type)][0]);
    }
    assert.equal(Town.nearest({room,x:2,y:2}),null);
  }
  Town.configure(room,Room.initial());
  assert.equal(Town.nearest({room,x:8,y:14}).title,"坐下");
  assert.equal(Town.nearest({room,x:4,y:6}).title,"躺下");
  assert.equal(Town.nearest({room,x:1,y:6}).kind,"light");
});

test("all new homes have traversable floors, reachable objects, matching yards and furniture",()=>{
  assert.equal(Homes.names.length,20);
  for(let id=1;id<=20;id++){
    const plan=Homes.plans[id],walker=Homes.createWalker(id),items=Homes.initial(id);
    for(const file of ["model"+id,"model"+id+"-sm","garden"+id,...(id<=2?["room"+id]:[])])
      assert.ok(fs.statSync(path.join(__dirname,"../assets/houses",file+".webp")).size>1000);
    assert.ok(Room.catalog[Room.collection[id-1][0]]);
    const found=new Set(),reached=new Set();
    for(let floor=0;floor<plan.floors.length;floor++){
      const start=floor?plan.stairs.at(-1):plan.start;
      walker.player.floor=floor;
      assert.ok(!walker.blocked(...start,items),"blocked entry "+id);
      const queue=[start],seen=new Set([String(start)]);
      let left=Infinity,right=0,stairs=false;
      for(const [x,y] of queue){
        left=Math.min(x,left);right=Math.max(x,right);
        Object.assign(walker.player,{x,y});
        walker.advance(0,items);
        const kind=walker.near()?.kind;
        if(kind==="stairs")stairs=true;
        if(kind){found.add(kind);reached.add(walker.near().itemId||kind)}
        for(const q of [[x-6,y],[x+6,y],[x,y-6],[x,y+6]]){
          if(seen.has(String(q))||walker.blocked(...q,items))continue;
          seen.add(String(q));queue.push(q);
        }
      }
      assert.ok(right-left>250,"insufficient walkable floor "+id);
      if(plan.stairs)assert.ok(stairs,"unreachable stairs "+id);
    }
    for(const p of [...items,...(plan.props||[]),...(plan.points||[])]){
      const expected=p.itemId||p.id||p.kind;
      assert.ok(reached.has(expected),id+" item unreachable "+expected);
    }
    for(const k of ["sit","sleep","wardrobe","design"])assert.ok(found.has(k),id+" "+k);
  }
});

test("both stair directions support pause, reversal and walking on the landing",()=>{
  for(const [key,plan] of Object.entries(Homes.plans)){
    if(!plan.stairs)continue;
    const id=Number(key),w=Homes.createWalker(id),p=w.player,items=Homes.initial(id);
    [p.x,p.y]=plan.stairs[0];
    const tick=n=>{for(let i=0;i<n;i++)w.advance(.016,items)};
    w.steer(0,-1,1);tick(30);w.stop();tick(2);
    const at=p.climb.progress;
    tick(50);assert.equal(p.climb.progress,at);assert.ok(!p.moving);
    w.steer(0,1,1);tick(10);assert.ok(p.climb.progress<at);
    w.stop();w.climb();tick(300);assert.equal(p.floor,1);
    assert.ok(!w.blocked(p.x,p.y,items));
    w.climb();tick(300);assert.equal(p.floor,0);
    assert.ok(!w.blocked(p.x,p.y,items),"bottom "+key);
  }
});

test("follower keeps contact with the floor and walks around a chair without changing sides instantly",()=>{
  const trail=TownCreatures.createTrail();
  const open=(x,y)=>!(x>=3&&x<=6&&y>=-2&&y<=2);
  const clear=(a,b)=>TownCreatures.clearLine(a,b,open,.05);
  const run=(owner,at)=>trail.follow("golden",{owner,at,spawn:[[-1,0]],gap:1,clear});
  let pos=run([0,0],0).pos,at=0,state;
  function step(x,y){
    at+=20;state=run([x,y],at);
    assert.ok(clear(pos,state.pos));
    assert.ok(Math.hypot(pos[0]-state.pos[0],pos[1]-state.pos[1])<=.091);
    pos=state.pos;
  }
  for(let i=1;i<=20;i++)step(i/10,0);
  for(let i=1;i<=30;i++)step(2,-i/10);
  for(let i=1;i<=50;i++)step(2+i/10,-3);
  for(let i=1;i<=30;i++)step(7,-3+i/10);
  for(let i=0;i<45;i++)step(7,0);
  assert.ok(Math.hypot(pos[0]-7,pos[1])<=1.01);
  assert.equal(state.moving,false);
  const before=pos;
  step(1,0);
  assert.deepEqual(pos,before);
  for(const id of ["golden","labrador","puppy","kitten","cloud-kitten","lamb","rabbit","squirrel","duckling","snow-bluebird"]){
    for(const sub of ["walk","gestures"])assert.ok(fs.existsSync(path.join(__dirname,"../assets/places",sub,id+".webp")));
  }
});
