const test=require("node:test");
const assert=require("node:assert/strict");
const Rig=require("../doll-rig"), Walk=require("../world-walk"), BJD=require("../doll-bjd");
const cloth=require("../doll-skins");
const neutral=Walk.pose("front",.25,0);
test("Full motion emotes draw their particles on both body types",()=>{
  const atlas=require("../world-felt-actors");
  for(const kind of ["bjd-lace","dress"])for(const name of ["laugh","wink","wonder"]){
    let fills=0;
    const ctx=new Proxy({fill(){fills++}},{get:(obj,key)=>obj[key]||(()=>{})});
    Walk.draw(ctx,{kind,acting:{name,age:610}},neutral,0,0,100,new Map([[atlas.url,{width:800}]]));
    assert.ok(fills>0);
  }
});
test("Both doll families use the same joint graph, with their own bind lengths",()=>{
  for(const group of [Rig.characters,Rig.resin]){
    const bind=group===Rig.resin?Rig.resinBind:{};
    const rest=Rig.solve({}, {},bind),elbow=Rig.solve({elbowL:42},{},bind);
    assert.equal(Object.keys(rest).length,17);
    assert.deepEqual(elbow.armL,rest.armL);
    assert.notDeepEqual(elbow.handL,rest.handL);
    assert.deepEqual(elbow.handR,rest.handR);
    const d=b=>Math.hypot(b.handL.x-b.elbowL.x,b.handL.y-b.elbowL.y);
    assert.ok(Math.abs(d(rest)-d(elbow))<1e-6);
    const steps=group.map(actor=>Rig.sample({...actor,acting:{name:"tilt",age:610}},neutral).bones);
    for(const bones of steps){
      assert.deepEqual(bones,steps[0]);
      assert.deepEqual(bones.bootR,rest.bootR);
      assert.deepEqual(bones.bootL,rest.bootL);
      assert.notEqual(bones.head.angle,0);
    }
  }
});
test("All eight presets keep their complete original body in legacy saves",()=>{
  for(const actor of Rig.cast){
    const original=Rig.appearance(actor);
    assert.equal(original.body,actor.column);
    for(const costume of [...Rig.cast.map(a=>a.kind),"sew-0-1","sew-2-4"])
      assert.deepEqual(Rig.appearance({...actor,costume,swatch:"#123456"}),original);
  }
  assert.equal(Rig.appearance({kind:"tailored",hair:"cream",swatch:"#123456"}).color,"#123456");
});
test("Resin strides alternate complete frames without mirroring the body or the hem",()=>{
  const expected={
    front:["frontA","front","frontB","front"],
    back:["away","back","awayB","back"],
    right:["stepA","passing","stepB","passing"],
    left:["stepA","passing","stepB","passing"]
  };
  for(const a of Rig.resin)for(const [view,keys] of Object.entries(expected)){
    const contacts=new Set();
    for(let index=0;index<4;index++){
      const frame=Rig.sample(a,Walk.pose(view,index/4,1));
      assert.equal(frame.flip,view==="left");
      assert.equal(frame.step,false);
      const id=BJD.key(frame),m=BJD.metrics(id,a.column);
      assert.equal(id,keys[index]);
      assert.ok(BJD.required(false,false).includes("/assets/town-bjd/"+m.file+".webp"));
      if(index%2===0)contacts.add([m.file,m.src[0]].join("/"));
      assert.equal(m.height,1000);
      for(const edge of m.edges)for(let i=1;i<edge.length;i++)assert.ok(edge[i][0]>edge[i-1][0]);
    }
    assert.equal(contacts.size,2);
  }
});
test("Walking exposure is tied to the same opaque costume band, preserving alpha and detail",()=>{
  function strip(lift){
    const data=new Uint8ClampedArray(10*4);
    for(let i=0;i<10;i++){
      const n=18+i*21;
      data.set([n+lift,n+lift/2,n,255],i*4);
    }
    data.set([245,232,98,80],4*5);
    return {width:1,height:10,data};
  }
  const base=strip(0),step=strip(18);
  const pixels=base.data.slice();
  Rig.matchGait(step,base,.2,.8);
  for(const i of [2,3,4,6,7])for(const c of [0,1,2])
    assert.equal(step.data[4*i+c],base.data[4*i+c]);
  assert.equal(step.data[23],80);
  assert.deepEqual(base.data,pixels);
  const same=strip(0);
  Rig.matchGait(same,base,.2,.8);
  assert.deepEqual(same.data,pixels);
});
test("An action authored once can run on every character; motion and rest interrupt it",()=>{
  const names=Object.keys(Rig.clips);
  for(const a of Rig.cast)for(const name of names){
    const actor={...a,acting:{name,age:700}};
    const sample=Rig.sample(actor,neutral);
    assert.equal(sample.action.name,name);
    assert.equal(Rig.sample({...actor,moving:true},neutral).action,null);
    assert.equal(Rig.sample(actor,{...neutral,sitting:true}).action,null);
    if(Rig.isBJD(a))assert.equal(sample.scale,1);
  }
});
test("Standing, walking, sitting and sleeping are registered to shoulder, hip and floor",()=>{
  const poses=[neutral,...["left","right","front","back"].flatMap(v=>[0,.25,.5,.75].map(t=>Walk.pose(v,t,1))),
    {...neutral,sitting:true},...Array.from({length:6},(_,restRow)=>({...neutral,restRow,sitting:![3,4].includes(restRow),sleeping:[3,4].includes(restRow)}))];
  for(const actor of Rig.cast)for(const p of poses){
    const frame=Rig.sample(actor,p);
    if(Rig.isBJD(actor))assert.ok(BJD.sheets[BJD.key(frame)]);
    else{
      const m=cloth.masks(frame,actor.column);
      assert.ok(m.suit&&m.head);
    }
  }
  for(const id of Object.keys(BJD.sheets))for(const col of [0,1,2,3]){
    const m=BJD.metrics(id,col);
    assert.deepEqual(m.dest.slice(0,3),[0,173,345]);
    assert.equal(m.height,m.dest.at(-1));
    for(const marks of [m.src,m.dest])assert.ok(marks.every((v,i)=>!i||v>marks[i-1]));
    if(m.height===1000&&col===1)assert.equal(m.dest[3],760);
  }
});
