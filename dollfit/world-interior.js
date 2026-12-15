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
  function paintedSize(type,geometry) {
    const ref=geometry.reference;
    const base=ref.items.find(i=>i.type===type);
    if(!base)return null;
    const outline=ref.outlines[base.id],k=geometry.u/ref.unit;
    return [0,1].map(axis=>{
      const v=outline.map(p=>p[axis]);return (Math.max(...v)-Math.min(...v))*k;
    });
  }
  function furniture(ctx, i, geometry, images, x, y, lift, width, depth) {
    if(["rose","tulip","iris","daisy"].includes(i.type) && typeof TownFlowers!=="undefined"){
      const s=geometry.u*5;
      TownFlowers.draw(ctx,i.type,8,x-s/2,y-s,s,true);
      return {left:x-s/2,top:y-s,right:x+s/2,bottom:y};
    }
    const appearance = i.rotation >= 2 && Atlas.frames[i.type+"-back"] ? i.type+"-back" : i.type;
    const frame = Atlas.frames[appearance];
    if (!frame) return null;
    const spec = Room.catalog[i.type], u = geometry.u;
    const floor = !spec.height, wall = spec.mount === "wall", small = spec.small;
    const factor=small?2.5:wall?2.2:1.68;
    const maxWidth=u*(width+depth)*factor*.83;
    const maxHeight=u*(floor?(width+depth)*.78:spec.height*factor+(width+depth)*.36);
    const front=Atlas.frames[i.type];
    const scale=Math.min(maxWidth/front[3],maxHeight/front[4]);
    const [w,h]=paintedSize(i.type,geometry)||[front[3]*scale,front[4]*scale];
    const left=x-w/2, top=y-(floor?h/2:h)+u*(floor||wall?0:(width+depth)*.21)-lift*u;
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
  function mask(ctx,art) {
    ctx.translate(art.left,art.top);
    ctx.scale(art.scale,art.scale);
    ctx.clip(new Path2D("M10 316 Q3 295 54 264 L416 25 Q453 -1 489 28 L589 88 L588 37 L628 21 L686 43 L687 147 L844 248 Q878 272 857 302 L842 297 L842 523 L848 526 L844 552 L405 807 L329 770 L301 791 L200 747 L200 720 L13 637 L11 574 L26 561 L27 457 L15 443 L20 418 L31 411 L31 320 Q12 332 10 316 Z"));
    ctx.scale(1/art.scale,1/art.scale);
    ctx.translate(-art.left,-art.top);
  }
  function shell(ctx, layout, g, images) {
    const original = images?.get(url("room-original")), clean = images?.get(url("room-clean"));
    if (!original || (g.garden && !clean)) return false;
    const art = artwork(g), {items,outlines} = g.reference;
    // Mask the paper outside the roof and porch, leaving the interior in
    // its original pixel coordinates for hit testing and layering.
    if(g.garden && clean && !layout.items.some(i=>hasOriginal(i,g))){
      ctx.save();
      mask(ctx,art);
      imageAt(ctx,clean,art);
      ctx.restore();
      g.redraw=new Set();
      return true;
    }
    if (g.garden) {
      ctx.save();
      mask(ctx,art);
      imageAt(ctx,original,art);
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
    ctx.save(); if(g.garden)mask(ctx,art);
    for (const outline of g.reference.foreground) imageAt(ctx,image,art,outline);
    ctx.restore();
  }
  return { required, shell, furniture, originalFurniture, foreground, thumbnail };
});
