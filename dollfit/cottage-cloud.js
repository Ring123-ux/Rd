/* Account and permission bridge for the locally bundled Mosslight 2.0 editor. */
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s),
    query = new URLSearchParams(location.search);
  // The bundled editor installs its own orbit handlers. Keep one-finger
  // rotation, but don't pass it the wheel or a second contact for dollying.
  const surface = $("#scene");
  if (surface) {
    surface.addEventListener("wheel", e => {
      e.preventDefault(); e.stopImmediatePropagation();
    }, {capture:true, passive:false});
    surface.addEventListener("pointerdown", e => {
      if (e.isPrimary === false) e.stopImmediatePropagation();
    }, true);
  }
  let account,
    record,
    token = "",
    engine,
    pending = null,
    running = false,
    blocked = false,
    slots = [],
    draftTimer;
  let conflictDraft = null,
    lastDesign = null,
    saveKey = "",
    activePayload = null,
    cache = null;
  const id = () => crypto.randomUUID().replace(/-/g, "");
  const clone = (v) => JSON.parse(JSON.stringify(v));
  const liveHome =
    query.get("live") === "1" &&
    /^[a-f0-9]{32}$/.test(query.get("client") || "");
  document.body.classList.toggle("live-house", liveHome);
  document.body.classList.toggle("mini-house", liveHome && query.get("from") === "mini");
  const key = () => account.user.id + ":" + record.owner_id;
  const postParent = (data) => {
    if (parent !== window) parent.postMessage(data, location.origin);
  };
  function notice(message, error = false) {
    const el = $("#cloud-notice");
    el.textContent = message;
    el.hidden = !message;
    el.classList.toggle("error", error);
  }
  function status(message, error = false) {
    const el = $("#save-status");
    if (el) el.textContent = message;
    $("#cloud-retry").hidden = !error;
  }
  async function api(path, body, requestId) {
    const headers = {};
    if (body !== undefined) {
      headers["Content-Type"] = "application/json";
      headers["X-DollFit-Token"] = token;
      if (requestId) headers["Idempotency-Key"] = requestId;
    }
    const response = await fetch("/api/" + path, {
      method: body === undefined ? "GET" : "POST",
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      credentials: "same-origin",
      cache: "no-store",
    });
    const result = await response.json();
    if (!response.ok) {
      const e = Error(result.error || "小家暂时连接不上，请重试。");
      e.status = response.status;
      throw e;
    }
    return result;
  }
  function openCache() {
    return new Promise((resolve) => {
      if (!window.indexedDB) return resolve(null);
      const req = indexedDB.open("dollfit-cottage-v2", 1);
      req.onupgradeneeded = () => req.result.createObjectStore("drafts");
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    });
  }
  function cacheWrite() {
    if (!cache || !record.mine || !lastDesign || conflictDraft) return;
    try {
      const transaction = cache.transaction("drafts", "readwrite");
      transaction.onerror = transaction.onabort = () => {
        cache = null;
      };
      transaction.objectStore("drafts").put(
        {
          design: lastDesign,
          slots,
          revision: record.revision,
          dirty: Boolean(pending || running || blocked),
          updated: Date.now(),
        },
        key(),
      );
    } catch {
      cache = null;
    }
  }
  function cacheRead() {
    return new Promise((resolve) => {
      if (!cache) return resolve(null);
      try {
        const req = cache
          .transaction("drafts")
          .objectStore("drafts")
          .get(key());
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }
  function snapshot() {
    return {
      owner_id: record.owner_id,
      revision: record.revision,
      design: clone(lastDesign),
      slots: clone(slots),
    };
  }
  async function save(design) {
    if (!record.mine) return;
    lastDesign = clone(design);
    pending = true;
    cacheWrite();
    status("正在保存到账号…");
    if (blocked && ![401, 403, 409].includes(blocked)) {
      blocked = false;
      activePayload = null;
    }
    if (!running && !blocked) await drain();
  }
  async function drain() {
    if (running || blocked || !pending || !lastDesign) return;
    running = true;
    try {
      while (pending && !blocked) {
        if (!activePayload) {
          activePayload = snapshot();
          saveKey = id();
        }
        pending =
          JSON.stringify([activePayload.design, activePayload.slots]) !==
          JSON.stringify([lastDesign, slots]);
        const result = await api(
          "social/world/cottage-save",
          activePayload,
          saveKey,
        );
        record.revision = result.revision;
        record.summary = result.summary;
        activePayload = null;
        saveKey = "";
        status("已保存到我的账号");
        postParent({
          type: "dollfit:cottage-saved",
          owner_id: record.owner_id,
        });
      }
    } catch (error) {
      pending = true;
      if (
        error.status === 409 ||
        error.status === 401 ||
        error.status === 403
      ) {
        blocked = error.status;
        notice(error.message + " 当前草稿可先导出，请勿关闭窗口。", true);
      } else if (error.status && error.status < 500) {
        blocked = error.status;
        notice(error.message, true);
      } else
        notice(
          cache
            ? "当前离线，草稿已保留在本机；联网后会继续保存。"
            : "当前离线，浏览器未提供本机存储。请先导出草稿，或保持窗口等待联网。",
          true,
        );
      status(cache ? "尚未同步 · 草稿已保留" : "尚未同步 · 请先导出草稿", true);
      $("#cloud-export").hidden = false;
    } finally {
      running = false;
      cacheWrite();
    }
  }
  async function flush() {
    if (record?.mine && engine) {
      clearTimeout(draftTimer);
      lastDesign = engine.getState();
      pending = true;
      cacheWrite();
      const deadline = Date.now() + 10000;
      while (running && Date.now() < deadline)
        await new Promise((resolve) => setTimeout(resolve, 30));
      await drain();
    }
    return !blocked && !pending && !running;
  }
  function download(value, name, type = "application/json") {
    const url = URL.createObjectURL(
      new Blob(
        [typeof value === "string" ? value : JSON.stringify(value, null, 2)],
        { type },
      ),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  function exportDraft() {
    if (conflictDraft || lastDesign)
      download(conflictDraft || lastDesign, "我的小家-未同步草稿.json");
  }
  const pagers = new WeakMap();
  let houseTab = 0,
    recoverPending = false;
  function paginate(grid, size) {
    if (!grid) return;
    const entries = [...grid.children].filter(
      (x) => !x.classList.contains("cottage-pager"),
    );
    const old = pagers.get(grid);
    if (
      old &&
      old.size === size &&
      old.entries.length === entries.length &&
      old.entries[0] === entries[0]
    )
      return;
    old?.nav?.remove();
    grid.querySelector(".cottage-pager")?.remove();
    if (entries.length <= size) return;
    let page = 0;
    const nav = document.createElement("div");
    nav.className = "cottage-pager";
    const prev = document.createElement("button"),
      text = document.createElement("span"),
      next = document.createElement("button");
    prev.textContent = "上一页";
    next.textContent = "下一页";
    function render() {
      entries.forEach(
        (e, i) => (e.hidden = i < page * size || i >= (page + 1) * size),
      );
      text.textContent = page + 1 + " / " + Math.ceil(entries.length / size);
      prev.disabled = page === 0;
      next.disabled = (page + 1) * size >= entries.length;
    }
    prev.onclick = () => {
      page--;
      render();
    };
    next.onclick = () => {
      page++;
      render();
    };
    nav.append(prev, text, next);
    grid.after(nav);
    pagers.set(grid, { entries, nav, size });
    render();
  }
  function housePages() {
    const pane = $("#house-pane");
    if (!pane || pane.querySelector(".cottage-house-tabs")) return;
    const current = pane.querySelector(".house-current");
    if (!current) return;
    const children = [...pane.children],
      groups = [
        document.createElement("section"),
        document.createElement("section"),
        document.createElement("section"),
      ];
    let at = 0;
    for (const child of children) {
      if (child === current) continue;
      if (child.matches(".section-label")) {
        if (child.textContent.includes("楼层")) at = 1;
        else if (child.textContent.includes("屋顶")) at = 2;
      }
      groups[at].append(child);
    }
    const tabs = document.createElement("div");
    tabs.className = "cottage-house-tabs";
    ["建筑风格", "楼层与楼梯", "屋顶样式"].forEach((label, i) => {
      const b = document.createElement("button");
      b.textContent = label;
      b.onclick = () => {
        houseTab = i;
        groups.forEach((g, j) => (g.hidden = j !== i));
        [...tabs.children].forEach((e, j) =>
          e.setAttribute("aria-pressed", String(i === j)),
        );
      };
      tabs.append(b);
    });
    pane.replaceChildren(current, tabs, ...groups);
    tabs.children[houseTab].click();
  }
  function compactPanels() {
    document.body.classList.toggle(
      "cottage-has-modal",
      !!document.querySelector("#modal:not(.hidden)"),
    );
    paginate($(".help-grid"), 2);
    housePages();
    buildPages();
    window.DollDecorStrip?.refresh();
    if (record && !record.mine) {
      document.body.classList.add("cottage-readonly");
      document
        .querySelectorAll(
          '#floor-rail [data-add-level],#floor-rail [data-view="edit"]',
        )
        .forEach((b) => (b.hidden = true));
    }
  }
  function buildPages() {
    const pane = $("#build-pane");
    if (!pane || pane.querySelector(".cottage-build-tabs")) return;
    const groups = [
      document.createElement("section"),
      document.createElement("section"),
      document.createElement("section"),
    ];
    let at = 0;
    for (const child of [...pane.children]) {
      if (child.matches(".section-label"))
        at = child.textContent.includes("墙面") ? 2 : 1;
      groups[at].append(child);
    }
    const tabs = document.createElement("div");
    tabs.className = "cottage-house-tabs cottage-build-tabs";
    ["扩建与门窗", "地板材质", "墙面颜色"].forEach((label, i) => {
      const b = document.createElement("button");
      b.textContent = label;
      b.onclick = () => {
        groups.forEach((g, j) => (g.hidden = j !== i));
        [...tabs.children].forEach((e, j) =>
          e.setAttribute("aria-pressed", String(i === j)),
        );
      };
      tabs.append(b);
    });
    pane.replaceChildren(tabs, ...groups);
    tabs.children[0].click();
  }
  function petPanel() {
    const panel = $("#cloud-pet-panel");
    panel.hidden = !panel.hidden;
    if (!panel.hidden) {
      $("#cloud-pet-name").value = record.pet.name;
      $("#cloud-pet-follow").checked = record.pet.follow;
      $("#cloud-pet-enabled").checked = record.pet.enabled;
      $("#cloud-pet-coat").value = record.pet.coat;
      $("#cloud-pet-stats").textContent =
        "互动 " +
        record.pet.interactions +
        " 次 · 喂食 " +
        record.pet.feeds +
        " 次";
    }
  }
  async function interact(feed) {
    if (!record.mine) return;
    try {
      const r = await api("social/world/cottage-pet", {
        owner_id: record.owner_id,
        action: feed ? "feed" : "pet",
      });
      record.pet = r.pet;
      $("#cloud-pet-stats").textContent =
        "互动 " + r.pet.interactions + " 次 · 喂食 " + r.pet.feeds + " 次";
    } catch (e) {
      notice(e.message, true);
    }
  }
  async function ready(apiEngine) {
    engine = apiEngine;
    if (liveHome && query.get("entry") === "house")
      engine.walk?.setEditing(!record.mine ? false : true);
    lastDesign = engine.getState();
    document.body.classList.add("cottage-connected");
    document.body.classList.toggle("cottage-readonly", !record.mine);
    $("#cloud-owner").textContent = record.mine
      ? "我的整栋小家"
      : "正在做客 · 只读参观";
    const project = $("#project-name");
    project.setAttribute("aria-label", "这份房屋设计的名称");
    project.placeholder = "房屋设计名称";
    // Account nickname is edited in town settings; this is only the design title.
    project.title = "房屋设计名称，账户昵称在小镇账号设置中修改";
    $("#cloud-login").hidden = true;
    $("#cloud-tools").hidden = false;
    if (record.mine) window.DollDecorStrip?.mount(engine);
    compactPanels();
    new MutationObserver(compactPanels).observe(document.body, {
      childList: true,
      subtree: true,
    });
    if (!record.mine) {
      status("访客只读 · 不会修改主人存档");
      notice("可以旋转、切换楼层，装修和私人相册仅主人可用。");
    }
    $("#cloud-wardrobe").hidden = !record.mine;
    $("#cloud-design").hidden = !record.mine;
    $("#cloud-pet").hidden = !record.mine;
    $("#cloud-album").hidden = !record.mine;
    if (query.get("entry") === "pet" && record.mine) petPanel();
    $("#pet-btn").textContent = "摸摸" + record.pet.name + " ♡";
    if ((!record.design || recoverPending) && record.mine)
      await save(lastDesign);
    else if (record.mine)
      status(
        blocked ? "云端已更新 · 请先导出本机草稿" : "已保存到我的账号",
        !!blocked,
      );
    setInterval(async () => {
      try {
        const access = await api(
          "social/world/cottage-access/" + record.owner_id,
        );
        if (access.viewer_id !== account.user.id)
          throw Error("账号已变化，请重新打开小家。");
      } catch (e) {
        if (
          e.status === 401 ||
          e.status === 403 ||
          /账号已变化/.test(e.message)
        ) {
          window.DollCottage.active = false;
          $("#stage").hidden = true;
          $("#catalog-panel").hidden = true;
          $("#cloud-tools").hidden = true;
          notice(e.message, true);
          $("#cloud-reload").hidden = false;
        }
      }
    }, 15000);
    postParent({ type: "dollfit:cottage-ready", owner_id: record.owner_id });
  }
  async function photo(data, name) {
    if (!record.mine) throw Error("私人相册仅主人可以使用。");
    const r = await api(
      "social/world/cottage-photo",
      { owner_id: record.owner_id, image: data, name },
      id(),
    );
    const a = document.createElement("a");
    a.href = r.url;
    a.download = "我的小家-" + Date.now() + ".jpg";
    a.click();
    notice("照片已存入账号私人相册，并可下载保存。");
  }
  async function album() {
    const box = $("#cloud-album-panel");
    box.hidden = !box.hidden;
    if (box.hidden) return;
    const fresh = await api("social/world/cottage");
    const grid = $("#cloud-album-grid");
    grid.replaceChildren();
    let page = 0;
    function render() {
      grid.replaceChildren();
      for (const p of fresh.photos.slice(page * 4, page * 4 + 4)) {
        const a = document.createElement("a"),
          img = document.createElement("img");
        a.href = p.url;
        a.download = p.name + ".jpg";
        img.src = p.url;
        img.alt = p.name + " · 小家摄影";
        img.loading = "lazy";
        a.append(img);
        grid.append(a);
      }
      $("#album-page").textContent =
        page + 1 + " / " + Math.max(1, Math.ceil(fresh.photos.length / 4));
      $("#album-prev").disabled = page === 0;
      $("#album-next").disabled = (page + 1) * 4 >= fresh.photos.length;
      $("#album-empty").hidden = !!fresh.photos.length;
    }
    $("#album-prev").onclick = () => {
      page--;
      render();
    };
    $("#album-next").onclick = () => {
      page++;
      render();
    };
    render();
  }
  async function boot() {
    try {
      const ticket = new URLSearchParams(location.hash.slice(1)).get("ticket");
      if (ticket) {
        history.replaceState(null, "", location.pathname + location.search);
        await api("auth/cottage-handoff", { ticket });
      }
      account = await api("bootstrap");
      token = account.token;
      if (!account.user) {
        $("#cloud-login").hidden = false;
        $("#loading").classList.add("hidden");
        $("#cloud-nickname-row").hidden = !account.test_entry;
        $("#cloud-login-mode").checked = !account.test_entry;
        changeLogin();
        return;
      }
      const own = await api("social/world/bootstrap");
      if (!own.enrolled) await api("social/world/join", { client_id: id() });
      const owner = query.get("owner") || account.user.id;
      if (!/^[a-f0-9]{32}$/.test(owner)) throw Error("小家地址无效。");
      record = await api("social/world/cottage/" + owner);
      let house = null;
      async function syncHouse(body) {
        const result = await api("social/world/house-sync", {
          ...body,
          owner_id: record.owner_id,
          client_id: query.get("client"),
          revision: record.revision,
        });
        if (result.revision !== record.revision && !running && !pending) {
          const fresh = await api("social/world/cottage/" + owner);
          record = { ...record, ...fresh };
          engine?.applyDesign?.(record.design);
          notice("小家的装修已更新，已同步同一份房屋布局。");
        }
        return result;
      }
      if (liveHome) {
        house = await syncHouse({ sequence: 0 });
        house.viewerId = account.user.id;
        house.player = house.players.find((p) => p.user.id === account.user.id);
      }
      slots = record.slots || [];
      cache = await openCache();
      let initial = record.design;
      const local = record.mine ? await cacheRead() : null;
      if (local?.dirty && local.revision === record.revision) {
        initial = local.design;
        slots = local.slots;
        recoverPending = true;
        notice("已恢复本机未同步草稿，修改后会继续保存到账号。");
      } else if (local?.dirty) {
        blocked = 409;
        conflictDraft = local.design;
        notice(
          "本机还有另一份未同步草稿，已保留。请先导出，避免覆盖云端新版。",
          true,
        );
        $("#cloud-export").hidden = false;
      }
      window.DollCottage = {
        house,
        beforeWalk: flush,
        specs: Object.fromEntries(
          (record.furniture_specs || []).map((s) => [s.id, s]),
        ),
        syncHouse,
        action: (kind, id) => {
          if (kind === "pet") {
            if (record.mine) petPanel();
            else notice("这是主人家的猫咪。");
            return;
          }
          postParent({ type: "dollfit:house-action", kind, id });
        },
        initial,
        readonly: !record.mine,
        pet: record.pet,
        save,
        photo,
        ready,
        interact,
        storage: {
          getItem: (k) =>
            k === "mosslight.slots.v2" ? JSON.stringify(slots) : null,
          setItem: (k, v) => {
            if (k !== "mosslight.slots.v2" || !record.mine) return;
            slots = JSON.parse(v);
            if (engine) save(engine.getState());
          },
        },
      };
      const script = document.createElement("script");
      script.src = $('meta[name="cottage-game"]').content;
      script.onerror = () => {
        $("#loading").classList.add("hidden");
        $("#cloud-reload").hidden = false;
        notice("小家程序加载中断，请刷新重试。", true);
      };
      document.head.append(script);
      $("#cloud-loading-text").textContent = "正在准备家具、光照和奶糖…";
    } catch (error) {
      $("#loading").classList.add("hidden");
      notice(error.message, true);
      $("#cloud-reload").hidden = false;
    }
  }
  function changeLogin() {
    const full = $("#cloud-login-mode").checked;
    $("#cloud-nickname-row").hidden = full;
    $("#cloud-password-fields").hidden = !full;
  }
  $("#cloud-login-mode").onchange = changeLogin;
  $("#cloud-login-form").onsubmit = async (e) => {
    e.preventDefault();
    const button = $("#cloud-login-submit");
    button.disabled = true;
    try {
      const full = $("#cloud-login-mode").checked;
      await api(
        full ? "auth/login" : "auth/play",
        full
          ? {
              username: $("#cloud-username").value,
              password: $("#cloud-password").value,
            }
          : { nickname: $("#cloud-nickname").value },
      );
      await boot();
    } catch (e) {
      $("#cloud-login-error").textContent = e.message;
    } finally {
      button.disabled = false;
    }
  };
  $("#cloud-retry").onclick = async () => {
    if (blocked) {
      exportDraft();
      return;
    }
    await drain();
  };
  $("#cloud-reload").onclick = () => location.reload();
  $("#cloud-export").onclick = exportDraft;
  $("#cloud-back").onclick = async () => {
    await flush();
    if (pending || blocked) {
      notice(
        cache
          ? "尚未同步，草稿已保留。可导出后返回小镇。"
          : "尚未同步，请先导出草稿再返回，以免丢失修改。",
        true,
      );
      $("#cloud-leave").textContent = cache
        ? "保留草稿并返回"
        : "离开（未同步）";
      $("#cloud-export").hidden = false;
      $("#cloud-leave").hidden = false;
      return;
    }
    postParent({ type: "dollfit:cottage-close" });
    if (parent === window) location.href = "world.html";
  };
  $("#cloud-leave").onclick = () => {
    postParent({ type: "dollfit:cottage-close" });
    if (parent === window) location.href = "world.html";
  };
  for (const [selector, entry] of [
    ["#cloud-wardrobe", "studio"],
    ["#cloud-design", "design"],
  ])
    $(selector).onclick = () => {
      postParent({ type: "dollfit:cottage-tool", entry });
      if (parent === window) location.href = "workbench.html?entry=" + entry;
    };
  $("#cloud-pet").onclick = petPanel;
  $("#pet-panel-close").onclick = petPanel;
  $("#cloud-album").onclick = () =>
    album().catch((e) => notice(e.message, true));
  $("#album-close").onclick = () => ($("#cloud-album-panel").hidden = true);
  $("#cloud-pet-form").onsubmit = async (e) => {
    e.preventDefault();
    try {
      const r = await api("social/world/cottage-pet", {
        owner_id: record.owner_id,
        action: "settings",
        name: $("#cloud-pet-name").value,
        enabled: $("#cloud-pet-enabled").checked,
        follow: $("#cloud-pet-follow").checked,
        coat: $("#cloud-pet-coat").value,
      });
      record.pet = r.pet;
      engine?.applyPet?.(record.pet);
      notice("宠物名字、毛色与跟随设置已保存。");
      petPanel();
      postParent({ type: "dollfit:cottage-saved", owner_id: record.owner_id });
    } catch (e) {
      notice(e.message, true);
    }
  };
  $("#cloud-feed").onclick = () => {
    engine?.pet(true);
  };
  $("#cloud-stroke").onclick = () => {
    engine?.pet(false);
  };
  window.addEventListener("online", () => {
    if (!blocked) drain();
  });
  window.addEventListener("pagehide", () => {
    if (engine && record.mine) {
      const current = engine.getState();
      if (JSON.stringify(current) !== JSON.stringify(lastDesign)) {
        lastDesign = current;
        pending = true;
      }
      cacheWrite();
    }
  });
  window.addEventListener("message", (e) => {
    if (
      e.origin === location.origin &&
      e.source === parent &&
      e.data?.type === "dollfit:house-command"
    ) {
      if (e.data.command === "edit") engine?.walk?.setEditing(true);
      if (e.data.command === "walk") engine?.walk?.setEditing(false);
      if (e.data.command === "pet" && record.mine) petPanel();
      if (e.data.command === "album" && record.mine)
        album().catch((e) => notice(e.message, true));
    }
    if (
      e.origin === location.origin &&
      e.source === parent &&
      e.data?.type === "dollfit:cottage-active" &&
      window.DollCottage
    )
      window.DollCottage.active = !!e.data.active;
    if (
      e.origin === location.origin &&
      e.source === parent &&
      e.data?.type === "dollfit:cottage-flush"
    )
      flush().then((ok) =>
        postParent({ type: "dollfit:house-flushed", id: e.data.id, ok }),
      );
    if (
      e.origin === location.origin &&
      e.source === parent &&
      e.data?.type === "dollfit:cottage-close-request"
    )
      $("#cloud-back").click();
  });

  window.addEventListener("resize", compactPanels);
  boot();
})();
