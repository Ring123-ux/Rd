const R = require("./world-room"),
  map = require("./world-map");

// The web renderer still uses its WebP URLs as keys. Decode JPEG/PNG copies
// from the WeChat code package on both iOS and Android.
const packagedArtwork = {
  "/assets/town-illustration/street.webp": "/assets/town-illustration/street.jpg",
  "/assets/town-illustration/room-original.webp": "/assets/town-illustration/room-original.jpg",
  "/assets/town-illustration/room-clean.webp": "/assets/town-illustration/room-clean.jpg",
  "/assets/town-illustration/furnishings.webp": "/assets/town-illustration/furnishings.png",
  "/assets/town-illustration/accessories.webp": "/assets/town-illustration/accessories.png",
  "/assets/town-illustration/backs.webp": "/assets/town-illustration/backs.png",
  "/assets/town-felt/actors.webp": "/assets/town-felt/actors.png",
};

module.exports = {
  openFurniture() {
    this.setData({
      sheet: "furniture",
      furnitureCategory: "all",
      furniturePage: 0,
    });
    this.refreshFurniture();
  },
  furnitureCategory(e) {
    this.setData({
      furnitureCategory: e.currentTarget.dataset.category,
      furniturePage: 0,
    });
    this.refreshFurniture();
  },
  furniturePage(e) {
    this.setData({
      furniturePage:
        this.data.furniturePage + Number(e.currentTarget.dataset.step),
    });
    this.refreshFurniture();
  },
  refreshFurniture() {
    const category = this.data.furnitureCategory || "all",
      items = Object.entries(R.catalog).filter(
        ([, s]) => category === "all" || s.category === category,
      ),
      page = this.data.furniturePage || 0;
    this.setData({
      furnitureCategories: [
        ["all", "全部"],
        ["living", "起居"],
        ["bedroom", "卧室"],
        ["study", "书房"],
        ["green", "绿意"],
        ["objects", "小物"],
        ["kitchen", "厨卫"],
      ].map(([key, label]) => ({ key, label })),
      furniturePages: Math.max(1, Math.ceil(items.length / 6)),
      furnitureCards: items.slice(page * 6, page * 6 + 6).map(([type, s]) => {
        const t = require("./world-art").thumbnail(type);
        if (t) this.loadArtwork(t.src);
        return {
          type,
          name: s.name,
          note:
            s.mount === "wall"
              ? "靠墙摆放"
              : s.small
                ? "可放在桌柜上"
                : s.height === 0
                  ? "铺在家具下"
                  : "自由摆放",
          ...(t
            ? {
                thumbSrc: this.artPaths.get(t.src) || "",
                thumbStyle:
                  "width:" +
                  t.width +
                  "px;height:" +
                  t.height +
                  "px;left:" +
                  t.left +
                  "px;top:" +
                  t.top +
                  "px;",
              }
            : {}),
        };
      }),
    });
  },
  chooseFurniture(e) {
    this.addFurniture(e);
    this.setData({ sheet: "" });
  },
  loadArtwork(url) {
    if (!this.canvas || this.artImages.has(url) || this.artPending.has(url) || this.artFailed.has(url))
      return;
    this.artPending.add(url);
    let completed=false;
    const finish = (image, path) => {
      if (completed) return;
      completed=true;
      this.artPending.delete(url);
      clearTimeout(timeout);
      if (image) {
        this.artImages.set(url,image);
        this.artPaths.set(url,path);
        if (this.data.sheet === "furniture") this.refreshFurniture();
      } else this.artFailed.add(url);
    };
    const fail = () => finish(null);
    const timeout = setTimeout(fail,8000);
    const decode = (path, onError = fail) => {
      if (completed) return;
      const image = this.canvas.createImage();
      image.onload = () => finish(image,path);
      image.onerror = onError;
      image.src = path;
    };
    const path = packagedArtwork[url];
    if (path) {
      decode(path,()=>wx.getImageInfo({src:path,
        success: result=>result.path && result.path !== path ? decode(result.path) : fail(),
        fail,
      }));
      return;
    }
    this.api.artwork(url).then(path=>decode(path)).catch(fail);
  },
  retryArtwork() {
    this.artFailed.clear();
    this.setData({artError:false});
  },
  nicknameInput(e) {
    this.setData({ nickname: e.detail.value });
  },
  oldLogin() {
    this.pendingJoin = true;
    wx.navigateTo({ url: "/pages/profiles/index" });
  },
  loadSprite(url) {
    if (
      !this.canvas ||
      this.spriteImages.has(url) ||
      this.spritePending.has(url)
    )
      return;
    this.spritePending.add(url);
    const identity = this.account?.user?.id;
    this.api
      .photo(url)
      .then((path) => {
        const im = this.canvas.createImage();
        im.onload = () => {
          if (identity === this.account?.user?.id)
            this.spriteImages.set(url, im);
        };
        im.src = path;
      })
      .catch(() => {});
  },
  async decorate() {
    if (!this.live) return this.join();
    if (this.netOffline) return this.fail(Error("保存家具需要联网。"));
    try {
      if (this.scene.room !== "home:" + this.account.user.id) {
        await this.enter("home:" + this.account.user.id);
        if (this.scene.room !== "home:" + this.account.user.id) return;
      }
      if(this.data.carrying) return wx.showToast({title:"请先放下手里的家具",icon:"none"});
      this.motion.pause();
      await this.tick(true);
      this.draft = JSON.parse(
        JSON.stringify(this.scene.visiting?.room_layout || R.initial()),
      );
      this.layoutRevision = this.scene.visiting?.layout_revision || 0;
      this.setData({
        sheet: "",
        editing: true,
        selected: this.furnitureState().item?.id || "",
        catalog: Object.entries(R.catalog).map(([type, s]) => ({
          type,
          name: s.name,
        })),
        wallLabels: ["奶油", "鼠尾草", "莓果", "晴空"],
        floorLabels: [
          "浅橡木",
          "胡桃木",
          "象牙白",
          "蜂蜜木",
          "薄荷砖",
          "陶土砖",
        ],
        wall: R.walls.indexOf(this.draft.wall),
        floor: R.floors.indexOf(this.draft.floor),
      }, () => { if (this.visible) this.resizeCanvas(); });
    } catch (e) {
      this.fail(e);
    }
  },
  cancelDecor() {
    this.draft = null;
    this.drag = null;
    this.setData({ editing: false, selected: "" }, () => { if (this.visible) this.resizeCanvas(); });
    map.configure(
      this.scene.room,
      this.scene.visiting?.room_layout || this.scene.home?.room_layout,
    );
  },
  addFurniture(e) {
    if (this.draft.items.length >= 40)
      return this.fail(Error("房间最多40件家具。"));
    const type = e.currentTarget.dataset.type,
      p = R.landing(
        {...this.scene,visiting:{room_layout:this.draft}},
        {
          id: "item-" + Date.now().toString(36),
          type,
          rotation: 0,
          tone: "cream",
        },
        map.occupied(this.scene.players),
      );
    if (!p) return this.fail(Error("请走到空地附近再添置家具。"));
    this.draft.items.push(p);
    this.setData({ selected: p.id });
    map.configure(this.scene.room, this.draft);
  },
  editFurniture(e) {
    const i = this.draft.items.find((i) => i.id === this.data.selected);
    if (!i) return this.fail(Error("走近家具后再打开布置。"));
    const action = e.currentTarget.dataset.action;
    if (action === "store") {
      this.draft.items = this.draft.items.filter((n) => n.id !== i.id);
      this.setData({ selected: "" });
      return;
    }
    const next = { ...i };
    if (action === "rotate") next.rotation = (next.rotation + 1) % 4;
    if (action === "tone")
      next.tone = R.tones[(R.tones.indexOf(next.tone) + 1) % R.tones.length];
    if (
      !R.fits(
        this.draft,
        next,
        map.occupied(this.scene.players),
      )
    )
      return this.fail(Error("这里放不下，请留出通道。"));
    Object.assign(i, next);
  },
  roomOption(e) {
    const field = e.currentTarget.dataset.field,
      n = Number(e.detail.value);
    this.draft[field] = (field === "wall" ? R.walls : R.floors)[n];
    this.setData({ [field]: n });
  },
  async saveDecor() {
    if (this.data.busy) return;
    this.setData({ busy: true });
    try {
      await this.world("room-save", {
        layout: this.draft,
        revision: this.layoutRevision,
      });
      this.cancelDecor();
      this.apply(await this.world("heartbeat"), true);
      wx.showToast({ title: "小家布置已保存" });
    } catch (e) {
      this.fail(e);
    } finally {
      this.setData({ busy: false });
    }
  },
};
