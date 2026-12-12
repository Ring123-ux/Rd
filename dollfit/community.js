'use strict';
const $ = selector => document.querySelector(selector);
let state, tab = 'feed', feedCursor, thread = null, groupId = '', history = [], moreHistory = false;
let polling = false, publishAttempt, sendAttempt, groupAttempt;
let contactRows = [], conversationRows = [], library = '', libraryKind = 'product', libraryOffset = null, libraryRevision = 0;
let friendTarget;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function notice(message, error = false) {
  const output = [...document.querySelectorAll('dialog[open] [data-notice]')].at(-1) || $('#notice');
  output.hidden = false;
  output.textContent = message;
  output.dataset.error = error;
}

function key() { return crypto.randomUUID().replaceAll('-', ''); }

async function request(path, body, requestId) {
  const headers = body === undefined ? {} : { 'Content-Type': 'application/json', 'X-DollFit-Token': state.token };
  if (requestId) headers['Idempotency-Key'] = requestId;
  const response = await fetch('/api/' + path, { method: body === undefined ? 'GET' : 'POST', headers,
    body: body === undefined ? undefined : JSON.stringify(body) });
  const result = await response.json();
  if (!response.ok) {
    if (response.status === 401) { thread = null; $('#chat-dialog').close(); await bootstrap(); }
    throw Error(result.error || '连接中断，请稍后重试。');
  }
  return result;
}

const read = path => request('social/' + path);
const write = (path, body, id) => request('social/' + path, body, id);

async function act(button, work) {
  if (button?.disabled) return;
  if (button) button.disabled = true;
  try { await work(); }
  catch (error) { notice(error.message, true); }
  finally { if (button) button.disabled = false; }
}

function button(text, action) {
  const node = element('button', text);
  node.type = 'button';
  node.onclick = () => act(node, action);
  return node;
}

function image(src, alt, className) {
  const node = element('img', undefined, className);
  node.src = src;
  node.alt = alt;
  return node;
}

function requestFriend(person, postId) {
  friendTarget = { person, postId };
  $('#friend-form').reset();
  $('#friend-attach').hidden = !postId;
  $('#friend-dialog [data-notice]').hidden = true;
  $('#friend-dialog').showModal();
}

async function showPost(id) {
  const { post } = await read('post/' + id);
  if (state.features?.personal_library) await write('library/visit', { kind: 'post', id });
  renderPosts($('#post-detail-body'), [post]);
  if (!$('#post-detail').open) $('#post-detail').showModal();
}

function appendPostCard(box, card) {
  if (card?.type !== 'post') return;
  box.append(card.unavailable
    ? element('p', '内容已不可用', 'muted')
    : button(card.label, () => showPost(card.id)));
}

async function showMember(person, source) {
  const { user, relationship, posts, next } = await read('member/' + person.id);
  if (relationship === 'self') return loadTab('profile');
  $('#member-title').textContent = user.display_name;
  const box = $('#member-public');
  box.replaceChildren();
  if (user.cover) box.append(image(user.cover, '', 'member-dialog-cover'));
  if (user.avatar) box.append(image(user.avatar, '头像', 'avatar large'));
  if (user.signature) box.append(element('p', user.signature));
  if (relationship !== 'blocked') {
    const dolls = element('a', '公开娃娃名片与穿搭');
    dolls.href = 'atelier.html?section=dolls&owner=' + person.id;
    box.append(dolls);
  }
  if (relationship === 'none') box.append(button('申请好友', () => requestFriend(user, source)));
  if (relationship === 'outgoing') box.append(element('p', '好友申请已发送', 'muted'));
  if (relationship === 'incoming') box.append(button('同意并聊天', async () => {
    await write('friend', { peer_id: user.id, action: 'accept' });
    await openChat({ id: user.id, title: user.display_name });
  }));
  if (relationship === 'friend') box.append(button('发消息', () => openChat({ id: user.id, title: user.display_name })));
  if (relationship === 'friend') box.append(button('拜访小家', () => visitMember(user.id)));
  const list = $('#member-posts');
  renderPosts(list, posts);
  let cursor = next;
  const more = button('更多动态', async () => {
    const result = await read('member/' + person.id + '?before=' + cursor);
    renderPosts(list, result.posts, true);
    cursor = result.next;
    more.hidden = !cursor;
  });
  more.hidden = !cursor;
  box.append(more);
  if (!$('#member-dialog').open) $('#member-dialog').showModal();
}

