"use strict";
(function () {
  const map = DollTown,
    $ = (s) => document.querySelector(s),
    canvas = $("#town"),
    ctx = canvas.getContext("2d");
  const uuid = () =>
    window.crypto?.randomUUID
      ? crypto.randomUUID().replace(/-/g, "")
      : Array.from(crypto.getRandomValues(new Uint8Array(16)), (v) =>
          v.toString(16).padStart(2, "0"),
        ).join("");
  const key = () => "world_" + uuid();
  let account = { user: null, token: "" },
    mode = "preview",
    active = false,
    enrolled = false,
    clientId = uuid();
  let state = previewState(),
    path = [],
    destination = null,
    pendingPoint = null,
    held = "",
    geometry,
    lastFrame = 0,
    sceneEpoch = 0;
  let syncing = false,
    lastSync = 0,
    frameId = 0,
    command = Promise.resolve(),
    toastTimer,
    authResume,
    authMode = "login";
  const visuals = new Map();
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)") || {
    matches: false,
  };
  const spriteImages = new Map(),
    spritePending = new Set();
  const artImages = new Map(),
    artPending = new Set();
  // Keep the HD artwork at native resolution behind the moving layer.
  // Only the last three visited places need to stay decoded in this tab.
  const scenery=$("#scene-backdrop"), recentScenes=[];
  function setScenery({width,height}) {
    if(!scenery||!TownStage.portrait(width,height))return false;
    const place=map.places.get(state.room);
    const path=place?TownStage.picture(place.id,width,height):"/assets/places/portrait/hd/garden.webp";
    const image=artImages.get(path);
    if(!image?.src)return false;
    // Keep the original palette and all scenery outside the occupied swing.
    const swing=place?.id==="park"&&resting?.kind==="swing";
    const plate=swing&&artImages.get(TownStage.parkPlate);
    const mask=plate?[width,height,resting.seat].join("/"):"";
    if((scenery.dataset.mask||"")!==mask){
      scenery.replaceChildren();scenery.dataset.mask=mask;
      if(plate){
        const {left,top,sx,sy}=TownStage.artSpace({width,height,tall:true},886,1774);
        const patch=plate.cloneNode();
        const offset=resting.seat?454:258;
        Object.assign(patch.style,{position:"absolute",left:left+"px",top:top+"px",width:886*sx+"px",height:1774*sy+"px",maxWidth:"none",
          clipPath:"inset(16.2% "+(100-(offset+198)/8.86)+"% 58% "+offset/8.86+"% round 8px)"});
        scenery.append(patch);
      }
    }
    if(scenery.dataset.path!==path){
      scenery.dataset.path=path;
      scenery.style.backgroundImage='url("'+image.src+'")';
      const old=recentScenes.indexOf(path);
      if(old>=0)recentScenes.splice(old,1);
      recentScenes.push(path);
      if(recentScenes.length>3)artImages.delete(recentScenes.shift());
    }
    return true;
  }
  // The selector already loaded the complete BJD portrait. Reuse its URL
  // instead of fetching another copy while the walking poses are loading.
  const artworkURL = url => url===DollBJD.front?url:url + (url.includes("/gestures/")?"?v=paw6":"?v=knit1");
  function loadArtwork(url) {
    if (artImages.has(url) || artPending.has(url)) return;
    artPending.add(url);
    const img = new Image();
    if(url===DollBJD.front)img.fetchPriority="high";
    img.onload = () => { artImages.set(url,img); artPending.delete(url); if(!choices.hidden)showEmotes(true); };
    img.onerror = () => {
      if(url.includes("/portrait/hd/") && img.src.includes("/portrait/hd/")){
        img.src=artworkURL(url.replace("/portrait/hd/","/portrait/"));
        return;
      }
      if (needed().includes(url)) $("#art-retry").hidden=false;
    };
    img.src = artworkURL(url);
  }
  $("#art-retry").onclick=()=>{
    $("#art-retry").hidden=true;
    for(const url of needed()) if(!artImages.has(url)) artPending.delete(url);
  };
  let previousStreet = null, returningToStreet = false;
  let extras;
  let resting=null;
  const effects={lights:new Set(),active:null};
  const motion = DollTownMotion.create(state,(x,y)=>TownStage.pace(geometry,x,y));
  function needed({width,height}=canvas.getBoundingClientRect()) {
    if(state.room==="city")return [];
    const core=homes.active()?homes.prepare(extras?.draft()):map.requiredAssets(state,extras?.draft(),width,height);
    if(!state.players.some(DollRig.isBJD))return core;
    const seated=resting||homes.active()||state.room.startsWith("home:")||state.room==="place:park";
    return [...DollBJD.required(seated,localAct||peerActs.size||!choices.hidden),...core];
  }
  const lifeAPI=Village.connect(api);
  const creatures=TownCreatures({myId:()=>myId(),artImages,loadArtwork,post:lifeAPI.post,toast});
  const yard=TownGarden({$,artImages,spriteImages,loadArtwork,creatures});
  const homes=TownHomes.create({$,artImages,spriteImages,loadArtwork,post:lifeAPI.post,node,button,open,toast,creatures,
    scene:updateScene,stop(){effects.lights.clear();effects.active=null;stopJoystick();motion.stop();standUp();pathReset();geometry=null}});
  $("#house-type").onclick=()=>run(null,()=>ensure(homes.gallery));
  const stick = $("#joystick");
  let stickPointer = null,
    stickBounds = null;
  const camera = DollTownCamera.create(),
    cameraGesture = DollTownCamera.gesture({
      pan(){}, zoomAt(){}
    }),
    pointers = new Map();
  let motionSequence = 0,
    netOffline = false,
    retryAt = 0,
    retryDelay = 3000,
    transitioning = false;
  let lastSent = "",
    lastSend = 0;
  const moveVectors = {
    up: [0, -1],
    left: [-1, 0],
    down: [0, 1],
    right: [1, 0],
  };
  function node(tag, text, className) {
    const n = document.createElement(tag);
    if (text !== undefined) n.textContent = text;
    if (className) n.className = className;
    return n;
  }
  function button(title, fn, primary = false) {
    const b = node("button", title, primary ? "primary" : "");
    b.type = "button";
    b.onclick = () => run(b, fn);
    return b;
  }
  function image(src, alt, cls) {
    const i = node("img", undefined, cls);
    i.src = src;
    i.alt = alt;
    i.loading = "lazy";
    i.decoding = "async";
    i.onerror = () => {
      i.hidden = true;
    };
    return i;
  }
  function toast(text) {
    clearTimeout(toastTimer);
    document.querySelectorAll(".modal-toast").forEach((n) => n.remove());
    const open = [...document.querySelectorAll("dialog[open]")].at(-1),
      n = open ? node("div", text, "modal-toast") : $("#toast");
    n.setAttribute("role", "status");
    n.textContent = text;
    n.hidden = false;
    if (open) open.append(n);
    toastTimer = setTimeout(
      () => (open ? n.remove() : (n.hidden = true)),
      2100,
    );
  }
  function connection(text) {
    $("#connection").hidden = !text;
    $("#connection-text").textContent = text || "";
  }
  async function api(endpoint, body, id) {
    const controller = new AbortController(),
      timer = setTimeout(
        () => controller.abort(),
        endpoint === "bootstrap" ? 75000 : 18000,
      );
    try {
      const response = await fetch("/api/" + endpoint, {
        method: body === undefined ? "GET" : "POST",
        credentials: "same-origin",
        signal: controller.signal,
        headers:
          body === undefined
            ? {}
            : {
                "Content-Type": "application/json",
                "X-DollFit-Token": account.token,
                ...(id ? { "Idempotency-Key": id } : {}),
              },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      let value;
      try {
        value = await response.json();
      } catch (_) {
        throw Error("服务器正在连接中，请稍后重试。");
      }
      if (!response.ok) {
        const error = Error(value.error || "操作暂时没有完成。");
        error.status = response.status;
        throw error;
      }
      return value;
    } catch (e) {
      if (e.name === "AbortError")
        throw Error("连接等待较久，请点击重新连接。");
      throw e;
    } finally {
      clearTimeout(timer);
    }
  }
  const read = (endpoint) => api("social/" + endpoint),
    write = (endpoint, body, id) => api("social/" + endpoint, body, id);
  function worldCall(endpoint, body = {}) {
    const ownClient = clientId;
    const task = command
      .catch(() => {})
      .then(() =>
        write("world/" + endpoint, { ...body, client_id: ownClient }),
      );
    command = task;
    return task;
  }
  function clearPrivate() {
    stopJoystick();
    homes.set(0,null);
    camera.clear();
    resting=null;
    cancelCameraGesture();
    active = false;
    Village.show(null);extras?.endGarden();creatures.reset();
    mode = "preview";
    path = [];
    held = "";
    pendingPoint = null;
    friendsUI.reset();
    visuals.clear();
    spriteImages.clear();
    spritePending.clear();
    extras?.cancel();
    state = previewState();
    motion.reset(state);
    netOffline = false;
    transitioning = false;
    sceneEpoch++;
    for (const d of document.querySelectorAll("dialog[open]")) d.close();
    $("#tools-frame").removeAttribute("src");
    previousStreet = null;
    returningToStreet = false;
    $("#chat-messages").replaceChildren();
    $("#dialog-body").replaceChildren();
    $("#intro").hidden = false;
    $("#join").textContent = "登录并领取小家";
    $("#account").textContent = "登录 / 注册";
    updateScene();
  }
  async function run(b, fn) {
    if (b?.disabled) return;
    if (b) {
      b.disabled = true;
      b.setAttribute("aria-busy", "true");
    }
    try {
      await fn();
    } catch (e) {
      if (e.status === 401) {
        account.user = null;
        clearPrivate();
        openAuth(() => join(), "登录已过期，请重新登录后回到小镇。");
      } else {
        const output = [
          ...document.querySelectorAll("dialog[open] .dialog-error"),
        ].at(-1);
        if (output) {
          output.hidden = false;
          output.textContent = e.message;
        } else toast(e.message);
      }
    } finally {
      if (b) {
        b.disabled = false;
        b.removeAttribute("aria-busy");
      }
    }
  }
  function previewState() {
    const [x,y]=map.town.spawn;
    const user = { id: "preview", display_name: "旅行者" },
      home = {
        owner: user,
        mine: true,
        can_visit: true,
        title: "体验小家", room_layout: DollRoom.initial(),
        access: "private",
        show_wardrobe: false,
        palette: "rose",
        outfit: "rose",
        hair: "brown",
        skin: "peach",
        lot: 5,
        neighborhood: 0,
        welcome: "这是示意空间，登录后可以领取自己的小家。",
      };
    return {
      room: "city",
      neighborhood: 0,
      neighborhoods: 1,
      x,
      y,
      home,
      houses: [home],
      players: [
        {
          user,
          x,
          y,
          outfit: "rose",
          hair: "brown",
          skin: "peach",
          direction: "down",
        },
      ],
      visiting: null,
    };
  }
  const myId = () => (mode === "live" ? account.user?.id : "preview");
  // Render previews with the selected player, never a second avatar catalogue.
  const emotes=$("#emotes"), emoteToggle=$("#emote-toggle"), choices=$("#emote-list");
  const peerActs=new Map();
  let localAct=null, pendingAct=null;
  function showEmotes(open) {
    choices.hidden=!open;
    emoteToggle.setAttribute("aria-expanded",String(open));
    if(!open)return;
    const player=state.players.find(p=>p.user.id===myId())||{};
    if(DollRig.isBJD(player))DollBJD.required(null,true).forEach(loadArtwork);
    for(const button of choices.querySelectorAll("button")){
      const c=button.querySelector("canvas"), ctx=c.getContext("2d");
      ctx.clearRect(0,0,c.width,c.height);
      const acting={name:button.dataset.act,age:500,reduced:true};
      DollWalk.draw(ctx,{...player,moving:false,acting},DollWalk.pose("front",0,0),
        c.width/2,c.height-3,c.height-6,artImages);
    }
  }
  emoteToggle.onclick=()=>showEmotes(choices.hidden);
  choices.onclick=e=>{
    const button=e.target.closest("button[data-act]");
    if(!button||choices.hidden)return;
    stopJoystick();motion.stop();yard.stop();pathReset();
    const name=button.dataset.act;
    localAct={name,since:performance.now()};
    showEmotes(false);
    emoteToggle.focus({preventScroll:true});
    if(mode==="live" && !netOffline && !extras?.inGarden())pendingAct=name;
  };
  document.addEventListener("pointerdown",e=>{
    if(!choices.hidden&&!emotes.contains(e.target))showEmotes(false);
  });
  emotes.addEventListener("focusout",e=>{
    if(e.relatedTarget&&!emotes.contains(e.relatedTarget))showEmotes(false);
  });
  function actPose(p,now){
    const self=p.user.id===myId(), a=self?localAct:peerActs.get(p.user.id);
    if(!a)return p;
    const age=now-a.since;
    if(age<0 || age>=DollWalk.duration || p.moving){
      if(self)localAct=null;
      return p;
    }
    return {...p,acting:{name:a.name,age,reduced:reduced.matches}};
  }
  function useState(next, hard = false) {
    if (!next) return;
    next = DollTownMotion.snapshot(next);
    if(state.room!==next.room){extras?.endGarden();creatures.reset();if(extras?.editing())extras.cancel()}
    const revised =
      state.visiting?.layout_revision !== next.visiting?.layout_revision;
    if (!extras?.editing())
      map.configure(
        next.room,
        next.visiting?.room_layout || next.home?.room_layout,
      );
    const changed =
      state.room !== next.room || state.neighborhood !== next.neighborhood;
    const now = performance.now();
    if (hard || changed || revised || next.motion_corrected) {
      resting=null;
      motion.reset(next);
      destination = null;
      pendingPoint = null;
      if (changed) {
        $("#toast").hidden=true;
        reaction=null;
        effects.lights.clear();effects.active=null;
        geometry=null;
        $("#art-retry").hidden=true;
        if (next.room!=="city") camera.reset(next);

        stopJoystick();
        cancelCameraGesture();
        visuals.clear();
        localAct=pendingAct=null;
        peerActs.clear();
        showEmotes(false);
        sceneEpoch++;
      }
      if (next.motion_corrected && !next.ejected)
        toast("行走位置已由服务器校正。");
    }
    for (const p of next.players) {
      if (p.user.id === myId()) continue;
      if(p.emote && peerActs.get(p.user.id)?.at!==p.emote.at)
        peerActs.set(p.user.id,{...p.emote,since:now});
      visuals.set(p.user.id, DollTownMotion.peerSample(visuals.get(p.user.id),p,now));
    }
    const ids = new Set(next.players.map((p) => p.user.id));
    for (const id of visuals.keys()) if (!ids.has(id)) {
      visuals.delete(id);peerActs.delete(id);
    }
    state = { ...next };
    homes.set(state.room==="home:"+myId()&&mode==="live"?Village.data?.house||0:0,myId());
    for (const p of next.players)
      for (const url of Object.values(p.avatar_images || {})) {
        if (spriteImages.has(url) || spritePending.has(url)) continue;
        spritePending.add(url);
        const img = new Image();
        const identity = account.user?.id;
        img.onload = () => {
          if (identity === account.user?.id) spriteImages.set(url, img);
        };
        img.onerror = () => {
          // Avoid an image request loop on every presence poll; retry on a fresh visit.
        };
        img.src = url;
      }
    applyLocal(Date.now());
    updateScene();
    if (next.ejected) {
      toast("主人调整了家门权限，你已回到小镇。");
      if ($("#world-dialog").open) $("#world-dialog").close();
    }
  }
  function applyLocal(now) {
    const local = motion.position(now);
    state.x = local.x;
    state.y = local.y;
    state.players = state.players.map((p) =>
      p.user.id === myId() ? { ...p, ...local } : p,
    );
  }
  function advanceLocal(now) {
    if(homes.active()){
      if(document.querySelector("dialog[open]"))stopJoystick();
      return;
    }
    if (state.room==="city"||extras?.inGarden()) return;
    if (
      !active ||
      transitioning ||
      extras?.editing() ||
      document.querySelector("dialog[open]")
    ) {
      stopJoystick();
      motion.pause();
      return;
    }
    const oldX = state.x,
      oldY = state.y;
    if (resting) return;
    motion.advance(now);
    applyLocal(now);
    const atWall=motion.position().blocked;
    const justBlocked=atWall && !advanceLocal.atWall;
    advanceLocal.atWall=atWall;
    if (justBlocked || ((oldX !== state.x || oldY !== state.y) &&
        (motion.idle() || now - (advanceLocal.uiAt || 0) >= 150))) {
      advanceLocal.uiAt = now;
      updateScene();
    }
    if (!pendingPoint && motion.idle()) destination=null;
    if (
      pendingPoint &&
      motion.idle() &&
      state.x === pendingPoint.x &&
      state.y === pendingPoint.y
    ) {
      const point = pendingPoint;
      pendingPoint = null;
      destination = null;
      run(null, () => interact(point.target||point));
    }
  }
  function interpolate(p, now) {
    return DollTownMotion.peerPosition(p,now,reduced.matches);
  }
  let reaction;
  const studio=TownStudio.create({node,button,open,toast,image,api,identity:myId});
  function standUp(){
    if (!resting) return;
    resting=null;
    updateScene();
  }
  $("#rise").onclick=standUp;
  function edgeActions(place) {
    const holder=$("#street-exits");
    const exits=TownStage.exits(place,state.x,state.y);
    const key=exits.map(e=>e.dir+e.id).join(",");
    if(holder.dataset.key===key) return;
    holder.dataset.key=key;
    holder.dataset.side=exits.find(e=>e.dir==="left"||e.dir==="right")?.dir||"";
    holder.replaceChildren();
    for(const {dir,id} of exits){
      const link=button(({left:"←",right:"→",up:"↑",down:"↓"})[dir]+" "+TownStage.atlas[id][2],()=>{
        if(TownStage.exits(map.places.get(state.room),state.x,state.y).some(e=>e.id===id)) return goto(id);
      });
      link.dataset.to=id;
      link.dataset.side=dir;
      holder.append(link);
    }
  }
  function updateScene() {
    const city=state.room==="city", place=map.places.get(state.room), own=state.room==="home:"+myId();
    const game=$("#game");
    $("#village-map").hidden=!active||!city;
    emotes.hidden=!active||city||!!resting||extras?.editing();
    if(emotes.hidden&&!choices.hidden)showEmotes(false);
    $("#house-tools").hidden=!own||!active||extras?.editing()||extras?.inGarden()||!!resting;
    game.dataset.view=city?"atlas":place?"place":"home";
    game.classList.toggle("welcome",!active);
    edgeActions(active && place);
    game.classList.toggle("resting",!!resting);
    $("#rise").hidden=!resting;
    $("#rise").textContent=resting?.kind==="swing"?"下秋千":resting?.kind==="sleep"?"起床":"起身";
    stick.hidden = !active || city;
    $(".move-pad").hidden=stick.hidden;

    $("#scene-name").textContent=city?"小衣镇 · 第 "+(state.neighborhood+1)+" 街区":place?.name || state.visiting?.title || "我的小家";
    $("#scene-detail").textContent=city?"点选地点，开启一段漫游":place?.description || state.visiting?.welcome || (own?"靠近家具，点右下角按钮互动":"好友小家 · 欢迎来做客");
    $("#map-caption").textContent=city?"点选地点进入":place?"靠近角色互动":"靠近家具互动";
    $("#venue-action").hidden=true;
    const near=active&&!city?nearby():null;
    $("#interact").hidden=!near || !!resting || extras?.editing() || extras?.inGarden();
    $("#interact").dataset.action=near?.kind||"";
    $("#interact span").textContent=near?.kind==="light"&&effects.lights.has(near.itemId)?
      (near.type==="candle"?"吹灭蜡烛":"关灯"):near ? near.kind==="host" ? "与"+place.host.name+"交谈" : near.title : "互动";
    $("#go-city").setAttribute("aria-pressed",String(city));
    $("#go-home").setAttribute("aria-pressed",String(own));
  }
  async function bootstrap() {
    account = await api("bootstrap");
    $("#account").textContent =
      account.user?.display_name || account.user?.name || (account.test_entry?"昵称进入":"登录 / 注册");
    $("[data-auth='play']").hidden = !account.test_entry;
    if (account.user) {
      const result = await read("world/bootstrap");
      enrolled = result.enrolled;
      $("#join").textContent = enrolled ? "进入小衣镇" : "领取我的小家";
    }
    connection("");
    return account;
  }
  async function verifyIdentity() {
    const expected = account.user?.id,
      epoch = sceneEpoch,
      latest = await api("bootstrap");
    if (epoch !== sceneEpoch) return false;
    if (expected !== latest.user?.id) {
      account = latest;
      clearPrivate();
      $("#account").textContent =
        account.user?.display_name || account.user?.name || "登录 / 注册";
      toast("账号状态已变化，请重新进入小世界。");
      return false;
    }
    account = latest;
    return true;
  }
  async function join() {
    if (!account.user) {
      openAuth(join);
      return;
    }
    if (account.features?.pixel_world === false)
      throw Error("服务器的小世界版本尚未更新，请等待部署完成。");
    path = [];
    pendingPoint = null;
    clientId = uuid();
    transitioning = true;
    motionSequence = 0;
    sceneEpoch++;
    let next;
    try {
      next = await worldCall("join",{entry:"floor",edition:"village"});
      await lifeAPI.read();
      const selectionKey=TownEntry.key(account.user.id);
      let role;
      try { role = sessionStorage.getItem(selectionKey); } catch (_) {}
      if (!Village.data.active && (role==="default" || /^[a-f0-9]{32}$/.test(role || ""))) {
        if (role==="default") await write("world/avatar-style",{style:"dress"});
        else await write("world/avatar-use",{job_id:role,confirmed:true});
        sessionStorage.removeItem(selectionKey);
        next=await worldCall("heartbeat");
      }
    } finally {
      transitioning = false;
    }
    netOffline = false;
    retryAt = 0;
    retryDelay = 3000;
    lastSent = "";
    mode = "live";
    active = true;
    enrolled = true;
    $("#intro").hidden = true;
    useState(next, true);
    connection("");
    lastSync = Date.now();
    canvas.focus();
  }
  async function ensure(fn) {
    if (mode === "live" && netOffline)
      throw Error("当前离线，可以继续走动；衣柜、聊天与保存设置需要联网。");
    if (!account.user) {
      openAuth(async () => {
        await join();
        await fn();
      });
      return;
    }
    if (mode !== "live" || !active) await join();
    await fn();
  }
  function openAuth(resume, context = "登录后回到小镇，继续刚才的操作。") {
    authResume = resume;
    $("#auth-context").textContent = context;
    setAuth(account.test_entry ? "play" : "login");
    $("#auth-error").hidden = true;
    $("#world-auth").showModal();
  }
  function setAuth(value) {
    authMode = value;
    const reg = value === "register";
    const play = value === "play";
    $("#nickname-label").hidden = !play;
    $("#test-entry-help").hidden = !play;
    $("#auth-nickname").required = play;
    for (const id of ["auth-name", "auth-password"]) {
      $("#" + id).parentElement.hidden = play;
      $("#" + id).required = !play;
    }
    $("#auth-title").textContent = reg ? "加入小衣镇" : "登录小衣镇";
    $("#invite-label").hidden = !reg || account.invitation_required === false;
    $("#invite-help").hidden = !reg || account.invitation_required === false;
    $("#auth-invite").required = reg && account.invitation_required !== false;
    $("#auth-password").minLength = reg ? 6 : 1;
    $("#auth-password").maxLength = reg ? 10 : 128;
    $("#auth-password").placeholder = reg ? "6至10个字符" : "输入密码";
    $("#auth-password").autocomplete = reg
      ? "new-password"
      : "current-password";
    $("#auth-submit").textContent = reg ? "注册并返回小镇" : "登录并返回小镇";
    if (play) {
      $("#auth-title").textContent = "欢迎来到小衣镇";
      $("#auth-submit").textContent = "进入小世界";
    }
    document
      .querySelectorAll("[data-auth]")
      .forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.auth === value)),
      );
  }
  $("#auth-form").onsubmit = (e) => {
    e.preventDefault();
    run($("#auth-submit"), async () => {
      $("#auth-error").hidden = true;
      await api("auth/" + authMode, {
        nickname: $("#auth-nickname").value.trim(),
        username: $("#auth-name").value,
        password: $("#auth-password").value,
        invite_code: $("#auth-invite").value,
      });
      $("#auth-password").value = "";
      $("#world-auth").close();
      await bootstrap();
      const next = authResume;
      authResume = null;
      if (next) await next();
    });
  };
  document
    .querySelectorAll("[data-auth]")
    .forEach((b) => (b.onclick = () => setAuth(b.dataset.auth)));
  $("#world-auth").addEventListener("close", () => {
    $("#auth-password").value = "";
  });
  function open(title, subtitle = "小衣镇") {
    stopJoystick();
    $("#world-dialog").classList.remove("town-guide");
    $("#world-dialog").classList.remove("house-settings");
    $("#world-dialog").classList.remove("furniture-library");
    held = "";
    path = [];
    pendingPoint = null;
    $("#dialog-title").textContent = title;
    $("#dialog-subtitle").textContent = subtitle;
    $("#world-dialog .dialog-error").hidden = true;
    $("#dialog-body").replaceChildren();
    if (!$("#world-dialog").open) $("#world-dialog").showModal();
    return $("#dialog-body");
  }
  function controls(box, items) {
    const actions = node("div", undefined, "dialog-actions");
    items.forEach(([title, fn, primary]) =>
      actions.append(button(title, fn, primary)),
    );
    box.append(actions);
    return actions;
  }
  // Stay in the same NPC dialog as the other village shops.
  async function tailorShop(){
    const box=open("裁缝小铺","绫绫 · 手作定制");
    const list=node("div","正在取样衣…","goods");
    box.append(list);
    let makers;
    try{({makers}=await read("studio/makers"))}
    catch(e){list.replaceChildren(node("p",e.message),button("重试",tailorShop));return}
    if(!list.isConnected)return;
    list.replaceChildren();
    for(const m of makers){
      if(m.user.id===myId()||m.availability==="rest")continue;
      const tile=node("article"),cover=m.portfolio?.find(p=>p.photo)?.photo||m.user.avatar;
      tile.append(image(cover||map.asset("host-tailor"),m.user.display_name),
        node("strong",m.user.display_name),node("small",[m.style,m.price_range].filter(Boolean).join(" · ")),
        button("咨询定制",()=>tailorBrief(m),true));
      list.append(tile);
    }
    if(!list.childElementCount){
      list.remove();
      box.append(node("p","今天还没有接单的裁缝，可以先翻翻娃衣设计集。"),button("查看设计集",()=>studio.shelf(),true));
    }
  }
  function tailorBrief(m){
    const box=open(m.user.display_name,"裁缝小铺 · 咨询定制");
    box.append(node("p",[m.style,m.bodies,m.schedule,m.price_range].filter(Boolean).join(" · ")));
    const profiles=account.profiles||[];
    if(!profiles.length){
      controls(box,[["返回小铺",tailorShop],["联系裁缝",()=>person(m.user.id),true]]);
      return;
    }
    const doll=node("select"),title=node("input"),note=node("textarea"),attempt=key();
    for(const p of profiles){const opt=node("option",p.name);opt.value=p.id;doll.append(opt)}
    title.maxLength=80;title.placeholder="想做什么衣服？";note.maxLength=1200;note.placeholder="款式、布料等需求（选填）";
    for(const [el,text] of [[doll,"娃娃档案"],[title,"衣服名称"],[note,"定制需求"]]){
      el.setAttribute("aria-label",text);box.append(el);
    }
    box.append(node("small","发送后，裁缝会收到所选娃娃的名字、尺寸和档案备注。"));
    controls(box,[["返回小铺",tailorShop],["发送咨询",async()=>{
      if(!title.value.trim()){title.focus();return toast("请先填写衣服名称")}
      await write("studio/request-create",{maker_id:m.user.id,profile_id:doll.value,title:title.value.trim(),required_details:note.value.trim()},attempt);
      if(title.isConnected){$("#world-dialog").close();toast("定制咨询已发送")}
    },true]]);
  }
  function openVenue() {
    const place = map.places.get(state.room), service = TownEntry.stops[place?.id];
    if(place?.id==="tailor")return ensure(tailorShop);
    if (!service) return;
    openPanel(service.shop ? "shop.html" : "atelier.html?section="+service.section, place.name);
  }
  const panel = $("#town-panel"), panelFrame = $("#panel-frame");
  function openPanel(path, title) {
    const url = new URL(path,location.href);
    if (url.origin !== location.origin || !/^\/(atelier|shop|shopping|catalog-seller|viewer)\.html$/.test(url.pathname)) return;
    stopJoystick();
    motion.stop();
    pathReset();
    for (const d of document.querySelectorAll("dialog[open]")) if(d!==panel) d.close();
    $("#panel-title").textContent = panelFrame.title = title;
    panelFrame.src = url.href;
    if (!panel.open) panel.showModal();
  }
  function pathReset() {
    held = "";
    path = [];
    destination = pendingPoint = null;
  }
  function visitFromPanel(owner) {
    if (!/^[a-f0-9]{32}$/.test(owner||"")) return;
    panel.close();
    run(null,()=>ensure(()=>enter("home:"+owner)));
  }
  window.addEventListener("message", e=>{
    if (panel.open && e.source===panelFrame.contentWindow && e.origin===location.origin &&
        e.data?.type==="dollfit:visit") visitFromPanel(e.data.owner);
  });
  panelFrame.addEventListener("load",()=>{
    const doc = panelFrame.contentDocument;
    if (!panel.open || !doc) return;
    doc.documentElement.classList.add("town-embedded");
    doc.addEventListener("keydown",e=>{
      if (e.key==="Escape" && !doc.querySelector("dialog[open]")) panel.close();
    });
    doc.addEventListener("click",e=>{
      const a = e.target.closest("a[href]");
      if (!a || a.origin!==location.origin) return;
      if (a.pathname==="/world.html") {
        e.preventDefault();
        const owner = new URL(a.href).searchParams.get("home");
        if (owner) visitFromPanel(owner);
        else panel.close();
      }
      if (a.pathname==="/index.html" || a.pathname==="/") a.target="_top";
    },true);
  });
  panel.addEventListener("close",()=>{
    panelFrame.removeAttribute("src");
    if (mode==="live" && account.user) run(null,verifyIdentity);
  });
  $("#world-dialog").addEventListener("click",e=>{
    const a=e.target.closest("a[href]");
    if (a && a.origin===location.origin && /^\/(atelier|shop)\.html$/.test(a.pathname)) {
      e.preventDefault();
      openPanel(a.href,a.textContent);
    }
  });
  function tools(entry) {
    if (entry === "profile") return location.assign("index.html?profile=1");
    return ensure(() => {
      stopJoystick();
      motion.stop();
      pathReset();
      $("#world-dialog").close();
      $("#tools-frame").src = "closet.html";
      $("#world-tools").showModal();
    });
  }
  $("#world-tools").addEventListener("close", () => {
    $("#tools-frame").removeAttribute("src");
    if (mode === "live" && account.user) run(null, verifyIdentity);
  });
  $("#tools-frame").addEventListener("load", () => {
    $("#tools-frame").contentDocument?.addEventListener("keydown", e => {
      if (e.key === "Escape" && !e.defaultPrevented) $("#world-tools").close();
    });
  });
  async function enter(room, neighborhood = state.neighborhood) {
    if (room === "city" && state.room !== "city" && previousStreet && arguments.length<2) neighborhood = previousStreet.neighborhood;
    if (transitioning || (state.room === room && state.neighborhood === neighborhood && !returningToStreet)) return;

    stopJoystick();
    motion.pause();
    pendingPoint = null;
    destination = null;
    if (mode === "preview") {
      const [x,y]=room === "city" ? map.town.spawn : map.places.has(room) ? [14,5] : [17,11];
      const next = {
        ...state,
        room,
        neighborhood: 0,
        x,
        y,
        visiting: room.startsWith("home:") ? state.home : null,
      };
      next.players = [{ ...state.players[0], x: next.x, y: next.y }];
      useState(next, true);

      return;
    }
    if (netOffline && room !== "city")
      throw Error("当前离线，可以在当前场景走动；进出小家需要联网。");
    if (state.room === "city" && room !== "city") previousStreet = { ...state };
    const returning = room === "city" && (state.room !== "city" || returningToStreet);
    transitioning = true;
    sceneEpoch++;
    if (returning) {
      returningToStreet = true;
      const street = previousStreet || { ...previewState(), neighborhood, houses: state.houses, home: state.home };
      const player = state.players.find(p => p.user?.id === myId());
      const players = player ? [{ ...player, x: street.x, y: street.y }] : [];
      useState({ ...street, neighborhood, players, visiting: null }, true);

      connection("正在返回地图…");
    }
    try {
      const next = await worldCall("enter", { room, neighborhood, entry:"floor" });
      if (returning) returningToStreet = false;
      useState(next, true);

      lastSent = "";
      netOffline = false;
      retryAt = 0;
      retryDelay = 3000;
      connection("");
    } catch (error) {
      if (!returning || error.status === 401 || (error.status && error.status < 500)) {
        returningToStreet = false;
        throw error;
      }
      netOffline = true;
      retryAt = Date.now() + retryDelay;
      retryDelay = Math.min(15000, retryDelay * 2);
      connection("连接中断，正在等待重连。");
    } finally {
      transitioning = false;
    }
  }
  function route(to, point) {
    if(extras?.inGarden())return;
    standUp();
    stopJoystick();
    if (transitioning || state.room==="city") return;
    if (!motion.route(to, Date.now())) {
      toast("请点脚下的空地，或点角色互动。");
      return;
    }
    destination = to;
    pendingPoint = point || null;
    advanceLocal(Date.now());
  }
  function nearby(){return homes.active()?homes.walk().near():map.nearest(state,geometry)||creatures.nearest(state)}
  function goto(id){
    if(id==="home"){ $("#go-home").click();return }
    return visitPlace(map.places.get("place:"+id));
  }
  async function interact(point) {
    if(!point)return;
    if (transitioning || extras?.editing()) return;
    stopJoystick();
    motion.stop();
    pathReset();
    if(point.kind==="stairs"){homes.walk()?.climb();return}
    if(point.kind==="swing"){
      if(state.room!=="place:park"||!geometry?.stage?.tall)return;
      if(!artImages.has(TownStage.parkPlate))return toast("秋千还在准备中");
      if(Math.abs(state.x-point.x)>3.6||state.y>2.25)return toast("走到秋千前就能坐上去啦");
      resting={...point,since:performance.now()};
      updateScene();return;
    }
    if (point.kind==="sit" || point.kind==="sleep") {
      resting=point;
      updateScene();
      canvas.focus({preventScroll:true});
      return;
    }
    standUp();
    if(point.kind==="books") return studio.shelf();
    if(point.kind==="design") return studio.design();
    if(point.type&&point.kind!=="wardrobe")return useObject(point);
    if(point.kind==="animal"||point.kind==="companion"||point.kind==="host"){
      if(!point.follow && !map.inReach(state,point,geometry)){
        const gap=geometry?.stage?Math.max(1,Math.floor(geometry.actorHeight*(point.kind==="host"?.79:.6)/geometry.u)):1;
        let options=[[point.x-gap,point.y],[point.x+gap,point.y]];
        if(!geometry?.stage)options.push([point.x,point.y-1],[point.x,point.y+1]);
        const spot=options.filter(p=>map.walkable(state.room,...p)).sort((a,b)=>Math.hypot(a[0]-state.x,a[1]-state.y)-Math.hypot(b[0]-state.x,b[1]-state.y))[0];
        if(!spot)return toast("再靠近一点吧");
        const target={...point};
        if(!motion.route(spot,Date.now()))return toast("请走近一些");
        pendingPoint={...target,x:spot[0],y:spot[1],target};destination=spot;return;
      }
      if(point.kind==="host")return talk(point);
      localAct={name:"tilt",since:performance.now()};
      return creatures.pet(point,state,geometry,mode==="live");
    }
    if (point.placeId) return visitPlace(map.places.get("place:"+point.placeId));
    if (mode === "live" && netOffline)
      throw Error("当前离线，可以继续走动；衣柜、聊天与进门需要联网。");
    path = [];
    if (point.kind === "house") {
      if (!point.home) {
        toast(mode === "preview" ? "这是一栋示意住宅。" : "这栋房屋暂不可访问。");
        return;
      }
      if (mode === "live" && !point.home.can_visit) {
        await person(point.home.owner.id);
        return;
      }
      await enter("home:" + point.home.owner.id, point.home.neighborhood);
      return;
    }
    if (point.kind === "exit") {
      await ensure(extras.startGarden);
      return;
    }
    if (point.kind === "wardrobe") {
      if (state.room === "home:" + myId()) await tools();
      else toast("这是屋主的私人衣柜。");
      return;
    }
    if (point.kind === "album") {
      if (state.room === "home:" + myId()) await tools("profile");
      else await person(state.visiting.owner.id);
      return;
    }
    if (point.kind === "inspiration") return visitPlace(map.places.get("place:greenhouse"));
    if (point.kind === "tailor") return visitPlace(map.places.get("place:tailor"));
    help();
  }
  function useObject(point){
    const {kind,type,itemId}=point;
    if(kind==="light"){
      const lights=effects.lights;
      if(lights.has(itemId))lights.delete(itemId);else lights.add(itemId);
      updateScene();return;
    }
    if(kind==="pets")return ensure(extras.petList);
    if(kind==="time")return toast("现在是 "+new Date().toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit"}));
    if(kind==="look"){
      const box=open(DollRoom.catalog[type].name,"小屋收藏");
      const preview=node("canvas");preview.width=preview.height=480;
      preview.style.cssText="display:block;margin:auto;width:min(80%,260px);height:auto";
      const item=DollTownInterior.thumbnail(type);
      if(item){
        const atlas=DollIllustrationArt.frames[type],w=atlas[3],h=atlas[4],scale=434/Math.max(w,h);
        DollTownInterior.drawSprite(preview.getContext("2d"),artImages,type,240-w*scale/2,240-h*scale/2,w*scale,h*scale);
        box.append(preview);
      }else box.append(node("p","这件家具摆在小屋里。"));
      return;
    }
    const messages={tea:"喝了一口热茶",cold:"喝了一杯冰果汁",cook:"小饼干出炉啦",bubbles:"泡泡飘起来了",
      water:"给"+DollRoom.catalog[type].name+"浇了水",wash:"小手洗干净了",piano:"弹了一段小曲",radio:"收听小镇电台"};
    if(kind==="piano")chime([392,494,587,659,587,494,440,523,392]);
    if(kind==="radio")chime([330,392,440,523,494,392,330,294,330,392,523,659]);
    const since=performance.now();
    effects.active={kind,itemId,since};
    localAct={name:kind==="bubbles"?"wonder":"laugh",since};
    toast(messages[kind]);
  }
  function chime(notes=[784,1175,1568]){
    const Audio=window.AudioContext || window.webkitAudioContext;
    if(!Audio || reduced.matches) return;
    const audio = new Audio();
    notes.forEach((freq,i)=>{
      const note=audio.createOscillator(), gain=audio.createGain(), start=audio.currentTime+i*.18;
      note.frequency.value=freq; gain.gain.setValueAtTime(.045,start);
      gain.gain.exponentialRampToValueAtTime(.0001,start+1.1);
      note.connect(gain).connect(audio.destination); note.start(start); note.stop(start+1.2);
    });
    setTimeout(()=>audio.close(),1300+notes.length*180);
  }
  function talk(point) {
    const p=map.places.get(state.room);
    if(!p) return;
    const info=p.host;
    const box=open(info.name,p.name+" · "+info.role);
    const row=node("div",undefined,"resident-card");
    const portrait = map.asset(info.art);
    // Use the exact sprite revision shown in the scene, even with an old browser cache.
    row.append(image(artImages.get(portrait)?.src || artworkURL(portrait), info.name),node("p",info.line));
    box.append(row);
    controls(box,[[p.action, async()=>{
      $("#world-dialog").close();
      if(map.places.get(state.room)!==p) return;
      reaction={kind:point.kind,at:performance.now()};
      if(["furniture-shop","florist","greenhouse","clinic"].includes(p.id))return ensure(()=>extras.shop(p.id));
      if(TownEntry.stops[p.id]) return openVenue();
      if(p.id==="middle-bridge")return visitPlace(map.places.get("place:park"));
      if(p.id==="photo-studio"){
        if(!artImages.has(TownStage.picture(p.id,canvas.clientWidth,canvas.clientHeight))) return toast("请等画面加载好再拍。");
        const link=node("a","保存照片");
        link.download="小衣镇-纪念照.png";
        link.href=canvas.toDataURL("image/png");
        link.click();
        return;
      }
      if(p.id==="park") chime();
      toast(map.response(p));
    },true],...(p.id==="furniture-shop"?[["购买新房",()=>ensure(extras.houseShop)]]:[]),
    ["再见",()=>$("#world-dialog").close()]]);
  }
  async function visitPlace(place) {
    if (!place || transitioning) return;
    $("#intro").hidden=true;
    active = true;
    $("#world-dialog").close();
    await enter("place:"+place.id);
    updateScene();
  }
  async function person(id) {
    return ensure(async () => {
      const data = await read("member/" + id),
        box = open(data.user.display_name, "遇见一位同样喜欢娃娃的人");
      if (data.user.avatar)
        box.append(
          image(data.user.avatar, data.user.display_name + "的头像", "avatar"),
        );
      if (data.user.signature) box.append(node("p", data.user.signature));
      const labels = {
        friend: "你们已经是好友",
        incoming: "对方向你发来了好友申请",
        outgoing: "已发送好友申请",
        none: "还不是好友",
        self: "这是你的主页",
        blocked: "你已将对方拉黑",
      };
      box.append(node("p", labels[data.relationship] || "娃友主页", "muted"));
      if (data.relationship === "self") {
        controls(box, [
          ["我的衣柜", () => tools(), true],
        ]);
        return;
      }
      if (data.relationship === "blocked") {
        controls(box, [
          [
            "解除拉黑",
            async () => {
              await write("block", { peer_id: id, blocked: false });
              await person(id);
            },
          ],
        ]);
        return;
      }
      const actions = [];
      if (data.relationship === "friend") actions.push(["发消息", () => {
        $("#world-dialog").close();
        return friendsUI.open(data.user);
      }, true]);
      if (data.relationship === "incoming")
        actions.push([
          "同意好友",
          async () => {
            await write("friend", { peer_id: id, action: "accept" });
            toast("你们已经成为好友。");
            await person(id);
          },
        ]);
      if (data.relationship === "none")
        actions.push([
          "添加好友",
          async () => {
            await write("friend", { peer_id: id, action: "request" });
            await person(id);
            toast("好友申请已发送。");
          },
        ]);
      if (data.relationship === "outgoing")
        actions.push([
          "撤回申请",
          async () => {
            await write("friend", { peer_id: id, action: "cancel" });
            await person(id);
          },
        ]);
      controls(box, actions);
      controls(box, [
        ["拉黑与屏蔽", () => blockConfirm(id, data.user.display_name)],
        ["举报问题", () => report(id, data.user.display_name)],
      ]);
    });
  }
  function blockConfirm(id, name) {
    const box = open("屏蔽这位玩家");
    box.append(
      node(
        "p",
        "拉黑 " +
          name +
          " 后，你们不会在附近玩家列表中互相显示，也无法私聊或互访。",
        "muted",
      ),
    );
    controls(box, [
      [
        "确认拉黑",
        async () => {
          await write("block", { peer_id: id, blocked: true });
          $("#world-dialog").close();
          useState(await worldCall("heartbeat"));
          toast("已屏蔽这位玩家。");
        },
        true,
      ],
    ]);
  }
  function report(id, name) {
    const box = open("向管理员反馈", "关于 " + name),
      form = node("form", undefined, "settings-form"),
      label = node("label", "说明遇到的问题"),
      input = node("textarea");
    input.required = true;
    input.maxLength = 300;
    input.rows = 3;
    label.append(input);
    form.append(label);
    const send = node("button", "提交反馈", "primary");
    form.append(send);
    const request = key();
    form.onsubmit = (e) => {
      e.preventDefault();
      run(send, async () => {
        await write(
          "world/report",
          { peer_id: id, reason: input.value },
          request,
        );
        $("#world-dialog").close();
        toast("反馈已保存，等待管理员处理。");
      });
    };
    box.append(form);
  }
  const friendsUI = DollFriends({
    $, read, write, node, image, button, key, run, toast,
    me: () => account.user,
    pause() { stopJoystick(); motion.stop(); pathReset(); }
  });
  function help() {
    const box = open("小镇生活指南", "慢慢走，也要好好保护自己的小世界");
    const tips = [
      [
        "走动与互动",
        "地图只用来选地点。进场景后点空地行走，点人物或小动物互动。手机用摇杆，电脑可用方向键和 WASD。点地图离开。",
      ],
      [
        "视角与小家",
        "地图全屏显示，直接点地点进入。到达路口后点地名换场景。走近家具，用右下角的按钮互动。靠近沙发能坐下，靠近床能躺下，移动就能起身。",
      ],
      [
        "种花与宠物",
        "在种子铺买种子，回家进后花园，点田垄播种。每 3 小时长大一次，24 小时后可收获。在花房卖花赚小衣币，或带回家摆放。在宠物商店选伙伴，点宠物可以切换跟随或留家。",
      ],
      [
        "我的衣柜",
        "小屋里已有衣橱，点它收纳衣服。想添置新家具，可以去家具工坊选购。点缝纫机画设计稿，点书架翻看小镇作品。",
      ],
      [
        "好友与聊天",
        "点好友右上角的添加按钮，用完整用户名查找。成为好友后，点对方的头像或名字就能聊天。遇到打扰可点场景中的玩家拉黑或举报。",
      ],
      [
        "保存与联网",
        "人物在设备本地走路，不等网络回包。断线后仍可在当前场景走动；进门、衣柜、聊天和保存需要联网。联网后自动同步最新位置，关闭或刷新页面仍需网络。",
      ],
    ];
    for (const [title, content] of tips) {
      box.append(node("h3", title), node("p", content, "muted"));
    }
    controls(box, [
      [
        "回到我家（解除卡住）",
        () =>
          ensure(async () => {
            $("#world-dialog").close();
            await enter("home:" + account.user.id);
          }),
      ],
    ]);
    if (account.user?.admin) controls(box, [["处理玩家反馈", reports]]);
  }
  async function reports() {
    const data = await read("world/reports"),
      box = open("玩家反馈", "仅管理员可见");
    if (!data.reports.length)
      box.append(node("p", "目前没有待处理反馈。", "muted"));
    for (const r of data.reports) {
      const row = node("article", undefined, "list-card");
      row.append(
        node("h3", r.reporter_name + " → " + r.peer_name),
        node("p", r.reason),
        button("标为已处理", async () => {
          await write("world/report-resolve", { id: r.id });
          await reports();
        }),
      );
      box.append(row);
    }
  }
  $("#join").onclick = () => run($("#join"), join);
  $("#preview").onclick = () => {
    $("#intro").hidden=true;
    active = true;
    enter("home:preview");
    updateScene();
    canvas.focus();
  };
  $("#account").onclick = () =>
    run($("#account"), async () => {
      if (!account.user) {
        openAuth(join);
        return;
      }
      const box = open("我的小镇账号", account.user.name);
      controls(box, [
        [
          "进入我的小家",
          () =>
            ensure(async () => {
              $("#world-dialog").close();
              await enter("home:" + account.user.id);
            }),
          true,
        ],
        ["我的宠物", extras.petList],
        ["装饰小屋", () => extras.decorate()],
        [
          "退出登录",
          async () => {
            if (mode === "live") await worldCall("leave");
            await api("auth/logout", {});
            account.user = null;
            clearPrivate();
            toast("已退出登录。");
          },
        ],
      ]);
    });
  $("#go-home").onclick = () =>
    run($("#go-home"), () => {
      extras.endGarden();if(extras.editing())extras.cancel();
      if (mode === "preview" && active) return enter("home:preview");
      return ensure(() => enter("home:" + account.user.id));
    });
  const fromMiniProgram = new URLSearchParams(location.search).get("from") === "mini";
  const miniBridge = fromMiniProgram ? new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://res.wx.qq.com/open/js/jweixin-1.6.0.js";
    const fallback = setTimeout(() => resolve(null), 2000);
    script.onload = () => {
      clearTimeout(fallback);
      resolve(window.wx?.miniProgram || null);
    };
    script.onerror = () => {
      clearTimeout(fallback);
      resolve(null);
    };
    document.head.append(script);
  }) : Promise.resolve(null);
  if (fromMiniProgram) {
    $(".world-home-link").onclick = async event => {
      event.preventDefault();
      const bridge = await miniBridge;
      if (bridge?.switchTab) bridge.switchTab({ url: "/pages/home/index", fail: () => connection("请使用小程序底栏返回首页。") });
      else connection("请使用小程序底栏返回首页。");
    };
  }
  $("#go-city").onclick = () =>
    run($("#go-city"), async () => {
      extras.endGarden();if(extras.editing())extras.cancel();
      const bridge = await miniBridge;
      if (bridge) {
        const returned = await new Promise((resolve) => {
          const timeout = setTimeout(() => resolve(false), 1500);
          const done = (result) => { clearTimeout(timeout); resolve(result); };
          bridge.navigateBack({ delta: 1, success: () => done(true), fail: () => done(false) });
        });
        if (returned) return;
      }
      if (!active) {
        $("#intro").hidden = true;
        active = true;
      }
      await enter("city");
      updateScene();
    });

  $("#dock-friends").onclick = () => run(null, () => ensure(() => friendsUI.open()));
  $("#venue-action").onclick = () => run(null, openVenue);
  $("#help").onclick = help;
  $("#interact").onclick = () =>
    run($("#interact"), () => interact(nearby()));
  $("#reconnect").onclick = () =>
    run($("#reconnect"), async () => {
      await bootstrap();
      if (account.user) await join();
      else connection("登录后可以进入真实小镇；示意地图仍可游览。");
    });
  document
    .querySelectorAll("[data-close]")
    .forEach((b) => (b.onclick = () => $("#" + b.dataset.close).close()));
  for (const d of document.querySelectorAll("dialog"))
    d.addEventListener("close", () => {
      held = "";
      if (!document.querySelector("dialog[open]"))
        canvas.focus({ preventScroll: true });
    });
  function tapMap(px, py) {
    if (!active || document.querySelector("dialog[open]")) return;
    if (!geometry||extras?.inGarden()) return;
    if(extras?.editing())return extras.tap(geometry,px,py);
    if(homes.active()){
      const hit=geometry.hit?.(px,py);
      if(hit?.point&&!resting)return run(null,()=>interact(hit.point));
      return;
    }
    const [x, y] = geometry.at(px, py),
      hit = geometry.hit?.(px, py);
    if(state.room==="city")return;
    if(hit?.point?.kind==="companion")return run(null,()=>interact(hit.point));
    if (hit?.point?.placeId) return run(null,()=>interact(hit.point));
    if (map.places.has(state.room) && !hit?.player && !hit?.pet) {
      if(!map.walkable(state.room,x,y)) return toast("点空地走动，点角色互动。");
      return route([x,y]);
    }
    if (hit?.player && hit.player.user.id !== myId()) {
      run(null, () => person(hit.player.user.id));
      return;
    }
    const player = state.players.find(
      (p) =>
        p.user.id !== myId() &&
        Math.abs(p.x - x) <= 0.75 &&
        Math.abs(p.y - y) <= 1.2,
    );
    if (player) {
      run(null, () => person(player.user.id));
      return;
    }
    if(hit?.itemId)return;
    if(map.walkable(state.room,x,y))route([x,y]);
    canvas.focus({ preventScroll: true });
  }
  function cameraSize() {
    const r = canvas.getBoundingClientRect();
    return [r.width, r.height];
  }
  function cancelCameraGesture() {
    pointers.clear();
    cameraGesture.cancel();
    canvas.classList.remove("panning");
  }
  function pointerPosition(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  canvas.addEventListener("pointerdown", (e) => {
    if (
      document.querySelector("dialog[open]") ||
      (e.pointerType === "mouse" && ![0, 1].includes(e.button))
    )
      return;
    e.preventDefault();
    const p = pointerPosition(e);
    pointers.set(e.pointerId, p);
    canvas.setPointerCapture?.(e.pointerId);
    if(extras?.editing()){extras.startDrag(geometry,p,e.pointerId);return}
    cameraGesture.start(state, [...pointers.values()]);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId)) {
      const p=pointerPosition(e), hit=geometry?.hit(p.x,p.y);
      canvas.style.cursor=hit && active?"pointer":state.room==="city"?"grab":"default";
      return;
    }
    const p = pointerPosition(e);
    pointers.set(e.pointerId, p);
    if(extras?.editing()){extras.dragTo(geometry,p,e.pointerId);return}
    if (cameraGesture.move(state, ...cameraSize(), [...pointers.values()])) {
      canvas.classList.add("panning");
    }
  });
  canvas.addEventListener("pointerup", (e) => {
    if (!pointers.has(e.pointerId)) return;
    const p = pointerPosition(e);
    pointers.set(e.pointerId, p);
    if(extras?.editing()){
      pointers.delete(e.pointerId);
      extras.dragTo(geometry,p,e.pointerId);
      if(!extras.endDrag(e.pointerId))tapMap(p.x,p.y);
      return;
    }
    cameraGesture.move(state, ...cameraSize(), [...pointers.values()]);
    pointers.delete(e.pointerId);
    const tap = cameraGesture.end([...pointers.values()]);
    if (!pointers.size) canvas.classList.remove("panning");
    if (tap && e.button !== 1) tapMap(p.x, p.y);
  });
  for (const event of ["pointercancel", "lostpointercapture"])
    canvas.addEventListener(event, (e) => {
      if(extras?.editing())extras.endDrag(e.pointerId,true);
      if (pointers.has(e.pointerId)) cancelCameraGesture();
    });
  canvas.addEventListener(
    "wheel",
    (e) => {
      if (document.querySelector("dialog[open]")) return;
      e.preventDefault();
    },
    { passive: false },
  );
  const directions = {
    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right",
    w: "up",
    s: "down",
    a: "left",
    d: "right",
  };
  function beginDirection(direction) {
    if(extras?.inGarden())return yard.press(direction,moveVectors[direction]);
    stopJoystick();
    if (transitioning || state.room==="city") return;
    pendingPoint = null;
    destination = null;
    standUp();
    if(homes.active())return homes.walk().press(direction,moveVectors[direction]);
    motion.press(direction, Date.now());
    advanceLocal(Date.now());
  }
  window.addEventListener("keydown", (e) => {
    if (
      !active || state.room==="city" || extras?.editing() ||
      document.querySelector("dialog[open]") ||
      /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)
    )
      return;
    if(e.key==="Escape"&&!choices.hidden){
      showEmotes(false);emoteToggle.focus({preventScroll:true});return;
    }
    const direction = directions[e.key] || directions[e.key.toLowerCase()];
    if (direction) {
      e.preventDefault();
      if (!e.repeat) beginDirection(direction);
    } else if(extras?.inGarden()){
      if(e.key==="Escape")extras.endGarden();
      if(e.key.toLowerCase()==="e"&&!e.repeat&&!$("#garden-action").hidden)$("#garden-action").click();
    } else if (e.key.toLowerCase() === "e") {
      e.preventDefault();
      if (!e.repeat) resting ? standUp() : run(null, () => interact(nearby()));
    } else if (e.key === "Escape") {
      standUp();
      stopJoystick();
      motion.stop();
      path = [];
      held = "";
      pendingPoint = null;
    }
  });
  window.addEventListener("keyup", (e) => {
    const direction = directions[e.key] || directions[e.key.toLowerCase()];
    if(direction && extras?.inGarden())return yard.release(direction);
    if(direction&&homes.active())return homes.walk().release(direction);
    if (direction) motion.release(direction, Date.now());
  });
  window.addEventListener("blur", () => {
    stopJoystick();
    cancelCameraGesture();
    motion.pause();
    held = "";
    path = [];
  });
  document.querySelectorAll("[data-move]").forEach((b) => {
    b.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      if (!active || document.querySelector("dialog[open]")) return;
      beginDirection(b.dataset.move);
      b.setPointerCapture?.(e.pointerId);
    });
    for (const event of ["pointerup", "pointercancel", "lostpointercapture"])
      b.addEventListener(event, () => {
        if(extras?.inGarden())return yard.release(b.dataset.move);
        if(homes.active())return homes.walk().release(b.dataset.move);
        motion.release(b.dataset.move, Date.now());
      });
    b.addEventListener("click", (e) => {
      if (e.detail === 0 && active) {
        const [a, b] = moveVectors[e.currentTarget.dataset.move];
        route([state.x + a, state.y + b]);
      }
    });
  });
  function stopJoystick() {
    yard.stop();homes.stop();
    if (stickPointer === null) return;
    stickPointer = null;
    stickBounds = null;
    stick.classList.remove("engaged");
    stick.style.setProperty("--stick-x", "0px");
    stick.style.setProperty("--stick-y", "0px");
    motion.stop();
  }
  function steerJoystick(e) {
    if (stickPointer !== e.pointerId || !stickBounds) return;
    const r = stickBounds;
    const value = DollTownJoystick.sample(
      e.clientX - r.left - r.width / 2,
      e.clientY - r.top - r.height / 2,
      r.width * 0.31,
    );
    stick.style.setProperty("--stick-x", value.x.toFixed(2) + "px");
    stick.style.setProperty("--stick-y", value.y.toFixed(2) + "px");
    if(extras?.inGarden())return yard.steer(value.x,value.y,value.strength);
    if(value.strength) standUp();
    if(homes.active())return homes.walk().steer(value.x,value.y,value.strength);
    const [vx,vy]=TownStage.steer(state.room,value.x,value.y);
    motion.steer(vx,vy,value.strength,Date.now());
    advanceLocal(Date.now());
  }
  stick.addEventListener("pointerdown", (e) => {
    if (
      stickPointer !== null ||
      !active || state.room==="city" ||
      transitioning ||
      extras?.editing() ||
      document.querySelector("dialog[open]") ||
      e.button !== 0
    )
      return;
    e.preventDefault();
    stickPointer = e.pointerId;
    stickBounds = stick.getBoundingClientRect();
    stick.setPointerCapture?.(e.pointerId);
    stick.classList.add("engaged");
    pendingPoint = null;
    destination = null;
    path = [];
    motion.stop();
    steerJoystick(e);
  });
  stick.addEventListener("pointermove", (e) => {
    if (e.pointerId === stickPointer) {
      e.preventDefault();
      steerJoystick(e);
    }
  });
  for (const event of ["pointerup", "pointercancel", "lostpointercapture"])
    stick.addEventListener(event, (e) => {
      if (e.pointerId === stickPointer) stopJoystick();
    });
  stick.addEventListener("contextmenu", (e) => e.preventDefault());
  window.addEventListener("resize", () => {
    stopJoystick();
    cancelCameraGesture();
  });
  // Mobile webviews can change the canvas layout without a window resize.
  // Use the very same CSS box for projection, pixels and touch coordinates.
  function fitSceneCanvas({width, height}) {
    if (width <= 0 || height <= 0) return false;
    const dpr = Math.min(3, window.devicePixelRatio || 1, Math.sqrt(3000000/(width*height)));
    const w = Math.max(1, Math.round(width * dpr));
    const h = Math.max(1, Math.round(height * dpr));
    // Assigning a dimension, even its current value, clears the entire canvas.
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    ctx.setTransform(w / width, 0, 0, h / height, 0, 0);
    return true;
  }
  function frame(now) {
    frameId = 0;
    if (document.hidden) return;
    advanceLocal(Date.now());
    if (now - lastFrame > 15) {
      lastFrame = now;
      const r = canvas.getBoundingClientRect(),
        players = (state.room==="city"?[]:state.players)
          .filter((p) => !netOffline || p.user.id === myId())
          .map((p) => {
            if (p.user.id === myId())
              return { ...p, ...motion.position(Date.now()) };
            const v = visuals.get(p.user.id);
            if (!v) return p;
            const at = interpolate(v, now);
            return {
              ...p,
              drawX: at.x,
              drawY: at.y,
              moving: at.moving,
            };
          }).map(p=>actPose(p,now));
      if(extras?.inGarden()){yard.frame(now,players.find(p=>p.user.id===myId()),reduced.matches);extras.gardenFocus()}
      if (state.room==="city" || extras?.inGarden() || !fitSceneCanvas(r)) {
        frameId=requestAnimationFrame(frame);
        return;
      }
      if(homes.active()){
        const self=players.find(p=>p.user.id===myId());
        const awaitingPortrait=DollRig.isBJD(self)&&!artImages.has(DollBJD.front);
        geometry=homes.draw(ctx,r,now,awaitingPortrait?null:self,{
          rest:resting,effects,artImages,images:spriteImages,time:reduced.matches?0:now,
          layout:extras?.draft(),selected:extras?.selected()
        });
      }else geometry = map.draw(ctx, { ...state, players }, r.width, r.height, {
        camera: camera.get(state), rest:resting, externalScenery:setScenery(r),
        artImages,
        images: spriteImages,
        creatures,now,effects,
        layout: extras?.draft(),
        selected: extras?.selected(),
        myId: myId(),
        tile: r.width < 760 ? 29 : 35,
        time: reduced.matches ? 0 : now,
        target: destination,
        reaction,
      });
      for (const url of needed(r))
        loadArtwork(url);
    }
    frameId = requestAnimationFrame(frame);
  }
  frameId = requestAnimationFrame(frame);
  async function tick(force = false) {
    if (returningToStreet && !transitioning && !document.hidden && Date.now() >= retryAt) {
      try { await enter("city"); }
      catch (error) { connection(error.message); }
      return;
    }
    if (
      document.hidden ||
      !active ||
      syncing ||
      transitioning ||
      mode !== "live"
    )
      return;
    if (!force && Date.now() < retryAt) return;
    const local = motion.position(Date.now()),
      stamp = [state.room, state.neighborhood, local.x, local.y].join(":");
    const interval=extras.inGarden()||state.room==="city"?12000:2800;
    if (!force && !pendingAct && stamp === lastSent && Date.now() - lastSync < interval) return;
    if (!force && Date.now() - lastSend < 800) return;
    syncing = true;
    lastSend = Date.now();
    const epoch = sceneEpoch,
      packet = motion.packet(), sending=pendingAct;
    pendingAct=null;
    try {
      const next = state.room==="city" ? await worldCall("heartbeat") : await worldCall("sync", {
        motion_mode: "continuous-v1",metric:"screen",
        ...(sending?{emote:sending}:{}),
        origin: packet.origin,
        trail: packet.trail,
        room: state.room,
        neighborhood: state.neighborhood,
        target: packet.target,
        direction: local.direction,
        sequence: ++motionSequence,
      });
      if (epoch !== sceneEpoch) return;
      if (state.room!=="city" && !next.motion_corrected) motion.ack(packet);
      netOffline = false;
      retryAt = 0;
      retryDelay = 3000;
      lastSync = Date.now();
      lastSent = stamp;
      useState(next);
      connection("");
      friendsUI.poll();
    } catch (e) {
      if (epoch !== sceneEpoch) return;
      if (e.status === 401) {
        account.user = null;
        clearPrivate();
        openAuth(join, "登录已过期，请重新登录。");
      } else if (e.status && e.status < 500) {
        motion.pause();
        active = false;
        pendingPoint = null;
        connection(e.message + " 请重新进入小世界。");
      } else {
        netOffline = true;
        retryAt = Date.now() + retryDelay;
        retryDelay = Math.min(15000, retryDelay * 2);
        connection("网络暂未连通，本地走动不受影响；其他玩家与互动暂停同步。");
        updateScene();
      }
    } finally {
      syncing = false;
    }
  }
  let timer = setInterval(tick, 420);
  document.addEventListener("visibilitychange", () => {
    stopJoystick();
    motion.pause();
    held = "";
    path = [];
    if (!document.hidden) {
      lastSync = 0;
      if (!frameId) frameId = requestAnimationFrame(frame);
    } else {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
  });
  window.addEventListener("pagehide", () => {
    stopJoystick();
    cancelAnimationFrame(frameId);
    frameId = 0;
    clearInterval(timer);
    held = "";
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) {
      timer = setInterval(tick, 420);
      lastSync = 0;
      if (!frameId) frameId = requestAnimationFrame(frame);
    }
  });
  window.addEventListener("offline", () => {
    netOffline = mode === "live";
    if (netOffline) {
      connection("当前离线，本地仍可走动；联网后自动同步。");
      updateScene();
    }
  });
  window.addEventListener("online", () => {
    retryAt = 0;
    tick(true);
  });
  $("#reconnect").onclick = () =>
    run($("#reconnect"), async () => {
      if (active && mode === "live") {
        retryAt = 0;
        await tick(true);
      } else {
        await bootstrap();
        if (account.user) await join();
      }
    });
  extras=TownLife({homes,yard,$,node,button,image,open,toast,run,ensure,visit:goto,api,worldCall,state:()=>state,me:myId,scene:updateScene,
    stop(){stopJoystick();motion.pause();pathReset();standUp()}});
  for(const [id,[x,y,label]] of Object.entries(TownStage.atlas)){
    const b=button(label,()=>goto(id));
    b.dataset.destination=id;b.style.left=x*100+"%";b.style.top=y*100+"%";
    $("#stops").append(b);
  }
  for(const scope of ["circle","square"])$("#friend-"+scope).onclick=()=>run(null,()=>{
     $("#world-chat").close();return TownFeed({scope,node,button,api,open,toast,me:myId,post:lifeAPI.post,run,image});
  });
  updateScene();
  (async () => {
    const query = new URLSearchParams(location.search),
      ticket = new URLSearchParams(location.hash.slice(1)).get("ticket");
    $("#arrival").hidden = query.get("start") !== "1";
    if (ticket) {
      history.replaceState(null, "", location.pathname + location.search);
      await api("auth/cottage-handoff", { ticket });
    }
    await bootstrap();
    const owner = query.get("home");
    if (!owner && query.get("start")==="1") {
      if (account.user) await join();
      else $("#preview").click();
    }
    if (account.user && /^[a-f0-9]{32}$/.test(owner || "")) {
      await join();
      if (state.room !== "home:" + owner) await enter("home:" + owner);
      if (query.get("edit") === "1" && owner === myId()) await extras.decorate();
    }
  })().catch((e) => connection(e.message + " 示意地图仍可游览。"))
    .finally(() => { $("#arrival").hidden = true; });
})();
