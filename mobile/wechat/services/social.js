const { connection } = require('./dollfit');
const { createConnection } = require('./connection');
const preview = createConnection('http://127.0.0.1:8765/', 5000);

function isDevtools() {
  if (typeof wx.getDeviceInfo !== 'function' || wx.getDeviceInfo().platform !== 'devtools') return false;
  const account = typeof wx.getAccountInfoSync === 'function' ? wx.getAccountInfoSync() : null;
  const version = account && account.miniProgram && account.miniProgram.envVersion;
  return !version || version === 'develop';
}

function forMode(local) {
  if (local && !isDevtools()) throw new Error('本机联调仅在微信开发者工具中可用。');
  const client = local ? preview : connection;
  const read = (path) => client.read('social/' + path);
  const write = (path, body, requestId) => client.write('social/' + path, body, requestId);
  return {
    worldRead: (path) => read('world/' + path),
    worldWrite: (path, body, key) => write('world/' + path, body, key),
    bootstrap: client.bootstrap,
    enterTest: client.enterTest,
    artwork(path){if(!/^\/assets\/mosslight\/[A-Za-z0-9_-]+\.(webp|png)(\?v=[a-f0-9]{10})?$/.test(path))return Promise.reject(new Error('小屋素材地址无效。'));return client.download(path);},
    async previewLogin(username) {
      if (!local || !['tailor_alice', 'tailor_bob'].includes(username)) throw new Error('测试账号无效。');
      return client.authenticate(false, { username, local_preview: true });
    },
    studioRead: (path) => read('studio/' + path),
    studioWrite: (path, body, key) => write('studio/' + path, body, key),
    filteredFeed: (params) => read('feed?' + params),
    async post(id, author) {
      try {
        return (await read('post/' + encodeURIComponent(id))).post;
      } catch (error) {
        if (error.status !== 404 || !author) throw error;
        const previous = await read('member/' + encodeURIComponent(author) + '?before=' + (Number(id) + 1));
        const post = previous.posts.find(row => row.id === Number(id));
        if (!post) throw error;
        return post;
      }
    },
    library: (collection, kind, offset = 0) => read('library?collection=' + collection + '&kind=' + kind + '&offset=' + offset),
    saved: (kind, id) => read('library?kind=' + kind + '&id=' + encodeURIComponent(id)),
    saveItem: (kind, id, saved) => write('library/save', { kind, id, saved }),
    visitItem: (kind, id) => write('library/visit', { kind, id }),
    clearHistory: kind => write('library/clear', { kind }),
    publishLook: (body, key) => write('post', body, key),
    feed: (before) => read('feed' + (before ? '?before=' + before : '')),
    publish: (text, photos, key) => write('post', { text, photos }, key),
    deletePost: (id) => write('delete', { post_id: id }),
    like: (id, liked) => write('like', { post_id: id, liked }),
    comment: (id, text, key) => write('comment', { post_id: id, text }, key),
    comments: (post, before) => read('comments/' + post + '?before=' + before),
    deleteComment: (post, comment) => write('delete-comment', { post_id: post, comment_id: comment }),
    photo(path) {
      if (/^\/api\/social\/world\/avatar-media\/[a-f0-9]{32}\/[a-f0-9]{32}\/(front|left|back|right)$/.test(path)) return client.download(path);
      if (!/^\/api\/social\/(photo\/[1-9][0-9]*\/[0-2]|member-media\/[a-f0-9]{32}\/(avatar|cover)\/[1-9][0-9]*|message-photo\/[1-9][0-9]*|group-photo\/[a-f0-9]{32}\/[1-9][0-9]*|studio\/doll-photo\/[a-f0-9]{32}\/[1-9][0-9]*|studio\/event-photo\/[a-f0-9]{32}\/[1-9][0-9]*|studio\/request-photo\/[a-f0-9]{32}\/[0-6]|studio\/progress-photo\/[a-f0-9]{32}\/[1-9][0-9]*)$/.test(path)) {
        return Promise.reject(new Error('社区图片地址无效。'));
      }
      return client.download(path);
    },
    groups: () => read('groups'),
    group: (id) => read('group/' + encodeURIComponent(id)),
    createGroup: (title, members, key) => write('group-create', { title, member_ids: members }, key),
    inviteGroup: (id, members) => write('group-invite', { group_id: id, member_ids: members }),
    renameGroup: (id, title) => write('group-settings', { group_id: id, title }),
    leaveGroup: (id) => write('group-leave', { group_id: id }),
    groupMessages(id, after, before) {
      const range = after ? '?after=' + after : before ? '?before=' + before : '';
      return read('group-messages/' + encodeURIComponent(id) + range);
    },
    sendGroup: (id, text, key, photo) => write('group-send', { group_id: id, text, photo }, key),
    readGroup: (id, message) => write('group-read', { group_id: id, message_id: message }),
    conversations: () => read('conversations'),
    contacts: () => read('contacts'),
    activity: (before) => read('activity' + (before ? '?before=' + before : '')),
    readActivity: (id) => write('activity-read', { id }),
    findUser: (name) => read('people?name=' + encodeURIComponent(name)),
    member: (peer, before) => read('member/' + encodeURIComponent(peer) + (before ? '?before=' + before : '')),
    saveMember: (profile) => write('member-settings', profile),
    friend: (peer, action, context) => write('friend', { ...context, peer_id: peer, action }),
    block: (peer, blocked) => write('block', { peer_id: peer, blocked }),
    messages(peer, after, before, cards = []) {
      const query = [after ? 'after=' + after : before ? 'before=' + before : '',
        cards.length ? 'cards=' + cards.join(',') : ''].filter(Boolean).join('&');
      return read('messages/' + encodeURIComponent(peer) + (query ? '?' + query : ''));
    },
    send: (peer, text, key, photo) => write('send', { peer_id: peer, text, photo }, key),
    markRead: (peer, id) => write('read', { peer_id: peer, message_id: id }),
  };
}

