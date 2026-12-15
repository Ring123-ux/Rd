"use strict";
// A private walkable layer. Its coordinates never enter the shared home snapshot.
window.TownGarden=function({$,artImages,spriteImages,loadArtwork}){
 const ground=$("#garden-ground"),canvas=$("#garden-walker");
 const keys=new Map();
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 let x,y,last,goal,stick,face,gait,previous;
 const plotPosition=index=>{
   const front=index>=3;
   return [.53+(index%3-1)*(front?.295:.269),front?.595:.438];
 };
 function stop(){
   keys.clear();stick=null;goal=null;
 }
 function reset(){
   stop();x=.568;y=.321;face="down";last=0;gait=null;previous=null;
 }
 function steer(vx,vy,strength){
   keys.clear();goal=null;stick=strength?[vx,vy,strength]:null;
 }
 function press(key,vector){
   goal=stick=null;keys.set(key,vector);
 }
 function destination(a,b){
   stop();goal=[clamp(a,.077,.93),clamp(b,.292,.98)];
 }
 ground.addEventListener("click",e=>{
   if(e.target.closest("button"))return;
   const box=ground.getBoundingClientRect();
   const a=(e.clientX-box.left)/box.width,b=(e.clientY-box.top)/box.height;
   if(b<.242 && a>.49 && a<.67){$("#back-house").click();return}
   destination(a,b);
 });
 function frame(now,player,reduced){
   const w=ground.clientWidth,h=ground.clientHeight;
   if(!player||!w||!h)return;
   if(!gait)gait=DollWalk.create();
   const size=Math.min(170,w*.239,h*.157);
   const dt=last?clamp(now-last,0,60)/1000:0;
   last=now;
   if(document.querySelector("dialog[open]")){keys.clear();stick=null}
   let [vx,vy,speed]=stick||[0,0,1];
   if(goal){
     vx=(goal[0]-x)*w;vy=(goal[1]-y)*h;
   }else for(const [a,b] of keys.values()){vx+=a;vy+=b}
   const len=Math.hypot(vx,vy),distance=Math.min(goal?len:Infinity,size*1.65*speed*dt);
   const ox=x,oy=y;
   if(len>.01){
     x=clamp(x+vx/len*distance/w,.077,.93);
     y=clamp(y+vy/len*distance/h,.292,.98);
     face=Math.abs(vx)>Math.abs(vy)?(vx>0?"right":"left"):(vy>0?"down":"up");
   }
   if(goal&&len<=distance+.01)goal=null;
   const moving=Math.hypot((x-ox)*w,(y-oy)*h)>.001;
   const p={...player,drawX:x*24-.5,drawY:y*24-.5,direction:face,moving,blocked:!!len&&!moving};
   const step=gait(p,"garden",(a,b)=>[a*w/24,b*h/24],size,reduced?0:now);
   const image=(!p.avatar_style||p.avatar_style==="profile")&&spriteImages.get(p.avatar_images?.[step.view]);
   loadArtwork(DollFeltActors.motion);
   const sheet=artImages.get(DollFeltActors.url);
   if(!sheet)loadArtwork(DollFeltActors.url);
   const side=Math.ceil(size*1.26),dpr=Math.min(2,devicePixelRatio||1);
   const key=[x,y,w,h,face,p.avatar_style,p.kind,p.swatch,p.outfit,p.hair,p.skin,side,dpr,p.acting?.age,artImages.has(DollFeltActors.motion)].join("/");
   if(previous?.key===key&&!step.weight&&!previous.weight&&previous.image===image&&previous.sheet===sheet)return;
   previous={key,weight:step.weight,image,sheet};
   const pixels=Math.round(side*dpr);
   if(canvas.width!==pixels){
     canvas.width=canvas.height=pixels;
     canvas.style.width=canvas.style.height=side+"px";
   }
   canvas.style.left=x*100+"%";canvas.style.top=y*100+"%";
   ground.querySelector(".garden-tip").hidden=y>.84;
   canvas.style.zIndex=String(Math.round(y*100));
   const ctx=canvas.getContext("2d");
   ctx.setTransform(pixels/side,0,0,pixels/side,0,0);
   ctx.clearRect(0,0,side,side);
   const a=side/2,b=side*.89;
   ctx.fillStyle="#5f381e47";ctx.beginPath();ctx.ellipse(a,b,size*.245,size*.06,0,0,2*Math.PI);ctx.fill();
   DollWalk.draw(ctx,p,step,a,b,size,artImages,image,DollTown.colors[p.outfit]||DollTown.colors.rose);
 }
 function approach(index){
   const [a,b]=plotPosition(index);
   destination(a+(index%3===2?-.10:.10),b+.073);
 }
 return {frame,reset,stop,steer,press,release:key=>keys.delete(key),approach,plotPosition};
};
