/* A 240-unit puppet. Feet are solved in ground coordinates before projection.
   One tracker per scene keeps network snapshots and camera pans out of the gait. */
(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(require("./world-felt-actors"));
  else root.DollWalk = factory(root.DollFeltActors);
})(typeof window === "object" ? window : this, function (atlas) {
  "use strict";
  const TAU = 2 * Math.PI, cycle = 108, height = 240, depthScale = .72;
  const views = {right:"right", left:"left", up:"back", down:"front"};
  const directions = {right:[1,0], left:[-1,0], front:[0,1], back:[0,-1]};
  const smooth = t => t*t*(3-2*t);

  function pose(view, phase, weight, dx, dy) {
    const side = view === "left" || view === "right";
    const turn = view === "left" ? -1 : 1;
    if (dx === undefined) [dx,dy] = directions[view];
    // Lower the pelvis at double support. The knee pole points along the walk.
    const dip = weight * (2.7 * Math.cos(TAU*2*phase) - .6);
    const sway = weight * Math.sin(TAU*phase) * (side ? 1 : -3);
    const legs = [-1, 1].map((sign, i) => {
      const t = (phase + i*.5) % 1, swing = t >= .5;
      const u = swing ? 2*t-1 : 0;
      const lift = weight * 15 * Math.sin(Math.PI*u)**2;
      // Constant reverse velocity on contact cancels the actor's translation.
      // Hermite swing matches that velocity at both toe-off and heel-strike.
      const travel = weight * cycle * (swing ? smooth(u) - .25 - .5*u : .25-t);
      const sideBias = side ? sign*turn*3 : sign*(17+Math.abs(dx)*9*weight);
      const groundX = sideBias + dx*travel;
      const groundY = (side ? (sign-1)*1.5 : 0) + dy*travel;
      const hipX = sway + (side ? 0 : sign*14);
      const hipY = -56 + dip;
      const ankleY = -10 - lift;
      const h = ankleY-hipY;
      const length = Math.hypot(h,travel);
      const bend = Math.sqrt(Math.max(0, 26.3*26.3 - length*length*.25));
      const kneeForward = travel*.5 + h/length*bend;
      const kneeY = (hipY+ankleY)*.5 - travel/length*bend;
      // Only ground depth is foreshortened, never the vertical lift of a shoe.
      const depth = side ? sign : dy*travel;
      const projection = depthScale;
      return {sign, swing, travel, lift, depth, hipX, hipY,
        kneeX:(hipX + sideBias)*.5 + dx*kneeForward,
        kneeY:kneeY + projection*(dy*kneeForward + (side ? (sign-1)*.75 : 0)),
        x:groundX, y:ankleY + projection*groundY,
        pitch:turn * weight * Math.sin(TAU*u) * (side ? .39 : .08),
        arm: -weight * Math.cos(TAU*t)};
    });
    return {view, side, turn, sway, dip, legs, weight, phase};
  }

  // A bigger zoom must not make a small puppet run dozens of steps per second.
  // The same maximum cadence applies to click routes, keyboard and analog input.
  function pace(project, size, vx, vy, speed) {
    const [x,y] = project(0,0), [a,b] = project(vx,vy);
    const units = Math.hypot(a-x,(b-y)/depthScale)*height/size;
    return Math.min(1, (cycle*1.85)/(units*speed || 1));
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
      const moving = now && pixels > .001 && pixels < size*.75;
      if (moving) {
        a.lastMove = now;
        a.dx = vx/pixels; a.dy = vy/pixels;
        a.phase = (a.phase + pixels*height/(size*cycle)) % 1;
        a.weight = Math.min(1,a.weight+dt/85);
      } else if ((!p.moving || !now || now-a.lastMove>60) && dt>0) {
        a.weight = Math.max(0,a.weight-dt/115);
        if (!a.weight) { a.phase=.25; a.dx=a.dy=undefined; }
      }
      return pose(view,a.phase,smooth(a.weight),a.dx,a.dy);
    };
  }

  function draw(ctx, p, state, x, y, size, images, profile, colors) {
    const {side, turn, view, sway, dip, legs} = state;
    const back = view === "back", boy = p.avatar_style === "overalls";
    const custom = p.avatar_style === "custom";
    const [cloth, trim, seam] = custom ? colors :
      boy ? ["#91845f","#b6a776","#675436"] : ["#cd796d","#efa48e","#9a5546"];
    const skin = (custom && {peach:"#f5d6bd",tan:"#cda17e",cocoa:"#98735c"}[p.skin]) || "#f5cfa9";
    const hair = {brown:"#654638",black:"#453943",cream:"#b39461"}[p.hair] || "#744830";
    const image = !custom && images?.get(atlas.url);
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
      if (image && frame) {
        // Keep the felt portrait rigid. All limbs, including both shoes, are vector joints.
        const [sx,sy,sw,sh]=frame;
        const w=sw*height/sh;
        ctx.save();ctx.beginPath();
        if (side && turn < 0) ctx.scale(-1,1);
        ctx.moveTo(-90,-250);ctx.lineTo(90,-250);
        // Curve the silhouette under the hair and follow the visible chin in profile.
        if (side) {
          ctx.lineTo(90,-136);ctx.lineTo(46,-125);ctx.lineTo(21,-122);
          ctx.quadraticCurveTo(4,-88,-72,-119);ctx.lineTo(-90,-139);
          if (turn < 0) ctx.scale(-1,1);
        } else {
          ctx.lineTo(90,-145);ctx.quadraticCurveTo(69,-104,34,-116);
          ctx.quadraticCurveTo(0,back?-100:-108,-34,-116);
          ctx.quadraticCurveTo(-69,-104,-90,-145);
        }
        ctx.clip();
        ctx.drawImage(image,sx,sy,sw,sh,-w/2,-height,w,height);
        ctx.restore();
      } else {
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
    ctx.save();ctx.translate(x,y);ctx.scale(size/height,size/height);
    ctx.lineCap="round"; ctx.lineJoin="round";
    const [far,near]=legs[0].depth < legs[1].depth ? legs : [legs[1],legs[0]];
    for (const l of legs) oval(l.x,l.y+l.lift+8,side?20:15,4,"#49302022");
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
  return {create,pose,draw,pace,cycle,height,depthScale};
});
