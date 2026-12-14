/* Screen layout for the web game. All clients still share the same floor cells. */
(function(root, factory) {
  if(typeof module === "object" && module.exports) module.exports=factory(require("./world-town-data"));
  else root.TownStage=factory(root.DollTownData);
})(typeof window==="object"?window:this, function(town){
  "use strict";
  // Connect facing edges. Multiple streets may lead out of one side of a square.
  const routes = new Map(town.places.map(p=>[p.id,{}]));
  const center = ([a,b,c,d]) => [(a+c)/2,(b+d)/2];
  const opposite = {left:"right",right:"left",up:"down",down:"up"};
  function connect(a,b) {
    const [x,y]=center(town.places.find(p=>p.id===a).box);
    const [xx,yy]=center(town.places.find(p=>p.id===b).box);
    const edge = Math.abs(xx-x)>=Math.abs(yy-y) ? xx>x?"right":"left" : yy>y?"down":"up";
    (routes.get(a)[edge] ||= []).push(b);
    (routes.get(b)[opposite[edge]] ||= []).push(a);
  }
  // Follow the roads on the map, crossing water at the three bridges.
  for (const road of [
    "orchard housing greenhouse florist clinic",
    "orchard library stone-bridge fountain board greenhouse",
    "housing fountain river middle-bridge photo-studio greenhouse",
    "housing board photo-studio cafe bakery post tailor",
    "florist cafe", "clinic post", "clinic tailor",
    "library garden-street furniture-shop", "stone-bridge garden-street",
    "garden-street river", "fountain photo-studio",
    "middle-bridge cafe river-street pond-bridge park",
    "bakery river-street", "post river-street", "middle-bridge park",
    "furniture-shop middle-bridge"
  ]) {
    const stops=road.split(" ");
    stops.slice(1).forEach((id,i)=>connect(stops[i],id));
  }
  function exits(place,x,y) {
    if(!place) return [];
    const [top,bottom,edge]=place.floor;
    const distance={left:x-edge,right:28-edge-x,up:y-top,down:bottom-y};
    return Object.entries(routes.get(place.id)).flatMap(([dir,ids])=>
      distance[dir] <= (dir==="up" || dir==="down" ? .85 : 1.25)
        ? ids.map(id=>({dir,id})) : []);
  }
  const portrait=(w,h)=>h>w*1.06;
  function picture(id,w,h) {
    return "/assets/places/"+(portrait(w,h)?"portrait/":"")+id+".webp";
  }
  // A fixed stage for each location. Preserve the horizontal field of view and
  // spread the same rows over the taller illustrated floor on a phone.
  function placeProjection(w,h) {
    const tall=portrait(w,h);
    const width=tall?w:Math.min(w,h*1.5), height=tall?h:Math.min(h,width/1.5);
    const left=(w-width)/2, top=(h-height)/2;
    const u=width/36, row=tall ? height*.038 : height/24;
    const ox=left, oy=top+height*(tall?.415:12.5/24);
    return {
      u,v:row/2,ox,oy,reference:null,stage:{left,top,width,height,tall},
      project(x,y,z=0) {return [ox+(x+3.5)*u, oy+y*row-z*u];},
      at(px,py) {return [Math.floor((px-ox)/u-3.5), Math.floor((py-oy)/row)];}
    };
  }
  function placeArt(ctx,picture,{left,top,width,height,tall}) {
    // Fit tablet and compact phone ratios by adjusting the open floor, keeping
    // furniture, rooftops and small foreground props at their painted proportions.
    if (!tall) return ctx.drawImage(picture,left,top,width,height);
    const w=picture.width, h=picture.height;
    const unit=Math.min(width*h/w, height/.77);
    const skyline=.38, border=.16, a=unit*skyline, b=unit*border;
    ctx.drawImage(picture,0,0,w,h*skyline,0,0,width,a);
    ctx.drawImage(picture,0,h*skyline,w,h*(1-skyline-border),0,a-.5,width,height-a-b+1);
    ctx.drawImage(picture,0,h*(1-border),w,h*border,0,height-b,width,b);
  }
  // Inverse of the painted floor axes, also for steering diagonally.
  function steer(room,x,y) {
    if(!room.startsWith("home:")) return [x,y];
    const {axisX:[a,b],axisY:[c,d]}=town.room.reference;
    const vx=x*d-y*c, vy=y*a-x*b, len=Math.hypot(vx,vy)||1;
    return [vx/len,vy/len];
  }
  function yard(ctx,image,width,height,g) {
    ctx.drawImage(image,0,0,width,height);
    const k=g.u/g.reference.unit;
    ctx.save();
    ctx.translate(g.ox-452*k,g.oy-300*k);
    ctx.scale(k,k);
    ctx.fillStyle="#51351742";
    ctx.beginPath();ctx.ellipse(434,589,407,186,-.08,0,Math.PI*2);ctx.fill();
    ctx.restore();
    g.garden=true;
  }

  // The rest poses are attached to actual furniture bounds, including moved pieces.
  function rest(ctx,box,point,p,Walk,opt,g,colors) {
    const sleep=point.kind==="sleep";
    const w=box.right-box.left, h=box.bottom-box.top;
    const profile=(!p.avatar_style || p.avatar_style==="profile") && opt.images?.get(p.avatar_images?.front);
    const pose=Walk.pose("front",.25,0);
    ctx.save();
    ctx.translate(box.left,box.top);
    if(!sleep) {
      // Hip on the cushion, lower legs hanging over its front edge, toes tipped up.
      const size=Math.min(w*.83,h*.96);
      ctx.translate(w*.50,h*.60);
      ctx.fillStyle="#52311f50";
      ctx.beginPath();ctx.ellipse(0,0,size*.29,size*.06,-.19,0,Math.PI*2);ctx.fill();
      pose.weight=1;
      pose.sitting=true;
      for(const leg of pose.legs) {
        leg.kneeX=leg.sign*19+21; leg.kneeY=-35;
        leg.x=leg.sign*21+24; leg.y=-14-leg.sign*4;
        leg.pitch=-.30; leg.arm=0;
      }
      ctx.rotate(-.065);
      Walk.draw(ctx,p,pose,0,size*.166,size,opt.artImages,profile,colors);
    } else {
      // Pillow at the headboard, body foreshortened down the bed's diagonal.
      const size=Math.min(w*.71,h*.85);
      ctx.save();ctx.translate(w*.32,h*.30);
      ctx.rotate(-.99);
      ctx.scale(1,.87);
      pose.sleeping=true;
      Walk.draw(ctx,p,pose,0,size*.705,size,opt.artImages,profile,colors);
      ctx.restore();
      const original=opt.artImages?.get("/assets/town-illustration/room-original.webp");
      const base=point.itemId==="default-0" && Math.abs(w/g.u-199/18)<.01;
      if(original && base) {
        // Redraw the original gingham quilt over the doll, retaining its real
        // edge, lace hem and highlights. Only the head rests above the fold.
        ctx.scale(w/199,h/178);
        ctx.beginPath();ctx.moveTo(40,104);ctx.quadraticCurveTo(61,82,124,58);
        ctx.lineTo(185,92);ctx.lineTo(196,140);ctx.lineTo(130,175);
        ctx.lineTo(38,140);ctx.closePath();ctx.clip();
        ctx.drawImage(original,298,228,199,178,0,0,199,178);
      } else {
        ctx.scale(w,h);
        ctx.beginPath();ctx.moveTo(.09,.59);ctx.quadraticCurveTo(.34,.38,.59,.34);
        ctx.lineTo(.94,.58);ctx.lineTo(.92,.81);ctx.lineTo(.49,.96);ctx.lineTo(.09,.8);
        ctx.closePath();ctx.fillStyle="#c77c72";ctx.fill();
        ctx.clip();ctx.strokeStyle="#ffeacf88";ctx.lineWidth=.04;
        for(let i=-.5;i<1.6;i+=.14){
          ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(1,i+.45);
          ctx.moveTo(0,i);ctx.lineTo(1,i-.45);ctx.stroke();
        }
      }
    }
    ctx.restore();
  }
  return {routes,exits,portrait,picture,placeProjection,placeArt,steer,yard,rest};
});
