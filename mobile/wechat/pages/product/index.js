const catalog = require('../../services/catalog');
const dollfit = require('../../services/dollfit');
const social = require('../../services/social');

Page({
  data: { product: null, images: [], photo: 0, variant: null, preview: false, busy: true, error: '' },
  onLoad(options) {
    this.id = options.id;
    this.firstVariant = options.variant;
    this.setData({ preview: options.preview === '1' });
  },
  onShow() { this.refresh(); },
  onUnload() { this.sequence = (this.sequence || 0) + 1; },
  async refresh() {
    const sequence = (this.sequence || 0) + 1;
    this.sequence = sequence;
    this.setData({ product: null, images: [], variant: null, busy: true, error: '', saved: false, saving: false });
    try {
      if (this.data.preview) await dollfit.bootstrap();
      const product = await catalog.detail(this.id, this.data.preview);
      const variants = product.variants.map(item => ({
        ...item, price: catalog.money(item.price_fen), fitLabels: item.fits.map(catalog.fitLabel),
      }));
      const images = await Promise.all(product.images.map(item => this.data.preview
        ? catalog.privatePhoto(item.url).catch(() => '') : catalog.photoUrl(item.url)));
      if (sequence !== this.sequence) return;
      const variant = variants.find(item => item.id === this.firstVariant) || variants.find(item => item.stock > 0) || variants[0] || null;
      this.setData({ product: { ...product, variants, statusLabel: catalog.statuses[product.status] }, images: images.filter(Boolean), photo: 0, variant });
      if (!this.data.preview) this.loadCollection(sequence);
    } catch (error) {
      if (sequence === this.sequence) this.setData({
        error: catalog.userMessage(error, this.data.preview ? '商品不存在，或当前账号没有查看权限。' : '商品暂不可见，可能已被下架。'),
      });
    } finally {
      if (sequence === this.sequence) this.setData({ busy: false });
    }
  },
  async loadCollection(sequence) {
    const state = await dollfit.bootstrap().catch(() => null);
    if (sequence !== this.sequence || !state?.user || !state.features?.personal_library) return;
    const api = social.forMode(false);
    api.visitItem('product', this.id).catch(() => {});
    const status = await api.saved('product', this.id).catch(() => null);
    if (sequence === this.sequence && status && !this.data.saving) this.setData({ saved: status.saved });
  },
  async saveProduct() {
    if (this.data.saving || !this.data.product || this.data.preview) return;
    const sequence = this.sequence;
    this.setData({ saving: true });
    try {
      const state = await dollfit.bootstrap();
      if (sequence !== this.sequence) return;
      if (!state.user) return wx.navigateTo({ url: '/pages/profiles/index' });
      if (!state.features?.personal_library) throw new Error('商品收藏待网站更新后开放。');
      const api = social.forMode(false);
      const current = await api.saved('product', this.id);
      if (sequence !== this.sequence) return;
      const result = await api.saveItem('product', this.id, !current.saved);
      if (sequence === this.sequence) this.setData({ saved: result.saved });
    } catch (error) {
      wx.showToast({ title: error.message, icon: 'none' });
    } finally {
      if (sequence === this.sequence) this.setData({ saving: false });
    }
  },
  showPhoto(event) { this.setData({ photo: Number(event.currentTarget.dataset.index) }); },
  zoomPhoto() { if (this.data.images.length) wx.previewImage({ current: this.data.images[this.data.photo], urls: this.data.images }); },
  selectVariant(event) {
    const variant = this.data.product?.variants.find(item => item.id === event.currentTarget.dataset.id);
    if (variant) {
      this.firstVariant = variant.id;
      this.setData({ variant });
    }
  },
  openWorkshop() {
    const seller = this.data.product?.seller;
    if (seller?.has_workshop) wx.navigateTo({ url: '/pages/discover/index?section=makers&id=' + encodeURIComponent(seller.id) });
  },
  async commerce(event) {
    if (this.commerceBusy || !this.data.variant || this.data.preview) return;
    const action = event.currentTarget.dataset.action;
    const { product, variant } = this.data;
    this.commerceBusy = true;
    try {
      const state = await dollfit.bootstrap();
      if (!state.user) return wx.navigateTo({ url: '/pages/profiles/index' });
      if (action === 'contact') {
        const { id } = await catalog.openShopping(product.id);
        wx.navigateTo({ url: '/pages/shopping/index?view=chat&id=' + id + '&product=' + product.id + '&variant=' + variant.id });
      } else {
        const signature = product.id + variant.id;
        if (this.cartAttempt?.signature !== signature) this.cartAttempt = { signature, key: social.keyFor('cart') };
        await catalog.addToCart(product.id, variant.id, this.cartAttempt.key);
        this.cartAttempt = null;
        wx.showToast({ title: '已加入购物车', icon: 'success' });
      }
    } catch (error) {
      if (error.status && error.status < 500) this.cartAttempt = null;
      wx.showToast({ title: error.status === 404 ? '商家咨询与购物车待服务更新。' : error.message, icon: 'none' });
    } finally { this.commerceBusy = false; }
  },
  back() {
    wx.navigateBack({ fail: () => wx.navigateTo({ url: '/pages/shop/index' }) });
  },
});
