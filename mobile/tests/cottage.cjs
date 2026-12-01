const { test } = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  vm = require("node:vm");
const base = path.join(__dirname, "../wechat");
function website() {
  let page;
  const copies = [];
  vm.runInNewContext(
    fs.readFileSync(path.join(base, "pages/website/index.js"), "utf8"),
    {
      Page: (p) => (page = p),
      require: () => ({ WEBSITE_URL: "https://test.invalid/" }),
      wx: {
        setClipboardData: ({ data, success }) => {
          copies.push(data);
          success();
        },
        showToast() {},
      },
    },
  );
  const instance = {
    ...page,
    data: { ...page.data },
    setData(v) {
      Object.assign(this.data, v);
    },
  };
  return { instance, copies };
}
function cottage(api) {
  const module = { exports: {} },
    routes = [],
    toasts = [];
  vm.runInNewContext(
    fs.readFileSync(path.join(base, "services/world-cottage.js"), "utf8"),
    {
      module,
      wx: {
        navigateTo: (p) => routes.push(p.url),
        showToast: (p) => toasts.push(p.title),
      },
    },
  );
  const p = {
    ...module.exports,
    data: {},
    account: { user: { id: "a".repeat(32) } },
    live: true,
    scene: {},
    api,
    motion: { pause() {} },
    stopJoystick() {},
    setData(v) {
      Object.assign(this.data, v);
    },
    fail(e) {
      throw e;
    },
    closeSheet() {
      this.closed = true;
    },
    world: async () => ({}),
    apply() {},
  };
  return { p, routes, toasts };
}
test("native house handoff stays in the website WebView and never copies its single-use ticket", () => {
  const { instance: p, copies } = website();
  p.onLoad({ entry: "cottage", owner: "a".repeat(32), ticket: "x".repeat(43) });
  assert.equal(p.data.embedded, true);
  assert.match(p.data.websiteUrl, /#ticket=x{43}$/);
  p.showLoadError();
  p.copyWebsite();
  assert.equal(
    copies[0],
    "https://test.invalid/world.html?home=" + "a".repeat(32),
  );
  assert.ok(!copies[0].includes("ticket"));
});
test("native cottage opens for the intended house but authorizes only the current account", async () => {
  const calls = [];
  const { p, routes } = cottage({
    worldWrite: async (...a) => {
      calls.push(a);
      return { ticket: "y".repeat(43) };
    },
  });
  await p.openCottage({
    currentTarget: { dataset: { owner: "b".repeat(32) } },
  });
  assert.equal(calls[0][0], "cottage-link");
  assert.equal(calls[0][1].owner_id, "a".repeat(32));
  assert.match(
    routes[0],
    new RegExp("owner=" + "b".repeat(32) + "&edit=0&ticket=y{43}"),
  );
  assert.equal(p.data.busy, false);
});
test("native cat settings and feeding use account-owned services and refresh the sheet", async () => {
  const calls = [];
  const pet = {
    name: "布丁",
    coat: "cream",
    enabled: true,
    follow: false,
    interactions: 1,
    feeds: 0,
  };
  const { p } = cottage({
    worldRead: async () => ({ pet }),
    worldWrite: async (...args) => {
      calls.push(args);
      return { pet };
    },
  });
  await p.openPet();
  assert.equal(p.data.sheet, "pet");
  assert.equal(p.data.petCoat, 1);
  await p.savePet({
    detail: { value: { name: "布丁", enabled: ["yes"], follow: [] } },
  });
  assert.equal(calls[0][1].coat, "cream");
  assert.equal(calls[0][1].follow, false);
  assert.equal(calls[0][1].owner_id, "a".repeat(32));
  assert.equal(p.closed, true);
  await p.interactPet({ currentTarget: { dataset: { action: "feed" } } });
  assert.equal(calls[1][1].action, "feed");
  assert.equal(p.data.busy, false);
});

test('native entry that first joins the world opens the same home only once',async()=>{
 let links=0;const {p,routes}=cottage({worldWrite:async()=>{links++;return {ticket:'y'.repeat(43)};}});p.live=false;p.join=async()=>{p.live=true;if(!p.openingCottage)await p.openCottage();};await p.openCottage();assert.equal(links,1);assert.equal(routes.length,1);assert.equal(p.openingCottage,false);
});
