const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");

const rid = "a".repeat(32);
const owner = { id: "b".repeat(32), display_name: "测试娃友" };
const maker = { id: "c".repeat(32), display_name: "手作作者" };
const post = {
  id: 1,
  text: "奶油色小裙子",
  author: owner,
  photos: [],
  saved: true,
  look: { source: "ai", allow_reference: false },
};
const custom = {
  id: rid,
  mine: true,
  revision: 7,
  status: "quoted",
  status_label: "等待确认",
  buyer: owner,
  maker,
  snapshot: {
    title: "小裙子",
    doll_name: "草莓",
    height_cm: 17,
    measurements_cm: { chest: 9.75 },
    extra_sizes: { head: 12 },
    required_details: "保留蕾丝领。".repeat(100),
  },
  photos: [],
  progress: [],
  quote: {
    price: "150元",
    material: "棉布",
    schedule: "两周",
    confirmed_sizes: "胸围9.75cm",
    terms: "裙子一条",
  },
};

async function preview(search, override) {
  const dom = new JSDOM(
    fs.readFileSync(path.join(__dirname, "../atelier.html"), "utf8"),
    {
      url: "https://local.invalid/atelier.html" + search,
      runScripts: "outside-only",
      pretendToBeVisual: true,
    },
  );
  const w = dom.window,
    calls = [];
  w.HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  w.HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
  w.fetch = async (url, init = {}) => {
    calls.push({ url, ...init, body: init.body && JSON.parse(init.body) });
    let data;
    if (url === "/api/bootstrap")
      data = {
        user: owner,
        token: "csrf",
        profiles: [{ id: "d".repeat(32), name: "草莓" }],
        measurement_fields: [{ key: "chest", name: "胸围" }],
      };
    else if (url.startsWith("/api/social/feed")) data = { posts: [post] };
    else if (url.includes("/look/")) data = post;
    else if (url.endsWith("/request-confirm"))
      data = { ...custom, status: "accepted", revision: 8 };
    else if (url.includes("/request/")) data = custom;
    else if (url.includes("/makers")) data = { makers: [] };
    else if (url.includes("/groups")) data = { groups: [] };
    else if (url.includes("/member/")) data = { posts: [] };
    else if (url.includes("/dolls")) data = { dolls: [] };
    else data = { ok: true };
    if (override) data = override(url, init, data);
    return { ok: true, json: async () => data };
  };
  w.eval(fs.readFileSync(path.join(__dirname, "../studio-ui.js"), "utf8"));
  w.eval(fs.readFileSync(path.join(__dirname, "../atelier.js"), "utf8"));
  const settle = () => new Promise((resolve) => setTimeout(resolve, 15));
  await settle();
  return { w, calls, settle, close: () => dom.window.close() };
}

test("saved AI look can be unbookmarked and unopened references are absent", async () => {
  const env = await preview("?section=looks&id=1");
  try {
    const dialog = env.w.document.querySelector("#studio-detail");
    assert.ok(dialog.open);
    assert.ok(!dialog.textContent.includes("为我的娃参考设计"));
    const save = [...dialog.querySelectorAll("button")].find(
      (item) => item.textContent === "取消收藏",
    );
    save.click();
    await env.settle();
    assert.deepEqual(
      env.calls.find((item) => item.url.endsWith("/save-look")).body,
      { post_id: 1, saved: false },
    );
  } finally {
    env.close();
  }
});

test("long private brief is paged and confirms the displayed quote revision", async () => {
  const env = await preview("?section=requests&id=" + rid);
  try {
    const dialog = env.w.document.querySelector("#studio-detail");
    assert.ok(dialog.open);
    assert.ok(dialog.querySelectorAll(".detail-step").length > 4);
    assert.equal(
      dialog.querySelectorAll(".detail-step:not([hidden])").length,
      1,
    );
    [...dialog.querySelectorAll("button")]
      .find((item) => item.textContent === "确认这版方案与报价")
      .click();
    await env.settle();
    const call = env.calls.find((item) =>
      item.url.endsWith("/request-confirm"),
    );
    assert.deepEqual(call.body, { id: rid, revision: 7 });
    assert.equal(call.headers["X-DollFit-Token"], "csrf");
  } finally {
    env.close();
  }
});

test("content filtering passes the selected source to the community feed", async () => {
  const env = await preview("?section=looks");
  try {
    env.w.document.querySelector("[name=source]").value = "ai";
    env.w.document
      .querySelector("#studio-filters")
      .dispatchEvent(new env.w.Event("submit", { cancelable: true }));
    await env.settle();
    assert.ok(env.calls.some((call) => call.url.includes("source=ai")));
  } finally {
    env.close();
  }
});

test("shared forms keep manual extras separate from look metadata", () => {
  const ui = require("../studio-ui.js");
  const brief = ui.payload("brief", {
    title: "小裙子",
    neck: "3.5",
    head: "",
    hand: "2",
    foot: "",
    required_details: "领子",
  });
  assert.deepEqual(brief.extra_sizes, { neck: 3.5, hand: 2 });
  assert.ok(!("neck" in brief));
  const look = ui.payload("look", {
    text: "穿搭",
    source: "ai",
    allow_reference: false,
  });
  assert.equal(look.look.source, "ai");
  assert.equal(look.text, "穿搭");
});

test('editing a public doll retains its stored cover when no replacement is chosen',async()=>{
  const profile='d'.repeat(32);
  const env=await preview('?action=doll&profile='+profile,(url,init,data)=>{
    if(url.includes('/doll-draft/'))return {profile_id:profile,name:'草莓',brand:'自制',model:'17cm',visible:true,
      cover:'/api/social/studio/doll-photo/'+rid+'/1'};
    return data;
  });
  try{
    assert.ok(env.w.document.querySelector('#studio-editor').open);
    env.w.document.querySelector('#studio-form').dispatchEvent(new env.w.Event('submit',{cancelable:true}));
    await env.settle();
    const call=env.calls.find(item=>item.url.endsWith('/doll-save'));
    assert.ok(call);assert.ok(!('cover' in call.body));
    assert.equal(call.body.profile_id,profile);
  }finally{env.close();}
});
