/* Optional enhancements: every control works without this file or mouse effects. */
(function () {
  "use strict";
  const match = (query) =>
    window.matchMedia
      ? window.matchMedia(query)
      : { matches: false, addEventListener() {} };
  const reduced = match("(prefers-reduced-motion: reduce)");
  const fine = match("(hover: hover) and (pointer: fine)");
  const header = document.getElementById("studio-header");
  const topButton = document.getElementById("back-to-top");
  const cursor = document.getElementById("studio-cursor");
  const magnetic = document.querySelector(".magnetic-shell");
  const menuRoot = document.getElementById("explore-nav");
  const menu = document.getElementById("explore-menu");
  const toggle = document.getElementById("explore-toggle");
  if (!header || !topButton) return;
  const enabled = () => fine.matches && !reduced.matches;
  const seen = new Set();
  let observer,
    pointerFrame = 0,
    scrollFrame = 0,
    travelFrame = 0;
  let openTimer, closeTimer, hideTimer, tilted, pointerTarget;
  let point = null,
    position = null,
    previousTime = 0;
  let open = false,
    destroyed = false;

  if (menuRoot && menu && toggle) {
  function setMenu(value) {
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
    clearTimeout(hideTimer);
    open = value;
    toggle.setAttribute("aria-expanded", String(value));
    menu.inert = !value;
    menu.setAttribute("aria-hidden", String(!value));
    for (const link of menu.querySelectorAll("a"))
      link.tabIndex = value ? 0 : -1;
    if (value) {
      menu.hidden = false;
      // Paint the initial -8px position before the opacity / transform transition.
      requestAnimationFrame(() => {
        if (open) menu.classList.add("is-open");
      });
    } else {
      menu.classList.remove("is-open");
      hideTimer = setTimeout(
        () => {
          if (!open) menu.hidden = true;
        },
        enabled() ? 200 : 0,
      );
    }
  }
  menuRoot.addEventListener("pointerenter", (event) => {
    if (!enabled() || event.pointerType !== "mouse") return;
    clearTimeout(closeTimer);
    openTimer = setTimeout(() => setMenu(true), 120);
  });
  menuRoot.addEventListener("pointerleave", (event) => {
    if (!enabled() || event.pointerType !== "mouse") return;
    clearTimeout(openTimer);
    closeTimer = setTimeout(() => setMenu(false), 300);
  });
  toggle.addEventListener("click", () => setMenu(!open));
  menuRoot.addEventListener("focusout", () => {
    setTimeout(() => {
      if (!menuRoot.contains(document.activeElement)) setMenu(false);
    }, 0);
  });
  menuRoot.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setMenu(true);
      menu.querySelector("a")?.focus();
    }
    if (event.key === "Escape") {
      event.preventDefault();
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener("pointerdown", (event) => {
    if (!menuRoot.contains(event.target)) setMenu(false);
  });
  document.addEventListener("studio:close-menu", () => setMenu(false));
  }

  function resetTilt() {
    if (!tilted) return;
    tilted.classList.remove("is-tilting");
    for (const name of ["--tilt-x", "--tilt-y", "--tilt-scale"])
      tilted.style.removeProperty(name);
    tilted = null;
  }
  const darkBlocks = [
    ...document.querySelectorAll('[data-spotlight="dark"]'),
  ].filter((element) => {
    const rgb = getComputedStyle(element).backgroundColor.match(/[\d.]+/g);
    const dark =
      rgb &&
      rgb.length >= 3 &&
      Number(rgb[0]) * 0.2126 +
        Number(rgb[1]) * 0.7152 +
        Number(rgb[2]) * 0.0722 <
        80;
    if (dark) element.classList.add("spotlight-ready");
    return dark;
  });

  function pointerTick(time) {
    pointerFrame = 0;
    if (!enabled() || !point || document.hidden) return;
    const delta = previousTime ? Math.min(50, time - previousTime) : 16;
    previousTime = time;
    const gain = 1 - Math.exp(-delta / 45);
    position.x += (point.x - position.x) * gain;
    position.y += (point.y - position.y) * gain;
    const inDialog = Boolean(pointerTarget?.closest("dialog"));
    const editable = Boolean(
      pointerTarget?.closest("input,textarea,select,[contenteditable]"),
    );
    const link = Boolean(pointerTarget?.closest("a,button"));
    document.body.classList.toggle("has-custom-cursor", !inDialog && !editable);
    if (cursor) {
      cursor.classList.toggle("is-link", link);
      cursor.style.opacity = inDialog || editable ? "0" : "1";
      cursor.style.transform =
        "translate3d(" +
        (position.x - 6) +
        "px," +
        (position.y - 6) +
        "px,0) scale(" +
        (link ? 4 : 1) +
        ")";
    }
    if (magnetic) {
      const rect = magnetic.getBoundingClientRect();
      const edgeDistance = Math.hypot(
        Math.max(rect.left - point.x, 0, point.x - rect.right),
        Math.max(rect.top - point.y, 0, point.y - rect.bottom),
      );
      let x = 0,
        y = 0;
      if (!inDialog && edgeDistance <= 80) {
        x = (point.x - rect.left - rect.width / 2) * 0.3;
        y = (point.y - rect.top - rect.height / 2) * 0.3;
        const length = Math.hypot(x, y);
        if (length > 12) {
          x *= 12 / length;
          y *= 12 / length;
        }
      }
      magnetic.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    }
    const tile = inDialog ? null : pointerTarget?.closest(".studio-tile");
    if (tile !== tilted) {
      resetTilt();
      tilted = tile;
    }
    if (tilted) {
      const rect = tilted.getBoundingClientRect();
      const x = Math.max(
        -1,
        Math.min(1, ((point.x - rect.left) / rect.width) * 2 - 1),
      );
      const y = Math.max(
        -1,
        Math.min(1, ((point.y - rect.top) / rect.height) * 2 - 1),
      );
      tilted.classList.add("is-tilting");
      tilted.style.setProperty("--tilt-x", (-y * 8).toFixed(2) + "deg");
      tilted.style.setProperty("--tilt-y", (x * 8).toFixed(2) + "deg");
      tilted.style.setProperty("--tilt-scale", "1.02");
    }
    for (const block of darkBlocks) {
      const rect = block.getBoundingClientRect();
      const inside =
        point.x >= rect.left &&
        point.x <= rect.right &&
        point.y >= rect.top &&
        point.y <= rect.bottom;
      block.style.setProperty("--spot-active", inside ? "1" : "0");
      if (inside) {
        block.style.setProperty("--spot-x", point.x - rect.left + "px");
        block.style.setProperty("--spot-y", point.y - rect.top + "px");
      }
    }
    if (Math.hypot(point.x - position.x, point.y - position.y) > 0.15)
      pointerFrame = requestAnimationFrame(pointerTick);
  }
  function stopPointer() {
    cancelAnimationFrame(pointerFrame);
    pointerFrame = 0;
    point = null;
    position = null;
    previousTime = 0;
    resetTilt();
    document.body.classList.remove("has-custom-cursor");
    if (cursor) cursor.style.opacity = "0";
    if (magnetic) magnetic.style.removeProperty("transform");
    for (const block of darkBlocks)
      block.style.setProperty("--spot-active", "0");
  }
  document.addEventListener(
    "pointermove",
    (event) => {
      if (!enabled() || event.pointerType !== "mouse") {
        stopPointer();
        return;
      }
      pointerTarget = event.target;
      point = { x: event.clientX, y: event.clientY };
      if (!position) position = { ...point };
      if (!pointerFrame) pointerFrame = requestAnimationFrame(pointerTick);
    },
    { passive: true },
  );
  document.addEventListener("pointerleave", stopPointer);
  document.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse") stopPointer();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Tab") stopPointer();
  });
  window.addEventListener("blur", stopPointer);

  function ready(element) {
    element.classList.remove("reveal-pending");
    element.classList.add("reveal-ready");
    if (element.dataset.revealKey) seen.add(element.dataset.revealKey);
    observer?.unobserve(element);
  }
  function observeCards() {
    const wrappers = [...document.querySelectorAll(".tile-reveal")];
    if (!enabled() || !window.IntersectionObserver) {
      wrappers.forEach(ready);
      return;
    }
    if (!observer)
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries)
            if (entry.isIntersecting && entry.intersectionRatio >= 0.15)
              ready(entry.target);
        },
        { threshold: 0.15 },
      );
    observer.disconnect();
    const columns = Math.max(
      1,
      (
        getComputedStyle(document.getElementById("studio-cards"))
          .gridTemplateColumns || ""
      ).split(" ").length,
    );
    wrappers.forEach((element, index) => {
      if (
        seen.has(element.dataset.revealKey) ||
        (!window.scrollY && element.getBoundingClientRect().top < innerHeight)
      ) {
        ready(element);
        return;
      }
      element.style.setProperty(
        "--reveal-delay",
        (index % columns) * 80 + "ms",
      );
      element.classList.add("reveal-pending");
      observer.observe(element);
    });
  }
  document.addEventListener("studio:rendered", observeCards);
  document.addEventListener("focusin", (event) => {
    const wrapper = event.target.closest(".tile-reveal");
    if (wrapper) ready(wrapper);
  });

  function cancelTravel() {
    cancelAnimationFrame(travelFrame);
    travelFrame = 0;
  }
  function smoothTo(target, duration) {
    cancelTravel();
    const max = Math.max(
      0,
      document.documentElement.scrollHeight - innerHeight,
    );
    const end = Math.max(0, Math.min(target, max));
    if (!enabled()) {
      window.scrollTo(0, end);
      return;
    }
    const start = window.scrollY;
    let began;
    function step(now) {
      if (began === undefined) began = now;
      const progress = Math.min(1, (now - began) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      window.scrollTo(0, start + (end - start) * eased);
      travelFrame = progress < 1 ? requestAnimationFrame(step) : 0;
    }
    travelFrame = requestAnimationFrame(step);
  }
  document.addEventListener("studio:navigate", (event) => {
    const target = document.getElementById(event.detail.target);
    if (target)
      smoothTo(
        target.getBoundingClientRect().top + window.scrollY - 80,
        event.detail.duration || 600,
      );
  });
  document.querySelector(".skip-link")?.addEventListener("click", (event) => {
    event.preventDefault();
    const target = document.getElementById("studio-content");
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    smoothTo(target.getBoundingClientRect().top + window.scrollY - 80, 600);
  });
  topButton.addEventListener("click", () => smoothTo(0, 500));
  for (const event of ["wheel", "touchstart", "pointerdown"])
    window.addEventListener(event, cancelTravel, { passive: true });
  window.addEventListener("keydown", (event) => {
    if (
      ["PageUp", "PageDown", "ArrowUp", "ArrowDown", "Home", "End"].includes(
        event.key,
      )
    )
      cancelTravel();
  });
  function scrollTick() {
    scrollFrame = 0;
    header.classList.toggle("is-stuck", window.scrollY > 80);
    const visible = window.scrollY > innerHeight;
    topButton.classList.toggle("is-visible", visible);
    topButton.setAttribute("aria-hidden", String(!visible));
    topButton.tabIndex = visible ? 0 : -1;
    if (!visible && document.activeElement === topButton) {
      const title = document.getElementById("hero-title");
      title.tabIndex = -1;
      title.focus({ preventScroll: true });
    }
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(scrollTick);
    },
    { passive: true },
  );
  window.addEventListener("resize", () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(scrollTick);
  });
  function settingsChanged() {
    stopPointer();
    cancelTravel();
    observer?.disconnect();
    observer = null;
    observeCards();
    document.dispatchEvent(new CustomEvent("studio:close-menu"));
  }
  reduced.addEventListener?.("change", settingsChanged);
  fine.addEventListener?.("change", settingsChanged);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopPointer();
  });
  window.addEventListener("pagehide", () => {
    destroyed = true;
    stopPointer();
    cancelTravel();
    cancelAnimationFrame(scrollFrame);
    observer?.disconnect();
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
    clearTimeout(hideTimer);
  });
  window.addEventListener("pageshow", () => {
    if (destroyed) {
      destroyed = false;
      observeCards();
      scrollTick();
    }
  });
  observeCards();
  scrollTick();
})();