async function visitMember(id) {
  await read('world/visit/' + id);
  if (window.parent !== window) {
    window.parent.postMessage({type:'dollfit:visit', owner:id}, location.origin);
    return;
  }
  location.href = 'world.html?home=' + encodeURIComponent(id);
}

let bodyQuery, bodyMore;
function openBodyMatches() {
  const profiles = state.profiles || [];
  const select = $('#body-profile');
  select.replaceChildren(new Option('手动选择娃体', ''));
  for (const profile of profiles) select.add(new Option(profile.name, profile.id));
  const preferred = localStorage.getItem('dollfit-active-profile');
  select.value = profiles.find(row => row.id === preferred)?.id || profiles[0]?.id || '';
  $('#body-manual').hidden = Boolean(select.value);
  $('#body-matches').showModal();
  if (select.value) return findBodyPeers();
}

async function findBodyPeers(append = false) {
  if (!append) {
    const form = new FormData($('#body-match-form'));
    bodyQuery = new URLSearchParams();
    for (const name of (form.get('profile') ? ['profile'] : ['brand','model','body_version'])) {
      if (form.get(name)) bodyQuery.set(name,form.get(name));
    }
  }
  const query = new URLSearchParams(bodyQuery);
  if (append && bodyMore) query.set('before',bodyMore);
  const data = await read('studio/body-matches?' + query);
  const basis = [data.basis.brand,data.basis.model,data.basis.body_version].filter(Boolean).join(' · ');
  $('#body-match-basis').textContent = data.mode === 'incomplete' ? '娃体资料不足，请切换到手动选择并填写型号。' :
    (basis + (data.basis.body_version ? '' : ' · 未指定体型版本，详情请核对') + (data.dolls.length ? '' : ' · 暂无公开匹配'));
  if (!append) {
    const list = $('#body-matches-list');
    list.replaceChildren();
    for (const card of data.dolls) {
      const row = element('article',undefined,'card');
      if (card.cover) row.append(image(card.cover,'已公开的娃娃照片','avatar large'));
      row.append(element('strong',card.name),element('p',[card.brand,card.model,card.body_version].filter(Boolean).join(' · ')),
        button(card.owner.display_name + ' 的主页',()=>showMember(card.owner)));
      list.append(row);
    }
  }
  renderPosts($('#body-match-posts'),data.posts,append);
  bodyMore = data.next;
  $('#body-match-more').hidden = !bodyMore;
}

async function showNotices(kind, before) {
  const visits = kind === 'visits', path = visits ? 'world/guestbook' : 'activity';
  const data = await read(path + (before ? '?before=' + before : ''));
  const box = $('#social-notice-list'), rows = visits ? data.notes : data.items;
  $('#social-notice-title').textContent = visits ? '拜访留言' : '互动通知';
  box.replaceChildren();
  for (const item of rows) {
    const row = element('article',undefined,'card');
    row.append(element('strong',item.visitor || item.author),element('p',item.text));
    if (visits) row.append(button('娃友主页',()=>showMember({id:item.visitor_id})));
    else row.append(button('打开被评论的动态',()=>showPost(item.post_id)));
    box.append(row);
  }
  if (!rows.length) box.append(element('p','暂时没有新内容。','muted'));
  if (data.next) box.append(button('更早记录',()=>showNotices(kind,data.next)));
  if (!$('#social-notices').open) $('#social-notices').showModal();
  if (!before && rows.length && data.unread) await write(visits ? 'world/guestbook-read' : 'activity-read',{id:rows[0].id});
}

async function fileData(file) {
  if (!file || file.size > 4 * 1024 * 1024 || !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
    throw Error('请选择 4 MB 以内的 JPG、PNG 或 WebP。');
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(Error('照片无法读取。'));
    reader.readAsDataURL(file);
  });
}

