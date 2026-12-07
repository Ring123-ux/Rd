const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const Room=require('../world-room'),Art=require('../world-art'),meta=require('../mosslight-art'),map=require('../world-map');
test('every catalogue item has all four baked directions and valid opaque hit bounds',()=>{
 assert.equal(Object.keys(Room.catalog).length,36);
 for(const key of Object.keys(Room.catalog)){assert.equal(meta.frames[key].length,4);for(const f of meta.frames[key]){assert.ok(f.unit>0&&f.w===192&&f.h===192);assert.ok(f.bounds.w>0&&f.bounds.h>0);assert.ok(f.bounds.x+f.bounds.w<=f.w);}}
 assert.equal(Object.keys(meta.room_shells).length,24);
});
test('baked ground origins line up with the walking grid at every display size',()=>{
 for(const u of[8,17,26]){let args;const ctx={drawImage(...v){args=v;}},f=meta.frames.wardrobe[1],x=173,y=201;
 Art.blit(ctx,{},f,x,y,u);const scale=u/f.unit;
 assert.ok(Math.abs(args[5]+f.originX*scale-x)<1e-8);
 assert.ok(Math.abs(args[6]+f.originY*scale-y)<1e-8);
 }
});
test('small objects sit on the table while floor rugs never block walking',()=>{
 const layout=Room.initial(),mug=layout.items.find(i=>i.type==='mug'),parent=Art.support(layout,mug);
 assert.equal(parent.type,'table');assert.ok(Room.catalog[parent.type].surface>0);
 const rug=layout.items.find(i=>i.type==='rug');assert.ok(Room.fits(layout,{...rug,x:3,y:3}));
 const painting={id:'wall',type:'painting',x:6,y:1,rotation:0,tone:'cream'};
 assert.equal(Room.fits(layout,painting),false);painting.x=13;assert.equal(Room.fits(layout,painting),true);
 assert.ok(Room.place(layout,{...painting,x:0,y:0}));
});
test('furniture previews crop empty atlas margins and native shares identical art logic',()=>{
 for(const type of Object.keys(Room.catalog)){const f=meta.frames[type][0],t=Art.thumbnail(type),scale=t.width/meta.atlasWidth;assert.ok(Math.abs(Math.max(f.bounds.w,f.bounds.h)*scale-72)<.001);}
 for(const name of['world-room.js','world-map.js','world-art.js','mosslight-art.js'])assert.equal(fs.readFileSync(path.join(__dirname,'..',name),'utf8'),fs.readFileSync(path.join(__dirname,'../../mobile/wechat/services',name),'utf8'));
});
test('asset requests follow the room palette and use immutable content fingerprints',()=>{
 const s={room:'home:test',visiting:{room_layout:Room.initial()}},required=map.requiredAssets(s);
 const furnishings=required.filter(url=>url.startsWith('/assets/mosslight/'));
 assert.ok(furnishings.length>=2);assert.ok(furnishings.every(url=>/^\/assets\/mosslight\/furniture-[A-Za-z0-9_-]+\.webp\?v=[a-f0-9]{10}$/.test(url)));
 assert.ok(required.includes('/assets/town-felt/interior.webp'));
 assert.ok(!map.requiredAssets({room:'city'}).includes('/assets/town-felt/interior.webp'));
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
