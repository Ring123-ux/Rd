const { WEBSITE_URL } = require('../../services/dollfit');

Page({
  data: {
    websiteUrl: WEBSITE_URL,
    workbench: false,
    embedded: false,
    loadFailed: false,
  },

  onLoad(options) {
    const workbench = options.entry === 'workbench';
    this.setData({
      websiteUrl: workbench ? WEBSITE_URL + 'workbench.html' : WEBSITE_URL,
      workbench,
      embedded: !workbench,
    });
  },

  showLoadError() {
    this.setData({ embedded: false, loadFailed: true });
  },

  openEmbedded() {
    this.setData({ embedded: true, loadFailed: false });
  },

  copyWebsite() {
    wx.setClipboardData({
      data: this.data.websiteUrl,
      success: () => wx.showToast({ title: '网址已复制', icon: 'none' }),
      fail: () => wx.showToast({ title: '可长按网址复制', icon: 'none' }),
    });
  },
});