async function bootstrap() {
  state = await request('bootstrap');
  $('#login-form').hidden = Boolean(state.user);
  $('#signed-in').hidden = !state.user;
  $('#logout').hidden = !state.user;
  $('#identity').textContent = state.user?.display_name || state.user?.name || '';
  $('#test-login').hidden = !!state.user || !state.test_entry;
  if (state.test_entry && !state.user && !$('#login-form').dataset.advanced) $('#login-form').hidden = true;
}

async function loadTab(next = tab) {
  if (!['feed', 'messages', 'friends', 'profile'].includes(next)) next = 'feed';
  tab = next;
  $('.intro').hidden = tab === 'profile';
  if (location.hash !== '#' + tab) historyReplace(tab);
  for (const panel of document.querySelectorAll('.panel')) panel.hidden = panel.id !== tab;
  for (const control of document.querySelectorAll('[data-tab]')) control.setAttribute('aria-pressed', String(control.dataset.tab === tab));
  if (tab === 'feed') await loadFeed();
  if (tab === 'messages') await conversations();
  if (tab === 'groups') await groups();
  if (tab === 'friends') {
    if (new URLSearchParams(location.search).get('contacts') === 'new') $('#new-friends').open = true;
    await Promise.all([contacts(), groups()]);
  }
  if (tab === 'profile') {
    const result = await read('member/' + state.user.id);
    $('#nickname').value = result.user.nickname || '';
    $('#signature').value = result.user.signature;
    $('#region').value = result.user.region;
    $('#my-avatar').src = result.user.avatar || 'assets/companion.svg';
    $('#profile-name').textContent = result.user.display_name;
    $('#profile-signature').textContent = result.user.signature || '';
    $('#my-cover').hidden = !result.user.cover;
    if (result.user.cover) $('#my-cover').src = result.user.cover;
    const permissions = await request('catalog/access').catch(() => null);
    $('#web-seller').hidden = !(permissions?.seller || permissions?.admin);
    renderPosts($('#my-posts'), result.posts);
    if (!result.posts.length) $('#my-posts').append(element('p', '发一条动态，记录你的娃娃。', 'card'));
    await showLibrary(library);
  }
}

function historyReplace(tab) {
  window.history.replaceState(null, '', location.pathname + location.search + '#' + tab);
}

async function showLibrary(collection, append = false) {
  library = collection;
  const revision = ++libraryRevision;
  $('#my-posts').hidden = Boolean(library);
  $('#web-library').hidden = !library;
  $('#clear-web-history').hidden = library !== 'history';
  document.querySelectorAll('[data-library]').forEach(control => control.setAttribute('aria-pressed', String(control.dataset.library === library)));
  if (!library) return;
  if (!append) libraryOffset = null;
  const params = new URLSearchParams({ collection, kind: libraryKind });
  if (libraryOffset) params.set('offset', libraryOffset);
  const result = await read('library?' + params);
  if (revision !== libraryRevision) return;
  const box = $('#library-list');
  if (!append) box.replaceChildren();
  for (const row of result.rows) {
    const line = element('div', undefined, 'card profile-library-row');
    if (row.cover) line.append(image(row.cover, ''));
    if (row.unavailable) line.append(element('span', row.title));
    else {
      const visit = element('a', row.title);
      visit.href = libraryKind === 'post' ? 'community.html?post=' + row.id + '#feed' : 'shop.html?product=' + row.id;
      line.append(visit);
    }
    if (collection === 'saved') line.append(button('取消收藏', async () => {
      await write('library/save', { kind: libraryKind, id: row.id, saved: false });
      await showLibrary(collection);
    }));
    box.append(line);
  }
  if (!box.children.length) box.append(element('p', collection === 'saved' ? '本类还没有收藏。' : '本类暂无浏览记录。', 'card'));
  libraryOffset = result.next;
  $('#more-library').hidden = !libraryOffset;
}

