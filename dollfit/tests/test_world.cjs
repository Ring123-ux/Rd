const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");
const map = require("../world-map");
const root = path.join(__dirname, "..");
const owner = "a".repeat(32);

async function page(signed = false, settings = {}) {
  const dom = new JSDOM(
    fs.readFileSync(path.join(root, "world.html"), "utf8"),
    {
      url: "https://local.invalid/world.html",
      runScripts: "outside-only",
      pretendToBeVisual: true,
    },
  );
  const w = dom.window,
    calls = [],
    timers = [];
  let logged = signed,
    expiry = false,
    joined = false;
  let clock = 10000,
    raf,
    finishSync;
  const draws = [],
    cameraViews = [];
  w.Date.now = () => clock;
  const home = {
    owner: { id: owner, display_name: "本机测试" },
    mine: true,
    title: "测试小家",
    access: "friends",
    show_wardrobe: false,
    palette: "rose",
    outfit: "sage",
    hair: "brown",
    skin: "peach",
    lot: 0,
    neighborhood: 0,
    welcome: "", room_layout:require("../world-room").initial(), layout_revision:0,
  };
  if(settings.byCloset){
    const wardrobe=home.room_layout.items.find(i=>i.type==="wardrobe");
    home.room_layout.items=[{...wardrobe,x:7,y:15,rotation:0}];
  }
  let state = {
    room: "home:" + owner,
    x: 11,
    y: 14,
    home,
    visiting: home,
    houses: [home],
    neighborhood: 0,
    neighborhoods: 1,
    players: [
      {
        user: home.owner,
        x: 11,
        y: 14,
        outfit: "sage",
        hair: "brown",
        skin: "peach",
      },
    ],
  };
  w.HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  w.HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
    this.dispatchEvent(new w.Event("close"));
  };
  w.HTMLCanvasElement.prototype.getContext = () => ({ setTransform() {} });
  w.HTMLCanvasElement.prototype.getBoundingClientRect = () => ({
    left: 0,
    top: 0,
    width: 900,
    height: 600,
  });
  w.HTMLElement.prototype.setPointerCapture = function () {};
  w.requestAnimationFrame = (callback) => {
    raf = callback;
    return 1;
  };
  w.cancelAnimationFrame = () => {};
  w.setInterval = (callback, ms) => {
    timers.push({ callback, ms });
    return timers.length;
  };
  w.clearInterval = () => {};
  w.matchMedia = () => ({ matches: true });
  w.fetch = async (url, options = {}) => {
    const body = options.body ? JSON.parse(options.body) : undefined;
    calls.push({ url, body });
    let result = {},
      status = 200;
    if (url === "/api/bootstrap")
      result = {
        user: logged ? { id: owner, name: "local_owner", admin: false } : null,
        token: "test-token",
        test_entry: !!settings.testEntry,
        profiles: [],
        ephemeral_storage: true,
        features: { pixel_world: true,walkable_homes:!!settings.living },
      };
    else if (url === "/api/auth/login" || url === "/api/auth/play")
      logged = true;
    else if (url === "/api/social/world/life")
      result = {now:10,coins:90,v:1,dolls:[],pets:{},bag:{sofa:2},plots:Array(6).fill(null)};
    else if (url === "/api/social/world/bootstrap")
      result = { enrolled: joined };
    else if (url === "/api/social/world/join") {
      joined = true;
      result = state;
    } else if (url === "/api/social/world/sync") {
      if (settings.offline) throw new TypeError("Failed to fetch");
      if (expiry) {
        status = 401;
        result = { error: "请先登录。" };
      } else {
        [state.x, state.y] = body.target;
        state.players[0] = { ...state.players[0], x: state.x, y: state.y };
        result = state;
      }
    } else if (url === "/api/social/world/heartbeat") result = state;
    else if (url === "/api/social/world/enter") {
      state = {
        ...state,
        room: body.room,
        x: body.room === "city" ? map.town.spawn[0] : body.room.startsWith("place:") ? 14 : 11,
        y: body.room === "city" ? map.town.spawn[1] : body.room.startsWith("place:") ? 5 : 14,
        visiting: body.room.startsWith("home:") ? home : null,
      };
      state.players[0] = { ...state.players[0], x: state.x, y: state.y };
      result = state;
    } else if (url === "/api/social/world/settings") {
      Object.assign(home, body);
      result = home;
    } else if (url === "/api/social/world/room-save") {
      home.room_layout = body.layout;
      home.layout_revision = (home.layout_revision || 0) + 1;
      result = home;
    } else if (url === "/api/social/conversations")
      result = { conversations: [] };
    else if (url === "/api/social/contacts") result={friends:[],requests:[]};
    else if (url === "/api/social/member-settings") result = { ok: true };
    else throw Error("Unexpected request " + url);
    const snapshot = JSON.parse(JSON.stringify(result));
    if (url === "/api/social/world/sync" && settings.slow)
      await new Promise((resolve) => (finishSync = resolve));
    return {
      ok: status === 200,
      status,
      json: async () => snapshot,
    };
  };
  w.eval(fs.readFileSync(path.join(root, "world-entry.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-town-data.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-room.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-illustration-data.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-interior.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-felt-actors.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-art.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-terrain.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-camera.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-collision.js"), "utf8"));
  for (const file of ["doll-rig.js", "doll-skins.js","doll-bjd.js"]) w.eval(fs.readFileSync(path.join(root, file), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-walk.js"), "utf8"));
  for (const script of ["world-stage.js","atelier-preview.js","world-studio.js"]) w.eval(fs.readFileSync(path.join(root,script),"utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-map.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-features.js"), "utf8"));
  w.DollTown.draw = (ctx, s, width, height, options) => {
    draws.push(s);
    cameraViews.push({ ...options.camera });
    return {
      ...map.projection(s, width, height, options.camera),
      hit: () => s.room==="city" ? {point:{placeId:"park"}} : null,
    };
  };
  w.eval(fs.readFileSync(path.join(root, "world-motion.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "world-joystick.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(root, "friends.js"), "utf8"));
  for(const script of ["village.js","town-life.js","town-feed.js","town-creatures.js","town-garden.js","town-homes.js","world.js"])w.eval(fs.readFileSync(path.join(root,script),"utf8"));
  const settle = async () => {
    for (let n = 0; n < 25; n++) await new Promise((r) => setImmediate(r));
  };
  await settle();
  const click = (id) => w.document.querySelector(id).click();
  return {
    w,
    calls,
    timers,
    click,
    settle,
    async advance(ms) {
      for (let t = 0; t < ms; t += 16) {
        clock += Math.min(16, ms - t);
        raf?.(clock);
      }
      await settle();
    },
    poll: () => timers.find(t=>t.ms===420).callback(true),
    self: () => draws.at(-1)?.players.find((p) => p.user.id === owner),
    camera: () => cameraViews.at(-1),
    resolveSync() {
      finishSync?.();
    },
    expire() {
      expiry = true;
      logged = false;
    },
    close() {
      dom.window.close();
    },
  };
}

test("pathfinder routes across a venue and around home furniture without diagonal teleporting", () => {
  for (const [room, start, end] of [
    ["place:orchard", [14,5], [8,7]],
    ["home:x", [11, 14], [18, 5]],
  ]) {
    const result = map.path(room, start, end);
    assert.ok(result.length);
    let previous = start;
    for (const point of result) {
      assert.ok(map.walkable(room, ...point));
      assert.equal(
        Math.abs(point[0] - previous[0]) + Math.abs(point[1] - previous[1]),
        1,
      );
      previous = point;
    }
    assert.deepEqual(previous, end);
  }
  assert.deepEqual(map.path("home:x", [11, 14], [3, 4]), []);
  assert.equal(map.walkable("city", 37, 41), false);
});

test("web town loads the walking rig before rendering players", () => {
  const html = fs.readFileSync(path.join(root, "world.html"), "utf8");
  assert.match(html, /world-felt-actors\.js[^]*world-walk\.js[^]*world-map\.js/);
  assert.doesNotMatch(html, /carry-controls|搬起|放下家具/);
  assert.doesNotMatch(fs.readFileSync(path.join(root, "world.js"), "utf8"), /furniture\/(lift|drop)|carrying/);
});

test("the home decoration rail has a free rotation slider without grid sizes", async()=>{
 const p=await page(true);
 try{
  p.click("#join");await p.settle();p.click("#decorate");await p.settle();
  const doc=p.w.document;
  assert.match(doc.querySelector(".rail:last-child").textContent,/苔绿双人沙发 ×1/);
  p.click(".rail:last-child button");await p.settle();
  assert.doesNotMatch(doc.querySelector(".rail:first-child").textContent,/\d×\d/);
  const slider=doc.querySelector(".rail input[type=range]");
  assert.equal(slider.max,"359");
  slider.value="127";slider.dispatchEvent(new p.w.Event("input"));
  assert.equal(doc.querySelector(".rail output").textContent,"127°");
  assert.match(doc.querySelector(".rail:last-child").textContent,/背包空了/);
 }finally{p.close()}
});

test("mobile town corrects the drawing buffer after layout settles without a window resize", async () => {
  const p = await page();
  try {
    const canvas = p.w.document.querySelector("#town");
    p.w.devicePixelRatio = 3;
    let box = {width:300,height:150};
    canvas.getBoundingClientRect = () => ({left:0,top:0,...box});
    p.click("#preview");
    p.w.dispatchEvent(new p.w.Event("resize"));
    await p.advance(32);
    const pixels = () => [canvas.width, canvas.height];
    assert.deepEqual(pixels(), [900,450]);

    // The WeChat viewport can finish layout after the last window resize.
    box = {width:402,height:572};
    await p.advance(32);
    assert.deepEqual(pixels(), [1206,1716]);
    p.click("#go-city");
    await p.settle();
    box = {width:402,height:616.5};
    p.click('[data-destination="photo-studio"]');
    await p.advance(32);
    assert.equal(p.w.document.querySelector("#scene-name").textContent, "娃友相馆");
    assert.deepEqual(pixels(), [1206,1850]);

    // A collapsed view should retain its last usable buffer until layout recovers.
    box = {width:0,height:0};
    await p.advance(32);
    assert.deepEqual(pixels(), [1206,1850]);
    p.w.devicePixelRatio = 1.5;
    box = {width:375,height:551};
    await p.advance(32);
    assert.deepEqual(pixels(), [563,827]);
    let writes = 0;
    const changes = new p.w.MutationObserver(records=>{writes+=records.length});
    changes.observe(canvas, {attributes:true,attributeFilter:["width","height"]});
    await p.advance(64);
    assert.equal(writes+changes.takeRecords().length,0);
    changes.disconnect();
  } finally {
    p.close();
  }
});

test("guest preview never enrolls users or claims fabricated online players", async () => {
  const p = await page();
  try {
    assert.equal(p.w.document.querySelector("#intro").hidden, false);
    p.click("#preview");
    p.click("#go-home");
    await p.settle();
    assert.equal(
      p.w.document.querySelector("#scene-name").textContent,
      "体验小家",
    );
    assert.equal(p.w.document.querySelector("#presence"), null);
    assert.equal(p.w.document.querySelector("#storage-warning"), null);
    assert.ok(!p.calls.some((c) => c.url.includes("/world/join")));
  } finally {
    p.close();
  }
});

test("garden uses a private local walker and two rows of three beds", async () => {
  const p=await page(true);
  try {
    p.click("#join"); await p.settle();
    p.click("#garden-door"); await p.settle();
    const doc=p.w.document,ground=doc.querySelector("#garden-ground");
    const plots=[...ground.querySelectorAll(".plot")];
    assert.equal(plots.length,6);
    assert.equal(new Set(plots.map(b=>b.style.top)).size,2);
    for(const row of [plots.slice(0,3),plots.slice(3)]){
      assert.equal(new Set(row.map(b=>b.style.top)).size,1);
      assert.equal(new Set(row.map(b=>b.style.left)).size,3);
    }
    Object.defineProperties(ground,{clientWidth:{value:390},clientHeight:{value:710}});
    const walker=doc.querySelector("#garden-walker");
    walker.getContext=()=>({setTransform(){},clearRect(){},beginPath(){},ellipse(){},fill(){}});
    const rendered=[];
    p.w.DollWalk={...p.w.DollWalk,draw:(_,user)=>rendered.push(user.user.id)};
    await p.advance(64);
    const start=parseFloat(walker.style.left);
    const key=type=>doc.body.dispatchEvent(new p.w.KeyboardEvent(type,{key:"ArrowRight",bubbles:true}));
    key("keydown");await p.advance(280);key("keyup");
    const end=parseFloat(walker.style.left);
    assert.ok(end>start);
    assert.equal(rendered.at(-1),owner);
    await p.advance(100);
    assert.equal(parseFloat(walker.style.left),end);
    assert.equal(doc.querySelector("#back-house, .garden-tip"),null);
    assert.equal(doc.querySelectorAll("button.plot").length,0);
    ground.click();await p.advance(100);
    assert.equal(parseFloat(walker.style.left),end);
    p.click("#garden-entrance");await p.advance(64);
    assert.equal(doc.querySelector("#backyard").hidden,true);
    assert.equal(p.self().x,11);
  }finally{p.close()}
});

test("logging in from home resumes the private garden", async () => {
  const p = await page();
  try {
    p.click("#preview");await p.settle();
    p.click("#garden-door");await p.settle();
    assert.equal(p.w.document.querySelector("#world-auth").open, true);
    p.w.document.querySelector("#auth-name").value = "local_owner";
    p.w.document.querySelector("#auth-password").value = "local-password-long";
    p.w.document
      .querySelector("#auth-form")
      .dispatchEvent(
        new p.w.Event("submit", { bubbles: true, cancelable: true }),
      );
    await p.settle();
    assert.equal(p.w.document.querySelectorAll("#plots .plot").length,6);
    assert.equal(
      p.calls.filter((c) => c.url === "/api/social/world/join").length,
      1,
    );
    assert.equal(p.w.document.querySelector("#auth-password").value, "");
  } finally {
    p.close();
  }
});

test("a held pointer moves fractionally and release stops before the next cell", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    p.click("#go-home"); await p.settle();
    const b = p.w.document.querySelector('[data-move="up"]');
    b.dispatchEvent(
      new p.w.Event("pointerdown", { bubbles: true, cancelable: true }),
    );
    await p.advance(80);
    b.dispatchEvent(new p.w.Event("pointerup", { bubbles: true }));
    const released=p.self().drawY;
    assert.ok(released>13 && released<14);
    assert.equal(p.calls.filter((c) => c.url.endsWith("/sync")).length, 0);
    await p.advance(80);
    await p.poll();
    const calls = p.calls.filter((c) => c.url === "/api/social/world/sync");
    assert.equal(calls.length, 1);
    assert.ok(Math.abs(calls[0].body.target[1] - released) < 1e-8);
    assert.equal(calls[0].body.motion_mode, "continuous-v1");
  } finally {
    p.close();
  }
});

