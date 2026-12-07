/* MOSS & LIGHT artwork adapter: all movement still uses the shared grid. */
(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(
      require("./world-room"),
      require("./mosslight-art"),
      require("./world-felt-buildings"),
      require("./world-felt-actors"),
      require("./world-interior"),
    );
  else root.DollTownArt = factory(root.DollRoom, root.MosslightArt, root.DollFeltBuildings, root.DollFeltActors, root.DollTownInterior);
})(typeof window === "object" ? window : this, function (Room, A, Buildings, Actors, Interior) {
  const meta = A || {},
    url = (v) => (typeof v === "string" ? v : v?.url);
  function required(s, custom) {
    if (s.room === "city") return [Buildings?.url, Actors?.url, url(meta.sceneryAtlas)].filter(Boolean);
    const l =
      custom ||
      s.visiting?.room_layout ||
      s.home?.room_layout ||
      Room.initial();
    return [
      ...new Set([
        Actors?.url,
        Interior.url,
        ...l.items.map((i) => url(meta.atlases?.[i.tone])),
      ]),
    ].filter(Boolean);
  }
  function blit(ctx, img, f, x, y, u, height = 0) {
    if (!img || !f || !f.unit) return null;
    const scale = u / f.unit,
      w = f.w || f.width || img.width,
      h = f.h || f.height || img.height,
      left = x - f.originX * scale,
      top = y - f.originY * scale - height * u * Math.sqrt(1.5);
    ctx.drawImage(
      img,
      f.x || 0,
      f.y || 0,
      w,
      h,
      left,
      top,
      w * scale,
      h * scale,
    );
    const b = f.bounds;
    return b
      ? {
          left: left + b.x * scale,
          top: top + b.y * scale,
          right: left + (b.x + b.w) * scale,
          bottom: top + (b.y + b.h) * scale,
        }
      : { left, top, right: left + w * scale, bottom: top + h * scale };
  }
  function support(l, i) {
    if (!Room.catalog[i.type].small) return null;
    const x = i.x + 0.5,
      y = i.y + 0.5;
    return l.items
      .filter((p) => {
        const [w, h] = Room.dimensions(p);
        return (
          p.id !== i.id &&
          Room.catalog[p.type].surface &&
          x >= p.x &&
          x < p.x + w &&
          y >= p.y &&
          y < p.y + h
        );
      })
      .sort(
        (a, b) => Room.catalog[b.type].surface - Room.catalog[a.type].surface,
      )[0];
  }
  function furniture(ctx, i, l, g, images) {
    const [w, h] = Room.dimensions(i),
      wall = Room.catalog[i.type].mount === "wall",
      p = support(l, i),
      height = wall ? 3.4 : p ? Room.catalog[p.type].surface : 0;
    let anchorX = wall && i.x === 1 && i.y !== 1 ? 1.16 : i.x + w / 2,
      anchorY = wall && i.y === 1 ? 1.16 : i.y + h / 2;
    if (p) {
      const [pw, ph] = Room.dimensions(p),
        cx = p.x + pw / 2,
        cy = p.y + ph / 2;
      anchorX = Math.max(cx - pw * 0.23, Math.min(cx + pw * 0.23, anchorX));
      anchorY = Math.max(cy - ph * 0.12, Math.min(cy + ph * 0.12, anchorY));
    }
    const [x, y] = g.project(anchorX, anchorY);
    if (i.type === "rug" && i.tone === "cream") {
      const width = (w+h)*g.u*.94, height = width*.49;
      const left = x-width/2, top = y-height/2;
      if (Interior.sprite(ctx,images,"rug",left,top,width,height))
        return { left, top, right:left+width, bottom:top+height };
    }
    const f = meta.frames?.[i.type]?.[i.rotation],
      img = images?.get(url(meta.atlases?.[i.tone]));
    if (!f || !img) return null;
    if (!wall && Room.catalog[i.type].height > 0)
      contactShadow(
        ctx,
        x,
        y - height * g.u * Math.sqrt(1.5),
        (w + h) * g.u * 0.32,
        (w + h) * g.u * 0.12,
      );
    const bounds = blit(ctx, img, f, x, y, g.u, height);
    if (i.type === "desk") {
      const workX = i.x+w*.72, workY = i.y+h*.38;
      const covered = l.items.some(item => Room.catalog[item.type].small &&
        Math.abs(item.x+.5-workX)<.85 && Math.abs(item.y+.5-workY)<.7);
      if (!covered) {
        const [a,b] = g.project(workX,workY,Room.catalog.desk.surface*Math.sqrt(1.5));
        Interior.sprite(ctx,images,"sewing",a-g.u*.82,b-g.u*1.56,g.u*1.65,g.u*1.56);
      }
    }
    return bounds;
  }
  function scenery(ctx, key, g, x, y, images, scale = 1) {
    const f = meta.sceneryFrames?.[key],
      img = images?.get(url(meta.sceneryAtlas));
    if (!f || !img) return null;
    const ground = g.project(x, y),
      size = key.startsWith("house") ? 4 : key.startsWith("tree") ? 1.6 : 0.5;
    contactShadow(
      ctx,
      ...ground,
      g.u * size * scale,
      g.u * size * 0.35 * scale,
    );
    return blit(ctx, img, f, ...g.project(x, y), g.u * scale);
  }
  function sprite(ctx, atlas, key, images, x, y, size, fitWidth, stride = 0) {
    const frame = atlas?.frames[key], image = images?.get(atlas?.url);
    if (!frame || !image) return null;
    const [sx,sy,sw,sh] = frame;
    const scale = size / (fitWidth ? sw : sh);
    const width = sw * scale, height = sh * scale;
    const left = x - width / 2, top = y - height;
    if (stride) {
      // Animate the cloth and feet independently from the body so the feet lift
      // while the world position remains the stable ground anchor.
      const legs = Math.max(1, Math.round(sh * 0.18));
      const half = Math.floor(sw / 2);
      ctx.drawImage(image,sx,sy,sw,sh-legs,left,top,width,(sh-legs)*scale);
      ctx.drawImage(image,sx,sy+sh-legs,half,legs,left+stride,top+(sh-legs)*scale-Math.max(0,stride),half*scale,legs*scale);
      ctx.drawImage(image,sx+half,sy+sh-legs,sw-half,legs,left+half*scale-stride,top+(sh-legs)*scale-Math.max(0,-stride),(sw-half)*scale,legs*scale);
    } else ctx.drawImage(image,sx,sy,sw,sh,left,top,width,height);
    return { left, top, right:left+width, bottom:y };
  }
  function felt(ctx,key,g,x,y,images,width) {
    const [sx,sy] = g.project(x,y);
    if (images?.has(Buildings?.url)) contactShadow(ctx,sx,sy+g.u*.9,g.u*width*.48,g.u*width*.18);
    return sprite(ctx,Buildings,key,images,sx,sy+g.u*1.25,width*g.u,true);
  }
  function actor(ctx,key,images,x,y,height,stride=0) {
    return sprite(ctx,Actors,key,images,x,y,height,false,stride);
  }
  function contactShadow(ctx, x, y, rx, ry) {
    if (!ctx.createRadialGradient) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(Math.max(0.1, rx), Math.max(0.1, ry));
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    gradient.addColorStop(0, "rgba(65,73,48,.18)");
    gradient.addColorStop(1, "rgba(65,73,48,0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function thumbnail(type) {
    const f = meta.frames?.[type]?.[0],
      src = url(meta.atlases?.cream);
    if (!f || !src) return null;
    const b = f.bounds || { x: 0, y: 0, w: f.w || 192, h: f.h || 192 },
      scale = Math.min(72 / b.w, 72 / b.h);
    return {
      src,
      width: (meta.atlasWidth || 1536) * scale,
      height: (meta.atlasHeight || 3456) * scale,
      left: -(f.x + b.x) * scale + (72 - b.w * scale) / 2,
      top: -(f.y + b.y) * scale + (72 - b.h * scale) / 2,
    };
  }
  return {
    required,
    blit,
    support,
    furniture,
    shell: Interior.shell,
    scenery,
    felt,
    actor,
    thumbnail,
    metadata: meta,
  };
});
