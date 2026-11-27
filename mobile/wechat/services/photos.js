const PHOTO_VIEWS = [
  { key: 'front', label: '正面', required: true },
  { key: 'left', label: '左侧面', required: true },
  { key: 'back', label: '背面', required: false },
  { key: 'right', label: '右侧面', required: false },
];
const MAX_BYTES = 4 * 1024 * 1024;
const MIME_TYPES = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
};

function pickFile() {
  return new Promise((resolve, reject) => {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      sizeType: ['compressed'],
      success: (result) => resolve(result.tempFiles[0]),
      fail(error) {
        if (/cancel/i.test(error.errMsg || '')) resolve(null);
        else reject(new Error('无法选取照片，请检查微信的相册或相机权限。'));
      },
    });
  });
}

async function choosePhoto() {
  const file = await pickFile();
  if (!file) return null;
  if (file.size > MAX_BYTES) throw new Error('照片超过 4 MB，请缩小后再选。');
  const info = await new Promise((resolve, reject) => {
    wx.getImageInfo({
      src: file.tempFilePath,
      success: resolve,
      fail: () => reject(new Error('无法读取这张照片。')),
    });
  });
  const mime = MIME_TYPES[info.type];
  if (!mime) throw new Error('请选择 JPG、PNG 或 WebP 照片。');
  if (info.width * info.height > 12000000) throw new Error('照片超过 1200 万像素，请缩小后再选。');
  return { path: file.tempFilePath, mime, size: file.size, width: info.width, height: info.height };
}

function uploadImagePath(file) {
  const longest = Math.max(file.width, file.height);
  const needsCompression = file.mime === 'image/jpeg' && (file.size > 1024 * 1024 || longest > 2000);
  if (!needsCompression || typeof wx.compressImage !== 'function') return Promise.resolve(file.path);

  const scale = Math.min(1, 2000 / longest);
  return new Promise((resolve) => {
    wx.compressImage({
      src: file.path,
      quality: 84,
      compressedWidth: Math.round(file.width * scale),
      compressedHeight: Math.round(file.height * scale),
      success: ({ tempFilePath }) => resolve(tempFilePath || file.path),
      fail: () => resolve(file.path),
    });
  });
}

async function readPhoto(file) {
  const filePath = await uploadImagePath(file);
  return new Promise((resolve, reject) => {
    wx.getFileSystemManager().readFile({
      filePath,
      encoding: 'base64',
      success: ({ data }) => resolve('data:' + file.mime + ';base64,' + data),
      fail: () => reject(new Error('照片无法读取，请重新选择。')),
    });
  });
}

module.exports = { PHOTO_VIEWS, choosePhoto, readPhoto };
