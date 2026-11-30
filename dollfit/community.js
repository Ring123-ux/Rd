'use strict';
const $ = selector => document.querySelector(selector);
let state, tab = 'feed', feedCursor, thread = null, groupId = '', history = [], moreHistory = false;
let polling = false, publishAttempt, sendAttempt, groupAttempt;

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
  tab = next;
  for (const panel of document.querySelectorAll('.panel')) panel.hidden = panel.id !== tab;
  for (const control of document.querySelectorAll('[data-tab]')) control.setAttribute('aria-pressed', String(control.dataset.tab === tab));
  if (tab === 'feed') await loadFeed();
  if (tab === 'messages') await conversations();
  if (tab === 'groups') await groups();
  if (tab === 'friends') await contacts();
  if (tab === 'profile') {
    const result = await read('member/' + state.user.id);
    $('#nickname').value = result.user.nickname || '';
    $('#signature').value = result.user.signature;
    $('#region').value = result.user.region;
    $('#my-avatar').hidden = !result.user.avatar;
    if (result.user.avatar) $('#my-avatar').src = result.user.avatar;
    renderPosts($('#my-posts'), result.posts);
  }
}

function renderPosts(container, posts, append = false) {
  if (!append) container.replaceChildren();
  for (const post of posts) {
    const card = element('article', undefined, 'card');
    const author = element('div', undefined, 'author');
    if (post.author.avatar) author.append(image(post.author.avatar, '头像', 'avatar'));
    author.append(element('strong', post.author.display_name), element('span', new Date(post.created_at * 1000).toLocaleString(), 'muted'));
    card.append(author, element('div', post.text, 'post-text'));
    const photos = element('div', undefined, 'photos');
    for (const src of post.photos) photos.append(image(src, '娃友分享的照片'));
    card.append(photos);
    const actions = element('div', undefined, 'post-actions');
    actions.append(button((post.liked ? '♥ ' : '♡ ') + post.likes, async () => {
      await write('like', { post_id: post.id, liked: !post.liked }); await loadTab();
    }));
    if (!post.mine) actions.append(button('私聊', () => openChat({ id: post.author.id, title: post.author.display_name })));
    if (!post.mine) actions.append(button('加好友', async () => {
      await write('friend', { peer_id: post.author.id, action: 'request' }); notice('好友申请已发送。');
    }));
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
  renderPosts($('#posts'), result.posts, append);
  feedCursor = result.next; $('#more-posts').hidden = !feedCursor;
}

async function conversations() {
  const result = await read('conversations');
  const box = $('#conversations'); box.replaceChildren();
  if (!result.conversations.length) box.append(element('p', '还没有私聊，可从动态或好友主页发起。', 'muted'));
  for (const row of result.conversations) {
    const node = button(row.display_name + (row.unread ? ' · ' + row.unread + ' 条未读' : '') + '　' + row.text,
      () => openChat({ id: row.peer_id, title: row.display_name }));
    if (row.avatar) node.prepend(image(row.avatar, '头像', 'avatar'));
    box.append(node);
  }
}

async function contacts() {
  const result = await read('contacts'), box = $('#contact-list'); box.replaceChildren();
  for (const [type, title] of [['requests', '好友申请'], ['friends', '我的好友'], ['blocked', '黑名单']]) {
    box.append(element('h2', title));
    for (const person of result[type]) {
      const row = element('div', person.display_name, 'card row');
      if (type === 'requests') row.append(button('同意', async () => { await write('friend', { peer_id: person.id, action: 'accept' }); await contacts(); }));
      if (type === 'friends') {
        row.append(button('私聊', () => openChat({ id: person.id, title: person.display_name })));
        row.append(button('拉黑', async () => { await write('block', { peer_id: person.id, blocked: true }); await contacts(); }));
      }
      if (type === 'blocked') row.append(button('解除拉黑', async () => { await write('block', { peer_id: person.id, blocked: false }); await contacts(); }));
      box.append(row);
    }
  }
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
    const path = (selected.group ? 'group-messages/' : 'messages/') + selected.id + (cursor ? (earlier ? '?before=' : '?after=') + cursor : '');
    const result = await read(path);
    if (thread !== selected) return;
    if (earlier || !cursor) moreHistory = result.more;
    if (result.messages.length) {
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
    publishAttempt = null; $('#publish-form').reset(); await loadFeed();
  });
};
$('#member-form').onsubmit = event => {
  event.preventDefault(); act($('#member-form button'), async () => {
    const profile = { nickname: $('#nickname').value, signature: $('#signature').value, region: $('#region').value };
    if ($('#avatar-file').files[0]) profile.avatar = await fileData($('#avatar-file').files[0]);
    await write('member-settings', profile); $('#avatar-file').value = ''; await loadTab(); notice('资料已保存。');
  });
};
$('#search-form').onsubmit = event => {
  event.preventDefault(); act($('#search-form button'), async () => {
    const result = await read('people?name=' + encodeURIComponent($('#search-name').value.trim()));
    const box = $('#search-result'); box.replaceChildren(element('p', result.user.display_name));
    box.append(button('申请好友', async () => { await write('friend', { peer_id: result.user.id, action: 'request' }); notice('好友申请已发送。'); }));
    box.append(button('私聊', () => openChat({ id: result.user.id, title: result.user.display_name })));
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
    $('#group-dialog').close(); if (tab === 'groups') await groups(); notice('小群已更新。');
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
bootstrap().then(() => { if (state.user) return loadTab(); }).catch(error => notice(error.message, true));
