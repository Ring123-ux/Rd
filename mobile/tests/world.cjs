const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const map = require("../wechat/services/world-map");
const Motion = require("../wechat/services/world-motion");
const owner = "a".repeat(32);
function state() {
  const user = { id: owner, display_name: "本机测试" },
    home = {
      owner: user,
      title: "测试小家",
      palette: "rose",
      outfit: "rose",
      hair: "brown",
      skin: "peach",
      access: "friends",
      show_wardrobe: false,
      mine: true,
      lot: 0,
      neighborhood: 0,
    };
  return {
    home,
    visiting: home,
    room: "home:" + owner,
    x: 11,
    y: 14,
    neighborhood: 0,
    neighborhoods: 1,
    houses: [home],
    players: [{ user, x: 11, y: 14 }],
  };
}
function load(api = {}, wxOverrides = {}) {
  let definition;
  let clock = 10000;
  class ClockDate extends Date {
    static now() {
      return clock;
    }
  }
  const wx = {
    showToast() {},
    navigateTo() {},
    showModal() {},
    ...wxOverrides,
  };
  vm.runInNewContext(
    fs.readFileSync(
      path.join(__dirname, "../wechat/pages/world/index.js"),
      "utf8",
    ),
    {
      Page: (p) => (definition = p),
      wx,
      console,
      Date: ClockDate,
      setInterval: () => 0,
      clearInterval() {},
      clearTimeout() {},
      setTimeout,
      require: (name) =>
        name.endsWith("/world-cottage") ? require("../wechat/services/world-cottage") : name.endsWith("/world-pets") ? require("../wechat/services/world-pets") : name.endsWith("/world-joystick")
          ? require("../wechat/services/world-joystick")
          : name.endsWith("/world-camera")
            ? require("../wechat/services/world-camera")
            : name.endsWith("/world-features")
              ? require("../wechat/services/world-features")
              : name.endsWith("/world-map")
                ? map
                : name.endsWith("/world-motion")
                  ? Motion
                  : { isDevtools: () => false, forMode: () => api },
    },
  );
  const p = {
    ...definition,
    data: JSON.parse(JSON.stringify(definition.data)),
  };
  p.setData = (v) => Object.assign(p.data, v);
  p.onLoad();
  p.width = 390;
  p.height = 650;
  p.visible = true;
  p.account = { user: { id: owner } };
  p.live = true;
  p.scene = state();
  p.motion.reset(p.scene);
  p.advance = (ms) => {
    for (let t = 0; t < ms; t += 16) {
      clock += Math.min(16, ms - t);
      p.advanceLocal(clock);
    }
  };
  p.setData({ live: true, intro: false });
  return p;
}
const settle = async () => {
  for (let i = 0; i < 20; i++) await new Promise((r) => setImmediate(r));
};

test("native held direction walks before publishing its precise position", async () => {
  let target;
  const p = load({
    worldWrite: async (action, body) => {
      assert.equal(action, "sync");
      target = body.target;
      const s = state();
      [s.x, s.y] = body.target;
      s.players[0].x = s.x;
      s.players[0].y = s.y;
      return s;
    },
  });
  p.clientId = "b".repeat(32);
  p.startMove({ currentTarget: { dataset: { direction: "up" } } });
  p.advance(160);
  p.stopMove();
  assert.ok(Math.abs(p.scene.y - 13) < 1e-8);
  assert.equal(target, undefined);
  await p.tick(true);
  assert.ok(Math.abs(target[1] - 13) < 1e-8);
  assert.ok(Math.abs(p.scene.y - 13) < 1e-8);
});

test("native background transition ignores a late movement response", async () => {
  let finish;
  const p = load({ worldWrite: () => new Promise((r) => (finish = r)) });
  p.clientId = "b".repeat(32);
  p.startMove({ currentTarget: { dataset: { direction: "up" } } });
  p.advance(160);
  p.stopMove();
  const pending = p.tick(true);
  await settle();
  p.onHide();
  const s = state();
  s.y = 13;
  finish(s);
  await pending;
  await settle();
  assert.ok(Math.abs(p.scene.y - 13) < 1e-8);
  assert.equal(p.visible, false);
});

