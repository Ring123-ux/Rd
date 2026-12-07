const { WEBSITE_URL } = require("../../services/dollfit");

Page({
  data: {
    websiteUrl: WEBSITE_URL,
    workbench: false,
    embedded: false,
    loadFailed: false,
  },

  onLoad(options) {
    const workbench = options.entry === "workbench";
    const cottage = ["cottage", "home"].includes(options.entry);
    const owner = /^[a-f0-9]{32}$/.test(options.owner || "")
      ? options.owner
      : "";
    const edit = options.edit === "1";
    if (cottage) {
      if (owner) wx.setStorageSync("dollfit-town-open-home",{owner,edit});
      wx.switchTab({url:"/pages/world/index",fail:()=>wx.redirectTo({url:"/pages/world/index"})});
      return;
    }
    const url = workbench ? WEBSITE_URL + "workbench.html" : WEBSITE_URL;
    this.setData({ websiteUrl: url, safeUrl: url, cottage: false, workbench, embedded: !workbench });
  },

  showLoadError() {
    this.setData({ embedded: false, loadFailed: true });
  },

  openEmbedded() {
    this.setData({ embedded: true, loadFailed: false });
  },

  copyWebsite() {
    wx.setClipboardData({
      data: this.data.safeUrl || this.data.websiteUrl,
      success: () => wx.showToast({ title: "网址已复制", icon: "none" }),
      fail: () => wx.showToast({ title: "可长按网址复制", icon: "none" }),
    });
  },
});
