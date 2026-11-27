const api = require('../../services/dollfit');
const { PHOTO_VIEWS } = require('../../services/photos');
const { describeDesign, isGenerating, isRecordId } = require('../../services/designs');
const { describeModel } = require('../../services/models');

Page({
  data: {
    design: null,
    photos: [],
    generating: false,
    loading: false,
    downloading: '',
    error: '',
    previewError: '',
    model: null,
    askingForModel: false,
    taskNumber: '',
    modelError: '',
    qualityLabels: [],
    modelQuality: 0,
  },

  onLoad(options) {
    this.designId = options.id;
    this.loadVersion = 0;
    this.previewFiles = new Map();
    this.faceCounts = api.getModelFaceCounts();
    const labels = { 500000: '快速', 1000000: '均衡', 1500000: '精细' };
    this.setData({
      qualityLabels: this.faceCounts.map((count) => labels[count] || count + ' 面'),
      modelQuality: Math.max(0, this.faceCounts.length - 1),
    });
  },

  onShow() {
    this.visible = true;
    this.setData({ loading: false });
    this.refresh();
  },

  onHide() {
    this.pause();
  },

  onUnload() {
    this.unloaded = true;
    this.pause();
  },

  pause() {
    this.visible = false;
    this.loadVersion += 1;
    clearTimeout(this.poll);
  },

  async refresh() {
    if (this.data.loading || this.data.askingForModel || !this.visible) return;
    if (!isRecordId(this.designId)) {
      this.setData({ error: '试穿任务编号无效，请从衣柜打开。' });
      return;
    }

    clearTimeout(this.poll);
    const version = ++this.loadVersion;
    this.setData({ loading: true });
    try {
      if (!this.faceCounts.length) {
        await api.bootstrap();
        this.faceCounts = api.getModelFaceCounts();
        const labels = { 500000: '快速', 1000000: '均衡', 1500000: '精细' };
        this.setData({ qualityLabels: this.faceCounts.map(count => labels[count] || count + ' 面'),
          modelQuality: Math.max(0, this.faceCounts.length - 1) });
      }
      const job = await api.getDesign(this.designId);
      if (!this.visible || version !== this.loadVersion) return;

      const images = job.images || {};
      const views = job.view_status || {};
      const errors = job.errors || {};
      const generating = isGenerating(job.status);
      const photos = PHOTO_VIEWS.filter(({ key }) => key in views || key in images).map(({ key, label }) => {
        const path = images[key] || '';
        const error = errors[key] || '';
        let status = '未生成';
        if (path) status = '已生成';
        else if (error || views[key] === 'failed') status = '生成失败';
        else if (generating) status = '等待出图';
        return { key, label, path, status, error };
      });

      this.job = job;
      this.setData({ design: describeDesign(job), photos, generating, retryable: ['failed','partial_failure'].includes(job.status), model: describeModel(job), error: '' });
    } catch (error) {
      if (!this.visible || version !== this.loadVersion) return;
      const update = { error: error.message };
      if (error.status === 401 || error.status === 404) {
        Object.assign(update, { design: null, photos: [], generating: false, model: null });
        this.job = null;
        this.previewFiles.clear();
      }
      this.setData(update);
    } finally {
      if (this.visible && version === this.loadVersion) {
        this.setData({ loading: false });
        if (this.data.generating || this.data.model?.active) this.poll = setTimeout(() => this.refresh(), 5000);
      }
    }
  },

  changeModelQuality(event) {
    this.setData({ modelQuality: Number(event.detail.value) });
  },

  enterTaskNumber(event) {
    this.setData({ taskNumber: event.detail.value });
  },

  shareLook() {wx.navigateTo({url:'/pages/discover/index?section=looks&action=look&job='+this.designId});},
  customBrief() {if(this.data.design)wx.navigateTo({url:'/pages/discover/index?section=makers&profile='+(this.data.design.profile_id||'')+'&job='+this.designId});},
  openModel() {
    if (!this.data.model?.path) return;
    wx.navigateTo({ url: '/pages/model/index?id=' + encodeURIComponent(this.designId) });
  },

  async startModel() {
    const { model, taskNumber, modelQuality, askingForModel, loading } = this.data;
    if (!model?.action || askingForModel || loading || !this.job) return;
    const input = { job_id: this.designId };
    if (model.uncertain) {
      input.task_id = taskNumber.trim();
      if (!input.task_id) {
        this.setData({ modelError: '请填写服务商后台这次任务的编号。' });
        return;
      }
    }
    const faceCount = this.faceCounts[modelQuality];
    if (model.newTask && faceCount) input.face_count = faceCount;

    clearTimeout(this.poll);
    this.requestId ||= 'model-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
    this.setData({ askingForModel: true, modelError: '' });
    try {
      const state = await api.submitModel(input, this.requestId);
      if (!this.unloaded && this.job) {
        this.job = { ...this.job, tripo: state };
        this.setData({ model: describeModel(this.job), taskNumber: '' });
      }
    } catch (error) {
      if (!this.unloaded) {
        const message = error.retryable ? '连接中断，提交结果待确认，请刷新进度查看。' : error.message;
        this.setData({ modelError: message });
      }
    } finally {
      if (!this.unloaded) this.setData({ askingForModel: false });
      if (this.visible) this.refresh();
    }
  },

  retryViews() {
    if (this.data.loading || this.data.askingForModel || !this.data.retryable) return;
    wx.showModal({ title: '重试未完成的角度？', content: '请先核对服务商记录，重试可能产生生图费用。',
      success: async ({ confirm }) => {
        if (!confirm) return;
        this.setData({ askingForModel: true, error: '' });
        try {
          this.retryKey ||= 'retry_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2);
          await api.retryDesign(this.designId, this.retryKey);
          this.retryKey = '';
        } catch (error) { this.setData({ error: error.message }); }
        finally { this.setData({ askingForModel: false }); this.refresh(); }
      } });
  },

  async previewPhoto(event) {
    if (this.data.downloading) return;
    const key = event.currentTarget.dataset.view;
    const photo = this.data.photos.find((item) => item.key === key);
    if (!photo?.path) return;

    this.setData({ downloading: key, previewError: '' });
    try {
      let localPath = this.previewFiles.get(photo.path);
      if (!localPath) {
        localPath = await api.downloadTrialImage(photo.path);
        this.previewFiles.set(photo.path, localPath);
      }
      if (!this.visible) return;
      wx.previewImage({
        current: localPath,
        urls: [localPath],
        fail: () => {
          this.previewFiles.delete(photo.path);
          if (this.visible) this.setData({ previewError: '暂时无法预览，请重新打开这张试穿图。' });
        },
      });
    } catch (error) {
      if (this.visible) this.setData({ previewError: error.message });
    } finally {
      if (!this.unloaded) this.setData({ downloading: '' });
    }
  },
});
