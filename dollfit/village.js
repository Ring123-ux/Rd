"use strict";
window.Village=(()=>{
  const node=(t,c,text)=>{const e=document.createElement(t); if(c)e.className=c;if(text!=null)e.textContent=text;return e};
  function coin(v=false){
    const badge=node("span",v?"money v-token":"money",""+(v?"V":"✿"));
    badge.setAttribute("role","img");badge.setAttribute("aria-label",v?"V币":"小衣币");return badge;
  }
  let state=null, offset=0;
  function show(value){
    state=value;
    offset=value?value.now*1000-Date.now():0;
    document.querySelectorAll(".wallet").forEach(w=>{
      w.replaceChildren();
      for(const v of [false,true]){
        const b=node("span","balance");
        b.title=v?"V币 · 暂未开放充值":"小衣币 · 种花出售可获得";
        b.append(coin(v),String(value?.[v?"v":"coins"]??0));w.append(b);
      }
    });
    return value;
  }
  async function photo(file){
    const url=URL.createObjectURL(file),img=new Image();
    try{
      img.src=url;await img.decode();
      const c=node("canvas"),k=Math.min(1,1024/Math.max(img.width,img.height));
      c.width=Math.max(1,Math.round(img.width*k));c.height=Math.max(1,Math.round(img.height*k));
      const ctx=c.getContext("2d");ctx.fillStyle="white";ctx.fillRect(0,0,c.width,c.height);
      ctx.drawImage(img,0,0,c.width,c.height);return c.toDataURL("image/jpeg",.83);
    }catch{throw Error("照片读取失败，请选择清晰的 JPG 或 PNG。")} finally{URL.revokeObjectURL(url)}
  }
  let pending=Promise.resolve();
  function connect(api){
    // Keep snapshots ordered when several purchases are tapped in rapid succession.
    function update(body){
      const nonce=body?"life_"+crypto.getRandomValues(new Uint32Array(4)).join("-"):undefined;
      const result=pending.then(()=>api("social/world/life",body,nonce)).then(show);
      pending=result.catch(()=>{});
      return result;
    }
    const read=()=>update();
    const post=(action,data={})=>update({...data,action});
    return {read,post};
  }
  return {show,photo,node,coin,connect,get data(){return state},get now(){return Math.floor((Date.now()+offset)/1000)}};
})();