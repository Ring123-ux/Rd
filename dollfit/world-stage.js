/* Screen layout for the web game. All clients still share the same floor cells. */
(function(root, factory) {
  if(typeof module === "object" && module.exports) module.exports=factory(require("./world-town-data"),require("./world-interior"));
  else root.TownStage=factory(root.DollTownData,root.DollTownInterior);
})(typeof window==="object"?window:this, function(town,Interior){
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

  // Contact points are in scene pixels after projecting the seat or pillow.
  // Keep the puppet upright even when the furniture has a sloping baseline.
  function sit(ctx,Walk,draw,size,{x,y,dir,yaw=dir*45}){
    const facing=dir===4?"back":dir===0?"front":dir<4?"left":"right";
    const pose=Walk.pose(facing,0,0);
    pose.sitting=true;
    if(dir)pose.restRow=dir===4?5:Math.min(dir,8-dir)-1;
    // The nearest turnaround supplies the silhouette. Project the
    // remaining angle onto the cushion, keeping the spine vertical.
    const rad=yaw*Math.PI/180,dx=Math.sin(rad),depth=Math.cos(rad);
    ctx.save();ctx.fillStyle="#54372548";ctx.beginPath();
    ctx.ellipse(x,y,size*.29,size*.049,dx*.1,0,2*Math.PI);ctx.fill();ctx.restore();
    draw(pose,x-dx*size*.096,y+size*(.071+.039*depth));
  }

  function lie(ctx,Walk,draw,size,{x,y,dir,profile=false,flip=false,cover=.29}){
    const pose=Walk.pose(flip?"left":"front",0,0);
    pose.sleeping=true;
    pose.restRow=profile?4:3;
    ctx.save();ctx.translate(x,y);
    ctx.rotate(dir*Math.PI/180);
    // The quilt starts at the shoulders. The side sleeper has the head
    // at 28% of the sprite width rather than directly over the hips.
    const edge=cover*size;
    ctx.beginPath();
    if(profile){
      const sign=flip?-1:1;
      ctx.moveTo(-sign*size,-size);ctx.lineTo(sign*(edge+size*.17),-size);
      ctx.quadraticCurveTo(sign*edge,0,sign*(edge+size*.17),size);
      ctx.lineTo(-sign*size,size);
    }else{
      ctx.moveTo(-size,-size);ctx.lineTo(size,-size);ctx.lineTo(size,edge+size*.11);
      ctx.quadraticCurveTo(0,edge-size*.11,-size,edge+size*.11);
    }
    ctx.closePath();ctx.clip();
    draw(pose,profile?(flip?-1:1)*size*.22:0,size*(profile?.465:.708));
    ctx.restore();
  }
  // Place the effect at the wick, leaves, spout or keys, in sprite space.
  const effectAnchors={tablelamp:[.5,.24],lamp:[.5,.19],candle:[.5,.09],
    piano:[.49,.48],radio:[.32,.36],kitchen:[.62,.34],fridge:[.44,.43],
    bathtub:[.5,.43],basin:[.49,.31],mug:[.44,.11],table:[.49,.18],roundtable:[.48,.20]};
  function furnitureEffect(ctx,box,item,opt){
    if(!opt.effects||opt.layout)return;
    const {lights,active}=opt.effects;
    const lit=lights.has(item.id);
    if(!lit&&(!opt.time||active?.itemId!==item.id))return;
    const w=box.right-box.left,h=box.bottom-box.top;
    const [ax,ay]=effectAnchors[item.type]||[.5,.24];
    const projected=item.rotation!=null;
    const {scale,shear}=projected?Interior.projection(item):{scale:1,shear:0};
    const dx=(ax-.5)*w*(projected&&Interior.view(item).flip?-1:1);
    const x=box.left+w*.5+dx*scale,y=box.top+h*ay+dx*shear;
    if(lit){
      const r=Math.max(w,h)*.83,light=ctx.createRadialGradient(x,y,0,x,y,r);
      light.addColorStop(0,"#ffffdbfa");light.addColorStop(.32,"#ffd479b0");light.addColorStop(1,"#ffbd5900");
      ctx.save();ctx.fillStyle=light;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();
    }
    if(!opt.time||active?.itemId!==item.id)return;
    const age=(opt.time-active.since)/1600;
    if(age<0||age>=1)return;
    const drip=active.kind==="water",steam=["tea","cook"].includes(active.kind);
    const music=active.kind==="piano"||active.kind==="radio";
    const r=Math.max(w,h)*.48;
    ctx.save();ctx.translate(x,y);
    for(let i=0;i<10;i++){
      const t=(age-i*.043)*1.8;
      if(t<=0||t>=1)continue;
      const dx=Math.sin(i*12.13)*r*.72,dy=drip?(t-.78)*r*1.62:-t*r*1.4;
      ctx.globalAlpha=.88*Math.sin(t*Math.PI);
      ctx.beginPath();
      if(music){
        ctx.fillStyle="#fff4c4";ctx.strokeStyle="#754e34";ctx.lineWidth=r*.03;
        ctx.ellipse(dx,dy,r*.10,r*.069,-.4,0,Math.PI*2);
        ctx.fill();ctx.stroke();
        ctx.beginPath();ctx.moveTo(dx+r*.087,dy);ctx.lineTo(dx+r*.087,dy-r*.31);
        ctx.lineTo(dx+r*.21,dy-r*.26);ctx.lineWidth=r*.047;ctx.strokeStyle="#fff4c4";ctx.stroke();
      }else if(steam){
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
  // Local coordinates measured on the individual camera views. Headings
  // are clockwise from the front. Only the frame itself is mirrored.
  const cushions={
    sofa:[.64,.60,.58,.59,.58],armchair:[.64,.56,.57,.60,.57],
    chair:[.61,.57,.60,.58,.59],stool:[.25],rug:[.48],wovenrug:[.48],
    edition02:[.56,.60,.56,.54,.55],edition06:[.56,.59,.56,.54,.55],
    edition10:[.57,.56,.56,.54,.55],edition13:[.62,.64,.60,.59,.58],
    edition19:[.65,.66,.62,.62,.59]
  };
  // Per bed: pillow centre in the front, diagonal, side and reverse views.
  const pillows={
    bed:       [[.50,.23],[.32,.30],[.29,.31],[.54,.18]],
    edition01: [[.50,.28],[.40,.31],[.29,.34],[.53,.15]],
    edition05: [[.50,.46],[.39,.44],[.31,.42],[.52,.19]],
    edition11: [[.39,.48],[.40,.49],[.36,.48],[.51,.32]],
    edition14: [[.50,.25],[.38,.26],[.28,.28],[.51,.17]],
    edition18: [[.50,.53],[.42,.59],[.32,.53],[.51,.50]]
  };
  function rest(ctx,box,item,p,Walk,opt,colors){
    const {key,angle,flip}=Interior.view(item),w=box.right-box.left,h=box.bottom-box.top;
    const dir=Math.min(angle,8-angle),size=opt.actorHeight;
    const {scale,shear,delta}=Interior.projection(item);
    const contact=(u,v)=>{
      const dx=(flip?.5-u:u-.5)*w;
      return {x:box.left+w*.5+dx*scale,y:box.top+v*h+dx*shear};
    };
    const draw=(pose,x,y)=>Walk.draw(ctx,p,pose,x,y,size,opt.artImages,null,colors);
    const bed=pillows[item.type];
    if(bed){
      const point=contact(...bed[Math.min(3,dir)]);
      const side=dir===1||dir===2;
      lie(ctx,Walk,draw,size,{...point,dir:(dir===1?(flip?-31:31):0)+delta*(side?.49:.63),
        profile:side,flip,cover:side?.32:.27});
    }else{
      const seat=cushions[item.type];
      if(!seat)return;
      const point=contact(dir===2?.55:.5,seat[dir]??seat[0]);
      sit(ctx,Walk,draw,size,{...point,dir:angle,yaw:angle*45+delta});
    }
    // Restore only the foreground of an armrest, headboard or canopy.
    // Apply the same projection and source frame used for the furniture.
    if(!bed&&["stool","rug","wovenrug"].includes(item.type))return;
    Interior.onPlane(ctx,box,item,()=>{
      ctx.save();ctx.translate(box.left+(flip?w:0),box.top);
      if(flip)ctx.scale(-1,1);
      ctx.beginPath();
      if(dir>=3){
        const edge=bed?(item.type==="edition18"?.69:.235):.13;
        ctx.moveTo(0,h*(edge+.12));ctx.quadraticCurveTo(.46*w,h*(edge-.14),w,h*(edge+.11));
      }else if(bed){
        if(item.type==="edition18"){
          ctx.rect(0,0,w,h*.17);ctx.rect(0,0,w*.152,h);ctx.rect(w*.84,0,w*.16,h);
        }
        if(dir===2){
          ctx.moveTo(.48*w,h);ctx.lineTo(.52*w,.42*h);ctx.lineTo(w,.41*h);
        }else{
          const edge=bed[dir][1]+(dir?.27:.24);
          ctx.moveTo(0,(edge+.15)*h);
          ctx.quadraticCurveTo(w*.37,(edge-.12)*h,w,(edge+(dir?-.12:.15))*h);
        }
      }else if(dir===2 && item.type!=="chair"){
        ctx.moveTo(0,h*.47);ctx.quadraticCurveTo(w*.55,h*.31,w,h*.46);
      }else if(dir===1 && item.type!=="chair"){
        ctx.moveTo(0,h*.38);ctx.lineTo(w*.18,h*.50);ctx.lineTo(w*.23,h*.89);ctx.lineTo(w,h);
      }else{
        ctx.restore();return;
      }
      ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.clip();
      Interior.drawSprite(ctx,opt.artImages,key,0,0,w,h);
      ctx.restore();
    });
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
  return {furnitureEffect,parkPlate,artSpace,pendulum,fountain,swing,atlas,pace,routes,exits,portrait,picture,placeProjection,placeArt,steer,yard,rest,sit,lie};
});
