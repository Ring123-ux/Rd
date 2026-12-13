"use strict";
const ui = DollFitStudio,
  $ = (selector) => document.querySelector(selector);
const preview = window.DollFitPreview || {
  list: () => [],
  find: () => null,
  lookCount: 0,
  dollCount: 0,
};
let account = { user: null, token: "", profiles: [] },
  section = "makers",
  cursor = null,
  cards = [],
  editor,
  detail;
let loadEpoch = 0,
  sessionEpoch = 0,
  bootController,
  pendingLogin,
  authMode = "login",
  toastTimer,
  retryTask;
const query = new URLSearchParams(location.search);
const labels = { makers: "手作工作室", requests: "我的定制" };
const descriptions = {
  makers: "找到懂你家娃体，也懂你喜欢的作者。",
  requests: "查看尺寸、报价和制作进度。",
};
function node(tag, text, className) {
  const value = document.createElement(tag);
  if (text !== undefined) value.textContent = text;
  if (className) value.className = className;
  return value;
}
function toast(text) {
  const box = $("#studio-toast");
  clearTimeout(toastTimer);
  document.querySelectorAll(".dialog-toast").forEach((item) => item.remove());
  box.hidden = true;
  const dialog = [...document.querySelectorAll("dialog[open]")].at(-1);
  if (dialog) {
    const live = node("div", text, "dialog-toast");
    live.setAttribute("role", "status");
    dialog.append(live);
    toastTimer = setTimeout(() => live.remove(), 3500);
  } else {
    box.textContent = text;
    box.hidden = false;
    toastTimer = setTimeout(() => {
      box.hidden = true;
    }, 3500);
  }
}
function notice(text, error = false, retry) {
  if (!error) {
    toast(text);
    return;
  }
  const output = [
    ...document.querySelectorAll("dialog[open] .dialog-notice"),
  ].at(-1);
  if (output) {
    output.hidden = false;
    output.textContent = text;
    if (retry) output.append(action("重试", retry));
  } else {
    $("#studio-notice").hidden = false;
    $("#studio-notice-text").textContent = text;
    retryTask = retry;
    $("#studio-retry").hidden = !retry;
  }
}
function requireAccount(context, resume) {
  if (account.user) return true;
  openAuth(context, resume);
  return false;
}
function openAuth(context = "登录后继续刚才的操作", resume, ownerId) {
  pendingLogin = { resume, ownerId: ownerId || null };
  $("#auth-context").textContent = context + "。登录后会返回当前板块。";
  $("#auth-error").hidden = true;
  setAuthMode(account.test_entry ? "play" : "login");
  if (!$("#studio-auth").open) $("#studio-auth").showModal();
}
function setAuthMode(mode) {
  authMode = mode;
  const play = mode === "play";
  $("[data-auth-mode='play']").hidden = !account.test_entry;
  $("#test-entry-help").hidden = !play;
  $("#auth-password").parentElement.hidden = play;
  $("#auth-password").required = !play;
  $("#auth-username").placeholder = play
    ? "你的昵称，支持中文"
    : "3–32 位英文、数字或下划线";
  $("#auth-username").maxLength = play ? 24 : 32;
  const registering = mode === "register",
    invited = account.invitation_required !== false;
  for (const control of document.querySelectorAll("[data-auth-mode]"))
    control.setAttribute(
      "aria-pressed",
      String(control.dataset.authMode === mode),
    );
  $("#auth-title").textContent = registering ? "注册娃衣小筑" : "登录娃衣小筑";
  $("#auth-invite-label").hidden = !registering || !invited;
  $("#invite-help").hidden = !registering;
  $("#auth-invite").required = registering && invited;
  $("#invite-help").textContent = invited
    ? "邀请码请向邀请你的站长或网站管理员索取。暂时没有邀请码可先浏览风格示例。"
    : "填写用户名和密码即可注册，建议为本站设置独立密码。";
  $("#auth-password").autocomplete = registering
    ? "new-password"
    : "current-password";
  $("#auth-password").minLength = registering ? 6 : 1;
  $("#auth-password").maxLength = registering ? 10 : 128;
  $("#auth-password").placeholder = registering ? "6至10个字符" : "输入密码";
  $("#auth-submit").textContent = registering
    ? "注册并返回小镇"
    : "登录并返回小镇";
  if (play) {
    $("#auth-title").textContent = "欢迎加入娃衣小筑";
    $("#auth-submit").textContent = "输入昵称，直接进入";
  }
}
async function api(path, body, key, options = {}) {
  // All browser traffic stays on the existing HTTPS same-origin API. Never fetch tripo_base.
  if (typeof path !== "string" || /^(?:[a-z]+:|\/)/i.test(path))
    throw Error("接口地址无效。");
  const controller = new AbortController(),
    timeout = setTimeout(
      () => controller.abort(),
      path === "bootstrap" ? 75000 : 45000,
    );
  const abort = () => controller.abort();
  options.signal?.addEventListener("abort", abort, { once: true });
  if (options.signal?.aborted) controller.abort();
  const headers =
    body === undefined
      ? {}
      : {
          "Content-Type": "application/json",
          "X-DollFit-Token": account.token,
        };
  if (key) headers["Idempotency-Key"] = key;
  try {
    const response = await fetch("/api/" + path, {
      method: body === undefined ? "GET" : "POST",
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      credentials: "same-origin",
      signal: controller.signal,
    });
    let data;
    try {
      data = await response.json();
    } catch (_) {
      throw Error("服务暂时没有响应，可能正在唤醒，请稍后重试。");
    }
    if (!response.ok) {
      const error = Error(data.error || "连接暂时中断，请稍后重试。");
      error.status = response.status;
      throw error;
    }
    return data;
  } catch (error) {
    if (error.name === "AbortError") {
      const timeoutError = Error(
        "连接等待较久，风格示例仍可浏览，请重试连接。",
      );
      timeoutError.aborted = options.signal?.aborted;
      throw timeoutError;
    }
    throw error;
  } finally {
    clearTimeout(timeout);
    options.signal?.removeEventListener("abort", abort);
  }
}
const read = (path) => api("social/studio/" + path);
const write = (path, body, key) => api("social/studio/" + path, body, key);
async function work(button, task) {
  if (button?.disabled) return;
  if (button) {
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
  }
  try {
    await task();
  } catch (error) {
    if (error.status === 401) {
      const ownerId = account.user?.id;
      account = { ...account, user: null };
      cards = [];
          updateAccount();
      await load();
      openAuth("会话已过期，请重新登录", () => work(button, task), ownerId);
    } else if (!error.aborted)
      notice(error.message, true, () => work(button, task));
  } finally {
    if (button) {
      button.disabled = false;
      button.removeAttribute("aria-busy");
    }
  }
}
function action(title, callback) {
  const button = node("button", title);
  button.type = "button";
  button.onclick = () => work(button, callback);
  return button;
}
function picture(path, className = "cover", alt = "服装与娃娃展示") {
  const img = node("img", undefined, className);
  img.src = path;
  img.alt = alt;
  img.decoding = "async";
  img.loading = "lazy";
  img.addEventListener("error", () => {
    const frame = img.parentElement;
    if (!frame || img.dataset.failed === "true") return;
    img.dataset.failed = "true";
    const fallback = node("div", undefined, "media-fallback");
    fallback.append(node("span", "图片暂未载入"));
    const isButton = frame.tagName === "BUTTON";
    if (isButton) {
      if (frame.classList.contains("tile-media"))
        fallback.classList.add("tile-media");
      frame.after(fallback);
      frame.hidden = true;
    } else frame.append(fallback);
    img.hidden = true;
    fallback.append(
      action("重新加载图片", () => {
        img.dataset.failed = "false";
        fallback.remove();
        img.hidden = false;
        if (isButton) frame.hidden = false;
        img.src = path;
      }),
    );
  });
  return img;
}

