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
  // The four cardinal views have their own turnarounds. A profile is
  // reflected left/right, never rotated flat on the screen.
  function view(item){
    const type=item.type, angle=Room.heading(item);
    const edge=angle===0?"-front":angle===4?"-rear":"-profile";
    if(angle%2===0 && Atlas.frames[type+edge]){
      return {key:type+edge,flip:angle===2,angle};
    }
    const back=angle===3||angle===5;
    if(back && !Atlas.frames[type+"-back"] && Atlas.frames[type+"-rear"])
      return {key:type+"-rear",flip:Room.baseType(type)==="sofa"?angle===3:angle===5,angle};
    return {key:back&&Atlas.frames[type+"-back"]?type+"-back":type,flip:!!(item.rotation%2),angle};
  }
  // Paint an upright elevation on the room's floor plane. The direction
  // sprite provides front/back occlusion. Within it project the remaining
  // yaw about the base centre, keeping vertical edges vertical.
  const baseline={wardrobe:-.21,bookcase:.222,desk:.19,sofa:-.212,bed:-.03,
    nightstand:.15,armchair:-.15,console:.18,table:.18,kitchen:.15,piano:.18,fridge:.15,basin:.16};
  function projection(item){
    const degrees=Room.degrees(item), heading=Room.heading(item);
    const delta=(degrees-heading*45+540)%360-180;
    const sign=heading===1||heading===5?1:-1;
    const diagonal=heading%2===1;
    let correction=0;
    const base=Room.baseType(item.type);
    if(diagonal && baseline[base]!=null){
      const slope=sign>0?.408:.454;
      correction=sign*(base==="bed"?.024:slope-Math.abs(baseline[base]));
    }
    const a=delta*Math.PI/180;
    const side=heading===2||heading===6;
    const depth=side?-1:diagonal?.32:1;
    return {delta,shear:correction+Math.sin(a)*depth*.54,scale:Math.cos(a)+Math.sin(a)*.21*(diagonal?sign:0)};
  }
  function onPlane(ctx,box,item,paint){
    const {scale,shear}=projection(item);
    if(!ctx.transform || (!shear && scale===1))return paint();
    const cx=(box.left+box.right)/2;
    ctx.save();
    ctx.transform(scale,shear,0,1,cx*(1-scale),-cx*shear);
    paint();
    ctx.restore();
  }
  function dimensions(i,k=1) {
    const front=Atlas.frames[i.type],spec=Room.catalog[i.type];
    if(!front)return null;
    const {key,flip,angle}=view(i), frame=Atlas.frames[key];
    const floor=!spec.height,wall=spec.mount==="wall";
    const unitWidth=k*Room.frontWidth(i);
    let h=unitWidth*front[4]/front[3],w=unitWidth;
    if(angle%2===0 && frame!==front){
      // Keep the upright furniture at the same height. A bed viewed from
      // the side is long and low, and presents its narrow end head-on.
      if(Room.baseType(i.type)==="bed"){
        w=unitWidth*(angle%4===0?.75:1.13);
        h*=angle%4===0?.95:.70;
      }else if(spec.base==="sofa"&&angle%4===0)w=unitWidth;
      else w=Math.min(unitWidth*1.09,h*frame[3]/frame[4]);
    }
    return {w,h,key,flip,floor,wall};
  }
  function furniture(ctx, i, geometry, images, x, y, lift, width, depth) {
    const k=geometry.u/geometry.reference.unit;
    if(["rose","tulip","iris","daisy"].includes(i.type) && typeof TownFlowers!=="undefined"){
      const s=k*Room.frontWidth(i);
      TownFlowers.draw(ctx,i.type,8,x-s/2,y-s,s,true);
      return {left:x-s/2,top:y-s,right:x+s/2,bottom:y};
    }
    const art=dimensions(i,k);
    if(!art)return null;
    const {w,h,key,flip,floor,wall}=art;
    const left=x-w/2, top=y-(floor?h/2:h)+geometry.u*(floor||wall||lift?0:(width+depth)*.21)-lift*geometry.u;
    const box={left,top,right:left+w,bottom:top+h};
    onPlane(ctx,box,i,()=>{
      if(!drawSprite(ctx,images,key,left,top,w,h,flip) && key!==i.type)
        drawSprite(ctx,images,i.type,left,top,w,h,flip);
    });
    return box;
  }
  function thumbnail(type) {
    const [file,x,y,w,h] = Atlas.frames[type] || [];
    if (!file) return null;
    const scale = 72 / Math.max(w,h);
    return { src:url(file)+"?v=knit1", width:Atlas.sizes[file][0]*scale,height:Atlas.sizes[file][1]*scale,
      left:(72-w*scale)/2-x*scale,top:(72-h*scale)/2-y*scale };
  }
  function required(items) {
    return [url("room-clean"), ...new Set(items.flatMap(item => {
      const front=Atlas.frames[item.type], current=Atlas.frames[view(item).key];
      return [front,current].filter(Boolean).map(f=>url(f[0]));
    }))];
  }
  const walls = {sage:"#73833e38",rose:"#c56b8036",sky:"#738cb34a"};
  const floors = {walnut:"#4e2c2350",ivory:"#fff4d157",honey:"#f2bb4650",tile:"#dcd5b969",terracotta:"#b2574050"};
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
  function tint(ctx, art, outline, color) {
    if (!color) return;
    polygon(ctx,outline,art);
    ctx.fillStyle=color;
    ctx.fill();
  }
  function shell(ctx,layout,g,images) {
    const room=images?.get(url("room-clean"));
    if(!room)return false;
    const art=artwork(g);
    // The knitted shell has real transparency. All the furnishings now occupy
    // their own depth layers, even before a user edits the room.
    ctx.drawImage(room,art.left,art.top,art.width,art.height);
    tint(ctx,art,[[49,328],[449,73],[454,298],[47,553]],walls[layout.wall]);
    tint(ctx,art,[[455,73],[816,288],[821,516],[454,298]],walls[layout.wall]);
    tint(ctx,art,[[455,299],[835,516],[409,770],[26,568]],floors[layout.floor]);
    return true;
  }
  function foreground(ctx,g,images) {
    const room=images?.get(url("room-clean"));
    if(!room)return;
    const art=artwork(g);
    for(const outline of g.reference.foreground){
      ctx.save();polygon(ctx,outline,art);ctx.clip();
      ctx.drawImage(room,art.left,art.top,art.width,art.height);ctx.restore();
    }
  }
  return { drawSprite, projection, onPlane, view, dimensions, required, shell, furniture, foreground, thumbnail };
});
