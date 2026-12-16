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

test("the original home's furniture blocks feet but every prompt is reachable from the door",()=>{
  const room="home:obstacles",layout=Room.initial();
  Town.configure(room,layout);
  const queue=[Room.entry],seen=new Set(queue.map(String)),reached=new Set();
  for(const [x,y] of queue){
    reached.add(Town.nearest({room,x,y})?.itemId);
    for(const next of [[x+1,y],[x-1,y],[x,y-1],[x,y+1]]){
      if(seen.has(String(next))||!Town.walkable(room,...next))continue;
      seen.add(String(next));queue.push(next);
    }
  }
  for(const i of layout.items){
    assert.ok(reached.has(i.id),i.type);
    const [w,h]=Room.dimensions(i);
    assert.equal(Town.walkable(room,Math.round(i.x)+Math.floor(w/2),Math.round(i.y)+Math.floor(h/2)),i.type==="rug",i.type);
  }
});

test("every fixed outline, seat and pillow and both loft furnishing sets are solid on their floor",()=>{
  for(const [key,plan] of Object.entries(Homes.plans)){
    const id=Number(key),items=Homes.initial(id),w=Homes.createWalker(id);
    for(const item of items){
      const label=key+" "+item.type;
      assert.ok(Homes.fits(id,{items},item,w.player),label);
      assert.equal(w.blocked(item.x,item.y-Homes.measure(item).ry,items,item.floor),item.type!=="rug",label);
    }
    for(const p of [...plan.points||[],...plan.props||[]]){
      assert.ok(plan.obstacles[p.floor].includes(p.footprint),key+" "+p.kind);
      if(p.contact)assert.ok(w.blocked(p.contact.x,p.contact.y,items,p.floor),key+" "+p.kind);
    }
    for(const [floor,polys] of (plan.obstacles||[]).entries())for(const poly of polys){
      const mean=k=>poly.reduce((n,p)=>n+p[k],0)/poly.length;
      assert.ok(w.blocked(mean(0),mean(1),[],floor),key+" "+floor);
      for(const pt of poly)assert.ok(w.blocked(...pt,[],floor),key+" "+pt);
    }
  }
});

test("all shop items obey their rotated base in every home, without blocking other floors",()=>{
  const pass=new Set(["rug","wovenrug","clock","painting"]);
  const walkers=Object.keys(Homes.plans).map(id=>Homes.createWalker(Number(id)));
  for(const type of Object.keys(Room.catalog)){
    const solid=!pass.has(type);
    for(const angle of [0,17,45,90,135,180,225,270,315,349]){
      const item={type,id:"shop",x:5,y:6,...Room.turnTo({type},angle)};
      const [w,h]=Room.dimensions(item),label=type+" "+angle;
      assert.equal(Room.blocked({items:[item]},5+Math.floor(w/2),6+Math.floor(h/2)),solid,label);
      const {rx,ry,slope}=Homes.measure(item);
      assert.ok(rx>0&&Number.isFinite(slope)&&Number.isFinite(ry),label);
      for(const walker of walkers){
        const {x,y}=walker.player;
        Object.assign(item,{x:x-rx*.55,y:y+ry-rx*.55*slope,floor:0});
        assert.equal(walker.blocked(x,y,[item]),solid,label);
        item.floor=1;
        assert.equal(walker.blocked(x,y,[item]),false,label);
      }
    }
  }
});

test("the water house tea table stops sustained movement from both sides and protects the entrance",()=>{
  const w=Homes.createWalker(7),p=w.player;
  assert.ok(w.blocked(540,873));
  assert.ok(!w.blocked(p.x,p.y));
  const fern={id:"plant",type:"fern",angle:0,floor:0,x:514,y:896};
  assert.ok(!Homes.fits(7,{items:[]},fern,p));
  const old=[{...fern,x:p.x,y:p.y}];
  const safe=Homes.createWalker(7,old).player;
  assert.ok(!w.blocked(safe.x,safe.y,old));
  for(const direction of [-1,1]){
    if(direction===1)Object.assign(p,{x:514,y:788});
    w.steer(0,direction,1);
    w.advance(.5);w.advance(.05);
    assert.ok(!w.blocked(p.x,p.y)&&!p.moving);
    assert.equal(w.near()?.kind,"tea");
    assert.ok(direction===1?p.y<822:p.y>960);
  }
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