function renderPosts(container, posts, append = false) {
  if (!append) container.replaceChildren();
  for (const post of posts) {
    const card = element('article', undefined, 'card');
    const author = element('div', undefined, 'author');
    const identity = button(post.author.display_name, () => showMember(post.author, post.id));
    if (post.author.avatar) identity.prepend(image(post.author.avatar, '头像', 'avatar'));
    author.append(identity, element('span', new Date(post.created_at * 1000).toLocaleString(), 'muted'));
    card.append(author, element('div', post.text, 'post-text'));
    const photos = element('div', undefined, 'photos');
    for (const src of post.photos) photos.append(image(src, '娃友分享的照片'));
    card.append(photos);
    const actions = element('div', undefined, 'post-actions');
    actions.append(button((post.liked ? '♥ ' : '♡ ') + post.likes, async () => {
      await write('like', { post_id: post.id, liked: !post.liked }); await loadTab();
    }));
    if (!post.mine) actions.append(button('私聊', () => openChat({ id: post.author.id, title: post.author.display_name })));
    if (!post.mine) actions.append(button('加好友', () => requestFriend(post.author, post.id)));
    if (container.id !== 'post-detail-body') actions.append(button('查看动态', () => showPost(post.id)));
    if (state.features?.personal_library) {
      const save = button('收藏动态', async () => {
        const current = await read('library?' + new URLSearchParams({ kind: 'post', id: post.id }));
        const result = await write('library/save', { kind: 'post', id: post.id, saved: !current.saved });
        save.textContent = result.saved ? '已收藏' : '收藏动态';
      });
      read('library?' + new URLSearchParams({ kind: 'post', id: post.id })).then(result => {
        if (result.saved) save.textContent = '已收藏';
      }).catch(() => {});
      actions.append(save);
    }
    if (post.can_delete) actions.append(button('删除', async () => {
      if (confirm('删除这条动态及其评论和图片？')) { await write('delete', { post_id: post.id }); await loadTab(); }
    }));
    const lookLink=element('a','穿搭详情与收藏');lookLink.href='atelier.html?section=looks&id='+post.id;actions.append(lookLink);
    if(post.look)card.append(element('p',(post.look.source==='ai'?'AI 设计稿':'实物穿搭')+' · '+[post.look.model,post.look.style,post.look.clothing_author].filter(Boolean).join(' · '),'muted'));
    card.append(actions);
    const comments = element('div');
    function showComments(items, before = false) {
      const fragment = document.createDocumentFragment();
      for (const comment of items) {
        const line = element('div', comment.author + '  ' + comment.text, 'comment');
        if (comment.can_delete) line.append(button('删除评论', async () => {
          await write('delete-comment', { post_id: post.id, comment_id: comment.id }); line.remove();
        }));
        fragment.append(line);
      }
      if (before) comments.prepend(fragment); else comments.append(fragment);
    }
    showComments(post.comments);
    let cursor = post.comments_next;
    if (cursor) card.append(button('更早的评论', async () => {
      if (!cursor) return;
      const result = await read('comments/' + post.id + '?before=' + cursor);
      showComments(result.comments, true); cursor = result.comments_next;
    }));
    const form = element('form', undefined, 'comment-form'), input = element('input');
    input.placeholder = '写评论'; input.maxLength = 300; input.required = true; input.setAttribute('aria-label', '写评论');
    const submit = element('button', '发送'); let attempt;
    form.append(input, submit);
    form.onsubmit = event => {
      event.preventDefault();
      act(submit, async () => {
        if (!attempt || attempt.text !== input.value) attempt = { text: input.value, key: key() };
        await write('comment', { post_id: post.id, text: attempt.text }, attempt.key);
        await loadTab();
      });
    };
    card.append(comments, form); container.append(card);
  }
}

async function loadFeed(append = false) {
  const result = await read('feed' + (append && feedCursor ? '?before=' + feedCursor : ''));
  const feed=$('#posts');
  renderPosts(feed, result.posts, append);
  if(!feed.children.length) {
    const empty=element('div',undefined,'card empty-town-feed');
    empty.append(element('h2','这里还没有动态'),element('p','晒一张娃娃的日常，和街坊打个招呼。'),
      button('发布第一条动态',()=>$('#publisher').showModal()));
    feed.append(empty);
  }
  feedCursor = result.next; $('#more-posts').hidden = !feedCursor;
}

