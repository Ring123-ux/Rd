const social = require('../../services/social');
const catalog = require('../../services/catalog');

Page({
  openBodyPeers() { social.navigate('/pages/doll-peers/index?local='+Number(this.data.local)); },
  data: {
    local: false,
    devtools: false,
    available: false,
    contactsAvailable: false,
    groupsAvailable: false,
    account: null,
    posts: [],
    next: null,
    busy: false,
    error: '',
    commentId: null,
    commentText: '',
    commentEmojiOpen: false,
    heartId: null,
    mutating: false,
    scrolling: false,
    unread: 0,
  },

  onLoad() {
    this.photoCache = new Map();
    const devtools = social.isDevtools();
    this.setData({ devtools });
  },

  openDiscover(event) {social.navigate('/pages/discover/index?local='+Number(this.data.local)+(event?.currentTarget?.dataset?.id?'&section=looks&id='+event.currentTarget.dataset.id:''));},
  openPost(event) {
    const { id, author } = event.currentTarget.dataset;
    this.returnToFeed = true;
    social.navigate(social.postUrl(id, author, this.data.local));
  },
  openGroups() {
    social.navigate('/pages/groups/index?local=' + Number(this.data.local));
  },

  onShow() {
    if (this.returnToFeed) {
      this.returnToFeed = false;
      return;
    }
    this.refresh();
  },
  onPageScroll(event) {
    if (Math.abs(event.scrollTop - (this.scrollTop || 0)) < 2) return;
    this.scrollTop = event.scrollTop;
    if (!this.data.scrolling) this.setData({ scrolling: true });
    clearTimeout(this.scrollTimer);
    this.scrollTimer = setTimeout(() => this.setData({ scrolling: false }), 250);
  },
  onHide() {
    clearTimeout(this.scrollTimer);
    if (this.data.scrolling) this.setData({ scrolling: false });
  },

  onUnload() {
    this.photoCache = null;
    clearTimeout(this.heartTimer);
    clearTimeout(this.scrollTimer);
  },

  onPullDownRefresh() {
    this.refresh().finally(() => wx.stopPullDownRefresh());
  },

  onReachBottom() {
    if (this.data.next) this.loadMore();
  },

  async refresh() {
    if (this.data.busy || this.data.mutating) return;
    const cache = this.photoCache;
    this.setData({ busy: true, error: '' });
    try {
      const api = social.forMode(this.data.local);
      const state = await api.bootstrap();
      if (this.photoCache !== cache) return;
      const available = Boolean(state.features && state.features.social);
      this.setData({ groupsAvailable: Boolean(state.features && state.features.social_groups), available, contactsAvailable: Boolean(state.features && state.features.social_connections),
        account: state.user || null });
      if (state.user && available) {
        this.refreshUnread(api, state.user.id, this.data.local);
        await this.loadFeed(api);
      }
      else this.setData({ posts: [], next: null });
    } catch (error) {
      if (this.photoCache === cache) this.showError(error);
    } finally {
      if (this.photoCache === cache) this.setData({ busy: false });
    }
  },
  async refreshUnread(api, id, local) {
    this.setData({ unread: 0 });
    const [direct, groups, shopping] = await Promise.all([
      api.conversations().catch(() => null),
      api.groups().catch(() => null),
      local ? null : catalog.shoppingInbox().catch(() => null),
    ]);
    if (this.data.account?.id !== id || this.data.local !== local) return;
    const count = rows => (rows || []).reduce((total, item) => total + (item.unread || 0), 0);
    this.setData({ unread: count(direct?.conversations) + count(groups?.groups) + (shopping?.unread || 0) });
  },

  async loadFeed(api, before) {
    const feed = await api.feed(before);
    const posts = social.displayPosts(feed.posts, this.photoCache);
    this.setData({ posts: before ? this.data.posts.concat(posts) : posts, next: feed.next });
    social.loadPostPhotos(this, api, posts, this.photoCache);
    const focus = wx.getStorageSync('dollfit-community-open-post');
    if (focus && !this.data.local && posts.some(row => row.id === focus)) {
      wx.removeStorageSync('dollfit-community-open-post');
      wx.nextTick(() => wx.pageScrollTo({ selector: '#post-' + focus, duration: 180 }));
    }
  },

  async loadMore() {
    if (!this.data.next || this.data.busy || this.data.mutating) return;
    this.setData({ busy: true, error: '' });
    try {
      await this.loadFeed(social.forMode(this.data.local), this.data.next);
    } catch (error) {
      this.showError(error);
    } finally {
      this.setData({ busy: false });
    }
  },

  showError(error) {
    if (error.status === 401) this.setData({ account: null, posts: [], next: null });
    const message = this.data.local && error.retryable
      ? '模拟器连接本机联调服务失败。请确认「启动社区联调.cmd」窗口还开着，再点重新连接。'
      : error.message;
    this.setData({ error: message });
  },

  changeMode() {
    if (!this.data.devtools || this.data.mutating) return;
    if (this.data.busy && (this.data.local || this.data.available)) return;
    this.photoCache = new Map();
    this.commentAttempt = null;
    this.setData({
      local: !this.data.local, available: false, contactsAvailable: false, account: null, posts: [], next: null,
      busy: false, commentId: null, commentText: '', commentEmojiOpen: false, heartId: null, error: '',
    });
    this.refresh();
  },

  async previewLogin(event) {
    if (!this.data.local || this.data.busy || this.data.mutating) return;
    this.photoCache = new Map();
    this.commentAttempt = null;
    this.setData({ busy: true, error: '', commentId: null, commentText: '', commentEmojiOpen: false, heartId: null });
    try {
      await social.forMode(true).previewLogin(event.currentTarget.dataset.name);
    } catch (error) {
      this.showError(error);
      return;
    } finally {
      this.setData({ busy: false });
    }
    await this.refresh();
  },

  login() {
    wx.navigateTo({ url: '/pages/profiles/index' });
  },

  publish() {
    wx.navigateTo({ url: '/pages/publish/index?local=' + Number(this.data.local) });
  },

  openInbox() {
    wx.navigateTo({ url: '/pages/inbox/index?local=' + Number(this.data.local) });
  },

  openContacts() {
    social.navigate('/pages/contacts/index?local=' + Number(this.data.local));
  },

  openMember(event) {
    if (!this.data.contactsAvailable) {
      wx.showToast({ title: this.data.local ? '重启联调后使用主页' : '好友功能待更新', icon: 'none' });
      return;
    }
    const {peer,post} = event.currentTarget.dataset;
    this.returnToFeed = true;
    social.navigate(social.memberUrl(peer,this.data.local,post));
  },

  openChat(event) {
    wx.navigateTo({ url: social.chatUrl(event.currentTarget.dataset.peer, this.data.local) });
  },

  previewImage(event) {
    social.previewImage(this.data.posts, event.currentTarget.dataset);
  },

  async runMutation(action) {
    if (this.data.mutating || this.data.busy) return;
    this.setData({ mutating: true, error: '' });
    try {
      await action(social.forMode(this.data.local));
    } catch (error) {
      this.showError(error);
    } finally {
      this.setData({ mutating: false });
    }
  },

  mutate(action, onSuccess) {
    return this.runMutation(async (api) => {
      await action(api);
      if (onSuccess) onSuccess();
      await this.loadFeed(api);
    });
  },

  loadOlderComments(event) {
    const id = event.currentTarget.dataset.id;
    return this.runMutation((api) => social.loadEarlierComments(this, api, id));
  },

  async deleteComment(event) {
    if (this.data.busy || this.data.mutating) return;
    const { post, comment } = event.currentTarget.dataset;
    if (await social.confirmCommentDelete()) {
      await this.runMutation((api) => social.removeComment(this, api, post, comment));
    }
  },

  async like(event) {
    const { id, liked } = event.currentTarget.dataset;
    if (this.data.mutating || this.data.busy) return;
    this.setData({ mutating: true, error: '', heartId: null });
    clearTimeout(this.heartTimer);
    try {
      const { likes } = await social.forMode(this.data.local).like(id, !liked);
      const index = this.data.posts.findIndex((item) => item.id === id);
      if (index < 0) return;
      const prefix = 'posts[' + index + ']';
      this.setData({
        [prefix + '.liked']: !liked,
        [prefix + '.likes']: Number.isInteger(likes) ? likes : this.data.posts[index].likes + (liked ? -1 : 1),
        heartId: liked ? null : id,
      });
      if (!liked) this.heartTimer = setTimeout(() => this.setData({ heartId: null }), 750);
    } catch (error) {
      this.showError(error);
    } finally {
      this.setData({ mutating: false });
    }
  },

  reply(event) {
    const commentId = event.currentTarget.dataset.id;
    this.commentAttempt = null;
    this.setData({ commentId: this.data.commentId === commentId ? null : commentId, commentText: '', commentEmojiOpen: false });
  },

  inputComment(event) {
    this.setData({ commentText: event.detail.value });
  },

  toggleCommentEmoji() {
    this.setData({ commentEmojiOpen: !this.data.commentEmojiOpen });
  },

  addCommentEmoji(event) {
    this.setData({ commentText: social.addEmoji(this.data.commentText, event.detail.emoji, 300) });
  },

  sendComment() {
    const { commentId, commentText } = this.data;
    const text = commentText.trim();
    if (!commentId || !text) return;
    if (!this.commentAttempt || this.commentAttempt.text !== text || this.commentAttempt.id !== commentId) {
      this.commentAttempt = { text, id: commentId, key: social.keyFor('comment') };
    }
    this.mutate((api) => api.comment(commentId, text, this.commentAttempt.key), () => {
      this.commentAttempt = null;
      this.setData({ commentId: null, commentText: '', commentEmojiOpen: false });
    });
  },

  deletePost(event) {
    const id = event.currentTarget.dataset.id;
    wx.showModal({
      title: '删除动态',
      content: '这条动态和它的评论会一并删除。',
      success: ({ confirm }) => { if (confirm) this.mutate((api) => api.deletePost(id)); },
    });
  },
});
