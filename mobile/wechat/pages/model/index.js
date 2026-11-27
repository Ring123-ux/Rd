const api = require('../../services/dollfit');
const { isRecordId } = require('../../services/designs');

const { readGlbFrame } = require('../../services/models');

const ZOOM_LEVELS = [0.5, 0.65, 0.8, 1, 1.25, 1.6, 2, 2.5, 3.2, 4];
const INITIAL_ZOOM = ZOOM_LEVELS.indexOf(1);
const WINDOWS_CACHE = '%LOCALAPPDATA%\\微信开发者工具\\User Data';

function scaleVector(scale) {
  return [scale, scale, scale].join(' ');
}

Page({
  data: {
    storedModel: false,
    loading: false,
    exporting: false,
    filePath: '',
    previewing: false,
    previewMessage: '',
    previewReadyForZoom: false,
    zoomIndex: INITIAL_ZOOM,
    maxZoomIndex: ZOOM_LEVELS.length - 1,
    modelScale: '1 1 1',
    modelOffset: '0 0 0',
    simulatorExport: false,
    error: '',
    width: 320,
    height: 360,
    renderWidth: 320,
    renderHeight: 360,
  },

  onLoad(options) {
    this.designId = options.id || '';
    const { windowWidth, windowHeight, pixelRatio } = wx.getWindowInfo();
    const width = Math.round(windowWidth - 36);
    const height = Math.round(Math.min(width * 1.2, windowHeight * 0.64));
    this.setData({
      storedModel: Boolean(this.designId), width, height,
      renderWidth: Math.round(width * pixelRatio), renderHeight: Math.round(height * pixelRatio),
    });
    if (this.designId) this.loadModel();
  },

  onUnload() {
    this.closed = true;
    clearTimeout(this.previewTimer);
    this.removeCopy(this.copyPath);
  },

  removeCopy(path) {
    if (path) wx.getFileSystemManager().unlink({ filePath: path, fail() {} });
  },

  temporaryName() {
    return wx.env.USER_DATA_PATH + '/dollfit-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2) + '.glb';
  },

  async loadModel() {
    if (this.data.loading) return;
    if (!isRecordId(this.designId)) {
      this.setData({ error: '模型编号无效，请从试穿结果打开。' });
      return;
    }
    this.setData({ loading: true, error: '' });
    let path;
    try {
      const job = await api.getDesign(this.designId);
      if (!job.tripo?.model_url) throw new Error('当前没有可下载的 GLB，请返回试穿结果检查生成状态。');
      if (this.closed) return;
      path = this.temporaryName();
      const cached = await api.downloadModel(this.designId, job.tripo.model_url);
      await new Promise((resolve, reject) => wx.getFileSystemManager().copyFile({
        srcPath: cached, destPath: path, success: resolve,
        fail: () => reject(new Error('本机存储空间不足，无法打开模型。')),
      }));
      await this.useModel(path);
    } catch (error) {
      this.removeCopy(path);
      if (!this.closed) this.setData({ error: error.message });
    } finally {
      if (!this.closed) this.setData({ loading: false });
    }
  },

  async chooseModel() {
    if (this.data.loading || this.data.exporting) return;
    this.setData({ loading: true, error: '' });
    let path;
    try {
      const file = await new Promise((resolve, reject) => {
        wx.chooseMessageFile({
          count: 1,
          type: 'file',
          extension: ['glb'],
          success: ({ tempFiles }) => resolve(tempFiles[0]),
          fail: (error) => /cancel/i.test(error.errMsg || '')
            ? resolve(null) : reject(new Error('当前微信无法选择文件，请在手机微信里试。')),
        });
      });
      if (!file || this.closed) return;
      path = this.temporaryName();
      await new Promise((resolve, reject) => {
        wx.getFileSystemManager().copyFile({
          srcPath: file.path,
          destPath: path,
          success: resolve,
          fail: () => reject(new Error('无法打开选中的 GLB。')),
        });
      });
      await this.useModel(path);
    } catch (error) {
      this.removeCopy(path);
      if (!this.closed) this.setData({ error: error.message });
    } finally {
      if (!this.closed) this.setData({ loading: false });
    }
  },

  async useModel(path) {
    const frame = await readGlbFrame(path, this.data.width / this.data.height);
    if (this.closed) {
      this.removeCopy(path);
      return;
    }
    this.removeCopy(this.copyPath);
    this.copyPath = path;
    this.baseScale = frame.scale;
    clearTimeout(this.previewTimer);
    this.setData({
      filePath: path,
      previewing: false,
      previewReadyForZoom: false,
      zoomIndex: INITIAL_ZOOM,
      modelScale: scaleVector(frame.scale),
      modelOffset: frame.offset,
      simulatorExport: false,
    }, () => {
      if (!this.closed) this.showPreview();
    });
  },

  showPreview() {
    clearTimeout(this.previewTimer);
    if (typeof wx.getXrFrameSystem !== 'function') {
      this.setData({ previewing: false, previewMessage: '当前微信版本无法预览 3D。' });
      return;
    }
    this.setData({ previewing: true, previewMessage: '正在加载模型…' });
    this.previewTimer = setTimeout(() => this.previewError(), 25000);
  },

  previewReady() {
    clearTimeout(this.previewTimer);
    this.setData({ previewReadyForZoom: true, previewMessage: '拖动旋转，双指也可缩放。' });
  },

  previewError() {
    clearTimeout(this.previewTimer);
    this.setData({ previewing: false, previewReadyForZoom: false, previewMessage: '当前设备暂时无法显示这个模型。' });
  },

  zoomOut() {
    this.changeZoom(-1);
  },

  zoomIn() {
    this.changeZoom(1);
  },

  changeZoom(step) {
    if (!this.data.previewReadyForZoom) return;
    const zoomIndex = Math.max(0, Math.min(this.data.maxZoomIndex, this.data.zoomIndex + step));
    if (zoomIndex === this.data.zoomIndex) return;
    this.setData({ zoomIndex, modelScale: scaleVector(this.baseScale * ZOOM_LEVELS[zoomIndex]) });
  },

  copyCacheFolder() {
    this.copyExportText(WINDOWS_CACHE);
  },

  copyModelName() {
    const name = this.data.filePath.split('/').pop();
    if (name) this.copyExportText(name);
  },

  copyExportText(data) {
    wx.setClipboardData({
      data,
      fail: () => this.setData({ error: '复制失败，请重试。' }),
    });
  },

  exportModel() {
    if (!this.data.filePath || this.data.exporting) return;
    const { platform } = wx.getDeviceInfo();
    if (platform === 'devtools') {
      this.setData({ simulatorExport: true, error: '' });
      return;
    }

    const desktop = platform === 'windows' || platform === 'mac';
    const exporter = desktop ? wx.saveFileToDisk : wx.shareFileMessage;
    if (typeof exporter !== 'function') {
      this.setData({ error: '当前微信版本无法导出 GLB，请更新后重试。' });
      return;
    }

    this.setData({ exporting: true, error: '' });
    const options = {
      filePath: this.data.filePath,
      fail: (error) => {
        if (this.closed || /cancel/i.test(error.errMsg || '')) return;
        this.setData({
          error: desktop ? '保存失败，请换一个文件夹重试。' : '微信无法发送这个 GLB，请在电脑微信中保存。',
        });
      },
      complete: () => {
        if (!this.closed) this.setData({ exporting: false });
      },
    };
    if (!desktop) options.fileName = '娃衣小筑.glb';
    exporter(options);
  },

  openWebsite() {
    wx.navigateTo({ url: '/pages/website/index?entry=workbench' });
  },
});
