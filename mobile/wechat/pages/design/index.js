const api = require('../../services/dollfit');
const { choosePhoto, readPhoto } = require('../../services/photos');
const { isRecordId } = require('../../services/designs');

const QUALITIES = ['low', 'medium', 'high'];

Page({
  data: {
    validProfile: false,
    name: '',
    prompt: '',
    qualities: ['快速', '均衡', '精细'],
    qualityIndex: 2,
    references: [],
    choosing: false,
    submitting: false,
    resultId: '',
    uncertain: false,
    error: '',
  },

  onLoad(options) {
    this.profileId = options.id;
    const validProfile = isRecordId(this.profileId);
    this.setData({
      validProfile,
      error: validProfile ? '' : '请从娃娃档案打开试穿。',
    });
  },

  editField(event) {
    this.setData({ [event.currentTarget.dataset.field]: event.detail.value });
  },

  selectQuality(event) {
    this.setData({ qualityIndex: Number(event.detail.value) });
  },

  async addReference() {
    if (this.data.choosing || this.data.submitting || this.data.uncertain || this.data.references.length >= 3) return;
    this.setData({ choosing: true, error: '' });
    try {
      const photo = await choosePhoto();
      if (photo && !this.data.references.some((item) => item.path === photo.path)) {
        this.setData({ references: this.data.references.concat(photo) });
      }
    } catch (error) {
      this.setData({ error: error.message });
    } finally {
      this.setData({ choosing: false });
    }
  },

  removeReference(event) {
    if (this.data.submitting || this.data.choosing || this.data.uncertain) return;
    const index = event.currentTarget.dataset.index;
    this.setData({ references: this.data.references.filter((_, position) => position !== index) });
  },

  async submit() {
    const { name, prompt, qualityIndex, references, submitting, choosing, resultId, validProfile } = this.data;
    if (submitting || choosing || resultId || !validProfile) return;
    const description = prompt.trim();
    if (!description) {
      this.setData({ error: '请先填写服装描述。' });
      return;
    }

    this.setData({ submitting: true, error: '' });
    let sending = false;
    try {
      const files = await Promise.all(references.map(readPhoto));
      const quality = QUALITIES[qualityIndex];
      const outfitName = name.trim();
      const draft = JSON.stringify([outfitName, description, quality, references.map((photo) => photo.path)]);
      if (this.lastDraft !== draft) {
        this.lastDraft = draft;
        this.requestId = 'design-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
      }
      sending = true;
      const job = await api.submitDesign({
        profile_id: this.profileId,
        outfit_name: outfitName,
        prompt: description,
        quality,
        references: files,
        new_outfit: true,
        auto_3d: false,
      }, this.requestId);
      if (!isRecordId(job.id)) throw new Error('网站未返回有效的试穿任务。');
      this.setData({ uncertain: false, resultId: job.id });
      this.openResult();
    } catch (error) {
      const uncertain = this.data.uncertain || (sending && (!error.status || error.status >= 500));
      this.setData({
        uncertain,
        error: uncertain ? error.message + ' 提交结果待确认，可先到衣柜查看。' : error.message,
      });
    } finally {
      this.setData({ submitting: false });
    }
  },

  openResult() {
    if (!this.data.resultId) return;
    wx.redirectTo({ url: '/pages/outfit/index?id=' + encodeURIComponent(this.data.resultId) });
  },

  openWardrobe() {
    if (!this.data.validProfile) return;
    wx.navigateTo({ url: '/pages/wardrobe/index?id=' + encodeURIComponent(this.profileId) });
  },
});
