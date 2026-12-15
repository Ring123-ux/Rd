"use strict";
// Companion motion is local. Only the ownership, follow choice and affection are saved.
window.TownCreatures=function({myId,artImages,loadArtwork,post,toast}){
 const actors=new Map(),positions=new Map();
 let touch=null,points=[];
 const tricks={
   golden:["roll","beg","bound"],labrador:["beg","bow","roll"],puppy:["roll","bow","wiggle"],
   kitten:["rub","curl","beg"],cat:["curl","rub","stretch"],lamb:["bound","skip","bow"],
   rabbit:["skip","bound","beg"],squirrel:["beg","skip","wiggle"],duckling:["wiggle","flutter","bow"],
   butterfly:["flutter","circle","skip"],bluebird:["circle","flutter","bound"],pigeon:["flutter","bow","wiggle"],
   sparrow:["skip","flutter","circle"],frog:["bound","skip","bow"]
 };
 function reset(){touch=null;actors.clear();positions.clear();points=[]}
 function pet(point,s,g,live){
   if(touch && performance.now()-touch.at<1900)return;
   const key=point.item||"wild-"+DollTown.places.get(s.room).animal.art;
   const [x,y]=g.project(s.x+.5,s.y+.5);
   touch={key,at:performance.now(),x,y,turn:g.project(point.x+.5,point.y+.5)[0]<x?-1:1};
   if(live)return post("stroke",{item:key}).then(d=>toast("♥ 好感度 +1  ·  "+d.affection[key]));
   toast("♥ 好喜欢你！");
 }
 function reacting(key,now){return !!(touch&&touch.key===key&&now>0&&now-touch.at<2200)}
 function reach(ctx,step,x,y,size,t){
   if(!touch||!reacting(touch.key,t))return;
   if(Math.hypot(x-touch.x,y-touch.y)>size*.27){touch=null;return}
   const u=Math.max(0,(t-touch.at)/2200),turn=touch.turn;
   const bend=Math.min(1,u*5,(1-u)*5);
   Object.assign(step,DollWalk.pose(turn<0?"left":"right",.25,0,0,0),
     {weight:bend,petting:bend*(.91+.17*Math.sin(6*Math.PI*u))});
 }
 function paint(ctx,art,x,y,h,key,t=0){
   const url="/assets/places/"+art+".webp", sprite=artImages.get(url);
   if(!sprite){loadArtwork(url);return}
   let a=actors.get(key);
   if(!a){a={start:t,slot:0,trick:""};actors.set(key,a)}
   const slot=Math.floor((t-a.start)/20000);
   const actions=tricks[art]||["skip","wiggle","bow"];
   if(slot>a.slot){
     const options=actions.filter(v=>v!==a.trick);
     a.trick=options[Math.floor(Math.random()*options.length)];a.slot=slot;
   }
   const happy=reacting(key,t),u=happy?Math.max(0,(t-touch.at)/2200):Math.min(1,(t-a.start)%20000/2300);
   const wave=Math.sin(u*Math.PI),bounce=Math.sin(4*u*Math.PI)*wave;
   const w=h*sprite.width/sprite.height;
   if(happy){
     const near=Math.min(1,u*5,(1-u)*5);
     x+=(touch.x+touch.turn*h*.82-x)*near;y+=(touch.y-y)*near;
   }
   ctx.save();ctx.translate(x,y-h*.5);
   if(art==="butterfly"&&t)ctx.translate(0,-h*(.38+.15*Math.sin(t/380)));
   if(t)ctx.rotate(.019*Math.sin(t/460+key.length));
   switch(happy?actions[0]:a.trick){
     case "roll":ctx.translate(-wave*w*.18,-wave*h*.14);ctx.rotate(2*Math.PI*(u-Math.sin(2*Math.PI*u)/(2*Math.PI)));break;
     case "beg":ctx.translate(0,-h*wave*.11);ctx.rotate(bounce*.26);break;
     case "flutter":ctx.translate(w*.12*bounce,-h*wave*.62);ctx.rotate(bounce*.34);break;
     case "circle":ctx.translate(bounce*w*.42,-wave*h*.74);ctx.rotate(bounce*.48);break;
     case "bound":case "skip":ctx.translate(0,-h*wave*Math.abs(Math.sin(Math.PI*u*(art==="lamb"?3:2)))*.52);ctx.rotate(.19*bounce);break;
     case "bow":case "stretch":ctx.translate(0,h*wave*.09);ctx.rotate(wave*.35);break;
     case "curl":case "rub":ctx.translate(bounce*w*.16,0);ctx.rotate(-.35*wave+.14*bounce);break;
     case "wiggle":ctx.rotate(.3*bounce);break;
   }
   ctx.drawImage(sprite,-w/2,-h/2,w,h);ctx.restore();
   if(happy){
     ctx.save();ctx.textAlign="center";ctx.lineWidth=2.4;ctx.strokeStyle="#fff8e4";ctx.fillStyle="#dc4269";
     for(let k=0;k<3;k++){
       const r=(u*1.4+k/3)%1;
       ctx.globalAlpha=Math.sin(r*Math.PI)*wave;
       ctx.font="bold "+Math.max(14,h*(.29+.14*r))+"px sans-serif";
       const px=x+(k-1)*h*.39,py=y-h*(1+r*.93);
       ctx.strokeText("♥",px,py);ctx.fillText("♥",px,py);
     }
     ctx.restore();
   }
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
       entities.push({depth:reacting(key,opt.time)?1000:here?x+y+1:y+.05,paint(){
         ctxForPet(ctx,a,b,size,art,key,moving,opt.time);
         if(mine)hits.push({left:a-size*.55,right:a+size*.55,top:b-size,bottom:b+4,point});
       }});
     }
   }
   for(const key of positions.keys())if(!present.has(key)){positions.delete(key);actors.delete(key)}
 }
 function ctxForPet(ctx,x,y,h,id,key,moving,t){
   ctx.save();ctx.fillStyle="#74412139";ctx.beginPath();ctx.ellipse(x,y,h*.34,h*.065,0,0,2*Math.PI);ctx.fill();ctx.restore();
   paint(ctx,id,x,y-(moving?Math.abs(Math.sin(t/115))*h*.11:0),h,key,t);
 }
 function nearest(s){
   return points.filter(p=>Math.hypot(p.x-s.x,p.y-s.y)<=2.15)
     .sort((a,b)=>Math.hypot(a.x-s.x,a.y-s.y)-Math.hypot(b.x-s.x,b.y-s.y))[0];
 }
 return {reset,pet,paint,reach,add,nearest,reacting};
};
