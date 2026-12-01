/* Cozy house residents. Three.js is supplied by the existing Cottage renderer. */
const OUTFITS = {
  rose: "#ac7288",
  sage: "#809780",
  sky: "#8ba7b0",
  honey: "#b59465",
  cream: "#c2ac92",
};
const HAIR = { brown: "#816555", black: "#4b4550", cream: "#dfcda4" };
const SKIN = { peach: "#f5d6bd", tan: "#cda17e", cocoa: "#98735c" };
const VIEW = { down: "front", up: "back", left: "left", right: "right" };
const TURN = { down: 0, up: Math.PI, left: -Math.PI / 2, right: Math.PI / 2 };
const MAX_TEXTURES = 48,
  MAX_LOADING = 4,
  SPRITE_HEIGHT = 1.36;
const positive = (value) => typeof value === "number" && Number.isFinite(value);
const safeName = (value) =>
  Array.from(String(value || "旅行者"))
    .slice(0, 16)
    .join("");
const wrap = (angle) => Math.atan2(Math.sin(angle), Math.cos(angle));

/**
 * @param {object} T Existing Three.js namespace; no engine or CDN is imported here.
 * @param {object} sceneWorld Existing Three Scene or Group.
 * @returns {{update:Function,clear:Function,dispose:Function,group:object}}
 */
