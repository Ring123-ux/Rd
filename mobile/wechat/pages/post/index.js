const social = require('../../services/social');

Page({
  data: { posts: [], busy: false, error: '', saved: false, saving: false, reply: '', sending: false },
  onLoad(query) {
    this.id = Number(query.id);
    this.author = query.author;
    this.local = query.local === '1' && social.isDevtools();
    this.api = social.forMode(this.local);
    this.photoCache = new Map();
  },
  onShow() { this.refresh(); },
  onUnload() { this.photoCache = null; },
  async refresh() {
    const cache = this.photoCache;
    this.setData({ busy: true, error: '' });
    try {
      if (!Number.isSafeInteger(this.id) || this.id < 1) throw new Error('动态编号无效。');
      const account = await this.api.bootstrap();
      if (!account.user) throw Object.assign(new Error('登录后查看动态。'), { status: 401 });
      this.enabled = Boolean(account.features?.personal_library);
      const post = await this.api.post(this.id, this.author);
      if (cache !== this.photoCache) return;
      const posts = social.displayPosts([post], cache);
      this.setData({ posts });
      social.loadPostPhotos(this, this.api, posts, cache);
      if (this.enabled) {
        this.api.visitItem('post', this.id).catch(() => {});
        const status = await this.api.saved('post', this.id);
        if (cache === this.photoCache && !this.data.saving) this.setData({ saved: status.saved });
      }
    } catch (error) {
      if (cache === this.photoCache) this.showError(error);
    } finally {
      if (cache === this.photoCache) this.setData({ busy: false });
    }
  },
  showError(error) {
    if (error.status === 401 || error.status === 404) this.setData({ posts: [] });
    this.setData({ error: error.status === 404 ? '该动态目前不可查看。' : error.message, login: error.status === 401 });
  },
  async save() {
    if (this.data.busy || this.data.saving) return;
    if (!this.enabled) return wx.showToast({ title: '收藏待网站更新后开放', icon: 'none' });
    this.setData({ saving: true });
    try {
      const status = await this.api.saveItem('post', this.id, !this.data.saved);
      this.setData({ saved: status.saved });
    } catch (error) { this.showError(error); }
    finally { if (this.photoCache) this.setData({ saving: false }); }
  },
  async like() {
    const post = this.data.posts[0];
    if (!post || this.data.sending) return;
    this.setData({ sending: true });
    try {
      const updated = await this.api.like(post.id, !post.liked);
      this.setData({ 'posts[0].liked': updated.liked, 'posts[0].likes': updated.likes });
    } catch (error) { this.showError(error); }
    finally { if (this.photoCache) this.setData({ sending: false }); }
  },
  inputReply(event) { this.setData({ reply: event.detail.value }); },
  async submitReply() {
    const text = this.data.reply.trim();
    if (!text || this.data.sending) return;
    if (this.replyAttempt?.text !== text) this.replyAttempt = { text, key: social.keyFor('comment') };
    this.setData({ sending: true });
    try {
      await this.api.comment(this.id, text, this.replyAttempt.key);
      this.replyAttempt = null;
      this.setData({ reply: '' });
      await this.refresh();
    } catch (error) { this.showError(error); }
    finally { if (this.photoCache) this.setData({ sending: false }); }
  },
  async older() {
    try { await social.loadEarlierComments(this, this.api, this.id); }
    catch (error) { this.showError(error); }
  },
  profile() {
    const author = this.data.posts[0]?.author;
    if (author) social.navigate(social.memberUrl(author.id, this.local, this.id));
  },
  requestFriend() {
    const author = this.data.posts[0]?.author;
    if (author) social.navigate(social.memberUrl(author.id, this.local, this.id, true));
  },
  picture(event) { social.previewImage(this.data.posts, event.currentTarget.dataset); },
  login() { social.navigate('/pages/profiles/index'); },
});
