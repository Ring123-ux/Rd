const api = require('../../services/dollfit');
const { PHOTO_VIEWS, choosePhoto, readPhoto } = require('../../services/photos');

const GENDER_KEYS = ['female', 'male'];

Page({
  data: {
    name: '',
    height: '',
    genderIndex: 0,
    genders: ['女体', '男体'],
    notes: '',
    photoSlots: [],
    measurements: [],
    expanded: false,
    loading: true,
    ready: false,
    choosing: false,
    saving: false,
    error: '',
  },

  onLoad(options) {
    this.profileId = options.id || '';
    this.selectedPhotos = {};
    wx.setNavigationBarTitle({ title: this.profileId ? '编辑娃娃档案' : '新建娃娃档案' });
    this.loadForm();
  },

  async loadForm() {
    this.setData({ loading: true, error: '' });
    try {
      if (!api.hasSession()) await api.bootstrap();
      if (!api.hasSession()) throw new Error('请返回我的档案登录后继续。');

      const profile = this.profileId ? await api.getProfile(this.profileId) : null;
      const manual = profile?.manual_measurements_cm || {};
      this.setData({
        name: profile?.name || '',
        height: profile ? String(profile.height_cm) : '',
        genderIndex: profile?.gender === 'male' ? 1 : 0,
        notes: profile?.notes || '',
        photoSlots: PHOTO_VIEWS.map((view) => ({
          ...view,
          saved: !!profile?.views.includes(view.key),
          path: '',
        })),
        measurements: api.getMeasurementFields().map((field) => ({
          ...field,
          value: manual[field.key] === undefined ? '' : String(manual[field.key]),
        })),
        ready: true,
      });
    } catch (error) {
      this.setData({ error: error.message });
    } finally {
      this.setData({ loading: false });
    }
  },

  editField(event) {
    this.setData({ [event.currentTarget.dataset.field]: event.detail.value });
  },

  selectGender(event) {
    this.setData({ genderIndex: Number(event.detail.value) });
  },

  toggleMeasurements() {
    this.setData({ expanded: !this.data.expanded });
  },

  editMeasurement(event) {
    const index = event.currentTarget.dataset.index;
    this.setData({ ['measurements[' + index + '].value']: event.detail.value });
  },

  async selectPhoto(event) {
    if (this.data.choosing || this.data.saving) return;
    const index = event.currentTarget.dataset.index;
    const slot = this.data.photoSlots[index];
    this.setData({ choosing: true, error: '' });
    try {
      const selected = await choosePhoto();
      if (!selected) return;
      this.selectedPhotos[slot.key] = selected;
      this.setData({ ['photoSlots[' + index + '].path']: selected.path });
    } catch (error) {
      this.setData({ error: slot.label + '：' + error.message });
    } finally {
      this.setData({ choosing: false });
    }
  },

  async save() {
    if (this.data.saving || this.data.choosing) return;
    const height = Number(this.data.height);
    if (!Number.isFinite(height) || height <= 0 || height > 300) {
      this.setData({ error: '请填写大于 0 且不超过 300 cm 的身高。' });
      return;
    }
    if (!this.profileId && (!this.selectedPhotos.front || !this.selectedPhotos.left)) {
      this.setData({ error: '请上传正面和左侧面照片。' });
      return;
    }

    const manual = {};
    for (const field of this.data.measurements) {
      if (field.value === '') continue;
      const value = Number(field.value);
      if (!Number.isFinite(value) || value <= 0 || value > 300) {
        this.setData({ expanded: true, error: field.name + '须大于 0 且不超过 300 cm。' });
        return;
      }
      manual[field.key] = value;
    }

    this.setData({ saving: true, error: '' });
    try {
      const views = {};
      for (const view of Object.keys(this.selectedPhotos)) {
        views[view] = await readPhoto(this.selectedPhotos[view]);
      }
      await api.saveProfile({
        profile_id: this.profileId || null,
        name: this.data.name.trim() || '我的娃娃',
        height_cm: height,
        gender: GENDER_KEYS[this.data.genderIndex],
        notes: this.data.notes,
        manual_measurements_cm: manual,
        views,
      });
      wx.showToast({ title: '档案已保存', icon: 'success' });
      wx.navigateBack({ fail: () => wx.reLaunch({ url: '/pages/profiles/index' }) });
    } catch (error) {
      this.setData({ saving: false, error: error.message });
    }
  },
});
