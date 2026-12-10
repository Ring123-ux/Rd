const api = require('../../services/dollfit');
const { selectDoll } = require('../../services/active-doll');

Page({
  data: {
    account: null,
    profiles: [],
    initialized: false,
    busy: false,
    register: false,
    invitationRequired: true,
    error: '',
  },

  onShow() {
    this.refresh();
  },

  showAccount(state) {
    this.setData({
      account: state.user || null,
      profiles: state.user && Array.isArray(state.profiles) ? state.profiles : [],
      invitationRequired: state.invitation_required !== false,
      initialized: true,
    });
  },

  async refresh() {
    if (this.data.busy) return;
    this.setData({ busy: true, error: '' });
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
    this.setData({ register: !this.data.register, error: '' });
  },

  async submitAccount(event) {
    if (this.data.busy) return;
    const values = event.detail.value;
    const username = (values.username || '').trim();
    const form = { username, password: values.password };
    if (!username || !form.password) {
      this.setData({ error: '请填写用户名和密码。' });
      return;
    }
    if (this.data.register && this.data.invitationRequired) {
      form.invite_code = (values.invite_code || '').trim();
      if (!form.invite_code) {
        this.setData({ error: '请填写邀请码。' });
        return;
      }
    } else if (this.data.register) {
      const length = Array.from(form.password).length;
      if (length < 6 || length > 10) {
        this.setData({ error: '密码需6至10个字符。' });
        return;
      }
    }

    this.setData({ busy: true, error: '' });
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
    this.setData({ busy: true, error: '' });
    try {
      await api.logout();
      this.showAccount({ invitation_required: this.data.invitationRequired });
    } catch (error) {
      this.setData({ error: error.message });
    } finally {
      this.setData({ busy: false });
    }
  },

  openProfile(event) {
    const profileId = event.currentTarget.dataset.id;
    selectDoll({ user: this.data.account, profiles: this.data.profiles }, profileId);
    wx.navigateTo({ url: '/pages/profile/index?id=' + encodeURIComponent(profileId) });
  },

  createProfile() {
    wx.navigateTo({ url: '/pages/profile-form/index' });
  },
});