test("join puts the player at home with just the four core destinations", async () => {
  const p = await page(true);
  try {
    p.click("#join"); await p.settle();
    const doc = p.w.document;
    assert.equal(doc.querySelector("#game").dataset.view,"home");
    assert.equal(doc.querySelector("#neighbors,#settings,#presence,#leave-guest-note,#camera-places,#dock-mail,#dock-community"),null);
    assert.deepEqual([...doc.querySelectorAll(".world-dock button")].map(n=>n.textContent),["回家","地图","宠物","好友"]);
    assert.ok(!p.calls.some(c=>c.url.endsWith("/enter")));
    p.click("#dock-friends"); await p.settle();
    assert.equal(doc.querySelector("#world-chat").open,true);
    p.click("#friend-add"); await p.settle();
    assert.equal(doc.querySelector("#friend-new").hidden,false);
    assert.equal(doc.querySelector("#world-chat a"),null);
  } finally { p.close(); }
});

test("expired sessions clear private frames and presence before asking for sign-in", async () => {
  const p = await page(true,{byCloset:true});
  try {
    p.click("#join");
    await p.settle();
    p.click("#go-home"); await p.settle();
    assert.equal(p.w.document.querySelector("#room-actions"),null);
    assert.equal(p.w.document.querySelector("#interact").hidden,false);
    p.click("#interact[data-action=wardrobe]");
    await p.settle();
    p.w.document.querySelector("#world-tools").close();
    p.expire();
    const b = p.w.document.querySelector('[data-move="up"]');
    b.dispatchEvent(
      new p.w.Event("pointerdown", { bubbles: true, cancelable: true }),
    );
    b.dispatchEvent(new p.w.Event("pointerup", { bubbles: true }));
    await p.advance(160);
    await p.poll();
    await p.settle();
    assert.equal(
      p.w.document.querySelector("#tools-frame").getAttribute("src"),
      null,
    );
    assert.equal(p.w.document.querySelector("#world-auth").open, true);
    assert.equal(p.w.document.querySelector("#intro").hidden,false);
  } finally {
    p.close();
  }
});

