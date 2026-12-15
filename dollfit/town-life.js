"use strict";
window.TownFlowers=(()=>{
 // Each row is a separate growth phase. Source rectangles follow the
 // transparent gutters of the felt artwork, including the taller pot row.
 const atlas=new Image();
 atlas.src="/assets/places/blooms.webp?v=knit1";
 const ids=["rose","tulip","daisy","iris"];
 const xs=[0,315,620,919,1254],ys=[0,286,593,879,1254];
 const scales=[.52,.54,.65,.69,.72,.82,.91,.88,1];
 function draw(ctx,type,stage,x,y,size,pot=false){
   if(!atlas.naturalWidth||!ctx)return;
   const row=pot?3:stage<4?0:stage<7?1:2;
   const col=row===0?stage:Math.max(0,ids.indexOf(type));
   const w=xs[col+1]-xs[col],h=ys[row+1]-ys[row];
   const factor=(pot?1:scales[stage])*size/Math.max(w,h);
   ctx.drawImage(atlas,xs[col],ys[row],w,h,x+(size-w*factor)/2,y+size-h*factor,w*factor,h*factor);
 }
 function icon(id,stage=8,pot=true){
   const c=document.createElement("canvas");c.width=c.height=200;
   const paint=()=>draw(c.getContext("2d"),id,stage,0,0,200,pot);
   if(atlas.naturalWidth)paint();else atlas.addEventListener("load",paint,{once:true});
   return c;
 }
 return {draw,icon};
})();
window.TownLife=function(env){
 const {yard,$,node,button,image,open,toast,run,ensure,visit,api,worldCall,state,me,scene,stop}=env;
 const {read,post}=Village.connect(api), data=()=>Village.data;
 const pets={golden:"金毛",labrador:"拉布拉多",lamb:"小羊",kitten:"橘猫",rabbit:"垂耳兔",puppy:"卷毛犬",duckling:"小黄鸭",squirrel:"花栗鼠","cloud-kitten":"云纹猫","snow-bluebird":"雪蓝雀"};
 const flowers=["rose","tulip","daisy","iris"], cat=DollRoom.catalog;
 const close=()=>$("#world-dialog").close();
 const name=k=>k==="desk"?"缝纫台":pets[k]||cat[k]?.name||cat[k.slice(5)]?.name+"种子";
 const thumb=k=>{
   if(pets[k])return image("/assets/places/"+k+".webp?v=knit1",pets[k]);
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
     const b=button("",()=>{const result=plot(index);yard.approach(index);return result});
     const [x,y]=yard.plotPosition(index);
     b.style.left=x*100+"%";b.style.top=y*100+"%";b.style.zIndex=String(Math.round(y*100));
     b.style.setProperty("--skew",(1-index%3)*-6+"deg");
     b.className="plot";b.dataset.stage=stage;
     b.title="田地"+(index+1)+(p?" "+name(p.item)+(stage===8?" · 可以收获":" · "+stage+"/8"):" · 播种");
     b.setAttribute("aria-label",b.title);
     if(p){
       b.append(TownFlowers.icon(p.item,stage,false));
       if(stage===8)b.append(node("span","收获"));
     }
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
   yard.reset();garden=true;$("#backyard").hidden=false;scene();plots();clearInterval(timer);timer=setInterval(plots,30000);
 }
 function endGarden(){if(garden){stop();garden=false;clearInterval(timer);$("#backyard").hidden=true;scene()}}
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
     const picker=node("select",null,"orientation");
     picker.setAttribute("aria-label","家具朝向");
     DollRoom.compass(a).forEach((rotation,index)=>{
       const option=node("option","↓↙←↖↑↗→↘"[index]+["下","左下","左","左上","上","右上","右","右下"][index]);
       option.value=rotation;
       option.selected=rotation===a.rotation;
       picker.append(option);
     });
     picker.onchange=()=>{
       const rotation=Number(picker.value);
       picker.value=String(a.rotation);
       move({rotation});
     };
     action.append(button("旋转",()=>move({rotation:DollRoom.nextTurn(a)})),picker,
       node("small",name(a.type)+" "+w+"×"+h),button("收回",()=>{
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
   const next=DollRoom.reposition(draft,current(),change,occupied());
   if(!next)return toast("这里放不下，请避开家具、门口和人物");
   draft=next;paintTray();
 }
 function tap(g,px,py){
   if(saving)return;
   const h=[...g.furnishings].reverse().find(i=>px>=i.left&&px<=i.right&&py>=i.top&&py<=i.bottom);
   const item=current(),target=h&&draft.items.find(i=>i.id===h.itemId);
   if(target&&target.id!==selected){
     const spec=cat[target.type];
     if(item&&cat[item.type].small&&spec.surface){
       const [w,d]=DollRoom.dimensions(target);
       return move({x:target.x+Math.floor(w/2),y:target.y+Math.floor(d/2)});
     }
     if(!item||spec.height){selected=target.id;paintTray();return}
   }
   if(!item)return toast("先点家具或从背包中选一件");
   if(h?.itemId===selected){selected=null;paintTray();return}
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
