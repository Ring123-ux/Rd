const {test}=require("node:test");
const assert=require("node:assert/strict");
const Room=require("../world-room");
const MapView=require("../world-map");
const Interior=require("../world-interior");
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
     const before=size(Interior.originalFurniture(ctx,base,g,images));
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
