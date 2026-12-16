/* Screen layout for the web game. All clients still share the same floor cells. */
(function(root, factory) {
  if(typeof module === "object" && module.exports) module.exports=factory(require("./world-town-data"));
  else root.TownStage=factory(root.DollTownData);
})(typeof window==="object"?window:this, function(town){
  "use strict";
  // Coordinates on the 1086×1448 meadow, pinned just under each door.
  // The map and its hit targets share one element through WebView resizes.
  const atlas={
    home:[.310,.159,"我的小屋"],greenhouse:[.721,.225,"灵感花房"],
    "furniture-shop":[.280,.338,"家具工坊"],florist:[.653,.359,"种子铺"],
    fountain:[.759,.468,"喷泉广场"],clinic:[.263,.504,"宠物商店"],
    "photo-studio":[.527,.604,"娃友相馆"],river:[.695,.698,"花溪河"],
    "middle-bridge":[.318,.711,"花溪木桥"],tailor:[.273,.902,"裁缝小铺"],park:[.687,.899,"风铃公园"]
  };
  const routes=new Map(Object.keys(atlas).map(id=>[id,{}]));
  function road(row,dir,opposite) {
    const ids=row.split(" ");
    ids.slice(1).forEach((id,i)=>{
      (routes.get(ids[i])[dir] ||= []).push(id);
      (routes.get(id)[opposite] ||= []).push(ids[i]);
    });
  }
  for(const r of ["home greenhouse","furniture-shop florist","clinic fountain","clinic photo-studio",
      "middle-bridge river","tailor park"])road(r,"right","left");
  for(const r of ["home furniture-shop clinic middle-bridge tailor","greenhouse florist fountain photo-studio river park",
      "florist photo-studio","photo-studio middle-bridge","middle-bridge park"])road(r,"down","up");
  function pace(g,x,y) {
    if(!g?.project || !g.reference && !g.stage) return 1;
    const [a,b]=g.project(0,0),[c,d]=g.project(1,0),[e,f]=g.project(0,1);
    const xx=c-a,xy=d-b,yx=e-a,yy=f-b;
    const step=Math.hypot(xx*x+yx*y,xy*x+yy*y);
    const mean=(Math.hypot(xx,xy)+Math.hypot(yx,yy))/2;
    const minAxis=Math.abs(xx*yy-xy*yx)/Math.hypot(xx,xy,yx,yy);
    return step?Math.min(mean,minAxis*2.12)/step:1;
  }
  function exits(place,x,y) {
    if(!place) return [];
    const [top,bottom,edge]=place.floor;
    const distance={left:x-edge,right:28-edge-x,up:y-top,down:bottom-y};
    return Object.entries(routes.get(place.id)||{}).flatMap(([dir,ids])=>
      distance[dir] <= (dir==="up" || dir==="down" ? .85 : 1.25)
        ? ids.map(id=>({dir,id})) : []);
  }
  const portrait=(w,h)=>h>=w;
  function picture(id,w,h) {
    if(portrait(w,h) && id!=="home" && atlas[id])
      return "/assets/places/portrait/hd/"+(id==="clinic"?"petshop":id)+".webp";
    return "/assets/places/"+(portrait(w,h)?"portrait/":"")+id+".webp";
  }
  // One scale for both axes. Keep the roof and doorway in view and let the
  // bottom of the open ground run offscreen when browser bars take up space.
  function backdrop(w,h,imageWidth,imageHeight,anchor) {
    const scale=Math.max(w/imageWidth,h/imageHeight);
    const width=imageWidth*scale,height=imageHeight*scale;
    return [(w-width)/2,(h-height)*anchor,width,height];
  }
  const horizon={park:.42,fountain:.43,river:.43,"middle-bridge":.40,clinic:.455,"furniture-shop":.45};
  const venueAnchor=.07;
  function placeProjection(w,h,place) {
    const tall=portrait(w,h);
    const width=tall?w:Math.min(w,h*1.5), height=tall?h:Math.min(h,width/1.5);
    const left=(w-width)/2, top=(h-height)/2;
    const u=width/36, ox=left;
    let row=height/24,oy=top+12.5*row;
    const [first,last]=place?.floor || [1,9];
    if(tall) {
      // The venues are painted on 1:2 sheets. Anchor the first playable row
      // near the shop threshold, and keep the nearest row above the dock.
      const [,sky,,artHeight]=backdrop(width,height,1,2,venueAnchor);
      const rear=Math.min(height*.68,Math.max(height*.445,sky+artHeight*(horizon[place?.id]??.48)));
      // The last half-cell includes the joystick's fractional travel. Leave
      // only a shadow margin. Tap and joystick still use the server's grid.
      row=(height-6-rear)/(last-first+.5);
      oy=rear-(first+.5)*row;
    }
    return {
      u,v:row/2,ox,oy,reference:null,stage:{left,top,width,height,tall},
      project(x,y,z=0) {return [ox+(x+3.5)*u, oy+y*row-z*u];},
      at(px,py) {
        const y=Math.floor((py-oy)/row);
        return [Math.floor((px-ox)/u-3.5), tall?Math.min(last,y):y];
      }
    };
  }
  function placeArt(ctx,picture,{left,top,width,height,tall}) {
    if (!tall) return ctx.drawImage(picture,left,top,width,height);
    ctx.drawImage(picture,...backdrop(width,height,picture.width,picture.height,venueAnchor));
  }
  // Inverse of the painted floor axes, also for steering diagonally.
  function steer(room,x,y) {
    if(!room.startsWith("home:")) return [x,y];
    const {axisX:[a,b],axisY:[c,d]}=town.room.reference;
    const vx=x*d-y*c, vy=y*a-x*b, len=Math.hypot(vx,vy)||1;
    return [vx/len,vy/len];
  }
  function yard(ctx,image,width,height,g) {
    if(image)ctx.drawImage(image,...backdrop(width,height,image.width,image.height,.18));
    const k=g.u/g.reference.unit;
    ctx.save();
    ctx.translate(g.ox-452*k,g.oy-300*k);
    ctx.scale(k,k);
    ctx.fillStyle="#51351742";
    ctx.beginPath();ctx.ellipse(434,589,407,186,-.08,0,Math.PI*2);ctx.fill();
    ctx.restore();
    g.garden=true;
  }

  // Normalised anchors follow the actual cushion, pillow and foreground
  // silhouettes in the knitted atlas. Draw the doll at the furniture's depth.
  // Straight-on and profile views have different cushion and quilt lines.
  function axialRest(ctx,box,item,p,Walk,opt,colors){
    const {key,angle,flip}=DollTownInterior.view(item);
    const bed=item.type==="bed", side=angle===2||angle===6, back=angle===4;
    const w=box.right-box.left,h=box.bottom-box.top;
    const pose=Walk.pose(!bed&&back?"back":side&&!bed?"right":"front",0,0);
    const portrait=(!p.avatar_style||p.avatar_style==="profile")&&opt.images?.get(p.avatar_images?.[pose.view]);
    ctx.save();
    ctx.translate(box.left+(flip?w:0),box.top);
    if(flip)ctx.scale(-1,1);
    if(bed){
      const size=opt.actorHeight??w*.68;
      pose.sleeping=true;
      ctx.save();
      ctx.translate(w*(side?.32:.5),h*(side?.385:back?.115:.208));
      if(side){
        ctx.rotate(-1.28);
        ctx.beginPath();ctx.rect(-size/2,-.31*size,size,.675*size);ctx.clip();
      }
      Walk.draw(ctx,p,pose,0,size*.73,size,opt.artImages,portrait,colors);
      ctx.restore();
      ctx.beginPath();
      if(side){
        ctx.moveTo(0,0);ctx.lineTo(.14*w,0);ctx.lineTo(.14*w,.6*h);
        ctx.lineTo(.45*w,.6*h);ctx.lineTo(.5*w,.37*h);ctx.lineTo(w,.37*h);
      }else{
        ctx.moveTo(0,h*(back?.20:.49));ctx.quadraticCurveTo(.5*w,h*(back?-.12:.30),w,h*(back?.20:.49));
      }
    }else{
      const size=opt.actorHeight??h*.84;
      pose.sitting=!back&&!side;
      Walk.draw(ctx,p,pose,w*(side?.54:.5),h*(back?.66:side?.84:.815),size,opt.artImages,portrait,colors);
      ctx.beginPath();
      const edge=back?.065:side?.46:.86;
      ctx.moveTo(0,h*edge);
      ctx.quadraticCurveTo(.50*w,h*(edge-.06),w,h*edge);
    }
    ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.clip();
    DollTownInterior.onPlane(ctx,{left:0,right:w},item,()=>DollTownInterior.drawSprite(ctx,opt.artImages,key,0,0,w,h));
    ctx.restore();
  }
  // These effects belong to the placed item, including when the room is resized.
  function furnitureEffect(ctx,box,item,opt){
    if(!opt.effects||opt.layout)return;
    const {lights,active}=opt.effects;
    const w=box.right-box.left,h=box.bottom-box.top;
    const x=box.left+w*.5,y=box.top+h*.24;
    if(lights.has(item.id)){
      const r=Math.max(w,h)*.83,light=ctx.createRadialGradient(x,y,0,x,y,r);
      light.addColorStop(0,"#ffffdbfa");light.addColorStop(.32,"#ffd479b0");light.addColorStop(1,"#ffbd5900");
      ctx.save();ctx.fillStyle=light;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();
    }
    if(!opt.time||active?.itemId!==item.id)return;
    const age=(opt.time-active.since)/1600;
    if(age<0||age>=1)return;
    const drip=active.kind==="water",steam=["tea","cook"].includes(active.kind);
    const r=Math.max(w,h)*.48;
    ctx.save();ctx.translate(x,y);
    for(let i=0;i<10;i++){
      const t=(age-i*.043)*1.8;
      if(t<=0||t>=1)continue;
      const dx=Math.sin(i*12.13)*r*.72,dy=drip?(t-.78)*r*1.62:-t*r*1.4;
      ctx.globalAlpha=.88*Math.sin(t*Math.PI);
      ctx.beginPath();
      if(steam){
        ctx.moveTo(dx,dy);ctx.bezierCurveTo(dx+r*.22,dy-r*.13,dx-r*.21,dy-r*.25,dx,dy-r*.39);
        ctx.lineWidth=r*.065;ctx.lineCap="round";ctx.strokeStyle="#fff9ec";ctx.stroke();
      }else{
        const s=r*(drip?.068:.07+.038*(i%3));
        const gradient=ctx.createRadialGradient(dx-s*.33,dy-s*.33,0,dx,dy,s);
        gradient.addColorStop(0,"#fff");gradient.addColorStop(.5,"#a2e0f9");gradient.addColorStop(1,"#5192cb");
        ctx.fillStyle=gradient;ctx.ellipse(dx,dy,s,s*(drip?1.6:1),0,0,Math.PI*2);ctx.fill();
      }
    }
    ctx.restore();
  }
  function rest(ctx,box,item,p,Walk,opt,colors) {
    if(opt.rest?.kind==="sit"&&["chair","armchair","stool","rug","wovenrug"].includes(item.type)){
      const pose=Walk.pose("front",0,0);pose.sitting=true;
      const portrait=(!p.avatar_style||p.avatar_style==="profile")&&opt.images?.get(p.avatar_images?.front);
      const h=box.bottom-box.top,seat={chair:.75,armchair:.78,stool:.47,rug:.60,wovenrug:.60}[item.type];
      Walk.draw(ctx,p,pose,(box.left+box.right)/2,box.top+h*seat,opt.actorHeight,opt.artImages,portrait,colors);
      return;
    }
    if(item.type.startsWith("edition") && typeof DollTownInterior!=="undefined"){
      const w=box.right-box.left,h=box.bottom-box.top, size=opt.actorHeight;
      const bed=opt.rest?.kind==="sleep", pose=Walk.pose("front",0,0);
      const portrait=(!p.avatar_style||p.avatar_style==="profile")&&opt.images?.get(p.avatar_images?.front);
      pose.sleeping=bed;pose.sitting=!bed;
      DollTownInterior.onPlane(ctx,box,item,()=>{
        ctx.save();
        ctx.translate(box.left,box.top);
        const flip=DollTownInterior.view(item).flip;
        if(flip){ctx.translate(w,0);ctx.scale(-1,1)}
        const canopy=item.type==="edition18", moon=item.type==="edition11";
        const cx=w*(moon?.475:bed?.415:.508),cy=h*(moon?.498:canopy?.665:bed?.358:.826);
        ctx.save();ctx.translate(cx,cy);
        if(bed)ctx.rotate(moon?-.68:-.36);
        Walk.draw(ctx,p,pose,0,bed?size*.72:0,size,opt.artImages,portrait,colors);
        ctx.restore();
        ctx.beginPath();
        const edge=bed?cy+.11*h:.86*h;
        ctx.moveTo(0,edge+.1*h);ctx.quadraticCurveTo(.48*w,edge-.09*h,w,edge);
        ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.clip();
        DollTownInterior.drawSprite(ctx,opt.artImages,item.type,0,0,w,h);
        ctx.restore();
      });
      return;
    }
    if(item.rotation>=4 && typeof DollTownInterior!=="undefined")
      return axialRest(ctx,box,item,p,Walk,opt,colors);
    const bed=item.type==="bed", rear=item.rotation>=2, mirror=!!(item.rotation%2);
    const w=box.right-box.left,h=box.bottom-box.top;
    const pose=Walk.pose(!bed&&rear?"back":"front",.25,0);
    const X=f=>(mirror?1-f:f)*w;
    const profile=(!p.avatar_style || p.avatar_style==="profile") && opt.images?.get(p.avatar_images?.[pose.view]);
    ctx.save();
    ctx.translate(box.left,box.top);
    if(!bed) {
      const size=opt.actorHeight??w*.65;
      const x=X(rear?.51:.48);
      ctx.fillStyle="#513c4942";
      ctx.beginPath();ctx.ellipse(x,h*.608,size*.32,size*.063,mirror?.18:-.18,0,Math.PI*2);ctx.fill();
      pose.sitting=!rear;
      Walk.draw(ctx,p,pose,x,h*(rear?.70:.785),size,opt.artImages,profile,colors);
    } else {
      const size=opt.actorHeight??w*.65;
      pose.sleeping=true;
      ctx.save();
      ctx.translate(X(rear?.57:.318),h*(rear?.21:.285));
      ctx.rotate((mirror?-1:1)*(rear?1.02:-.91));
      // Hide the part inside the quilt even where its far edge is transparent.
      ctx.beginPath();ctx.rect(-size/2,-size*.34,size,size*.66);ctx.clip();
      Walk.draw(ctx,p,pose,0,size*.73,size,opt.artImages,profile,colors);
      ctx.restore();
    }
    // Repaint just the quilt, headboard or near armrest over the matching
    // part of the pose. A flipped piece has the same mask in local space.
    if(typeof DollTownInterior!=="undefined"){
      if(mirror){ctx.translate(w,0);ctx.scale(-1,1)}
      ctx.beginPath();
      if(bed&&!rear) {
        ctx.moveTo(0,.68*h);
        ctx.bezierCurveTo(.21*w,.54*h,.40*w,.283*h,.645*w,.304*h);
        ctx.lineTo(w,.56*h);
      } else if(bed) {
        ctx.moveTo(0,.41*h);
        ctx.quadraticCurveTo(.22*w,.20*h,.474*w,.20*h);
        ctx.lineTo(.50*w,.16*h);
        ctx.bezierCurveTo(.56*w,.065*h,.72*w,.066*h,.82*w,.08*h);
        ctx.lineTo(w,.05*h);
      } else if(rear) {
        ctx.moveTo(0,.48*h);ctx.lineTo(.22*w,.27*h);
        ctx.quadraticCurveTo(.34*w,.11*h,.66*w,.077*h);
        ctx.lineTo(w,.24*h);
      } else {
        ctx.moveTo(0,.36*h);ctx.lineTo(.27*w,.55*h);
        ctx.lineTo(.36*w,.685*h);ctx.lineTo(.37*w,h);
        ctx.lineTo(w,h);
      }
      ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.clip();
      DollTownInterior.onPlane(ctx,{left:0,right:w},item,()=>DollTownInterior.drawSprite(ctx,opt.artImages,item.type+(rear?"-back":""),0,0,w,h));
    }
    ctx.restore();
  }
  // Pixel coordinates live on the artwork, so both effects follow the
  // same cover crop as the venue through browser toolbar changes.
  const parkPlate="/assets/places/portrait/hd/park-frame.webp";
  function artSpace(stage,w,h){
    const [left,top,width,height]=stage.tall?
      backdrop(stage.width,stage.height,w,h,venueAnchor):[stage.left,stage.top,stage.width,stage.height];
    return {left,top,sx:width/w,sy:height/h};
  }
  function fountain(ctx,stage,time){
    if(!stage.tall||!time)return;
    const {left,top,sx,sy}=artSpace(stage,560,1120);
    ctx.save();ctx.translate(left,top);ctx.scale(sx,sy);ctx.lineCap="round";
    // Start at each lip, accelerate down the falls, then break into spray.
    const streams=[[179,143,156,233,16],[262,143,291,233,18],
      [115,235,104,351,14],[162,240,143,358,20],[285,240,302,361,20],[338,234,351,351,13]];
    const t=time/1000;
    for(const [x,y,a,b,w] of streams){
      const offset=x*.317;
      ctx.save();
      for(let j=0;j<7;j++){
        const side=(j/6-.5)*w;
        const u=(t*(1.12+j*.077)+offset+j*.389)%1;
        const point=r=>[a+(x-a)*(1-r)**3+side*(.54+.46*r)+Math.sin(8*r+t*3+j)*1.15,
          y+(b-y)*r*r];
        const from=point(Math.max(0,u-.13)),to=point(u);
        ctx.beginPath();ctx.moveTo(...from);ctx.lineTo(...to);
        ctx.strokeStyle=j%3?"#faffffcd":"#8df1ffbf";ctx.lineWidth=j%3?1.55:2.9;ctx.stroke();
        const q=(t*(1.8+j*.14)+offset+j*.43)%1;
        ctx.beginPath();ctx.arc(a+side*(.72+q*1.24),b-36*q*(1-q)+2*q,1.3+.8*q,0,Math.PI*2);
        ctx.fillStyle="#efffff";ctx.globalAlpha=(1-q)*.94;ctx.fill();ctx.globalAlpha=1;
      }
      for(let i=0;i<2;i++){
        const r=(t*1.4+offset+i*.5)%1;
        ctx.beginPath();ctx.ellipse(a,b,w*.32+r*w*.92,1.3+4*r,0,0,Math.PI*2);
        ctx.strokeStyle="#f1ffff";ctx.globalAlpha=.95*(1-r);ctx.lineWidth=1.8;ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function pendulum(time,start){
    if(!time)return {x:0,y:0,depth:0,tilt:0};
    const t=Math.max(0,time-start)/1000;
    const theta=.53*Math.sin(2*Math.PI*t/2.65)*Math.min(1,t/.75);
    // Project the arc into the park camera. Perspective changes the position
    // of the seat. The doll keeps the same drawing scale as a standing player.
    const z=Math.sin(theta);
    return {x:z*52,y:283*(Math.cos(theta)-1)+z*91,depth:z,tilt:-theta*.11};
  }
  function swing(ctx,g,opt,picture,player,Walk,height,colors,hits){
    const art=artSpace(g.stage,886,1774),{left,top,sx,sy}=art;
    for(const [i,cx] of [355,554].entries()){
      hits.push({left:left+(cx-87)*sx,right:left+(cx+87)*sx,top:top+466*sy,bottom:top+698*sy,
        point:{kind:"swing",title:"荡秋千",x:i?18:10,y:1,seat:i,placeId:"park"}});
    }
    if(!player||opt.rest?.kind!=="swing")return;
    const i=opt.rest.seat, cx=i?554:355,cy=i?626:619;
    const pose=Walk.pose("front",0,0);pose.sitting=true;
    const profile=(!player.avatar_style||player.avatar_style==="profile")&&opt.images?.get(player.avatar_images?.front);
    const arc=pendulum(opt.time,opt.rest.since);
    const x=cx+arc.x,y=cy+arc.y;
    ctx.save();ctx.translate(left,top);ctx.scale(sx,sy);
    ctx.fillStyle="#233a1c50";
    ctx.beginPath();ctx.ellipse(x,706+arc.depth*92,85+arc.depth*6,14+arc.depth*6,0,0,Math.PI*2);ctx.fill();
    // Both suspension ropes stay fixed at the crossbar; their lower ends
    // and the rider are evaluated from the very same pendulum sample.
    const anchors=i?[498,609]:[306,403];
    for(const ax of anchors){
      const bx=x+ax-cx,by=y-4;
      ctx.save();ctx.translate(ax,350);
      const len=Math.hypot(by-350,bx-ax);
      ctx.rotate(-Math.atan2(bx-ax,by-350));
      ctx.drawImage(picture,ax-7,383,14,137,-7,0,14,len-70);
      ctx.drawImage(picture,ax-11,524,22,82,-11,len-85,22,88);
      ctx.restore();
      ctx.drawImage(picture,ax-15,295,30,85,ax-15,295,30,85);
    }
    ctx.translate(x,y);
    ctx.save();
    ctx.beginPath();ctx.moveTo(-82,-5);ctx.bezierCurveTo(-75,-34,62,-34,80,-7);
    ctx.bezierCurveTo(101,58,-103,57,-82,-5);ctx.closePath();ctx.clip();
    ctx.drawImage(picture,cx-93,cy-36,186,87,-93,-36,186,87);
    ctx.restore();
    const size=height/sx;
    ctx.rotate(arc.tilt);
    Walk.draw(ctx,player,pose,0,size*.216,size,opt.artImages,profile,colors);
    ctx.restore();
  }
  return {furnitureEffect,parkPlate,artSpace,pendulum,fountain,swing,atlas,pace,routes,exits,portrait,picture,placeProjection,placeArt,steer,yard,rest};
});