function chip(text, sage = false) {
  return node("span", text || "", "chip" + (sage ? " sage" : ""));
}
function row(container, title, value) {
  if (value === undefined || value === null || value === "") return;
  const chunks = String(value).match(/[\s\S]{1,80}/g) || [""];
  chunks.forEach((part, index) => {
    const item = node("div", undefined, "detail-row");
    item.append(
      node("strong", title + (index ? "（续）" : "")),
      node("span", part),
    );
    container.append(item);
  });
}
function photos(container, paths, description = "服装细节") {
  const available = paths.filter(Boolean);
  for (let i = 0; i < available.length; i += 2) {
    const box = node("div", undefined, "detail-photos");
    for (const [index, path] of available.slice(i, i + 2).entries())
      box.append(
        picture(path, "", description + " · 第 " + (i + index + 1) + " 张"),
      );
    container.append(box);
  }
}
function filters() {
  const params = new URLSearchParams(new FormData($("#studio-filters")));
  if (query.get("owner")) params.set("owner", query.get("owner"));
  return params;
}
function skeleton() {
  const box = $("#studio-cards");
  box.replaceChildren();
  for (let i = 0; i < 3; i++) {
    const tile = node("div", undefined, "skeleton-tile");
    tile.setAttribute("aria-hidden", "true");
    tile.append(
      node("div", undefined, "skeleton-cover"),
      node("div", undefined, "skeleton-line"),
      node("div", undefined, "skeleton-line short"),
    );
    box.append(tile);
  }
}
function updateAccount() {
  $("#studio-content").hidden = false;
  $("#login-needed").hidden = !!account.user;
  $("#header-account").textContent = account.user
    ? "你好，" + (account.user.display_name || account.user.name || "娃友")
    : "登录 / 注册";
  $("#content-source").textContent = account.user ? "" : "当前展示风格示例，登录后可咨询手作作者。";
  document.body.classList.toggle("is-guest", !account.user);
}
function updateStats() {
  $("#hero-stats").textContent = account.user ? "从挑选作者到确认衣服尺寸，在这里查看进度。" : "精选风格示例，先逛逛再加入。";
}
async function load(append = false) {
  const epoch = ++loadEpoch,
    requestedSection = section,
    params = filters();
  if (append && cursor) params.set("before", cursor);
  $("#studio-cards").setAttribute("aria-busy", "true");
  if (!append && account.user) skeleton();
  try {
    let result;
    if (!account.user) {
      result = {
        [section]: preview.list(
          section,
          params,
        ),
        next: null,
      };
    }
    else if (section === "makers") {
      params.set("bodies", params.get("model") || "");
      result = await read("makers?" + params);
    } else result = await read(section + "?" + params);
    if (epoch !== loadEpoch || section !== requestedSection) return;
    const incoming = result[section] || [];
    cards = append ? cards.concat(incoming) : incoming;
    cursor = result.next;
    $("#studio-more").hidden = !cursor;
    render();
    updateStats();
  } catch (error) {
    if (epoch !== loadEpoch) return;
    if (cards.length && append) render();
    else showListError(error.message);
    throw error;
  } finally {
    if (epoch === loadEpoch)
      $("#studio-cards").setAttribute("aria-busy", "false");
  }
}
async function select(next, { scroll = false, initial = false } = {}) {
  if (!Object.hasOwn(labels,next)) return;
  section = next;
  for (const control of document.querySelectorAll("[data-section]")) {
    if (control.tagName === "BUTTON")
      control.setAttribute(
        "aria-pressed",
        String(control.dataset.section === section),
      );
    else if (control.dataset.section === section)
      control.setAttribute("aria-current", "true");
    else control.removeAttribute("aria-current");
  }
  $("#section-title").textContent = labels[section];
  $("#section-description").textContent = descriptions[section];
  $("#studio-filters").hidden =
    section === "requests" ||
    document.body.dataset.filtersOpen !== "true";
  $("#toggle-filters").hidden = section === "requests";
  $("#my-workshop").hidden = section !== "makers";

  $("#source-filter").hidden = section !== "looks";
  const create = $("#section-create");
  create.hidden = section === "makers";
  create.textContent = "＋ 发起定制";
  const url = new URL(location.href);
  url.searchParams.set("section", section);
  if (!initial) url.searchParams.delete("id");
  history.replaceState(null, "", url.pathname + url.search + url.hash);
  await load();
  if (scroll)
    document.dispatchEvent(
      new CustomEvent("studio:navigate", {
        detail: { target: "studio-content", duration: 600 },
      }),
    );
}
function emptyState(title, copy, buttons = []) {
  const box = node("div", undefined, "studio-empty"),
    img = node("img");
  img.src = "assets/atelier/empty.svg";
  img.alt = "一只等待收进新衣的小衣架";
  img.width = 112;
  img.height = 94;
  const actions = node("div", undefined, "empty-actions");
  actions.append(...buttons);
  box.append(img, node("h3", title), node("p", copy), actions);
  return box;
}
function showListError(message) {
  $("#studio-cards").replaceChildren(
    emptyState("小世界暂时没连上", message, [action("重新加载", () => load())]),
  );
  $("#studio-more").hidden = true;
}
function render() {
  const box = $("#studio-cards");
  box.replaceChildren();
  if (!cards.length) {
    const filtered = [...filters().entries()].some(
      ([key, value]) =>
        ["brand", "model", "style", "source", "saved", "following"].includes(
          key,
        ) && value,
    );
    const title =
      section === "requests" && !account.user
        ? "你的定制记录，只属于你"
        : filtered
          ? "这次还没有找到合适的"
          : "给这里留一份新灵感";
    const copy =
      section === "requests" && !account.user
        ? "登录后查看自己的尺寸快照、作者报价与制作进度。"
        : !account.user
          ? "风格示例没有匹配项。登录后可看真实发布，也可以清除条件继续浏览。"
          : section === "makers" ? "手作作者可以在这里开放自己的工作室。" : "选择一位作者，发起定制咨询。";
    const controls = [
      action(account.user ? (section==="makers" ? "编辑工作室" : "发起定制") : "登录 / 注册", () =>
        account.user
          ? openForm(section==="makers" ? "maker" : "brief")
          : openAuth("登录后查看真实作品与个人记录"),
      ),
    ];
    if (filtered)
      controls.unshift(
        action("清除筛选", async () => {
          $("#studio-filters").reset();
          await load();
        }),
      );
    box.append(emptyState(title, copy, controls));
    return;
  }
  for (const item of cards) {
    const card = node("article", undefined, "studio-tile"),
      copy = node("div", undefined, "tile-copy"),
      tags = node("div", undefined, "chips"),
      actions = node("div", undefined, "tile-actions");
    let title, image, alt;
    if (section === "makers") {
      title = item.user.display_name;
      image = item.portfolio[0]?.photo || item.user.avatar;
      alt = title + " · " + item.style + " · 作者作品展示";
      tags.append(
        chip(
          item.preview ? "功能示意" : ui.availability[item.availability],
          true,
        ),
        chip(item.style),
      );
      copy.append(
        node("p", item.price_range || "欢迎交流制作需求"),
        node("p", item.schedule || item.bodies, "muted"),
      );
      actions.append(
        action("作品与评价", () => openDetail("maker", item.user.id)),
      );
      if (item.user.id !== account.user?.id)
        actions.append(
          action("咨询定制", () =>
            item.preview
              ? openAuth("登录后咨询手作作者")
              : openForm("brief", {
                  maker_id: item.user.id,
                  profile_id: query.get("profile"),
                  job_id: query.get("job"),
                }),
          ),
        );
    } else if (section === "requests") {
      title = item.snapshot.title;
      image = item.photos[0];
      alt = title + " · " + item.snapshot.doll_name + "的定制参考图";
      tags.append(chip(item.status_label, true));
      copy.append(
        node("p", item.snapshot.doll_name),
        node(
          "p",
          item.mine
            ? "作者 · " + item.maker.display_name
            : "委托人 · " + item.buyer.display_name,
          "muted",
        ),
      );
      actions.append(
        action("需求与进度", () => openDetail("request", item.id)),
      );
    }
    if (image) {
      const frame = node("button", undefined, "tile-media");
      frame.type = "button";
      frame.setAttribute("aria-label", "查看" + title + "详情");
      frame.onclick = () =>
        work(frame, () => openDetail(section === "makers" ? "maker" : "request", item.id || item.user?.id));
      const img = picture(image, "cover", alt);
      img.width = 600;
      img.height = 800;
      if (box.childElementCount === 0) {
        img.loading = "eager";
        img.fetchPriority = "high";
      }
      frame.append(img);
      if (item.preview)
        frame.append(node("span", "风格 / 功能示意", "preview-badge"));
      card.append(frame);
    }
    copy.prepend(
      node("h2", title.length > 50 ? title.slice(0, 50) + "…" : title),
    );
    copy.append(tags, actions);
    card.append(copy);
    const wrapper = node("div", undefined, "tile-reveal");
    wrapper.dataset.revealKey = section + ":" + (item.id || item.user?.id);
    wrapper.append(card);
    box.append(wrapper);
  }
  document.dispatchEvent(new CustomEvent("studio:rendered"));
}
function showPublicDetail(kind, data) {
  detail = { kind, id: data.id || data.user?.id };
  const box = $("#detail-content");
  box.replaceChildren();
  $("#detail-title").textContent =
    data.name || data.text || data.title || data.user?.display_name;
  row(
    box,
    "站内风格 / 功能示意",
    "此内容供游客了解功能，不是真实用户档案、接单作者、活动或实物穿搭。",
  );
  if (kind === "maker") {
    photos(
      box,
      data.portfolio.map((item) => item.photo),
      data.user.display_name,
    );
    row(box, "定制咨询如何开始", data.intro);
    row(box, "价格与档期", data.price_range + "；" + data.schedule);
  }
  const actions = node("div", undefined, "detail-actions");
  actions.append(action("登录后咨询作者", () => openAuth("登录后咨询手作作者")));
  box.append(actions);
  paginateDetails(box);
  if (!$("#studio-detail").open) $("#studio-detail").showModal();
}

