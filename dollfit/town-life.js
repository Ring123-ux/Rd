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
 const {homes,yard,$,node,button,image,open,toast,run,ensure,visit,api,worldCall,state,me,scene,stop}=env;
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
 const available=(k,l)=>{
   const count=plan=>(plan?.items||[]).filter(i=>i.type===k).length;
   const used=l?count(l):Math.max(count(state().home?.room_layout),...Object.values(data()?.plans||{}).map(count));
   return (data()?.bag[k]||0)-used;
 };
 function tiles(box){const el=node("div",undefined,"goods");box.append(el);return el}
 function priceButton(title,price,fn){
    const b=button(title,fn,true);b.append(Village.coin(),String(price));return b;
 }
 // Match the pastel exteriors to their interiors. Leave the original
 // cottage alone and apply the grade only to the backdrop, never actors.
 const gardenSaturation=[1,1.12,1.07,1.24,1.19,1.31,1.31,1.48,1.38,1.32,1.3,1.16,1.31,1.24,1.1,1.42,1.35,1.29,1.23,1.29,1.44];
 function gardenFilter(n){
   return n && gardenSaturation[n]?`saturate(${gardenSaturation[n]}) contrast(${n===7?1.1:1.06})`:"none";
 }
 function shopNav(box,housing){
   const tabs=node("div",undefined,"workshop-tabs");
   for(const [label,handler,active] of [["选购家具",()=>shop("furniture-shop"),!housing],["购买新房",()=>houseShop(),housing]]){
     const tab=button(label,handler,active);
     tab.setAttribute("aria-pressed",String(active));
     tabs.append(tab);
   }
   box.append(tabs);
 }
 async function houseShop(keep=0){
   if(!data())await read();
   const d=data(),box=open("购买新房","家具工坊 · "+d.coins+" 小衣币");
   shopNav(box,true);
   const list=node("div",undefined,"house-gallery house-stock");
   box.append(list);
   TownHomes.names.forEach((name,index)=>{
     const n=index+1,owned=d.owned_houses.includes(n),cost=d.house_prices[n];
     const tag=TownHomes.plans[n].stairs?"双层":"单层";
     const card=button("",()=>preview(box.parentElement.scrollTop||box.scrollTop));
     card.dataset.offer=n;
     const pic=image("/assets/houses/model"+n+"-sm.webp",name);
     pic.loading="lazy";
     const label=node("span",owned?"已拥有":tag,"house-cost");
     if(!owned)label.append(Village.coin(),String(cost));
     card.append(pic,node("strong",name),label);
     list.append(card);
     function preview(scroll){
       const body=open(name,tag+" · 含配套后花园");
       const photos=node("div",undefined,"house-pair");
       const yardImage=image("/assets/houses/garden"+n+".webp",name+"后花园");
       yardImage.style.filter=gardenFilter(n);
       photos.append(image("/assets/houses/model"+n+".webp",name+"室内"),yardImage);
       const actions=node("div",undefined,"dialog-actions");
       actions.append(button("返回房型",()=>houseShop(scroll)));
       const buy=priceButton("确认购买",cost,async()=>{
         await post("buy_house",{shop:"furniture-shop",house:n});
         if(buy.isConnected&&$("#world-dialog").open)await houseShop(scroll);
         toast("已拥有"+name+"，回家后在「房型」里切换");
       });
       if(!owned&&d.coins>=cost)actions.append(buy);
       body.append(photos,node("p",n<=2?"可挪动原配家具，也可添置新家具。":"原配家具固定，可添置新家具。"),
         node("p",owned?"已拥有，回家后在「房型」里切换。":d.coins<cost?"还差 "+(cost-d.coins)+" 小衣币。":"现有 "+d.coins+" 小衣币，购买后剩余 "+(d.coins-cost)+"。"),actions);
       body.parentElement.scrollTop=body.scrollTop=0;
     }
   });
   box.parentElement.scrollTop=box.scrollTop=keep;
 }
 async function shop(id,selling=false,keep=0){
   if(!data())await read();
   const d=data(), box=open(TownStage.atlas[id][2],"小衣币 · "+d.coins);
   if(id==="furniture-shop")shopNav(box,false);
   const stock=id==="clinic"?Object.keys(pets):id==="greenhouse"?flowers:id==="florist"?flowers.map(k=>"seed-"+k):
     Object.keys(cat).filter(k=>k in d.prices&&!flowers.includes(k)).sort((a,b)=>Number(!!cat[b].base)-Number(!!cat[a].base));
   const sellable=id==="greenhouse"?flowers.filter(k=>available(k)>0):[];
   selling=selling&&sellable.length>0;
   if(sellable.length){
     box.append(button(selling?"选购盆花":"出售背包里的花",()=>shop(id,!selling)));
   }
   if(id==="florist")box.append(node("p","在小屋的后花园播种，每 3 小时成长一次，24 小时开花。"));
   const grid=tiles(box);
   for(const k of selling?sellable:stock){
     const c=node("article"),own=pets[k]&&d.pets[k],n=Math.max(0,available(k));
     const cost=selling?d.market[k][2]:d.prices[k];
     const b=priceButton(selling?"出售":"购买",cost,async()=>{
       const top=box.parentElement.scrollTop||box.scrollTop;
       await post(selling?"sell":"buy",{item:k,shop:id});
       await shop(id,selling,top);
       toast(selling?"已售出，获得 "+cost+" 小衣币":name(k)+(pets[k]?"已加入宠物栏":k.startsWith("seed-")?"已放进种子袋":"已放入小屋的装饰背包"));
     });
     if(own){b.disabled=true;b.textContent="已拥有"}
     if(cat[k]?.base)c.append(node("small",TownHomes.names[Number(k.slice(7))-1],"collection-tag"));
     c.append(thumb(k),node("strong",name(k)),node("small",pets[k]?(own?"已入住":"可跟随或留家"):"背包 "+n),b);grid.append(c);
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
     row.append(thumb(id),node("strong",pets[id]),node("small",(d.affection[id]||0)+" · "+(follow?"跟随中":"在家中"),"pet-love"),
       button(follow?"留在家中":"跟着我",async()=>{await post("pet",{item:id,mode:follow?"home":"follow"});await petList()},true),
       node("small","小衣橱 · 暂无服饰","pet-clothes"));
     grid.append(row);
   }
   if(entries.length)box.append(node("p","一次可带一只出门。点场景中的宠物，就能摸摸它。"));
 }
 let garden=false, timer, draft, selected, saving=false, revision;
 const gardenAction=$("#garden-action");
 let focused=-1;
 function gardenFocus(force=false){
   const index=garden?yard.nearby():-1;
   if(!force&&index===focused)return;
   focused=index;
   [...beds.children].forEach((el,i)=>el.classList.toggle("near",index===i));
   gardenAction.hidden=index===-1;
   if(index===-2){
     gardenAction.textContent="回小屋";
     gardenAction.setAttribute("aria-label","回小屋");
   }
   if(index>=0){
     const p=data().plots[index];
     gardenAction.textContent=!p?"种植":plantStage(p)===8?"收获":"查看生长";
     gardenAction.setAttribute("aria-label",gardenAction.textContent+" · 第 "+(index+1)+" 块田");
   }
 }
 gardenAction.onclick=()=>run(gardenAction,async()=>{
   const index=yard.nearby();
   if(garden && index===-2)return endGarden();
   if(garden && index>=0){yard.stop();await plot(index)}
 });
 const beds=$("#plots"), tray=$("#decor-tray");
 function plantStage(p){return p?Math.min(8,Math.max(0,Math.floor((Village.now-p.at)/10800))):0}
 function plots(){
   if(!garden)return;
   beds.replaceChildren();
   for(const [index,p] of data().plots.entries()){
     const stage=plantStage(p);
     const b=node("div");b.setAttribute("role","img");
     const [x,y]=yard.plotPosition(index);
     b.style.left=x*100+"%";b.style.top=y*100+"%";b.style.zIndex=String(Math.round(y*100));
     b.style.setProperty("--skew",(1-index%3)*-6+"deg");
     b.className="plot";b.dataset.stage=stage;
     b.title="田地"+(index+1)+(p?" "+name(p.item)+(stage===8?" · 可以收获":" · "+stage+"/8"):" · 播种");
     b.setAttribute("aria-label",b.title);
     if(p){
       b.append(TownFlowers.icon(p.item,stage,false));
       if(stage===8)b.classList.add("ripe");
     }
     beds.append(b);
   }
   gardenFocus(true);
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
   const theme=homes.id();
   const gardenPanel=$("#backyard");
   gardenPanel.style.setProperty("--yard-filter",gardenFilter(theme));
   if(theme)gardenPanel.style.setProperty("--garden-art",'url("assets/houses/garden'+theme+'.webp")');
   else gardenPanel.style.removeProperty("--garden-art");
   const doorX=({1:.636,2:.55,3:.61,4:.54})[theme]||(theme?.50:.53);
   const doorY=theme?([.356,.356,.30,.30,.336,.336,.336,.336,.342,.342,.342,.342,.367,.367,.354,.354,.356,.356,.307,.307][theme-1]):.321;
   $("#garden-entrance").style.left=(doorX-.175)*100+"%";
   $("#garden-entrance").style.top=(doorY-.14)*100+"%";
   yard.reset(doorX,doorY);garden=true;$("#backyard").hidden=false;scene();plots();clearInterval(timer);timer=setInterval(plots,30000);
 }
 function endGarden(){if(garden){stop();garden=false;gardenFocus();clearInterval(timer);$("#backyard").hidden=true;scene()}}
 $("#garden-entrance").onclick=endGarden;
 $("#garden-door").onclick=()=>run(null,()=>ensure(startGarden));
 $("#dock-pets").onclick=()=>run(null,()=>ensure(petList));
 function cancel(){
   drag=null;draft=selected=null;tray.hidden=true;$("#game").classList.remove("arranging");scene();
 }
 const occupied=()=>DollTown.occupied(state().players);
 function reposition(base,item,change){
   return homes.active()?homes.reposition(base,item,change):DollRoom.reposition(base,item,change,occupied());
 }
 function current(){return draft?.items.find(i=>i.id===selected)}
 function paintTray(){
   const action=node("div",null,"rail"), shelf=node("div",null,"rail"), a=current();
   action.append(button("完成",save,true),button("取消",cancel));
   if(a){
     const angle=node("input",null,"turn-angle"),value=node("output");
     angle.type="range";angle.min=0;angle.max=359;angle.step=1;
     angle.setAttribute("aria-label","旋转家具");
     const showAngle=()=>{
       angle.value=DollRoom.degrees(current());
       value.textContent=angle.value+"°";
       angle.setAttribute("aria-valuetext",value.textContent);
     };
     angle.oninput=()=>{
       if(saving||!current())return;
       const item=current(),next=reposition(draft,item,DollRoom.turnTo(item,angle.value));
       if(next)draft=next;
       value.textContent=next?angle.value+"°":"受阻";
       angle.setAttribute("aria-valuetext",value.textContent);
     };
     angle.onchange=()=>{
       if(!current())return;
       if(value.textContent==="受阻")toast("这个方向空间不足，挪开一点再转");
       showAngle();
     };
     showAngle();
     const align=button("贴齐",()=>{
       const item=current();
       const heading=homes.active()?0:item.x<item.y?315:45;
       move(DollRoom.turnTo(item,heading));
     });
     align.title="与较近的墙面平行";
     action.append(angle,value,align,button("收回",()=>{
       draft.items=draft.items.filter(i=>i.id!==selected);selected=null;paintTray()
     }));
   }else action.append(node("small","按住家具拖动，滑动调方向"));
   for(const k of Object.keys(data().bag)){
     if(!cat[k]||available(k,draft)<1)continue;
     const b=button(name(k)+" ×"+available(k,draft),()=>{
       const item={id:"room-"+crypto.getRandomValues(new Uint32Array(3)).join("-"),type:k,tone:"cream",rotation:0};
       const placed=homes.active()?homes.place(draft,item):DollRoom.place(draft,item,occupied());
       if(!placed)return toast("没有足够的空位");
       draft.items.push(placed);selected=item.id;paintTray();
     });
     b.prepend(thumb(k));shelf.append(b);
   }
   if(!shelf.children.length)shelf.append(node("small","背包空了，去家具工坊或花房选购吧。"));
   tray.replaceChildren(action,shelf);
 }
 function move(change){
   const next=reposition(draft,current(),change);
   if(!next)return toast("这里放不下，请避开家具、门口和人物");
   draft=next;paintTray();
 }
 function pick(g,x,y){
   return [...g.furnishings].reverse().find(i=>x>=i.left&&x<=i.right&&y>=i.top&&y<=i.bottom);
 }
 let drag=null;
 function startDrag(g,p,id){
   if(saving||!draft||!g?.furnishings||drag)return;
   const hit=pick(g,p.x,p.y),item=hit&&draft.items.find(i=>i.id===hit.itemId);
   if(!item)return;
   const [x,y]=g.floorPoint(p.x,p.y);
   drag={id,p,item,base:draft,x,y,moved:false};
 }
 function dragTo(g,p,id){
   if(!drag||drag.id!==id||!draft||saving)return;
   if(!drag.moved && Math.hypot(p.x-drag.p.x,p.y-drag.p.y)<4)return;
   if(!drag.moved){
     selected=drag.item.id;drag.moved=true;paintTray();
   }
   const [x,y]=g.floorPoint(p.x,p.y);
   const item=drag.item;
   const change=homes.active()?{x:item.x+x-drag.x,y:item.y+y-drag.y}:DollRoom.position(item,item.x+x-drag.x,item.y+y-drag.y);
   const next=reposition(drag.base,item,change);
   drag.invalid=!next;
   if(next)draft=next;
 }
 function endDrag(id,cancelled=false){
   if(!drag||drag.id!==id)return false;
   const record=drag;drag=null;
   if(!record.moved||!draft)return false;
   if(cancelled)draft=record.base;
   else if(record.invalid)toast("这里放不下，已停在最近的空位");
   paintTray();return true;
 }
 function tap(g,px,py){
   if(saving)return;
   const h=pick(g,px,py);
   const item=current(),target=h&&draft.items.find(i=>i.id===h.itemId);
   if(target&&target.id!==selected){
     const spec=cat[target.type];
     if(!homes.active()&&item&&cat[item.type].small&&spec.surface){
       const [w,d]=DollRoom.dimensions(target);
       return move({x:target.x+Math.floor(w/2),y:target.y+Math.floor(d/2)});
     }
     if(!item||spec.height){selected=target.id;paintTray();return}
   }
   if(!item)return toast("先点家具或从背包中选一件");
   if(h?.itemId===selected){selected=null;paintTray();return}
   const [x,y]=g.floorPoint(px,py),[w,d]=DollRoom.dimensions(item);
   move(homes.active()?{x,y}:DollRoom.position(item,x-w/2,y-d/2));
 }
 async function save(){
   if(saving)return;
   saving=true;
   try{
     if(homes.active()){
       await homes.save(draft,revision);cancel();toast("阁楼布置已保存");return;
     }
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
     const plan=homes.active()?homes.layout():home.room_layout;
     revision=homes.active()?plan.revision:home.layout_revision;
     draft=JSON.parse(JSON.stringify(plan));
     selected=null;tray.hidden=false;$("#game").classList.add("arranging");paintTray();scene();
   });
 }
 $("#decorate").onclick=()=>run(null,decorate);
 return {petList,startDrag,dragTo,endDrag,gardenFocus,decorate,cancel,editing:()=>!!draft,draft:()=>draft,selected:()=>selected,shop,houseShop,tap,startGarden,endGarden,inGarden:()=>garden};
};
