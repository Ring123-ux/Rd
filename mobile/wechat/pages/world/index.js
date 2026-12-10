const map = require("../../services/world-map");
const Motion = require("../../services/world-motion");
const Camera = require("../../services/world-camera");
const Joystick = require("../../services/world-joystick");
const Pets = require("../../services/world-pets");
const social = require("../../services/social");
const cozy = require("../../services/world-features");
const cottage = require("../../services/world-cottage");
const active = require("../../services/active-doll");
const vectors = { up: [0, -1], left: [-1, 0], down: [0, 1], right: [1, 0] };
const colors = ["rose", "sage", "sky", "honey"];
function preview() {
  const user = { id: "preview", display_name: "旅行者" },
    home = {
      owner: user,
      mine: true,
      title: "示意小家",
      can_visit: true,
      access: "private",
      show_wardrobe: false,
      palette: "rose",
      outfit: "rose",
      hair: "brown",
      skin: "peach",
      welcome: "",
      lot: 5,
      neighborhood: 0,
    };
  const [x,y] = map.town.spawn;
  return {
    room: "city",
    x,
    y,
    players: [
      { user, x, y, outfit: "rose", hair: "brown", skin: "peach", pet:{enabled:true,follow:true,coat:"honey",name:"奶糖"} },
    ],
    houses: [home],
    home,
    neighborhood: 0,
    neighborhoods: 1,
  };
}
Page({
  ...cozy,
  ...cottage,
  data: {
    live: false,
    ready: false,
    busy: false,
    intro: true,
    error: "",
    artError: false,
    scene: "欢迎来到小衣镇",
    presence: "示意游览 · 未联网",
    near: "",
    inHome: false,
    canLeaveNote: false,
    note: "",
    sheet: "",
    houses: [],
    page: 1,
    pages: 1,
    ownerName: "",
    settings: {},
    decorTab: false,
    accessLabels: ["仅好友", "所有登录玩家", "仅自己"],
    colorLabels: ["莓果粉", "鼠尾草绿", "晴空蓝", "蜂蜜棕"],
    hairLabels: ["栗棕", "墨黑", "奶金"],
    skinLabels: ["暖桃", "麦棕", "可可"],
    access: 0,
    palette: 0,
    outfit: 0,
    hair: 0,
    skin: 0,
    posts: [],
    more: null,
    ephemeral: false,
    nickname: "",
    testEntry: true,
    signed: false,
    editing: false,
    cameraZoom: "100%",
    stickX: 0,
    stickY: 0,
    stickActive: false,
  },
  onLoad() {
    this.local = social.isDevtools() && wx.getStorageSync("dollfit-town-local") === true;
    this.api = social.forMode(this.local);
    this.setData({ devtools: social.isDevtools(), local: this.local });
    this.scene = preview();
    this.motion = Motion.create(this.scene);
    this.companions = Pets.create();
    this.camera = Camera.create();
    this.cameraGesture = Camera.gesture(this.camera);
    this.joystickTouchId = null;
    this.joystickEpoch = 0;
    this.stickBounds = null;
    this.motionSequence = 0;
    this.netOffline = false;
    this.retryAt = 0;
    this.retryDelay = 3000;
    this.lastSent = "";
    this.path = [];
    this.visuals = new Map();
    this.spriteImages = new Map();
    this.artImages = new Map();
    this.artPending = new Set();
    this.artFailed = new Set();
    this.artPaths = new Map();
    this.spritePending = new Set();
    this.epoch = 0;
    this.command = Promise.resolve();
  },
  onReady() {
    this.pageReady = true;
    this.resizeCanvas();
  },
  onResize() {
    this.stopJoystick();
    this.stickBounds = null;
    this.cancelTouch();
    this.resizeCanvas();
  },
  resizeCanvas(attempt = 0) {
    if (!this.visible) return;
    clearTimeout(this.canvasRetry);
    const epoch = this.epoch;
    const query = this.createSelectorQuery ? this.createSelectorQuery() : wx.createSelectorQuery();
    query
      .select("#town")
      .fields({ node: true, size: true })
      .exec((rows) => {
        if (!this.visible || epoch !== this.epoch) return;
        const r = rows?.[0];
        if (!r?.node || !r.width || !r.height) {
          if (attempt < 3) {
            this.canvasRetry = setTimeout(() => this.resizeCanvas(attempt + 1), 120);
            return;
          }
          this.setData({ error: "当前微信版本不支持像素画布，请更新微信。" });
          return;
        }
        if (this.canvas && this.frame) this.canvas.cancelAnimationFrame(this.frame);
        this.frame = 0;
        this.canvas = r.node;
        this.ctx = r.node.getContext("2d");
        this.width = r.width;
        this.height = r.height;
        const info = wx.getWindowInfo
            ? wx.getWindowInfo()
            : wx.getSystemInfoSync(),
          dpr = Math.min(2, info.pixelRatio || 1);
        this.canvas.width = r.width * dpr;
        this.canvas.height = r.height * dpr;
        this.ctx.scale(dpr, dpr);
        this.paint(0);
        this.setData({ ready: true });
        this.animate();
      });
  },
  onShow() {
    this.visible = true;
    this.setData({ busy: false });
    const epoch = ++this.epoch;
    if (this.returnFromHouse) this.showReturnStreet();
    this.refresh(epoch).then(() => this.openPendingHome());
    if (this.pageReady) this.resizeCanvas();
    clearInterval(this.timer);
    this.timer = setInterval(() => this.tick(), 420);
  },
  async openPendingHome() {
    const link = wx.getStorageSync("dollfit-town-open-home");
    if (link) wx.removeStorageSync("dollfit-town-open-home");
    if (!link || !this.visible || !this.account?.user || !/^[a-f0-9]{32}$/.test(link.owner)) return;
    if (!this.live) await this.join();
    if (!this.live || !this.visible) return;
    await this.enter("home:"+link.owner);
    if (link.edit && this.account.user.id === link.owner && this.scene.room === "home:"+link.owner) await this.decorate();
  },
  toggleTownLocal() {
    if (!social.isDevtools()) return;
    this.local = !this.local;
    wx.setStorageSync("dollfit-town-local",this.local);
    this.api = social.forMode(this.local);
    this.epoch++;
    this.account = null;
    this.live = false;
    this.scene = preview();
    this.motion.reset(this.scene);
    this.camera.clear();
    this.companions.clear();
    this.localPlayer = null;
    this.streetView = null;
    this.presenceTaken = false;
    this.returnFromHouse = false;
    this.setData({local:this.local,live:false,intro:true,error:"",signed:false});
    this.refresh(this.epoch);
  },
  onHide() {
    this.stop();
  },
  onUnload() {
    this.stop();
  },
  stop() {
    this.stopJoystick();
    this.cancelTouch();
    clearTimeout(this.avatarTimer);
    clearTimeout(this.canvasRetry);
    if (this.data.editing) this.cancelDecor();
    this.visible = false;
    this.epoch++;
    this.held = "";
    this.path = [];
    this.motion.pause();
    clearInterval(this.timer);
    if (this.canvas && this.frame) this.canvas.cancelAnimationFrame(this.frame);
    this.frame = 0;
  },
  async refresh(epoch) {
    try {
      const account = await this.api.bootstrap();
      if (!this.visible || epoch !== this.epoch) return;
      if (this.account?.user?.id !== account.user?.id) {
        this.spriteImages.clear();
        this.spritePending.clear();
        this.visuals.clear();
        this.localPlayer = null;
        this.streetView = null;
        this.returnFromHouse = false;
        this.live = false;
      }
      this.account = account;
      this.setData({
        ephemeral: account.ephemeral_storage,
        testEntry: account.test_entry,
        signed: !!account.user,
      });
      if (!account.user) {
        this.live = false;
        this.scene = preview();
        this.motion.reset(this.scene);
        this.netOffline = false;
        this.setData({ live: false, intro: true });
        this.update();
        return;
      }
      if (this.returnFromHouse) {
        await this.returnToStreet(epoch);
      } else if (this.pendingJoin) {
        this.pendingJoin = false;
        await this.join();
      }
    } catch (e) {
      if (this.visible && epoch === this.epoch) {
        if (this.returnFromHouse) this.streetSyncFailed(e);
        else this.fail(e);
      }
    }
  },
  async world(path, body = {}) {
    const token = this.clientId;
    const task = this.command
      .catch(() => {})
      .then(() => this.api.worldWrite(path, { ...body, client_id: token }));
    this.command = task;
    return task;
  },
  async join() {
    if (this.data.busy) return;
    this.setData({ busy: true, error: "" });
    const epoch = this.epoch;
    try {
      if (!this.account?.user) {
        if (this.account?.test_entry) {
          const nickname = this.data.nickname.trim();
          if (!nickname) throw Error("先输入一个喜欢的昵称吧。");
          this.account = await this.api.enterTest(nickname);
          this.setData({ signed: true });
        } else {
          this.pendingJoin = true;
          wx.navigateTo({ url: "/pages/profiles/index" });
          return;
        }
      }
      if (this.account.features?.town_map_version !== map.town.version) {
        this.startPreview();
        this.setData({ error: "新版住宅服务尚未上线，可以先试逛示意小镇。" });
        return;
      }
      this.clientId = Array.from({ length: 32 }, () =>
        Math.floor(Math.random() * 16).toString(16),
      ).join("");
      this.transitioning = true;
      this.motionSequence = 0;
      this.netOffline = false;
      let state = await this.world("join", { room: "city" });
      if (state.room !== "city") state = await this.world("enter", { room: "city", neighborhood: state.neighborhood });
      if (!this.visible || epoch !== this.epoch) return;
      this.live = true;
      this.presenceTaken = false;
      this.apply(state, true);
      this.lastSync = Date.now();
      this.setData({ live: true, intro: false });
    } catch (e) {
      if (this.visible && epoch === this.epoch) this.fail(e);
    } finally {
      this.transitioning = false;
      if (this.visible && epoch === this.epoch) this.setData({ busy: false });
    }
  },
  reconnect() {
    this.retryAt = 0;
    if (this.returnFromHouse) return this.returnToStreet(this.epoch);
    if (this.presenceTaken) {
      this.presenceTaken = false;
      return this.join();
    }
    if (this.live) return this.tick(true);
    return this.join();
  },
  showReturnStreet() {
    const previous = this.streetView || {
      ...preview(),
      neighborhood: this.scene.neighborhood,
      neighborhoods: this.scene.neighborhoods,
      houses: this.scene.houses,
      home: this.scene.home,
    };
    this.setData({ intro: false, sheet: "", error: "" });
    this.apply({ ...previous, players: [] }, true);
    this.setData({ presence: "正在恢复街区连接…" });
  },
  streetSyncFailed(error) {
    if (error.status === 401) {
      this.returnFromHouse = false;
      this.fail(error);
      return;
    }
    this.netOffline = true;
    this.retryAt = Date.now() + this.retryDelay;
    this.retryDelay = Math.min(15000, this.retryDelay * 2);
    this.update();
    this.setData({ error: "街区连接暂时中断，仍可走动。正在重试同步。" });
  },
  async returnToStreet(epoch) {
    if (this.transitioning || !this.visible || !this.account?.user) return;
    this.transitioning = true;
    this.setData({ busy: true, error: "", presence: "正在恢复街区连接…" });
    try {
      const neighborhood = this.streetView?.neighborhood ?? this.scene.neighborhood;
      let state;
      try {
        state = await this.world("enter", { room: "city", neighborhood });
      } catch (error) {
        if (!/其他窗口|重新进入/.test(error.message)) throw error;
        this.clientId = Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
        state = await this.world("join", { room: "city", neighborhood });
      }
      if (!this.visible || epoch !== this.epoch) return;
      if (state.room !== "city") {
        // Existing deployments still put a newly joined client inside its home.
        state = await this.world("enter", { room: "city", neighborhood });
      }
      if (!this.visible || epoch !== this.epoch) return;
      this.live = true;
      this.netOffline = false;
      this.retryAt = 0;
      this.retryDelay = 3000;
      this.returnFromHouse = false;
      this.motionSequence = 0;
      this.lastSync = Date.now();
      this.lastSent = "";
      this.apply(state, true);
      this.setData({ live: true });
    } catch (error) {
      if (this.visible && epoch === this.epoch) this.streetSyncFailed(error);
    } finally {
      this.transitioning = false;
      if (this.visible && epoch === this.epoch) this.setData({ busy: false });
      else if (this.visible && this.returnFromHouse) this.returnToStreet(this.epoch);
    }
  },
  startPreview() {
    this.camera.reset(this.scene);
    this.cameraLabel();
    this.setData({ intro: false, error: "" });
    this.update();
    if (!this.canvas) this.resizeCanvas();
  },
  update() {
    this.cameraLabel();
    const s = this.scene,
      me = this.live ? this.account.user.id : "preview",
      near = map.nearest(s);
    this.setData({
      scene:
        s.room === "city"
          ? "小衣镇 · 第 " + (s.neighborhood + 1) + " 街区"
          : s.visiting?.title || "我的小家",
      weather: Object.values(map.atmosphere()).join("  ·  "),
      presence: this.netOffline
        ? "离线走动 · 未同步"
        : this.live
          ? "附近 " +
            s.players.filter((p) => p.user.id !== me).length +
            " 位娃友"
          : "示意游览 · 未联网",
      near: near?.title || "",
      inHome: s.room !== "city",
      canLeaveNote: this.live && s.room !== "city" && s.visiting?.owner.id !== me && !!s.visiting?.allow_guestbook,
      houses: s.houses.map((h) => ({
        ...h,
        key: h.owner.id,
        accessLabel: {
          public: "开放拜访",
          friends: "好友可进",
          private: "暂不接待",
        }[h.access],
      })),
      page: s.neighborhood + 1,
      pages: s.neighborhoods,
    });
  },
  apply(next, hard = false) {
    const me = this.live ? this.account?.user : { id: "preview", display_name: "旅行者" };
    const self = next.players.find((player) => player.user.id === me?.id);
    if (self) this.localPlayer = self;
    if (me && !self) {
      const saved = this.localPlayer?.user.id === me.id ? this.localPlayer : {};
      next = {
        ...next,
        players: [{ outfit: "rose", hair: "brown", skin: "peach", ...saved, user: me, x: next.x, y: next.y },
          ...next.players.filter((player) => player.user.id !== "preview")],
      };
    }
    next = Motion.snapshot(next);
    if (this.scene.room !== next.room && this.data.editing) this.cancelDecor();
    const revised =
      this.scene.visiting?.layout_revision !== next.visiting?.layout_revision;
    if (!this.data.editing)
      map.configure(
        next.room,
        next.visiting?.room_layout || next.home?.room_layout,
      );
    for (const p of next.players)
      for (const url of Object.values(p.avatar_images || {}))
        this.loadSprite(url);
    if (
      next.room !== this.scene.room ||
      next.neighborhood !== this.scene.neighborhood
    ) {
      this.stopJoystick();
      this.cancelTouch();
      this.path = [];
      this.point = null;
      this.visuals.clear();
    }
    if (
      hard ||
      revised ||
      next.motion_corrected ||
      next.room !== this.scene.room ||
      next.neighborhood !== this.scene.neighborhood
    ) {
      this.motion.reset(next);
      this.point = null;
      this.target = null;
    }
    const now = Date.now();
    for (const p of next.players) {
      this.visuals.set(p.user.id, Motion.peerSample(this.visuals.get(p.user.id), p, now));
    }
    const ids = new Set(next.players.map((p) => p.user.id));
    for (const id of this.visuals.keys())
      if (!ids.has(id)) this.visuals.delete(id);
    this.scene = { ...next };
    if (next.room === "city" && !this.returnFromHouse) this.streetView = this.scene;
    if (next.room !== "city" && this.camera.get(next).zoom === 1) {
      const [width, height] = this.cameraSize();
      if (width > 0 && height > 0) this.camera.zoomAt(next, width, height, 1.10);
    }
    this.applyLocal(Date.now());
    this.update();
    if (next.ejected) {
      this.setData({ sheet: "", posts: [] });
      wx.showToast({ title: "家门权限已调整，已回小镇", icon: "none" });
    }
  },
  applyLocal(now) {
    const p = this.motion.position(now);
    this.scene.x = p.x;
    this.scene.y = p.y;
    const id = this.live ? this.account.user.id : "preview";
    this.scene.players = this.scene.players.map((r) =>
      r.user.id === id ? { ...r, ...p } : r,
    );
  },
  advanceLocal(now) {
    if (
      !this.visible ||
      this.data.intro ||
      this.data.sheet ||
      (this.data.busy && !this.returnFromHouse) ||
      this.data.editing ||
      (this.transitioning && !this.returnFromHouse)
    ) {
      this.stopJoystick();
      this.motion.pause();
      return;
    }
    const oldX = this.scene.x,
      oldY = this.scene.y;
    this.motion.advance(now);
    this.applyLocal(now);
    if (
      (oldX !== this.scene.x || oldY !== this.scene.y) &&
      now - (this.motionUiAt || 0) >= 150
    ) {
      this.motionUiAt = now;
      this.update();
    }
    if (
      this.point &&
      this.motion.idle() &&
      this.scene.x === this.point.x &&
      this.scene.y === this.point.y
    ) {
      const p = this.point;
      this.point = null;
      this.target = null;
      this.interact(p);
    }
  },
  paint(time) {
    this.advanceLocal(Date.now());
    if (!this.ctx) return;
    const now = Date.now(),
      players = this.scene.players
        .filter(
          (p) =>
            !this.netOffline ||
            p.user.id === (this.live ? this.account.user.id : "preview"),
        )
        .map((p) => {
          if (p.user.id === (this.live ? this.account.user.id : "preview"))
            return { ...p, ...this.motion.position(now) };
          const v = this.visuals.get(p.user.id);
          if (!v) return p;
          const at = Motion.peerPosition(v,now);
          return {
            ...p,
            drawX: at.x, drawY: at.y, moving: at.moving,
          };
        });
    this.geometry = map.draw(
      this.ctx,
      { ...this.scene, players },
      this.width,
      this.height,
      {
        camera: this.camera.get(this.scene),
        myId: this.live ? this.account.user.id : "preview",
        tile: 29,
        time,
        target: this.target,
        images: this.spriteImages,
        pets:
          this.data.sheet || this.data.editing
            ? []
            : this.companions.update(
                { ...this.scene, players },
                this.live ? this.account.user.id : "preview",
                now,
              ),
        artImages: this.artImages,
        layout: this.draft,
        selected: this.data.selected,
      },
    );
    const artwork = map.requiredAssets(this.scene,this.draft);
    for (const url of artwork) this.loadArtwork(url);
    const artError = artwork.some(url=>this.artFailed.has(url));
    if (artError !== this.data.artError) this.setData({artError});
  },
  animate() {
    if (!this.visible || !this.canvas || this.frame) return;
    const loop = (time) => {
      this.frame = 0;
      if (!this.visible) return;
      const limit = this.renderCost > 14 ? 30 : 15;
      if (!this.lastPaint || time - this.lastPaint >= limit) {
        this.lastPaint = time;
        const start = Date.now();
        this.paint(time);
        this.renderCost = (this.renderCost || 0)*0.8+(Date.now()-start)*0.2;
      }
      this.frame = this.canvas.requestAnimationFrame(loop);
    };
    this.frame = this.canvas.requestAnimationFrame(loop);
  },
  touchStart(e) {
    e = this.mapTouches(e);
    if (!e.touches.length) return;
    if (this.data.intro || this.data.sheet || !this.geometry) return;
    if (e.touches.length > 1) {
      this.stopJoystick();
      this.motion.pause();
      this.point = null;
    }
    if (this.data.editing && this.geometry && e.touches.length === 1) {
      const t = e.touches[0],
        hit = this.geometry.hit(t.x, t.y),
        at = this.geometry.at(t.x, t.y);
      if (hit?.itemId) {
        this.setData({ selected: hit.itemId });
        const i = this.draft.items.find((i) => i.id === hit.itemId);
        this.drag = { dx: at[0] - i.x, dy: at[1] - i.y };
        this.cameraGesture.cancel();
        return;
      }
    }
    this.drag = null;
    this.cameraGesture.start(this.scene, e.touches);
  },
  cameraSize() {
    return [this.width, this.height - (this.data.editing ? 190 : 0)];
  },
  cameraLabel() {
    const cameraZoom = Math.round(this.camera.get(this.scene).zoom * 100) + "%";
    if (cameraZoom !== this.data.cameraZoom) this.setData({ cameraZoom });
  },
  zoomCamera(e) {
    this.camera.zoomAt(
      this.scene,
      ...this.cameraSize(),
      Number(e.currentTarget.dataset.factor),
    );
    this.cameraLabel();
  },
  resetCamera() {
    this.cancelTouch();
    this.camera.reset(this.scene);
    this.cameraLabel();
  },
  locateCamera() {
    this.cancelTouch();
    this.camera.locate(this.scene);
    this.cameraLabel();
  },
  async locateHome() {
    const home = this.scene.home;
    if (!home) return;
    if (this.scene.room !== "city") await this.goCity();
    if (this.scene.room !== "city") return;
    if (this.scene.neighborhood !== home.neighborhood)
      await this.enter("city",home.neighborhood);
    const lot = map.lots[home.lot];
    if (!lot || this.scene.neighborhood !== home.neighborhood) return;
    const [x,y] = lot;
    this.camera.frame(this.scene,...this.cameraSize(),[x-7,y-7,20,18]);
    this.cameraLabel();
  },
  touchMove(e) {
    e = this.mapTouches(e);
    if (this.data.intro || this.data.sheet || !this.geometry) return;
    if (this.data.editing && this.drag && e.touches.length === 1)
      return this.touchDecor(e);
    if (e.touches.length > 1) this.drag = null;
    this.cameraGesture.move(this.scene, ...this.cameraSize(), e.touches);
    this.cameraLabel();
  },
  touchEnd(e) {
    e = this.mapTouches(e);
    if (this.drag) {
      this.drag = null;
      this.cameraGesture.cancel();
      return;
    }
    const remaining = e.touches || [];
    if (!remaining.length && e.changedTouches?.length === 1)
      this.cameraGesture.move(
        this.scene,
        ...this.cameraSize(),
        e.changedTouches,
      );
    const tap = this.cameraGesture.end(remaining);
    this.cameraLabel();
    if (tap) this.tapMap(e);
  },
  cancelTouch() {
    this.drag = null;
    this.cameraGesture?.cancel();
  },
  tapMap(e) {
    if (this.data.editing) {
      this.drag = null;
      return;
    }
    if (this.data.intro || this.data.sheet || !this.geometry) return;
    const t = e.changedTouches[0];
    const [x, y] = this.geometry.at(t.x, t.y),
      me = this.live ? this.account.user.id : "preview";
    const hit = this.geometry.hit?.(t.x, t.y);
    if (hit?.pet) {
      if (hit.pet.ownerId === me) this.openPet();
      else
        this.player(
          this.scene.players.find((p) => p.user.id === hit.pet.ownerId)?.user,
        );
      return;
    }
    if (hit?.player && hit.player.user.id !== me) {
      this.player(hit.player.user);
      return;
    }
    const peer = this.scene.players.find(
      (p) =>
        p.user.id !== me && Math.abs(p.x - x) < 1 && Math.abs(p.y - y) < 1.5,
    );
    if (peer) {
      this.player(peer.user);
      return;
    }
    const point =
      hit?.point ||
      (hit?.itemId
        ? map.points(this.scene).find((p) => p.itemId === hit.itemId)
        : null) ||
      map
        .points(this.scene)
        .find(
          (p) =>
            x >= p.rect[0] &&
            y >= p.rect[1] &&
            x < p.rect[0] + p.rect[2] &&
            y < p.rect[1] + p.rect[3],
        );
    this.route(point ? [point.x, point.y] : this.scene.room === "city" ? map.closestStreet(x,y) : [x, y], point);
  },
  route(target, point) {
    this.stopJoystick();
    if (this.transitioning || this.data.editing) return;
    if (!this.motion.route(target, Date.now())) {
      wx.showToast({ title: "那里走不过去", icon: "none" });
      return;
    }
    this.target = target;
    this.point = point;
    this.advanceLocal(Date.now());
  },
  startMove(e) {
    this.stopJoystick();
    if (this.transitioning || this.data.editing) return;
    this.point = null;
    this.target = null;
    this.motion.press(e.currentTarget.dataset.direction, Date.now());
    this.advanceLocal(Date.now());
  },
  stopMove() {
    this.motion.release(undefined, Date.now());
  },
  mapTouches(e) {
    if (this.joystickTouchId === null) return e;
    const keep = (t) => (t.identifier ?? 0) !== this.joystickTouchId;
    return {
      ...e,
      touches: (e.touches || []).filter(keep),
      changedTouches: (e.changedTouches || []).filter(keep),
    };
  },
  joystickStart(e) {
    if (
      this.joystickTouchId !== null ||
      !this.visible ||
      this.data.intro ||
      this.data.sheet ||
      this.data.busy ||
      this.data.editing ||
      this.transitioning
    )
      return;
    const t = e.changedTouches?.[0] || e.touches?.[0];
    if (!t) return;
    this.joystickTouchId = t.identifier ?? 0;
    const epoch = ++this.joystickEpoch;
    this.latestStickPoint = t;
    this.point = null;
    this.target = null;
    this.path = [];
    this.motion.stop();
    this.setData({ stickActive: true });
    if (this.stickBounds) return this.steerJoystick(t);
    const query = this.createSelectorQuery ? this.createSelectorQuery() : wx.createSelectorQuery();
    query
      .select("#world-joystick-base")
      .boundingClientRect()
      .exec((rows) => {
        if (epoch !== this.joystickEpoch || this.joystickTouchId === null)
          return;
        const r = rows?.[0];
        if (!r?.width) return this.stopJoystick();
        this.stickBounds = r;
        this.steerJoystick(this.latestStickPoint);
      });
  },
  steerJoystick(t) {
    if (!this.stickBounds || this.joystickTouchId === null) return;
    if (
      this.data.intro ||
      this.data.sheet ||
      this.data.busy ||
      this.data.editing ||
      !this.visible ||
      this.transitioning
    )
      return this.stopJoystick();
    const r = this.stickBounds,
      value = Joystick.sample(
        (t.clientX ?? t.x) - r.left - r.width / 2,
        (t.clientY ?? t.y) - r.top - r.height / 2,
        r.width * 0.31,
      );
    const stickX = Math.round(value.x * 10) / 10,
      stickY = Math.round(value.y * 10) / 10;
    if (stickX !== this.data.stickX || stickY !== this.data.stickY)
      this.setData({ stickX, stickY });
    this.motion.steer(value.vx, value.vy, value.strength, Date.now());
    this.advanceLocal(Date.now());
  },
  joystickMove(e) {
    if (this.joystickTouchId === null) return;
    const t = e.touches?.find(
      (t) => (t.identifier ?? 0) === this.joystickTouchId,
    );
    if (!t) return;
    this.latestStickPoint = t;
    this.steerJoystick(t);
  },
  joystickEnd(e) {
    if (
      e?.type !== "touchcancel" &&
      e?.touches?.some((t) => (t.identifier ?? 0) === this.joystickTouchId)
    )
      return;
    this.stopJoystick();
  },
  stopJoystick() {
    if (this.joystickTouchId == null) return;
    this.joystickTouchId = null;
    this.joystickEpoch++;
    this.latestStickPoint = null;
    this.motion.stop();
    this.setData({ stickActive: false, stickX: 0, stickY: 0 });
  },
  async tick(force = false) {
    if (this.visible && this.returnFromHouse && this.netOffline && Date.now() >= this.retryAt) {
      return this.returnToStreet(this.epoch);
    }
    if (
      !this.visible ||
      this.data.intro ||
      this.syncing ||
      this.data.busy ||
      this.transitioning ||
      this.presenceTaken ||
      this.returnFromHouse ||
      !this.live
    )
      return;
    if (!force && Date.now() < this.retryAt) return;
    const p = this.motion.position(Date.now()),
      stamp = [this.scene.room, this.scene.neighborhood, p.x, p.y].join(":");
    if (!force && stamp === this.lastSent && Date.now() - this.lastSync < 2800)
      return;
    if (!force && Date.now() - this.lastSend < 800) return;
    this.syncing = true;
    this.lastSend = Date.now();
    const epoch = this.epoch,
      packet = this.motion.packet();
    try {
      const next = await this.world("sync", {
        motion_mode: "continuous-v1",
        origin: packet.origin,
        trail: packet.trail,
        room: this.scene.room,
        neighborhood: this.scene.neighborhood,
        target: packet.target,
        direction: p.direction,
        sequence: ++this.motionSequence,
      });
      if (!this.visible || epoch !== this.epoch) return;
      if (!next.motion_corrected) this.motion.ack(packet);
      this.netOffline = false;
      this.retryAt = 0;
      this.retryDelay = 3000;
      this.lastSync = Date.now();
      this.lastSent = stamp;
      this.apply(next);
      this.setData({ error: "" });
    } catch (e) {
      if (this.visible && epoch === this.epoch) {
        if (/其他窗口|重新进入/.test(e.message) && e.status !== 401) {
          this.netOffline = true;
          this.presenceTaken = true;
          this.setData({ error: "小镇在另一个窗口打开，当前仍可走动。点击重新连接可切回这里。" });
          this.update();
        } else if (e.status && e.status < 500) {
          this.motion.pause();
          this.fail(e);
          this.live = false;
          this.setData({ live: false, intro: true });
        } else {
          this.netOffline = true;
          this.retryAt = Date.now() + this.retryDelay;
          this.retryDelay = Math.min(15000, this.retryDelay * 2);
          this.setData({ error: "当前离线，本地仍可走动；联网后自动同步。" });
          this.update();
        }
      }
    } finally {
      this.syncing = false;
    }
  },
  fail(error) {
    this.setData({ error: error.message });
    if (error.status === 401) {
      this.live = false;
      this.scene = preview();
      this.motion.reset(this.scene);
      this.setData({ live: false, intro: true, sheet: "", posts: [] });
    }
  },
  async enter(room, neighborhood = this.scene.neighborhood) {
    if (this.returnFromHouse) return this.reconnect();
    if (this.transitioning || (this.scene.room === room && this.scene.neighborhood === neighborhood)) return;
    if (this.scene.room === "city" && room !== "city") this.streetView = { ...this.scene };
    this.stopJoystick();
    this.motion.pause();
    if (this.live && room === "city" && this.scene.room !== "city") {
      this.epoch++;
      this.returnFromHouse = true;
      this.showReturnStreet();
      return this.returnToStreet(this.epoch);
    }
    if (this.live && this.netOffline) {
      wx.showToast({ title: "离线可走动，进出小家需要联网", icon: "none" });
      return;
    }
    this.transitioning = true;
    this.epoch++;
    this.path = [];
    this.point = null;
    this.held = "";
    this.setData({ sheet: "", error: "" });
    const epoch = this.epoch;
    try {
      if (!this.live) {
        const [x,y]=room === "city" ? map.town.spawn : [11,14];
        const next = {
          ...this.scene,
          room,
          neighborhood: 0,
          x,
          y,
          visiting: room === "city" ? null : this.scene.home,
        };
        next.players = [{ ...next.players[0], x: next.x, y: next.y }];
        this.apply(next, true);
        return;
      }
      const next = await this.world("enter", { room, neighborhood });
      if (this.visible && epoch === this.epoch) this.apply(next, true);
    } catch (e) {
      if (this.visible && epoch === this.epoch) this.fail(e);
    } finally {
      this.transitioning = false;
    }
  },
  decorate() {
    return cozy.decorate.call(this);
  },
  goHome() {
    if (!this.live) return this.enter("home:preview");
    return this.enter("home:" + this.account.user.id);
  },
  goCity() {
    this.setData({ intro: false });
    return this.enter("city");
  },
  useNear() {
    return this.interact(map.nearest(this.scene));
  },
  async interact(p) {
    if (!p) return;
    if (p.kind === "place") {
      this.stopJoystick();
      this.motion.pause();
      if (p.placeId === "housing") return this.openHousing();
      wx.showModal({
        title: p.title,
        content: p.description,
        showCancel: ["furniture-shop","photo-studio"].includes(p.placeId),
        confirmText: p.placeId === "furniture-shop" ? "回家布置" : p.placeId === "photo-studio" ? "去社区" : "继续逛逛",
        success: result => {
          if (!result.confirm) return;
          if (p.placeId === "furniture-shop") this.decorate();
          if (p.placeId === "photo-studio") wx.switchTab({url:"/pages/community/index",
            fail:()=>wx.navigateTo({url:"/pages/community/index"})});
        },
      });
      return;
    }
    if (this.live && this.netOffline) {
      wx.showToast({ title: "当前离线，互动需要联网", icon: "none" });
      return;
    }
    try {
      if (p.kind === "house") {
        if (!p.home) {
          if (this.live && p.vacant) return this.openHousing(p.lot);
          wx.showToast({ title: this.live ? "这栋房屋暂不可访问" : "这是一栋示意住宅", icon: "none" });
          return;
        }
        if (!p.home.can_visit) {
          this.player(p.home.owner);
          return;
        }
        return await this.enter("home:" + p.home.owner.id, p.home.neighborhood);
      }
      if (p.kind === "exit") return await this.goCity();
      if (p.kind === "wardrobe") {
        if (
          this.scene.room ===
          "home:" + (this.live ? this.account.user.id : "preview")
        )
          return this.wardrobe();
        return await this.visitWardrobe();
      }
      if (p.kind === "album") return this.profiles();
      if (p.kind === "design") return this.wardrobe();
      if (p.kind === "mail") return this.inbox();
      if (p.kind === "inspiration" || p.kind === "tailor")
        return wx.navigateTo({
          url:
            "/pages/discover/index?section=" +
            (p.kind === "tailor" ? "makers" : "looks"),
        });
      this.help();
    } catch (e) {
      this.fail(e);
    }
  },
  openHousing(event) {
    if (!this.live) {
      wx.showToast({ title:"请先进入联网小镇", icon:"none" });
      return;
    }
    const lot = typeof event === "number" ? event : null;
    this.closeSheet();
    wx.navigateTo({url:"/pages/town-housing/index?district="+this.scene.neighborhood+
      "&local="+Number(this.local)+(lot===null?"":"&lot="+lot)});
  },
  chooseAvatarStyle() {
    if (!this.live) return this.join();
    const styles = ["dress","overalls","custom"];
    wx.showActionSheet({
      itemList:["莓果裙装","苔绿背带裤","使用现有配色"],
      success:async result => {
        try {
          await this.api.worldWrite("avatar-style",{ style:styles[result.tapIndex] });
          this.apply(await this.world("heartbeat"));
          wx.showToast({title:"出场造型已更新",icon:"none"});
        } catch (error) { this.fail(error); }
      },
    });
  },
  profiles() {
    if (this.live && this.netOffline) {
      wx.showToast({ title: "当前离线，档案与衣柜需要联网", icon: "none" });
      return;
    }
    wx.navigateTo({ url: "/pages/profiles/index" });
  },
  wardrobe() {
    if (!this.account?.user) {
      this.pendingJoin = true;
      return this.profiles();
    }
    if (this.live && this.netOffline) return this.profiles();
    const current = active.selectedDoll(this.account);
    if (!current) return this.profiles();
    wx.navigateTo({ url: active.profileRoute("wardrobe", current.id) });
  },
  inbox() {
    if (this.live && this.netOffline) {
      wx.showToast({ title: "当前离线，聊天需要联网", icon: "none" });
      return;
    }
    if (!this.account?.user) return this.profiles();
    wx.navigateTo({ url: "/pages/inbox/index?local=" + Number(this.local) });
  },
  openGuestNote() {
    this.noteAttempt = null;
    this.setData({sheet:"guestbook",note:""});
  },
  typeGuestNote(event) { this.setData({note:event.detail.value}); },
  async sendGuestNote() {
    const text = this.data.note.trim(), owner = this.scene.visiting?.owner.id;
    if (!owner || !text || this.data.busy) return;
    if (this.noteAttempt?.text !== text || this.noteAttempt.owner !== owner)
      this.noteAttempt = {text,owner,key:social.keyFor("visit")};
    this.setData({busy:true});
    try {
      await this.api.worldWrite("guestbook-write",{owner_id:owner,text,client_id:this.clientId},this.noteAttempt.key);
      this.noteAttempt = null;
      this.setData({sheet:"",note:""});
      wx.showToast({title:"留言已送达",icon:"success"});
    } catch(error){ this.fail(error); }
    finally { this.setData({busy:false}); }
  },
  showNeighbors() {
    this.path = [];
    this.setData({ sheet: "neighbors" });
  },
  closeSheet() {
    clearTimeout(this.avatarTimer);
    this.setData({ sheet: "", posts: [] });
  },
  visitHouse(e) {
    const h = this.scene.houses.find(
      (h) => h.owner.id === e.currentTarget.dataset.id,
    );
    if (h?.can_visit) return this.enter("home:" + h.owner.id, h.neighborhood);
    if (h) this.player(h.owner);
  },
  previous() {
    if (this.scene.neighborhood > 0)
      return this.enter("city", this.scene.neighborhood - 1);
  },
  next() {
    if (this.scene.neighborhood + 1 < this.scene.neighborhoods)
      return this.enter("city", this.scene.neighborhood + 1);
  },
  player(user) {
    if (this.live && this.netOffline) {
      wx.showToast({ title: "当前离线，玩家互动需要联网", icon: "none" });
      return;
    }
    if (!this.live) {
      this.join();
      return;
    }
    wx.showActionSheet({
      itemList: ["发消息", "好友 / 头像 / 屏蔽", "拜访小家"],
      success: async (r) => {
        if (r.tapIndex === 0) social.navigate(social.chatUrl(user.id, false));
        if (r.tapIndex === 1) social.navigate(social.memberUrl(user.id, false));
        if (r.tapIndex === 2) await this.enter("home:" + user.id);
      },
    });
  },
  async visitWardrobe(before) {
    if (!this.live) return this.join();
    const owner = this.scene.visiting.owner.id,
      epoch = this.epoch;
    const result = await this.api.worldRead(
      "wardrobe/" + owner + (before ? "?before=" + before : ""),
    );
    const posts = await Promise.all(
      result.posts.map(async (p) => ({
        ...p,
        photoSrc: p.photos[0] ? await this.api.photo(p.photos[0]) : "",
      })),
    );
    if (!this.visible || epoch !== this.epoch) return;
    this.setData({
      sheet: "wardrobe",
      posts,
      more: result.next,
      ownerName: result.title,
    });
  },
  async moreWardrobe() {
    try {
      await this.visitWardrobe(this.data.more);
    } catch (e) {
      this.fail(e);
    }
  },
  openSettings() {
    if (this.live && this.netOffline) {
      wx.showToast({ title: "当前离线，保存装扮需要联网", icon: "none" });
      return;
    }
    if (!this.live) return this.join();
    const h = this.scene.home;
    this.path = [];
    this.setData({
      sheet: "settings",
      decorTab: false,
      settings: h,
      accountNickname: this.account.user.display_name || this.account.user.name,
      access: ["friends", "public", "private"].indexOf(h.access),
      palette: colors.indexOf(h.palette),
      outfit: colors.indexOf(h.outfit),
      hair: ["brown", "black", "cream"].indexOf(h.hair),
      skin: ["peach", "tan", "cocoa"].indexOf(h.skin),
    });
  },
  openPlaces() {
    this.stopJoystick();
    this.motion.pause();
    this.setData({ sheet: "places", placePage: 0 });
    this.updatePlaces();
  },
  updatePlaces() {
    const page = this.data.placePage || 0;
    this.setData({
      townPlaces: map.town.places.slice(page * 4, page * 4 + 4),
      placePages: Math.ceil(map.town.places.length / 4),
    });
  },
  placePage(e) {
    this.setData({
      placePage: this.data.placePage + Number(e.currentTarget.dataset.step),
    });
    this.updatePlaces();
  },
  async visitPlace(e) {
    const place = map.town.places.find(
      (p) => p.id === e.currentTarget.dataset.id,
    );
    if (!place) return;
    try {
      if (this.scene.room !== "city") {
        await this.enter("city");
        if (this.scene.room !== "city") return;
      }
      this.closeSheet();
      this.setData({ intro: false });
      if (place.view)
        this.camera.frame(this.scene, ...this.cameraSize(), place.view);
      else
        this.camera.locate({
          ...this.scene,
          x: place.target[0],
          y: place.target[1],
        });
      this.cameraLabel();
      if (e.currentTarget.dataset.walk) {
        const p = map.points(this.scene).find((p) => p.placeId === place.id);
        this.route([p.x, p.y], p);
      }
    } catch (e) {
      this.fail(e);
    }
  },
  changeSettingTab(e) {
    this.setData({ decorTab: e.currentTarget.dataset.tab === "style" });
  },
  changeOption(e) {
    this.setData({ [e.currentTarget.dataset.field]: Number(e.detail.value) });
  },
  async saveSettings(e) {
    if (this.data.busy) return;
    this.setData({ busy: true, error: "" });
    const epoch = this.epoch;
    try {
      const d = this.data,
        v = e.detail.value;
      const nickname = (v.nickname || "").trim();
      if (!nickname) throw Error("请填写账户昵称。");
      await this.api.saveMember({ nickname });
      this.account.user.display_name = nickname;
      await this.api.worldWrite("settings", {
        title: this.scene.home.title,
        welcome: v.welcome,
        access: ["friends", "public", "private"][d.access],
        show_wardrobe: (v.wardrobe || []).includes("open"),
        allow_guestbook: (v.guestbook || []).includes("open"),
        palette: colors[d.palette],
        outfit: colors[d.outfit],
        hair: ["brown", "black", "cream"][d.hair],
        skin: ["peach", "tan", "cocoa"][d.skin],
      });
      const next = await this.world("heartbeat");
      if (this.visible && epoch === this.epoch) {
        this.apply(next);
        this.closeSheet();
        wx.showToast({ title: "昵称与小家设置已保存", icon: "none" });
      }
    } catch (e) {
      if (this.visible && epoch === this.epoch) this.fail(e);
    } finally {
      if (this.visible && epoch === this.epoch) this.setData({ busy: false });
    }
  },
  help() {
    wx.showModal({
      title: "小镇生活指南",
      content:
        "按住左下摇杆行走，轻推慢走、推远正常走，松手后不再继续迈步。地图单指拖动浏览、双指缩放、轻点行走；总览恢复完整场景，进小镇先定位自己，之后定位我只对准一次，走路不带动画面。装修时拖家具摆放。走路与视角在本地计算，当前场景断网可用；进门、聊天、保存和生成需要联网。",
      showCancel: false,
    });
  },
});