test("closing the closet after its logout clears the previous owners town state", async () => {
  const p = await page(true,{byCloset:true});
  try {
    p.click("#join");
    await p.settle();
    assert.equal(p.w.document.querySelector("#room-actions"),null);
    assert.equal(p.w.document.querySelector("#interact").hidden,false);
    p.click("#interact[data-action=wardrobe]");
    await p.settle();
    p.expire();
    p.w.document.querySelector("#world-tools").close();
    await p.settle();
    assert.equal(
      p.w.document.querySelector("#tools-frame").getAttribute("src"),
      null,
    );
    assert.equal(p.w.document.querySelector("#intro").hidden, false);
    assert.equal(p.w.document.querySelector("#intro").hidden,false);
  } finally {
    p.close();
  }
});

test("restoring the page from browser cache resumes the town sync loop", async () => {
  const p = await page(true);
  try {
    p.w.dispatchEvent(new p.w.Event("pagehide"));
    const count = p.timers.length;
    const show = new p.w.Event("pageshow");
    Object.defineProperty(show, "persisted", { value: true });
    p.w.dispatchEvent(show);
    assert.equal(p.timers.length, count + 1);
    assert.equal(p.timers.at(-1).ms, 420);
  } finally {
    p.close();
  }
});

test("a delayed server response cannot freeze or rewind locally predicted walking", async () => {
  const p = await page(true, { slow: true });
  try {
    p.click("#join");
    await p.settle();
    p.click("#go-home"); await p.settle();
    const b = p.w.document.querySelector('[data-move="up"]');
    b.dispatchEvent(
      new p.w.Event("pointerdown", { bubbles: true, cancelable: true }),
    );
    await p.advance(160);
    const pending = p.poll();
    await p.settle();
    await p.advance(480);
    const predicted=p.self().y;
    assert.ok(predicted<11.5 && predicted>8);
    b.dispatchEvent(new p.w.Event("pointerup", { bubbles: true }));
    p.resolveSync();
    await pending;
    await p.advance(16);
    assert.ok(
      p.self().y <= predicted + 1e-8,
      "older acknowledged tile must not rewind the local avatar",
    );
    assert.equal(p.calls.filter((c) => c.url.endsWith("/sync")).length, 1);
  } finally {
    p.resolveSync();
    p.close();
  }
});

