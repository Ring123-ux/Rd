const dollfit = require('../../services/dollfit');
const catalog = require('../../services/catalog');
const active = require('../../services/active-doll');
const social = require('../../services/social');

const tools = [
  { page: 'contacts', title: '添加好友', sub: '娃友通讯录', query: '?section=new' },
  { page: 'profiles', title: '娃娃档案', sub: '照片、量体与账号' },
  { page: 'shopping', title: '购物车', sub: '已选商品和规格', query: '?view=cart' },
  { page: 'shopping', title: '我的订单', sub: '查看订单', query: '?view=orders' },
  { page: 'discover', title: '我的定制', sub: '咨询与进度', query: '?section=requests' },
  { page: 'inbox', title: '消息', sub: '私聊与群聊' },
  { page: 'model', title: '本地 3D 查看', sub: '查看已有模型' },
  { page: 'website', title: '网页版', sub: '打开网站入口' },
];
const work = [
  { page: 'profile', title: '查看档案' },
  { page: 'design', title: '设计与试穿' },
  { page: 'wardrobe', title: '我的衣柜' },
  { page: 'import', title: '导入四视图' },
];

Page({
  data: {
    account: null, member: null, avatarSrc: '', coverSrc: '', posts: [], next: null,
    current: null, names: [], index: 0, tools, work, busy: false, error: '', seller: false, panel: '', drawer: false,
  },
  onLoad() { this.api = social.forMode(false); },
  onShow() { this.refresh(); },
  onUnload() { this.sequence++; this.photoCache = null; },
  onHide() { this.setData({ drawer: false }); },
  onPullDownRefresh() { this.refresh().finally(() => wx.stopPullDownRefresh()); },
  async refresh(before) {
    if (!before) this.photoCache = new Map();
    const sequence = (this.sequence || 0) + 1;
    this.sequence = sequence;
    this.setData({ busy: true, error: '' });
    try {
      const state = await dollfit.bootstrap();
      if (sequence !== this.sequence) return;
      const same = state.user?.id === this.state?.user?.id;
      if (!same || !state.user) this.setData({ member: null, avatarSrc: '', coverSrc: '', posts: [], next: null, panel: '', seller: false });
      this.state = state;
      this.showState();
      if (state.user) {
        if (!before) catalog.access().then(permissions => {
          if (sequence === this.sequence) this.setData({ seller: Boolean(permissions?.seller || permissions?.admin) });
        }).catch(() => {});
        await this.loadMember(state.user.id, same ? before : null, sequence);
      }
    } catch (error) {
      if (sequence !== this.sequence) return;
      this.state = null;
      this.showState();
      this.setData({ error: error.message, member: null, avatarSrc: '', coverSrc: '', posts: [], next: null, seller: false });
    } finally {
      if (sequence === this.sequence) this.setData({ busy: false });
    }
  },
  async loadMember(id, before, sequence) {
    const result = await this.api.member(id, before);
    if (sequence !== this.sequence) return;
    const member = social.displayUser(result.user);
    const cache = this.photoCache;
    const posts = social.displayPosts(result.posts, cache);
    this.setData({ member, posts: before ? this.data.posts.concat(posts) : posts, next: result.next });
    social.loadPostPhotos(this, this.api, posts, cache);
    if (!before) {
      for (const key of ['avatar', 'cover']) {
        if (!member[key]) this.setData({ [key + 'Src']: '' });
        else this.api.photo(member[key]).then(src => {
          if (sequence === this.sequence) this.setData({ [key + 'Src']: src });
        }).catch(() => {});
      }
    }
  },
  showError(error) {
    if (error.status === 401) this.refresh();
    else this.setData({ error: error.message });
  },
  more() { if (this.data.next && !this.data.busy) this.refresh(this.data.next); },
  editProfile() {
    if (this.data.account) social.navigate(social.memberUrl(this.data.account.id, false) + '&edit=1');
  },
  togglePanel(event) {
    const panel = event.currentTarget.dataset.panel;
    this.setData({ panel: this.data.panel === panel ? '' : panel });
  },
  openDrawer() { this.setData({ drawer: true }); },
  closeDrawer() { this.setData({ drawer: false }); },
  keepDrawer() {},
  openLibrary(event) {
    if (!this.data.account) return this.openProfiles();
    social.navigate('/pages/personal-library/index?collection=' + event.currentTarget.dataset.collection);
  },
  openPost(event) {
    if (this.data.account) social.navigate(social.postUrl(event.currentTarget.dataset.id, this.data.account.id));
  },
  publish() { social.navigate('/pages/publish/index'); },
  showState() {
    const profiles = active.profilesOf(this.state);
    const current = active.selectedDoll(this.state);
    this.setData({
      account: this.state?.user || null, current,
      names: profiles.map(profile => profile.name),
      index: Math.max(0, profiles.findIndex(profile => profile.id === current?.id)),
    });
  },
  changeProfile(event) {
    const profile = active.profilesOf(this.state)[Number(event.detail.value)];
    if (profile && active.selectDoll(this.state, profile.id)) this.showState();
  },
  openPage(event) {
    const { page, query } = event.currentTarget.dataset;
    this.closeDrawer();
    if (!this.data.account && ['inbox', 'discover', 'profile-form', 'contacts', 'shopping'].includes(page)) return this.openProfiles();
    wx.navigateTo({ url: active.profileRoute(page) + (query || '') });
  },
  openProfiles() { wx.navigateTo({ url: '/pages/profiles/index' }); },
  openWork(event) {
    if (this.data.current) wx.navigateTo({ url: active.profileRoute(event.currentTarget.dataset.page, this.data.current.id) });
  },
});
