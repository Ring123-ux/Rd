"use strict";
window.TownFeed=async function({scope,node,button,api,open,toast,me,post,run,image}){
 const circle=scope==="circle";
 const box=open(circle?"朋友圈":"社区",circle?"我和好友的动态":"全镇玩家的动态");
 const feed=node("div",null,"moments"), list=node("div"),pager=node("div");
 const text=node("textarea"),file=node("input"),preview=node("div",null,"moment-photos");
 text.maxLength=600;text.placeholder="分享今天的娃娃日常…";text.rows=3;
 file.type="file";file.accept="image/*";file.multiple=true;file.hidden=true;
 let photos=[],next=null,busy=false;
 const select=button("添加照片",()=>file.click());
 const publish=button("发表",async()=>{
   if(!text.value.trim()&&!photos.length)throw Error("写点文字或选一张照片吧");
   await post("publish",{scope,body:text.value.trim(),photos});
   text.value="";photos=[];draw();compose.hidden=true;write.textContent="写动态";toast("已发表");await load();
 },true);
 const actions=node("div",null,"moment-bar");
 const toolbar=node("div",null,"moment-bar"),compose=node("div",null,"composer");
 compose.hidden=true;pager.setAttribute("role","status");
 const write=button("写动态",()=>{
   compose.hidden=!compose.hidden;write.textContent=compose.hidden?"写动态":"收起";
   if(!compose.hidden)text.focus();
 },true);
 toolbar.append(button("刷新",()=>load()),write);
 actions.append(select,publish);compose.append(text,preview,actions,file);
 feed.append(toolbar,compose,list,pager);box.append(feed);
 function draw(){
   preview.replaceChildren();
   photos.forEach((src,i)=>{
     const b=button("",()=>{photos.splice(i,1);draw()});b.setAttribute("aria-label","移除照片 "+(i+1));b.append(image(src,"待发表照片"),node("span","×"));preview.append(b);
   });
 }
 file.onchange=()=>run(select,async()=>{
   const files=[...file.files];file.value="";
   if(photos.length+files.length>9)throw Error("每条动态最多 9 张照片");
   publish.disabled=true;
   try{for(const f of files)photos.push(await Village.photo(f))}finally{draw();publish.disabled=false}
 });
 function zoom(src){
   const modal=node("dialog",null,"moment-zoom");modal.append(image(src,"动态大图"),button("关闭",()=>modal.close()));
   modal.onclick=()=>modal.close();modal.onclose=()=>modal.remove();document.body.append(modal);modal.showModal();
 }
 function entry(r){
   const row=node("article"),head=node("div",null,"moment-head"),bar=node("div",null,"moment-bar"),replies=node("div",null,"moment-replies");
   const icon=r.by.avatar?image(r.by.avatar,r.by.name):node("span",r.by.name.slice(0,1));
   head.append(icon,node("strong",r.by.name),node("small",new Date(r.created*1000).toLocaleString("zh-CN")));
   row.append(head,node("p",r.body));
   if(r.photos.length){
     const gallery=node("div",null,"moment-photos");
     for(const src of r.photos){
       const b=button("",()=>zoom(src));b.append(image(src,r.by.name+"分享的照片"));gallery.append(b);
     }
     row.append(gallery);
   }
   const label=()=>(r.liked?"♥ ":"♡ ")+r.likes;
   const like=button(label(),async()=>{
     await post("like",{post:r.id,on:!r.liked});
     r.likes+=r.liked?-1:1;r.liked=!r.liked;like.textContent=label();like.setAttribute("aria-pressed",String(r.liked));
   });
   like.setAttribute("aria-label","点赞");like.setAttribute("aria-pressed",String(r.liked));
   const form=node("div",null,"moment-reply");form.hidden=true;
   const input=node("input");input.maxLength=240;
   let parent=null;
   function reply(c){
     form.hidden=false;parent=c?.id||null;input.placeholder=c?"回复 "+c.by.name:"写评论";input.focus();
   }
   const send=button("发送",async()=>{
      if(!input.value.trim())throw Error("请先填写评论");
      await post("comment",{post:r.id,parent,body:input.value.trim()});
      const page=await api("social/world/life/feed?scope="+scope+"&before="+(r.id+1));
      const updated=page.items.find(x=>x.id===r.id);
      if(updated)row.replaceWith(entry(updated));else row.remove();
   },true);
   input.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing)send.click()};
   form.append(input,send);bar.append(like,button("评论",()=>reply()));
   if(r.by.id===me())bar.append(button("删除",async()=>{
     if(!confirm("确定删除这条动态和下面的评论吗？"))return;
     await post("delete",{post:r.id});row.remove();toast("已删除");if(!list.childElementCount)await load();
   }));
   for(const c of r.replies){
     const parent=r.replies.find(x=>x.id===c.parent);
     replies.append(button(c.by.name+(parent?" 回复 "+parent.by.name:"")+"："+c.body,()=>reply(c)));
   }
   row.append(bar,replies,form);return row;
 }
 async function load(append=false){
   if(busy)return;busy=true;publish.disabled=true;pager.textContent="正在加载…";
   try{
     const page=await api("social/world/life/feed?scope="+scope+(append?"&before="+next:""));
     if(!append)list.replaceChildren();
     next=page.next;list.append(...page.items.map(entry));pager.replaceChildren();
     if(!list.children.length)pager.textContent=circle?"还没有动态。添加好友后，彼此发布的朋友圈会出现在这里。":"还没有动态，来分享一条吧。";
     if(next)pager.append(button("查看更多",()=>load(true)));
   }catch(e){pager.replaceChildren(node("p",e.message),button("重新加载",()=>load(append)))}
   finally{busy=false;publish.disabled=false}
 }
 await load();
};
