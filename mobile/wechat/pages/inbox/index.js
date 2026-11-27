const social = require('../../services/social');

Page({
  data: { rows: [], name: '', error: '', listError: '', searching: false },

  onLoad(query) {
    this.avatarCache = new Map();
    this.local = query.local === '1';
    this.api = social.forMode(this.local);
  },

  onShow() {
    this.active = true;
    this.refresh();
  },

  onHide() { this.stop(); },
  onUnload() { this.stop(); },

  stop() {
    this.active = false;
    clearTimeout(this.timer);
  },

  onPullDownRefresh() {
    this.refresh().finally(() => wx.stopPullDownRefresh());
  },

  async refresh() {
    if (this.loading) return;
    clearTimeout(this.timer);
    this.loading = true;
    try {
      const { conversations } = await this.api.conversations();
      if (!this.active) return;
      const rows = await Promise.all(conversations.map(async row => {
        let avatarSrc = this.avatarCache.get(row.avatar) || '';
        if (row.avatar && !avatarSrc) {
          try { avatarSrc = await this.api.photo(row.avatar); this.avatarCache.set(row.avatar, avatarSrc); }
          catch (_) {}
        }
        return { ...social.displayUser(row), avatarSrc, time: social.formatTime(row.created_at) };
      }));
      if (this.active) this.setData({
        rows,
        listError: '',
      });
    } catch (error) {
      if (this.active) this.setData({ listError: error.message });
    } finally {
      this.loading = false;
      if (this.active) this.timer = setTimeout(() => this.refresh(), 6000);
    }
  },

  openGroups() { social.navigate('/pages/groups/index?local=' + Number(this.local)); },

  input(event) {
    this.setData({ name: event.detail.value, error: '' });
  },

  async search() {
    const name = this.data.name.trim();
    if (!name || this.data.searching) return;
    this.setData({ searching: true, error: '' });
    try {
      const { user } = await this.api.findUser(name);
      wx.navigateTo({ url: social.chatUrl(user.id, this.local) });
    } catch (error) {
      this.setData({ error: error.message });
    } finally {
      this.setData({ searching: false });
    }
  },

  open(event) {
    wx.navigateTo({ url: social.chatUrl(event.currentTarget.dataset.peer, this.local) });
  },

  openMember(event) {
    social.navigate(social.memberUrl(event.currentTarget.dataset.peer, this.local));
  },
});
