(() => {
  const $ = s => document.querySelector(s);
  const status = $("#status"), grid = $("#grid"), form = $("#store"), add = $("#add"), detail = $("#detail");
  let token, profile, attempt, items = [], url;
  if (parent !== window) $("h1").hidden = true;
  function note(text) { status.textContent = text; status.hidden = !text; }
  async function api(path, data) {
    const res = await fetch("/api/"+path, data ? {
      method:"POST", headers:{"Content-Type":"application/json","X-DollFit-Token":token,"Idempotency-Key":attempt},
      body:JSON.stringify(data)
    } : {cache:"no-store"});
    const reply = await res.json();
    if (!res.ok) throw Error(reply.error || "操作失败，请稍后再试。");
    return reply;
  }
  function show() {
    if (url) URL.revokeObjectURL(url);
    form.reset();
    $("#preview").hidden = form.hidden = true;
    $("#toolbar").hidden = grid.hidden = false;
    $("#empty").hidden = items.length > 0;
    $("#count").textContent = (profile ? profile.name + " · " : "") + items.length + " 件衣服";
    grid.replaceChildren(...items.map(item => {
      const card = document.createElement("button"), photo = new Image(), title = document.createElement("span");
      photo.src = item.photo;
      photo.loading = "lazy";
      photo.alt = item.name;
      title.textContent = item.name;
      card.append(photo,title);
      card.onclick = () => {
        $("dialog img").src = item.photo;
        $("dialog img").alt = $("dialog p").textContent = item.name;
        detail.showModal();
      };
      return card;
    }));
  }
  async function load() {
    note("");
    add.disabled = $("#retry").hidden = true;
    try {
      const info = await api("bootstrap");
      if (!info.user) {
        $("#toolbar").hidden = true;
        return note("请先登录账号，再打开衣柜。");
      }
      token = info.token;
      let id;
      try { id = localStorage.getItem("dollfit-active-profile"); } catch {}
      profile = info.profiles.find(p=>p.id === id) || info.profiles[0];
      items = (await api("closet?profile_id="+(profile?.id || ""))).items;
      show();
      add.disabled = false;
    } catch (e) {
      $("#count").textContent = "";
      note("未能打开衣柜。"+e.message);
      $("#retry").hidden = false;
    }
  }
  $("#retry").onclick = load;
  $("dialog button").onclick = () => detail.close();
  add.onclick = () => {
    note("");
    $("#toolbar").hidden = grid.hidden = $("#empty").hidden = true;
    form.hidden = false;
    attempt = null;
  };
  $("#cancel").onclick = () => { note(""); show(); };
  $("#photo").onchange = () => {
    if (url) URL.revokeObjectURL(url);
    const file = $("#photo").files[0];
    $("#preview").hidden = !file;
    if (file) $("#preview").src = url = URL.createObjectURL(file);
  };
  form.oninput = () => { attempt = null; };
  form.onsubmit = async event => {
    event.preventDefault();
    if ($("#save").disabled) return;
    const file = $("#photo").files[0], name = $("#name").value.trim();
    if (!name) return note("请填写衣服名称。");
    if (!file || file.size > 10485760) return note("请选择 10 MB 以内的图片。");
    for (const el of form.elements) el.disabled = true;
    note("正在收进衣柜…");
    try {
      attempt ||= Array.from(crypto.getRandomValues(new Uint8Array(16)), b=>b.toString(16).padStart(2,"0")).join("");
      const photo = await new Promise((resolve,reject)=>{
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(Error("无法读取这张照片。"));
        reader.readAsDataURL(file);
      });
      const {id} = await api("closet",{name,photo,profile_id:profile?.id || ""});
      items.unshift({name,photo:"/api/closet/"+id});
      show();
      note("已收进衣柜");
    } catch (e) { note(e.message); }
    finally { for (const el of form.elements) el.disabled = false; }
  };
  load();
})();