async function conversations() {
  const [direct, groups, shopping, activity, visits] = await Promise.all([
    read('conversations'), read('groups').catch(() => ({ groups: [] })), request('catalog/shopping-inbox').catch(() => null),
    read('activity').catch(()=>null),read('world/guestbook-unread').catch(()=>null),
  ]);
  conversationRows = direct.conversations.map(row => ({
    ...row, name: row.display_name, id: row.peer_id, snippet: row.text, created: row.created_at,
  })).concat(groups.groups.map(row => ({ ...row, name: row.title, group: true, snippet: '群聊', created: row.created_at })))
    .sort((a, b) => b.created - a.created);
  $('#web-shopping-link').textContent = '购物消息' + (shopping?.unread ? ' · ' + shopping.unread + ' 条未读' : '');
  $('#open-activity').textContent = '互动通知' + (activity?.unread ? ' · ' + activity.unread : '');
  $('#open-visits').textContent = '拜访留言' + (visits?.unread ? ' · ' + visits.unread : '');
  const unread = conversationRows.reduce((total, row) => total + (row.unread || 0), (shopping?.unread || 0)+(activity?.unread || 0)+(visits?.unread || 0));
  $('#community-unread').hidden = !unread;
  $('#community-unread').textContent = unread > 99 ? '99+' : unread;
  drawConversations();
}

function drawConversations() {
  const box = $('#conversations'); box.replaceChildren();
  const query = $('#conversation-search').value.trim().toLowerCase();
  const rows = conversationRows.filter(row => (row.name + ' ' + row.snippet).toLowerCase().includes(query));
  if (!rows.length) box.append(element('p', query ? '没有匹配的会话。' : '还没有会话，可从动态或娃友通讯录发起。', 'muted'));
  for (const row of rows) {
    const node = button(row.name + (row.unread ? ' · ' + row.unread + ' 条未读' : '') + '　' + row.snippet,
      () => openChat({ id: row.id, title: row.name, group: row.group }));
    if (row.avatar) node.prepend(image(row.avatar, '头像', 'avatar'));
    box.append(node);
  }
}

async function contacts() {
  const result = await read('contacts');
  contactRows = result.friends;
  $('#friend-count').textContent = result.requests.length ? ' · ' + result.requests.length : '';
  const requests = $('#friend-requests'), blocked = $('#blocked-list');
  requests.replaceChildren(); blocked.replaceChildren();
  for (const [people, box, action, label] of [
    [result.requests, requests, 'accept', '同意'], [result.blocked, blocked, 'unblock', '解除拉黑'],
  ]) {
    for (const person of people) {
      const row = element('div', person.display_name, 'row');
      row.append(button(label, async () => {
        if (action === 'accept') {
          await write('friend', { peer_id: person.id, action });
          await openChat({ id: person.id, title: person.display_name });
        }
        else await write('block', { peer_id: person.id, blocked: false });
        await contacts();
      }));
      if (person.greeting) row.append(element('p', person.greeting));
      appendPostCard(row, person.card);
      box.append(row);
    }
  }
  drawFriends();
}

function drawFriends() {
  const box = $('#contact-list');
  box.replaceChildren();
  for (const group of sortDollContacts(contactRows, $('#friend-filter').value)) {
    const block = element('section', undefined, 'card');
    block.append(element('h2', group.title));
    for (const person of group.people) {
      const row = element('div', person.label, 'row');
      row.append(button('发消息', () => openChat({ id: person.id, title: person.label })));
      row.append(button('拜访小家', () => visitMember(person.id)));
      row.append(button('拉黑', async () => { await write('block', { peer_id: person.id, blocked: true }); await contacts(); }));
      block.append(row);
    }
    box.append(block);
  }
  if (!box.children.length) box.append(element('p', '暂无符合条件的娃友。', 'card'));
}

async function groups() {
  const result = await read('groups'), box = $('#group-list'); box.replaceChildren();
  for (const group of result.groups) box.append(button(group.title + ' · ' + group.member_count + '人' + (group.unread ? ' · ' + group.unread + ' 条未读' : ''),
    () => openChat({ id: group.id, title: group.title, group: true })));
  if (!result.groups.length) box.append(element('p', '还没有小群，可以邀请好友一起聊。', 'muted'));
}

