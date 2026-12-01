/* Compact horizontal decoration controls; source callbacks remain the authority. */
(function (root) {
  "use strict";
  const $ = (s) => document.querySelector(s),
    lanes = new WeakSet();
  let engine = null,
    head,
    mode,
    filter,
    back,
    search,
    searchToggle,
    fold,
    prev,
    next,
    utilities,
    utilityScroll,
    finish,
    lastWalking = null,
    lastInspecting = false;
  const reduced = () =>
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const isWalking = () => document.body.classList.contains("house-walking");
  const activePanel = () =>
    document.querySelector(".panel-tabs [data-panel].active")?.dataset.panel ||
    "furniture";
  const visible = (el) => el && !el.hidden && !el.classList.contains("hidden");
  function currentLane() {
    if (visible($("#inspector"))) return $("#inspector");
    const panel = activePanel();
    if (panel === "furniture") return $("#catalog-grid");
    return $(
      "#" +
        (panel === "build" ? "build" : "house") +
        "-pane>section:not([hidden])",
    );
  }
  function advance(el, amount) {
    if (!el) return;
    const distance = amount * Math.max(160, el.clientWidth * 0.7);
    if (typeof el.scrollBy === "function")
      el.scrollBy({ left: distance, behavior: reduced() ? "auto" : "smooth" });
    else el.scrollLeft += distance;
  }
  function setFolded(value) {
    document.body.classList.toggle("decor-folded", value);
    fold?.setAttribute("aria-expanded", String(!value));
    if (fold) {
      fold.textContent = value ? "展开" : "收起";
      fold.setAttribute(
        "aria-label",
        value ? "展开装修选项" : "收起装修选项，扩大视野",
      );
    }
  }
  function lane(el) {
    if (!el || lanes.has(el)) return;
    el.classList.add("decor-lane");
    lanes.add(el);
    el.tabIndex = 0;
    el.setAttribute(
      "aria-label",
      el.id === "catalog-grid"
        ? "家具横向列表，可左右滑动"
        : "装修选项横向列表，可左右滑动",
    );
    let pointer = null,
      dragged = false,
      ignoreUntil = 0;
    el.addEventListener(
      "pointerdown",
      (e) => {
        if (e.button !== 0 || e.target.closest("input,select,textarea")) return;
        e.stopImmediatePropagation();
        pointer = {
          id: e.pointerId,
          x: e.clientX,
          y: e.clientY,
          left: el.scrollLeft,
          type: e.pointerType,
        };
        dragged = false;
      },
      true,
    );
    el.addEventListener(
      "pointermove",
      (e) => {
        if (!pointer || e.pointerId !== pointer.id) return;
        const dx = e.clientX - pointer.x;
        if (Math.hypot(dx, e.clientY - pointer.y) > 6) dragged = true;
        if (dragged && pointer.type === "mouse") {
          el.setPointerCapture?.(e.pointerId);
          el.scrollLeft = pointer.left - dx;
          e.preventDefault();
        }
        e.stopPropagation();
      },
      true,
    );
    function release(e) {
      if (pointer?.id !== e.pointerId) return;
      if (dragged) ignoreUntil = Date.now() + 180;
      pointer = null;
    }
    for (const event of ["pointerup", "pointercancel", "lostpointercapture"])
      el.addEventListener(event, release, true);
    el.addEventListener(
      "click",
      (e) => {
        if (Date.now() < ignoreUntil) {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
      },
      true,
    );
    el.addEventListener(
      "wheel",
      (e) => {
        if (e.ctrlKey || e.metaKey || el.scrollWidth <= el.clientWidth) return;
        const raw =
            Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY,
          scale =
            e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientWidth : 1;
        el.scrollLeft += raw * scale;
        e.preventDefault();
        e.stopPropagation();
      },
      { passive: false },
    );
    el.addEventListener("keydown", (e) => {
      if (e.target.closest("input,select,textarea")) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        advance(el, e.key === "ArrowRight" ? 1 : -1);
        e.preventDefault();
        e.stopPropagation();
      }
      if (e.key === "Home" || e.key === "End") {
        el.scrollLeft = e.key === "Home" ? 0 : el.scrollWidth;
        e.preventDefault();
        e.stopPropagation();
      }
    });
  }
  function options(select, buttons) {
    const values = buttons.map((b) => b.textContent.trim());
    if (JSON.stringify(values) !== select.dataset.values) {
      select.replaceChildren(
        ...values.map((label, i) => {
          const o = document.createElement("option");
          o.value = String(i);
          o.textContent = label;
          return o;
        }),
      );
      select.dataset.values = JSON.stringify(values);
    }
    const at = buttons.findIndex(
      (b) =>
        b.classList.contains("active") ||
        b.getAttribute("aria-pressed") === "true",
    );
    if (at >= 0) select.value = String(at);
  }
  function filterButtons() {
    const panel = activePanel();
    return [
      ...document.querySelectorAll(
        panel === "furniture"
          ? "#categories>button"
          : panel === "build"
            ? "#build-pane>.cottage-build-tabs>button"
            : "#house-pane>.cottage-house-tabs>button",
      ),
    ];
  }
  function create() {
    const panel = $("#catalog-panel");
    if (!panel) return;
    head = document.createElement("div");
    head.id = "decor-strip-head";
    mode = document.createElement("select");
    mode.id = "decor-mode";
    mode.setAttribute("aria-label", "装修类型");
    for (const [value, label] of [
      ["furniture", "家具"],
      ["build", "建造"],
      ["house", "整栋"],
    ]) {
      const o = document.createElement("option");
      o.value = value;
      o.textContent = label;
      mode.append(o);
    }
    mode.onchange = () => {
      engine?.deselect?.();
      document
        .querySelector('.panel-tabs [data-panel="' + mode.value + '"]')
        ?.click();
      setFolded(false);
      refresh();
    };
    filter = document.createElement("select");
    filter.id = "decor-filter";
    filter.setAttribute("aria-label", "装修选项分类");
    filter.onchange = () => {
      filterButtons()[+filter.value]?.click();
      setFolded(false);
      refresh();
    };
    back = document.createElement("button");
    back.id = "decor-back";
    back.textContent = "返回列表";
    back.onclick = () => {
      if (engine?.deselect) engine.deselect();
      else $("#inspector")?.classList.add("hidden");
      refresh();
    };
    searchToggle = document.createElement("button");
    searchToggle.id = "decor-search-toggle";
    searchToggle.textContent = "⌕";
    searchToggle.setAttribute("aria-label", "搜索家具");
    searchToggle.onclick = () => {
      const show = !document.body.classList.contains("decor-searching");
      document.body.classList.toggle("decor-searching", show);
      searchToggle.setAttribute("aria-expanded", String(show));
      if (show) {
        setFolded(false);
        search?.focus();
      }
    };
    const row = $(".search-box");
    if (row) {
      row.id = "decor-search";
      search = row.querySelector("input");
    }
    prev = document.createElement("button");
    prev.className = "decor-scroll-arrow";
    prev.textContent = "‹";
    prev.setAttribute("aria-label", "向左浏览装修选项");
    prev.onclick = () => {
      setFolded(false);
      advance(currentLane(), -1);
    };
    next = document.createElement("button");
    next.className = "decor-scroll-arrow";
    next.textContent = "›";
    next.setAttribute("aria-label", "向右浏览装修选项");
    next.onclick = () => {
      setFolded(false);
      advance(currentLane(), 1);
    };
    fold = document.createElement("button");
    fold.id = "decor-fold";
    fold.onclick = () =>
      setFolded(!document.body.classList.contains("decor-folded"));
    head.append(mode, filter, back, searchToggle, prev, next, fold);
    panel.prepend(head);
    if (row) panel.append(row);
    utilities = document.createElement("nav");
    utilities.id = "decor-utilities";
    utilities.setAttribute("aria-label", "装修快捷工具");
    // Reuse the real mode button so its asynchronous save guard stays intact.
    finish = $("#house-life-tools>button") || document.createElement("button");
    finish.id = "decor-finish";
    finish.textContent = "完成装修";
    finish.hidden = !engine.walk;
    utilityScroll = document.createElement("div");
    utilityScroll.id = "decor-tools-scroll";
    utilities.append(finish, utilityScroll);
    document.body.append(utilities);
    lane(utilityScroll);
    for (const selector of [".left-rail", ".tool-dock"])
      if ($(selector)) utilityScroll.append($(selector));
    panel.addEventListener("click", (e) => {
      if (e.defaultPrevented) return;
      if (e.target.closest("[data-item],[data-build],[data-floor]"))
        queueMicrotask(() => setFolded(true));
    });
    setFolded(false);
  }
  function refresh() {
    if (!engine) return;
    if (!head) create();
    if (!head) return;
    const walking = isWalking();
    const finishLabel = walking ? "装修这个家" : "完成装修";
    if (finish.textContent !== finishLabel) finish.textContent = finishLabel;
    if (lastWalking !== walking) {
      if (lastWalking !== null && !walking) setFolded(false);
      lastWalking = walking;
    }
    const life = $("#house-life-tools");
    if (engine.walk && life) {
      const target = walking ? life : utilities;
      if (finish.parentElement !== target) target.prepend(finish);
    }
    const rail = $("#floor-rail");
    if (rail) {
      const target = walking ? document.body : utilityScroll;
      if (rail.parentElement !== target) target.append(rail);
    }
    const inspecting = visible($("#inspector"));
    if (inspecting && !lastInspecting) setFolded(false);
    lastInspecting = !!inspecting;
    if (document.body.classList.contains("decor-inspecting") !== !!inspecting)
      document.body.classList.toggle("decor-inspecting", !!inspecting);
    back.hidden = !inspecting;
    filter.hidden = !!inspecting;
    const panel = activePanel();
    mode.value = panel;
    options(filter, filterButtons());
    searchToggle.hidden = panel !== "furniture" || !!inspecting;
    if (
      (panel !== "furniture" || inspecting) &&
      document.body.classList.contains("decor-searching")
    )
      document.body.classList.remove("decor-searching");
    lane($("#catalog-grid"));
    lane($("#inspector"));
    for (const group of document.querySelectorAll(
      "#build-pane>section,#house-pane>section",
    ))
      lane(group);
    const style = $("#house-pane>section");
    if (style && !style.querySelector(".decor-presets-card")) {
      const b = document.createElement("button");
      b.className = "decor-presets-card";
      b.dataset.houseAction = "presets";
      b.textContent = "⌂ 选择房型";
      style.prepend(b);
    }
    const slots = $(".save-slots"),
      actions = $(".save-actions");
    if (slots && actions?.children.length) {
      slots.prepend(...actions.children);
    }
    for (const choices of document.querySelectorAll(
      ".new-presets,.template-grid,.save-slots",
    )) {
      lane(choices);
      choices.querySelectorAll("[hidden]").forEach((e) => (e.hidden = false));
    }
  }
  root.DollDecorStrip = {
    mount(api) {
      engine = api;
      document.body.classList.add("decor-strip-on");
      refresh();
      let queued = false;
      new MutationObserver(() => {
        if (queued) return;
        queued = true;
        queueMicrotask(() => {
          queued = false;
          refresh();
        });
      }).observe(document.body, {
        attributes: true,
        subtree: true,
        attributeFilter: ["class"],
      });
    },
    refresh,
  };
})(window);
