const test = require("node:test");
const assert = require("node:assert/strict");
const Walk = require("../world-walk");
const Motion = require("../world-motion");
const MapView = require("../world-map");

const plain = (x,y) => [x*40, y*40];
const near = (a,b) => assert.ok(Math.abs(a-b) < 1e-6, a+" vs "+b);
const player = {user:{id:"a"}, x:1,y:2,direction:"right",moving:true};

test("the planted shoe is fixed on the ground in all directions, including diagonals", () => {
  for (const [vx,vy,direction] of [[1,0,"right"],[-1,0,"left"],[0,1,"down"],[0,-1,"up"],[.7,.7,"down"],[-1,.38,"left"]]) {
    const step=Walk.create();
    let prior;
    let planted=0;
    const lifts = [0,0];
    for(let i=0;i<130;i++){
      const x = 1 + vx*i*.02, y = 2 + vy*i*.02;
      const state = step({...player,x,y,direction},"park",plain,120,100+i*16);
      const next = state.legs.map((l,j) => {
        if(l.swing) { lifts[j]=Math.max(lifts[j],l.lift); return null; }
        near(l.lift,0);near(l.pitch,0);
        const point = [x*40+l.x/2,y*40+l.y/2];
        if(prior?.[j] && state.weight===1 && i>8) {
          near(point[0],prior[j][0]); near(point[1],prior[j][1]);planted++;
        }
        return point;
      });
      assert.ok(next.some(Boolean));prior=next;
    }
    assert.ok(planted>95);
    assert.ok(lifts.every(l=>l >= 7.9 && l <= 12));
  }
});

test("phase follows distance at 30, 60 and 120 Hz, independent of camera pan and zoom", () => {
  for(const hz of [30,60,120]){
    const step=Walk.create();
    let s;
    for(let i=0;i<=hz;i++){
      const zoom=1+i/hz;
      s=step({...player,x:1+i/hz},"park",(x,y)=>[zoom*x*40+i,y*zoom*40-i],120*zoom,1000+i*1000/hz);
    }
    near(s.phase,(.25+80/Walk.cycle)%1);
    const stopped=step({...player,x:2},"park",plain,120,2050);
    near(stopped.phase,s.phase);
  }
});

test("stop, teleport, reduced motion and scene changes return to an even stance",()=>{
  const step=Walk.create();
  const idle = s => {
    near(s.weight,0);
    for (const l of s.legs) {near(l.lift,0);near(l.travel,0);near(l.arm,0);}
  };
  idle(step(player,"room",plain,120,100));
  const moving=step({...player,x:1.4},"room",plain,120,200);
  assert.ok(moving.weight>0);
  idle(step({...player,user:{id:"b"}},"room",plain,120,200));
  idle(step({...player,x:1.4,moving:false},"room",plain,120,380));
  idle(step({...player,x:13},"room",plain,120,360));
  idle(step(player,"other",plain,120,380));
  idle(step({...player,x:1.1},"other",plain,120,0));
});

test("each gesture has anticipation, extension, hold and return poses for all four dolls",()=>{
  const poses=require('../world-felt-actors');
  const canvas=[];
  const ctx=new Proxy({drawImage(...a){canvas.push(a)}},{get:(o,k)=>o[k]||(()=>{})});
  const images=new Map([[poses.url,{width:1800}],[poses.motion,{width:896}]]);
  const pose=Walk.pose("front",.25,0);
  for (const name of ['laugh','wink','wonder']) {
    const sequence=[0,165,276,354,420,1490,1550,1700,1900].map(age=>Walk.frameFor({kind:"mint",acting:{name,age}},pose));
    assert.deepEqual(sequence,["",name+"1",name+"2",name+"3",name,name+"3",name+"2",name+"1",""]);
    const acting={name,age:110,reduced:true};
    assert.equal(Walk.frameFor({acting},pose),name);
    assert.equal(Walk.frameFor({acting,moving:true},pose),"");
    for (const [col,kind] of ['dress','overalls','mint','blue'].entries()){
      Walk.draw(ctx,{acting,kind},pose,0,0,80,images);
      assert.equal(canvas.at(-1)[1],224*col);
      assert.equal(canvas.at(-1)[2],224*poses.rows.indexOf(name));
    }
  }
});

test("knees bend, the advancing boot rolls to land and arms oppose each leg",()=>{
  const start=Walk.pose("right",0,1), mid=Walk.pose("right",.25,1);
  for(const l of start.legs) assert.ok(l.travel*l.arm < 0);
  const foot=mid.legs[1];
  assert.ok(foot.kneeX > Math.max(foot.x,foot.hipX)+5);
  assert.ok(foot.lift>10);
  assert.ok(Walk.pose("right",.125,1).legs[1].pitch > 0);
  assert.ok(Walk.pose("right",.375,1).legs[1].pitch < 0);
});

