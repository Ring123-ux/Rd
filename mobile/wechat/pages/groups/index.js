const social = require('../../services/social');

Page({
  data: { groups: [], error: '', loading: false },
  onLoad(query) {
    this.local = query.local === '1';
    this.api = social.forMode(this.local);
  },
  onShow() { this.refresh(); },
  onPullDownRefresh() { this.refresh().finally(() => wx.stopPullDownRefresh()); },
  async refresh() {
    if (this.data.loading) return;
    this.setData({ loading: true, error: '' });
    try {
      const result = await this.api.groups();
      this.setData({ groups: result.groups.map(group => ({ ...group, time: social.formatTime(group.created_at) })) });
    } catch (error) { this.setData({ error: error.message }); }
    finally { this.setData({ loading: false }); }
  },
  create() { social.navigate('/pages/group/index?local=' + Number(this.local)); },
  open(event) { social.navigate(social.groupChatUrl(event.currentTarget.dataset.id, this.local)); },
});
