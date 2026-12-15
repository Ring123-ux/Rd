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
      const size=h*(side?.92:.68);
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
      const size=h*(side?.92:.84);
      pose.sitting=!back&&!side;
      Walk.draw(ctx,p,pose,w*(side?.54:.5),h*(back?.66:side?.84:.815),size,opt.artImages,portrait,colors);
      ctx.beginPath();
      const edge=back?.065:side?.46:.86;
      ctx.moveTo(0,h*edge);
      ctx.quadraticCurveTo(.50*w,h*(edge-.06),w,h*edge);
    }
    ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.clip();
    DollTownInterior.drawSprite(ctx,opt.artImages,key,0,0,w,h);
    ctx.restore();
  }
  function rest(ctx,box,item,p,Walk,opt,colors) {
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
      const size=Math.min(w*.65,h*.78);
      const x=X(rear?.51:.48);
      ctx.fillStyle="#513c4942";
      ctx.beginPath();ctx.ellipse(x,h*.608,size*.32,size*.063,mirror?.18:-.18,0,Math.PI*2);ctx.fill();
      pose.sitting=!rear;
      Walk.draw(ctx,p,pose,x,h*(rear?.70:.785),size,opt.artImages,profile,colors);
    } else {
      const size=Math.min(w*.69,h*.66);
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
      DollTownInterior.drawSprite(ctx,opt.artImages,item.type+(rear?"-back":""),0,0,w,h);
    }
    ctx.restore();
  }
  return {atlas,pace,routes,exits,portrait,picture,placeProjection,placeArt,steer,yard,rest};
});