test("network failure leaves local walking active and prevents offline room changes", async () => {
  const p = await page(true, { offline: true, byCloset:true });
  try {
    p.click("#join");
    await p.settle();
    p.click("#go-home"); await p.settle();
    await p.poll();
    assert.equal(p.w.document.querySelector("#connection").hidden,false);
    const b = p.w.document.querySelector('[data-move="left"]');
    b.dispatchEvent(
      new p.w.Event("pointerdown", { bubbles: true, cancelable: true }),
    );
    await p.advance(480);
    b.dispatchEvent(new p.w.Event("pointerup", { bubbles: true }));
    assert.ok(p.self().x<9 && p.self().x>7);
    const before=p.calls.filter(c=>c.url.endsWith("/enter")).length;
    assert.equal(p.w.document.querySelector("#camera-places"),null);
    assert.equal(p.calls.filter(c=>c.url.endsWith("/enter")).length,before);
    assert.equal(p.w.document.querySelector("#world-auth").open, false);
    assert.equal(p.w.document.querySelector("#room-actions"),null);
    assert.equal(p.w.document.querySelector("#interact").hidden,false);
    p.click("#interact[data-action=wardrobe]");
    await p.settle();
    assert.equal(p.w.document.querySelector("#world-tools").open, false);
  } finally {
    p.close();
  }
});

