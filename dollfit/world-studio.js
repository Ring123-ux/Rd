// In-room sketch pad, public design collection and private bookmarks.
(function(root){
  "use strict";
  const styles=["连衣裙","衬衫","背带裤"];
  const fabrics=[["山茶","#c87978"],["青梨","#829672"],["湖蓝","#7092ab"],["蜜糖","#cf9858"],["丁香","#9d85b3"]];
  const shapes=[
    "M85 36 Q110 68 135 36 L162 47 184 86 158 102 143 82 141 113 Q166 150 189 203 Q110 234 31 203 Q54 150 79 113 L77 82 62 102 36 86 58 47Z",
    "M85 36 Q110 68 135 36 L162 47 196 134 165 147 142 89 151 175 Q110 191 69 175 L78 89 55 147 24 134 58 47Z",
    "M70 36 H86 V79 H134 V36 H150 V99 L166 207 122 213 110 141 98 213 54 207 70 99Z"
  ];
  function garment(kind,color) {
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("viewBox","0 0 220 245");svg.setAttribute("aria-hidden","true");
    // Markup contains only validated palette and silhouette constants.
    svg.innerHTML='<path d="M102 16a8 8 0 1 1 10 8l-2 9-49 21h98l-49-21" fill="none" stroke="#996a43" stroke-width="3" stroke-linejoin="round"/>'+
      '<path d="'+shapes[kind]+'" fill="'+color+'" stroke="#674338" stroke-width="1.8" stroke-linejoin="round"/>'+
      (kind===2?'<path d="M83 112h54v20q-27 32-54 0z" fill="#ffffff35" stroke="ivory" stroke-dasharray="3 3"/>':
      '<path d="M85 36q12 15 25 14Q97 84 73 42ZM135 36q-12 15-25 14Q123 84 147 42Z" fill="#fff4df"/>')+
      (kind===0?'<path d="M79 112h62 M40 198q70 26 140 0" fill="none" stroke="#fff6df" stroke-width="5" stroke-dasharray="4 2"/><path d="M81 127 66 197 M139 127 154 197" stroke="#53373440" stroke-width="2"/>':"")+
      (kind===2?[[78,88],[142,88]]:[[110,72],[110,86],[110,100]]).map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#fff6df" stroke="#704530"/>').join("");
    return svg;
  }
  function create({node,button,open,image,api,identity,toast}) {
    const key=kind=>"town-"+kind+"-1:"+identity();
    function read(kind,fallback){
      try{return JSON.parse(localStorage.getItem(key(kind)))??fallback;}catch{return fallback;}
    }
    function save(kind,value){
      try{ localStorage.setItem(key(kind),JSON.stringify(value)); }
      catch{ throw Error("本机空间不足或存储被关闭，请检查浏览器设置。"); }
    }
    function design(){
      const box=open("设计衣服","小屋 · 缝纫台");
      const draft=read("sketch",{})||{};
      let kind=shapes[draft.kind] && Number.isInteger(draft.kind)?draft.kind:0;
      let tone=fabrics[draft.tone] && Number.isInteger(draft.tone)?draft.tone:0;
      const body=node("div",undefined,"sew-body"), preview=node("figure"), controls=node("div");
      const name=node("input"), notes=node("textarea");
      name.maxLength=24;name.placeholder="给新衣取个名字";name.value=draft.name||"";
      notes.placeholder="写下布料、花边或尺寸灵感…";notes.rows=2;notes.maxLength=240;notes.value=draft.notes||"";
      const label=(text,field)=>{const l=node("label",text);l.append(field);return l;};
      const kinds=node("div",undefined,"sew-kinds"), tones=node("div",undefined,"sew-tones");
      function render(){
        const [title,color]=fabrics[tone];
        preview.replaceChildren(garment(kind,color),node("figcaption",title+" · "+styles[kind]));
        Array.from(kinds.children).forEach((b,i)=>b.setAttribute("aria-pressed",String(i===kind)));
        Array.from(tones.children).forEach((b,i)=>b.setAttribute("aria-pressed",String(i===tone)));
      }
      styles.forEach((title,i)=>kinds.append(button(title,()=>{kind=i;render();})));
      fabrics.forEach(([title,color],i)=>{
        const b=button("",()=>{tone=i;render();});b.style.setProperty("--cloth",color);
        b.setAttribute("aria-label",title);b.title=title;tones.append(b);
      });
      controls.append(kinds,tones,label("作品名",name),label("设计备注",notes));
      body.append(preview,controls);
      const submit=button("保存草稿",()=>{
        name.value=name.value.trim()||fabrics[tone][0]+styles[kind];
        save("sketch",{name:name.value,notes:notes.value,kind,tone});
        toast("草稿已保存，下次打开缝纫台可以继续编辑。");
      });
      const actions=node("div",undefined,"sew-actions");
      const publish=button("发布到设计集",async()=>{
        if(!confirm("款式、配色、作品名和备注将对所有小镇玩家公开，确定发布吗？"))return;
        name.value=name.value.trim()||fabrics[tone][0]+styles[kind];
        await Village.connect(api).post("publish",{scope:"design",kind,tone,name:name.value,body:notes.value.trim()});
        toast("已发布到娃衣设计集");return shelf();
      },true);
      actions.append(submit,publish);
      box.append(body,actions);render();
    }
    function shelf(){
      const box=open("娃衣设计集","小屋 · 书架");
      const page=node("div",undefined,"pattern-book"), list=node("div",undefined,"book-grid");
      const footer=node("div",undefined,"book-pages");
      const stored=read("bookmarks",[]);
      const saved=new Set(Array.isArray(stored)?stored:[]);
      const samples=root.DollFitPreview.list("looks",new URLSearchParams()).map(p=>({
        id:p.id,cover:p.photos[0],title:p.text,by:"站内示例 · "+p.look.style,description:p.description
      }));
      const published=[];
      const cover=e=>e.sketch?garment(e.sketch.kind,fabrics[e.sketch.tone][1]):image(e.cover,e.title);
      let offset=0, mine=false, more=false, loading=false, error=false;
      box.append(page);
      function detail(entry) {
        const sheet=node("div",undefined,"book-detail");
        const mark=button("",()=>{
          const next=new Set(saved);
          if(next.has(entry.id)) next.delete(entry.id); else next.add(entry.id);
          save("bookmarks",Array.from(next));
          if(next.has(entry.id)) saved.add(entry.id); else saved.delete(entry.id);
          refresh();
        },true);
        function refresh(){
          mark.textContent=saved.has(entry.id)?"取消收录":"收录到本机";
          mark.setAttribute("aria-pressed",String(saved.has(entry.id)));
        }
        refresh();
        const bar=node("div",undefined,"book-pages");
        bar.append(button("返回设计集",render),mark);
        if(entry.owner===identity())bar.append(button("撤下作品",async()=>{
          if(!confirm("确定从公开设计集撤下这件衣服吗？"))return;
          await Village.connect(api).post("delete",{post:entry.post});return shelf();
        }));
        sheet.append(cover(entry),node("h3",entry.title),node("small",entry.by));
        if(entry.description) sheet.append(node("p",entry.description));
        page.replaceChildren(sheet,bar);
      }
      function render(){
        const tabs=node("div",undefined,"book-tabs");
        for(const [text,only] of [["全部作品",false],["我的收录",true]]){
          const b=button(text,()=>{mine=only;render();});
          b.setAttribute("aria-pressed",String(only===mine));tabs.append(b);
        }
        const rows=published.concat(samples).filter(item=>!mine||saved.has(item.id));
        list.replaceChildren();footer.replaceChildren();
        for(const entry of rows) {
          const b=button("",()=>detail(entry));
          b.append(cover(entry),node("strong",entry.title),node("small",entry.by));
          list.append(b);
        }
        if(!rows.length) footer.append(node("p","点开喜欢的作品，收录到这本设计集。"));
        if(error) footer.append(button("公开作品加载失败，点此重试",fetchPage));
        else if(loading) footer.append(node("small","正在翻阅公开作品…"));
        else if(more) footer.append(button("继续翻页",fetchPage));
        else if(!published.length && !mine) footer.append(node("small","还没有其他作者的公开作品，先翻翻站内示例。"));
        page.replaceChildren(tabs,list,footer);
      }
      async function fetchPage(){
        if(loading) return;
        loading=true;error=false;render();
        try {
          const data=await api("social/world/life/feed?scope=design"+(offset?"&before="+offset:""));
          more=!!data.next;offset=data.next;
          for(const r of data.items){
            published.push({id:"design-"+r.id,post:r.id,title:r.sketch.name,by:r.by.name,owner:r.by.id,description:r.body,sketch:r.sketch});
          }
        } catch {error=true;}
        loading=false;
        if(page.contains(list)) render();
      }
      return fetchPage();
    }
    return {design,shelf};
  }
  root.TownStudio={create};
})(window);
