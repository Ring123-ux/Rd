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
    const cottageUrl =
      WEBSITE_URL +
      "world.html" +
      (owner ? "?home=" + owner + (edit ? "&edit=1" : "") : "");
    const ticket = /^[A-Za-z0-9_-]{43}$/.test(options.ticket || "")
      ? options.ticket
      : "";
    this.setData({
      websiteUrl: cottage
        ? cottageUrl + (ticket ? "#ticket=" + ticket : "")
        : workbench
          ? WEBSITE_URL + "workbench.html"
          : WEBSITE_URL,
      safeUrl: cottage
        ? cottageUrl
        : workbench
          ? WEBSITE_URL + "workbench.html"
          : WEBSITE_URL,
      cottage,
      workbench,
      embedded: cottage || !workbench,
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
      data: this.data.safeUrl || this.data.websiteUrl,
      success: () => wx.showToast({ title: "网址已复制", icon: "none" }),
      fail: () => wx.showToast({ title: "可长按网址复制", icon: "none" }),
    });
  },
});
