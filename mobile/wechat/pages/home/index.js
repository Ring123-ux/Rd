const dollfit = require('../../services/dollfit');
const catalog = require('../../services/catalog');
const social = require('../../services/social');
const active = require('../../services/active-doll');

const shortcuts = [
  { key: 'archive', icon: 'me', title: '我的娃娃', hint: '档案与量体', tone: 'rose' },
  { key: 'wardrobe', icon: 'shop', title: '我的衣柜', hint: '收录娃娃穿搭', tone: 'peach' },
  { key: 'discover', icon: 'discover', title: '灵感馆', hint: '穿搭与手作', tone: 'butter' },
];
const examples = [
  { id: 'apricot', title: '杏色蕾丝穿搭', image: '/assets/home/apricot-bjd.jpg' },
  { id: 'cotton', title: '玫瑰色毛衣', image: '/assets/home/rose-cotton.jpg' },
  { id: 'ribbon', title: '缎带花边裙', image: '/assets/home/ribbon-lace.jpg' },
];
const tabs = {
  shop: '/pages/shop/index',
  community: '/pages/community/index',
  world: '/pages/world/index',
  me: '/pages/me/index',
};

Page({
  data: {
    top: 24, titleHeight: 44, toolsRight: 108,
    shortcuts, examples, profiles: [], profileNames: [], profileIndex: 0,
    current: null, account: null, products: [], matchMode: '', posts: [], looks: [], unread: 0,
    categories: [{ key: 'home', label: '推荐' }, { key: 'following', label: '关注' }, { key: 'same', label: '同娃体' }],
    category: 'home', bodyInput: '', bodyFilter: '', bodyNote: '',
    feedOrder: 'latest', busy: true, feedError: '', error: '',
    searchOpen: false, search: '', results: [], searched: false,
  },
  onLoad() {
    const capsule = wx.getMenuButtonBoundingClientRect();
    const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
    if (capsule?.height && capsule?.top && info.windowWidth) {
      this.setData({
        top: capsule.top,
        titleHeight: capsule.height,
        toolsRight: Math.max(86, info.windowWidth - capsule.left + 8),
      });
    }
    this.social = social.forMode(false);
  },
  onShow() {
    this.refresh();
  },
  onUnload() {
    this.sequence = (this.sequence || 0) + 1;
    this.photoCache = null;
  },
  onPullDownRefresh() {
    this.refresh().finally(() => wx.stopPullDownRefresh());
  },
  async refresh() {
    const sequence = (this.sequence || 0) + 1;
    this.sequence = sequence;
    const currentRequest = () => sequence === this.sequence;
    this.setData({ busy: true, error: '', feedError: '', unread: 0 });
    let state = null;
    try {
      state = await dollfit.bootstrap();
    } catch (error) {
      if (currentRequest()) this.setData({ error: error.message });
    }
    if (!currentRequest()) return;
    const signed = Boolean(state?.user);
    const different = state?.user?.id !== this.state?.user?.id || !signed;
    if (different) {
      this.photoCache = new Map();
      this.recentPosts = [];
      this.setData({ posts: [], looks: [], products: [], current: null, results: [], searched: false });
    }
    this.state = state;
    const profiles = active.profilesOf(state);
    const current = active.selectedDoll(state);
    const studio = Boolean(signed && state.features?.social_studio);
    this.setData({
      account: state?.user || null,
      profiles,
      profileNames: profiles.map(item => item.name),
      profileIndex: Math.max(0, profiles.findIndex(item => item.id === current?.id)),
      current,
      categories: this.data.categories.filter(item => item.key !== 'events'),
    });
    const category = this.data.category;
    let feedQuery = category === 'following' ? 'following=1' : '';
    let body = this.data.bodyFilter;
    if (category === 'same') {
      const card = !body && studio && current ? await this.social.studioRead('doll-draft/' + current.id).catch(() => null) : null;
      if (!currentRequest()) return;
      const model = body || card?.model || '';
      const brand = card?.brand || '';
      feedQuery = model ? 'model=' + encodeURIComponent(model) + '&brand=' + encodeURIComponent(brand) : '';
      this.setData({ bodyNote: model ? '按娃体型号查看 · ' + [brand, model].filter(Boolean).join(' · ') : '输入娃体型号，或在娃娃名片里填写型号。' });
    }
    const hasFilter = category === 'home' || Boolean(feedQuery);
    const tasks = [];
    if (category !== 'following' && hasFilter) tasks.push(this.loadCatalog(body && category === 'same' ? null : current, sequence, category === 'same' ? body : ''));
    if (signed && state.features?.social && hasFilter) tasks.push(this.loadFeed(sequence, feedQuery));
    if (studio && hasFilter && category !== 'following') tasks.push(this.loadLooks(sequence, feedQuery));
    if (studio) tasks.push(this.loadEvents(sequence));
    if (signed && state.features?.social_connections) tasks.push(this.loadUnread(sequence));
    if (current) tasks.push(this.loadPortrait(current, sequence));
    await Promise.allSettled(tasks);
    if (currentRequest()) this.setData({ busy: false });
  },
  async loadCatalog(profile, sequence, body = '') {
    try {
      const result = await catalog.listing({ profile: profile?.id, body });
      const products = await Promise.all(result.products.slice(0, 3).map(catalog.tile));
      if (sequence === this.sequence) this.setData({ products, matchMode: result.match_mode });
    } catch (_) {
      if (sequence === this.sequence) this.setData({ products: [] });
    }
  },
  async loadFeed(sequence, filters = '') {
    try {
      const { posts } = filters ? await this.social.filteredFeed(filters) : await this.social.feed();
      if (sequence !== this.sequence) return;
      this.recentPosts = posts;
      this.renderFeed();
    } catch (error) {
      if (sequence === this.sequence) this.showError(error);
    }
  },
  async loadLooks(sequence, filters = '') {
    const { posts } = await this.social.filteredFeed('source=real' + (filters ? '&' + filters : ''));
    const looks = await Promise.all(posts.slice(0, 3).map(async post => ({
      id: post.id,
      title: post.look?.title || post.text || '娃友穿搭',
      image: post.photos[0] ? await this.social.photo(post.photos[0]).catch(() => '') : '',
    })));
    if (sequence === this.sequence) this.setData({ looks });
  },
  async loadEvents(sequence) {
    const { events } = await this.social.studioRead('events');
    if (sequence === this.sequence && events?.length) {
      this.setData({ categories: this.data.categories.concat({ key: 'events', label: '活动' }) });
    }
  },
  async loadUnread(sequence) {
    const { conversations } = await this.social.conversations();
    if (sequence === this.sequence) this.setData({ unread: conversations.reduce((total, row) => total + (row.unread || 0), 0) });
  },
  async loadPortrait(profile, sequence) {
    const details = await dollfit.getProfile(profile.id);
    const path = details.photos?.front || '';
    const photo = /^\/media\/original\/[a-f0-9]{32}\/front\.png$/.test(path)
      ? await dollfit.connection.download(path).catch(() => '') : '';
    if (sequence === this.sequence && this.data.current?.id === profile.id) {
      this.setData({ current: { ...profile, height: details.height_cm, photo } });
    }
  },
  renderFeed() {
    const feed = [...(this.recentPosts || [])];
    if (this.data.feedOrder === 'popular') feed.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    const posts = social.displayPosts(feed.slice(0, 6), this.photoCache);
    this.setData({ posts });
    social.loadPostPhotos(this, this.social, posts, this.photoCache);
  },
  setFeedOrder(event) {
    this.setData({ feedOrder: event.currentTarget.dataset.order });
    this.renderFeed();
  },
  showError(error) {
    this.setData({
      feedError: error.message,
      ...(error.status === 401 ? { posts: [], looks: [], account: null, current: null, unread: 0 } : {}),
    });
    if (error.status === 401) {
      this.recentPosts = [];
      this.photoCache = new Map();
    }
  },
  switchDoll(event) {
    const profile = this.data.profiles[Number(event.detail.value)];
    if (profile && active.selectDoll(this.state, profile.id)) this.refresh();
  },
  openLink(event) {
    const key = event.currentTarget.dataset.key;
    if (tabs[key]) return wx.switchTab({ url: tabs[key] });
    if (['home', 'following', 'same'].includes(key)) return this.switchCategory(key);
    if (key === 'archive') return this.openArchive();
    if (key === 'wardrobe') {
      const current = this.data.current;
      return current ? wx.navigateTo({ url: active.profileRoute('wardrobe', current.id) }) : this.openArchive();
    }
    if (key === 'events') return this.openDiscover('section=events');
    this.openDiscover('section=looks');
  },
  switchCategory(category) {
    this.recentPosts = [];
    this.setData({ category, products: [], posts: [], looks: [], results: [], searched: false });
    return this.refresh();
  },
  inputBody(event) { this.setData({ bodyInput: event.detail.value }); },
  applyBody() {
    this.setData({ bodyFilter: this.data.bodyInput.trim() });
    this.switchCategory('same');
  },
  openDiscover(query) {
    wx.navigateTo({ url: '/pages/discover/index?' + query });
  },
  openArchive() {
    wx.navigateTo({ url: '/pages/profiles/index' });
  },
  openWardrobe() {
    const current = this.data.current;
    if (current) wx.navigateTo({ url: active.profileRoute('wardrobe', current.id) });
  },
  openInbox() {
    if (!this.data.account) return this.openArchive();
    wx.navigateTo({ url: '/pages/inbox/index' });
  },
  openProduct(event) {
    const { id, variant } = event.currentTarget.dataset;
    wx.navigateTo({ url: catalog.productUrl(id, variant) });
  },
  openLook(event) {
    const id = event.currentTarget.dataset.id;
    this.openDiscover('section=looks' + (id ? '&id=' + encodeURIComponent(id) : ''));
  },
  openPost(event) {
    const { id, author } = event.currentTarget.dataset;
    social.navigate(social.postUrl(id, author));
  },
  showSearch() {
    this.setData({ searchOpen: !this.data.searchOpen, searched: false, search: '' });
  },
  searchInput(event) {
    this.setData({ search: event.detail.value });
  },
  submitSearch() {
    const q = this.data.search.trim().toLowerCase();
    if (!q) return this.setData({ searched: false, results: [] });
    const choices = this.data.products.map(p => ({ id: p.id, name: p.title, kind: '商品', route: catalog.productUrl(p.id, p.variant_id) }))
      .concat(this.data.looks.map(p => ({ id: p.id, name: p.title, kind: '穿搭', route: '/pages/discover/index?section=looks&id=' + p.id })))
      .concat((this.recentPosts || []).map(p => ({ id: p.id, name: p.text || p.author.display_name, kind: '动态', route: social.postUrl(p.id, p.author.id) })))
      .concat(shortcuts.map(p => ({ id: p.key, name: p.title, kind: '栏目', tab: p.key })));
    this.setData({ searched: true, results: choices.filter(row => row.name?.toLowerCase().includes(q))
      .map(row => ({ ...row, key: row.kind + ':' + row.id })) });
  },
  openResult(event) {
    const row = this.data.results[Number(event.currentTarget.dataset.index)];
    if (row?.route) return wx.navigateTo({ url: row.route });
    if (row?.tab) return this.openLink({ currentTarget: { dataset: { key: row.tab } } });
  },
});