async function openDetail(kind, id) {
  const editorial = preview.find(kind, id);
  if (editorial) {
    showPublicDetail(kind, editorial);
    return;
  }
  if (!requireAccount("登录后查看定制详情", () => openDetail(kind, id)))
    return;
  const data = await read(kind + "/" + id);
  detail = { kind, id };
  const box = $("#detail-content");
  box.replaceChildren();
  $("#detail-title").textContent =
    data.name || data.title || data.user?.display_name || data.snapshot?.title;
  const actions = node("div", undefined, "detail-actions");
  if (kind === "maker") {
    row(box, "擅长风格", data.style);
    row(box, "熟悉的娃体", data.bodies);
    row(box, "制作特点", data.intro);
    row(box, "接单状态", ui.availability[data.availability]);
    row(box, "档期", data.schedule);
    row(box, "参考价格", data.price_range);
    photos(box, data.portfolio.map(work=>work.photo).filter(Boolean), "工作室作品");
    for (const review of data.reviews)
      row(
        box,
        "完成需求反馈 · 合身 " +
          review.fit +
          "/5 · 做工 " +
          review.craft +
          "/5",
        review.text || "已完成评分",
      );
    if (data.user.id === account.user.id)
      actions.append(action("编辑我的工作室", () => openForm("maker", data)));
    else
      actions.append(
        action("向作者咨询", () =>
          openForm("brief", {
            maker_id: data.user.id,
            profile_id: query.get("profile"),
            job_id: query.get("job"),
          }),
        ),
      );
  } else if (kind === "request") {
    renderRequest(box, actions, data);
  }
  box.append(actions);
  paginateDetails(box);
  if (!$("#studio-detail").open) $("#studio-detail").showModal();
}
function renderRequest(box, actions, data) {
  const snapshot = data.snapshot;
  row(box, "当前进度", data.status_label);
  row(
    box,
    "娃娃档案快照",
    snapshot.doll_name + " · " + snapshot.height_cm + "cm",
  );
  const names = Object.fromEntries(
    (account.measurement_fields || []).map((field) => [field.key, field.name]),
  );
  row(
    box,
    "玩家填写的实测尺寸",
    Object.entries(snapshot.measurements_cm)
      .map(([key, value]) => (names[key] || key) + " " + value + "cm")
      .join("，") || "尚未录入",
  );
  row(
    box,
    "补充尺寸 · cm",
    Object.entries(snapshot.extra_sizes)
      .map(
        ([key, value]) =>
          ({ neck: "领围", head: "头围", hand: "手围", foot: "足长" })[key] +
          " " +
          value,
      )
      .join("，"),
  );
  for (const [key, title] of [
    ["notes", "特殊体与档案备注"],
    ["body_type", "娃体型号 / 特殊体补充"],
    ["measurement_date", "实测记录日期"],
    ["required_details", "必须保留的细节"],
    ["acceptable_changes", "可调整部分"],
    ["material", "面料偏好"],
    ["dressing", "穿脱要求"],
    ["budget", "预算"],
    ["needed_by", "期望完成日期"],
  ])
    row(box, title, snapshot[key]);
  photos(box, data.photos);
  if (data.quote) {
    const quote = box;
    for (const [key, title] of [
      ["price", "报价"],
      ["material", "确认面料"],
      ["confirmed_sizes", "确认尺寸与松量"],
      ["schedule", "约定工期"],
      ["terms", "制作与修改约定"],
    ])
      row(quote, title, data.quote[key]);
  }
  for (const item of data.progress) {
    row(
      box,
      ui.stages[item.status] +
        " · " +
        new Date(item.created_at * 1000).toLocaleDateString(),
      item.note || "已更新阶段",
    );
    if (item.photo) photos(box, [item.photo]);
  }
  const base = { id: data.id, revision: data.revision };
  if (!data.mine && ["inquiry", "quoted"].includes(data.status))
    actions.append(action("填写报价与制作方案", () => openForm("quote", base)));
  if (data.mine && data.status === "quoted")
    actions.append(
      action("确认这版方案与报价", async () => {
        await write("request-confirm", base);
        await openDetail("request", data.id);
      }),
    );
  const index = ["accepted", "pattern", "fabric", "sewing"].indexOf(
    data.status,
  );
  if (!data.mine && index >= 0) {
    const status = ["pattern", "fabric", "sewing", "shipped"][index];
    actions.append(
      action("更新为" + ui.stages[status], () =>
        openForm("progress", { ...base, status }),
      ),
    );
  }
  if (data.mine && data.status === "shipped")
    actions.append(
      action("确认收货与完成", async () => {
        await write("request-progress", { ...base, status: "completed" });
        await openDetail("request", data.id);
      }),
    );
  if (data.mine && data.status === "completed")
    actions.append(
      action(data.review ? "编辑评价" : "评价这次定制", () =>
        openForm("review", { ...base, ...data.review }),
      ),
    );
  if (data.mine && ["inquiry", "quoted"].includes(data.status))
    actions.append(
      action("取消这份需求", async () => {
        await write("request-cancel", base);
        await openDetail("request", data.id);
      }),
    );
  if (data.review) row(box, "定制评价", data.review.text || "已完成评分");
}
function paginateDetails(box) {
  const actions = box.querySelector(".detail-actions");
  const children = [...box.children].filter((child) => child !== actions);
  const pages = [];
  for (const child of children) {
    const previous = pages.at(-1);
    if (
      previous &&
      child.classList.contains("detail-row") &&
      previous.children.length === 1 &&
      previous.firstChild.classList.contains("detail-row")
    )
      previous.append(child);
    else {
      const panel = node("div", undefined, "detail-step");
      panel.append(child);
      pages.push(panel);
    }
  }
  if (!pages.length) pages.push(node("div"));
  box.replaceChildren(...pages);
  const footer = node("div", undefined, "editor-footer"),
    count = node("span");
  let page = 0;
  const update = () => {
    pages.forEach((panel, index) => (panel.hidden = index !== page));
    prev.disabled = page === 0;
    next.disabled = page === pages.length - 1;
    count.textContent = page + 1 + " / " + pages.length;
  };
  const prev = action("上一页", () => {
      page--;
      update();
    }),
    next = action("下一页", () => {
      page++;
      update();
    });
  footer.append(prev, count, next);
  if (pages.length > 1) box.append(footer);
  if (actions) box.append(actions);
  update();
}
async function formSources() {
  const makers = await read("makers");
  return {
    profiles: account.profiles.map(item => ({value:item.id,label:item.name})),
    makers: makers.makers
      .filter((item) => item.user.id !== account.user.id)
      .map((item) => ({
        value: item.user.id,
        label:
          item.user.display_name + " · " + ui.availability[item.availability],
      })),
  };
}
async function openForm(kind, initial = {}) {
  if (!ui.forms[kind]) throw Error("找不到这个填写窗口。");
  if (
    !requireAccount(
      kind === "brief"
        ? "登录后带着档案向作者咨询"
        : "登录后分享与编辑自己的内容",
      () => openForm(kind, initial),
    )
  )
    return;
  if (kind === "maker" && !initial.style) {
    try {
      initial = await read("maker/" + account.user.id);
    } catch (error) {
      if (error.status !== 404) throw error;
    }
  }
  const spec = {...ui.forms[kind], fields:ui.forms[kind].fields.filter(field=>field.key!=="works")};
  const sources = await formSources();
  editor = {
    kind,
    spec,
    initial,
    key:
      typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : Date.now().toString(36) +
          "_" +
          Math.random().toString(36).slice(2) +
          Math.random().toString(36).slice(2),
    page: 0,
    controls: [],
    sources,
  };
  $("#editor-title").textContent = spec.title;
  const box = $("#editor-fields");
  box.replaceChildren();
  spec.fields.forEach((field, index) => {
    const label = node("label", field.label),
      input = node(
        field.type === "textarea"
          ? "textarea"
          : field.type === "select" ||
              field.type === "multi" ||
              field.type === "rating"
            ? "select"
            : "input",
      );
    input.id = "field-" + field.key;
    input.name = field.key;
    if (
      field.type === "select" ||
      field.type === "multi" ||
      field.type === "rating"
    ) {
      const options =
        field.type === "rating"
          ? [1, 2, 3, 4, 5].map((value) => ({ value, label: value + " 分" }))
          : field.source
            ? sources[field.source]
            : Object.entries(field.options).map(([value, label]) => ({
                value,
                label,
              }));
      if (field.type !== "multi")
        input.append(
          new Option("请选择", ""),
        );
      for (const item of options)
        input.append(new Option(item.label, item.value));
      if (field.type === "multi") {
        input.multiple = true;
        input.size = 3;
      }
    } else if (["photo", "photos"].includes(field.type)) {
      input.type = "file";
      input.accept = "image/png,image/jpeg,image/webp";
      input.multiple = field.type === "photos";
    } else if (field.type === "switch") input.type = "checkbox";
    else if (field.type !== "textarea")
      input.type = field.type === "rating" ? "number" : field.type;
    const value = initial[field.key] ?? field.value ?? "";
    if (field.type === "switch") input.checked = Boolean(value);
    else if (field.type === "multi")
      for (const option of input.options)
        option.selected = (value || []).map(String).includes(option.value);
    else if (!["photo", "photos"].includes(field.type)) input.value = value;
    if (field.max) input.maxLength = field.max;
    if (field.placeholder) input.placeholder = field.placeholder;
    input.required = !!field.required;
    if (field.type === "number") {
      input.min = ".001";
      input.max = "300";
      input.step = "any";
    }
    if (field.type === "multi") {
      label.append(
        node("small", "最多选择 12 条自己的作品；按住 Ctrl 可多选。"),
      );
    }
    label.append(input);
    if (index % 4 === 0) {
      const panel = node("div", undefined, "editor-step");
      box.append(panel);
    }
    box.lastChild.append(label);
    editor.controls.push({ field, input, index });
  });
  $("#studio-editor .dialog-notice").hidden = true;
  editorPage(0);
  $("#studio-editor").showModal();
}
function editorPage(page) {
  const pages = $("#editor-fields").children;
  editor.page = page;
  [...pages].forEach((panel, index) => (panel.hidden = index !== page));
  $("#editor-prev").hidden = page === 0;
  $("#editor-next").hidden = page === pages.length - 1;
  $("#editor-submit").hidden = page !== pages.length - 1;
  $("#editor-page").textContent = page + 1 + " / " + pages.length;
}
async function readFile(file) {
  if (file.size > 4 * 1024 * 1024) throw Error("每张照片最多 4 MB。");
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(Error("照片无法读取。"));
    r.readAsDataURL(file);
  });
}
$("#studio-form").onsubmit = (event) => {
  event.preventDefault();
  work($("#editor-submit"), async () => {
    const values = { ...editor.initial };
    for (const { field, input, index } of editor.controls) {
      if (!input.checkValidity()) {
        editorPage(Math.floor(index / 4));
        input.reportValidity();
        return;
      }
      if (field.type === "switch") values[field.key] = input.checked;
      else if (field.type === "multi")
        values[field.key] = [...input.selectedOptions].map((option) =>
          Number(option.value),
        );
      else if (["photo", "photos"].includes(field.type)) {
        if (field.type === "photos" && input.files.length > 3)
          throw Error("最多选 3 张照片。");
        if (input.files.length)
          values[field.key] =
            field.type === "photos"
              ? await Promise.all([...input.files].map(readFile))
              : await readFile(input.files[0]);
        else delete values[field.key];
      } else
        values[field.key] =
          field.type === "rating" ? Number(input.value) : input.value;
    }
    const body = ui.payload(editor.kind, values);
    if (editor.kind === "maker") body.works = (editor.initial.portfolio || []).map(work=>work.post_id);
    const result = await write(editor.spec.action, body, editor.key);
    $("#studio-editor").close();
    notice("已保存，新的内容已经收录。");
    if (editor.kind === "brief") {
      await select("requests");
      await openDetail("request", result.id);
     }
    else if (["quote", "progress", "review"].includes(editor.kind))
      await openDetail("request", result.id);
    else await load();
  });
};

