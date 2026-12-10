const social = require('../../services/social');
const { choosePhoto, readPhoto } = require('../../services/photos');

const GENDERS = [
  { value: '', label: '不显示' },
  { value: 'female', label: '女' },
  { value: 'male', label: '男' },
  { value: 'other', label: '其他' },
];

function todayForPicker() {
  const today = new Date();
  const twoDigits = (value) => String(value).padStart(2, '0');
  return [today.getFullYear(), twoDigits(today.getMonth() + 1), twoDigits(today.getDate())].join('-');
}

Page({
  data: {
    member: null, relationship: '', posts: [], next: null, busy: false, error: '',
    avatarSrc: '', coverSrc: '', genderLabel: '', editing: false, choosing: false,
    nickname: '', genderIndex: 0, genders: GENDERS.map((gender) => gender.label),
    region: '', birthday: '', birthdayLabel: '', latestBirthday: '', signature: '',
    draftAvatar: '', draftCover: '',
    friendForm: false, greeting: '', sourcePost: 0, includePost: true,
  },

  onLoad(query) {
    this.peer = query.peer;
    this.editOnLoad = query.edit === '1';
    this.local = query.local === '1' && social.isDevtools();
    this.requestOnLoad = query.request === '1';
    this.setData({ sourcePost: /^\d+$/.test(query.post || '') ? Number(query.post) : 0 });
    this.api = social.forMode(this.local);
    this.photoCache = new Map();
    this.setData({ latestBirthday: todayForPicker() });
  },

  publicDolls() {social.navigate('/pages/discover/index?owner='+this.peer+'&local='+Number(this.local));},
  visitHome() { this.run(() => social.visitHome(this.api,this.peer)); },
  onShow() { this.refresh(); },

  onUnload() { this.photoCache = null; },

  onPullDownRefresh() {
    this.refresh().finally(() => wx.stopPullDownRefresh());
  },

  onReachBottom() { this.loadMore(); },

  showError(error) {
    if (error.status === 404 || error.status === 401) {
      this.setData({ member: null, posts: [], next: null });
    }
    this.setData({ error: error.message });
  },

  async load(before) {
    const cache = this.photoCache;
    const result = await this.api.member(this.peer, before);
    if (!cache || this.photoCache !== cache) return;
    const posts = social.displayPosts(result.posts, cache);
    const member = social.displayUser(result.user);
    const gender = GENDERS.find((choice) => choice.value === member.gender);
    const birthday = member.birthday ? member.birthday.slice(-5).split('-').map(Number) : [];
    this.setData({
      member, relationship: result.relationship, genderLabel: gender && gender.value ? gender.label : '',
      birthdayLabel: birthday.length === 2 ? birthday[0] + '月' + birthday[1] + '日' : '',
      avatarSrc: cache.get(member.avatar) || '', coverSrc: cache.get(member.cover) || '',
      posts: before && result.relationship !== 'blocked' ? this.data.posts.concat(posts) : posts,
      next: result.next,
    });
    this.loadHeaderImages(member, cache);
    social.loadPostPhotos(this, this.api, posts, cache);
  },

  async loadHeaderImages(member, cache) {
    await Promise.all(['avatar', 'cover'].map(async (kind) => {
      const path = member[kind];
      if (!path || cache.has(path)) return;
      try {
        const src = await this.api.photo(path);
        if (this.photoCache !== cache || !this.data.member || this.data.member[kind] !== path) return;
        cache.set(path, src);
        this.setData({ [kind + 'Src']: src });
      } catch (error) {
        if (this.photoCache === cache && error.status === 401) this.showError(error);
      }
    }));
  },

  async run(action) {
    if (this.data.busy) return;
    this.setData({ busy: true, error: '' });
    try {
      await action();
    } catch (error) {
      this.showError(error);
    } finally {
      this.setData({ busy: false });
      if (this.editOnLoad && this.data.relationship === 'self') {
        this.editOnLoad = false;
        this.startEditing();
      }
      if (this.requestOnLoad && this.data.relationship === 'none') {
        this.requestOnLoad = false;
        this.openFriendForm();
      }
    }
  },

  refresh() { return this.run(() => this.load()); },

  loadMore() {
    if (this.data.next) this.run(() => this.load(this.data.next));
  },

  previewImage(event) { social.previewImage(this.data.posts, event.currentTarget.dataset); },

  openChat() {
    social.navigate(social.chatUrl(this.peer, this.local));
  },

  startEditing() {
    if (this.data.relationship !== 'self' || this.data.busy) return;
    const { member, avatarSrc, coverSrc } = this.data;
    this.imageChanges = {};
    this.setData({
      editing: true, error: '', nickname: member.nickname || '',
      genderIndex: Math.max(0, GENDERS.findIndex((choice) => choice.value === member.gender)),
      region: member.region || '', birthday: member.birthday || '', signature: member.signature || '',
      draftAvatar: avatarSrc, draftCover: coverSrc,
    });
  },

  cancelEditing() {
    if (this.data.busy || this.data.choosing) return;
    this.imageChanges = {};
    this.setData({ editing: false, error: '' });
  },

  typeNickname(event) { this.setData({ nickname: event.detail.value }); },

  pickGender(event) { this.setData({ genderIndex: Number(event.detail.value) }); },

  typeProfileText(event) {
    const field = event.currentTarget.dataset.field;
    this.setData({ [field]: event.detail.value });
  },

  pickBirthday(event) { this.setData({ birthday: event.detail.value }); },

  clearBirthday() { this.setData({ birthday: '' }); },

  async pickImage(event) {
    const kind = event.currentTarget.dataset.kind;
    if (this.data.busy || this.data.choosing) return;
    const key = kind === 'avatar' ? 'draftAvatar' : 'draftCover';
    this.setData({ choosing: true, error: '' });
    try {
      const photo = await choosePhoto();
      if (photo) {
        this.imageChanges[kind] = photo;
        this.setData({ [key]: photo.path });
      }
    } catch (error) {
      this.showError(error);
    } finally {
      this.setData({ choosing: false });
    }
  },

  resetImage(event) {
    if (this.data.choosing || this.data.busy) return;
    const kind = event.currentTarget.dataset.kind;
    this.imageChanges[kind] = null;
    this.setData({ [kind === 'avatar' ? 'draftAvatar' : 'draftCover']: '' });
  },

  saveMember() {
    if (!this.data.editing || this.data.choosing) return;
    this.run(async () => {
      const body = {
        nickname: this.data.nickname.trim(),
        gender: GENDERS[this.data.genderIndex].value,
        region: this.data.region.trim(),
        birthday: this.data.birthday,
        signature: this.data.signature.trim(),
      };
      for (const [kind, photo] of Object.entries(this.imageChanges)) {
        body[kind] = photo ? await readPhoto(photo) : null;
      }
      await this.api.saveMember(body);
      this.imageChanges = {};
      this.setData({ editing: false });
      await this.load();
      wx.showToast({ title: '资料已保存', icon: 'success' });
    });
  },

  deletePost(event) {
    if (this.data.relationship !== 'self' || this.data.busy) return;
    const id = event.currentTarget.dataset.id;
    wx.showModal({
      title: '删除这条动态？',
      content: '照片、点赞和评论会一并删除。',
      confirmText: '删除',
      confirmColor: '#a52d57',
      success: ({ confirm }) => {
        if (!confirm) return;
        this.run(async () => {
          try { await this.api.deletePost(id); } catch (error) { if (error.status !== 404) throw error; }
          this.setData({ posts: this.data.posts.filter((post) => post.id !== id) });
        });
      },
    });
  },

  loadOlderComments(event) {
    const id = event.currentTarget.dataset.id;
    return this.run(() => social.loadEarlierComments(this, this.api, id));
  },

  async deleteComment(event) {
    if (this.data.busy) return;
    const { post, comment } = event.currentTarget.dataset;
    if (await social.confirmCommentDelete()) {
      await this.run(() => social.removeComment(this, this.api, post, comment));
    }
  },

  changeFriend(event) {
    const action = event.currentTarget.dataset.action;
    this.run(async () => {
      await this.api.friend(this.peer, action);
      await this.load();
      if (action === 'accept') this.openChat();
    });
  },

  openFriendForm() { this.setData({ friendForm: true }); },
  closeFriendForm() { this.setData({ friendForm: false }); },
  typeGreeting(event) { this.setData({ greeting: event.detail.value }); },
  toggleSourcePost(event) { this.setData({ includePost: event.detail.value }); },
  submitFriend() {
    this.run(async () => {
      const { greeting, sourcePost, includePost } = this.data;
      await this.api.friend(this.peer, 'request', { greeting, ...(sourcePost && includePost ? { post_id: sourcePost } : {}) });
      this.setData({ friendForm: false, greeting: '' });
      await this.load();
    });
  },

  confirmBlock() {
    if (this.data.busy) return;
    wx.showModal({
      title: '拉黑该用户',
      content: '双方将无法私聊和查看彼此的动态。如果是好友，会解除好友关系。',
      confirmText: '拉黑',
      confirmColor: '#a52d57',
      success: ({ confirm }) => { if (confirm) this.setBlocked(true); },
    });
  },

  unblock() { this.setBlocked(false); },

  setBlocked(blocked) {
    this.run(async () => {
      await this.api.block(this.peer, blocked);
      this.photoCache = new Map();
      if (blocked) this.setData({ relationship: 'blocked', posts: [], next: null });
      await this.load();
    });
  },
});
