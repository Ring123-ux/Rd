const api = require('../../services/dollfit');
const { PHOTO_VIEWS } = require('../../services/photos');
const { describeDesign, isRecordId } = require('../../services/designs');

Page({
  data: { design: null, photos: [], loading: false, downloading: '', error: '', previewError: '', storedModel: false },
  onLoad(options) { this.designId = options.id; this.previewFiles = new Map(); },
  onShow() { this.visible = true; this.refresh(); },
  onHide() { this.visible = false; },
  onUnload() { this.visible = false; },
  async refresh() {
    if (this.data.loading || !this.visible) return;
    if (!isRecordId(this.designId)) return this.setData({ error: '穿搭编号无效，请从衣柜打开。' });
    this.setData({ loading: true, error: '' });
    try {
      const job = await api.getDesign(this.designId);
      if (!this.visible) return;
      const photos = PHOTO_VIEWS.filter(v => job.images?.[v.key]).map(v => ({ ...v, path: job.images[v.key] }));
      this.setData({ design: describeDesign(job), photos, storedModel: Boolean(job.tripo?.model_url) });
    } catch (error) {
      if (this.visible) this.setData({ error: error.message, design: null, photos: [], storedModel: false });
    } finally { this.setData({ loading: false }); }
  },
  shareLook() { wx.navigateTo({ url: '/pages/discover/index?section=looks&action=look&job=' + this.designId }); },
  customBrief() { wx.navigateTo({ url: '/pages/discover/index?section=makers&job=' + this.designId }); },
  openModel() {
    if (this.data.storedModel) wx.navigateTo({ url: '/pages/model/index?id=' + encodeURIComponent(this.designId) });
  },
  async previewPhoto(event) {
    if (this.data.downloading) return;
    const photo = this.data.photos.find(v => v.key === event.currentTarget.dataset.view);
    if (!photo) return;
    this.setData({ downloading: photo.key, previewError: '' });
    try {
      const file = this.previewFiles.get(photo.path) || await api.downloadTrialImage(photo.path);
      this.previewFiles.set(photo.path, file);
      if (this.visible) wx.previewImage({ current: file, urls: [file] });
    } catch (error) { if (this.visible) this.setData({ previewError: error.message }); }
    finally { this.setData({ downloading: '' }); }
  },
});
