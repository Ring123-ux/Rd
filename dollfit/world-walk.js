/* A 240-unit puppet. Feet are solved in ground coordinates before projection.
   One tracker per scene keeps network snapshots and camera pans out of the gait. */
(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(require("./world-felt-actors"));
  else root.DollWalk = factory(root.DollFeltActors);
})(typeof window === "object" ? window : this, function (atlas) {
  "use strict";
  const TAU = 2 * Math.PI, cycle = 92, height = 240, depthScale = .45;
  const views = {right:"right", left:"left", up:"back", down:"front"};
  const directions = {right:[1,0], left:[-1,0], front:[0,1], back:[0,-1]};
  const smooth = t => t*t*(3-2*t);

  function pose(view, phase, weight, dx, dy) {
    const side = view === "left" || view === "right";
    const turn = view === "left" ? -1 : 1;
    if (dx === undefined) [dx,dy] = directions[view];
    // Lower the pelvis at double support. The knee pole points along the walk.
    // Contact -> weight settles over the support foot -> pass -> rise.
    const dip = weight * (2.25 * Math.cos(TAU*2*(phase-.085)) - .25);
    const sway = weight * Math.sin(TAU*phase) * (side ? 1 : -3);
    const legs = [-1, 1].map((sign, i) => {
      const t = (phase + i*.5) % 1, swing = t >= .5;
      const u = swing ? 2*t-1 : 0;
      const lift = weight * (side ? 12 : 8) * Math.sin(Math.PI*u)**2;
      // Constant reverse velocity on contact cancels the actor's translation.
      // Hermite swing matches that velocity at both toe-off and heel-strike.
      const travel = weight * cycle * (swing ? smooth(u) - .25 - .5*u : .25-t);
      const sideBias = side ? sign*turn*1.8 : sign*(16.5+Math.abs(dx)*3*weight);
      const groundX = sideBias + dx*travel;
      const groundY = (side ? (sign-1)*1.5 : 0) + dy*travel;
      const hipX = sway + (side ? 0 : sign*14);
      const hipY = -55 + dip;
      const ankleY = -10 - lift;
      const h = ankleY-hipY;
      const length = Math.hypot(h,travel);
      const bend = Math.sqrt(Math.max(0, 25.6*25.6 - length*length*.25));
      const kneeForward = travel*.5 + h/length*bend;
      const kneeY = (hipY+ankleY)*.5 - travel/length*bend;
      // Only ground depth is foreshortened, never the vertical lift of a shoe.
      const depth = side ? sign : dy*travel;
      const projection = depthScale;
      return {sign, swing, travel, lift, depth, hipX, hipY,
        kneeX:(hipX + sideBias)*.5 + dx*kneeForward,
        kneeY:kneeY + projection*(dy*kneeForward + (side ? (sign-1)*.75 : 0)),
        x:groundX, y:ankleY + projection*groundY,
        pitch:turn * weight * Math.sin(TAU*u) * (side ? .28 : .055),
        arm: -weight * Math.cos(TAU*t)};
    });
    return {view, side, turn, sway, dip, legs, weight, phase};
  }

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

  // Both colourways share the original four-view felt rig. Reuse a single
  // tinted sheet across players, the selector, sleeping and walking poses.
  const dyed = new WeakMap();
  function variantSheet(sheet) {
    if (!sheet || !sheet.naturalWidth || typeof document==="undefined") return sheet;
    if (dyed.has(sheet)) return dyed.get(sheet);
    const canvas=document.createElement("canvas");
    canvas.width=sheet.naturalWidth; canvas.height=sheet.naturalHeight;
    const ctx=canvas.getContext("2d");
    if (!ctx?.getImageData) return sheet;
    ctx.drawImage(sheet,0,0);
    const clamp=n=>Math.max(0,Math.min(1,n));
    for (const [key,[x,y,w,h]] of Object.entries(atlas.frames)) {
      if (key.startsWith("cat")) continue;
      const girl=key.startsWith("girl");
      const frame=ctx.getImageData(x,y,w,h),d=frame.data;
      for(let i=0;i<d.length;i+=4){
        if(!d[i+3])continue;
        const row=Math.floor(i/4/w),r=d[i],g=d[i+1],b=d[i+2],lum=.3*r+.55*g+.15*b;
        // Red bow/dress or olive overalls. Preserve felt fibres, shading,
        // skin, cream sleeves, buttons, shoes and the silhouette's alpha.
        const cloth=girl ? clamp(((r-g)-1.55*(g-b)-9)/22) :
          (row>=114 ? clamp(((g-b)-1.18*(r-g)-2)/10)*clamp((187-lum)/40) : 0);
        const hair=row<125 ? clamp((187-lum)/44)*clamp((lum-64)/28)*clamp((r-b-12)/27)*(1-cloth) : 0;
        const outfit=girl ? [-56,39,15] : [-29,25,54];
        const locks=girl ? [46,46,24] : [-67,-35,-5];
        for(let k=0;k<3;k++){
          const tint=lum+outfit[k]*Math.min(1,lum/92);
          d[i+k]=d[i+k]*(1-cloth)+tint*cloth+locks[k]*hair;
        }
      }
      ctx.putImageData(frame,x,y);
    }
    dyed.set(sheet,canvas);
    return canvas;
  }

  function draw(ctx, p, state, x, y, size, images, profile, colors) {
    const {side, turn, view, sway, dip, legs} = state;
    const variant=p.kind==="mint" || p.kind==="blue";
    const back = view === "back", boy = p.avatar_style === "overalls" || p.kind==="blue";
    const custom = p.avatar_style === "custom" && !variant;
    const [cloth, trim, seam] = custom ? (p.swatch?[p.swatch,colors[1],colors[2]]:colors) :
      boy ? ["#91845f","#b6a776","#675436"] : ["#cd796d","#efa48e","#9a5546"];
    const skin = (custom && {peach:"#f5d6bd",tan:"#cda17e",cocoa:"#98735c"}[p.skin]) || "#f5cfa9";
    const hair = {brown:"#654638",black:"#453943",cream:"#b39461"}[p.hair] || "#744830";
    const sheet = !custom && images?.get(atlas.url);
    const image = variant ? variantSheet(sheet) : sheet;
    const frame = atlas.frames[(boy?"boy":"girl")+"-"+view];
    const cream = "#ffebce", ink = "#704637";
    function oval(x,y,w,h,c) {
      ctx.beginPath(); ctx.ellipse(x,y,w,h,0,0,TAU); ctx.fillStyle=c; ctx.fill();
    }
    function line(x,y,a,b,width,color) {
      ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(a,b);
      ctx.strokeStyle=color; ctx.lineWidth=width; ctx.stroke();
    }
    function shape(c,outline,width=1.6) {
      ctx.closePath(); ctx.fillStyle=c; ctx.fill();
      if (outline) {ctx.lineWidth=width;ctx.strokeStyle=outline;ctx.stroke();}
    }
    function leg(l, far) {
      const {hipX,hipY,kneeX,kneeY,x,y,pitch}=l;
      const sock = far ? "#d4b897" : "#f1d5af";
      line(hipX,hipY,kneeX,kneeY,25,"#bc8e6e");
      line(kneeX,kneeY,x,y,24,"#c59e7c");
      line(hipX,hipY,kneeX,kneeY,23,far?"#cf9b77":skin);
      line(kneeX,kneeY,x,y,22,sock);
      const cuffX=kneeX*.7+x*.3, cuffY=kneeY*.7+y*.3;
      line(cuffX,cuffY,cuffX+(x-kneeX)*.09,cuffY+(y-kneeY)*.09,24,far?"#be9a77":cream);
      ctx.save(); ctx.translate(x,y); ctx.rotate(pitch);
      if (side) ctx.scale(turn,1);
      const toe=side?6:0, radius=side?21:15;
      oval(toe,4,radius,6,far?"#513126":"#5e392b");
      oval(toe,0,radius,8.6,far?"#714737":"#905a3f");
      oval(0,-6,11,5,sock);
      if (!back) {
        line(-10,-4,side?13:10,-4,4,ink);
        oval(side?10:l.sign*10,-4,2.3,2.3,"#f1c674");
        oval(toe+5,-.3,4,1.5,"#ffffff40");
      } else line(0,-7,0,3,1.6,"#aa7954");
      ctx.restore();
    }
    function arm(l) {
      const d=l.sign;
      const sx=side ? -turn*3 : d*29, sy=-103;
      const reach=l.arm*(side?24:0)*turn;
      const elbowX=side ? sx+reach*.48-turn*4 : d*(44+l.arm*3);
      const handX=side ? sx+reach+turn*4 : d*(51+l.arm*4);
      const handY=-54 + (side ? -l.arm*l.arm*7 : (back?-1:1)*l.arm*10);
      line(sx,sy,elbowX,-78,31,"#b98865");
      line(elbowX,-78,handX,handY-10,29,"#c89472");
      line(elbowX,-78,handX,handY-8,26,"#d8a77d");
      oval(handX,handY,12,13,"#cc976f"); oval(handX,handY-1,11,12,skin);
      line(sx,sy,elbowX,-78,28,cream);
      line(elbowX,-78,handX,handY-12,25,"#f2d7b4");
      line(handX,handY-13,handX,handY-11,27,cream);
      for (let j=-8;j<=8;j+=4) line(handX+j,handY-14,handX+j,handY-10,1,"#cfa785");
    }
    function torso() {
      ctx.save();
      if (side) ctx.scale(turn,1);
      const w=side?25:33;
      ctx.beginPath();
      ctx.moveTo(-w,-97);ctx.quadraticCurveTo(-w,-129,0,-124);
      ctx.quadraticCurveTo(w,-129,w,-94);ctx.lineTo(w,-73);
      ctx.lineTo(-w,-73);shape(cream,"#b7835f");
      if (boy) {
        for(const d of [-1,1]) {
          const cx=side?0:d*19;
          line(cx,-66,cx,-52,side?52:38,seam);
          line(cx,-66,cx,-52,side?49:35,cloth);
          line(cx-(side?21:15),-36,cx+(side?21:15),-36,7,trim);
          if (side) break;
        }
      } else {
        const flare=side?43:50;
        ctx.beginPath(); ctx.moveTo(-w,-86);ctx.lineTo(-flare,-46);
        ctx.quadraticCurveTo(0,-29,flare,-46);ctx.lineTo(w,-86);shape(cloth,seam);
        const shade=ctx.createLinearGradient(-flare,0,flare,0);
        shade.addColorStop(0,"#69362355");shade.addColorStop(.42,"#ffdcaf20");
        shade.addColorStop(1,"#763e3040");ctx.fillStyle=shade;ctx.fill();
        ctx.beginPath();ctx.moveTo(-flare,-45);ctx.quadraticCurveTo(0,-28,flare,-45);
        ctx.strokeStyle=cream;ctx.lineWidth=6;ctx.stroke();
        for(let i=-9;i<=9;i++) {
          const t=i/9;
          oval(t*(flare-1),-36-t*t*8,2.7,2.6,cream);
          oval(t*(flare-2),-42-t*t*8,1.1,.8,trim);
        }
        for(const d of [-1,1]) {
          const cx=side?9:d*21;
          if (!back) {
            oval(cx,-60,10,9,seam);oval(cx,-61,9,8,cloth);
            line(cx-10,-66,cx+10,-66,3,trim);
          }
          if (side) break;
        }
      }
      for (const d of [-1,1]) {
        const tx=side?17:d*15;
        line(side?-8:d*22,-113,back?-tx:tx,-79,10,seam);
        line(side?-8:d*22,-113,back?-tx:tx,-79,7,cloth);
        if (!back) {oval(tx,-83,5,5,seam); oval(tx,-84,4,4,"#f5d296");}
        if (side) break;
      }
      line(-w+2,-80,w-2,-80,4,seam);
      for (let j=-w+6;j<w-4;j+=5) line(j,-80,j+1,-80,1.1,trim);
      if (!back && !side) for(const d of [-1,1]) {
        oval(d*15,-83,5,5,seam);oval(d*15,-84,4,4,"#f8d396");
        oval(d*15,-85,1,1,ink);oval(d*15,-82.5,1,1,ink);
      }
      if (!side && !back) {
        oval(-9,-109,11,8,"#fff3de"); oval(9,-109,11,8,"#fff3de");
      }
      ctx.restore();
    }
    function head() {
      {
        ctx.save();if (side) ctx.scale(turn,1);
        oval(0,-174,67,61,hair);
        oval(-50,-146,22,33,hair);
        if (!side) oval(50,-146,22,33,hair);
        if (!back) {
          oval(side?27:0,-158,side?38:51,43,skin);
          oval(-20,-198,43,20,hair);oval(24,-201,32,19,hair);
          for (const d of [-1,1]) {
            const eye=side?49:d*20;
            oval(eye,-154,5,7,"#432f28");oval(eye+1,-156,1.6,2,"#fff");
            oval(side?37:d*32,-141,8,3,"#dd8b7888");
            if (side) break;
          }
        }
        if (!boy) {
          oval(-54,-218,17,12,cloth);oval(-26,-224,17,12,cloth);oval(-40,-221,10,10,seam);
        }
        ctx.restore();
      }
    }
    // Felt artwork remains in its original atlas coordinates. The hem is a
    // foreground occluder over a linked hip, knee and ankle, even in profile.
    function felt() {
      const [sx,sy,w,h] = frame;
      const scale = height/h;
      const origin = w/2 + (side ? turn*(boy ? 4 : 8) : back ? -4 : 4);
      function original() { ctx.drawImage(image,sx,sy,w,h,0,0,w,h); }
      function body() {
        ctx.save();
        ctx.translate(sway,-height+dip);
        ctx.scale(scale,scale);
        ctx.translate(-origin,0);
        // A single intact drawing is also the exact neutral stance.
        if (!state.weight) {
          original();
          if (state.sleeping && !side && !back) {
            // Use the doll's own felt for closed eyelids.
            const ey=boy?89:93;
            for(const ex of boy?[57,97]:[66.5,105]) {
              ctx.save();
              ctx.beginPath();ctx.ellipse(ex,ey,7.5,9,0,0,TAU);ctx.clip();
              ctx.drawImage(image,sx+(boy?69:77),sy+ey-9,16,18,ex-8,ey-9,16,18);
              ctx.beginPath();ctx.moveTo(ex-5,ey);
              ctx.quadraticCurveTo(ex,ey+5,ex+5,ey);
              ctx.strokeStyle="#533327";ctx.lineWidth=2.3;ctx.lineCap="round";ctx.stroke();
              ctx.restore();
            }
          }
          ctx.restore();
          return;
        }
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0,0);ctx.lineTo(w,0);ctx.lineTo(w,h-50);
        if (boy) {
          ctx.lineTo(origin+40,h-42);
          ctx.quadraticCurveTo(origin+21,h-35,origin,h-39);
          ctx.quadraticCurveTo(origin-22,h-35,origin-42,h-42);
        } else {
          ctx.lineTo(origin+51,h-45);
          ctx.quadraticCurveTo(origin,h-30,origin-51,h-45);
        }
        ctx.lineTo(0,h-50);ctx.closePath();ctx.clip();
        if (side) {
          // Shoulder pivot follows the near foot in opposition. Fill the small
          // space under the sleeve with the same felt as the apron/overalls.
          const shoulderX=w/2+turn*(boy?2:9), shoulderY=boy?125:137;
          const length=boy?61:53;
          function sleeve() {
            ctx.beginPath();
            ctx.moveTo(shoulderX-13,shoulderY);
            ctx.quadraticCurveTo(shoulderX-25,shoulderY+15,shoulderX-14,shoulderY+length-1);
            ctx.quadraticCurveTo(shoulderX,shoulderY+length+11,shoulderX+15,shoulderY+length-1);
            ctx.quadraticCurveTo(shoulderX+23,shoulderY+8,shoulderX+9,shoulderY-4);
            ctx.closePath();
          }
          original();
          ctx.save();
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(shoulderX-18,shoulderY-1,36,length+5,14);
          else sleeve();
          ctx.clip();
          // The heel of the hand is backed by the unembroidered panel at the hem.
          const patchX = boy ? (turn===1?87:37) : (turn===1?48:81);
          ctx.fillStyle = variant ? (boy ? "#517796" : "#63ae91") : boy ? "#796642" : "#c5776c";
          ctx.fillRect(shoulderX-22,shoulderY-5,44,length+17);
          ctx.drawImage(image,sx+patchX,sy+(boy?174:172),9,10,shoulderX-22,shoulderY-5,44,length+17);
          ctx.restore();
          ctx.save();
          ctx.translate(shoulderX,shoulderY);
          ctx.rotate(-turn*near.arm*.32);
          ctx.translate(-shoulderX,-shoulderY);
          sleeve();ctx.clip();original();ctx.restore();
        } else {
          // Keep the original stitching on both sleeves. In front and back
          // views the arm travels mostly in depth, with a small wrist arc.
          const shoulderY=boy?121:126;
          const sideMask = (d) => {
            const a=origin + d*(boy ? 26:22);
            ctx.moveTo(a,shoulderY);
            ctx.quadraticCurveTo(a-d*3,shoulderY+24,origin+d*43,shoulderY+55);
            ctx.lineTo(origin+d*57,shoulderY+65);
            ctx.lineTo(origin+d*78,shoulderY+65);
            ctx.lineTo(origin+d*78,shoulderY);
            ctx.closePath();
          };
          ctx.save();
          ctx.beginPath();ctx.rect(0,0,w,h);
          for (const d of [-1,1]) sideMask(d);
          ctx.clip("evenodd");original();ctx.restore();
          for (const l of legs) {
            const d=l.sign, a=origin+d*32, swing=l.arm*(back?-1:1);
            ctx.save();
            ctx.translate(a,shoulderY);
            ctx.rotate(d*(state.sitting?.24:.023*state.weight-.050*swing));
            ctx.scale(1,1+.068*swing);
            ctx.translate(-a,-shoulderY);
            ctx.beginPath();sideMask(d);ctx.clip();original();ctx.restore();
          }
        }
        ctx.restore();
        ctx.restore();
      }
      function foot(l) {
        const {x,y,kneeX,kneeY,hipX,hipY} = l;
        // Draw the entire lower limb in the rotating shoe's coordinate system.
        // The ankle ends *inside* the shoe collar. No part of the leg (including
        // a thick knee outline) can paint below or alongside the leather.
        ctx.save();
        ctx.translate(x,y);ctx.rotate(l.pitch);
        const c = Math.cos(l.pitch), s = Math.sin(l.pitch);
        const local = (a,b) => [(a-x)*c+(b-y)*s, (b-y)*c-(a-x)*s];
        const [hx,hy]=local(hipX,hipY), [kx,ky]=local(kneeX,kneeY);
        const midY=Math.min(-16,ky), midX=kx*.72+hx*.08;
        const r=side ? 15.5 : 12.7;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(-100,-120);ctx.lineTo(100,-120);ctx.lineTo(100,-18);
        ctx.lineTo(r+1,-16);ctx.lineTo(r,-11);ctx.lineTo(r-3,-7);
        ctx.lineTo(-r+3,-7);ctx.lineTo(-r,-11);ctx.lineTo(-r-1,-16);
        ctx.lineTo(-100,-18);ctx.closePath();ctx.clip();
        // Taper the calf along the knee curve instead of ending a round stroke at the ankle.
        ctx.beginPath();
        ctx.moveTo(hx-r,hy-8);
        ctx.quadraticCurveTo(midX-r,midY,-r,-16);
        ctx.lineTo(-r,-7);ctx.lineTo(r,-7);ctx.lineTo(r,-16);
        ctx.quadraticCurveTo(midX+r,midY,hx+r,hy-8);
        ctx.closePath();
        // One knit colour for both legs, right into the original shoe.
        // The previous texture sample included the dark edge of the shorts.
        ctx.fillStyle="#f0d8b9";ctx.fill();
        ctx.lineWidth=.7;ctx.strokeStyle="#ba9675";ctx.stroke();
        ctx.clip();
        const tint=ctx.createLinearGradient(-r,0,r,0);
        tint.addColorStop(0,"#99593418");tint.addColorStop(.45,"#fff8e71a");tint.addColorStop(1,"#99593418");
        ctx.fillStyle=tint;ctx.fillRect(-48,-72,96,72);
        ctx.restore();
        if (side) {
          const width=boy?55:56;
          const shoeX = turn===1 ? (boy?51:58) : (boy?22:23);
          const ankle = turn===1 ? (boy?72:80.5) : (boy?58:59.5);
          const offset = (ankle-shoeX)*.97;
          ctx.drawImage(image,sx+shoeX,sy+h-25,width,25,-offset,-14,width*.97,24);
        } else {
          // Register to the centre of each cuff in the atlas, not the centre
          // of the shoe crop (the sprites have asymmetric transparent margins).
          const [split,left,right]=boy ? (back?[70,50,89]:[73,55,90])
                                      : (back?[75,59,90]:[83,67,98]);
          const start=l.sign===-1 ? split-36 : split;
          const ankle=l.sign===-1 ? left : right;
          ctx.drawImage(image,sx+start,sy+h-25,36,25,(start-ankle)*35/36,-14,35,24);
        }
        ctx.restore();
      }
      if (state.weight) { foot(far); foot(near); }
      body();
    }
    ctx.save();ctx.translate(x,y);ctx.scale(size/height,size/height);
    ctx.lineCap="round"; ctx.lineJoin="round";
    const [far,near]=legs[0].depth < legs[1].depth ? legs : [legs[1],legs[0]];
    if (!state.sleeping && !state.sitting) for (const l of legs) oval(l.x,l.y+l.lift+8,side?20:15,4,"#49302022");
    if (!profile && image && frame) { felt(); ctx.restore(); return; }
    leg(far,side); leg(near,false);
    ctx.translate(sway,dip);
    if (profile) {
      // Generated portraits share a 512x640 canvas with a baseline at 620.
      // Use the entire costume as one layer, never sample or shift individual feet.
      const scale = 240/568, h=620*scale-36;
      ctx.drawImage(profile,0,0,512,h/scale,-256*scale,-620*scale,512*scale,h);
    } else {
      if (side) arm(far);
      else if (back) legs.forEach(arm);
      torso();
      if (side) arm(near);
      else if (!back) legs.forEach(arm);
      head();
    }
    ctx.restore();
  }
  return {create,pose,draw,cycle,height,depthScale};
});