for (const button of document.querySelectorAll("[data-close]"))
  button.onclick = () => $("#" + button.dataset.close).close();
for (const control of document.querySelectorAll("[data-section]"))
  control.onclick = (event) => {
    event.preventDefault();
    document.dispatchEvent(new CustomEvent("studio:close-menu"));
    work(control.tagName === "BUTTON" ? control : null, () =>
      select(control.dataset.section, { scroll: true }),
    );
  };
$("#editor-prev").onclick = () => editorPage(editor.page - 1);
$("#editor-next").onclick = () => editorPage(editor.page + 1);
$("#my-workshop").onclick = () =>
  work($("#my-workshop"), () => openForm("maker"));
$("#section-create").onclick = () => work($("#section-create"), () =>
  openForm("brief", {profile_id:query.get("profile"),job_id:query.get("job")}));
$("#studio-more").onclick = () => work($("#studio-more"), () => load(true));
$("#studio-filters").onsubmit = (event) => {
  event.preventDefault();
  work(null, async () => {
    await load();
    toast("已更新筛选结果");
  });
};
$("#reset-filters").onclick = () => {
  $("#studio-filters").reset();
  work(null, async () => {
    await load();
    toast("已清除筛选条件");
  });
};
$("#toggle-filters").onclick = () => {
  const open = document.body.dataset.filtersOpen !== "true";
  document.body.dataset.filtersOpen = String(open);
  $("#toggle-filters").setAttribute("aria-expanded", String(open));
  $("#studio-filters").hidden = !open;
  $("#toggle-filters").textContent = open ? "收起筛选" : "筛选";
};
$("#login-entry").onclick = () =>
  openAuth("使用原网站账号登录，或凭邀请码注册");