async function openChat(value) {
  thread = value; history = []; sendAttempt = null;
  $('#chat-title').textContent = value.title; $('#chat-history').replaceChildren();
  $('#chat-group-info').hidden = !value.group;
  $('#chat-dialog').showModal(); await pollChat();
}

function renderMessages() {
  const box = $('#chat-history'); box.replaceChildren();
  for (const message of history) {
    const line = element('div', undefined, 'chat-line' + (message.mine ? ' mine' : ''));
    line.append(element('span', message.sender?.display_name || (message.mine ? '我' : thread.title), 'muted'));
    if (message.text) line.append(element('div', message.text, 'bubble'));
    if(message.card?.type==='tailoring'){const link=element('a','打开定制需求与进度','bubble');link.href='atelier.html?section=requests&id='+message.card.id;line.append(link);}
    appendPostCard(line, message.card);
    if (message.photo) line.append(image(message.photo, '聊天图片', 'chat-image'));
    box.append(line);
  }
  $('#earlier').hidden = !moreHistory;
}

async function pollChat(earlier = false) {
  if (polling || !thread) return;
  polling = true;
  const selected = thread;
  try {
    const cursor = earlier ? history[0]?.id : history.at(-1)?.id;
    const query = new URLSearchParams();
    if (cursor) query.set(earlier ? 'before' : 'after', cursor);
    const ids = selected.group ? [] : history.filter(message => message.card?.type === 'post' && !message.card.unavailable).slice(-100).map(message => message.id);
    if (ids.length) query.set('cards', ids.join(','));
    const path = (selected.group ? 'group-messages/' : 'messages/') + selected.id + '?' + query;
    const result = await read(path);
    if (thread !== selected) return;
    if (earlier || !cursor) moreHistory = result.more;
    let cardsChanged = false;
    for (const message of history) {
      const fresh = result.cards?.[message.id];
      if (fresh?.unavailable && !message.card.unavailable) {
        message.card = fresh;
        cardsChanged = true;
      }
    }
    if (result.messages.length || cardsChanged) {
      history = earlier ? result.messages.concat(history) : history.concat(result.messages);
      renderMessages();
      if (!earlier) $('#chat-history').scrollTop = $('#chat-history').scrollHeight;
    }
    const latest = history.at(-1)?.id;
    if (!earlier && latest) await write(selected.group ? 'group-read' : 'read', selected.group ? { group_id: selected.id, message_id: latest } : { peer_id: selected.id, message_id: latest });
  } finally { polling = false; }
}

async function openGroup(id = '') {
  const [friends, group] = await Promise.all([read('contacts'), id ? read('group/' + id) : Promise.resolve(null)]);
  groupId = id; groupAttempt = null;
  $('#group-name').value = group?.title || '';
  $('#group-name').disabled = Boolean(group && group.owner_id !== state.user.id);
  $('#rename-group').hidden = !group || group.owner_id !== state.user.id;
  $('#leave-group').hidden = !group; $('#save-group').textContent = group ? '邀请选中好友' : '创建小群';
  $('#group-activities').hidden=!group;if(group)$('#group-activities').href='atelier.html?section=events&group_id='+group.id;
  $('#group-members').textContent = group ? '群成员　' + group.members.map(member => member.display_name).join('、') : '';
  const existing = new Set(group?.members.map(member => member.id) || []);
  $('#invite-friends').replaceChildren();
  for (const person of friends.friends.filter(person => !existing.has(person.id))) {
    const option = element('option', person.display_name); option.value = person.id; $('#invite-friends').append(option);
  }
  $('#group-dialog').showModal();
}