test("native house settings save real ACLs without exposing private profile fields", async () => {
  const calls = [];
  const p = load({
    saveMember: async (body) => calls.push({ action: "member-settings", body }),
    worldWrite: async (action, body) => {
      calls.push({ action, body });
      return state();
    },
  });
  p.clientId = "b".repeat(32);
  p.setData({ access: 2, palette: 1, outfit: 2, hair: 1, skin: 2 });
  await p.saveSettings({
    detail: {
      value: { nickname: "我的账户", welcome: "欢迎来玩", wardrobe: [] },
    },
  });
  const request = calls.find((c) => c.action === "settings");
  assert.equal(request.body.title, "测试小家");
  assert.equal(
    calls.find((c) => c.action === "member-settings").body.nickname,
    "我的账户",
  );
  assert.equal(request.body.access, "private");
  assert.equal(request.body.show_wardrobe, false);
  assert.equal(request.body.palette, "sage");
  assert.ok(!Object.hasOwn(request.body, "profile_id"));
  assert.ok(!Object.hasOwn(request.body, "measurements_cm"));
});

test("native WXML conditions are bound expressions, so hidden sheets cannot cover the canvas", () => {
  const source = fs.readFileSync(
    path.join(__dirname, "../wechat/pages/world/index.wxml"),
    "utf8",
  );
  const matches = [...source.matchAll(/wx:if="([^"]*)"/g)];
  assert.ok(matches.length >= 10);
  assert.ok(matches.every((m) => m[1].startsWith("{{") && m[1].endsWith("}}")));
});

test("native town rebinds the visible canvas after switching tabs", async () => {
  const p = load({ bootstrap: async () => ({ user: { id: owner } }) }, {
    getWindowInfo: () => ({ pixelRatio: 2 }),
    getStorageSync: () => null,
  });
  const pending = [];
  p.createSelectorQuery = () => ({
    select() { return this; },
    fields() { return this; },
    exec(done) { pending.push(done); },
  });
  p.paint = () => {};
  p.animate = () => {};
  p.onReady();
  p.onHide();
  const row = { width: 390, height: 510, node: { getContext: () => ({ scale() {} }) } };
  pending.shift()([row]);
  assert.equal(p.canvas, undefined);
  p.onShow();
  pending.shift()([row]);
  assert.equal(p.canvas, row.node);
  assert.equal(p.data.ready, true);
  assert.equal(row.node.width, 780);
  assert.equal(p.scene.room, "home:" + owner);
  await settle();
});

test("native offline walking does not pretend house settings were saved", () => {
  const p = load();
  p.netOffline = true;
  p.openSettings();
  assert.equal(p.data.sheet, "");
  p.startMove({ currentTarget: { dataset: { direction: "left" } } });
  p.advance(160);
  p.stopMove();
  assert.ok(Math.abs(p.scene.x - 10) < 1e-8);
});

