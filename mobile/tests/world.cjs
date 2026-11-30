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
function load(api = {}) {
  let definition;
  let clock = 10000;
  class ClockDate extends Date {
    static now() {
      return clock;
    }
  }
  const wx = { showToast() {}, navigateTo() {}, showModal() {} };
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
        name.endsWith("/world-camera")
          ? require("../wechat/services/world-camera")
          : name.endsWith("/world-features")
            ? require("../wechat/services/world-features")
            : name.endsWith("/world-map")
              ? map
              : name.endsWith("/world-motion")
                ? Motion
                : { forMode: () => api },
    },
  );
  const p = {
    ...definition,
    data: JSON.parse(JSON.stringify(definition.data)),
  };
  p.setData = (v) => Object.assign(p.data, v);
  p.onLoad();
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

test("native quick direction tap walks before publishing its latest position", async () => {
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
  p.stopMove();
  p.advance(160);
  assert.equal(p.scene.y, 13);
  assert.equal(target, undefined);
  await p.tick(true);
  assert.deepEqual(JSON.parse(JSON.stringify(target)), [11, 13]);
  assert.equal(p.scene.y, 13);
});

test("native background transition ignores a late movement response", async () => {
  let finish;
  const p = load({ worldWrite: () => new Promise((r) => (finish = r)) });
  p.clientId = "b".repeat(32);
  p.startMove({ currentTarget: { dataset: { direction: "up" } } });
  p.stopMove();
  p.advance(160);
  const pending = p.tick(true);
  await settle();
  p.onHide();
  const s = state();
  s.y = 13;
  finish(s);
  await pending;
  await settle();
  assert.equal(p.scene.y, 13);
  assert.equal(p.visible, false);
});

test("native house settings save real ACLs without exposing private profile fields", async () => {
  const calls = [];
  const p = load({
    worldWrite: async (action, body) => {
      calls.push({ action, body });
      return state();
    },
  });
  p.clientId = "b".repeat(32);
  p.setData({ access: 2, palette: 1, outfit: 2, hair: 1, skin: 2 });
  await p.saveSettings({
    detail: { value: { title: "我的小屋", welcome: "欢迎来玩", wardrobe: [] } },
  });
  const request = calls.find((c) => c.action === "settings");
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

test("native offline walking does not pretend house settings were saved", () => {
  const p = load();
  p.netOffline = true;
  p.openSettings();
  assert.equal(p.data.sheet, "");
  p.startMove({ currentTarget: { dataset: { direction: "left" } } });
  p.stopMove();
  p.advance(160);
  assert.equal(p.scene.x, 10);
});

test("native test entry needs only a nickname and then opens the owned home", async () => {
  let named = "";
  const p = load({
    enterTest: async (nickname) => {
      named = nickname;
      return { user: { id: owner } };
    },
    worldWrite: async (action) => {
      assert.equal(action, "join");
      return state();
    },
  });
  p.account = { test_entry: true, user: null };
  p.setData({ nickname: "棉花糖", intro: true });
  await p.join();
  assert.equal(named, "棉花糖");
  assert.equal(p.data.intro, false);
  assert.equal(p.data.signed, true);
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
