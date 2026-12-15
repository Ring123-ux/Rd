"use strict";
(()=>{
const $=s=>document.querySelector(s), dialog=$("#dolls"), body=$("#doll-body"),frame=$("iframe"),editor=$("#editor");
const {node,coin}=Village, atlas=new Image(),images=new Map([[DollFeltActors.url,atlas]]);
const defaults=[["dress","铃兰","rose","brown"],["overalls","星屿","sage","brown"],["mint","晴雪","sage","cream"],["blue","青果","sky","black"]].map(([kind,name,outfit,hair],i)=>({kind,name,outfit,hair,avatar_style:i<2?kind:"custom"}));
let account={},pending,epoch=0;
async function api(path,data,id){
  const res=await fetch("/api/"+path,{cache:"no-store",...(data?{method:"POST",headers:{"Content-Type":"application/json","X-DollFit-Token":account.token,"Idempotency-Key":id||""},body:JSON.stringify(data)}:{})});
  const v=await res.json(); if(!res.ok)throw Error(v.error||v.detail||"请稍后再试");return v;
}
const {post,read}=Village.connect(api);
function btn(text,fn,c){
 const e=node("button",c,text);
 e.onclick=async()=>{e.disabled=true;$("#doll-error").textContent="";try{await fn()}catch(err){$(dialog.open?"#doll-error":"#note").textContent=err.message}finally{e.disabled=false}};
 return e;
}
function draw(c,p){
 const ctx=c.getContext("2d");ctx.clearRect(0,0,c.width,c.height);if(!atlas.naturalWidth)return;
 const colors={sky:["#7995b5","#dce9e9","#4b6488"],sage:["#809780","#dce5cc","#596e59"],rose:["#ac7288","#eed5d8","#795366"],honey:["#b59465","#f1e1be","#856547"]};
 DollWalk.draw(ctx,p,DollWalk.pose("front",.25,0),c.width/2,c.height*.975,Math.min(c.height*.95,c.width*1.04),images,null,colors[p.outfit]||colors.rose);
}
function preview(p){const c=node("canvas");c.width=200;c.height=200;draw(c,p);if(!atlas.naturalWidth)atlas.addEventListener("load",()=>draw(c,p),{once:true});return c}
function main(){
 const d=Village.data,p=d?.dolls.find(a=>a.id===d.active);
 draw($("#actor"),p||defaults[0]);
 $("#actor-name").textContent=p?.name||"默认角色";
 $("#hint").textContent=p?"已选好出场人物，出发吧。":"还没建娃娃也可以直接出发。";
 $("#prev").hidden=$("#next").hidden=!(d?.dolls.length>1);
}
atlas.onload=main;atlas.src=DollFeltActors.url+"?v=knit1";
function show(title){
 $("#doll-title").textContent=title;body.replaceChildren();$("#doll-error").textContent="";
 if(!dialog.open)dialog.showModal()
}
async function select(id){
 await post("switch",{item:id});main();dialog.close();
}
function archive(){
 show("娃娃档案");const row=node("div","archive");
 for(const p of Village.data.dolls){
  const card=node("div"),b=btn(p.name,()=>select(p.id),"portrait");
  b.prepend(preview(p));b.setAttribute("aria-pressed",p.id===Village.data.active);
  card.append(b,btn("编辑",()=>edit(p)));row.append(card);
 }
 if(!row.children.length)body.append(node("p","","在这里保存和切换你的娃娃。"));
 body.append(row,btn("＋ 新建娃娃",()=>edit(),"primary"));
}
function edit(old){
 show("我的娃娃");
 const name=node("input"),sex=node("select"),fields=node("div","doll-fields");
 name.placeholder="娃娃昵称";name.maxLength=24;name.value=old?.name||"";
 for(const k of ["未设置","女","男"])sex.add(new Option(k,k));
 sex.value=old?.sex||"未设置";
 for(const [t,e] of [["娃娃昵称",name],["性别",sex]]){const l=node("label","",t);l.append(e);fields.append(l)}
 let kind=old?.kind||"dress";
 const choices=node("div","doll-options"), custom=node("details","tailor-options"),summary=node("summary","","定制角色");
 const hint=node("p","","提供越多信息定制您的娃娃越匹配哦");
 const pics=node("div","doll-options"),files={};
 function sync(){
  choices.querySelectorAll("button").forEach((b,i)=>b.setAttribute("aria-pressed",defaults[i].kind===kind));
  const charge=kind==="tailored" && (old?.kind!=="tailored"||Object.keys(files).length>0);
  submit.replaceChildren("保存");
  if(charge)submit.append("（消耗 1 ",coin(true),"）");
 }
 const submit=btn("保存",async()=>{
  if(kind==="tailored" && !files.front && (old?.kind!=="tailored"||Object.keys(files).length))throw Error("请先添加正面照片，其他角度可选。");
  await post("doll",{id:old?.id||"",kind,name:name.value.trim(),sex:sex.value,photos:kind==="tailored"?files:{}});
  dialog.close();main();$("#note").textContent="已保存到娃娃档案";
 },"primary");
 for(const p of defaults){const b=btn(p.name,()=>{kind=p.kind;custom.open=false;sync()});b.prepend(preview(p));choices.append(b)}
 for(const [k,t] of Object.entries({front:"正面",left:"左侧面",back:"背面",right:"右侧面"})){
  const l=node("label","photo-slot",t),i=node("input"),pic=node("img");
  pic.hidden=true;i.type="file";i.accept="image/*";l.append(pic,i);pics.append(l);
  i.onchange=async()=>{if(!i.files[0])return;submit.disabled=true;
   try{pic.src=files[k]=await Village.photo(i.files[0]);pic.hidden=false;l.classList.add("filled");sync()}
   catch(e){$("#doll-error").textContent=e.message}finally{submit.disabled=false}};
 }
 custom.open=kind==="tailored";
 custom.ontoggle=()=>{if(custom.open)kind="tailored";else if(kind==="tailored")kind="dress";sync()};
 custom.append(summary,hint,pics,node("small","","根据照片匹配角色发色与衣装配色。只改姓名或性别不重复扣费。"));
 body.append(fields,node("h3","","默认角色"),choices,custom,submit);sync();
}
function login(fn){
 if(account.user&&Village.data&&fn)return fn();
 if(account.user&&fn)return refresh().then(()=>{if(Village.data)fn()});
 pending=fn;$("#editor-title").textContent="我的账号";frame.src="workbench.html?entry=account&from=home";editor.showModal();
}
$("#new").onclick=()=>login(()=>edit());
$("#details").onclick=()=>login(archive);
$("#dismiss").onclick=()=>dialog.close();
$("#close").onclick=()=>editor.close();
editor.onclose=async()=>{frame.removeAttribute("src");await refresh();if(Village.data)pending?.();pending=null};
window.addEventListener("message",e=>{if(e.origin===location.origin&&e.source===frame.contentWindow&&e.data?.type==="dollfit:close")editor.close()});
$("#account").onclick=()=>{if(!account.user)return login();$("#signed-name").textContent=account.user.display_name||account.user.name;$("#identity").showModal()};
$("#account-close").onclick=()=>$("#identity").close();
$("#logout").onclick=async()=>{await api("auth/logout",{});$("#identity").close();await refresh()};
for(const [id,d] of [["#prev",-1],["#next",1]])$(id).onclick=async()=>{
 const {dolls,active}=Village.data;try{await select(dolls[(dolls.findIndex(a=>a.id===active)+d+dolls.length)%dolls.length].id)}catch(e){$("#note").textContent=e.message}
};
async function refresh(){
 const token=++epoch; Village.show(null);main();$("#note").textContent="";
 try{
  const data=await api("bootstrap");if(epoch!==token)return;
  account=data;$("#account").textContent=data.user?.display_name||data.user?.name||"登录 / 注册";
  if(account.user)await read();main();
  const q=new URLSearchParams(location.search);
  if(q.has("profile")||q.has("login")){history.replaceState(null,"",location.pathname);login(q.has("profile")?archive:null)}
 }catch(e){$("#note").textContent="未能读取娃娃档案，请刷新重试。"}
}
window.addEventListener("pageshow",e=>{if(e.persisted)refresh()});refresh();
})();