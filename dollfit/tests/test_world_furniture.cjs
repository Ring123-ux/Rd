const {test}=require("node:test");
const assert=require("node:assert/strict");
const Room=require("../world-room");
const MapView=require("../world-map");
const Interior=require("../world-interior");
const Art=require("../world-art");
const atlas=require("../world-illustration-data");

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
