/* One living home: the original town avatar walks in the same design being edited. */
import Physics from "./world-house-physics.js";
import { createActors } from "./house-actors.js";
export function mountHouseWalk({
  T,
  scene,
  getState,
  showFloor,
  toast,
  interactItem,
}) {
  const bridge = window.DollCottage;
  if (!bridge.house) return null;
  const actors = createActors(T, scene.world),
    self = bridge.house.viewerId;
  let position = { ...bridge.house.position },
    players = bridge.house.players || [],
    graph,
    nav,
    editing = false,
    path = [],
    keys = new Set(),
    analog = null,
    lastSync = 0,
    inflight = null,
    retryPacket = null,
    sequence = 0,
    serial = 0,
    trail = [],
    moving = false,
    action = null,
    down = null,
    dragged = false,
    dead = false,
    lastY = position.y;
  const clone = (v) => JSON.parse(JSON.stringify(v));
  const tools = document.createElement("nav");
  tools.id = "house-life-tools";
  tools.setAttribute("aria-label", "家里的活动");
  const edit = document.createElement("button"),
    use = document.createElement("button"),
    up = document.createElement("button"),
    back = document.createElement("button");
  edit.textContent = "装修这个家";
  use.textContent = "走近家具后互动";
  up.textContent = "沿楼梯上楼";
  back.textContent = "下楼";
  tools.append(edit, use, up, back);
  document.body.append(tools);
  edit.hidden = bridge.readonly;
  const hint = document.createElement("p");
  hint.id = "house-walk-hint";
  hint.setAttribute("role", "status");
  document.body.append(hint);
  const stick = document.createElement("div");
  stick.id = "house-stick";
  stick.setAttribute("role", "group");
  stick.setAttribute("aria-label", "角色移动摇杆");
  stick.innerHTML = '<span aria-hidden="true">✦</span>';
  document.body.append(stick);
  let stickId = null,
    stickRect;
  function blocked() {
    return (
      dead ||
      document.hidden ||
      bridge.active === false ||
      editing ||
      !document.querySelector("#modal.hidden") ||
      !document.querySelector("#cloud-pet-panel[hidden]") ||
      !document.querySelector("#cloud-album-panel[hidden]")
    );
  }
  function rebuild() {
    if (nav === scene.nav) return;
    nav = scene.nav;
    graph = Physics.build(getState(), bridge.specs);
    if (!graph.stand(position)) {
      const safe =
        graph.nearest(
          position,
          Math.min(position.level, getState().levels.length - 1),
        ) || graph.nearest({ ...position, level: 0 });
      if (safe) {
        position = { ...safe, direction: "down" };
        trail = [];
        path = [];
      }
    }
  }
  function record() {
    const p = clone(position),
      last = trail.at(-1)?.p;
    if (last && Physics.distance(last, p) < 0.075 && last.level === p.level)
      return;
    const id = ++serial;
    if (trail.length > 1) {
      const a = trail.at(-2).p,
        b = trail.at(-1).p,
        u = [b.x - a.x, b.y - a.y, b.z - a.z],
        v = [p.x - b.x, p.y - b.y, p.z - b.z],
        cross = Math.hypot(
          u[1] * v[2] - u[2] * v[1],
          u[2] * v[0] - u[0] * v[2],
          u[0] * v[1] - u[1] * v[0],
        );
      if (
        a.level === b.level &&
        b.level === p.level &&
        cross < 1e-7 &&
        u.reduce((n, x, i) => n + x * v[i], 0) >= 0 &&
        Physics.distance(a, p) < 2
      ) {
        trail[trail.length - 1] = { id, p };
        return;
      }
    }
    if (trail.length < 4096) trail.push({ id, p });
  }

  function floor(level, reset = false) {
    const old = getState().activeLevel;
    if (level !== old || getState().viewMode !== "edit" || reset)
      showFloor(level, reset);
  }
  function setEditing(value) {
    if (value && bridge.readonly) return;
    editing = value;
    path = [];
    keys.clear();
    analog = null;
    action = null;
    document.body.classList.toggle("house-walking", !value);
    edit.textContent = value ? "完成装修，继续走动" : "装修这个家";
    if (!value) {
      document.body.classList.remove("catalog-open");
      rebuild();
      floor(position.level, true);
      lastY = position.y;
      scene.controls.target.y = position.y + 0.6;
      scene.camera.position.y = position.y + 13.1;
    } else {
      floor(position.level);
      document.body.classList.add("catalog-open");
    }
    bridge.walking = !value;
    scene.controls.mouseButtons.LEFT = value ? null : T.MOUSE.PAN;
    scene.controls.touches.ONE = value ? T.TOUCH.ROTATE : T.TOUCH.PAN;
  }
  edit.onclick = async () => {
    if (editing && bridge.beforeWalk) {
      edit.disabled = true;
      const ok = await bridge.beforeWalk();
      edit.disabled = false;
      if (!ok) {
        toast("修改尚未同步，请先保存或导出草稿。");
        return;
      }
    }
    setEditing(!editing);
  };
  function route(target, then, quiet = false) {
    rebuild();
    const next = graph.route(position, target);
    if (!next) {
      if (!quiet) toast("这里暂时走不到，请留出通道，并检查楼梯上下两端。");
      return false;
    }
    path = next.map((p) => ({ ...p }));
    action = then || null;
    keys.clear();
    return true;
  }
  function goFloor(level) {
    rebuild();
    if (level < 0 || level >= getState().levels.length) {
      toast(level < 0 ? "已经在一楼了。" : "还没有这一层，可以在装修中扩建。");
      return;
    }
    const ends = graph.stairs.flatMap((s) =>
      s.path.filter(
        (p) =>
          (p.level === level && p === s.path.at(-1)) ||
          (p.level === level && p === s.path[0]),
      ),
    );
    for (const target of ends) if (route(target, null, true)) return;
    toast("暂时找不到通向这一层的路线，请检查楼梯与落脚处是否畅通。");
  }
  up.onclick = () => goFloor(position.level + 1);
  back.onclick = () => goFloor(position.level - 1);
  function nearby() {
    const state = getState(),
      items = state.levels[position.level]?.items || [];
    return items
      .filter(
        (i) =>
          [
            "wardrobe",
            "desk",
            "mailbox",
            "bookshelf",
            "sewing",
            "stairs",
            "catfood",
          ].includes(i.type) || bridge.specs[i.type]?.interact,
      )
      .map((i) => ({ i, d: Math.hypot(i.x - position.x, i.z - position.z) }))
      .sort((a, b) => a.d - b.d)
      .find((p) => p.d < 1.6);
  }
  function itemAction(item) {
    if (item.type === "stairs") {
      goFloor(position.level + 1);
      return;
    }
    interactItem(item);
  }
  use.onclick = () => {
    const near = nearby();
    if (near) itemAction(near.i);
    else toast("先走近衣柜、书桌或楼梯吧。");
  };
  function click(e) {
    if (blocked() || dragged) return;
    rebuild();
    const hit = scene
      .screenRay(e.clientX, e.clientY)
      .intersectObject(actors.group, true)
      .find((h) => {
        let n = h.object;
        while (n && !n.userData.userId) n = n.parent;
        return n && n.userData.userId !== self;
      });
    if (hit) {
      let n = hit.object;
      while (n && !n.userData.userId) n = n.parent;
      bridge.action?.("person", n.userData.userId);
      return;
    }
    if (scene.pickCat(e.clientX, e.clientY)) {
      bridge.action?.("pet");
      return;
    }
    const pick = scene.pick(e.clientX, e.clientY),
      item = pick && getState().items.find((i) => i.id === pick.id);
    if (item) {
      if (item.type === "stairs") {
        goFloor(position.level + 1);
        return;
      }
      const options = [...graph.nodes.values()]
        .filter((p) => p.level === position.level)
        .sort(
          (a, b) =>
            Math.hypot(a.x - item.x, a.z - item.z) -
            Math.hypot(b.x - item.x, b.z - item.z),
        );
      for (const p of options.slice(0, 12))
        if (route(p, () => itemAction(item))) return;
      return;
    }
    const p = scene.floorPoint(
      e.clientX,
      e.clientY,
      graph.bases[position.level] + 0.045,
    );
    if (p && graph.stand({ ...p, level: position.level }))
      route({ ...p, level: position.level });
  }
  const scenePointers = new Set();
  scene.canvas.addEventListener("pointerdown", (e) => {
    if (editing || e.button !== 0) return;
    scenePointers.add(e.pointerId);
    if (scenePointers.size > 1) {
      down = null;
      dragged = true;
      return;
    }
    down = { x: e.clientX, y: e.clientY, id: e.pointerId };
    dragged = false;
  });
  scene.canvas.addEventListener("pointermove", (e) => {
    if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 7)
      dragged = true;
  });
  scene.canvas.addEventListener("pointerup", (e) => {
    if (scenePointers.size === 1 && down?.id === e.pointerId) click(e);
    scenePointers.delete(e.pointerId);
    down = null;
  });
  scene.canvas.addEventListener("pointercancel", (e) => {
    scenePointers.delete(e.pointerId);
    down = null;
  });
  document.addEventListener(
    "click",
    (e) => {
      if (editing) return;
      const b = e.target.closest(
        "#floor-rail [data-level],#floor-rail [data-add-level],#floor-rail [data-view]",
      );
      if (!b) return;
      e.stopImmediatePropagation();
      if (b.hasAttribute("data-level")) goFloor(+b.dataset.level);
      else if (b.hasAttribute("data-add-level")) setEditing(true);
      else if (b.dataset.view === "edit") setEditing(true);
      else toast("行走模式会跟随你所在楼层；装修时可查看整栋外观。");
    },
    true,
  );
  const vectors = {
    KeyW: [0, -1],
    ArrowUp: [0, -1],
    KeyS: [0, 1],
    ArrowDown: [0, 1],
    KeyA: [-1, 0],
    ArrowLeft: [-1, 0],
    KeyD: [1, 0],
    ArrowRight: [1, 0],
  };
  document.addEventListener(
    "keydown",
    (e) => {
      if (
        editing ||
        /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)
      )
        return;
      if (vectors[e.code]) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (!blocked()) {
          keys.add(e.code);
          path = [];
          action = null;
        }
      } else if (["KeyE", "PageUp", "PageDown", "Space"].includes(e.code)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (!e.repeat && !blocked())
          (e.code === "PageUp"
            ? up
            : e.code === "PageDown"
              ? back
              : use
          ).click();
      }
    },
    true,
  );
  document.addEventListener("keyup", (e) => keys.delete(e.code), true);
  const release = () => {
    keys.clear();
    analog = null;
    stickId = null;
    stick.firstElementChild.style.transform = "";
    path = [];
    down = null;
  };
  window.addEventListener("blur", release);
  document.addEventListener("visibilitychange", release);
  stick.addEventListener("pointerdown", (e) => {
    if (stickId !== null || blocked()) return;
    e.preventDefault();
    stickId = e.pointerId;
    stickRect = stick.getBoundingClientRect();
    stick.setPointerCapture(e.pointerId);
    path = [];
    moveStick(e);
  });
  function moveStick(e) {
    if (e.pointerId !== stickId) return;
    const x = e.clientX - stickRect.left - stickRect.width / 2,
      y = e.clientY - stickRect.top - stickRect.height / 2,
      d = Math.hypot(x, y),
      r = stickRect.width * 0.32,
      n = d ? Math.min(r, d) / d : 0;
    analog = d < 7 ? null : { x: (x * n) / r, y: (y * n) / r };
    stick.firstElementChild.style.transform = `translate(${x * n}px,${y * n}px)`;
  }
  stick.addEventListener("pointermove", moveStick);
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"])
    stick.addEventListener(type, (e) => {
      if (e.pointerId === stickId) release();
    });
  function input() {
    let x = analog?.x || 0,
      y = analog?.y || 0;
    if (!analog)
      for (const key of keys) {
        x += vectors[key][0];
        y += vectors[key][1];
      }
    const len = Math.hypot(x, y);
    if (!len) return null;
    x /= Math.max(1, len);
    y /= Math.max(1, len);
    const dx = scene.camera.position.x - scene.controls.target.x,
      dz = scene.camera.position.z - scene.controls.target.z,
      d = Math.hypot(dx, dz);
    return {
      x: (dz * x + dx * y) / d,
      z: (-dx * x + dz * y) / d,
      speed: Math.min(1, len),
    };
  }
  async function sync() {
    if (inflight || dead || !bridge.syncHouse) return;
    const packet = retryPacket?.body || {
      sequence: ++sequence,
      trail: trail.slice(0, 180).map((t) => t.p),
      direction: position.direction || "down",
      moving,
    };
    const last =
      retryPacket?.last ?? (trail[Math.min(180, trail.length) - 1]?.id || 0);
    retryPacket = { body: packet, last };
    inflight = packet;
    try {
      const result = await bridge.syncHouse(packet);
      players = result.players;
      retryPacket = null;
      if (result.corrected && result.position) {
        position = { ...result.position };
        path = [];
        trail = [];
        const heightChange=position.y-lastY;
        scene.camera.position.y+=heightChange;
        scene.controls.target.y+=heightChange;
        lastY = position.y;
        floor(position.level);
      } else trail = trail.filter((t) => t.id > last);
      hint.textContent = "";
    } catch (e) {
      hint.textContent = "当前离线，走动仍然顺畅；联网后同步。";
      if (e.status === 401 || e.status === 403) {
        dead = true;
        release();
        bridge.action?.("kicked");
      }
    } finally {
      inflight = null;
    }
  }
  function tick(dt, now) {
    if (dead) return;
    rebuild();
    if (blocked()) {
      keys.clear();
      analog = null;
      moving = false;
    } else {
      let remaining =
        Math.min(0.06, dt) * (path.some((p) => p.stairs) ? 1.65 : 2.25);
      moving = false;
      if (path.length) {
        while (remaining > 0 && path.length) {
          const target = path[0],
            distance = Physics.distance(position, target);
          if (distance < 0.01) {
            position = { ...target, direction: position.direction };
            path.shift();
            continue;
          }
          const f = Math.min(1, remaining / distance),
            old = { ...position };
          position = {
            x: position.x + (target.x - position.x) * f,
            y: position.y + (target.y - position.y) * f,
            z: position.z + (target.z - position.z) * f,
            level: f === 1 ? target.level : position.level,
            direction: position.direction,
          };
          remaining -= distance * f;
          moving = true;
          face(old);
          record();
        }
        if (!path.length && action) {
          const f = action;
          action = null;
          f();
        }
      } else {
        const v = input();
        if (v) {
          const from = { ...position };
          let candidate = {
            ...position,
            x: position.x + v.x * remaining,
            z: position.z + v.z * remaining,
          };
          if (graph.segment(position, candidate)) position = candidate;
          else {
            candidate = { ...position, x: position.x + v.x * remaining };
            if (graph.segment(position, candidate)) position = candidate;
            candidate = { ...position, z: position.z + v.z * remaining };
            if (graph.segment(position, candidate)) position = candidate;
          }
          moving = Physics.distance(from, position) > 0.001;
          if (moving) {
            face(from);
            record();
          }
          for (const stair of graph.stairs) {
            const ascending = position.level === stair.from,
              end = ascending ? stair.path[0] : stair.path.at(-1),
              other = ascending ? stair.path.at(-1) : stair.path[0];
            if (
              position.level === end.level &&
              Physics.distance(position, end) < 0.6
            ) {
              const dx = other.x - end.x,
                dz = other.z - end.z,
                d = Math.hypot(dx, dz);
              if ((dx * v.x + dz * v.z) / d > 0.6) {
                path = (ascending ? stair.path : [...stair.path].reverse()).map(
                  (p) => ({ ...p }),
                );
                break;
              }
            }
          }
        }
      }
      floor(position.level);
      const dy = position.y - lastY;
      scene.camera.position.y += dy;
      scene.controls.target.y += dy;
      lastY = position.y;
    }
    const near = nearby();
    use.disabled = !near || blocked();
    use.textContent = near
      ? {
          wardrobe: "打开衣柜",
          desk: "开始设计",
          mailbox: "看看信箱",
          bookshelf: "查看相册",
          stairs: "沿楼梯上楼",
          catfood: "给猫咪添饭",
        }[near.i.type] || "E · " + bridge.specs[near.i.type].name
      : "走近家具后互动";
    up.disabled = position.level >= getState().levels.length - 1 || blocked();
    back.disabled = position.level === 0 || blocked();
    const me = players.find((p) => p.user.id === self) || bridge.house.player;
    actors.update(
      [
        ...players.filter((p) => p.user.id !== self),
        { ...me, house_position: { ...position, moving } },
      ],
      self,
      dt,
      editing ? getState().activeLevel : position.level,
    );
    if (now - lastSync > 800) {
      lastSync = now;
      sync();
    }
  }
  function face(old) {
    const dx = position.x - old.x,
      dz = position.z - old.z;
    position.direction =
      Math.abs(dx) > Math.abs(dz)
        ? dx > 0
          ? "right"
          : "left"
        : dz > 0
          ? "down"
          : "up";
  }
  rebuild();
  setEditing(false);
  floor(position.level, true);
  return {
    tick,
    setEditing,
    goFloor,
    position: () => ({ ...position }),
    clear() {
      dead = true;
      release();
      actors.dispose();
    },
    editing: () => editing,
  };
}
