const social = require('../../services/social');

Page({
  data: { groups: [], name: '', loading: false, searching: false, error: '' },

  onLoad(query) {
    this.local = query.local === '1';
    this.api = social.forMode(this.local);
  },

  onShow() { this.refresh(); },

  onPullDownRefresh() {
    this.refresh().finally(() => wx.stopPullDownRefresh());
  },

  async refresh() {
    if (this.data.loading) return;
    this.setData({ loading: true, error: '' });
    try {
      const data = await this.api.contacts();
      this.setData({ groups: [
        { title: '好友申请', empty: '暂无待处理的好友申请。', people: data.requests.map(social.displayUser) },
        { title: '我的好友', empty: '还没有好友。', people: data.friends.map(social.displayUser) },
        { title: '黑名单', empty: '黑名单为空。', people: data.blocked.map(social.displayUser) },
      ] });
    } catch (error) {
      this.setData({ error: error.message });
    } finally {
      this.setData({ loading: false });
    }
  },

  input(event) { this.setData({ name: event.detail.value, error: '' }); },

  async search() {
    const name = this.data.name.trim();
    if (!name || this.data.searching) return;
    this.setData({ searching: true, error: '' });
    try {
      const { user } = await this.api.findUser(name);
      this.navigate(user.id);
    } catch (error) {
      this.setData({ error: error.message });
    } finally {
      this.setData({ searching: false });
    }
  },

  openMember(event) { this.navigate(event.currentTarget.dataset.peer); },

  navigate(peer) { social.navigate(social.memberUrl(peer, this.local)); },
});