function keyFor(scope) {
  return scope + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 13);
}

function formatTime(epoch) {
  const date = new Date(epoch * 1000);
  const pad = (value) => String(value).padStart(2, '0');
  return (date.getMonth() + 1) + '/' + date.getDate() + ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes());
}

function chatUrl(peer, local) {
  return '/pages/chat/index?peer=' + encodeURIComponent(peer) + '&local=' + Number(local);
}

function groupChatUrl(id, local) {
  return '/pages/chat/index?group=' + encodeURIComponent(id) + '&local=' + Number(local);
}

function memberUrl(peer, local, post, request = false) {
  return '/pages/member/index?peer=' + encodeURIComponent(peer) + '&local=' + Number(local) +
    (post ? '&post=' + encodeURIComponent(post) : '') + (request ? '&request=1' : '');
}

function postUrl(id, author, local = false) {
  return '/pages/post/index?id=' + encodeURIComponent(id) +
    '&author=' + encodeURIComponent(author || '') + '&local=' + Number(local);
}

function navigate(url) {
  wx.navigateTo({
    url,
    fail(error) {
      const detail = error.errMsg || '';
      const title = /not found|未配置|不存在/i.test(detail) ? '页面未加载，请重开项目'
        : /limit/i.test(detail) ? '请返回上一页后再试' : '页面打开失败，请重试';
      wx.showToast({ title, icon: 'none', duration: 2800 });
    },
  });
}

async function visitHome(api, peer) {
  const visit = await api.worldRead('visit/' + encodeURIComponent(peer));
  wx.setStorageSync('dollfit-town-open-home', { owner:visit.owner_id });
  wx.switchTab({ url:'/pages/world/index' });
}

function addEmoji(value, emoji, limit) {
  const next = value + emoji;
  return next.length <= limit ? next : value;
}

function displayUser(user) {
  const label = user.display_name || user.name;
  return { ...user, label, initial: Array.from(label)[0] || '?' };
}

function displayPosts(posts, cache) {
  return posts.map((post) => ({
    ...post,
    author: displayUser(post.author),
    time: formatTime(post.created_at),
    avatarSrc: cache.get(post.author.avatar) || '',
    photos: post.photos.map((path) => ({ path, src: cache.get(path) || '' })),
  }));
}

async function loadPostPhotos(page, api, posts, cache) {
  for (const post of posts) {
    const images = post.photos.filter((photo) => !photo.src);
    if (post.author.avatar && !post.avatarSrc) images.push({ path: post.author.avatar, avatar: true });
    await Promise.all(images.map(async (photo) => {
      try {
        const src = cache.get(photo.path) || await api.photo(photo.path);
        if (page.photoCache !== cache) return;
        cache.set(photo.path, src);
        const p = page.data.posts.findIndex((item) => item.id === post.id);
        if (p === -1) return;
        if (photo.avatar && page.data.posts[p].author.avatar === photo.path) {
          page.setData({ ['posts[' + p + '].avatarSrc']: src });
          return;
        }
        const i = page.data.posts[p].photos.findIndex((item) => item.path === photo.path);
        if (i !== -1) page.setData({ ['posts[' + p + '].photos[' + i + '].src']: src });
      } catch (error) {
        if (page.photoCache === cache && error.status === 401) page.showError(error);
      }
    }));
  }
}

function previewImage(posts, { post, src }) {
  const current = posts.find((item) => item.id === post);
  if (src && current) wx.previewImage({ current: src, urls: current.photos.map((photo) => photo.src).filter(Boolean) });
}

async function loadEarlierComments(page, api, id) {
  const post = page.data.posts.find((item) => item.id === id);
  if (!post || !post.comments_next) return;
  const earlier = await api.comments(id, post.comments_next);
  const i = page.data.posts.findIndex((item) => item.id === id);
  if (i < 0) return;
  const path = 'posts[' + i + ']';
  page.setData({ [path + '.comments']: earlier.comments.concat(page.data.posts[i].comments),
    [path + '.comments_next']: earlier.comments_next });
}

function confirmCommentDelete() {
  return new Promise((resolve) => wx.showModal({
    title: '删除这条评论？', confirmText: '删除', confirmColor: '#a52d57',
    success: ({ confirm }) => resolve(confirm), fail: () => resolve(false),
  }));
}

async function removeComment(page, api, post, comment) {
  const result = await api.deleteComment(post, comment);
  const i = page.data.posts.findIndex((item) => item.id === post);
  if (i < 0) return;
  const path = 'posts[' + i + ']';
  page.setData({ [path + '.comments']: page.data.posts[i].comments.filter((item) => item.id !== comment),
    [path + '.comment_count']: result.comment_count });
}

module.exports = { groupChatUrl, forMode, isDevtools, keyFor, formatTime, chatUrl, memberUrl, postUrl, navigate, visitHome, addEmoji,
  displayUser, displayPosts, loadPostPhotos, previewImage, loadEarlierComments, confirmCommentDelete, removeComment };
