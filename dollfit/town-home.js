"use strict";
(() => {
  const $ = s=>document.querySelector(s), editor=$("#editor"), frame=$("iframe"), list=$("#doll");
  let user, home, profiles=[], jobs=[], epoch=0, revision=0, job=null, ready=false;
  const atlas=new Image(), canvas=$("#actor"), personal=$("#personal");
  atlas.onload=()=>{
    const crop=DollFeltActors.frames["girl-front"], width=canvas.height*crop[2]/crop[3];
    canvas.getContext("2d").drawImage(atlas,...crop,(canvas.width-width)/2,0,width,canvas.height);
  };
  atlas.src=DollFeltActors.url;
  function present(src, round=false) {
    canvas.hidden=!!src;
    personal.hidden=!src;
    personal.classList.toggle("photo",round);
    if (src) personal.src=src;
    else personal.removeAttribute("src");
  }
  function showDefault(){
    present("");
    $("#actor-name").textContent="默认角色";
    $("#hint").textContent="还没建档也能用默认角色逛小镇。";
  }
  async function get(path) {
    const response=await fetch("/api/"+path,{cache:"no-store"});
    if(!response.ok) throw Error("读取失败");
    return response.json();
  }
  async function choose() {
    const task=++revision;
    const p=profiles.find(p=>p.id===list.value);
    job=TownEntry.role(p,profiles,jobs,home);
    $("#views").replaceChildren();
    $("#views").hidden=!job;
    $("#next").hidden=$("#prev").hidden=profiles.length<2;
    if(!p) return showDefault();
    try {localStorage.setItem("dollfit-active-profile",p.id);} catch (_) {}
    personal.alt=p.name+"的出场预览";
    $("#actor-name").textContent=p.name;
    $("#hint").textContent="";
    if(job){
      present(job.images.front);
      for(const [v,label] of [["front","正面"],["left","左侧"],["back","背面"],["right","右侧"]]){
        const b=document.createElement("button"), pic=new Image();
        pic.src=job.images[v];
        pic.alt=label;
        b.append(pic);
        b.onclick=()=>present(pic.src);
        $("#views").append(b);
      }
      $("#hint").textContent="进入小镇后，其他玩家可以看到这个角色。";
      return;
    }
    personal.hidden=canvas.hidden=true;
    try{
      const data=await get("profile/"+encodeURIComponent(p.id));
      if(task!==revision)return;
      if(!/^\/media\/original\/[a-f0-9]{32}\/front\.png$/.test(data.photos?.front)) throw Error();
      present(data.photos.front,true);
      $("#hint").textContent="档案照片仅自己可见，进镇使用默认角色。";
    } catch (_) {
      if(task!==revision)return;
      $("#hint").textContent="暂时没有可用的正面照，进镇使用默认角色。";
    }
  }
  personal.onerror=()=>{personal.hidden=true;$("#hint").textContent="预览加载失败，请重新打开档案。";};
  list.onchange=()=>choose();
  function step(d) {
    list.selectedIndex=(list.selectedIndex+d+profiles.length)%profiles.length;
    choose();
  }
  $("#prev").onclick=()=>step(-1);
  $("#next").onclick=()=>step(1);
  $("#depart").onclick=e=>{
    if (!ready && list.value) { e.preventDefault(); return; }
    if(!user)return;
    const role=TownEntry.change(job,home);
    try {
      const key=TownEntry.key(user.id);
      sessionStorage.removeItem(key);
      if(!role)return;
      if(role!=="default" && ![...$("#views").querySelectorAll("img")].every(img=>img.complete && img.naturalWidth)) {
        e.preventDefault(); $("#note").textContent="请等四个方向的预览加载完成。";return;
      }
      if(role!=="default" && !window.confirm("使用这个角色进入小镇？同场玩家将看到它的四面造型，档案原照不会公开。")) {
        e.preventDefault();return;
      }
      sessionStorage.setItem(key,role);
    } catch (_) {e.preventDefault();$("#note").textContent="请允许浏览器保存本次角色选择。";}
  };
  function edit(entry) {
    const query=new URLSearchParams({entry:entry==="create"?"account":entry,from:"home"});
    if(entry==="create")query.set("create","1");
    if(entry==="details")query.set("profile",list.value);
    $("#editor-title").textContent=entry==="account"?"我的账号":"娃娃档案";
    frame.src="workbench.html?"+query;
    editor.showModal();
  }
  $("#details").onclick=()=>edit(!user?"create":profiles.length?"details":"profile");
  $("#new").onclick=()=>edit("profile");
  $("#account").onclick=()=>{
    if(!user)return edit("account");
    $("#signed-name").textContent=user.display_name||user.name;
    $("#identity").showModal();
  };
  $("#account-close").onclick=()=>$("#identity").close();
  $("#logout").onclick=async()=>{
    $("#logout").disabled=true;
    try {
      const data=await get("bootstrap");
      if(data.user?.id===user?.id){
        const res=await fetch("/api/auth/logout",{method:"POST",headers:{"Content-Type":"application/json","X-DollFit-Token":data.token},body:"{}"});
        if(!res.ok)throw Error();
      }
      $("#identity").close();
      await refresh();
    } catch(_){$("#identity").close();$("#note").textContent="退出失败，请稍后再试。";}
    finally{$("#logout").disabled=false;}
  };
  $("#close").onclick=()=>editor.close();
  editor.onclose=()=>{frame.removeAttribute("src");refresh();};
  window.addEventListener("message",e=>{
    if(e.origin===location.origin && e.source===frame.contentWindow && e.data?.type==="dollfit:close") editor.close();
  });
  async function refresh(){
    const task=++epoch;
    revision++;
    user=home=job=null;
    profiles=jobs=[];
    ready=false;
    $("#views").hidden=$("#prev").hidden=$("#next").hidden=$("#new").hidden=true;
    $("#views").replaceChildren();
    list.replaceChildren(new Option("默认角色",""));
    list.disabled=true;
    $("#account").textContent="登录 / 注册";
    $("#details").textContent="新建档案";
    $("#note").textContent="";
    showDefault();
    try {
      const data=await get("bootstrap");
      if(task!==epoch)return;
      user=data.user;
      $("#account").textContent=user?.display_name||user?.name||"登录 / 注册";
      profiles=user?data.profiles||[]:[];
      if(profiles.length){
        const [info,result]=await Promise.all([get("social/world/bootstrap"),get("social/world/avatars")]).catch(()=>[null,null]);
        if(task!==epoch)return;
        home=info?.home;
        jobs=result?.jobs||[];
        list.replaceChildren(...profiles.map(p=>new Option(p.name,p.id)));
        list.disabled=profiles.length<2;
        try {
          const last=localStorage.getItem("dollfit-active-profile");
          if(profiles.some(p=>p.id===last))list.value=last;
        } catch (_) {}
        $("#new").hidden=false;
        $("#details").textContent="档案设置";
      }
      ready=true;
      choose();
      if(new URLSearchParams(location.search).has("login")){
        history.replaceState(null,"",location.pathname);
        $("#account").click();
      }
      if(new URLSearchParams(location.search).has("profile")){
        history.replaceState(null,"",location.pathname);
        $("#details").click();
      }
    } catch (_) { $("#note").textContent="档案暂时未连接，可以先去镇里逛逛。"; }
  }
  window.addEventListener("pageshow",e=>{if(e.persisted)refresh();});
  refresh();
})();
