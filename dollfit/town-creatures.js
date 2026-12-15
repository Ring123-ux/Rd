"use strict";
// Following updates the companion's position only. Keep the original artwork still.
window.TownCreatures=function({myId,artImages,loadArtwork,post,toast}){
 const positions=new Map();
 let points=[],lastTouch=-Infinity;
 function reset(){lastTouch=-Infinity;positions.clear();points=[]}
 function pet(point,s,g,live){
   const now=performance.now();
   if(now-lastTouch<1000)return;
   lastTouch=now;
   const key=point.item||"wild-"+DollTown.places.get(s.room).animal.art;
   if(live)return post("stroke",{item:key}).then(d=>toast("♥ 好感度 +1  ·  "+d.affection[key]));
   toast("♥ 好喜欢你！");
 }
 function paint(ctx,art,x,y,h){
   const url="/assets/places/"+art+".webp",sprite=artImages.get(url);
   if(!sprite){loadArtwork(url);return}
   const w=h*sprite.width/sprite.height;
   ctx.drawImage(sprite,x-w/2,y-h,w,h);
 }
 function add(ctx,s,g,height,opt,entities,hits){
   points=[];
   if(opt.layout)return;
   const present=new Set(),here=s.room.startsWith("home:");
   for(const p of s.players){
     const uid=p.user.id,mine=uid===myId(),pets=mine?Village.data?.pets:p.companions;
     let i=0;
     for(const [art,mode] of Object.entries(pets||{})){
       const home=mode==="home";
       if(home && s.room!=="home:"+uid)continue;
       const key=mine?art:uid+"-"+art;
       present.add(key);
       let x=p.drawX??p.x,y=p.drawY??p.y;
       const pos=positions.get(key);
       if(home){
         let k=0;
         do{
           const n=(i+k++)%32;
           x=3+Math.floor(n%5*(DollRoom.width-6)/4); y=3+Math.floor(Math.floor(n/5)*(DollRoom.height-6)/6);
         }while(k<32&&!DollTown.walkable(s.room,x,y));
         i+=k;
       }else{
         const dx=here?2.45:Math.max(2.4,Math.min(6,height*.65/g.u));
         let side=here?(x<DollRoom.width*.5?1:-1):x<11?1:x>17?-1:(pos?.side||-1);
         // Leave a clear gap around a shopkeeper during conversation.
         if(!here&&y<3.5&&Math.abs(x+dx*side-10)<3)side=-side;
         for(const [a,b] of [[dx*side,here?-dx*side:0],[-dx*side,here?dx*side:0],[0,2],[0,-2],[1,0]]){
           if(DollTown.walkable(s.room,Math.round(x+a),Math.round(y+b))){x+=a;y+=b;break}
         }
       }
       const moving=pos&&Math.hypot(x-pos.x,y-pos.y)>.25;
       if(pos&&!home&&opt.time){
         const fraction=1-Math.exp(-Math.max(0,opt.time-pos.at)/120);
         x=pos.x+(x-pos.x)*fraction;y=pos.y+(y-pos.y)*fraction;
       }
       positions.set(key,{x,y,side:x>p.x?1:-1,at:opt.time});
       const [a,b]=g.project(x+.5,y+.5),size=Math.max(34,height*.5);
       const point={kind:"companion",title:"抚摸",x:Math.round(x),y:Math.round(y),item:art,follow:!home};
       if(mine && !moving)points.push(point);
       entities.push({depth:here?x+y+1:y+.05,paint(){
         ctxForPet(ctx,a,b,size,art);
         if(mine)hits.push({left:a-size*.55,right:a+size*.55,top:b-size,bottom:b+4,point});
       }});
     }
   }
   for(const key of positions.keys())if(!present.has(key))positions.delete(key);
 }
 function ctxForPet(ctx,x,y,h,id){
   ctx.save();ctx.fillStyle="#74412139";ctx.beginPath();ctx.ellipse(x,y,h*.34,h*.065,0,0,2*Math.PI);ctx.fill();ctx.restore();
   paint(ctx,id,x,y,h);
 }
 function nearest(s){
   return points.filter(p=>Math.hypot(p.x-s.x,p.y-s.y)<=2.15)
     .sort((a,b)=>Math.hypot(a.x-s.x,a.y-s.y)-Math.hypot(b.x-s.x,b.y-s.y))[0];
 }
 return {reset,pet,paint,add,nearest};
};
