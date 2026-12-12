const catalog = require('../../services/catalog');
const dollfit = require('../../services/dollfit');
const social = require('../../services/social');

const titles = { inbox: '购物消息', chat: '店铺咨询', cart: '购物车', orders: '我的订单' };
const idFormat = /^[a-f0-9]{32}$/;

Page({
  data: { view: 'inbox', rows: [], stores: [], query: '', next: null, text: '', card: null, error: '', busy: false, guest: false },
  onLoad(query) {
    const view = Object.prototype.hasOwnProperty.call(titles, query.view) ? query.view : 'inbox';
    this.id = idFormat.test(query.id) ? query.id : '';
    this.product = idFormat.test(query.product) ? query.product : '';
    this.variant = idFormat.test(query.variant) ? query.variant : '';
    this.setData({ view });
    wx.setNavigationBarTitle({ title: titles[view] });
  },
  onShow() {
    this.visible = true;
    this.refresh();
  },
  onHide() { this.stop(); },
  onUnload() { this.stop(); },
  stop() { this.visible = false; clearTimeout(this.timer); },
  onPullDownRefresh() { this.refresh().finally(() => wx.stopPullDownRefresh()); },
  async refresh(before) {
    if (this.loading) return;
    this.loading = true;
    clearTimeout(this.timer);
    if (!this.data.rows.length && !this.data.stores.length) this.setData({ busy: true });
    try {
      const state = await dollfit.bootstrap();
      if (!this.visible) return;
      if (this.viewer !== state.user?.id) {
        this.viewer = state.user?.id;
        this.setData({ rows: [], stores: [], card: null, text: '', next: null });
      }
      this.setData({ guest: !state.user, error: '' });
      if (!state.user) return;
      const view = this.data.view;
      if (view === 'cart') await this.renderCart(await catalog.cart());
      if (view === 'inbox') {
        this.threads = (await catalog.shoppingInbox()).rows;
        this.applySearch();
      }
      if (view === 'chat') {
        if (!this.id) throw Error('会话不存在。');
        const thread = await catalog.shoppingThread(this.id, before);
        if (!this.visible) return;
        wx.setNavigationBarTitle({ title: thread.name });
        const rows = await Promise.all(thread.rows.map(async item => ({
          ...item, time: social.formatTime(item.created), image: await catalog.photoUrl(item.card?.image),
        })));
        if (!this.visible) return;
        if (before) this.setData({ rows: rows.concat(this.data.rows), next: thread.next });
        else {
          this.setData({ rows, next: thread.next });
          if (rows.length) catalog.readShopping(this.id, rows[rows.length - 1].id).catch(() => {});
        }
        if (!this.loadedCard && this.product && this.variant) {
          this.loadedCard = true;
          const detail = await catalog.detail(this.product);
          const variant = detail.variants.find(value => value.id === this.variant);
          if (variant && this.visible) this.setData({ card: {
            product: detail.id, variant: variant.id, title: detail.title, label: variant.label,
            image: await catalog.photoUrl(detail.images[0]?.url),
          } });
        }
      }
    } catch (error) {
      if (!this.visible) return;
      if ([401, 403, 404].includes(error.status)) this.setData({ rows: [], stores: [], card: null, next: null, guest: error.status === 401 });
      this.setData({ error: error.message });
    } finally {
      this.loading = false;
      if (this.visible) {
        this.setData({ busy: false });
        if (['inbox', 'chat'].includes(this.data.view) && !this.data.guest) this.timer = setTimeout(() => this.refresh(), 6500);
      }
    }
  },
  async renderCart(result) {
    const groups = new Map();
    const rows = await Promise.all(result.rows.map(async row => ({ ...row, imageUrl: await catalog.photoUrl(row.image) })));
    for (const row of rows) {
      if (!groups.has(row.seller.id)) groups.set(row.seller.id, { ...row.seller, rows: [] });
      groups.get(row.seller.id).rows.push({
        ...row, key: row.product + row.variant, price: catalog.money(row.price_fen),
      });
    }
    if (this.visible) this.setData({ stores: [...groups.values()] });
  },
  async adjust(event) {
    if (this.changing) return;
    const { product, variant, quantity } = event.currentTarget.dataset;
    this.changing = true;
    try { await this.renderCart(await catalog.setCart(product, variant, quantity)); }
    catch (error) { this.setData({ error: error.message }); }
    finally { this.changing = false; }
  },
  search(event) { this.setData({ query: event.detail.value }); this.applySearch(); },
  applySearch() {
    const query = this.data.query.trim().toLowerCase();
    this.setData({ rows: (this.threads || []).filter(row => (row.name + ' ' + row.store + ' ' + row.snippet).toLowerCase().includes(query)) });
  },
  openChat(event) { wx.navigateTo({ url: '/pages/shopping/index?view=chat&id=' + event.currentTarget.dataset.id }); },
  openProduct(event) {
    const { product, variant } = event.currentTarget.dataset;
    wx.navigateTo({ url: catalog.productUrl(product, variant) });
  },
  more() { if (this.data.next) this.refresh(this.data.next); },
  input(event) { this.setData({ text: event.detail.value }); },
  removeCard() { this.setData({ card: null }); },
  async send() {
    if (this.sending) return;
    const text = this.data.text.trim(), card = this.data.card;
    if (!text && !card) return;
    const message = { id: this.id, text, product: card?.product || '', variant: card?.variant || '' };
    const signature = JSON.stringify(message);
    if (this.attempt?.signature !== signature) this.attempt = { signature, key: social.keyFor('store') };
    this.sending = true;
    try {
      await catalog.sendShopping(message, this.attempt.key);
      this.attempt = null;
      this.setData({ text: '', card: null });
      this.refresh();
    } catch (error) { this.setData({ error: error.message }); }
    finally { this.sending = false; }
  },
  login() { wx.navigateTo({ url: '/pages/profiles/index' }); },
  shop() { wx.navigateTo({ url: '/pages/shop/index' }); },
});