for (const control of document.querySelectorAll('[data-tab]')) control.onclick = () => act(control, () => loadTab(control.dataset.tab));
for (const control of document.querySelectorAll('[data-close]')) control.onclick = () => $('#' + control.dataset.close).close();
$('#chat-dialog').addEventListener('close', () => { thread = null; });
$('#more-posts').onclick = () => act($('#more-posts'), () => loadFeed(true));
$('#create-group').onclick = () => act($('#create-group'), () => openGroup());
$('#chat-group-info').onclick = () => act($('#chat-group-info'), () => openGroup(thread.id));
$('#earlier').onclick = () => act($('#earlier'), () => pollChat(true));
$('#emoji').onclick = () => { $('#chat-text').value += '😊'; $('#chat-text').focus(); };
$('#logout').onclick = () => act($('#logout'), async () => { await request('auth/logout', {}); await bootstrap(); });
$('#login-form').onsubmit = event => {
  event.preventDefault(); act($('#login-form button'), async () => {
    await request('auth/login', { username: $('#username').value, password: $('#password').value });
    $('#password').value = ''; await bootstrap(); await loadTab();
  });
};
$('#test-login').onsubmit = event => {
  event.preventDefault(); act($('#test-login button'), async () => {
    await request('auth/play', { nickname: $('#test-nickname').value.trim() });
    await bootstrap(); await loadTab();
  });
};
$('#existing-account').onclick = () => {
  $('#login-form').dataset.advanced = 'true'; $('#login-form').hidden = false; $('#username').focus();
};
$('#publish-form').onsubmit = event => {
  event.preventDefault(); act($('#publish-form button'), async () => {
    const files = [...$('#post-photos').files];
    if (files.length > 3) throw Error('最多选择 3 张照片。');
    const text = $('#post-text').value, photos = await Promise.all(files.map(fileData));
    const signature = JSON.stringify([text, photos]);
    if (publishAttempt?.signature !== signature) publishAttempt = { signature, key: key() };
    await write('post', { text, photos }, publishAttempt.key);
    publishAttempt = null; $('#publish-form').reset(); $('#publisher').close(); await loadFeed();
  });
};
$('#member-form').onsubmit = event => {
  event.preventDefault(); act($('#member-form button'), async () => {
    const profile = { nickname: $('#nickname').value, signature: $('#signature').value, region: $('#region').value };
    if ($('#avatar-file').files[0]) profile.avatar = await fileData($('#avatar-file').files[0]);
    if ($('#cover-file').files[0]) profile.cover = await fileData($('#cover-file').files[0]);
    await write('member-settings', profile); $('#member-form').reset(); $('#profile-editor').close(); await loadTab(); notice('资料已保存。');
  });
};
$('#search-form').onsubmit = event => {
  event.preventDefault(); act($('#search-form button'), async () => {
    const result = await read('people?name=' + encodeURIComponent($('#search-name').value.trim()));
    const box = $('#search-result'); box.replaceChildren(element('p', result.user.display_name));
    box.append(button('申请好友', () => requestFriend(result.user)));
    box.append(button('私聊', () => openChat({ id: result.user.id, title: result.user.display_name })));
  });
};
$('#friend-form').onsubmit = event => {
  event.preventDefault();
  const target = friendTarget;
  if (!target) return;
  act(event.submitter, async () => {
    const details = { peer_id: target.person.id, action: 'request', greeting: $('#friend-greeting').value };
    if (target.postId && $('#friend-include').checked) details.post_id = target.postId;
    await write('friend', details);
    $('#friend-dialog').close();
    notice('好友申请已发送。');
  });
};
$('#chat-form').onsubmit = event => {
  event.preventDefault(); act($('#chat-form .primary'), async () => {
    if (!thread || !$('#chat-text').value.trim()) return;
    const selected = thread, text = $('#chat-text').value;
    if (sendAttempt?.text !== text || sendAttempt?.id !== selected.id) sendAttempt = { id: selected.id, text, key: key() };
    await write(selected.group ? 'group-send' : 'send', { [selected.group ? 'group_id' : 'peer_id']: selected.id, text }, sendAttempt.key);
    sendAttempt = null; if ($('#chat-text').value === text) $('#chat-text').value = ''; await pollChat();
  });
};
$('#chat-photo').onchange = () => act($('#chat-photo'), async () => {
  if (!thread || !$('#chat-photo').files[0]) return;
  const selected = thread, photo = await fileData($('#chat-photo').files[0]);
  const signature = JSON.stringify([selected.id, photo]);
  if (sendAttempt?.signature !== signature) sendAttempt = { signature, key: key() };
  await write(selected.group ? 'group-send' : 'send', { [selected.group ? 'group_id' : 'peer_id']: selected.id, photo }, sendAttempt.key);
  sendAttempt = null; $('#chat-photo').value = ''; await pollChat();
});
$('#group-form').onsubmit = event => {
  event.preventDefault(); act($('#save-group'), async () => {
    const members = [...$('#invite-friends').selectedOptions].map(option => option.value);
    const title = $('#group-name').value;
    const signature = JSON.stringify([title, members]);
    if (groupAttempt?.signature !== signature) groupAttempt = { signature, key: key() };
    const result = await write(groupId ? 'group-invite' : 'group-create', { group_id: groupId, title, member_ids: members }, groupAttempt.key);
  $('#group-dialog').close(); if (tab === 'friends') await groups(); notice('小群已更新。');
    if (!groupId) await openChat({ id: result.id, title: result.title, group: true });
  });
};
$('#rename-group').onclick = () => act($('#rename-group'), async () => {
  await write('group-settings', { group_id: groupId, title: $('#group-name').value });
  notice('群名称已更新。');
});
$('#leave-group').onclick = () => act($('#leave-group'), async () => {
  if (!confirm('退出这个小群？')) return;
  await write('group-leave', { group_id: groupId }); $('#group-dialog').close(); $('#chat-dialog').close(); await groups();
});
setInterval(() => {
  if (document.hidden || !state?.user) return;
  if (thread) pollChat().catch(error => notice(error.message, true));
}, 3000);
$('#open-publisher').onclick = () => $('#publisher').showModal();
$('#open-messages').onclick = () => act(null, () => loadTab('messages'));
$('#open-profile-menu').onclick = () => $('#profile-menu').showModal();
$('#edit-profile').onclick = () => {
  $('#cover-preview').hidden = !$('#my-cover').getAttribute('src');
  if (!$('#cover-preview').hidden) $('#cover-preview').src = $('#my-cover').src;
  $('#profile-editor').showModal();
};
$('#cover-file').onchange = () => act(null, async () => {
  if (!$('#cover-file').files[0]) return;
  $('#cover-preview').src = await fileData($('#cover-file').files[0]);
  $('#cover-preview').hidden = false;
});
$('#conversation-search').oninput = drawConversations;
$('#open-body-matches').onclick = () => act(null,openBodyMatches);
$('#body-profile').onchange = () => { $('#body-manual').hidden = Boolean($('#body-profile').value); };
$('#body-match-form').onsubmit = event => { event.preventDefault(); act(event.submitter,()=>findBodyPeers()); };
$('#body-match-more').onclick = () => act(null,()=>findBodyPeers(true));
$('#open-activity').onclick = () => act(null,()=>showNotices('activity'));
$('#open-visits').onclick = () => act(null,()=>showNotices('visits'));
$('#friend-filter').oninput = drawFriends;
document.querySelectorAll('[data-library]').forEach(button => button.onclick = () => act(button, () => showLibrary(button.dataset.library)));
document.querySelectorAll('[data-library-kind]').forEach(button => button.onclick = () => act(button, async () => {
  libraryKind = button.dataset.libraryKind;
  document.querySelectorAll('[data-library-kind]').forEach(control => control.setAttribute('aria-pressed', String(control === button)));
  await showLibrary(library);
}));
$('#more-library').onclick = () => act(null, () => showLibrary(library, true));
$('#clear-web-history').onclick = () => act(null, async () => {
  if (!confirm('清空当前类别的浏览记录？')) return;
  await write('library/clear', { kind: libraryKind });
  await showLibrary(library);
});
let scrollTimer;
window.addEventListener('scroll', () => {
  if (tab !== 'feed') return;
  $('.community-float').classList.add('is-scrolling');
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => $('.community-float').classList.remove('is-scrolling'), 250);
}, { passive: true });
window.addEventListener('hashchange', () => { if (state?.user) act(null, () => loadTab(location.hash.slice(1))); });
bootstrap().then(async () => {
  if (!state.user) return;
  const post = new URLSearchParams(location.search).get('post');
  await loadTab(location.hash.slice(1) || 'feed');
  if (tab === 'feed') conversations().catch(() => {});
  if (new URLSearchParams(location.search).get('notice') === 'visits') await showNotices('visits');
  if (post && /^\d+$/.test(post)) {
    await showPost(post);
  }
}).catch(error => notice(error.message, true));