test("nickname-only entry resumes the garden without password or invitation", async () => {
  const p = await page(false, { testEntry: true });
  try {
    p.click("#preview");await p.settle();
    p.click("#garden-door");await p.settle();
    assert.equal(p.w.document.querySelector("#auth-password").required, false);
    p.w.document.querySelector("#auth-nickname").value = "奶油棉花";
    p.w.document
      .querySelector("#auth-form")
      .dispatchEvent(new p.w.Event("submit", { cancelable: true }));
    await p.settle();
    const call = p.calls.find((c) => c.url === "/api/auth/play");
    assert.equal(call.body.nickname, "奶油棉花");
    assert.equal(p.w.document.querySelectorAll("#plots .plot").length,6);
    assert.equal(
      p.calls.filter((c) => c.url === "/api/social/world/join").length,
      1,
    );
  } finally {
    p.close();
  }
});
test("decoration saves a real layout and cancel never sends another save", async()=>{
 const p=await page(true);
 try{
  p.click("#join");await p.settle();
  p.click("#decorate");await p.settle();
  p.click(".rail:last-child button");await p.settle();
  p.click(".rail .primary");await p.settle();
  const save=p.calls.find(c=>c.url.endsWith("/room-save"));
  assert.equal(save.body.layout.items.length,require("../world-room").initial().items.length+1);
  assert.equal(save.body.revision,0);
  p.click("#decorate");await p.settle();
  p.click(".rail:first-child button:nth-child(2)");await p.settle();
  assert.equal(p.calls.filter(c=>c.url.endsWith("/room-save")).length,1);
 }finally{p.close()}
});

