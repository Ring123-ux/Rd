/* Painted 2D surfaces follow the same isometric grid as the room editor. */
(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(require("./world-room"), require("./world-illustration-data"));
  else root.DollTownInterior = factory(root.DollRoom, root.DollIllustrationArt);
})(typeof window === "object" ? window : this, function (Room, Atlas) {
  const url = name => "/assets/town-illustration/" + name + ".webp";
  function drawSprite(ctx, images, key, left, top, width, height, flip = false) {
    const frame = Atlas.frames[key];
    const image = frame && images?.get(url(frame[0]));
    if (!image) return false;
    const [file,x,y,w,h] = frame;
    const scaleX = image.width / Atlas.sizes[file][0];
    const scaleY = image.height / Atlas.sizes[file][1];
    if (flip) {
      ctx.save();
      ctx.translate(left + width, top);
      ctx.scale(-1,1);
    }
    ctx.drawImage(image,x*scaleX,y*scaleY,w*scaleX,h*scaleY,flip ? 0 : left,flip ? 0 : top,width,height);
    if (flip) ctx.restore();
    return true;
  }
  function furniture(ctx, i, geometry, images, x, y, lift, width, depth) {
    const appearance = i.rotation >= 2 && Atlas.frames[i.type+"-back"] ? i.type+"-back" : i.type;
    const frame = Atlas.frames[appearance];
    if (!frame) return null;
    const spec = Room.catalog[i.type], u = geometry.u;
    const floor = !spec.height, wall = spec.mount === "wall", small = spec.small;
    const maxWidth = u * (wall ? width * .96 : small ? 1.4 : (width+depth) * .79);
    const maxHeight = u * (floor ? (width+depth)*.4 : wall ? 1.92 : spec.height+(width+depth)*.22);
    const scale = Math.min(maxWidth/frame[3],maxHeight/frame[4]);
    const w = frame[3]*scale, h = frame[4]*scale;
    const left = x-w/2, top = y-(floor ? h/2 : h)+u*(floor || wall ? 0 : depth*.16)-lift*u;
    const drawn = drawSprite(ctx,images,appearance,left,top,w,h,i.rotation%2===1);
    return drawn ? { left, top, right:left+w, bottom:top+h } : null;
  }
  function thumbnail(type) {
    const [file,x,y,w,h] = Atlas.frames[type] || [];
    if (!file) return null;
    const scale = 72 / Math.max(w,h);
    return { src:url(file), width:Atlas.sizes[file][0]*scale,height:Atlas.sizes[file][1]*scale,
      left:(72-w*scale)/2-x*scale,top:(72-h*scale)/2-y*scale };
  }
  function required(items) {
    return [url("room-original"), url("room-clean"), ...new Set(items.flatMap(item => {
      const front = Atlas.frames[item.type], back = Atlas.frames[item.type+"-back"];
      return [front, ...(back && item.rotation >= 2 ? [back] : [])].filter(Boolean).map(f=>url(f[0]));
    }))];
  }
  const walls = {sage:"#73833e38",rose:"#c56b8036",sky:"#738cb34a"};
  const floors = {walnut:"#4e2c2350",ivory:"#fff4d157",honey:"#f2bb4650",tile:"#dcd5b969",terracotta:"#b2574050"};
  function hasOriginal(item, g) {
    const original = g.reference.items.find(entry => entry.id === item.id);
    return original && !g.redraw?.has(item.id) && ["type","x","y","rotation","tone"].every(key => original[key] === item[key]);
  }
  function artwork(g) {
    const scale = g.u / g.reference.unit;
    const [px,py] = g.reference.origin;
    const [w,h] = g.reference.size;
    return { left:g.ox-px*scale, top:g.oy-py*scale, width:w*scale, height:h*scale, scale };
  }
  function polygon(ctx, outline, art) {
    ctx.beginPath();
    outline.forEach(([x,y], index) => {
      const a=art.left+x*art.scale, b=art.top+y*art.scale;
      if (index) ctx.lineTo(a,b);
      else ctx.moveTo(a,b);
    });
    ctx.closePath();
  }
  function imageAt(ctx, image, art, outline) {
    if (outline) {
      ctx.save();
      polygon(ctx,outline,art);
      ctx.clip();
    }
    ctx.drawImage(image,art.left,art.top,art.width,art.height);
    if (outline) ctx.restore();
  }
  function tint(ctx, art, outline, color) {
    if (!color) return;
    polygon(ctx,outline,art);
    ctx.fillStyle=color;
    ctx.fill();
  }
  function shell(ctx, layout, g, images) {
    const original = images?.get(url("room-original")), clean = images?.get(url("room-clean"));
    if (!original) return false;
    const art = artwork(g), {items,outlines} = g.reference;
    // Mask the paper outside the roof and porch, leaving the interior in
    // its original pixel coordinates for hit testing and layering.
    if (g.garden) {
      ctx.save();
      ctx.translate(art.left,art.top);
      ctx.scale(art.scale,art.scale);
      ctx.clip(new Path2D("M5 312 Q9 283 56 257 L416 23 Q452 -3 488 24 L586 79 L586 35 L624 20 L689 42 L693 144 L851 253 Q879 279 858 304 L846 301 L844 482 L851 503 L845 545 L410 810 L338 768 L303 793 L198 751 L198 720 L10 639 L9 596 L19 565 L28 552 L24 460 L11 445 L19 418 L26 412 L27 324 Q10 335 5 312 Z"));
      ctx.drawImage(original,0,0,874,818);
      ctx.restore();
    } else imageAt(ctx,original,art);
    // Some painted objects overlap, e.g. the table is visible inside the rug.
    // Switch that group to separate sprites when any of its parts is moved.
    g.redraw = new Set();
    if (clean) {
      const changed = new Set(items.filter(base => {
        const saved = layout.items.find(item=>item.id===base.id);
        return !saved || !hasOriginal(saved,g);
      }).map(base=>base.id));
      for (const group of [["default-5","default-6","reference-table"],
        ["default-3","reference-stool"],["default-0","default-15","default-17"]]) {
        if (group.some(id=>changed.has(id))) for (const id of group) g.redraw.add(id);
      }
      for (const base of items) {
        const saved = layout.items.find(item => item.id === base.id);
        if (!saved || !hasOriginal(saved,g)) imageAt(ctx,clean,art,outlines[base.id]);
      }
    }
    tint(ctx,art,[[49,328],[449,73],[454,298],[47,553]],walls[layout.wall]);
    tint(ctx,art,[[455,73],[816,288],[821,516],[454,298]],walls[layout.wall]);
    tint(ctx,art,[[455,299],[835,516],[409,770],[26,568]],floors[layout.floor]);
    return true;
  }
  function originalFurniture(ctx,item,g,images) {
    const original = g.reference.items.find(entry => entry.id === item.id);
    if (!original || !["type","x","y","rotation","tone"].every(k=>original[k]===item[k])) return null;
    const image=images?.get(url("room-original"));
    if (!image) return null;
    const outline=g.reference.outlines[item.id], art=artwork(g);
    const xs=outline.map(point=>point[0]), ys=outline.map(point=>point[1]);
    const box = {left:art.left+Math.min(...xs)*art.scale, top:art.top+Math.min(...ys)*art.scale,
      right:art.left+Math.max(...xs)*art.scale, bottom:art.top+Math.max(...ys)*art.scale};
    if (g.redraw?.has(item.id)) {
      // Keep the dimensions of the surrounding furniture as it switches layers.
      drawSprite(ctx,images,item.type,box.left,box.top,box.right-box.left,box.bottom-box.top);
    } else imageAt(ctx,image,art,outline);
    return box;
  }
  function foreground(ctx,g,images) {
    const image = images?.get(url("room-original"));
    if (!image) return;
    const art = artwork(g);
    for (const outline of g.reference.foreground) imageAt(ctx,image,art,outline);
  }
  return { required, shell, furniture, originalFurniture, foreground, thumbnail };
});
