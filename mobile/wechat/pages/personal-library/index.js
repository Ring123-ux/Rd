const social = require('../../services/social');
const catalog = require('../../services/catalog');

Page({
  data: { collection: 'saved', kind: 'product', rows: [], next: null, busy: false, error: '' },
  onLoad(query) {
    this.api = social.forMode(false);
    const collection = query.collection === 'history' ? 'history' : 'saved';
    this.setData({ collection });
    wx.setNavigationBarTitle({ title: collection === 'history' ? '浏览记录' : '我的收藏' });
  },
  onShow() { this.load(); },
  onUnload() { this.sequence = (this.sequence || 0) + 1; },
  async load(offset = 0) {
    if (typeof offset !== 'number') offset = 0;
    const sequence = (this.sequence || 0) + 1;
    this.sequence = sequence;
    const { collection, kind } = this.data;
    this.setData({ busy: true, error: '', ...(offset ? {} : { rows: [], next: null }) });
    try {
      const state = await this.api.bootstrap();
      if (!state.user) throw new Error('登录后查看自己的记录。');
      if (!state.features?.personal_library) throw new Error('收藏和浏览记录待网站更新后开放。');
      const result = await this.api.library(collection, kind, offset);
      const rows = await Promise.all(result.rows.map(async row => ({
        ...row, image: !row.cover ? '' : kind === 'product' ? await catalog.photoUrl(row.cover) : await this.api.photo(row.cover).catch(() => ''),
        time: social.formatTime(row.updated),
      })));
      if (sequence === this.sequence) this.setData({ rows: offset ? this.data.rows.concat(rows) : rows, next: result.next });
    } catch (error) {
      if (sequence === this.sequence) this.setData({ error: error.message });
    } finally {
      if (sequence === this.sequence) this.setData({ busy: false });
    }
  },
  choose(event) {
    const kind = event.currentTarget.dataset.kind;
    if (kind === 'looks') return social.navigate('/pages/discover/index?section=looks&saved=1');
    if (kind !== this.data.kind) {
      this.setData({ kind });
      this.load();
    }
  },
  more() { if (!this.data.busy && this.data.next) this.load(this.data.next); },
  open(event) {
    const row = this.data.rows.find(item => item.id === event.currentTarget.dataset.id);
    if (!row || row.unavailable) return;
    social.navigate(this.data.kind === 'product' ? catalog.productUrl(row.id) : social.postUrl(row.id, row.author_id));
  },
  async remove(event) {
    const { id } = event.currentTarget.dataset;
    const kind = this.data.kind;
    if (this.data.busy) return;
    this.setData({ busy: true });
    try {
      await this.api.saveItem(kind, id, false);
      if (kind === this.data.kind) await this.load();
    } catch (error) {
      if (kind === this.data.kind) this.setData({ busy: false, error: error.message });
    }
  },
  clear() {
    const kind = this.data.kind;
    if (this.data.busy || !this.data.rows.length) return;
    wx.showModal({
      title: '清空浏览记录',
      content: '清空' + (kind === 'product' ? '商品' : '动态') + '浏览记录？',
      success: async ({ confirm }) => {
        if (!confirm) return;
        if (kind === this.data.kind) this.setData({ busy: true });
        try {
          await this.api.clearHistory(kind);
          if (kind === this.data.kind) await this.load();
        } catch (error) {
          if (kind === this.data.kind) this.setData({ busy: false, error: error.message });
        }
      },
    });
  },
});
