"use strict";
// A private walkable layer. Its coordinates never enter the shared home snapshot.
window.TownGarden=function({$,artImages,spriteImages,loadArtwork,creatures}){
 const ground=$("#garden-ground"),canvas=$("#garden-walker");
 const keys=new Map(),tracks=TownCreatures.createTrail(),petCanvas=$("#garden-pet");
 function petFrame(w,h,size,now,reduced){
   const id=Object.keys(Village.data?.pets||{}).find(k=>Village.data.pets[k]==="follow");
   petCanvas.hidden=!id;
   if(!id){tracks.clear();return}
   const track=tracks.follow(id,{
     owner:[x,y],at:now,gap:size*.63,spawn:[[x-size*.63/w,y]],
     project:([a,b])=>[a*w,b*h]
   });
   const side=Math.ceil(size*.99),px=Math.round(side*Math.min(2,devicePixelRatio||1));
   if(petCanvas.width!==px){
     petCanvas.width=petCanvas.height=px;
     petCanvas.style.width=petCanvas.style.height=side+"px";
   }
   petCanvas.style.left=track.pos[0]*100+"%";
   petCanvas.style.top=track.pos[1]*100+"%";
   petCanvas.style.zIndex=String(Math.round(track.pos[1]*100));
   const ctx=petCanvas.getContext("2d");
   ctx.setTransform(px/side,0,0,px/side,0,0);
   ctx.clearRect(0,0,side,side);
   creatures.companion(ctx,side*.5,side*.86,size*.51,id,reduced?0:now,id,track);
 }
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 let x,y,last,stick,face,gait,previous;
 const plotPosition=index=>{
   const front=index>=3;
   return [.53+(index%3-1)*(front?.295:.269),front?.595:.438];
 };
 function stop(){
   keys.clear();stick=null;
 }
 let door=[.53,.321];
 function reset(a=.53,b=.321){
   door=[a,b];tracks.clear();
   stop();x=a;y=b;face="down";last=0;gait=null;previous=null;
 }
 function steer(vx,vy,strength){
   keys.clear();stick=strength?[vx,vy,strength]:null;
 }
 function press(key,vector){
   stick=null;keys.set(key,vector);
 }
 // Compare the character's feet to each plot in screen pixels so short
 // and tall phones don't have different interaction distances.
 function nearby(){
   const w=ground.clientWidth,h=ground.clientHeight;
   let best=1, result=-1;
   if(!w||!h)return result;
   if(y<=Math.min(.38,door[1]+.032) && Math.abs(x-door[0])<.154)return -2;
   for(let i=0;i<6;i++){
     const [a,b]=plotPosition(i);
     const d=Math.hypot((a-x)/.166,(b-y)*h/Math.min(w*.175,h*.098));
     if(d<best){best=d;result=i}
   }
   return result;
 }
 function frame(now,player,reduced){
   const w=ground.clientWidth,h=ground.clientHeight;
   if(!player||!w||!h)return;
   if(!gait)gait=DollWalk.create();
   const size=Math.min(170,w*.239,h*.157);
   const dt=last?clamp(now-last,0,60)/1000:0;
   last=now;
   if(document.querySelector("dialog[open]")){keys.clear();stick=null}
   let [vx,vy,speed]=stick||[0,0,1];
   for(const [a,b] of keys.values()){vx+=a;vy+=b}
   const len=Math.hypot(vx,vy),distance=size*1.65*speed*dt;
   const ox=x,oy=y;
   if(len>.01){
     x=clamp(x+vx/len*distance/w,.077,.93);
     y=clamp(y+vy/len*distance/h,door[1]-.01,.98);
     face=Math.abs(vx)>Math.abs(vy)?(vx>0?"right":"left"):(vy>0?"down":"up");
   }
   petFrame(w,h,size,now,reduced);
   const moving=Math.hypot((x-ox)*w,(y-oy)*h)>.001;
   const p={...player,drawX:x*24-.5,drawY:y*24-.5,direction:face,moving,blocked:!!len&&!moving};
   const step=gait(p,"garden",(a,b)=>[a*w/24,b*h/24],size,reduced?0:now);
   const image=(!p.avatar_style||p.avatar_style==="profile")&&spriteImages.get(p.avatar_images?.[step.view]);
   if(DollRig.isBJD(p))DollBJD.required(null,p.acting).forEach(loadArtwork);
   loadArtwork(DollFeltActors.motion);
   const sheet=artImages.get(DollFeltActors.url);
   if(!sheet)loadArtwork(DollFeltActors.url);
   const side=Math.ceil(size*1.26),dpr=Math.min(2,devicePixelRatio||1);
   const key=[x,y,w,h,face,p.avatar_style,p.kind,p.swatch,p.outfit,p.hair,p.skin,side,dpr,p.acting?.age,artImages.size,artImages.has(DollFeltActors.motion)].join("/");
   if(previous?.key===key&&!step.weight&&!previous.weight&&previous.image===image&&previous.sheet===sheet)return;
   previous={key,weight:step.weight,image,sheet};
   const pixels=Math.round(side*dpr);
   if(canvas.width!==pixels){
     canvas.width=canvas.height=pixels;
     canvas.style.width=canvas.style.height=side+"px";
   }
   canvas.style.left=x*100+"%";canvas.style.top=y*100+"%";
   canvas.style.zIndex=String(Math.round(y*100));
   const ctx=canvas.getContext("2d");
   ctx.setTransform(pixels/side,0,0,pixels/side,0,0);
   ctx.clearRect(0,0,side,side);
   const a=side/2,b=side*.89;
   ctx.fillStyle="#5f381e47";ctx.beginPath();ctx.ellipse(a,b,size*.245,size*.06,0,0,2*Math.PI);ctx.fill();
   DollWalk.draw(ctx,p,step,a,b,size,artImages,image,DollTown.colors[p.outfit]||DollTown.colors.rose);
 }
 return {frame,reset,stop,steer,press,release:key=>keys.delete(key),nearby,plotPosition};
};