test("isometric projection converts ground cells without losing coordinates", () => {
  for (const room of ["city", "home:test"]) {
    const g = map.projection({ room, x: 11, y: 14 }, 390, 500);
    for (const [x, y] of [
      [3, 3],
      [11, 14],
      [18, 6],
    ])
      assert.deepEqual(g.at(...g.project(x + 0.5, y + 0.5)), [x, y]);
  }
  const Room = require("../world-room"),
    layout = Room.initial();
  layout.items.find((i) => i.type === "wardrobe").x = 12;
  map.configure("home:moved", layout);
  assert.equal(map.walkable("home:moved", 12, 3), false);
  assert.equal(map.walkable("home:moved", 20, 3), true);
  const web = Room.catalog, native = require("../../mobile/wechat/services/world-room").catalog;
  assert.equal(web.mailbox.action, undefined);
  for(const id of ["wardrobe","desk","bed"])assert.deepEqual(web[id],native[id]);
  for(const id of ["rose","iris","tulip","daisy"])assert.ok(web[id]);
});
const pointer = (w, target, type, x, y, id = 1) => {
  const e = new w.Event(type, { bubbles: true, cancelable: true });
  Object.assign(e, {
    clientX: x,
    clientY: y,
    pointerId: id,
    pointerType: "mouse",
    button: 0,
  });
  target.dispatchEvent(e);
};
test("home drag cannot pan the room, walk the doll or send commands", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    const canvas = p.w.document.querySelector("#town");
    canvas.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      width: 900,
      height: 600,
    });
    await p.advance(32);
    const before = JSON.stringify(p.self()),
      view = { ...p.camera() },
      requests = p.calls.length;
    pointer(p.w, canvas, "pointerdown", 400, 320);
    pointer(p.w, canvas, "pointermove", 470, 360);
    await p.advance(32);
    assert.equal(p.camera().cx, view.cx);
    pointer(p.w, canvas, "pointermove", 400, 320);
    pointer(p.w, canvas, "pointerup", 400, 320);
    await p.advance(32);
    assert.equal(JSON.stringify(p.self()), before);
    assert.equal(p.calls.length, requests);
  } finally {
    p.close();
  }
});
test("the portrait atlas blocks all zoom and movement", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    p.click("#go-city"); await p.settle();
    const canvas = p.w.document.querySelector("#town");
    canvas.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      width: 900,
      height: 600,
    });
    await p.advance(32);
    const requests = p.calls.length;
    const e = new p.w.WheelEvent("wheel", {
      clientX: 500,
      clientY: 300,
      deltaY: -220,
      cancelable: true,
    });
    canvas.dispatchEvent(e);
    await p.advance(32);
    assert.ok(e.defaultPrevented);
    assert.equal(p.w.document.querySelector("#village-map").hidden,false);
    assert.equal(p.w.document.querySelector("#camera-reset"),null);
    assert.equal(p.w.document.querySelector("#camera-locate"),null);
    await p.advance(32);
    const view = p.camera();
    const up = p.w.document.querySelector("[data-move=up]");
    up.dispatchEvent(new p.w.Event("pointerdown"));
    up.dispatchEvent(new p.w.Event("pointerup"));
    await p.advance(160);
    assert.deepEqual(p.camera(), view);
    assert.equal(p.calls.length, requests);
  } finally {
    p.close();
  }
});
test("pinch and finger handoff in the home never zoom or trigger a walk", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    const canvas = p.w.document.querySelector("#town");
    canvas.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      width: 900,
      height: 600,
    });
    await p.advance(32);
    const before = JSON.stringify(p.self()),
      requests = p.calls.length;
    const finger = (type, x, y, id) => {
      const e = new p.w.Event(type, { bubbles: true, cancelable: true });
      Object.assign(e, {
        clientX: x,
        clientY: y,
        pointerId: id,
        pointerType: "touch",
        button: 0,
      });
      canvas.dispatchEvent(e);
    };
    const initialZoom=p.camera().zoom;
    finger("pointerdown", 300, 300, 1);
    finger("pointerdown", 400, 300, 2);
    finger("pointermove", 250, 300, 1);
    finger("pointermove", 450, 300, 2);
    await p.advance(32);
    assert.equal(p.camera().zoom, initialZoom);
    finger("pointerup", 450, 300, 2);
    finger("pointermove", 260, 320, 1);
    finger("pointerup", 260, 320, 1);
    await p.advance(32);
    assert.equal(JSON.stringify(p.self()), before);
    assert.equal(p.calls.length, requests);
  } finally {
    p.close();
  }
});
test("web joystick steers locally, clamps the thumb, and releases even outside its base", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    p.click("#go-home"); await p.settle();
    const s = p.w.document.querySelector("#joystick");
    s.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      width: 100,
      height: 100,
    });
    await p.advance(32);
    const before = p.self();
    pointer(p.w, s, "pointerdown", 50, 50);
    pointer(p.w, s, "pointermove", 140, 50);
    await p.advance(800);
    assert.ok(p.self().x > before.x);
    assert.ok(s.classList.contains("engaged"));
    assert.equal(p.calls.filter((c) => c.url.endsWith("/sync")).length, 0);
    pointer(p.w, s, "pointerup", 180, 40);
    await p.advance(500);
    const stopped = JSON.stringify(p.self());
    await p.advance(1000);
    assert.equal(JSON.stringify(p.self()), stopped);
    assert.equal(s.style.getPropertyValue("--stick-x"), "0px");
  } finally {
    p.close();
  }
});
test("web joystick ignores a second finger and cancels on interruption or opening a dialog", async () => {
  const p = await page(true);
  try {
    p.click("#join");
    await p.settle();
    p.click("#go-home"); await p.settle();
    const s = p.w.document.querySelector("#joystick");
    s.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      width: 100,
      height: 100,
    });
    pointer(p.w, s, "pointerdown", 90, 50, 1);
    pointer(p.w, s, "pointerdown", 50, 5, 2);
    pointer(p.w, s, "pointerup", 50, 5, 2);
    assert.ok(s.classList.contains("engaged"));
    pointer(p.w, s, "pointercancel", 90, 50, 1);
    assert.equal(s.classList.contains("engaged"), false);
    pointer(p.w, s, "pointerdown", 90, 50, 3);
    p.click("#account");
    await p.settle();
    assert.equal(s.classList.contains("engaged"), false);
    await p.advance(500);
    const stopped = JSON.stringify(p.self());
    await p.advance(800);
    assert.equal(JSON.stringify(p.self()), stopped);
  } finally {
    p.close();
  }
});
test("the atlas opens each venue as a shared room and a return restores the atlas",async()=>{
  const p=await page(true);
  try {
    p.click("#join");
    await p.settle();
    await p.advance(32);
    p.click("#go-city"); await p.settle(); await p.advance(32);
    assert.equal(p.w.document.querySelector("#village-map").hidden,false);
    assert.ok(p.w.document.querySelector("#joystick").hidden);
    const canvas=p.w.document.querySelector("#town");
    pointer(p.w,canvas,"pointerdown",400,300);
    pointer(p.w,canvas,"pointermove",460,340);
    pointer(p.w,canvas,"pointerup",460,340);
    await p.advance(32);
    assert.equal(p.w.document.querySelectorAll("#stops button").length,11);
    p.click("#stops [data-destination=park]");
    await p.settle();
    await p.advance(32);
    assert.ok(p.calls.some(c=>c.url.endsWith("/enter") && c.body.room==="place:park"));
    assert.equal(p.w.document.querySelector("#scene-name").textContent,"风铃公园");
    assert.equal(p.self().x,14);
    assert.equal(p.w.document.querySelector("#joystick").hidden,false);
    assert.equal(p.w.document.querySelector("#interact").hidden,true);
    p.click("#go-city");
    await p.settle();
    await p.advance(32);
    assert.equal(p.w.document.querySelector("#village-map").hidden,false);
  } finally { p.close(); }
});
test("home no longer offers furniture transport",async()=>{
  const p=await page(true,{living:true});
  try {
    p.click("#join"); await p.settle();
    p.click("#go-home"); await p.settle(); await p.advance(32);
    assert.equal(p.w.document.querySelector("#cottage-frame"),null);
    assert.equal(p.w.document.querySelector(".carry-controls,#carry,#carry-next,#carry-cancel"),null);
    assert.ok(!p.calls.some(c=>c.url.includes("furniture-")));
  } finally { p.close(); }
});