test("each walking direction reuses its idle portrait across both strides and stops",()=>{
  const poses=require("../world-felt-actors");
  const neutral={naturalWidth:1904}, motion={naturalWidth:704};
  const images=new Map([[poses.url,neutral]]);
  const original=global.document;
  global.document={createElement(){
    const ops=[];
    const context={
      drawImage(sheet,...xy){
        // Record the portrait before the shared blending canvas is reused.
        ops.push(xy.length===2 ? sheet.ops.at(-1) : [sheet,...xy]);
      },
      createLinearGradient:()=>({addColorStop(){}}),fillRect(){},translate(){},scale(){}
    };
    return {ops,getContext:()=>context};
  }};
  try {
    let last;
    const ctx={save(){},restore(){},translate(){},scale(){},drawImage(sheet){last=sheet;}};
    const show=(kind,view,phase,weight)=>{
      Walk.draw(ctx,{kind,moving:!!weight},Walk.pose(view,phase,weight),0,0,96,images);
      return last;
    };
    assert.equal(show("dress","front",0,0),neutral);
    images.set(poses.motion,motion);
    for(const kind of ["dress","overalls","mint","blue"]){
      for(const view of ["front","back","left","right"]){
        const idle=show(kind,view,0,0);
        for(const phase of [0,.25,.5,.75]){
          const frame=show(kind,view,phase,1);
          // The rear boot swap keeps the upper part of the first step.
          const upper=view==="back"&&phase===.5 ? frame.ops[0][0] : frame;
          const portrait=upper.ops.find(op=>op?.[0]===idle.ops[0][0]&&op[2]===idle.ops[0][2]);
          assert.ok(portrait,kind+" "+view+" "+phase);
          assert.deepEqual(portrait.slice(0,4),idle.ops[0].slice(0,4));
          assert.ok(portrait[4]>=75*frame.width/176);
          assert.equal(show(kind,view,phase,1),frame);
          if(phase===0||phase===.5)assert.notEqual(frame,idle);
        }
        assert.equal(show(kind,view,.5,0),idle);
      }
    }
  }finally{
    if(original===undefined)delete global.document;
    else global.document=original;
  }
});

test("rear gait mirrors only the boot region and never flips the character",()=>{
  const poses=require("../world-felt-actors");
  const draws=[],tiles=[],images=new Map([[poses.motion,{width:704}]]);
  const original=global.document;
  global.document={createElement(){
    const ops=[];tiles.push(ops);
    return {getContext:()=>({drawImage(...a){ops.push(a)},translate(){},scale(x){ops.push(x)}})};
  }};
  try{
    const ctx={save(){},restore(){},translate(){},drawImage(...a){draws.push(a)},
      scale(){assert.fail("whole doll reflected")}};
    for(const kind of ["dress","overalls","mint","blue"]){
      for(const phase of [0,.25,.5,.75,.5])
        Walk.draw(ctx,{kind,moving:true},Walk.pose("back",phase,1),0,0,96,images);
      const ops=tiles.at(-1), head=ops[0], [flip,boots]=ops.slice(-2);
      assert.ok(head[4]>120);
      if(kind==="dress"){
        assert.equal(ops.length,5);
        assert.equal(ops[1][3]+ops[2][3]+boots[3],176);
        assert.ok(boots[3]<60);
      }
      assert.equal(flip,-1);
      assert.equal(head[4]+boots[4],176);
      assert.equal(boots[2],head[2]+head[4]);
      assert.equal(draws.at(-3)[0],draws.at(-1)[0]);
    }
    assert.equal(tiles.length,4);
  }finally{
    if(original===undefined)delete global.document;
    else global.document=original;
  }
});

test("walking uses the original speed even on a tall stage, stopping at a wall plants both shoes immediately",()=>{
  const step=Walk.create();
  step(player,"room",plain,100,10);
  const walking=step({...player,x:1.12},"room",plain,100,30);
  assert.ok(walking.weight>0);
  const still=step({...player,x:1.12,moving:false,blocked:true},"room",plain,100,46);
  near(still.weight,0);
  still.legs.forEach(l=>{near(l.travel,0);near(l.lift,0);near(l.pitch,0);});
  const room="home:gait";
  MapView.configure(room,{items:[],wall:"cream",floor:"oak"});
  for(const mode of ["keyboard","stick","tap"]){
    const m=Motion.create({room,x:5,y:5});
    if(mode==="keyboard")m.press("right",0);
    if(mode==="stick")m.steer(1,0,1,0);
    if(mode==="tap")assert.ok(m.route([7,5],0));
    near(m.advance(80).x,5.5);
  }
});
