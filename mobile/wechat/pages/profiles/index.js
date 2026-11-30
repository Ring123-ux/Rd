const api = require("../../services/dollfit");

Page({
  data: {
    account: null,
    profiles: [],
    initialized: false,
    busy: false,
    register: false,
    error: "",
    testEntry: false,
    advanced: false,
  },

  onShow() {
    this.refresh();
  },

  showAccount(state) {
    this.setData({
      account: state.user || null,
      profiles:
        state.user && Array.isArray(state.profiles) ? state.profiles : [],
      initialized: true,
      testEntry: Boolean(state.test_entry),
    });
  },

  async refresh() {
    if (this.data.busy) return;
    this.setData({ busy: true, error: "" });
    try {
      this.showAccount(await api.bootstrap());
    } catch (error) {
      this.setData({ error: error.message });
    } finally {
      this.setData({ busy: false });
    }
  },

  switchMode() {
    if (this.data.busy) return;
    this.setData({ register: !this.data.register, error: "" });
  },
  toggleAdvanced() {
    this.setData({ advanced: !this.data.advanced, error: "" });
  },
  async submitTest(event) {
    if (this.data.busy) return;
    const nickname = (event.detail.value.nickname || "").trim();
    if (!nickname) return this.setData({ error: "请输入昵称。" });
    this.setData({ busy: true, error: "" });
    try {
      this.showAccount(await api.enterTest(nickname));
    } catch (e) {
      this.setData({ error: e.message });
    } finally {
      this.setData({ busy: false });
    }
  },

  async submitAccount(event) {
    if (this.data.busy) return;
    const values = event.detail.value;
    const username = (values.username || "").trim();
    const form = { username, password: values.password };
    if (!username || !form.password) {
      this.setData({ error: "请填写用户名和密码。" });
      return;
    }
    if (this.data.register) {
      form.invite_code = (values.invite_code || "").trim();
      if (!form.invite_code) {
        this.setData({ error: "请填写邀请码。" });
        return;
      }
    }

    this.setData({ busy: true, error: "" });
    try {
      this.showAccount(await api.authenticate(this.data.register, form));
      this.setData({ register: false });
    } catch (error) {
      this.setData({ error: error.message });
    } finally {
      this.setData({ busy: false });
    }
  },

  async logout() {
    if (this.data.busy) return;
    this.setData({ busy: true, error: "" });
    try {
      await api.logout();
      this.showAccount(await api.bootstrap());
    } catch (error) {
      this.setData({ error: error.message });
    } finally {
      this.setData({ busy: false });
    }
  },

  openProfile(event) {
    const profileId = event.currentTarget.dataset.id;
    wx.navigateTo({
      url: "/pages/profile/index?id=" + encodeURIComponent(profileId),
    });
  },

  createProfile() {
    wx.navigateTo({ url: "/pages/profile-form/index" });
  },
});
