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
    sendAttempt,
    night = false;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)") || {
    matches: false,
  };
  const storageAcknowledged = new Set();
  const spriteImages = new Map(),
    spritePending = new Set();
  const artImages = new Map(),
    artPending = new Set();
  function loadArtwork(url) {
    if (artImages.has(url) || artPending.has(url)) return;
    artPending.add(url);
    const img = new Image();
    img.onload = () => artImages.set(url, img);
    img.src = url;
  }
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
  let furniturePointer = null;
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
    $("#storage-warning").hidden = true;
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
        title: "示意小家",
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
    motion.advance(now);
    applyLocal(now);
    if (
      (oldX !== state.x || oldY !== state.y) &&
      now - (advanceLocal.uiAt || 0) >= 150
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
  function updateScene() {
    stick.hidden = !active;
    cameraLabel();
    const own = state.room === "home:" + myId();
    $("#leave-guest-note").hidden = !(mode === "live" && state.room !== "city" && !own && state.visiting?.allow_guestbook);
    const sky = map.atmosphere();
    $("#town-weather").textContent = [sky.light, sky.sky, sky.season].join("  ·  ");
    $("#town-weather").hidden = !active;
    $("#scene-name").textContent =
      state.room === "city"
        ? "小衣镇 · 第 " + (state.neighborhood + 1) + " 街区"
        : state.visiting?.title || "我的小家";
    $("#scene-detail").textContent =
      state.room === "city"
        ? "点击门牌拜访，也可以在街坊列表里找到朋友。"
        : state.visiting?.welcome ||
          (own
            ? "走近衣柜和书桌可以互动。"
            : "欢迎做客 · 仅展示主人开放的内容");
    const others = state.players.filter((p) => p.user.id !== myId()).length;
    $("#presence").textContent = netOffline
      ? "离线走动 · 位置未同步"
      : mode === "live"
        ? others
          ? "附近 " + others + " 位娃友"
          : "附近暂时只有你"
        : "示意游览 · 未联网";
    $("#map-caption").textContent =
      mode === "live"
        ? "拖动浏览 · 滚轮 / 双指缩放 · 轻点行走"
        : "示意地图 · 拖动浏览 · 滚轮 / 双指缩放";
    const near = active ? map.nearest(state) : null;
    $("#interact").hidden = !near;
    $("#interact span").textContent = near ? near.title : "互动";
  }
  async function bootstrap() {
    account = await api("bootstrap");
    $("#account").textContent =
      account.user?.display_name || account.user?.name || "昵称进入";
    $("[data-auth='play']").hidden = !account.test_entry;
    $("#storage-warning").hidden =
      !account.ephemeral_storage ||
      mode !== "live" ||
      storageAcknowledged.has(account.user?.id);
    if (account.user) {
      const result = await read("world/bootstrap");
      enrolled = result.enrolled;
      $("#join").textContent = enrolled ? "回到我的小家" : "领取我的小家";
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
    $("#storage-warning").hidden =
      !account.ephemeral_storage || storageAcknowledged.has(account.user?.id);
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
  function tools(entry = "studio") {
    return ensure(async () => {
      held = "";
      path = [];
      const frame = $("#tools-frame");
      $("#tools-title").textContent =
        entry === "profile" ? "娃娃档案与尺寸" : "我的娃娃衣柜 · 设计与 3D";
      if (frame.getAttribute("src"))
        frame.contentWindow.postMessage(
          { type: "dollfit:entry", entry },
          location.origin,
        );
      else frame.src = "workbench.html?entry=" + entry;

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
    if (room === "city" && state.room !== "city" && previousStreet) neighborhood = previousStreet.neighborhood;
    if (transitioning || (state.room === room && state.neighborhood === neighborhood && !returningToStreet)) return;

    stopJoystick();
    motion.pause();
    pendingPoint = null;
    destination = null;
    if (mode === "preview") {
      const [x,y]=room === "city" ? map.town.spawn : DollRoom.entry;
      const next = {
        ...state,
        room,
        neighborhood: 0,
        x,
        y,
        visiting: room === "city" ? null : state.home,
      };
      next.players = [{ ...state.players[0], x: next.x, y: next.y }];
      useState(next, true);
      if (room === "city") {
        camera.locate(state);
        cameraLabel();
      }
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
      camera.locate(state);
      cameraLabel();
      connection("正在恢复街区连接…");
    }
    try {
      const next = await worldCall("enter", { room, neighborhood });
      if (returning) returningToStreet = false;
      useState(next, true);
      if (room === "city") {
        camera.locate(state);
        cameraLabel();
      }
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
      connection("街区暂时离线，可以继续行走，正在等待重连。");
    } finally {
      transitioning = false;
    }
  }
  function route(to, point) {
    stopJoystick();
    if (transitioning) return;
    if (!motion.route(to, Date.now())) {
      toast("那里走不过去，请选择空地或使用街坊列表。");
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
  async function avatarStyles() {
    return ensure(async () => {
      const box = open("我的娃娃角色","选择出场造型");
      const items = [["dress","莓果裙装"],["overalls","苔绿背带裤"],["custom","使用现有配色"]];
      controls(box,items.map(([style,label])=>[label,async () => {
        await write("world/avatar-style",{style});
        useState(await worldCall("heartbeat"));
        toast("出场造型已更新。");
      }]));
      controls(box,[["使用我的娃娃档案",()=>extras.avatars()]]);
    });
  }
  async function interact(point) {
    if (!point) return;
    motion.stop();
    if (point.kind === "place") {
      if (point.placeId === "housing") return openHousing();
      const box = open(point.title, "小镇漫游");
      box.append(node("p", point.description, "muted"));
      controls(box, [
        ["继续逛逛", () => $("#world-dialog").close()],
        ["小镇导览", () => openPlaces()],
        ...(point.placeId === "furniture-shop" ? [["回家布置", () => extras.decorate()]] : []),
        ...(point.placeId === "photo-studio" ? [["打开娃友社区", () => { location.href = "community.html#feed"; }]] : []),
      ]);
      return;
    }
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
    if (point.kind === "inspiration") {
      const box = open("灵感花房", "看看今天的小衣裳");
      box.append(
        node(
          "p",
          "这里通往娃友灵感馆：穿搭、娃娃名片和手作活动都在那里。",
          "muted",
        ),
      );
      const link = node("a", "进入灵感馆");
      link.href = "atelier.html";
      box.append(link);
      return;
    }
    if (point.kind === "tailor") {
      const box = open("裁缝小铺", "带着尺寸和喜欢的样子来");
      box.append(
        node(
          "p",
          "在家里整理娃娃档案、生成试穿图，再到手作工作室和作者确认松量、材料、报价与制作进度。",
          "muted",
        ),
      );
      const link = node("a", "查看手作工作室");
      link.href = "atelier.html?section=makers";
      box.append(link);
      controls(box, [["打开我的设计书桌", () => tools(), true]]);
      return;
    }
    help();
  }
  function openPlaces(page = 0) {
    const box = open("小镇导览", "花溪河畔 · 公园、生活街和自己的小家"),
      places = map.town.places;
    $("#world-dialog").classList.add("town-guide");
    for (const p of places.slice(page * 4, page * 4 + 4)) {
      const row = node("article", undefined, "town-place-row"),
        copy = node("div");
      copy.append(node("strong", p.name), node("small", p.description));
      row.append(copy);
      const actions = node("div", undefined, "town-place-actions");
      actions.append(
        button("查看", () => visitPlace(p, false)),
        button("步行前往", () => visitPlace(p, true), true),
      );
      row.append(actions);
      box.append(row);
    }
    const nav = node("div", undefined, "pagination"),
      prev = button("上一页", () => openPlaces(page - 1)),
      next = button("下一页", () => openPlaces(page + 1));
    prev.disabled = page === 0;
    next.disabled = (page + 1) * 4 >= places.length;
    nav.append(
      prev,
      node("span", page + 1 + " / " + Math.ceil(places.length / 4)),
      next,
    );
    box.append(nav);
  }
  async function visitPlace(place, walk) {
    if (!active) {
      $("#intro").hidden = true;
      active = true;
    }
    if (state.room !== "city") await enter("city");
    $("#world-dialog").close();
    if (place.view) camera.frame(state, ...cameraSize(), place.view);
    else camera.locate({ ...state, x: place.target[0], y: place.target[1] });
    cameraLabel();
    if (walk) {
      const p = map.points(state).find((p) => p.placeId === place.id);
      route([p.x, p.y], p);
      toast("正在步行前往" + place.name + "，可用摇杆或方向键改变路线。");
    } else toast("正在查看" + place.name + "；可点定位我找回自己。");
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
      actions.push([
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
        box = open("小镇信箱", "私聊与好友 · 和原社区同步");
      controls(box, [
        ["消息", () => mail("messages")],
        ["好友与申请", () => mail("friends")],
        ["拜访留言", () => { location.href = "community.html?notice=visits#messages"; }],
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
        ["我的娃娃角色", avatarStyles],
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
        ["friends", "仅好友"],
        ["public", "所有登录玩家"],
        ["private", "仅自己"],
      ]);
      const palettes = [
        ["rose", "莓果粉"],
        ["sage", "鼠尾草绿"],
        ["sky", "晴空蓝"],
        ["honey", "蜂蜜棕"],
      ];
      select("屋顶与家具", "palette", h.palette, palettes);
      select("人物服装", "outfit", h.outfit, palettes);
      select("发色", "hair", h.hair, [
        ["brown", "栗棕"],
        ["black", "墨黑"],
        ["cream", "奶金"],
      ]);
      select("肤色", "skin", h.skin, [
        ["peach", "暖桃"],
        ["tan", "麦棕"],
        ["cocoa", "可可"],
      ]);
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
      const tabs = node("div", undefined, "settings-tabs");
      const homeTab = button("账户与家门", () => showPage(false)),
        styleTab = button("人物与配色", () => showPage(true));
      function showPage(style) {
        homePage.hidden = style;
        grid.hidden = !style;
        homeTab.setAttribute("aria-pressed", String(!style));
        styleTab.setAttribute("aria-pressed", String(style));
      }
      tabs.append(homeTab, styleTab);
      tabs.setAttribute("role", "group");
      tabs.setAttribute("aria-label", "小家设置内容");
      form.replaceChildren(tabs, homePage, grid, save);
      showPage(false);
      form.addEventListener(
        "invalid",
        (event) => showPage(!homePage.contains(event.target)),
        true,
      );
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
        "手机按住左下摇杆拖动，轻推慢走、推远正常走，松手后不再继续迈步。点空地可自动绕开建筑和家具；点击门牌会走到门前。电脑方向键、WASD 或屏幕方向键走动，E 打开附近物品，Esc 停止行走。",
      ],
      [
        "视角与总览",
        "进入小镇先定位自己，之后走路时画面保持不动。电脑滚轮以鼠标位置缩放，拖动地图浏览；手机单指拖动、双指缩放。轻点才会行走或互动；总览恢复完整场景，定位我只把视角对准人物一次。装修时拖家具可摆放，拖空地可移动画面，电脑也可按住 Shift 拖动画面。",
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
        "切换" + (night ? "白天" : "夜景"),
        () => {
          night = !night;
          toast("已切换小镇光线。");
        },
      ],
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
    $("#intro").hidden = true;
    active = true;
    stick.hidden = false;
    camera.locate(state);
    cameraLabel();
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
        ["我的娃娃角色", avatarStyles],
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
    });
  $("#my-wardrobe").onclick = () => run($("#my-wardrobe"), () => tools());
  $("#dock-mail").onclick = () => run($("#dock-mail"), mail);
  $("#settings").onclick = () => run($("#settings"), settings);
  $("#storage-dismiss").onclick = () => {
    storageAcknowledged.add(account.user?.id);
    $("#storage-warning").hidden = true;
  };
  $("#neighbors").onclick = () => run($("#neighbors"), neighbors);
  $("#open-mail").onclick = () => run($("#open-mail"), mail);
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
    if (extras?.editing() || !geometry) return;
    const [x, y] = geometry.at(px, py),
      hit = geometry.hit?.(px, py);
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
    route(point ? [point.x, point.y] : state.room === "city" ? map.closestStreet(x,y) : [x, y], point);
    canvas.focus({ preventScroll: true });
  }
  function cameraSize() {
    const r = canvas.getBoundingClientRect();
    return [r.width, r.height];
  }
  function cameraLabel() {
    $("#camera-zoom").textContent =
      Math.round(camera.get(state).zoom * 100) + "%";
  }
  function cancelCameraGesture() {
    pointers.clear();
    cameraGesture.cancel();
    furniturePointer = null;
    extras?.endPointer();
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
    if (
      pointers.size === 1 &&
      active &&
      geometry &&
      e.button !== 1 &&
      !e.shiftKey &&
      extras?.editing()
    ) {
      const hit = geometry.hit?.(p.x, p.y);
      if (hit?.itemId && extras.pointer(e, hit, geometry.at(p.x, p.y))) {
        furniturePointer = e.pointerId;
        return;
      }
    }
    extras?.endPointer();
    furniturePointer = null;
    cameraGesture.start(state, [...pointers.values()]);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId)) return;
    const p = pointerPosition(e);
    pointers.set(e.pointerId, p);
    if (furniturePointer === e.pointerId && pointers.size === 1) {
      extras?.movePointer(e);
      return;
    }
    if (cameraGesture.move(state, ...cameraSize(), [...pointers.values()])) {
      canvas.classList.add("panning");
      cameraLabel();
    }
  });
  canvas.addEventListener("pointerup", (e) => {
    if (!pointers.has(e.pointerId)) return;
    const p = pointerPosition(e);
    if (furniturePointer === e.pointerId) {
      extras?.endPointer();
      furniturePointer = null;
      pointers.delete(e.pointerId);
      cameraGesture.cancel();
      return;
    }
    pointers.set(e.pointerId, p);
    cameraGesture.move(state, ...cameraSize(), [...pointers.values()]);
    pointers.delete(e.pointerId);
    const tap = cameraGesture.end([...pointers.values()]);
    if (!pointers.size) canvas.classList.remove("panning");
    cameraLabel();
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
      extras?.endPointer();
      furniturePointer = null;
      cameraLabel();
    },
    { passive: false },
  );
  $("#camera-in").onclick = () => {
    camera.zoomAt(state, ...cameraSize(), 1.25);
    cameraLabel();
  };
  $("#camera-out").onclick = () => {
    camera.zoomAt(state, ...cameraSize(), 0.8);
    cameraLabel();
  };
  $("#camera-reset").onclick = () => {
    cancelCameraGesture();
    camera.reset(state);
    cameraLabel();
  };
  $("#camera-locate").onclick = () => {
    cancelCameraGesture();
    camera.locate(state);
    cameraLabel();
  };
  $("#camera-my-home").onclick = () => run(null, async () => {
    const home = state.home;
    if (!home) throw Error("请先进入小镇。");
    if (state.room !== "city") await enter("city");
    if (state.neighborhood !== home.neighborhood) await enter("city",home.neighborhood);
    const [x,y] = map.lots[home.lot];
    camera.frame(state,canvas.clientWidth,canvas.clientHeight,[x-7,y-7,20,18]);
    cameraLabel();
  });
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
    if (transitioning) return;
    pendingPoint = null;
    destination = null;
    motion.press(direction, Date.now());
    advanceLocal(Date.now());
  }
  window.addEventListener("keydown", (e) => {
    if (
      !active ||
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
    motion.steer(value.vx, value.vy, value.strength, Date.now());
    advanceLocal(Date.now());
  }
  stick.addEventListener("pointerdown", (e) => {
    if (
      stickPointer !== null ||
      !active ||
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
        players = state.players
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
      geometry = map.draw(ctx, { ...state, players }, r.width, r.height, {
        camera: camera.get(state),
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
        night,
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
      const next = await worldCall("sync", {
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
      if (!next.motion_corrected) motion.ack(packet);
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
    if (account.user && /^[a-f0-9]{32}$/.test(owner || "")) {
      await join();
      if (state.room !== "home:" + owner) await enter("home:" + owner);
      if (query.get("edit") === "1" && owner === myId()) await extras.decorate();
    }
  })().catch((e) => connection(e.message + " 示意地图仍可游览。"));
})();
