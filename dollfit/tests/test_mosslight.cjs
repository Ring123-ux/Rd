const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const Room=require('../world-room'),Art=require('../world-art'),meta=require('../world-illustration-data'),map=require('../world-map');
test('every catalogue item and back view have valid atlas bounds',()=>{
 assert.equal(Object.keys(Room.catalog).length,36);
 for(const key of Object.keys(Room.catalog)) assert.ok(meta.frames[key]);
 for(const [file,x,y,w,h] of Object.values(meta.frames)){
   assert.ok(w>0 && h>0 && x+w<=meta.sizes[file][0] && y+h<=meta.sizes[file][1]);
 }
 assert.equal(Object.keys(meta.frames).filter(key=>key.endsWith('-back')).length,12);
});
test('original furniture and the painted stairs line up with fitted canvas coordinates',()=>{
 for(const size of [390,700,1400]){
   const g=map.projection({room:'home:room'},size,800), pose=Room.initial().items.find(i=>i.type==='sofa');
   const original={};
   const ctx=new Proxy({}, {get:()=>()=>{}});
   const hits=Art.furniture(ctx,pose,Room.initial(),g,new Map([['/assets/town-illustration/room-original.webp',original]]));
   assert.ok(hits.right>hits.left && hits.bottom>hits.top);
   assert.deepEqual(g.at(...g.project(Room.door[0]+.5,Room.door[1]+.5)),Room.door);
 }
});
test('small objects sit on the table while floor rugs never block walking',()=>{
 const layout=Room.initial(), table=layout.items.find(i=>i.type==='roundtable'),
   mug={id:'test-mug',type:'mug',x:table.x,y:table.y,rotation:0,tone:'cream'},parent=Art.support(layout,mug);
 assert.equal(parent.type,'roundtable');assert.ok(Room.catalog[parent.type].surface>0);
 const rug=layout.items.find(i=>i.type==='rug');assert.ok(Room.fits(layout,{...rug,x:3,y:3}));
 const painting={id:'wall',type:'painting',x:6,y:1,rotation:0,tone:'cream'};
 assert.equal(Room.fits(layout,painting),false);painting.x=13;assert.equal(Room.fits(layout,painting),true);
 assert.ok(Room.place(layout,{...painting,x:0,y:0}));
});
test('furniture previews crop empty atlas margins and native shares identical art logic',()=>{
 for(const type of Object.keys(Room.catalog)){const [file,,,w,h]=meta.frames[type],t=Art.thumbnail(type),scale=t.width/meta.sizes[file][0];assert.ok(Math.abs(Math.max(w,h)*scale-72)<.001);}
 for(const name of['world-room.js','world-map.js','world-art.js','world-interior.js','world-illustration-data.js'])assert.equal(fs.readFileSync(path.join(__dirname,'..',name),'utf8'),fs.readFileSync(path.join(__dirname,'../../mobile/wechat/services',name),'utf8'));
});
test('the two room plates and furniture atlases load for a room and do not load for the street',()=>{
 const s={room:'home:test',visiting:{room_layout:Room.initial()}},required=map.requiredAssets(s);
 for(const name of ['room-original','room-clean','furnishings','accessories']){
   const url='/assets/town-illustration/'+name+'.webp';
   assert.ok(required.includes(url));
   assert.ok(!map.requiredAssets({room:'city'}).includes(url));
 }
});
test('walking, pathfinding and furniture agree at the expanded room edges',()=>{
 const home='home:larger';
 const x=Room.width-2,y=Room.height-2,layout=Room.initial();
 const plant={id:'new-corner',type:'plant',x,y,rotation:0,tone:'sage'};
 map.configure(home,layout);
 assert.ok(x>=23&&y>=17);
 assert.ok(map.walkable(home,x,y));
 assert.deepEqual(map.path(home,Room.entry,[x,y]).at(-1),[x,y]);
 assert.ok(Room.fits(layout,plant));
 assert.ok(!Room.fits(layout,{...plant,x:Room.entry[0]}));
 assert.ok(!Room.fits(layout,{...plant,y:Room.height-1}));
 map.configure(home,{...layout,items:[...layout.items,plant]});
 assert.ok(!map.walkable(home,x,y));
 assert.equal(map.points({room:home,x:Room.entry[0],y:Room.entry[1]}).at(-1).y,y);
});
