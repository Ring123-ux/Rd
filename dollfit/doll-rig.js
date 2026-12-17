/* The town's shared 2D skeleton. All coordinates are in a 176-unit
   square with the origin at the top left, regardless of sprite resolution. */
(function(root,make){
  if(typeof module==="object"&&module.exports)module.exports=make();
  else root.DollRig=make();
})(typeof window==="object"?window:this,function(){
  "use strict";
  const TAU = 2 * Math.PI, cycle = 92, height = 240, depthScale = .45;
  const directions = {right:[1,0], left:[-1,0], front:[0,1], back:[0,-1]};
  const smooth = t => t*t*(3-2*t);

  function pose(view, phase, weight, dx, dy) {
    const side = view === "left" || view === "right";
    const turn = view === "left" ? -1 : 1;
    if (dx === undefined) [dx,dy] = directions[view];
    // Lower the pelvis at double support. The knee pole points along the walk.
    // Contact -> weight settles over the support foot -> pass -> rise.
    const dip = weight * (2.25 * Math.cos(TAU*2*(phase-.085)) - .25);
    const sway = weight * Math.sin(TAU*phase) * (side ? 1 : -3);
    const legs = [-1, 1].map((sign, i) => {
      const t = (phase + i*.5) % 1, swing = t >= .5;
      const u = swing ? 2*t-1 : 0;
      const lift = weight * (side ? 12 : 8) * Math.sin(Math.PI*u)**2;
      // Constant reverse velocity on contact cancels the actor's translation.
      // Hermite swing matches that velocity at both toe-off and heel-strike.
      const travel = weight * cycle * (swing ? smooth(u) - .25 - .5*u : .25-t);
      const sideBias = side ? sign*turn*1.8 : sign*(16.5+Math.abs(dx)*3*weight);
      const groundX = sideBias + dx*travel;
      const groundY = (side ? (sign-1)*1.5 : 0) + dy*travel;
      const hipX = sway + (side ? 0 : sign*14);
      const hipY = -55 + dip;
      const ankleY = -10 - lift;
      const h = ankleY-hipY;
      const length = Math.hypot(h,travel);
      const bend = Math.sqrt(Math.max(0, 25.6*25.6 - length*length*.25));
      const kneeForward = travel*.5 + h/length*bend;
      const kneeY = (hipY+ankleY)*.5 - travel/length*bend;
      // Only ground depth is foreshortened, never the vertical lift of a shoe.
      const depth = side ? sign : dy*travel;
      const projection = depthScale;
      return {sign, swing, travel, lift, depth, hipX, hipY,
        kneeX:(hipX + sideBias)*.5 + dx*kneeForward,
        kneeY:kneeY + projection*(dy*kneeForward + (side ? (sign-1)*.75 : 0)),
        x:groundX, y:ankleY + projection*groundY,
        pitch:turn * weight * Math.sin(TAU*u) * (side ? .28 : .055),
        arm: -weight * Math.cos(TAU*t)};
    });
    return {view, side, turn, sway, dip, legs, weight, phase};
  }

  const unit=176, duration=1900;
  const characters=[
    {kind:"dress",name:"铃兰",hair:"brown",outfit:"rose",column:0},
    {kind:"overalls",name:"星屿",hair:"brown",outfit:"sage",column:1},
    {kind:"mint",name:"晴雪",hair:"cream",outfit:"sage",column:2},
    {kind:"blue",name:"青果",hair:"black",outfit:"sky",column:3}
  ];
  const resin=[
    {kind:"bjd-ink",name:"墨珩",column:0},
    {kind:"bjd-lace",name:"绮萝",column:1},
    {kind:"bjd-silver",name:"岚银",column:2},
    {kind:"bjd-crane",name:"雪翎",column:3}
  ];
  const cast=characters.concat(resin);
  const resinIds=new Map(resin.map(a=>[a.kind,a.column]));
  function isBJD(p){return resinIds.has(p?.kind)}
  const looks=new Map(characters.map(c=>[c.kind,c.column]));
  // A preset owns the whole silhouette. Older saves may still supply a costume.
  function appearance(actor){
    const bjd=isBJD(actor);
    const column=bjd?resinIds.get(actor.kind):looks.get(actor.kind)??looks.get(actor.avatar_style)??
      (actor.hair==="cream"?2:actor.hair==="black"?1:0);
    return {body:column,bjd,color:actor.kind==="tailored"?actor.swatch:undefined};
  }

  // Bind pivots. The parent always precedes its children. Rotation channels
  // are local degrees, so both the hand and its sleeve inherit an elbow turn.
  const joints=[
    ["root",null,88,176],["pelvis","root",88,136],["spine","pelvis",88,116],
    ["neck","spine",88,91],["head","neck",88,89],
    ...[-1,1].flatMap((side,i)=>{
      const s=i?"R":"L";
      return [["arm"+s,"spine",88+side*22,99],["elbow"+s,"arm"+s,88+side*32,111],
        ["hand"+s,"elbow"+s,88+side*40,123],["thigh"+s,"pelvis",88+side*11,135],
        ["knee"+s,"thigh"+s,88+side*12,150],["boot"+s,"knee"+s,88+side*13,163]];
    })
  ];
  const rad=Math.PI/180;
  const resinBind={root:[88,176],pelvis:[88,82],spine:[88,56],neck:[88,30],head:[88,27]};
  for(const [i,sign] of [-1,1].entries()){
    for(const [name,x,y] of [["arm",15,36],["elbow",20,62],["hand",23,91],["thigh",7,85],["knee",8,126],["boot",8,164]])
      resinBind[name+(i?"R":"L")]=[88+sign*x,y];
  }
  function solve(angles={},targets={},bind={}){
    const bones={};
    for(const [key,parent,bx,by] of joints){
      const [x,y]=bind[key]||[bx,by];
      const at=bones[parent],a=at?.angle||0;
      const dx=x-(at?.bindX||0),dy=y-(at?.bindY||0);
      const point=targets[key];
      bones[key]={bindX:x,bindY:y,angle:a+(angles[key]||0)*rad,
        x:point?.[0]??((at?.x||0)+dx*Math.cos(a)-dy*Math.sin(a)),
        y:point?.[1]??((at?.y||0)+dx*Math.sin(a)+dy*Math.cos(a))};
    }
    return bones;
  }
  // A clip can use just rotations. Painted expressions are optional pose
  // correctives, shared by the entire cast. No clip references an actor.
  const clips={
    laugh:{expression:"laugh",lift:.056,tilt:.025,beats:[[0,""],[95,"1"],[225,"2"],[315,"3"],[405,"full"],[800,"3"],[915,"full"],[1460,"3"],[1550,"2"],[1660,"1"],[1790,""]]},
    wonder:{expression:"wonder",lift:.09,tilt:.025},
    wink:{expression:"wink",lift:.056,tilt:.077,beats:[[0,""],[95,"1"],[225,"2"],[315,"3"],[405,"full"],[815,"3"],[1020,"full"],[1460,"3"],[1550,"2"],[1660,"1"],[1790,""]]},
    // A fully articulated gesture with no additional portrait or costume art.
    tilt:{tracks:[
      [0,{}],
      [260,{head:-4,armL:4,armR:-4}],
      [610,{head:9,spine:1,armL:9,elbowL:4,armR:-4}],
      [960,{head:7,spine:1,armL:7,elbowL:3,armR:-4}],
      [1380,{head:-8,spine:-1,armL:4,armR:-9,elbowR:-4}],
      [1750,{head:1}],[duration,{}]
    ]}
  };
  const beats=[[0,""],[95,"1"],[225,"2"],[315,"3"],[405,"full"],[1460,"3"],[1550,"2"],[1660,"1"],[1790,""]];
  function tracks(keys,t){
    let i=1;
    while(i<keys.length-1&&keys[i][0]<t)i++;
    const [start,a]=keys[i-1],[end,b]=keys[i];
    const f=Math.max(0,Math.min(1,(t-start)/(end-start))),u=f*f*(3-2*f);
    const angles={};
    for(const k of Object.keys({...a,...b}))angles[k]=(1-u)*(a[k]||0)+u*(b[k]||0);
    return angles;
  }
  function active(actor,state){
    const a=actor.acting;
    return a&&!actor.moving&&!state.sitting&&!state.sleeping&&a.age>=0&&a.age<duration&&
      Object.prototype.hasOwnProperty.call(clips,a.name)?a:null;
  }
  // Whole drawings for each support foot. The back-facing braid and
  // accessories must stay on the same side even on the opposite contact.
  const resinWalk={
    front:["frontA","","frontB",""],
    back:["away","back","awayB","back"],
    side:["stepA","passing","stepB","passing"]
  };
  function frameFor(actor,state){
    if(state.restRow===5)return "back";
    if(state.sitting)return "sit";
    if(state.sleeping)return "sleep";
    const a=active(actor,state);
    if(a){
      const clip=clips[a.name];
      if(!clip.expression)return "";
      if(a.reduced)return clip.expression;
      const sequence=clip.beats||beats;
      let k=0;
      while(k+1<sequence.length&&a.age>=sequence[k+1][0])k++;
      const suffix=sequence[k][1];
      return !suffix?"":clip.expression+(suffix==="full"?"":suffix);
    }
    const at=Math.round(state.phase*4)%4,walking=state.weight>.1;
    if(walking&&isBJD(actor))return resinWalk[state.side?"side":state.view][at];
    if(state.side)return walking?["stepA","passing","stepB","side"][at]:"side";
    if(state.view==="back")return walking&&!(at%2)?"away":"back";
    return walking&&!(at%2)?(at===0?"frontA":"frontB"):"";
  }
  function sample(actor,state){
    const a=active(actor,state),clip=a&&clips[a.name],rest=state.sitting||state.sleeping;
    const key=frameFor(actor,state);
    const view=a?"front":state.view;
    const frame={key,view,restRow:state.restRow,flip:view==="left",action:a,
      step:key==="away"&&Math.round(state.phase*4)===2,
      dx:0,dy:0,angle:0,scale:1};
    if(clip?.tracks){
      frame.bones=solve(tracks(clip.tracks,a.reduced?610:a.age),{},isBJD(actor)?resinBind:undefined);
    }else if(clip&&!a.reduced){
      const t=a.age,pulse=(at,ms)=>Math.sin(Math.PI*Math.max(0,Math.min(1,(t-at)/ms)))**2;
      frame.dy=-clip.lift*pulse(220,390)-(a.name==="laugh"?.035*pulse(690,315):0);
      frame.angle=clip.tilt*Math.sin(2*Math.PI*(t-80)/(a.name==="wink"?740:1060))*Math.sin(Math.PI*t/duration);
      frame.scale=1-.027*pulse(0,246)-.015*pulse(560,195);
    }else if(!rest&&!a){
      frame.dx=(state.sway||0)/240;frame.dy=(state.dip||0)/240;
    }
    if(isBJD(actor)&&a)frame.scale=1;
    return frame;
  }
  // Calibrate each contact once before caching it. Sample only opaque cloth:
  // a raised boot, a transparent margin or a bright face must not set exposure.
  function clothProfile(pixels,first,last){
    const bins=[new Uint32Array(256),new Uint32Array(256),new Uint32Array(256)];
    let count=0;
    for(let i=first;i<last;i+=4){
      if(pixels[i+3]<235)continue;
      bins[0][pixels[i]]++;bins[1][pixels[i+1]]++;bins[2][pixels[i+2]]++;count++;
    }
    if(!count)return;
    return bins.map(hist=>{
      let x=0,n=hist[0];
      return [.06,.24,.5,.74,.92].map(q=>{
        while(n<count*q)n+=hist[++x];
        return x;
      });
    });
  }
  function clothCurve(source,target){
    // Limit slopes to preserve embroidery and small shadows. Keep true black
    // and white fixed even on a frame with much more light-coloured lining.
    const lut=new Uint8ClampedArray(256);
    let x=0,y=0;
    for(let k=0;k<=source.length;k++){
      const end=source[k]??255;
      if(end<=x)continue;
      const low=Math.max(end-36,y+.48*(end-x),255-1.7*(255-end));
      const high=Math.min(end+36,y+1.7*(end-x),255-.48*(255-end));
      const next=Math.min(high,Math.max(low,target[k]??255));
      for(let i=x+1;i<=end;i++)lut[i]=y+(next-y)*(i-x)/(end-x);
      x=end;y=next;
    }
    return lut;
  }
  function matchGait(frame,reference,start,end){
    const {width,height,data}=frame;
    const first=4*width*Math.floor(start*height),last=4*width*Math.ceil(end*height);
    const a=clothProfile(data,first,last),b=clothProfile(reference.data,first,last);
    if(!a||!b)return;
    const [r,g,blue]=a.map((q,i)=>clothCurve(q,b[i]));
    for(let i=0;i<data.length;i+=4){
      if(!data[i+3])continue;
      data[i]=r[data[i]];data[i+1]=g[data[i+1]];data[i+2]=blue[data[i+2]];
    }
  }
  return {pose,cycle,height,depthScale,smooth,characters,cast,resin,isBJD,resinBind,matchGait,
    appearance,joints,solve,tracks,clips,sample,frameFor,duration,unit};
});
