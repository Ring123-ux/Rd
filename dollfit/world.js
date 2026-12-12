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
    lastMail = 0,
    frameId = 0,
    command = Promise.resolve(),
    toastTimer,
    authResume,
    authMode = "login";
  let visuals = new Map(),
    chat = null,
    chatRows = [],
    chatMore = false,
    chatLoading = false,
    sendAttempt;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)") || {
    matches: false,
  };
  const spriteImages = new Map(),
    spritePending = new Set();
  const artImages = new Map(),
    artPending = new Set();
  function loadArtwork(url) {
    if (artImages.has(url) || artPending.has(url)) return;
    artPending.add(url);
    const img = new Image();
    img.onload = () => { artImages.set(url,img); artPending.delete(url); };
    img.onerror = () => {
      if (map.requiredAssets(state).includes(url)) $("#art-retry").hidden=false;
    };
    img.src = url;
  }
  $("#art-retry").onclick=()=>{
    $("#art-retry").hidden=true;
    for(const url of map.requiredAssets(state)) if(!artImages.has(url)) artPending.delete(url);
  };
  let previousStreet = null, returningToStreet = false;
  let extras;
  const motion = DollTownMotion.create(state);
  const companions = DollTownPets.create();
  const stick = $("#joystick");
  let stickPointer = null,
    stickBounds = null;
  const camera = DollTownCamera.create(),
    cameraGesture = DollTownCamera.gesture(camera),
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
      3500,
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
    camera.clear();
    companions.clear();
    cancelCameraGesture();
    active = false;
    mode = "preview";
    path = [];
    held = "";
    pendingPoint = null;
    chat = null;
    chatRows = [];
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
  function useState(next, hard = false) {
    if (!next) return;
    next = DollTownMotion.snapshot(next);
    if (state.room !== next.room && extras?.editing()) extras.cancel();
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
      motion.reset(next);
      destination = null;
      pendingPoint = null;
      if (changed) {
        preferredItem="";
        reaction=null;
        geometry=null;
        $("#art-retry").hidden=true;
        if (next.room!=="city") camera.reset(next);
        if (next.room.startsWith("home:")) camera.locate(next);
        stopJoystick();
        cancelCameraGesture();
        visuals.clear();
        sceneEpoch++;
      }
      if (next.motion_corrected && !next.ejected)
        toast("行走位置已由服务器校正。");
    }
    for (const p of next.players) {
      if (p.user.id === myId()) continue;
      visuals.set(p.user.id, DollTownMotion.peerSample(visuals.get(p.user.id),p,now));
    }
    const ids = new Set(next.players.map((p) => p.user.id));
    for (const p of next.players) {
      if (!p.carrying) liftTimes.delete(p.user.id);
      else if (!liftTimes.has(p.user.id)) liftTimes.set(p.user.id, now);
    }
    for (const id of liftTimes.keys()) if (!ids.has(id)) liftTimes.delete(id);
    for (const id of visuals.keys()) if (!ids.has(id)) visuals.delete(id);
    state = { ...next };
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
    if (state.room==="city") return;
    if (
      !active || moveBusy ||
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
    motion.advance(now);
    applyLocal(now);
    if (
      (oldX !== state.x || oldY !== state.y) &&
      (motion.idle() || now - (advanceLocal.uiAt || 0) >= 150)
    ) {
      advanceLocal.uiAt = now;
      updateScene();
    }
    if (
      pendingPoint &&
      motion.idle() &&
      state.x === pendingPoint.x &&
      state.y === pendingPoint.y
    ) {
      const point = pendingPoint;
      pendingPoint = null;
      destination = null;
      run(null, () => interact(point));
    }
  }
  function interpolate(p, now) {
    return DollTownMotion.peerPosition(p,now,reduced.matches);
  }
  const liftTimes = new Map();
  let reaction, preferredItem = "", moveBusy = false, landingPreview;
  function furnitureState() {
    if (!state.room.startsWith("home:")) return {};
    const self = state.players.find(p=>p.user.id===myId());
    const held = state.visiting?.room_layout?.items.find(i=>i.id===self?.carrying);
    const choices = held ? [] : DollRoom.nearby(state,preferredItem);
    const landing = held && DollRoom.landing(state,held,map.occupied(state.players));
    return {held,choices,item:held||choices[0],landing};
  }
  function refreshCarry() {
    const {held,item,choices,landing} = furnitureState();
    landingPreview=landing;
    $(".carry-controls").hidden = !active || !item || extras?.editing();
    if (!item) return;
    $("#carry").textContent = (held?"放下":"搬起")+" · "+DollRoom.catalog[item.type].name;
    $("#carry-cancel").hidden = !held;
    $("#carry-next").hidden = !!held || choices.length<2;
  }
  async function carry(cancel=false) {
    if (!state.room.startsWith("home:") || transitioning || moveBusy || extras.editing()) return;
    const {held,item,landing} = furnitureState();
    if (!item) return;
    if (held && !cancel && !landing) return toast("身边没有合适的空位，换个位置试试。");
    stopJoystick();
    motion.pause();
    pendingPoint = destination = null;
    const room = state.room, revision = state.visiting.layout_revision || 0;
    const action = cancel?"cancel":held?"drop":"lift";
    moveBusy = true;
    try {
      if(mode==="live"){
        await command.catch(()=>{});
        await tick(true);
        if(room!==state.room || netOffline || !active) throw Error("请重新连接后再搬动家具。");
        const next=await worldCall("furniture-"+action, {room, revision, item_id:item.id,
          x:landing?.x, y:landing?.y});
        if (state.room===room) useState(next,true);
      } else {
        if (held && !cancel) {
          Object.assign(held,landing);
          state.home.room_layout=state.visiting.room_layout;
        }
        state.players[0].carrying=held?"":item.id;
        useState(state,true);
      }
      preferredItem=item.id;
      toast(cancel?"已放回原处":held?"家具已放下":"搬好啦，走到空地后再按放下。");
    } finally { moveBusy=false; refreshCarry(); }
  }
  $("#carry").onclick=()=>run($("#carry"),()=>carry());
  $("#carry-cancel").onclick=()=>run($("#carry-cancel"),()=>carry(true));
  $("#carry-next").onclick=()=>{
    const {choices}=furnitureState();
    if(choices?.length) {
      const index=choices[0].id;
      const nearby=DollRoom.nearby(state);
      preferredItem=nearby[(nearby.findIndex(i=>i.id===index)+1)%nearby.length].id;
      refreshCarry();
    }
  };
  function updateScene() {
    const city=state.room==="city", place=map.places.get(state.room), own=state.room==="home:"+myId();
    const game=$("#game");
    game.dataset.view=city?"atlas":place?"place":"home";
    game.classList.toggle("welcome",!active);
    const backdrop = place ? 'url("'+map.asset(place.id)+'")' : 'none';
    if (game.style.getPropertyValue("--scene-art")!==backdrop) game.style.setProperty("--scene-art",backdrop);
    stick.hidden = !active || city;
    $(".move-pad").hidden=stick.hidden;
    $("#camera-locate").hidden=stick.hidden;
    $("#leave-guest-note").hidden=!(mode==="live" && state.room.startsWith("home:") && !own && state.visiting?.allow_guestbook);
    $("#scene-name").textContent=city?"小衣镇 · 第 "+(state.neighborhood+1)+" 街区":place?.name || state.visiting?.title || "我的小家";
    $("#scene-detail").textContent=city?"点选地点，开启一段漫游":place?.description || state.visiting?.welcome || (own?"走近家具就能搬动它":"好友小家 · 可以帮忙搬家具");
    const others=state.players.filter(p=>p.user.id!==myId()).length;
    $("#presence").textContent=netOffline?"离线 · 等待连接":mode!=="live"?"访客预览":city?"已连接":others?"同场 "+others+" 位娃友":"暂时只有你";
    $("#presence").hidden = city && !netOffline;
    $("#map-caption").textContent=city?"点选地点进入  ·  拖动浏览  ·  滚轮或双指缩放":place?"点地面行走  ·  点角色互动":"走近家具搬动  ·  点门出发";
    const venue = TownEntry.stops[place?.id];
    $("#venue-action").hidden = !venue || !active;
    $("#venue-action").textContent = venue?.label || "";
    const near = active && !city ? map.nearest(state) : null;
    $("#interact").hidden=!near || !!furnitureState().held;
    $("#interact span").textContent=near ? near.kind==="host" ? "与"+place.host.name+"交谈" : near.title : "互动";
    $("#go-city").setAttribute("aria-pressed",String(city));
    $("#go-home").setAttribute("aria-pressed",String(own));
    refreshCarry();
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
      next = await worldCall("join", { room: "city" });
      const selectionKey=TownEntry.key(account.user.id);
      let role;
      try { role = sessionStorage.getItem(selectionKey); } catch (_) {}
      if (role==="default" || /^[a-f0-9]{32}$/.test(role || "")) {
        if (role==="default") await write("world/avatar-style",{style:"dress"});
        else await write("world/avatar-use",{job_id:role,confirmed:true});
        sessionStorage.removeItem(selectionKey);
        next=await worldCall("heartbeat");
      }
      if (next.room !== "city") next = await worldCall("enter", { room: "city", neighborhood: next.neighborhood });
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
  function openVenue() {
    const place = map.places.get(state.room), service = TownEntry.stops[place?.id];
    if (!service) return;
    openPanel(service.shop ? "shop.html" : "atelier.html?section="+service.section, place.name);
  }
  const panel = $("#town-panel"), panelFrame = $("#panel-frame");
  function openPanel(path, title) {
    const url = new URL(path,location.href);
    if (url.origin !== location.origin || !/^\/(community|atelier|shop|shopping|catalog-seller|viewer)\.html$/.test(url.pathname)) return;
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
    if (a && a.origin===location.origin && /^\/(community|atelier|shop)\.html$/.test(a.pathname)) {
      e.preventDefault();
      openPanel(a.href,a.textContent);
    }
  });
  function tools(entry = "studio") {
    if (entry === "profile") return location.assign("index.html?profile=1");
    return ensure(async () => {
      held = "";
      path = [];
      const frame = $("#tools-frame");
      $("#tools-title").textContent = "我的衣柜";
      if (frame.getAttribute("src"))
        frame.contentWindow.postMessage(
          { type: "dollfit:entry", entry },
          location.origin,
        );
      else frame.src = "workbench.html?from=town&entry=" + entry;

      $("#world-tools").showModal();
    });
  }
  window.addEventListener("message", (e) => {
    if (
      e.origin === location.origin &&
      e.source === $("#tools-frame").contentWindow &&
      e.data?.type === "dollfit:close"
    )
      $("#world-tools").close();
  });
  $("#tools-frame").addEventListener("load", () => {
    const doc = $("#tools-frame").contentDocument;
    if (doc)
      for (const a of doc.querySelectorAll('header a[href$=".html"]'))
        a.target = "_top";
  });
  $("#world-tools").addEventListener("close", () => {

    if (mode === "live" && account.user) run(null, verifyIdentity);
  });
  async function enter(room, neighborhood = state.neighborhood) {
    if (moveBusy) return;
    if (room === "city" && state.room !== "city" && previousStreet && arguments.length<2) neighborhood = previousStreet.neighborhood;
    if (transitioning || (state.room === room && state.neighborhood === neighborhood && !returningToStreet)) return;

    stopJoystick();
    motion.pause();
    pendingPoint = null;
    destination = null;
    if (mode === "preview") {
      const [x,y]=room === "city" ? map.town.spawn : map.places.has(room) ? [14,5] : DollRoom.entry;
      const next = {
        ...state,
        room,
        neighborhood: 0,
        x,
        y,
        visiting: room.startsWith("home:") ? state.home : null,
      };
      next.players = [{ ...state.players[0], carrying:"", x: next.x, y: next.y }];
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
      const next = await worldCall("enter", { room, neighborhood });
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
    stopJoystick();
    if (transitioning || state.room==="city" || moveBusy) return;
    if (!motion.route(to, Date.now())) {
      toast("请点脚下的空地，或点角色互动。");
      return;
    }
    destination = to;
    pendingPoint = point || null;
    advanceLocal(Date.now());
  }
  async function openHousing(neighborhood = state.neighborhood, chosen) {
    return ensure(async () => {
      const data = await read("world/housing?neighborhood=" + neighborhood);
      const box = open("街坊事务所", "住宅与街区");
      const address = home => home ? "第 " + (home.neighborhood + 1) + " 街区 · " + (home.lot + 1) + " 号" : "尚无住宅";
      box.append(node("p", "我的门牌 · " + address(data.home), "muted"));
      const area = node("select");
      const empty = node("select");
      const friends = node("select");
      const field = (name, input) => {
        const label = node("label",name,"housing-field");
        label.append(input);
        box.append(label);
      };
      for (let i=0;i<data.neighborhoods;i++) area.add(new Option("第 " + (i+1) + " 街区", i));
      area.value = neighborhood;
      area.onchange = () => run(null, () => openHousing(Number(area.value)));
      for (const lot of data.vacancies) empty.add(new Option((lot+1) + " 号待入住",lot));
      if (!data.vacancies.length) empty.add(new Option("该街区暂无空房",""));
      else if (data.vacancies.includes(chosen)) empty.value = chosen;
      if (!data.friends.length) friends.add(new Option("暂无好友",""));
      for (const friend of data.friends)
        friends.add(new Option(friend.name + " · " + address(friend.home),friend.id));
      field("街区",area);
      field("空房门牌",empty);
      field("选择好友",friends);
      const act = async (endpoint, form, done) => {
        await write("world/" + endpoint,form,uuid());
        useState(await worldCall("heartbeat"));
        await openHousing(neighborhood);
        toast(done);
      };
      const move = async (random) => {
        if (!data.vacancies.length) throw Error("该街区暂无空房。");
        if (!window.confirm(random ? "随机搬到这个街区的一栋空房？" : "搬到所选空房？家具和猫咪会随你搬家。")) return;
        await act("housing-move", {neighborhood,lot:Number(empty.value),random}, "已经搬到新家。");
      };
      controls(box,[
        ["搬到所选空房", () => move(false)],
        ["随机搬家", () => move(true)],
        ["邀请好友入住", () => {
          if (!friends.value || !data.vacancies.length || neighborhood !== data.home.neighborhood)
            throw Error("请选择好友和你所在街区的空房。");
          return act("housing-invite", {peer_id:friends.value,lot:Number(empty.value)}, "已发出邀请。");
        }],
        ["申请与好友换房", () => {
          if (!friends.value) throw Error("请先选择好友。");
          return act("housing-swap", {peer_id:friends.value}, "已发出换房申请。");
        }],
      ]);
      box.append(node("h3","入住与换房申请"));
      if (!data.requests.length) box.append(node("p","暂无申请。","muted"));
      for (const request of data.requests) {
        const row = node("article",undefined,"list-card");
        row.append(node("strong",(request.incoming ? "来自 " : "发给 ") + request.name + " · " +
          (request.kind === "invite" ? "入住邀请" : "换房申请")));
        if (request.destination) row.append(node("p",address(request.destination)));
        else row.append(node("p",address(request.sender_home) + " ↔ " + address(request.recipient_home)));
        const status = {pending:"待确认",accepted:"已同意",declined:"已拒绝",cancelled:"已取消",expired:"已过期"};
        row.append(node("span",status[request.status],"muted"));
        if (request.status === "pending") {
          const answer = decision => act("housing-answer",{id:request.id,decision},"申请已更新。");
          controls(row, request.incoming ? [["接受",()=>answer("accept")],["拒绝",()=>answer("decline")]]
            : [["取消申请",()=>answer("cancel")]]);
        }
        box.append(row);
      }
    });
  }
  async function openPet() {
    return ensure(async () => {
      const {pet} = await read("world/pet");
      const box = open("我的猫咪","小家伙伴");
      const name = node("input"), coat = node("select");
      name.maxLength=16;
      name.value=pet.name;
      for (const [value, label] of [["honey","奶糖橘"],["cream","奶油白"],["gray","雾灰色"]])
        coat.add(new Option(label,value));
      coat.value=pet.coat;
      function field(title,input) {
        const label = node("label",title,"housing-field");
        label.append(input);
        box.append(label);
      }
      function check(title,value) {
        const input = node("input");
        input.type="checkbox";
        input.checked=value;
        field(title,input);
        return input;
      }
      field("猫咪名字",name);
      field("毛色",coat);
      const enabled=check("让猫咪住在小家里",pet.enabled), follow=check("出门跟随我",pet.follow);
      box.append(node("p","互动 " + pet.interactions + " 次 · 喂食 " + pet.feeds + " 次","muted"));
      const action = async data => {
        await write("world/cottage-pet",data);
        useState(await worldCall("heartbeat"));
        await openPet();
      };
      controls(box,[
        ["抚摸猫咪", () => action({action:"pet"})],
        ["喂食", () => action({action:"feed"})],
        ["保存设置", () => action({action:"settings",name:name.value,coat:coat.value,enabled:enabled.checked,follow:follow.checked}),true],
      ]);
    });
  }
  async function interact(point) {
    if (!point) return;
    motion.stop();
    if(point.kind==="animal" || point.kind==="host") return talk(point);
    if(point.kind==="furniture") {
      preferredItem=point.itemId;
      refreshCarry();
      return;
    }
    if (point.placeId) return visitPlace(map.places.get("place:"+point.placeId));
    if (mode === "live" && netOffline)
      throw Error("当前离线，可以继续走动；衣柜、聊天与进门需要联网。");
    path = [];
    if (point.kind === "house") {
      if (!point.home) {
        if (point.vacant && mode === "live") await openHousing(state.neighborhood,point.lot);
        else toast(mode === "preview" ? "这是一栋示意住宅。" : "这栋房屋暂不可访问。");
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
      await enter("city");
      return;
    }
    if (point.kind === "wardrobe") {
      if (state.room === "home:" + myId()) await tools();
      else await publicWardrobe(state.visiting.owner.id);
      return;
    }
    if (point.kind === "album") {
      if (state.room === "home:" + myId()) await tools("profile");
      else await person(state.visiting.owner.id);
      return;
    }
    if (point.kind === "design") {
      if (state.room !== "home:" + myId()) {
        toast("这是主人的书桌。可以回到自己家设计新衣。");
        return;
      }
      await tools();
      return;
    }
    if (point.kind === "mail") {
      await mail();
      return;
    }
    if (point.kind === "inspiration") return visitPlace(map.places.get("place:greenhouse"));
    if (point.kind === "tailor") return visitPlace(map.places.get("place:tailor"));
    help();
  }
  function chime(){
    const Audio=window.AudioContext || window.webkitAudioContext;
    if(!Audio || reduced.matches) return;
    const audio = new Audio();
    [784,1175,1568].forEach((freq,i)=>{
      const note=audio.createOscillator(), gain=audio.createGain(), start=audio.currentTime+i*.18;
      note.frequency.value=freq; gain.gain.setValueAtTime(.045,start);
      gain.gain.exponentialRampToValueAtTime(.0001,start+1.1);
      note.connect(gain).connect(audio.destination); note.start(start); note.stop(start+1.2);
    });
    setTimeout(()=>audio.close(),1800);
  }
  function talk(point) {
    const p=map.places.get(state.room);
    if(!p) return;
    const animal=point.kind==="animal", info=animal?p.animal:p.host;
    const box=open(info.name,animal?p.name+" · 小动物":p.name+" · "+info.role);
    const row=node("div",undefined,"resident-card");
    row.append(image(map.asset(info.art),info.name),node("p",animal?"轻轻靠近，和"+info.name+"打个招呼吧。":info.line));
    box.append(row);
    controls(box,[[animal?info.action:p.action, async()=>{
      $("#world-dialog").close();
      if(map.places.get(state.room)!==p) return;
      reaction={kind:point.kind,at:performance.now()};
      if(animal) return toast(map.response(p,true));
      if(TownEntry.stops[p.id]) return openVenue();
      const dest={"stone-bridge":"library","middle-bridge":"cafe","pond-bridge":"park"}[p.id];
      if(dest) return visitPlace(map.places.get("place:"+dest));
      if(p.id==="housing") return openHousing();
      if(p.id==="clinic") return tools("profile");
      if(p.id==="post") return mail();
      if(p.id==="garden-street") return neighbors();
      if(p.id==="furniture-shop") return extras.decorate();
      if(p.id==="photo-studio"){
        if(!artImages.has(map.asset(p.id))) return toast("请等画面加载好再拍。");
        const link=node("a","保存照片");
        link.download="小衣镇-纪念照.png";
        link.href=canvas.toDataURL("image/png");
        link.click();
        return;
      }
      if(p.id==="park") chime();
      toast(map.response(p));
    },true],["再见",()=>$("#world-dialog").close()]]);
  }
  function openPlaces() {
    const box = open("地点簿", "小衣镇 · "+map.town.places.length+" 处风景");
    $("#world-dialog").classList.add("town-guide");
    const grid=node("div",undefined,"place-grid");
    for (const p of map.town.places) {
      const card=button("",()=>visitPlace(p));
      card.dataset.place=p.id;
      const cover=image(map.asset(p.id),p.name);
      cover.loading="lazy";
      card.append(cover,node("strong",p.name));
      if (TownEntry.stops[p.id]) card.append(node("small",TownEntry.stops[p.id].label));
      grid.append(card);
    }
    box.append(grid);
  }
  async function visitPlace(place) {
    if (!place || transitioning) return;
    $("#intro").hidden=true;
    active = true;
    $("#world-dialog").close();
    await enter("place:"+place.id);
    updateScene();
  }
  async function neighbors() {
    if (!active) {
      $("#intro").hidden = true;
      active = true;
    }
    const box = open(
      "这一条街的邻居",
      "第 " + (state.neighborhood + 1) + " 街区 · " + map.lots.length + " 栋住宅",
    );
    const grid = node("div", undefined, "world-list");
    for (const h of state.houses) {
      const card = node("article", undefined, "list-card");
      card.append(
        node("h3", h.title),
        node("p", h.owner.display_name + (h.mine ? " · 我的小家" : "")),
        node(
          "p",
          { public: "开放拜访", friends: "好友可进", private: "暂不接待" }[
            h.access
          ],
        ),
      );
      card.append(
        button(h.can_visit ? "拜访小家" : "看看主人", async () => {
          if (h.can_visit) {
            $("#world-dialog").close();
            await enter("home:" + h.owner.id, h.neighborhood);
          } else await person(h.owner.id);
        }),
      );
      grid.append(card);
    }
    if (!state.houses.length)
      box.append(node("p", "这一条街还没有可显示的邻居。", "muted"));
    box.append(grid);
    const page = node("div", undefined, "pagination"),
      previous = button("上一街区", async () => {
        await enter("city", state.neighborhood - 1);
        await neighbors();
      }),
      next = button("下一街区", async () => {
        await enter("city", state.neighborhood + 1);
        await neighbors();
      });
    previous.disabled = state.neighborhood === 0;
    next.disabled = state.neighborhood + 1 >= state.neighborhoods;
    page.append(
      previous,
      node("span", state.neighborhood + 1 + " / " + state.neighborhoods),
      next,
    );
    box.append(page);
    if (mode === "preview")
      box.append(
        node(
          "p",
          "这是示意门牌；登录后领取你自己的小家，才会进入真实玩家街区。",
          "muted",
        ),
      );
    controls(box, [["小镇生活指南", help]]);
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
          ["装扮我的小家", settings],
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
      const actions = [
        ["发消息", () => openChat(id, data.user.display_name), true],
      ];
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
      if (data.relationship==="friend") actions.push([
        "拜访小家",
        async () => {
          $("#world-dialog").close();
          await enter("home:" + id);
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
          " 后，你们不会在附近玩家列表中互相显示，也无法私聊或互访。以后可以在社区好友页解除。",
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
  async function mail(kind = "messages", page = 0) {
    return ensure(async () => {
      const [messages, contacts] = await Promise.all([
          read("conversations"),
          read("contacts"),
        ]),
        box = open("小镇信箱", "消息与好友申请");
      controls(box, [
        ["消息", () => mail("messages")],
        ["好友与申请", () => mail("friends")],
        ["拜访留言", () => { openPanel("community.html?notice=visits#messages","拜访留言"); }],
      ]);
      const rows =
        kind === "messages"
          ? messages.conversations
          : contacts.requests
              .map((p) => ({ ...p, incoming: true }))
              .concat(contacts.friends);
      if (!rows.length)
        box.append(
          node(
            "p",
            kind === "messages"
              ? "还没有来信。出门遇见娃友，先打个招呼吧。"
              : "还没有好友，可以在城里点玩家发送申请。",
            "muted",
          ),
        );
      for (const p of rows.slice(page * 8, page * 8 + 8)) {
        const row = node("div", undefined, "list-row"),
          copy = node("div");
        copy.append(
          node("strong", p.display_name),
          node(
            "small",
            kind === "messages"
              ? (p.unread ? p.unread + " 条未读 · " : "") +
                  (p.text || "图片消息")
              : p.incoming
                ? "好友申请"
                : "已是好友",
          ),
        );
        row.append(
          copy,
          button(kind === "messages" ? "打开" : "查看", () =>
            kind === "messages"
              ? openChat(p.peer_id, p.display_name)
              : person(p.id),
          ),
        );
        if (kind==="friends" && !p.incoming) row.append(button("拜访", async()=>{
          await enter("home:"+p.id);
          $("#world-dialog").close();
        }));
        box.append(row);
      }
      const pages = Math.ceil(rows.length / 8);
      if (pages > 1) {
        const nav = node("div", undefined, "pagination");
        if (page) nav.append(button("上一页", () => mail(kind, page - 1)));
        nav.append(node("span", page + 1 + " / " + pages));
        if (page + 1 < pages)
          nav.append(button("下一页", () => mail(kind, page + 1)));
        box.append(nav);
      }
      const link = node("a", "前往社区管理小群与头像");
      link.href = "community.html";
      box.append(link);
      updateMailCount(messages);
    });
  }
  function updateMailCount(data) {
    const total = data.conversations.reduce((n, p) => n + (p.unread || 0), 0);
    $("#mail-count").textContent = total ? (total > 99 ? "99+" : total) : "";
  }
  async function openChat(id, name) {
    held = "";
    path = [];
    chat = { id, name };
    chatRows = [];
    sendAttempt = null;
    $("#chat-title").textContent = "和 " + name + " 聊天";
    $("#chat-messages").replaceChildren();
    $("#world-chat .dialog-error").hidden = true;
    $("#world-chat").showModal();
    await loadChat();
  }
  async function loadChat(earlier = false) {
    if (chatLoading || !chat) return;
    chatLoading = true;
    const selected = chat;
    try {
      const cursor = earlier ? chatRows[0]?.id : chatRows.at(-1)?.id;
      const result = await read(
        "messages/" +
          selected.id +
          (cursor ? (earlier ? "?before=" : "?after=") + cursor : ""),
      );
      if (chat !== selected) return;
      if (earlier || !cursor) chatMore = result.more;
      if (result.messages.length) {
        const seen = new Set(chatRows.map((r) => r.id)),
          rows = result.messages.filter((r) => !seen.has(r.id));
        chatRows = earlier ? rows.concat(chatRows) : chatRows.concat(rows);
        renderChat(!earlier);
      }
      $("#earlier").hidden = !chatMore;
      if (!earlier && chatRows.length)
        await write("read", {
          peer_id: selected.id,
          message_id: chatRows.at(-1).id,
        });
    } finally {
      chatLoading = false;
    }
  }
  function renderChat(bottom) {
    const box = $("#chat-messages"),
      oldHeight = box.scrollHeight,
      oldTop = box.scrollTop;
    box.replaceChildren();
    for (const m of chatRows) {
      const line = node(
        "div",
        undefined,
        "chat-line" + (m.mine ? " mine" : ""),
      );
      line.append(node("small", m.mine ? "我" : chat.name));
      if (m.text) line.append(node("span", m.text));
      if (m.photo) line.append(image(m.photo, "聊天图片"));
      if (m.card?.type === "tailoring") {
        const link = node("a", "查看定制进度");
        link.href = "atelier.html?section=requests&id=" + m.card.id;
        line.append(link);
      }
      box.append(line);
    }
    box.scrollTop = bottom
      ? box.scrollHeight
      : oldTop + box.scrollHeight - oldHeight;
  }
  $("#chat-form").onsubmit = (e) => {
    e.preventDefault();
    run($("#chat-form button"), async () => {
      if (!chat) return;
      const selected = chat,
        text = $("#chat-text").value.trim();
      if (!text) return;
      if (sendAttempt?.text !== text || sendAttempt?.id !== selected.id)
        sendAttempt = { id: selected.id, text, key: key() };
      await write("send", { peer_id: selected.id, text }, sendAttempt.key);
      sendAttempt = null;
      if (chat === selected && $("#chat-text").value.trim() === text)
        $("#chat-text").value = "";
      await loadChat();
    });
  };
  $("#earlier").onclick = () => run($("#earlier"), () => loadChat(true));
  $("#world-chat").addEventListener("close", () => {
    chat = null;
    chatRows = [];
    $("#chat-text").value = "";
  });
  async function publicWardrobe(owner, before, previous = []) {
    return ensure(async () => {
      const result = await read(
          "world/wardrobe/" + owner + (before ? "?before=" + before : ""),
        ),
        box = open(
          result.title + " · 衣柜",
          "只展示已发布的社区穿搭，私人试穿与尺寸不会公开",
        ),
        posts = previous.concat(result.posts),
        grid = node("div", undefined, "world-list");
      if (!posts.length)
        box.append(
          node(
            "p",
            "主人还没有发布穿搭。可以发消息交流一下喜欢的风格。",
            "muted",
          ),
        );
      for (const p of posts) {
        const card = node("article", undefined, "list-card");
        if (p.photos[0])
          card.append(
            image(
              p.photos[0],
              p.author.display_name +
                "的穿搭：" +
                (p.text || p.look.style || "服装展示"),
            ),
          );
        card.append(
          node("h3", p.text || p.look.style || "一套小衣裳"),
          node("p", p.look.source === "ai" ? "AI 设计参考" : "实物穿搭"),
        );
        card.append(
          button(p.saved ? "取消收藏" : "收藏这套", async () => {
            await write("studio/save-look", { post_id: p.id, saved: !p.saved });
            p.saved = !p.saved;
            await publicWardrobe(owner, undefined, []);
            toast("收藏已更新。");
          }),
        );
        grid.append(card);
      }
      box.append(grid);
      if (result.next)
        controls(box, [
          ["更多穿搭", () => publicWardrobe(owner, result.next, posts)],
        ]);
      controls(box, [["和主人聊天", () => person(owner)]]);
    });
  }
  async function settings() {
    return ensure(async () => {
      const h = state.home,
        box = open("账户与小家", "账户昵称用于门牌与聊天，不会更改小镇名称"),
        form = node("form", undefined, "settings-form");
      controls(box, [
        ["我的猫咪", openPet],
        ["布置家具", () => extras.decorate()],
        ["街坊事务所", () => openHousing()],
      ]);
      $("#world-dialog").classList.add("house-settings");
      function input(label, name, value, limit) {
        const l = node("label", label),
          i = node("input");
        i.name = name;
        i.value = value || "";
        i.maxLength = limit;
        l.append(i);
        form.append(l);
        return i;
      }
      input(
        "账户昵称",
        "nickname",
        account.user.display_name || account.user.name,
        24,
      ).required = true;
      input("欢迎留言", "welcome", h.welcome, 160);
      const grid = node("div", undefined, "settings-grid");
      function select(label, name, value, choices) {
        const l = node("label", label),
          s = node("select");
        s.name = name;
        for (const [v, t] of choices) {
          const o = node("option", t);
          o.value = v;
          s.append(o);
        }
        s.value = value;
        l.append(s);
        grid.append(l);
      }
      select("谁能进家", "access", h.access, [
        ["friends", "好友可拜访并搬动家具"],
        ["private", "仅自己"],
      ]);
      const palettes = [
        ["rose", "莓果粉"],
        ["sage", "鼠尾草绿"],
        ["sky", "晴空蓝"],
        ["honey", "蜂蜜棕"],
      ];
      select("屋顶与家具", "palette", h.palette, palettes);
      form.append(grid);
      const l = node("label", "允许访客打开我的展示衣柜", "check"),
        check = node("input");
      check.type = "checkbox";
      check.name = "show_wardrobe";
      check.checked = h.show_wardrobe;
      l.prepend(check);
      const guestLabel = node("label","允许来访娃友留言","check"), allowGuest = node("input");
      allowGuest.type = "checkbox";
      allowGuest.checked = h.allow_guestbook;
      guestLabel.prepend(allowGuest);
      form.append(
        l,
        node(
          "p",
          "展示衣柜只收录你主动发布到社区的穿搭。原始身体图、尺寸、私人试穿和 3D 均不会自动公开。",
          "muted",
        ),
      );
      const save = node("button", "保存装扮与权限", "primary");
      form.append(save);
      const homePage = node("div", undefined, "settings-page"),
        homeGrid = node("div", undefined, "settings-grid");
      homeGrid.append(
        form.querySelector('[name="nickname"]').parentElement,
        form.querySelector('[name="access"]').parentElement,
      );
      homePage.append(
        homeGrid,
        form.querySelector('[name="welcome"]').parentElement,
        l,
        guestLabel,
        form.querySelector(".muted"),
      );
      homeGrid.append(grid.firstElementChild);
      form.replaceChildren(homePage, save);
      form.onsubmit = (e) => {
        e.preventDefault();
        run(save, async () => {
          const data = Object.fromEntries(new FormData(form));
          const nickname = data.nickname.trim();
          if (!nickname) throw Error("请填写账户昵称。");
          await write("member-settings", { nickname });
          account.user.display_name = nickname;
          $("#account").textContent = nickname;
          delete data.nickname;
          data.title = h.title;
          data.show_wardrobe = check.checked;
          data.allow_guestbook = allowGuest.checked;
          await write("world/settings", data);
          useState(await worldCall("heartbeat"));
          $("#world-dialog").close();
          toast("账户昵称与小家设置已保存。");
        });
      };
      box.append(form);
    });
  }
  $("#leave-guest-note").onclick = () => run(null, () => {
    const owner = state.visiting?.owner.id;
    if (!owner) return;
    const box = open("给房主留言",state.visiting.title);
    const form = node("form"), field = node("textarea"), send = node("button","发送留言","primary");
    field.maxLength=300;
    field.required=true;
    field.setAttribute("aria-label","给房主留言");
    field.placeholder="写一句来访问候";
    form.append(field,send);
    box.append(form);
    let attempt;
    form.onsubmit = event => {
      event.preventDefault();
      run(send,async () => {
        const text = field.value.trim();
        if (!text) return;
        if (attempt?.text !== text) attempt = { text, id: key() };
        await write("world/guestbook-write",{owner_id:owner,text,client_id:clientId},attempt.id);
        $("#world-dialog").close();
        toast("留言已送到房主的信箱。");
      });
    };
  });
  function help() {
    const box = open("小镇生活指南", "慢慢走，也要好好保护自己的小世界");
    const tips = [
      [
        "走动与互动",
        "地图只用来选地点。进场景后点空地行走，点人物或小动物互动。手机用摇杆，电脑可用方向键和 WASD。点镇地图离开。",
      ],
      [
        "视角与搬家",
        "拖动画面浏览，滚轮或双指缩放。在自己或好友家走近家具，点搬起，再走到空地，浅绿色表示落点。按放下完成，或放回原处。主人可在装扮里添置和收纳家具。",
      ],
      [
        "衣柜与书桌",
        "自己的衣柜打开原工作台，档案、四视图、3D 和设计功能都保留。别人的衣柜只展示其主动公开的穿搭。",
      ],
      [
        "相遇与隐私",
        "附近列表只显示实际连接的玩家；离开约 25 秒后会消失。好友权限调整、拉黑后，访客会被移出你的家。",
      ],
      [
        "聊天与反馈",
        "私聊、好友与社区共用同一账号和记录。遇到打扰可点玩家拉黑或举报；群聊和头像编辑仍在社区里。",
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
        ["小家装扮", settings],
        ["我的猫咪", openPet],
        ["布置家具", () => extras.decorate()],
        ["街坊事务所", () => openHousing()],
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
  $("#my-wardrobe").onclick = () => run($("#my-wardrobe"), () => tools());
  $("#dock-mail").onclick = () => run($("#dock-mail"), mail);
  $("#settings").onclick = () => run($("#settings"), settings);
  $("#neighbors").onclick = () => run($("#neighbors"), neighbors);
  $("#dock-community").onclick = () => run(null, () => ensure(()=>openPanel("community.html#feed","娃友社区")));
  $("#dock-friends").onclick = () => run(null, () => mail("friends"));
  $("#venue-action").onclick = () => run(null, openVenue);
  $("#help").onclick = help;
  $("#interact").onclick = () =>
    run($("#interact"), () => interact(map.nearest(state)));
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
    if (extras?.editing() || !geometry || moveBusy) return;
    const [x, y] = geometry.at(px, py),
      hit = geometry.hit?.(px, py);
    if (state.room==="city") {
      if(hit?.point?.placeId) return run(null,()=>visitPlace(map.places.get("place:"+hit.point.placeId)));
      if(hit?.point?.kind==="house") {
        if (hit.point.home?.can_visit) return run(null,()=>interact(hit.point));
        if (hit.point.home && mode==="live") return run(null,()=>person(hit.point.home.owner.id));
        return run(null,()=>visitPlace(map.places.get("place:garden-street")));
      }
      toast("点建筑、桥或地名进入，也可以打开地点簿。");
      return;
    }
    if (hit?.point?.placeId) return run(null,()=>interact(hit.point));
    if (map.places.has(state.room) && !hit?.player && !hit?.pet) {
      if(!map.walkable(state.room,x,y)) return toast("点空地走动，点角色互动。");
      return route([x,y]);
    }
    if (hit?.pet) {
      run(null, () =>
        hit.pet.ownerId === myId()
          ? openPet()
          : person(hit.pet.ownerId),
      );
      return;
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
    if(furnitureState().held) return route([x,y]);
    if(hit?.itemId) { preferredItem=hit.itemId; refreshCarry(); }
    const point =
      hit?.point ||
      (hit?.itemId
        ? map.points(state).find((p) => p.itemId === hit.itemId)
        : null) ||
      map
        .points(state)
        .find(
          (p) =>
            x >= p.rect[0] &&
            y >= p.rect[1] &&
            x < p.rect[0] + p.rect[2] &&
            y < p.rect[1] + p.rect[3],
        );
    if (point?.kind==="furniture" && DollRoom.nearby(state).some(i=>i.id===point.itemId)) {
      refreshCarry();
      return;
    }
    route(point ? [point.x, point.y] : [x,y],point);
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
    if (cameraGesture.move(state, ...cameraSize(), [...pointers.values()])) {
      canvas.classList.add("panning");
    }
  });
  canvas.addEventListener("pointerup", (e) => {
    if (!pointers.has(e.pointerId)) return;
    const p = pointerPosition(e);
    pointers.set(e.pointerId, p);
    cameraGesture.move(state, ...cameraSize(), [...pointers.values()]);
    pointers.delete(e.pointerId);
    const tap = cameraGesture.end([...pointers.values()]);
    if (!pointers.size) canvas.classList.remove("panning");
    if (tap && e.button !== 1) tapMap(p.x, p.y);
  });
  for (const event of ["pointercancel", "lostpointercapture"])
    canvas.addEventListener(event, (e) => {
      if (pointers.has(e.pointerId)) cancelCameraGesture();
    });
  canvas.addEventListener(
    "wheel",
    (e) => {
      if (document.querySelector("dialog[open]")) return;
      e.preventDefault();
      const p = pointerPosition(e),
        [w, h] = cameraSize();
      const delta =
        e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? h : 1);
      camera.zoomAt(
        state,
        w,
        h,
        Math.exp(-Math.max(-600, Math.min(600, delta)) * 0.002),
        p.x,
        p.y,
      );
    },
    { passive: false },
  );
  $("#camera-locate").onclick = () => {
    cancelCameraGesture();
    camera.locate(state);
  };
  $("#camera-places").onclick = () => openPlaces();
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
    stopJoystick();
    if (transitioning || state.room==="city" || moveBusy) return;
    pendingPoint = null;
    destination = null;
    motion.press(direction, Date.now());
    advanceLocal(Date.now());
  }
  window.addEventListener("keydown", (e) => {
    if (
      !active || state.room==="city" || moveBusy ||
      document.querySelector("dialog[open]") ||
      /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)
    )
      return;
    const direction = directions[e.key] || directions[e.key.toLowerCase()];
    if (direction) {
      e.preventDefault();
      if (!e.repeat) beginDirection(direction);
    } else if (e.key.toLowerCase() === "e") {
      e.preventDefault();
      if (!e.repeat) run(null, () => interact(map.nearest(state)));
    } else if (e.key === "Escape") {
      stopJoystick();
      motion.stop();
      path = [];
      held = "";
      pendingPoint = null;
    }
  });
  window.addEventListener("keyup", (e) => {
    const direction = directions[e.key] || directions[e.key.toLowerCase()];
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
    const flat=map.places.has(state.room);
    motion.steer(flat?value.x:value.vx, flat?value.y:value.vy, value.strength, Date.now());
    advanceLocal(Date.now());
  }
  stick.addEventListener("pointerdown", (e) => {
    if (
      stickPointer !== null ||
      !active || state.room==="city" || moveBusy ||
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
  function resize() {
    stopJoystick();
    cancelCameraGesture();
    const r = canvas.getBoundingClientRect(),
      dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();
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
          });
      camera.prepare(state,r.width,r.height);
      if (!pointers.size) camera.keepVisible(state,r.width,r.height,players.find(p=>p.user.id===myId()));
      geometry = map.draw(ctx, { ...state, players }, r.width, r.height, {
        camera: camera.get(state), transparentEdges:true,
        artImages,
        images: spriteImages,
        pets: document.querySelector("dialog[open]")
          ? []
          : companions.update({ ...state, players }, myId(), Date.now()),
        layout: extras?.draft(),
        selected: extras?.selected(),
        myId: myId(),
        tile: r.width < 760 ? 29 : 35,
        time: reduced.matches ? 0 : now,
        target: destination,
        reaction, liftTimes, landing:landingPreview,
      });
      for (const url of map.requiredAssets(state, extras?.draft()))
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
    if (!force && stamp === lastSent && Date.now() - lastSync < 2800) return;
    if (!force && Date.now() - lastSend < 800) return;
    syncing = true;
    lastSend = Date.now();
    const epoch = sceneEpoch,
      packet = motion.packet();
    try {
      const next = state.room==="city" ? await worldCall("heartbeat") : await worldCall("sync", {
        motion_mode: "continuous-v1",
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
      if (Date.now() - lastMail > 12000) {
        lastMail = Date.now();
        read("conversations")
          .then(updateMailCount)
          .catch(() => {});
      }
      if (chat && Date.now() - lastChatPoll > 2800) {
        lastChatPoll = Date.now();
        await loadChat();
      }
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
  let lastChatPoll = 0,
    timer = setInterval(tick, 420);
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
  extras = DollTownFeatures.mount({
    nearbyItem: () => furnitureState().item,
    getState: () => state,
    getAccount: () => account,
    ensure,
    write,
    read,
    api,
    worldCall,
    enter,
    useState,
    open,
    controls,
    node,
    button,
    image,
    toast,
    run,
    canvas,
    getGeometry: () => geometry,
    pause: () => motion.pause(),
    settings,
  });
  updateScene();
  (async () => {
    const query = new URLSearchParams(location.search),
      ticket = new URLSearchParams(location.hash.slice(1)).get("ticket");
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
  })().catch((e) => connection(e.message + " 示意地图仍可游览。"));
})();
