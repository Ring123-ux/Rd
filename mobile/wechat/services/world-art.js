/* MOSS & LIGHT artwork adapter: all movement still uses the shared grid. */
(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(
      require("./world-room"),
      require("./world-felt-actors"),
      require("./world-interior"),
    );
  else root.DollTownArt = factory(root.DollRoom, root.DollFeltActors, root.DollTownInterior);
})(typeof window === "object" ? window : this, function (Room, Actors, Interior) {
  const streetUrl = "/assets/town-illustration/street.webp";
  function required(s, custom) {
    if (s.room === "city") return [streetUrl];
    if (s.room.startsWith("place:")) return [Actors?.url].filter(Boolean);
    const l =
      custom ||
      s.visiting?.room_layout ||
      s.home?.room_layout ||
      Room.initial();
    return [Actors?.url, ...Interior.required(l.items)].filter(Boolean);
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
    const original = Interior.originalFurniture(ctx,i,g,images);
    if (original) return original;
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
    if (!wall && Room.catalog[i.type].height > 0)
      contactShadow(ctx,x,y-height*g.u,(w+h)*g.u*.34,(w+h)*g.u*.14);
    return Interior.furniture(ctx,i,g,images,x,y,height*Math.sqrt(1.5),w,h);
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
  return {
    streetUrl,
    required,
    support,
    furniture,
    shell: Interior.shell,
    foreground: Interior.foreground,
    actor,
    thumbnail: Interior.thumbnail,
    held: Interior.held,
  };
});
