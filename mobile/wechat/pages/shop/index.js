const dollfit = require('../../services/dollfit');
const active = require('../../services/active-doll');
const catalog = require('../../services/catalog');

Page({
  data: {
    account: null, picks: ['手动筛选'], pick: 0, seller: false,
    filters: false, body: '', min: '', max: '', inStock: false,
    products: [], busy: false, loaded: false, more: false, error: '', fitNote: '', filtered: false,
  },
  onShow() {
    this.refresh();
  },
  onPullDownRefresh() {
    this.refresh().finally(() => wx.stopPullDownRefresh());
  },
  onReachBottom() {
    this.more();
  },
  async refresh() {
    const refresh = (this.refreshSequence || 0) + 1;
    this.refreshSequence = refresh;
    this.setData({ busy: true, error: '' });
    const state = await dollfit.bootstrap().catch(() => null);
    if (refresh !== this.refreshSequence) return;
    this.state = state;
    const current = active.selectedDoll(state);
    this.profiles = active.profilesOf(state);
    if (state?.user?.id !== this.data.account?.id || this.lastProfile !== current?.id) {
      this.setData({ pick: current ? this.profiles.findIndex(row => row.id === current.id) + 1 : 0 });
    } else if (this.data.pick > this.profiles.length) {
      this.setData({ pick: 0 });
    }
    this.lastProfile = current?.id;
    this.setData({ account: state?.user || null, picks: ['手动筛选', ...this.profiles.map(row => row.name)], seller: false });
    if (state?.user) {
      catalog.access().then(value => {
        if (refresh === this.refreshSequence) this.setData({ seller: value.seller || value.admin });
      }).catch(() => {});
    }
    await this.load();
  },
  showFilters() {
    this.setData({ filters: !this.data.filters });
  },
  changeProfile(event) {
    const pick = Number(event.detail.value);
    const profile = this.profiles?.[pick - 1];
    if (profile) {
      active.selectDoll(this.state, profile.id);
      this.lastProfile = profile.id;
    }
    this.setData({ pick });
    this.load();
  },
  input(event) {
    this.setData({ [event.currentTarget.dataset.field]: event.detail.value });
  },
  toggleStock(event) {
    this.setData({ inStock: event.detail.value });
  },
  reset() {
    this.setData({ pick: 0, body: '', min: '', max: '', inStock: false });
    this.load();
  },
  more() {
    if (!this.data.busy && this.data.more) this.load(true);
  },
  async load(append = false) {
    const sequence = (this.sequence || 0) + 1;
    this.sequence = sequence;
    if (append !== true) append = false;
    this.setData({ busy: true, error: '', ...(append ? {} : { products: [], more: false, loaded: false, fitNote: '' }) });
    try {
      const { pick, body, min, max, inStock } = this.data;
      const minPrice = min.trim() ? catalog.cents(min.trim()) : '';
      const maxPrice = max.trim() ? catalog.cents(max.trim()) : '';
      if (minPrice !== '' && maxPrice !== '' && minPrice > maxPrice) throw new Error('最低价格不能高于最高价格。');
      const offset = append ? this.data.products.length : 0;
      const filters = append ? { ...this.lastFilters, offset } : {
        profile: pick && this.profiles?.[pick - 1]?.id || '',
        body: body.trim(), min_price: minPrice, max_price: maxPrice, in_stock: inStock ? '1' : '', offset,
      };
      this.lastFilters = filters;
      const result = await catalog.listing(filters);
      if (sequence !== this.sequence) return;
      const products = await Promise.all(result.products.map(catalog.tile));
      if (sequence !== this.sequence) return;
      const notes = {
        model: '按档案品牌、型号和体型版本比对商家标注。',
        unknown: '档案资料不足，需核对尺寸。也可以手动填写娃体。',
      };
      this.setData({
        products: append ? this.data.products.concat(products) : products,
        more: result.has_more,
        fitNote: notes[result.match_mode] || '',
        loaded: true,
        filtered: Boolean(filters.body || filters.in_stock || filters.min_price !== '' || filters.max_price !== '' || result.match_mode === 'model'),
      });
    } catch (error) {
      if (sequence !== this.sequence) return;
      if (error.status === 401) {
        this.setData({ account: null, picks: ['手动筛选'], pick: 0, seller: false });
        this.profiles = [];
        return this.load();
      }
      this.setData({ error: catalog.userMessage(error) });
    } finally {
      if (sequence === this.sequence) this.setData({ busy: false });
    }
  },
  openProduct(event) {
    const { id, variant } = event.currentTarget.dataset;
    wx.navigateTo({ url: catalog.productUrl(id, variant) });
  },
  openDiscover() { wx.navigateTo({ url: '/pages/discover/index?section=looks' }); },
  openSeller() { wx.navigateTo({ url: '/pages/seller/index' }); },
  openHome() { wx.switchTab({ url: '/pages/home/index' }); },
});
