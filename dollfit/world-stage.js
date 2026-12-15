/* Screen layout for the web game. All clients still share the same floor cells. */
(function(root, factory) {
  if(typeof module === "object" && module.exports) module.exports=factory(require("./world-town-data"));
  else root.TownStage=factory(root.DollTownData);
})(typeof window==="object"?window:this, function(town){
  "use strict";
  const atlas={
    home:[.30,.152,"我的小屋"],greenhouse:[.772,.221,"灵感花房"],
    "furniture-shop":[.224,.315,"家具工坊"],florist:[.601,.357,"种子铺"],
    fountain:[.783,.449,"喷泉广场"],clinic:[.257,.486,"宠物商店"],
    "photo-studio":[.634,.602,"娃友相馆"],river:[.77,.689,"花溪河"],
    "middle-bridge":[.258,.689,"花溪木桥"],tailor:[.197,.898,"裁缝小铺"],park:[.702,.899,"风铃公园"]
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
  const portrait=(w,h)=>h>w*1.06;
  function picture(id,w,h) {
    if(id==="clinic" && portrait(w,h))return "/assets/places/portrait/petshop.webp";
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
      // Mask the lower body with the front of the actual bed, at any position.
      if(typeof DollTownInterior!=="undefined"){
        ctx.beginPath();ctx.moveTo(.07*w,.64*h);
        ctx.quadraticCurveTo(.34*w,.36*h,.58*w,.30*h);
        ctx.lineTo(w,.48*h);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.clip();
        const bed=(opt.roomItems||[]).find(i=>i.id===point.itemId);
        DollTownInterior.drawSprite(ctx,opt.artImages,bed?.rotation>=2?"bed-back":"bed",0,0,w,h,!!(bed?.rotation%2));
      }
    }
    ctx.restore();
  }
  return {atlas,pace,routes,exits,portrait,picture,placeProjection,placeArt,steer,yard,rest};
});
