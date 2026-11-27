const api = require('../../services/dollfit');
const { describeDesign, isRecordId } = require('../../services/designs');

Page({
  data: {
    profileName: '',
    designs: [],
    ready: false,
    loading: false,
    error: '',
  },

  onLoad(options) {
    this.profileId = options.id;
    this.coverCache = new Map();
  },

  onShow() {
    this.active = true;
    this.refresh();
  },

  onHide() { this.active = false; clearTimeout(this.poll); },
  onUnload() { this.active = false; clearTimeout(this.poll); },

  async refresh() {
    if (this.data.loading) return;
    if (!isRecordId(this.profileId)) {
      this.setData({ error: '请从娃娃档案打开衣柜。' });
      return;
    }

    this.setData({ loading: true, error: '' });
    try {
      const profile = await api.getProfile(this.profileId);
      this.setData({
        profileName: profile.name,
        designs: (profile.designs || []).map(job => ({ ...describeDesign(job),
          coverPath: job.cover_url || job.images?.front || '',
          coverSrc: this.coverCache.get(job.cover_url || job.images?.front) || '' })),
        ready: true,
      });
      this.loadCovers();
      clearTimeout(this.poll);
      if (this.active && (profile.designs || []).some(job => ['queued','running'].includes(job.status))) {
        this.poll = setTimeout(() => this.refresh(), 5000);
      }
    } catch (error) {
      const update = { error: error.message };
      if (error.status === 401 || error.status === 404) {
        Object.assign(update, { profileName: '', designs: [], ready: false });
      }
      this.setData(update);
    } finally {
      this.setData({ loading: false });
    }
  },

  async loadCovers() {
    await Promise.all(this.data.designs.map(async design => {
      if (!design.coverPath || design.coverSrc) return;
      try {
        const src = this.coverCache.get(design.coverPath) || await api.downloadCover(design.coverPath);
        this.coverCache.set(design.coverPath, src);
        if (!this.active) return;
        const index = this.data.designs.findIndex(item => item.id === design.id);
        if (index >= 0) this.setData({ ['designs[' + index + '].coverSrc']: src });
      } catch (_) {}
    }));
  },

  importViews() { wx.navigateTo({ url: '/pages/import/index?id=' + this.profileId }); },

  openDesign(event) {
    const id = event.currentTarget.dataset.id;
    if (!isRecordId(id)) return;
    wx.navigateTo({ url: '/pages/outfit/index?id=' + encodeURIComponent(id) });
  },

  startDesign() {
    if (!this.data.ready) return;
    wx.navigateTo({ url: '/pages/design/index?id=' + encodeURIComponent(this.profileId) });
  },
});
