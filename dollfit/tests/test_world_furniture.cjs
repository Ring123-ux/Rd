const {test}=require("node:test");
const assert=require("node:assert/strict");
const Room=require("../world-room");
const MapView=require("../world-map");
const Interior=require("../world-interior");
const Art=require("../world-art");
const atlas=require("../world-illustration-data");
const Stage=require("../world-stage");
const Walk=require("../world-walk");

test("sit and sleep follow the furniture at every saved degree, including the 359/0 seam",()=>{
 const canvas=new Proxy({},{get:()=>()=>{}});
 for(const type of Object.keys(Room.catalog)){
   const rest=Room.interaction({type});
   if(!["sit","sleep"].includes(rest.kind))continue;
   const rows=new Set(),angles=new Set();
   for(let degrees=0;degrees<360;degrees++){
     const item={type,...Room.turnTo({type},degrees)};
     const box=Interior.furniture(canvas,item,{u:1,reference:{unit:1}},new Map(),200,300,0,0,0);
     const view=Interior.view(item);
     const heading=Math.round(degrees/45)%8;
     assert.equal(view.angle,heading);
     assert.ok(atlas.frames[view.key],view.key);
     const poses=[];
     const walk={...Walk,draw:(ctx,p,pose,x,y,size)=>poses.push({pose,x,y,size})};
     Stage.rest(canvas,box,item,{},walk,{actorHeight:174,rest,artImages:new Map()});
     assert.equal(poses.length,1,type);
     const {pose,x,y,size}=poses[0];
     assert.ok(Number.isFinite(x)&&Number.isFinite(y));
     assert.equal(size,174);
     if(rest.kind==="sit"){
       assert.ok(pose.sitting);
       assert.equal(pose.restRow,[undefined,0,1,2,5,2,1,0][heading]);
       assert.equal(pose.view,["front","left","left","left","back","right","right","right"][heading]);
       if(heading===2)angles.add(x);
     }else{
       assert.ok(pose.sleeping);
       assert.equal(pose.restRow,[3,4,4,3,3,3,4,4][heading]);
     }
     rows.add(pose.restRow);
   }
   assert.equal(rows.size,rest.kind==="sit"?5:2);
   if(rest.kind==="sit")assert.ok(angles.size>20,"yaw must affect seating within a key view");
 }
});

test("new, moved and rotated furniture keep original dimensions at both screen sizes",()=>{
 const ctx=new Proxy({},{get:()=>()=>{}});
 const images={get:key=>{
   const [width,height]=atlas.sizes[key.split("/").pop().replace(".webp","")]||require("../world-town-data").room.reference.size;
   return {width,height};
 }};
 const size=box=>[box.right-box.left,box.bottom-box.top];
 for(const [w,h] of [[390,720],[1220,820]]){
   const g=MapView.projection({room:"home:test",x:17,y:11},w,h);
   for(const base of Room.initial().items){
     const before=size(Art.furniture(ctx,base,Room.initial(),g,images));
     for(const rotation of [0,1,2,3]){
       const item={...base,id:"new",rotation,x:12,y:4};
       const after=size(Interior.furniture(ctx,item,g,images,92,141,0,...Room.dimensions(item)));
       assert.ok(after.every((value,i)=>Math.abs(before[i]-value)<1e-6),base.type);
     }
   }
 }
});

test("round table corners are open while a long rotated wardrobe blocks the full length",()=>{
 const table={type:"roundtable",rotation:0,x:1,y:1};
 const wardrobe={type:"wardrobe",rotation:1,x:1,y:1};
 assert.equal(Room.covers(table,1,1),false);
 assert.equal(Room.covers(table,2,1),true);
 assert.deepEqual(Room.dimensions(wardrobe),[3,5]);
 assert.equal(Room.covers(wardrobe,3,5),true);
 assert.equal(Room.covers(wardrobe,4,5),false);
});

test("starter, moved and purchased furniture use one footprint and one painted anchor",()=>{
 const g=MapView.projection({room:"home:test"},402,572), layout=Room.initial();
 for(const item of layout.items){
   assert.ok(Room.fits(layout,item),item.type);
   const box=Art.furniture({},item,layout,g);
   const copy={...item,id:"bought"};
   assert.deepEqual(Art.furniture({},copy,layout,g),box);
   assert.equal(Room.fits(layout,copy),false,item.type);
   const extra=Room.place(layout,copy,[Room.entry]);
   assert.ok(extra&&Room.fits(layout,extra),item.type);
 }
});

test("a tabletop object moves and turns with its support, blocked moves do not mutate either",()=>{
 const layout=Room.initial(), table=layout.items.find(i=>i.type==="nightstand");
 const lamp=l=>l.items.find(i=>i.type==="tablelamp");
 const next=Room.reposition(layout,table,{x:18,y:9,rotation:1});
 assert.ok(next);
 assert.deepEqual([lamp(next).x,lamp(next).y],[19,9]);
 assert.equal(Art.support(next,lamp(next)).id,table.id);
 assert.equal(Room.reposition(layout,table,{x:2,y:3}),null);
 assert.deepEqual([lamp(layout).x,lamp(layout).y],[1,7]);
 assert.equal(Room.fits(layout,{...lamp(layout),x:4,y:3}),false);
});

test("all eight directions turn clockwise and return to the original occupied cells",()=>{
 const layout=Room.initial();
 for(const item of layout.items){
   let current=item,plan=layout;
   const directions=new Set();
   for(let n=0;n<8;n++){
     const angle=Room.heading(current);
     directions.add(angle);
     const next=Room.reposition(plan,current,{rotation:Room.nextTurn(current)});
     assert.ok(next,item.type+" heading "+angle);
     current=next.items.find(i=>i.id===item.id);
     assert.equal(Room.heading(current),(angle+1)%8);
     plan=next;
   }
   assert.equal(directions.size,8);
   assert.deepEqual(plan,layout);
 }
 const bad={...layout.items[0],rotation:8};
 assert.equal(Room.fits(layout,bad),false);
});

test("directional pieces show real elevations and preserve height in profile",()=>{
 const images={get:()=>null},g={u:18,reference:{unit:18}};
 for(const type of ["bed","sofa","wardrobe","bookcase","desk","nightstand","piano","fridge","chair","armchair","console","basin"]){
   const frames=new Set();
   for(let rotation=0;rotation<8;rotation++){
     const item={type,rotation},view=Interior.view(item);
     const file=atlas.frames[view.key][0];
     frames.add(view.key+view.flip);
     assert.ok(Interior.required([item]).some(url=>url.endsWith("/"+file+".webp")));
     const box=Interior.furniture({},item,g,images,100,200,0,...Room.dimensions(item));
     if(type==="bed"||type==="sofa")assert.ok(box.bottom-box.top>Room.actorUnits*18*.9);
   }
   assert.equal(frames.size,8,type);
 }
});
