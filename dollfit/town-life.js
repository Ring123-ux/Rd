"use strict";
window.TownFlowers=(()=>{
 const colors={rose:"#cd5362",daisy:"#fff9e8",iris:"#8866bc",tulip:"#f58b55"};
 function draw(c,type,stage,x,y,size,pot=false) {
   c.save();c.translate(x,y);c.scale(size/100,size/100);
   const ellipse=(x,y,w,h,col,angle=0)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,angle,0,Math.PI*2);c.fill()};
   const bottom=pot?70:74;
   ellipse(50,91,28,5,"#452c2936");
   if(pot){
     c.fillStyle="#bf7651";c.beginPath();c.moveTo(28,67);c.lineTo(34,91);c.quadraticCurveTo(50,98,66,91);c.lineTo(72,67);c.fill();
     ellipse(50,68,23,6,"#ffcc93");ellipse(50,68,20,4,"#5c3e2c");
   }
   if(!stage){ellipse(48,55,10,6,"#fae1b0",-.45);ellipse(45,53,5,2,"#fff5d2",-.5);c.restore();return}
   const top=bottom-stage*(pot?6.5:6.6);
   const stem=(dx,dy)=>{
     c.beginPath();c.moveTo(50,bottom);c.quadraticCurveTo(50,top+18,dx,dy);
     c.strokeStyle="#506733";c.lineWidth=3;c.stroke();
   };
   stem(50,top);
   for(let i=0;i<Math.min(stage+1,7);i++){
     const sign=i%2?1:-1,yy=bottom-6-i*5;
     const r=6+stage*.9;
     ellipse(50+sign*r*.8,yy,r,r*.45,i%2?"#7e9c43":"#487638",-sign*.56);
     ellipse(50+sign*r*.7,yy-1,r*.67,1,"#c2d775",-sign*.5);
   }
   if(stage>=5)for(const d of stage>=7?[-1,1,0]:[0]){
     const a=50+d*20,b=top+(d?12:0),s=(stage-4)/4*(d?.78:1);
     if(d)stem(a,b);
     c.save();c.translate(a,b);c.scale(s,s);
     const color=colors[type];
     if(type==="tulip"||stage<7){
       for(const i of [0,1,-1])ellipse(6*i,0,7,13,i===0?"#ffe3c1":color,i*.45);
     }else{
       const count=type==="iris"?5:type==="rose"?7:11;
       for(let j=0;j<count;j++){
         c.rotate(2*Math.PI/count);
         ellipse(0,-9,type==="daisy"?3.8:7,9,"#743b4744");ellipse(0,-10,type==="daisy"?3.6:6.7,8.6,color);
         ellipse(0,-13,1.4,4,"#ffffff63");
       }
       ellipse(0,0,7,7,type==="rose"?"#ff8c96":"#ecaa37");ellipse(-1,-1,4,3,type==="rose"?"#b73854":"#ffe070");
     }
     c.restore();
   }
   c.restore();
 }
 function icon(id,stage=8,pot=true){const c=document.createElement("canvas");c.width=c.height=200;draw(c.getContext("2d"),id,stage,0,0,200,pot);return c}
 return {draw,icon};
})();
window.TownLife=function(env){
 const {$,node,button,image,open,toast,run,ensure,visit,api,worldCall,state,me,scene,stop}=env;
 const {read,post}=Village.connect(api), data=()=>Village.data;
 const pets={golden:"金毛",labrador:"拉布拉多",lamb:"小羊",kitten:"橘猫",rabbit:"垂耳兔",puppy:"卷毛犬",duckling:"小黄鸭",squirrel:"花栗鼠"};
 const flowers=["rose","tulip","daisy","iris"], cat=DollRoom.catalog;
 const close=()=>$("#world-dialog").close();
 const name=k=>k==="desk"?"缝纫台":pets[k]||cat[k]?.name||cat[k.slice(5)]?.name+"种子";
 const thumb=k=>{
   if(pets[k])return image("/assets/places/"+k+".webp",pets[k]);
   if(k.startsWith("seed-"))return TownFlowers.icon(k.slice(5),8,false);
   if(flowers.includes(k))return TownFlowers.icon(k);
   const t=DollTownInterior.thumbnail(k),el=node("span",undefined,"item-img");
   if(t)Object.assign(el.style,{backgroundImage:"url("+t.src+")",backgroundPosition:t.left+"px "+t.top+"px",backgroundSize:t.width+"px "+t.height+"px"});
   return el;
 };
 const available=(k,l=state().home?.room_layout)=>(data()?.bag[k]||0)-(l?.items||[]).filter(i=>i.type===k).length;
 function tiles(box){const el=node("div",undefined,"goods");box.append(el);return el}
 function priceButton(title,price,fn){
    const b=button(title,fn,true);b.append(Village.coin(),String(price));return b;
 }
 async function shop(id,selling=false,keep=0){
   if(!data())await read();
   const d=data(), box=open(TownStage.atlas[id][2],"小衣币 · "+d.coins);
   const stock=id==="clinic"?Object.keys(pets):id==="greenhouse"?flowers:id==="florist"?flowers.map(k=>"seed-"+k):
     Object.keys(cat).filter(k=>k in d.prices&&!flowers.includes(k));
   if(id==="greenhouse"){
     box.append(button(selling?"选购盆花":"出售背包里的花",()=>shop(id,!selling)));
   }
   if(id==="florist")box.append(node("p","在小屋的后花园播种，每 3 小时成长一次，24 小时开花。"));
   const grid=tiles(box);
   for(const k of stock){
     const c=node("article"),own=pets[k]&&d.pets[k],n=available(k),s=cat[k];
     const cost=selling?d.market[k][2]:d.prices[k];
     const b=priceButton(selling?"出售":"购买",cost,async()=>{
       const top=box.parentElement.scrollTop||box.scrollTop;
       await post(selling?"sell":"buy",{item:k,shop:id});
       await shop(id,selling,top);
       toast(selling?"已售出，获得 "+cost+" 小衣币":name(k)+(pets[k]?"已加入宠物栏":k.startsWith("seed-")?"已放进种子袋":"已放入小屋的装饰背包"));
     });
     if(own||selling&&n<1){b.disabled=true;b.textContent=own?"已拥有":"暂无可售"}
     c.append(thumb(k),node("strong",name(k)),node("small",pets[k]?(own?"已入住":"可跟随或留家"):(s?s.w+" × "+s.h+" 格 · ":"")+"背包 "+n),b);grid.append(c);
   }
   box.parentElement.scrollTop=box.scrollTop=keep;
 }
 async function petList(){
   if(!data())await read();
   const box=open("我的宠物","小屋伙伴"),d=data();
   const entries=Object.entries(d.pets);
   if(!entries.length)box.append(node("p","还没有小伙伴，去宠物商店找一只喜欢的吧。"),button("去宠物商店",()=>visit("clinic"),true));
   const grid=tiles(box);
   for(const [id,mode] of entries){
     const row=node("article"),follow=mode==="follow";
     row.append(thumb(id),node("strong",pets[id]),node("small","♥ "+(d.affection[id]||0)+" · "+(follow?"跟随中":"在家中")),
       button(follow?"留在家中":"跟着我",async()=>{await post("pet",{item:id,mode:follow?"home":"follow"});await petList()},true),
       node("small","小衣橱 · 暂无服饰","pet-clothes"));
     grid.append(row);
   }
   if(entries.length)box.append(node("p","一次可带一只出门。点场景中的宠物，就能摸摸它。"));
 }
 let garden=false, timer, draft, selected, saving=false, revision;
 const beds=$("#plots"), tray=$("#decor-tray");
 function plantStage(p){return p?Math.min(8,Math.max(0,Math.floor((Village.now-p.at)/10800))):0}
 function plots(){
   if(!garden)return;
   beds.replaceChildren();
   for(const [index,p] of data().plots.entries()){
     const stage=plantStage(p);
     const b=button("",()=>plot(index),"");
     b.className="plot";b.dataset.stage=stage;
     b.setAttribute("aria-label","田地"+(index+1)+(p?" "+name(p.item):" 播种"));
     if(p){
       b.append(TownFlowers.icon(p.item,stage,false));
       b.append(node("span",stage===8?"收获":name(p.item)+" · "+stage+"/8"));
     }else b.append(node("span","＋ 播种"));
     beds.append(b);
   }
 }
 function plot(index){
   const p=data().plots[index];
   if(p){
     if(plantStage(p)===8)return post("harvest",{index}).then(()=>{plots();toast("已收获"+name(p.item)+"，可以装饰小屋或在花房出售")});
     const remaining=Math.max(0,p.at+86400-Village.now);
     const box=open(name(p.item),"后花园 · 第 "+(index+1)+" 块地");
     const duration=s=>{
       const minutes=Math.ceil(s/60),hours=Math.floor(minutes/60);
       return (hours?hours+" 小时 ":"")+(minutes%60?minutes%60+" 分钟":"");
     };
     box.append(node("p","再过 "+duration((remaining-1)%10800+1)+"进入下一阶段。距成熟还有 "+duration(remaining)+"。"));
     const steps=node("div",null,"steps");
     for(let n=0;n<=8;n++){const s=node("div",n*3+"h");s.prepend(TownFlowers.icon(p.item,n,false));if(n===plantStage(p))s.className="current";steps.append(s)}
     box.append(steps);return;
   }
   const box=open("选一颗种子","后花园 · 第 "+(index+1)+" 块地"),grid=tiles(box);
   for(const k of flowers){
     const count=data().bag["seed-"+k]||0;
     const b=button("播种 · "+count,async()=>{await post("plant",{index,item:k});close();plots();toast("已种下"+name(k)+"，明天记得来收花")},true);
     b.disabled=!count;
     const row=node("article");row.append(thumb(k),node("strong",name(k)),b);grid.append(row);
   }
   box.append(button("去种子铺",()=>{endGarden();return visit("florist")}));
 }
 async function startGarden(){
   if(state().room!=="home:"+me())return toast("请回自己的小屋种花");
   stop();close();cancel();
   await read();
   if(state().room!=="home:"+me())return;
   garden=true;$("#backyard").hidden=false;scene();plots();clearInterval(timer);timer=setInterval(plots,30000);
 }
 function endGarden(){if(garden){garden=false;clearInterval(timer);$("#backyard").hidden=true;scene()}}
 $("#back-house").onclick=endGarden;
 $("#garden-door").onclick=()=>run(null,()=>ensure(startGarden));
 $("#dock-pets").onclick=()=>run(null,()=>ensure(petList));
 function cancel(){
   draft=selected=null;tray.hidden=true;$("#game").classList.remove("arranging");scene();
 }
 const occupied=()=>DollTown.occupied(state().players);
 function current(){return draft?.items.find(i=>i.id===selected)}
 function paintTray(){
   const action=node("div",null,"rail"), shelf=node("div",null,"rail"), a=current();
   action.append(button("完成",save,true),button("取消",cancel));
   if(a){
     const [w,h]=DollRoom.dimensions(a);
     action.append(node("small",name(a.type)+" "+w+"×"+h),button("旋转",()=>move({rotation:(a.rotation+1)%4})),button("收回",()=>{
       draft.items=draft.items.filter(i=>i.id!==selected);selected=null;paintTray()
     }));
   }else action.append(node("small","点家具选中，点地板移动"));
   for(const k of Object.keys(data().bag)){
     if(!cat[k]||available(k,draft)<1)continue;
     const b=button(name(k)+" ×"+available(k,draft),()=>{
       const item={id:"room-"+crypto.getRandomValues(new Uint32Array(3)).join("-"),type:k,tone:"cream",rotation:0};
       const placed=DollRoom.place(draft,item,occupied());
       if(!placed)return toast("没有足够的空位");
       draft.items.push(placed);selected=item.id;paintTray();
     });
     b.prepend(thumb(k));shelf.append(b);
   }
   if(!shelf.children.length)shelf.append(node("small","背包空了，去家具工坊或花房选购吧。"));
   tray.replaceChildren(action,shelf);
 }
 function move(change){
   const i=current(),next={...i,...change};
   if(!DollRoom.fits(draft,next,occupied()))return toast("这里放不下，注意避开门口和人物");
   Object.assign(i,next);paintTray();
 }
 function tap(g,px,py){
   if(saving)return;
   const h=[...g.furnishings].reverse().find(i=>px>=i.left&&px<=i.right&&py>=i.top&&py<=i.bottom);
   if(h&&h.itemId!==selected){selected=h.itemId;paintTray();return}
   const item=current();if(!item)return toast("先点家具或从背包中选一件");
   const [x,y]=g.at(px,py),[w,d]=DollRoom.dimensions(item);
   move({x:Math.round(x-(w-1)/2),y:Math.round(y-(d-1)/2)});
 }
 async function save(){
   if(saving)return;
   saving=true;
   try{
     const home=await worldCall("room-save",{layout:draft,revision});
     state().home=state().visiting=home;DollTown.configure(state().room,home.room_layout);
     cancel();toast("小屋布置已保存");
   }finally{saving=false}
 }
 async function decorate(){
   return ensure(async()=>{
     if(state().room!=="home:"+me())return toast("回自己的小屋后可以布置");
     close();stop();endGarden();await read();
     if(state().room!=="home:"+me())return;
     const home=state().visiting||state().home;
     draft=JSON.parse(JSON.stringify(home.room_layout));revision=home.layout_revision;
     selected=null;tray.hidden=false;$("#game").classList.add("arranging");paintTray();scene();
   });
 }
 $("#decorate").onclick=()=>run(null,decorate);
 return {decorate,cancel,editing:()=>!!draft,draft:()=>draft,selected:()=>selected,shop,petList,tap,startGarden,endGarden,inGarden:()=>garden};
};