$("#header-account").onclick = () =>
  account.user
    ? toast("当前已登录：" + (account.user.display_name || account.user.name) + "。可在首页退出登录。")
    : openAuth("使用原网站账号登录，或凭邀请码注册");
$("#studio-retry").onclick = () => {
  if (retryTask) work($("#studio-retry"), retryTask);
};
for (const button of document.querySelectorAll("[data-auth-mode]"))
  button.onclick = () => setAuthMode(button.dataset.authMode);

function safeNext(value) {
  if (!value || value.startsWith("//")) return null;
  try {
    const url = new URL(value, location.origin);
    return url.origin === location.origin &&
      [
        "/atelier.html",
        "/index.html?login=1",
        "/workbench.html",
        "/index.html",
        "/",
      ].includes(url.pathname)
      ? url
      : null;
  } catch (_) {
    return null;
  }
}
$("#auth-form").onsubmit = async (event) => {
  event.preventDefault();
  if (!$("#auth-form").reportValidity()) return;
  const button = $("#auth-submit");
  if (button.disabled) return;
  const mode = authMode,
    pending = pendingLogin;
  button.disabled = true;
  button.setAttribute("aria-busy", "true");
  button.textContent = mode === "register" ? "正在创建账号…" : "正在登录…";
  $("#auth-error").hidden = true;
  ++sessionEpoch;
  bootController?.abort();
  try {
    account = await api("bootstrap");
    await api("auth/" + mode, {
      ...(mode === "play"
        ? { nickname: $("#auth-username").value.trim() }
        : {}),
      username: $("#auth-username").value.trim(),
      password: $("#auth-password").value,
      invite_code: $("#auth-invite").value,
    });
    account = await api("bootstrap");
    $("#auth-password").value = $("#auth-invite").value = "";
    updateAccount();
    $("#connection-state").hidden = true;
    $("#studio-notice").hidden = true;
    const ownerChanged =
      pending?.ownerId && pending.ownerId !== account.user?.id;
    if (ownerChanged) {
      $("#studio-editor").close();
      $("#studio-detail").close();
      editor = null;
      detail = null;
    }
    await load();
    $("#studio-auth").close();
    pendingLogin = null;
    if (
      !pending?.resume &&
      detail &&
      String(detail.id).startsWith("preview-")
    ) {
      $("#studio-detail").close();
      detail = null;
    }
    toast(
      ownerChanged
        ? "已切换账号，请重新选择自己的档案。"
        : "已登录，欢迎回到小筑。",
    );
    if (!ownerChanged && pending?.resume) await work(null, pending.resume);
    const target = safeNext(query.get("next"));
    if (target && target.pathname !== location.pathname && !pending?.resume)
      location.assign(target.href);
  } catch (error) {
    $("#auth-error").hidden = false;
    $("#auth-error").textContent = error.message;
  } finally {
    button.disabled = false;
    button.removeAttribute("aria-busy");
    setAuthMode(authMode);
  }
};
$("#studio-auth").addEventListener("close", () => {
  $("#auth-password").value = $("#auth-invite").value = "";
  pendingLogin = null;
});

