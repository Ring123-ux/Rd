"use strict";
(function(root){
// The follower stores a trail in floor coordinates. Travel is measured in
// projected pixels so a turn on an isometric floor never changes its speed.
// A scene change is the only time a position is initialized beside the owner.
function createTrail(){
 const tracks=new Map();
 const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 function follow(key,{owner,at,gap,spawn,project=point=>point,clear=()=>true,route}){
   let t=tracks.get(key);
   const distance=(a,b)=>length(project(a),project(b));
   if(!t){
     const pos=spawn.find(p=>clear(p,p)&&clear(p,owner))||owner;
     t={pos,at,trail:[owner],facing:project(pos)[0]>project(owner)[0]?-1:1,steps:0,moving:false};
     tracks.set(key,t);
   }
   const dt=Math.max(0,Math.min(64,at-t.at))*.001;
   t.at=at;
   const path=t.trail, tail=path[path.length-1];
   if(!tail || distance(tail,owner)>gap*.036){
     if(path.length>1 && distance(path[path.length-2],owner)<gap*.035)path.pop();
     else if(path.length<128 && clear(tail||t.pos,owner))path.push(owner);
     else if(route && at>=(t.retry||0)){
       // Remote snapshots may span a corner. Ask for walkable waypoints,
       // without changing our current position or crossing the obstacle.
       t.retry=at+140;
       const detour=route(t.pos,owner);
       if(detour?.length)path.splice(0,path.length,...detour,owner);
     }
   }
   let remaining=0,last=t.pos;
   for(const next of path){remaining+=distance(last,next);last=next}
   const old=project(t.pos);
   let budget=Math.min(gap*dt*4.5,remaining-gap),traveled=0;
   while(budget>.0001&&path.length){
     const next=path[0],d=distance(t.pos,next);
     const delta=Math.min(d,budget),u=d?delta/d:1;
     const to=t.pos.map((v,i)=>v+(next[i]-v)*u);
     if(!clear(t.pos,to)){
       if(route&&at>=(t.retry||0)){
         t.retry=at+250;
         const detour=route(t.pos,owner);
         if(detour?.length)path.splice(0,path.length,...detour,owner);
       }
       break;
     }
     t.pos=to;budget-=delta;traveled+=delta;
     if(u===1)path.shift();
   }
   const dx=project(t.pos)[0]-old[0];
   if(Math.abs(dx)>Math.max(.01,traveled*.18))t.facing=Math.sign(dx);
   if(traveled>.02){
     t.moving=true;t.lastMove=at;t.steps+=traveled/gap;
   }else if(at-(t.lastMove??-Infinity)>95)t.moving=false;
   return t;
 }
 return {follow,clear:()=>tracks.clear(),retain(keys){for(const key of tracks.keys())if(!keys.has(key))tracks.delete(key)}};
}
function clearLine(a,b,open,resolution){
 const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/resolution)||1;
 for(let i=1;i<=n;i++){
   const t=i/n;
   if(!open(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))return false;
 }
 return true;
}

root.TownCreatures=function({myId,artImages,loadArtwork,post,toast}){
 const follows=createTrail();
 const gestures=new Map(), firstSeen=new Map();
 let points=[],lastTouch=-Infinity;
 function reset(){lastTouch=-Infinity;follows.clear();gestures.clear();firstSeen.clear();points=[]}
 function pet(point,s,g,live){
   const now=performance.now();
   if(now-lastTouch<1000)return;
   lastTouch=now;
   const key=point.item||"wild-"+DollTown.places.get(s.room).animal.art;
   gestures.set(key,now);
   loadArtwork(heart);
   if(live)return post("stroke",{item:key}).then(d=>toast("好感度 +1  ·  "+d.affection[key]));
   toast("好喜欢你！");
 }
 const walks="/assets/places/walk/";
 const heart="/assets/places/heart-knit.webp";
 function affection(ctx,x,y,h,elapsed){
   const img=artImages.get(heart);
   if(!img){loadArtwork(heart);return}
   const t=elapsed/1550,fade=Math.min(1,t*9,(1-t)*3.8);
   const size=Math.max(17,h*.35)*(1+.07*Math.sin(t*4*Math.PI));
   const transform=ctx.getTransform?.();
   const right=!transform||transform.e+(x+h*.51+size*.55)*transform.a<ctx.canvas.width;
   const side=right?1:-1;
   ctx.save();
   ctx.globalAlpha*=fade;
   ctx.translate(x+side*h*(.50+.023*Math.sin(t*6)),y-h*(.94+.31*t));
   ctx.rotate(side*(.14-.17*Math.sin(t*6)));
   ctx.drawImage(img,-size/2,-size/2,size,size);
   ctx.restore();
 }
 // Bottom yarn stitch in each 192px cell. Anchor planted feet, not
 // the transparent edge. Flying poses all share the same body centre.
 const sole={
   golden:[171,175,172,175],labrador:[171,176,172,176],puppy:[164,173,169,173],
   kitten:[172,173,170,173],"cloud-kitten":[178,180,178,179],lamb:[175,176,169,176],
   rabbit:[176,176,164,176],squirrel:[180,176,159,180],duckling:[184,182,183,184]
 };
 function companion(ctx,x,y,h,id,time,key,track){
   const flying=id==="snow-bluebird",hop=id==="rabbit"||id==="squirrel";
   const stride=flying?.72:hop?1.12:id==="duckling"?.62:.92;
   const phase=(track?.steps||0)/stride%1;
   const walking=track?.moving&&time!==0;
   const cycle=walks+id+".webp",sheet=artImages.get(cycle);
   if(track&&!sheet)loadArtwork(cycle);
   const rise=walking&&sheet?(flying?.23+.07*Math.sin(phase*Math.PI*2):
      hop?.24*Math.sin(phase*Math.PI)**2:0):0;
   ctx.save();ctx.fillStyle="#64412636";ctx.beginPath();
   ctx.ellipse(x,y,h*(.33-rise*.36),h*.061,0,0,2*Math.PI);ctx.fill();ctx.restore();
   if(!walking||!sheet)return paint(ctx,id,x,y,h,time,key);
   const cell=sheet.height,frame=Math.floor(phase*4);
   const width=h*(flying?1.29:1.19);
   ctx.save();ctx.translate(x,y-h*rise);ctx.scale(track.facing,1);
   ctx.drawImage(sheet,frame*cell,0,cell,cell,-width/2,-width*(sole[id]?.[frame]??173)/cell,width,width);
   ctx.restore();
   const elapsed=time-(gestures.get(key)??-Infinity);
   if(elapsed>=0&&elapsed<1550)affection(ctx,x,y-h*rise,h,elapsed);
 }

 function paint(ctx,art,x,y,h,time,key="wild-"+art){
   const url="/assets/places/gestures/"+art+".webp",sheet=artImages.get(url);
   if(!artImages.has(heart))loadArtwork(heart);
   if(!sheet){
     loadArtwork(url);
     const still="/assets/places/"+art+".webp",sprite=artImages.get(still);
     if(!sprite){loadArtwork(still);return}
     const w=h*sprite.width/sprite.height;
     ctx.drawImage(sprite,x-w/2,y-h,w,h);return;
   }
   const at=time??performance.now();
   if(!firstSeen.has(key))firstSeen.set(key,at+Math.random()*2400);
   const elapsed=at-(gestures.get(key)??-Infinity),touch=elapsed>=0&&elapsed<1550;
   const idle=(at-firstSeen.get(key)+16500)%20000;
   const speed=art==="butterfly"?2:1;
   const phase=touch?elapsed:idle;
   let frame=0;
   if(at&&phase>=0&&phase<1450){
     const t=(phase*speed)%1450;
     const frames=[0,1,2,3,4,5,5,5,5,4,3,2,1,0];
     frame=frames[Math.floor(t*frames.length/1450)];
   }
   const cell=sheet.height,side=h*(art==="butterfly"?1.43:1.13);
   const left=x-side/2,top=y-side*(art==="golden"?.927:art==="kitten"?.948:.985);
   const draw=f=>ctx.drawImage(sheet,cell*f,0,cell,cell,left,top,side,side);
   if(art==="frog" && frame){
     // Lock the entire body to frame zero. Only eyes and mouth can change.
     draw(0);ctx.save();ctx.translate(left,top);ctx.scale(side/264,side/264);
     ctx.beginPath();
     for(const [a,b,r] of [[91,98,22],[184,75,20],[147,110,23]]){
       ctx.moveTo(a+r,b);ctx.arc(a,b,r,0,Math.PI*2);
     }
     ctx.clip();ctx.drawImage(sheet,frame*cell,0,cell,cell,0,0,264,264);ctx.restore();
   }else draw(frame);
   if(touch)affection(ctx,x,y,h,elapsed);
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
       if(!home)present.add(key);
       let x=p.drawX??p.x,y=p.drawY??p.y;
       let track;
       if(home){
         let k=0;
         do{
           const n=(i+k++)%32;
           x=3+Math.floor(n%5*(DollRoom.width-6)/4); y=3+Math.floor(Math.floor(n/5)*(DollRoom.height-6)/6);
         }while(k<32&&!DollTown.walkable(s.room,x,y));
         i+=k;
       }else{
         const owner=[x,y],project=([a,b])=>g.project(a+.5,b+.5);
         const open=(a,b)=>DollTown.walkable(s.room,Math.round(a),Math.round(b));
         const dx=here?2.45:Math.max(2.4,Math.min(6,height*.65/g.u));
         const spawn=here?[[x+dx,y-dx],[x-dx,y+dx],[x,y+2],[x-1,y]]:
           [[x-dx,y],[x+dx,y],[x,y+2]];
         track=follows.follow(key,{
           owner,spawn,at:opt.now??performance.now(),project,gap:height*.61,
           clear:(a,b)=>clearLine(a,b,open,.12),
           route:(a,b)=>DollTown.path(s.room,a,b.map(Math.round))
         });
         [x,y]=track.pos;
       }
       const [a,b]=g.project(x+.5,y+.5),size=Math.max(34,height*.5);
       const point={kind:"companion",title:"抚摸",x:Math.round(x),y:Math.round(y),item:art,follow:!home};
       if(mine && !track?.moving)points.push(point);
       entities.push({depth:here?x+y+1:y+.05,paint(){
         companion(ctx,a,b,size,art,opt.time,key,track);
         if(mine)hits.push({left:a-size*.55,right:a+size*.55,top:b-size,bottom:b+4,point});
       }});
     }
   }
   follows.retain(present);
 }
 function nearest(s){
   return points.filter(p=>Math.hypot(p.x-s.x,p.y-s.y)<=2.15)
     .sort((a,b)=>Math.hypot(a.x-s.x,a.y-s.y)-Math.hypot(b.x-s.x,b.y-s.y))[0];
 }
 return {reset,pet,paint,add,nearest,companion};
};
Object.assign(root.TownCreatures,{createTrail,clearLine});
})(typeof window==="object"?window:module.exports);
