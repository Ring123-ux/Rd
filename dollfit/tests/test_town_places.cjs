const test = require("node:test");
const assert = require("node:assert/strict");
const Town = require("../world-map");
const Room = require("../world-room");
const fs = require("node:fs");
const path = require("node:path");

test("each venue has matching local artwork, a resident and a path from the spawn", () => {
  for (const [room, place] of Town.places) {
    const s={room,x:14,y:5,players:[]};
    const host = Town.resident(s);
    assert.equal(host.placeId,place.id);
    assert.ok(Town.path(room,[14,5],[host.x,host.y]).length>0,place.id);
    if (place.animal) assert.equal(Town.resident(s,true).title,"抚摸");
    for(const url of Town.requiredAssets(s)){
      assert.ok(fs.existsSync(path.join(__dirname,'..',url)),url);
    }
    assert.equal(Town.walkable(room,0,0),false);
  }
  assert.equal(Town.nearest({room:"city"}),null);
});

test("native preview selects scenes, interacts and moves furniture without calling the service",async()=>{
  let app,modal;
  global.Page = options => { app=options; };
  global.wx = {
    getStorageSync(){return "";},getDeviceInfo(){return {platform:"devtools"};},
    showModal(m){modal=m;},showToast(){},getSystemInfoSync(){return {};}
  };
  try {
    require("../../mobile/wechat/pages/world/index.js");
    app.setData=function(update){Object.assign(this.data,update);};
    app.onLoad();
    app.canvas={};
    app.visible = true;
    app.startPreview();
    assert.ok(app.data.atlas);
    for(const [,p] of require("../../mobile/wechat/services/world-map").places){
      await app.visitPlace({currentTarget:{dataset:{id:p.id}}});
      assert.equal(app.data.scene,p.name);
      assert.equal(app.data.inHome,false);
      app.useNear();
      assert.ok(modal.title.includes(p.host.name));
      if(p.animal){
        app.talk({kind:"animal"});
        modal.success({confirm:true});
        assert.equal(app.reaction.kind,"animal");
      }
    }
    const urls=[];
    wx.navigateTo=({url})=>urls.push(url);
    await app.visitPlace({currentTarget:{dataset:{id:"river-street"}}});
    app.openVenue();
    assert.equal(urls.pop(),"/pages/shop/index");
    app.api.bootstrap=async()=>({user:null});
    await app.refresh(app.epoch);
    assert.equal(app.scene.room,"place:river-street");
    await app.visitPlace({currentTarget:{dataset:{id:"tailor"}}});
    app.openVenue();
    assert.equal(urls.pop(),"/pages/discover/index?section=makers");
    app.showCommunity();
    assert.equal(urls.pop(),"/pages/community/index");
    await app.goHome();
    const first=app.furnitureState().item;
    assert.equal(first.id,"reference-table");
    const event={currentTarget:{dataset:{}}};
    await app.carry(event);
    assert.ok(app.data.carrying);
    const target=app.landing;
    assert.ok(target && Room.distance(target,app.scene.x,app.scene.y)<=2.25);
    await app.carry(event);
    assert.ok(!app.data.carrying);
    await app.goCity();
    await app.goHome();
    assert.deepEqual(app.scene.visiting.room_layout.items.find(i=>i.id===first.id),target);
  } finally { delete global.Page;delete global.wx; }
});

test("two main pages, own profiles only, no cross-selection by duplicate name",()=>{
  const Entry=require("../world-entry");
  const miniRoot=path.join(__dirname,"../../mobile/wechat");
  const data=JSON.parse(fs.readFileSync(path.join(miniRoot,"app.json"),"utf8"));
  const pack=JSON.parse(fs.readFileSync(path.join(miniRoot,"project.config.json"),"utf8"));
  for (const image of ["assets/home/atelier.jpg","assets/town-felt/actors.png"]){
    assert.ok(fs.existsSync(path.join(miniRoot,image)));
    assert.ok(!pack.packOptions.ignore.some(rule=>rule.value===image));
  }
  assert.deepEqual(data.tabBar.list.map(e=>e.pagePath),["pages/home/index","pages/world/index"]);
  const nativeEntry = require(path.join(miniRoot,"services/world-entry.js"));
  assert.deepEqual(Object.keys(Entry.stops),["tailor","river-street"]);
  for (const id of Object.keys(Entry.stops)) assert.deepEqual(Entry.stops[id],nativeEntry.stops[id]);
  const a={id:"abc",name:"小兔"},b={id:"def",name:"小兔"};
  const old={id:"j1",profile_name:a.name,status:"review",images:{front:"own"}};
  const current={...old,id:"j2",profile_id:a.id};
  assert.equal(Entry.role(null,[],[old]),null);
  assert.equal(Entry.role(b,[a,b],[old,current]),null);
  assert.equal(Entry.role(a,[a,b],[old,current]),current);
  assert.equal(Entry.role(a,[a],[old]),old);
  assert.equal(Entry.change(null,null),null);
  assert.equal(Entry.change(null,{avatar_style:"profile"}),"default");
  assert.equal(Entry.change(current,{avatar_job_id:"j2",avatar_style:"profile"}),null);
  for (const key of Object.keys(Entry.stops)) assert.ok(Town.places.has("place:"+key));
});

test("native home shows the default role without profiles, and only the selected owner's photos", async()=>{
  let page;
  const saved=new Map(), downloaded=[];
  global.Page = options=>{page=options;};
  global.wx = {getStorageSync:key=>saved.get(key),setStorageSync:(key,value)=>saved.set(key,value),
    getMenuButtonBoundingClientRect:()=>null,getSystemInfoSync:()=>({}),getDeviceInfo:()=>({platform:"devtools"})};
  const api=require("../../mobile/wechat/services/dollfit");
  const bootstrap=api.bootstrap,profile=api.getProfile,download=api.connection.download;
  try {
    require("../../mobile/wechat/pages/home/index.js");
    page.setData=patch=>Object.assign(page.data,patch);
    page.onLoad();
    api.bootstrap=async()=>({user:null,profiles:[]});
    await page.refresh();
    assert.equal(page.data.current,null);
    assert.equal(page.data.photo,"");
    const profiles=[{id:"a".repeat(32),name:"小花"},{id:"b".repeat(32),name:"云朵"}];
    api.bootstrap=async()=>({user:{id:"owner"},profiles});
    api.getProfile=async id=>({photos:{front:"/media/original/"+id+"/front.png"}});
    api.connection.download=async url=>{downloaded.push(url);return url;};
    page.api.worldRead=async()=>({jobs:[]});
    await page.refresh();
    assert.equal(page.data.current.name,"小花");
    await page.pick(profiles[1]);
    assert.ok(page.data.photo.includes(profiles[1].id));
    assert.equal(downloaded.length,2);
    api.bootstrap=async()=>({user:{id:"second"},profiles:[]});
    await page.refresh();
    assert.equal(page.data.photo,"");
    assert.equal(page.data.current,null);
  } finally {
    api.bootstrap=bootstrap;api.getProfile=profile;api.connection.download=download;
    delete global.Page;delete global.wx;
  }
});