async function initialize() {
  const epoch = ++sessionEpoch;
  bootController?.abort();
  bootController = new AbortController();
  $("#connection-state").hidden = false;
  $("#connection-copy").textContent = "风格示例已就绪，正在连接娃友的小世界…";
  try {
    const data = await api("bootstrap", undefined, undefined, {
      signal: bootController.signal,
    });
    if (epoch !== sessionEpoch) return;
    account = data;
    updateAccount();
    $("#connection-state").hidden = true;
    $("#studio-notice").hidden = true;
    if (account.user && pendingLogin && $("#studio-auth").open) {
      const intent = pendingLogin;
      $("#studio-auth").close();
      pendingLogin = null;
      if (intent.resume) await work(null, intent.resume);
    }
    await select(
      Object.hasOwn(labels,query.get("section")) ? query.get("section") : section,
      { initial: true },
    );
    if (query.get("id"))
      await openDetail(
        {
          dolls: "doll",
          looks: "look",
          makers: "maker",
          requests: "request",
          events: "event",
        }[section],
        query.get("id"),
      );
    if (["brief","maker"].includes(query.get("action"))) {
      await openForm(query.get("action"),{profile_id:query.get("profile"),job_id:query.get("job")});
    }
  } catch (error) {
    if (epoch !== sessionEpoch || error.aborted) return;
    $("#connection-copy").textContent = account.user
      ? "工作室连接暂时中断，请重试加载。"
      : "连接暂时中断，仍可浏览风格示例。";
    if (!account.user) {
      cards = preview.list(section, filters());
      render();
      updateStats();
    }
    notice(error.message, true, initialize);
  }
}
document.body.dataset.filtersOpen = "false";
section = Object.hasOwn(labels,query.get("section")) ? query.get("section") : "makers";
updateAccount();
select(section, { initial: true }).catch((error) =>
  notice(error.message, true, () => load()),
);
initialize();