test("native test entry needs only a nickname and opens the street", async () => {
  let named = "";
  const p = load({
    enterTest: async (nickname) => {
      named = nickname;
      return { user: { id: owner }, features: { town_map_version: map.town.version } };
    },
    worldWrite: async (action, body) => {
      assert.equal(action, "join");
      assert.equal(body.room, "city");
      const [x,y] = map.town.spawn;
      return { ...state(), room: "city", x, y, visiting: null };
    },
  });
  p.account = { test_entry: true, user: null };
  p.setData({ nickname: "棉花糖", intro: true });
  await p.join();
  assert.equal(named, "棉花糖");
  assert.equal(p.data.intro, false);
  assert.equal(p.data.signed, true);
  assert.equal(p.scene.room, "city");
});
test("native empty nickname does not create an account or move to a password form", async () => {
  let requests = 0;
  const p = load({
    enterTest: async () => {
      requests++;
    },
  });
  p.account = { test_entry: true, user: null };
  p.setData({ nickname: "  ", intro: true });
  await p.join();
  assert.equal(requests, 0);
  assert.match(p.data.error, /昵称/);
  assert.equal(p.data.intro, true);
});
test("native single finger pans offline and dragging never routes the player", () => {
  const p = load();
  p.width = 390;
  p.height = 650;
  p.netOffline = true;
  p.geometry = {
    ...map.projection(p.scene, p.width, p.height, p.camera.get(p.scene)),
    hit: () => null,
  };
  let routes = 0;
  p.route = () => routes++;
  const before = JSON.stringify(p.scene),
    view = { ...p.camera.get(p.scene) };
  p.touchStart({ touches: [{ x: 150, y: 300 }] });
  p.touchMove({ touches: [{ x: 200, y: 350 }] });
  p.touchMove({ touches: [{ x: 150, y: 300 }] });
  p.touchEnd({ touches: [], changedTouches: [{ x: 150, y: 300 }] });
  assert.equal(routes, 0);
  assert.equal(JSON.stringify(p.scene), before);
  p.touchStart({ touches: [{ x: 150, y: 300 }] });
  p.touchMove({ touches: [{ x: 200, y: 350 }] });
  p.touchEnd({ touches: [], changedTouches: [{ x: 200, y: 350 }] });
  assert.notEqual(p.camera.get(p.scene).cx, view.cx);
  assert.equal(routes, 0);
});
test("native pinch and interrupted touches cannot trigger walking or leave a furniture drag active", () => {
  const p = load();
  p.width = 390;
  p.height = 650;
  p.geometry = {
    ...map.projection(p.scene, p.width, p.height, p.camera.get(p.scene)),
    hit: () => null,
  };
  let routes = 0;
  p.route = () => routes++;
  p.touchStart({ touches: [{ x: 100, y: 300 }] });
  p.touchStart({
    touches: [
      { x: 100, y: 300 },
      { x: 200, y: 300 },
    ],
  });
  p.touchMove({
    touches: [
      { x: 50, y: 300 },
      { x: 250, y: 300 },
    ],
  });
  assert.equal(p.data.cameraZoom, "200%");
  p.touchEnd({
    touches: [{ x: 50, y: 300 }],
    changedTouches: [{ x: 250, y: 300 }],
  });
  p.touchEnd({ touches: [], changedTouches: [{ x: 50, y: 300 }] });
  assert.equal(routes, 0);
  p.touchStart({ touches: [{ x: 150, y: 300 }] });
  p.cancelTouch();
  p.touchEnd({ touches: [], changedTouches: [{ x: 150, y: 300 }] });
  assert.equal(routes, 0);
  p.touchStart({ touches: [{ x: 150, y: 300 }] });
  p.touchEnd({ touches: [], changedTouches: [{ x: 150, y: 300 }] });
  assert.equal(routes, 1);
});
test("native pinching during decoration cancels furniture dragging without changing the saved draft", () => {
  const p = load();
  p.width = 390;
  p.height = 650;
  p.setData({ editing: true });
  p.draft = require("../wechat/services/world-room").initial();
  const bed = p.draft.items.find((i) => i.type === "bed");
  p.geometry = {
    ...map.projection(p.scene, p.width, p.height, p.camera.get(p.scene)),
    hit: () => ({ itemId: bed.id }),
  };
  const before = JSON.stringify(p.draft);
  p.touchStart({ touches: [{ x: 100, y: 300 }] });
  assert.ok(p.drag);
  p.touchStart({
    touches: [
      { x: 100, y: 300 },
      { x: 200, y: 300 },
    ],
  });
  assert.equal(p.drag, null);
  p.touchMove({
    touches: [
      { x: 60, y: 280 },
      { x: 240, y: 320 },
    ],
  });
  p.touchEnd({
    touches: [],
    changedTouches: [
      { x: 60, y: 280 },
      { x: 240, y: 320 },
    ],
  });
  assert.equal(JSON.stringify(p.draft), before);
  assert.ok(p.camera.get(p.scene).zoom > 1);
});
test("native joystick walks offline, filters other fingers, and stops after release", () => {
  const p = load();
  p.netOffline = true;
  p.stickBounds = { left: 20, top: 600, width: 100, height: 100 };
  const touch = (identifier, clientX, clientY) => ({
    identifier,
    clientX,
    clientY,
    x: clientX,
    y: clientY,
  });
  const center = touch(7, 70, 650),
    right = touch(7, 110, 650),
    other = touch(8, 100, 100);
  p.joystickStart({ touches: [center], changedTouches: [center] });
  p.advance(160);
  assert.equal(p.scene.x, 11);
  assert.equal(p.scene.y, 14);
  p.joystickMove({ touches: [other, right] });
  p.advance(800);
  assert.ok(p.scene.x > 11);
  assert.ok(p.data.stickX > 0);
  assert.equal(p.data.stickY, 0);
  const mapEvent = p.mapTouches({
    touches: [other, right],
    changedTouches: [other],
  });
  assert.equal(mapEvent.touches.length, 1);
  assert.equal(mapEvent.touches[0].identifier, 8);
  p.joystickEnd({ touches: [right], changedTouches: [other] });
  assert.equal(p.data.stickActive, true);
  p.joystickEnd({ touches: [], changedTouches: [right] });
  p.advance(500);
  const stopped = JSON.stringify(p.scene);
  p.advance(800);
  assert.equal(JSON.stringify(p.scene), stopped);
  assert.equal(p.data.stickX, 0);
  assert.equal(p.data.stickActive, false);
});
test("a late native joystick measurement cannot restart movement after the finger was released", () => {
  let done;
  const query = {
    in() {
      return this;
    },
    select() {
      return this;
    },
    boundingClientRect() {
      return this;
    },
    exec(fn) {
      done = fn;
    },
  };
  const p = load({}, { createSelectorQuery: () => query }),
    t = { identifier: 4, clientX: 110, clientY: 650 };
  p.joystickStart({ touches: [t], changedTouches: [t] });
  p.joystickEnd({ touches: [], changedTouches: [t] });
  done([{ left: 20, top: 600, width: 100, height: 100 }]);
  p.advance(1000);
  assert.equal(p.scene.x, 11);
  assert.equal(p.scene.y, 14);
  assert.ok(p.motion.idle());
});
test("native backgrounding cancels the joystick and returns its thumb to the center", () => {
  const p = load();
  p.stickBounds = { left: 20, top: 600, width: 100, height: 100 };
  const t = { identifier: 4, clientX: 110, clientY: 650 };
  p.joystickStart({ touches: [t], changedTouches: [t] });
  p.advance(80);
  p.onHide();
  assert.equal(p.data.stickActive, false);
  assert.equal(p.data.stickX, 0);
  assert.ok(p.motion.idle());
});
test("native town guide views and walks to a destination without calling a generation API", async () => {
  const p = load();
  const [startX,startY]=map.town.spawn;
  p.scene = { ...p.scene, room: "city", x: startX, y: startY, visiting: null };
  p.scene.players[0] = { ...p.scene.players[0], x: startX, y: startY };
  p.motion.reset(p.scene);
  p.openPlaces();
  assert.equal(p.data.townPlaces.length, 4);
  const before = JSON.stringify(p.scene);
  await p.visitPlace({ currentTarget: { dataset: { id: "park" } } });
  assert.equal(JSON.stringify(p.scene), before);
  assert.ok(p.camera.get(p.scene).zoom > 1);
  p.openPlaces();
  await p.visitPlace({
    currentTarget: { dataset: { id: "park", walk: true } },
  });
  p.advance(72000);
  const [x, y] = map.town.places.find(place => place.id === "park").target;
  assert.equal(p.scene.x, x);
  assert.equal(p.scene.y, y);
});
test('native city entry uses the painted map spawn and keeps the camera independent',async()=>{
 const p=load();p.live=false;await p.enter('city');assert.deepEqual([p.scene.x,p.scene.y],map.town.spawn);assert.equal(p.camera.get(p.scene).zoom,1);
 p.camera.pan(p.scene,390,650,50,20);const view={...p.camera.get(p.scene)};
 p.startMove({currentTarget:{dataset:{direction:'left'}}});p.advance(160);p.stopMove();assert.deepEqual(p.camera.get(p.scene),view);
 await p.enter('home:preview');await p.enter('city');assert.deepEqual([p.scene.x,p.scene.y],map.town.spawn);assert.deepEqual(p.camera.get(p.scene),view);
});
