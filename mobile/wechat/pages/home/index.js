Page({
  openProfiles() {
    wx.navigateTo({ url: '/pages/profiles/index' });
  },

  openCommunity() {
    wx.navigateTo({ url: '/pages/community/index' });
  },

  openLocalModel() {
    wx.navigateTo({ url: '/pages/model/index' });
  },

  openWebsite() {
    wx.navigateTo({ url: '/pages/website/index' });
  },
});