export function createActors(T, sceneWorld) {
  const group = new T.Group();
  group.name = "dollfit-house-actors";
  group.userData.houseActors = true;
  sceneWorld.add(group);
  const actors = new Map(),
    geometries = new Map(),
    textures = new Map(),
    inflight = new Set(),
    queue = [];
  const disposedTextures = new WeakSet();
  const vertexMaterial = new T.MeshStandardMaterial({
    color: "#ffffff",
    roughness: 1,
    metalness: 0,
    vertexColors: true,
  });
  const shadowMaterial = new T.MeshBasicMaterial({
    color: "#465449",
    transparent: true,
    opacity: 0.15,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const sphere = new T.SphereGeometry(1, 16, 12),
    cylinder = new T.CylinderGeometry(1, 1, 1, 12),
    circle = new T.CircleGeometry(0.24, 32);
  const mouth = new T.TorusGeometry(0.025, 0.003, 5, 14, Math.PI);
  let clock = 0,
    epoch = 0,
    disposed = false,
    lastSelf,
    wantedTextures = new Set();
  const loader =
    typeof T.TextureLoader === "function" ? new T.TextureLoader() : null;
  if (loader?.setCrossOrigin) loader.setCrossOrigin("anonymous");

  function merged(key, parts) {
    if (geometries.has(key)) return geometries.get(key);
    const positions = [],
      normals = [],
      colors = [];
    for (const part of parts) {
      const q = new T.Quaternion().setFromEuler(
        new T.Euler(...(part.rotation || [0, 0, 0])),
      );
      const matrix = new T.Matrix4().compose(
        new T.Vector3(...part.position),
        q,
        new T.Vector3(...part.scale),
      );
      const temporary = (
        part.geometry.index
          ? part.geometry.toNonIndexed()
          : part.geometry.clone()
      ).applyMatrix4(matrix);
      const p = temporary.getAttribute("position"),
        n = temporary.getAttribute("normal"),
        color = new T.Color(part.color);
      for (let i = 0; i < p.count; i++) {
        positions.push(p.getX(i), p.getY(i), p.getZ(i));
        normals.push(n.getX(i), n.getY(i), n.getZ(i));
        colors.push(color.r, color.g, color.b);
      }
      temporary.dispose();
    }
    const geometry = new T.BufferGeometry();
    geometry.setAttribute(
      "position",
      new T.Float32BufferAttribute(positions, 3),
    );
    geometry.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
    geometry.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    geometry.computeBoundingSphere();
    geometries.set(key, geometry);
    return geometry;
  }
  const ellipsoid = (position, scale, color) => ({
    geometry: sphere,
    position,
    scale,
    color,
  });
  function fallback(player) {
    const outfit = OUTFITS[player.outfit] || OUTFITS.rose,
      hair = HAIR[player.hair] || HAIR.brown,
      skin = SKIN[player.skin] || SKIN.peach;
    const rig = new T.Group();
    rig.name = "resident-geometry";
    const pieces = [
      ellipsoid([0, 0.66, 0], [0.195, 0.25, 0.14], outfit),
      ellipsoid([0, 0.46, 0.005], [0.2, 0.1, 0.15], outfit),
      ellipsoid([0, 1.035, -0.025], [0.246, 0.239, 0.21], hair),
      ellipsoid([0, 1.015, 0.043], [0.218, 0.218, 0.204], skin),
      ellipsoid([0, 1.18, 0.13], [0.217, 0.071, 0.11], hair),
      ellipsoid([-0.208, 1.02, 0.016], [0.045, 0.061, 0.045], skin),
      ellipsoid([0.208, 1.02, 0.016], [0.045, 0.061, 0.045], skin),
      ellipsoid([-0.075, 1.045, 0.239], [0.018, 0.027, 0.012], "#504945"),
      ellipsoid([0.075, 1.045, 0.239], [0.018, 0.027, 0.012], "#504945"),
      ellipsoid([-0.081, 1.055, 0.251], [0.005, 0.007, 0.004], "#fff9eb"),
      ellipsoid([0.069, 1.055, 0.251], [0.005, 0.007, 0.004], "#fff9eb"),
      ellipsoid([-0.119, 0.993, 0.226], [0.029, 0.012, 0.009], "#e7b6ac"),
      ellipsoid([0.119, 0.993, 0.226], [0.029, 0.012, 0.009], "#e7b6ac"),
      {
        geometry: mouth,
        position: [0, 0.978, 0.248],
        scale: [1, 1, 1],
        rotation: [0, 0, Math.PI],
        color: "#a2756a",
      },
      ellipsoid([0, 0.815, 0.139], [0.042, 0.045, 0.02], "#e9d8bd"),
    ];
    const body = new T.Mesh(
      merged("body:" + outfit + ":" + hair + ":" + skin, pieces),
      vertexMaterial,
    );
    body.castShadow = true;
    body.receiveShadow = true;
    rig.add(body);
    const arms = [],
      legs = [];
    for (const side of [-1, 1]) {
      const arm = new T.Group();
      arm.position.set(side * 0.247, 0.785, 0);
      arm.rotation.z = side * 0.09;
      const armMesh = new T.Mesh(
        merged("arm:" + outfit + ":" + skin, [
          {
            geometry: cylinder,
            position: [0, -0.093, 0],
            scale: [0.048, 0.186, 0.048],
            color: outfit,
          },
          ellipsoid([0, -0.213, 0], [0.043, 0.08, 0.043], skin),
          ellipsoid([0, -0.267, 0.002], [0.051, 0.059, 0.047], skin),
        ]),
        vertexMaterial,
      );
      armMesh.castShadow = true;
      arm.add(armMesh);
      rig.add(arm);
      arms.push(arm);
      const leg = new T.Group();
      leg.position.set(side * 0.087, 0.395, 0);
      const legMesh = new T.Mesh(
        merged("leg:" + outfit + ":" + skin, [
          {
            geometry: cylinder,
            position: [0, -0.124, 0],
            scale: [0.052, 0.248, 0.052],
            color: skin,
          },
          ellipsoid([0, -0.329, 0.033], [0.075, 0.055, 0.107], "#806c61"),
        ]),
        vertexMaterial,
      );
      legMesh.castShadow = true;
      leg.add(legMesh);
      rig.add(leg);
      legs.push(leg);
    }
    return { rig, arms, legs };
  }
  function disposeTexture(texture) {
    if (texture && !disposedTextures.has(texture)) {
      disposedTextures.add(texture);
      texture.dispose();
    }
  }
  function cleanLabel(actor) {
    if (!actor.label) return;
    actor.root.remove(actor.label);
    disposeTexture(actor.label.material.map);
    actor.label.material.dispose();
    actor.label = null;
  }
  function label(actor, name) {
    actor.root.userData.displayName = name;
    if (actor.name === name) return;
    actor.name = name;
    cleanLabel(actor);
    if (
      typeof document === "undefined" ||
      typeof T.CanvasTexture !== "function"
    )
      return;
    const c = document.createElement("canvas"),
      ctx = c.getContext("2d");
    if (!ctx) return;
    c.width = 512;
    c.height = 88;
    ctx.font = "600 35px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const text =
      Array.from(name).slice(0, 12).join("") +
      (Array.from(name).length > 12 ? "…" : "");
    const width = Math.min(492, ctx.measureText(text).width + 36),
      left = (512 - width) / 2;
    ctx.fillStyle = "rgba(255,253,245,.94)";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(left, 12, width, 64, 22);
    else ctx.rect(left, 12, width, 64);
    ctx.fill();
    ctx.fillStyle = "#53604f";
    ctx.fillText(text, 256, 45, 470);
    const texture = new T.CanvasTexture(c);
    texture.colorSpace = T.SRGBColorSpace;
    const material = new T.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      toneMapped: false,
    });
    actor.label = new T.Sprite(material);
    actor.label.name = "resident-name";
    actor.label.position.y = 1.43;
    actor.label.scale.set(1.7, 0.292, 1);
    actor.root.add(actor.label);
  }
  function add(id, player, position) {
    const root = new T.Group();
    root.name = "house-resident:" + id;
    root.userData.actorId = id;
    root.userData.userId = id;
    root.position.set(position.x, position.y, position.z);
    const shape = fallback(player);
    root.add(shape.rig);
    const material = new T.SpriteMaterial({
      transparent: true,
      alphaTest: 0.025,
      depthWrite: false,
      depthTest: true,
      toneMapped: false,
    });
    const sprite = new T.Sprite(material);
    sprite.name = "resident-ai-view";
    sprite.center.set(0.5, 0);
    sprite.scale.set(SPRITE_HEIGHT * 0.8, SPRITE_HEIGHT, 1);
    sprite.position.y = -SPRITE_HEIGHT / 32;
    sprite.visible = false;
    root.add(sprite);
    const shadow = new T.Mesh(circle, shadowMaterial);
    shadow.name = "resident-shadow";
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.008;
    root.add(shadow);
    const actor = {
      id,
      root,
      ...shape,
      sprite,
      shadow,
      name: null,
      look: [player.outfit, player.hair, player.skin].join(":"),
      imageJob: "",
      imageURL: "",
      phase: 0,
      gait: 0,
      angle: TURN.down,
      target: position,
      player,
    };
    group.add(root);
    actors.set(id, actor);
    label(actor, safeName(player.user?.display_name));
    return actor;
  }
  function remove(actor) {
    group.remove(actor.root);
    cleanLabel(actor);
    actor.sprite.material.map = null;
    actor.sprite.material.dispose();
    actors.delete(actor.id);
  }
  function avatarURL(player, view) {
    const value = player.avatar_images?.[view];
    if (typeof value !== "string") return "";
    const match = value.match(
      /^\/api\/social\/world\/avatar-media\/([a-f0-9]{32})\/([a-f0-9]{32})\/(front|left|back|right)$/,
    );
    return match && match[1] === player.user.id && match[3] === view
      ? value
      : "";
  }
  function protectedTextures() {
    return wantedTextures;
  }
  function roomForTexture() {
    if (textures.size < MAX_TEXTURES) return true;
    const used = protectedTextures(),
      candidates = [...textures.values()]
        .filter((e) => !used.has(e.url) && e.status !== "loading")
        .sort((a, b) => a.touched - b.touched);
    const victim = candidates[0];
    if (!victim) return false;
    textures.delete(victim.url);
    for (const a of actors.values())
      if (a.imageURL === victim.url) {
        a.imageURL = "";
        a.sprite.material.map = null;
        a.sprite.visible = false;
        a.rig.visible = true;
      }
    disposeTexture(victim.texture);
    disposeTexture(victim.pendingTexture);
    return true;
  }
  function pump() {
    while (!disposed && inflight.size < MAX_LOADING && queue.length) {
      const entry = queue.shift();
      if (textures.get(entry.url) !== entry || entry.epoch !== epoch) continue;
      entry.status = "loading";
      inflight.add(entry);
      const finish = () => {
        inflight.delete(entry);
        pump();
      };
      try {
        entry.pendingTexture = loader.load(
          entry.url,
          (texture) => {
            if (
              disposed ||
              entry.epoch !== epoch ||
              textures.get(entry.url) !== entry
            ) {
              disposeTexture(texture);
              finish();
              return;
            }
            texture.colorSpace = T.SRGBColorSpace;
            texture.minFilter = T.LinearFilter;
            texture.magFilter = T.LinearFilter;
            texture.generateMipmaps = false;
            entry.texture = texture;
            entry.status = "ready";
            entry.touched = clock;
            finish();
          },
          undefined,
          () => {
            disposeTexture(entry.pendingTexture);
            entry.status = "failed";
            entry.retry = clock + 30;
            finish();
          },
        );
        if (entry.status === "failed" || entry.epoch !== epoch || disposed)
          disposeTexture(entry.pendingTexture);
      } catch (_) {
        entry.status = "failed";
        entry.retry = clock + 30;
        finish();
      }
    }
  }
  function textureFor(url) {
    if (!loader || !url) return null;
    let entry = textures.get(url);
    if (entry) {
      entry.touched = clock;
      if (entry.status === "ready") return entry.texture;
      if (entry.status !== "failed" || clock < entry.retry) return null;
      textures.delete(url);
    }
    if (!roomForTexture()) return null;
    entry = {
      url,
      epoch,
      status: "queued",
      touched: clock,
      texture: null,
      pendingTexture: null,
    };
    textures.set(url, entry);
    queue.push(entry);
    pump();
    return entry.status === "ready" ? entry.texture : null;
  }
  function appearance(actor, player, direction, visible) {
    const look = [player.outfit, player.hair, player.skin].join(":");
    if (actor.look !== look) {
      actor.root.remove(actor.rig);
      const shape = fallback(player);
      Object.assign(actor, shape);
      actor.root.add(actor.rig);
      actor.look = look;
    }
    const views = ["front", "left", "back", "right"].map((view) =>
        avatarURL(player, view),
      ),
      job = views.join("|");
    if (job !== actor.imageJob) {
      actor.imageJob = job;
      actor.imageURL = "";
      actor.sprite.material.map = null;
      actor.sprite.visible = false;
    }
    const url = avatarURL(player, VIEW[direction] || "front"),
      texture = visible && wantedTextures.has(url) ? textureFor(url) : null;
    if (texture) {
      actor.sprite.material.map = texture;
      actor.sprite.material.needsUpdate = true;
      actor.imageURL = url;
      const im = texture.image;
      if (im?.width && im?.height)
        actor.sprite.scale.x = (SPRITE_HEIGHT * im.width) / im.height;
    }
    actor.sprite.visible = !!actor.sprite.material.map;
    actor.rig.visible = !actor.sprite.visible;
    label(actor, safeName(player.user?.display_name));
  }
  function normalize(player) {
    const p = player?.house_position;
    if (
      !player?.user?.id ||
      !p ||
      !positive(p.x) ||
      !positive(p.y) ||
      !positive(p.z) ||
      Math.abs(p.x) > 256 ||
      Math.abs(p.z) > 256 ||
      p.y < -16 ||
      p.y > 64
    )
      return null;
    const direction = VIEW[p.direction]
      ? p.direction
      : VIEW[player.direction]
        ? player.direction
        : "down";
    return {
      x: p.x,
      y: p.y,
      z: p.z,
      level: Number.isInteger(p.level) ? p.level : 0,
      direction,
      moving: !!p.moving,
    };
  }
  function update(players, selfId, dt = 1 / 60, visibleFloor = null) {
    if (disposed) return;
    if (lastSelf !== undefined && lastSelf !== selfId) clear();
    lastSelf = selfId;
    dt = positive(dt) ? Math.min(0.1, Math.max(0, dt)) : 1 / 60;
    clock += dt;
    const seen = new Set(),
      oneFloor = Number.isInteger(visibleFloor) && visibleFloor >= 0;
    const residents = (Array.isArray(players) ? players : [])
      .map((player) => ({ player, p: normalize(player) }))
      .filter((a) => a.p);
    const self = residents.find((a) => String(a.player.user.id) === selfId)?.p;
    const distance = (a) =>
      self ? Math.hypot(a.p.x - self.x, a.p.z - self.z) : 0;
    residents.sort(
      (a, b) =>
        Number(String(b.player.user.id) === selfId) -
          Number(String(a.player.user.id) === selfId) ||
        distance(a) - distance(b),
    );
    wantedTextures = new Set();
    for (const { player, p } of residents) {
      if (oneFloor && p.level !== visibleFloor) continue;
      const url = avatarURL(player, VIEW[p.direction]);
      if (url && wantedTextures.size < MAX_TEXTURES) wantedTextures.add(url);
    }
    for (const { player, p } of residents) {
      const id = String(player.user.id);
      if (seen.has(id)) continue;
      seen.add(id);
      let actor = actors.get(id);
      if (!actor) actor = add(id, player, p);
      const root = actor.root,
        remote = id !== selfId,
        dist = Math.hypot(
          root.position.x - p.x,
          root.position.y - p.y,
          root.position.z - p.z,
        );
      const changedFloor = actor.target.level !== p.level;
      actor.target = p;
      actor.player = player;
      root.visible = !oneFloor || p.level === visibleFloor;
      root.userData.level = p.level;
      root.userData.self = !remote;
      if (
        !remote ||
        dist > 3.5 ||
        (changedFloor && Math.abs(root.position.y - p.y) > 2.5)
      )
        root.position.set(p.x, p.y, p.z);
      else
        root.position.lerp(
          new T.Vector3(p.x, p.y, p.z),
          1 - Math.exp(-12 * dt),
        );
      appearance(actor, player, p.direction, root.visible);
      const moving = p.moving || (remote && dist > 0.045);
      actor.gait += (Number(moving) - actor.gait) * (1 - Math.exp(-15 * dt));
      actor.phase += dt * (moving ? 10 : 2);
      const step = Math.sin(actor.phase),
        bob = Math.abs(Math.sin(actor.phase)) * actor.gait * 0.018;
      actor.angle +=
        wrap(TURN[p.direction] - actor.angle) * (1 - Math.exp(-18 * dt));
      actor.rig.rotation.y = actor.angle;
      actor.rig.position.y = bob;
      for (let i = 0; i < 2; i++) {
        const side = i === 0 ? 1 : -1;
        actor.arms[i].rotation.x = step * side * 0.3 * actor.gait;
        actor.legs[i].rotation.x = -step * side * 0.34 * actor.gait;
      }
      actor.sprite.position.y = -SPRITE_HEIGHT / 32 + bob;
      actor.sprite.material.rotation = step * actor.gait * 0.013;
      root.userData.moving = moving;
    }
    for (const actor of [...actors.values()])
      if (!seen.has(actor.id)) remove(actor);
  }
  function clear() {
    epoch++;
    for (const actor of [...actors.values()]) remove(actor);
    for (const entry of textures.values()) {
      disposeTexture(entry.texture);
      disposeTexture(entry.pendingTexture);
    }
    textures.clear();
    queue.length = 0;
    inflight.clear();
    wantedTextures.clear();
  }
  function dispose() {
    if (disposed) return;
    clear();
    disposed = true;
    sceneWorld.remove(group);
    for (const g of geometries.values()) g.dispose();
    geometries.clear();
    sphere.dispose();
    cylinder.dispose();
    circle.dispose();
    mouth.dispose();
    vertexMaterial.dispose();
    shadowMaterial.dispose();
  }
  return { update, clear, dispose, group };
}
