const api = require('../../services/dollfit');
const { choosePhoto, readPhoto, PHOTO_VIEWS } = require('../../services/photos');
const { keyFor } = require('../../services/social');
const { isRecordId } = require('../../services/designs');

Page({
  data: { views: PHOTO_VIEWS.map(view => ({ ...view, path: '' })), choosing: false, busy: false, error: '' },
  onLoad(query) { this.profileId = query.id; this.files = {}; },
  async choose(event) {
    if (this.data.busy || this.data.choosing) return;
    const key = event.currentTarget.dataset.key;
    this.setData({ choosing: true, error: '' });
    try {
      const file = await choosePhoto();
      if (!file) return;
      this.files[key] = file;
      this.attempt = null;
      this.setData({ views: this.data.views.map(view => view.key === key ? { ...view, path: file.path } : view) });
    } catch (error) { this.setData({ error: error.message }); }
    finally { this.setData({ choosing: false }); }
  },
  async submit() {
    if (this.data.busy || this.data.choosing) return;
    if (!isRecordId(this.profileId) || PHOTO_VIEWS.some(view => !this.files[view.key])) {
      this.setData({ error: '请选择同一套衣服的正面、左侧面、背面和右侧面。' });
      return;
    }
    this.setData({ busy: true, error: '' });
    try {
      if (!this.attempt) {
        const views = {};
        for (const view of PHOTO_VIEWS) views[view.key] = await readPhoto(this.files[view.key]);
        this.attempt = { key: keyFor('import'), views };
      }
      const job = await api.importDesign(this.profileId, this.attempt.views, this.attempt.key);
      wx.redirectTo({ url: '/pages/outfit/index?id=' + job.id });
    } catch (error) { this.setData({ error: error.message }); }
    finally { this.setData({ busy: false }); }
  },
});
