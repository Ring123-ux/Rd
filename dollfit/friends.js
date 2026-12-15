"use strict";
// One dialog, three views. The transcript clock never blocks scene updates.
window.DollFriends = function ({$, read, write, node, image, button, key, run, toast, me, pause}) {
  const modal = $("#world-chat"), rows = $("#friend-rows"), filter = $("#friend-filter");
  const scroll = $("#chat-scroll"), input = $("#chat-text"), log = $("#chat-messages");
  const error = $("#world-chat .dialog-error"), requests = $("#friend-requests");
  const drafts = new Map(), attempts = new Map();
  let peer, view, epoch = 0, lastCheck = 0, snapshot, checking, loading, first, last, previousTime;
  const current = generation => generation === epoch && modal.open;
  const title = person => person.display_name || person.name || "我";
  function stamp(seconds, full = false) {
    const d = new Date(seconds * 1000);
    const day = d.toDateString() !== new Date().toDateString();
    const time = d.toTimeString().slice(0,5);
    if (!day) return time;
    return (d.getMonth()+1) + "/" + d.getDate() + (full ? " " + time : "");
  }
  function avatar(person) {
    const face = node("span", Array.from(title(person))[0], "im-face");
    face.setAttribute("aria-hidden","true");
    if (person.avatar) face.append(image(person.avatar, ""));
    return face;
  }
  function row(person, detail, fn) {
    const r = fn ? button("",fn) : node("div");
    r.className = "im-row";
    const who = node("span", undefined, "im-who");
    who.append(node("strong", title(person)));
    if (detail) who.append(node("small", detail));
    r.append(avatar(person), who);
    return r;
  }
  function count(n) { return n ? (n > 99 ? "99+" : String(n)) : ""; }
  function renderList() {
    if (!snapshot) return;
    const {friends, incoming} = snapshot;
    const q = filter.value.trim().toLowerCase();
    rows.replaceChildren();
    if (incoming.length) {
      const item = row({name:"新的朋友"}, "有好友申请等待处理", add);
      item.classList.add("im-invite");
      item.append(node("span", count(incoming.length), "im-badge"));
      rows.append(item);
    }
    for (const person of friends) {
      if (q && !(title(person)+" "+person.name).toLowerCase().includes(q)) continue;
      const msg = person.last;
      const item = row(person, msg ? msg.text || (msg.photo ? "[图片]" : "[消息]") : "你们已成为好友", () => thread(person));
      if (msg) {
        const meta = node("span", undefined, "im-meta");
        meta.append(node("time", stamp(msg.created_at)));
        if (msg.unread) meta.append(node("span", count(msg.unread), "im-badge"));
        item.append(meta);
      }
      rows.append(item);
    }
    if (!rows.childElementCount) {
      const empty = node("div", undefined, "im-empty");
      empty.append(node("p", q ? "没有找到这位好友" : "还没有好友"), button("添加好友",add,true));
      rows.append(empty);
    }
  }
  function requestRow(person, relationship) {
    const item = row(person, person.name);
    const change = (label,action) => button(label,async () => {
      const gen = epoch;
      await write("friend",{peer_id:person.id,action});
      if (!current(gen)) return;
      $("#friend-result").replaceChildren();
      if (action === "accept") return thread(person);
      toast(action === "request" ? "好友申请已发送" : action === "cancel" ? "已撤回申请" : "已忽略申请");
      await refresh();
    }, action === "accept" || action === "request");
    if (relationship === "friend") item.append(button("发消息",()=>thread(person),true));
    else if (relationship === "outgoing") item.append(change("撤回申请","cancel"));
    else if (relationship === "incoming") item.append(change("忽略","decline"), change("接受","accept"));
    else item.append(change("添加","request"));
    return item;
  }
  function display() {
    if (!snapshot) return;
    if (view === "list") renderList();
    if (view === "new") {
      requests.replaceChildren(...snapshot.incoming.map(p=>requestRow(p,"incoming")));
      if (!requests.childElementCount) requests.append(node("p","暂无新申请","im-empty"));
    }
  }
  async function refresh() {
    const gen = epoch;
    if (checking === gen) return;
    checking = gen;
    lastCheck = Date.now();
    try {
      const [contacts, recent] = await Promise.all([read("contacts"),read("conversations")]);
      if (gen !== epoch) return;
      const byId = new Map(recent.conversations.map(m=>[m.peer_id,m]));
      const friends = contacts.friends.map(p=>({...p, last:byId.get(p.id)}));
      friends.sort((a,b)=>(b.last?.id || 0)-(a.last?.id || 0));
      const incoming = contacts.requests;
      $("#friend-count").textContent = count(friends.reduce((n,p)=>n+(p.last?.unread || 0),incoming.length));
      const next = {friends, incoming};
      if (JSON.stringify(next) !== JSON.stringify(snapshot)) {
        snapshot = next;
        display();
      }
      error.hidden = true;
    } finally { if (checking === gen) checking = null; }
  }
  $("#friend-find").onsubmit = event => {
    event.preventDefault();
    run($("#friend-find button"), async () => {
      const gen = epoch, result = $("#friend-result");
      const name = $("#friend-name").value.trim();
      result.replaceChildren();
      error.hidden = true;
      if (!name) throw Error("请填写对方的完整用户名。");
      try {
        const {user} = await read("people?name="+encodeURIComponent(name));
        if (!current(gen)) return;
        result.append(requestRow(user, user.relationship));
      } catch (e) {
        if (current(gen)) result.append(node("p",e.status === 404 ? "未找到用户，请核对用户名。" : e.message,"im-empty"));
      }
    });
  };
  function emoji(show) {
    $("#emoji-panel").hidden = !show;
    $("#emoji-toggle").setAttribute("aria-expanded",String(show));
  }
  function clear() {
    if (peer) drafts.set(peer.id,input.value);
    ++epoch;
    peer = view = first = last = previousTime = null;
    input.value = filter.value = $("#friend-name").value = "";
    error.hidden = $("#earlier").hidden = true;
    for (const area of [rows,requests,log,$("#friend-result")]) area.replaceChildren();
    emoji(false);
  }
  function show(next, contact) {
    clear();
    peer = contact;
    view = next;
    $("#chat-title").textContent = peer ? title(peer) : next === "new" ? "添加好友" : "好友";
    $("#friend-back").hidden = next === "list";
    $("#friend-add").hidden = next !== "list";
    for(const id of ["#friend-square","#friend-circle"])if($(id))$(id).hidden=next!=="list";
    for (const id of ["list","new","thread"]) $("#friend-"+id).hidden = next !== id;
    if (!modal.open) {
      pause();
      modal.showModal();
    }
    if (peer) input.value = drafts.get(peer.id) || "";
    else if (snapshot) display();
    else rows.append(node("p","正在获取好友…","im-empty"));
  }
  function list() { show("list"); return refresh(); }
  function add() { show("new"); $("#friend-name").focus(); return refresh(); }
  function thread(person) { show("thread",person); return messages(); }
  function renderMessages(messages, earlier) {
    const fragment = document.createDocumentFragment();
    let time = earlier ? 0 : previousTime;
    for (const m of messages) {
      if (!time || m.created_at - time > 300) fragment.append(node("time", stamp(m.created_at,true)));
      time = m.created_at;
      const line = node("div",undefined,"im-line"+(m.mine?" mine":""));
      const bubble = node("div", m.text || (m.photo ? "" : "[消息]"),"im-bubble");
      if (m.photo) bubble.append(image(m.photo,"聊天图片"));
      line.append(avatar(m.mine ? me() : peer),bubble);
      fragment.append(line);
    }
    if (messages.length) {
      log.querySelector(".im-empty")?.remove();
      if (earlier) log.prepend(fragment);
      else { log.append(fragment); previousTime = time; }
      if (earlier || !first) first = messages[0].id;
      if (!earlier) last = messages[messages.length-1].id;
    } else if (!last && !log.childElementCount) log.append(node("p","你们已成为好友，打个招呼吧","im-empty"));
  }
  async function messages(earlier = false, forceBottom = false) {
    const gen = epoch;
    if (!peer || !current(gen)) return;
    if (loading?.gen === gen) {
      if (!earlier && !forceBottom) return;
      await loading.task.catch(()=>{});
      if (current(gen)) return messages(earlier,forceBottom);
      return;
    }
    const task = (async () => {
      const cursor = earlier ? first : last;
      const suffix = cursor ? (earlier ? "?before=" : "?after=") + cursor : "";
      const data = await read("messages/"+peer.id+suffix);
      if (!current(gen)) return;
      const offset = scroll.scrollHeight - scroll.scrollTop;
      if (earlier || !cursor) $("#earlier").hidden = !data.more;
      renderMessages(data.messages,earlier);
      if (earlier) scroll.scrollTop = scroll.scrollHeight - offset;
      else if (forceBottom || !cursor || offset < scroll.clientHeight + 75) scroll.scrollTop = scroll.scrollHeight;
      if (!earlier && last && data.messages.length) {
        await write("read",{peer_id:peer.id,message_id:last});
        if (current(gen)) lastCheck = 0;
      }
    })();
    loading = {gen,task};
    try { await task; } finally { if (loading?.task === task) loading = null; }
  }
  $("#chat-form").onsubmit = e => {
    e.preventDefault();
    run($("#chat-send"),async () => {
      const gen = epoch, text = input.value.trim(), id = peer?.id;
      if (!text || !id) return;
      error.hidden = true;
      if (attempts.get(id)?.text !== text) attempts.set(id,{text,key:key()});
      await write("send",{peer_id:id,text},attempts.get(id).key);
      attempts.delete(id);
      if (drafts.get(id)?.trim() === text) drafts.delete(id);
      if (!current(gen)) return;
      if (input.value.trim() === text) input.value = "";
      await messages(false,true);
    });
  };
  for (const symbol of ["😀","😄","😁","😂","🥰","😍","😘","🥳","😌","😋","😎","🥺","😳","😭","😴","🤔","🙈","🐱","🐰","🧸","🌷","🌸","🍰","🎀","❤️","✨","👍","👏","🙏","🤝","🫶","👋"]) {
    const b = node("button",symbol);
    b.type = "button";
    b.onclick = () => {
      if (input.value.length - (input.selectionEnd-input.selectionStart) + symbol.length <= input.maxLength)
        input.setRangeText(symbol,input.selectionStart,input.selectionEnd,"end");
    };
    $("#emoji-panel").append(b);
  }
  $("#emoji-toggle").onclick = () => {
    const bottom = scroll.scrollHeight - scroll.scrollTop < scroll.clientHeight + 75;
    emoji($("#emoji-panel").hidden);
    if (bottom) scroll.scrollTop = scroll.scrollHeight;
  };
  filter.oninput = renderList;
  $("#friend-add").onclick = () => run(null,add);
  $("#friend-back").onclick = () => run(null,list);
  $("#earlier").onclick = () => run($("#earlier"),()=>messages(true));
  modal.addEventListener("close",()=>{ if (!modal.open) { clear(); lastCheck = 0; } });
  setInterval(() => {
    if (document.hidden || !modal.open) return;
    run(null,()=>peer ? messages() : refresh());
  },2400);
  return {
    open(person) { return person ? thread(person) : list(); },
    poll() {
      if (!modal.open && Date.now()-lastCheck > 12000) refresh().catch(()=>{});
    },
    reset() {
      clear();
      drafts.clear();
      attempts.clear();
      snapshot = null;
      lastCheck = 0;
      $("#friend-count").textContent = "";
    }
  };
};
