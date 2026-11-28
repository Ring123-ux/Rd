const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const map = require("../wechat/services/world-map");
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
      setInterval: () => 0,
      clearInterval() {},
      require: (name) =>
        name.endsWith("/world-map") ? map : { forMode: () => api },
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
  p.setData({ live: true, intro: false });
  return p;
}
const settle = async () => {
  for (let i = 0; i < 20; i++) await new Promise((r) => setImmediate(r));
};

test("native quick direction tap sends one authoritative step", async () => {
  let steps;
  const p = load({
    worldWrite: async (action, body) => {
      assert.equal(action, "move");
      steps = body.steps;
      const s = state();
      [s.x, s.y] = body.steps.at(-1);
      s.players[0].x = s.x;
      s.players[0].y = s.y;
      return s;
    },
  });
  p.clientId = "b".repeat(32);
  p.startMove({ currentTarget: { dataset: { direction: "up" } } });
  p.stopMove();
  await settle();
  assert.deepEqual(JSON.parse(JSON.stringify(steps)), [[11, 13]]);
  assert.equal(p.scene.y, 13);
});

test("native background transition ignores a late movement response", async () => {
  let finish;
  const p = load({ worldWrite: () => new Promise((r) => (finish = r)) });
  p.clientId = "b".repeat(32);
  p.startMove({ currentTarget: { dataset: { direction: "up" } } });
  await settle();
  p.onHide();
  const s = state();
  s.y = 13;
  finish(s);
  await settle();
  assert.equal(p.scene.y, 14);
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
