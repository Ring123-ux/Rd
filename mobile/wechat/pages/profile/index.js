const api = require('../../services/dollfit');
const { PHOTO_VIEWS } = require('../../services/photos');

Page({
  data: {
    profile: null,
    views: '',
    manual: [],
    estimates: [],
    loading: false,
    measuring: false,
    running: false,
    error: '',
  },

  onLoad(options) {
    this.profileId = options.id;
    this.refreshVersion = 0;
  },

  onShow() {
    this.visible = true;
    this.refresh();
  },

  onHide() {
    this.stopRefresh();
  },

  onUnload() {
    this.stopRefresh();
  },

  stopRefresh() {
    this.visible = false;
    this.refreshVersion += 1;
    clearTimeout(this.poll);
  },

  async refresh(quiet = false) {
    clearTimeout(this.poll);
    const version = ++this.refreshVersion;
    if (!quiet) this.setData({ loading: true, error: '' });
    try {
      if (!this.profileId) throw new Error('档案编号缺失。');
      const profile = await api.getProfile(this.profileId);
      if (!this.visible || version !== this.refreshVersion) return;

      const values = profile.manual_measurements_cm || {};
      const manual = api.getMeasurementFields()
        .filter(({ key }) => Object.prototype.hasOwnProperty.call(values, key))
        .map(({ key, name }) => ({ name, value: values[key] }));
      const estimates = (profile.measurement?.rows || [])
        .map((row) => ({ name: row.name, value: Number(row.value).toFixed(2) }));
      const views = PHOTO_VIEWS.filter((view) => profile.views.includes(view.key)).map((view) => view.label);
      const running = profile.measurement?.status === 'running';

      this.setData({
        profile,
        views: views.join('、'),
        manual,
        estimates,
        error: '',
        running,
      });
      if (running) this.poll = setTimeout(() => this.refresh(true), 4000);
    } catch (error) {
      if (!this.visible || version !== this.refreshVersion) return;
      const update = { error: error.message };
      if (error.status === 401 || error.status === 404) {
        Object.assign(update, { profile: null, manual: [], estimates: [], views: '', running: false });
      }
      this.setData(update);
    } finally {
      if (this.visible && version === this.refreshVersion) this.setData({ loading: false });
    }
  },

  refreshNow() {
    this.refresh();
  },

  edit() {
    wx.navigateTo({ url: '/pages/profile-form/index?id=' + encodeURIComponent(this.profileId) });
  },

  startDesign() {
    if (!this.data.profile) return;
    wx.navigateTo({ url: '/pages/design/index?id=' + encodeURIComponent(this.profileId) });
  },

  publicCard() {wx.navigateTo({url:'/pages/discover/index?action=doll&profile='+this.profileId});},
  openWardrobe() {
    if (!this.data.profile) return;
    wx.navigateTo({ url: '/pages/wardrobe/index?id=' + encodeURIComponent(this.profileId) });
  },

  async exportTailoring() {
    if (!this.data.profile || this.data.exporting) return;
    this.setData({ exporting: true, error: '' });
    try {
      const path = await api.downloadTailoring(this.profileId);
      if (typeof wx.shareFileMessage === 'function') {
        await new Promise((resolve, reject) => wx.shareFileMessage({
          filePath: path, fileName: this.data.profile.name + '-定制尺寸.txt', success: resolve,
          fail: error => /cancel/i.test(error.errMsg || '') ? resolve() : reject(new Error('文件分享失败，请重试。')),
        }));
      } else {
        const text = await new Promise((resolve, reject) => wx.getFileSystemManager().readFile({
          filePath: path, encoding: 'utf8', success: result => resolve(result.data), fail: reject,
        }));
        wx.setClipboardData({ data: text });
      }
    } catch (error) { this.setData({ error: error.message }); }
    finally { this.setData({ exporting: false }); }
  },

  async measure() {
    if (this.data.running || this.data.measuring || this.data.loading) return;
    this.setData({ measuring: true, error: '' });
    try {
      await api.startMeasurement(this.profileId);
      if (this.visible) await this.refresh();
    } catch (error) {
      if (this.visible && error.status === 401) await this.refresh();
      else if (this.visible) this.setData({ error: error.message });
    } finally {
      this.setData({ measuring: false });
    }
  },
});
