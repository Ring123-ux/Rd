Page({
  openWorld() { wx.navigateTo({ url: '/pages/world/index' }); },
  openProfiles() {
    wx.navigateTo({ url: '/pages/profiles/index' });
  },

  openDiscover() {wx.navigateTo({url:'/pages/discover/index'});},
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
