/* A 240-unit puppet. Feet are solved in ground coordinates before projection.
   One tracker per scene keeps network snapshots and camera pans out of the gait. */
(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(require("./world-felt-actors"),require("./doll-rig"),require("./doll-skins"),require("./doll-bjd"));
  else root.DollWalk = factory(root.DollFeltActors,root.DollRig,root.DollSkins,root.DollBJD);
})(typeof window === "object" ? window : this, function (atlas,Rig,Skins,BJD) {
  "use strict";
  const TAU=2*Math.PI;
  const {pose,cycle,height,depthScale,smooth}=Rig;
  const views = {right:"right", left:"left", up:"back", down:"front"};
  function create() {
    const actors = new Map();
    let room;
    return function sample(p, scene, project, size, now) {
      const id = p.user?.id ?? p.id;
      const x = (p.drawX ?? p.x)+.5, y = (p.drawY ?? p.y)+.5;
      const view = views[p.direction] || "front";
      if (scene !== room) { actors.clear(); room = scene; }
      let a = actors.get(id);
      if (!a || !now || now < a.at || now-a.at > 250 || Math.hypot(x-a.x,y-a.y)>2) {
        if (actors.size >= 128) actors.clear();
        a = {x,y,at:now,phase:.25,weight:0};
        actors.set(id,a);
      }
      // Project both endpoints with the current camera. Zooming in place adds no steps.
      const [ax,ay] = project(a.x,a.y), [bx,by] = project(x,y);
      const vx = bx-ax, vy = (by-ay)/depthScale;
      const pixels = Math.hypot(vx,vy);
      const dt = now-a.at;
      a.at=now; a.x=x; a.y=y;
      const moving = now && pixels>.001 && pixels<size*.75 && !p.blocked;
      if (moving) {
        a.lastMove = now;
        a.dx = vx/pixels; a.dy = vy/pixels;
        // Foreshortening a portrait floor can otherwise force ten steps a
        // second. Limit cadence only; movement speed stays in world units.
        const stride=pixels*height/(size*cycle);
        a.phase = (a.phase + Math.min(stride,dt*.00245)) % 1;
        a.weight = Math.min(1,a.weight+dt/120);
      } else if ((!p.moving || !now || now-a.lastMove>60) && dt>0) {
        a.weight = p.blocked ? 0 : Math.max(0,a.weight-dt/110);
        if (!a.weight) { a.phase=.25; a.dx=a.dy=undefined; }
      }
      return pose(view,a.phase,smooth(a.weight),a.dx,a.dy);
    };
  }

  const {frameFor,duration}=Rig;

  // Neckline anchors in 176-unit artwork, one per costume. The walk sheet
  // has a different exposure (and sometimes different curls) on each step.
  // Reuse the standing portrait in that view, leaving the original animated
  // arms, braids, coat and shoes below the join. Long hair covers the back.
  const joins={
    side: {line:[82,81,82,86], stepA:[-2,3,-5,3], stepB:[-4,0,-1,2], passing:[-3,1,-4,1]},
    back: {line:[131,81,133,86], away:[0,0,0,0]},
    front:{line:[89,94,90,96], frontA:[-3,-3,1,1], frontB:[-4,-2,1,-1]}
  };
  const gaitTiles=new WeakMap();
  let blendTile;
  function stride(frames,neutral,key,col) {
    const view=key==="away"||key==="back"?"back":!key||key==="frontA"||key==="frontB"?"front":"side";
    const join=joins[view], offsets=join[key];
    const standing=!key||key===view;
    if((!offsets&&!standing) || typeof document==="undefined")return;
    const base=view==="front"?neutral:frames;
    if(!base?.naturalWidth || !frames?.naturalWidth)return;
    let cache=gaitTiles.get(frames);
    if(!cache) gaitTiles.set(frames,cache=new Map());
    const id=key+col, previous=cache.get(id);
    if(previous?.base===base)return previous.tile;

    // Prepare one native-resolution tile per contact for all players.
    const cell=base.naturalWidth/4, step=frames.naturalWidth/4;
    const tile=document.createElement("canvas");
    tile.width=tile.height=cell;
    const c=tile.getContext("2d"), scale=cell/176;
    const top=(view==="front"?0:atlas.rows.indexOf(view))*cell;
    if(standing){
      // Isolate the standing cell too. Fractional screen coordinates can
      // otherwise sample the edge of a neighbouring pose in the atlas.
      c.drawImage(base,col*cell,top,cell,cell,0,0,cell,cell);
      cache.set(id,{base,tile});
      return tile;
    }
    const line=join.line[col], start=line-5, end=line+6;
    const collar=start-(view==="front"?[7,5,7,5][col]:0);
    const row=atlas.rows.indexOf(key)*step;
    const cut=collar*step/176;
    c.drawImage(frames,col*step,row+cut,step,step-cut,
      offsets[col]*scale,start*scale,cell,cell-start*scale);
    if(c.getImageData){
      const standingTile=stride(frames,neutral,view==="front"?"":view,col);
      const ref=standingTile.getContext("2d").getImageData(0,0,cell,cell);
      const motion=c.getImageData(0,0,cell,cell);
      Rig.matchGait(motion,ref,Math.max(start/176,.51),start>120?.87:.80);
      c.putImageData(motion,0,0);
    }
    const fade=c.createLinearGradient(0,start*scale,0,end*scale);
    fade.addColorStop(0,"transparent");fade.addColorStop(1,"#000");
    // Build one mask for both layers. The two long-haired dolls keep the
    // outer curls and ribbons all the way down to the hem when facing us.
    if(!blendTile)blendTile=document.createElement("canvas");
    blendTile.width=blendTile.height=cell;
    const head=blendTile.getContext("2d");
    head.fillStyle=fade;head.fillRect(0,0,cell,cell);
    if(view==="front"&&(col===0||col===2)){
      const sides=head.createLinearGradient(0,0,cell,0);
      const edge=col===0?33:38;
      for(const [x,color] of [[edge,"transparent"],[edge+13,"#000"],[163-edge,"#000"],[176-edge,"transparent"]])
        sides.addColorStop(x/176,color);
      head.globalCompositeOperation="destination-in";
      head.fillStyle=sides;head.fillRect(0,0,cell,cell);
      if(col===0){
        // The chestnut curls turn inward under the skirt. Narrow the
        // opening around the moving boots so their tips stay opaque.
        const hem=head.createLinearGradient(0,135*scale,0,155*scale);
        hem.addColorStop(0,"#000");hem.addColorStop(1,"transparent");
        head.fillStyle=hem;head.fillRect(0,0,cell,cell);
        const boots=head.createLinearGradient(0,0,cell,0);
        boots.addColorStop(64/176,"transparent");boots.addColorStop(69/176,"#000");
        boots.addColorStop(113/176,"#000");boots.addColorStop(118/176,"transparent");
        head.globalCompositeOperation="source-over";
        head.fillStyle=boots;head.fillRect(0,135*scale,cell,cell);
      }
    }
    c.globalCompositeOperation="destination-in";
    c.drawImage(blendTile,0,0);
    // Complementary alpha ramps keep the collar solid even at the seam.
    head.globalCompositeOperation="source-out";
    head.drawImage(base,col*cell,top,cell,cell,0,0,cell,cell);
    c.globalCompositeOperation="lighter";
    c.drawImage(blendTile,0,0);
    if(view==="front"&&col===0){
      // The raised hem exposes the hair behind the lifted foot.
      c.globalCompositeOperation="destination-over";
      c.drawImage(base,col*cell+53*scale,top+140*scale,72*scale,24*scale,
        53*scale,140*scale,72*scale,20*scale);
    }
    cache.set(id,{base,tile});
    return tile;
  }

  // The atlas has only one lifted rear boot. Make its partner once, below
  // each doll's hem. The hair, hat, jacket and ribbons never swap sides.
  // [first row, centre, optional half-width] in the 176px motion cells.
  const rearSeams = [[139,86.5,26.5],[137,87],[140,88.5],[127,91.5]];
  const rearSteps = new WeakMap();
  function oppositeStride(source,sx,sy,cell,col) {
    let steps=rearSteps.get(source);
    if(!steps) rearSteps.set(source,steps=[]);
    if(steps[col])return steps[col];
    const [line,centre,span]=rearSeams[col], cut=Math.round(cell*line/176);
    const tile=document.createElement("canvas");
    tile.width=tile.height=cell;
    const c=tile.getContext("2d");
    c.drawImage(source,sx,sy,cell,cut,0,0,cell,cut);
    // The flared skirt extends below the lifted boot. Keep its edges still.
    const left=span?Math.round((centre-span)*cell/176):0;
    const right=span?Math.round((centre+span)*cell/176):cell;
    if(span){
      c.drawImage(source,sx,sy+cut,left,cell-cut,0,cut,left,cell-cut);
      c.drawImage(source,sx+right,sy+cut,cell-right,cell-cut,right,cut,cell-right,cell-cut);
    }
    c.translate(Math.round(2*centre*cell/176),0);
    c.scale(-1,1);
    c.drawImage(source,sx+left,sy+cut,right-left,cell-cut,left,cut,right-left,cell-cut);
    return steps[col]=tile;
  }
  function sparkles(ctx,name,t,size) {
    for(let i=0;i<6;i++) {
      const u=(t-310-i*126)/700;
      if(u<0||u>=1)continue;
      const sign=i%2?-1:1;
      ctx.save();
      ctx.translate(sign*(.32+.2*u)*size,(-.59-.36*u-.08*Math.sin(i))*size);
      const s=size*.059*Math.sin(Math.PI*u);
      ctx.scale(s,s);ctx.rotate(sign*u*.45);
      ctx.fillStyle=name==="wonder"?"#ffdb64":name==="wink"?"#ff8e9e":"#ffffff";
      ctx.strokeStyle=name==="wink"?"#fff8e7":"#b48541";ctx.lineWidth=.14;
      ctx.beginPath();
      if (name==="wink") {
        ctx.moveTo(0,1);ctx.bezierCurveTo(-2,-.4,-.7,-1.7,0,-.63);
        ctx.bezierCurveTo(.7,-1.7,2,-.4,0,1);
      } else {
        for(let j=0;j<8;j++){
          const r=j%2?.35:1;
          ctx.lineTo(Math.cos(j*TAU/8)*r,Math.sin(j*TAU/8)*r);
        }
      }
      ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
    }
  }
  function draw(ctx,p,state,x,y,size,images,profile) {
    const neutral=images?.get(atlas.url), frames=images?.get(atlas.motion);
    const restSheet=state.restRow!=null&&images?.get(atlas.rest);
    const frame=Rig.sample(p,state),look=Rig.appearance(p),action=frame.action;
    const key=frames?frame.key:"",source=restSheet||(key?frames:neutral);
    const legacy=profile&&!p.kind&&!action&&!restSheet&&!state.sitting&&!state.sleeping;
    if(!source&&!legacy&&!look.bjd)return;
    ctx.save();
    ctx.translate(x,y);
    if(frame.dx||frame.dy)ctx.translate(frame.dx*size,frame.dy*size);
    if(frame.angle)ctx.rotate(frame.angle);
    if(action&&!action.reduced&&Rig.clips[action.name].expression)sparkles(ctx,action.name,action.age,size);
    size*=frame.scale;
    if(look.bjd){
      BJD.draw(ctx,frame,look,state,size,images);
    }else if(legacy){
      const ratio=(profile.naturalWidth||512)/(profile.naturalHeight||620);
      ctx.drawImage(profile,-size*ratio/2,-size,size*ratio,size);
    }else{
      if(frame.flip)ctx.scale(-1,1);
      const col=look.body;
      const gait=!action&&!state.sitting&&!state.sleeping&&stride(frames,neutral,key,col);
      const cell=gait?gait.width:(source.naturalWidth||source.width)/4;
      let sx=gait?0:col*cell,sy=gait?0:restSheet?state.restRow*cell:key?atlas.rows.indexOf(key)*cell:0;
      let sheet=gait||source;
      if(frame.step&&typeof document!=="undefined"){
        sheet=oppositeStride(sheet,sx,sy,cell,col);sx=sy=0;
      }
      const body={sheet,sx,sy,cell};
      if((!frame.bones&&!look.color)||typeof Path2D==="undefined"){
        if(frame.step&&typeof document!=="undefined")ctx.drawImage(body.sheet,-size/2,-size,size,size);
        else ctx.drawImage(body.sheet,body.sx,body.sy,body.cell,body.cell,-size/2,-size,size,size);
      }else{
        Skins.draw(ctx,{...frame,key,restRow:restSheet?state.restRow:null},look,body,size);
      }
    }
    ctx.restore();
  }
  return {create,pose,draw,cycle,height,depthScale,frameFor,duration};
});
