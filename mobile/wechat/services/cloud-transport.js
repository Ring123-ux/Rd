// One CloudBase entry for every native page. No HTTP/Render fallback.
const ENV = 'tiny-hornet-d4g7offy329a86791';
const SERVICE = 'dollfit';
const CHUNK = 1024 * 1024;
const MAX_FILE = 512 * 1024 * 1024;
let initialized = false;

function initCloud() {
  if (!wx.cloud || typeof wx.cloud.callContainer !== 'function') throw new Error('当前微信不支持云托管，请升级微信后重试。');
  if (!initialized) { wx.cloud.init({ env: ENV }); initialized = true; }
}

function cloudError(error) {
  const detail = String(error.errMsg || error.message || '');
  let message = '云服务连接中断，请稍后重试。';
  if (/forbidden|permission|not.*associated|未关联|无权限/i.test(detail)) message = '小程序尚未获得此云服务的访问权限，请联系管理员。';
  else if (/not.*found|service.*not.*exist|服务不存在/i.test(detail)) message = '云服务正在准备中，请稍后重试。';
  else if (/timeout|timed out/i.test(detail)) message = '云服务启动或响应较慢，请稍后重试。';
  const result = new Error(message);
  result.retryable = !/forbidden|permission|not.*associated|abort|cancel/i.test(detail);
  return result;
}

async function call(path, method, data, header = {}, binary = false) {
  if (!/^\/(?!\/)/.test(path) || /[\r\n#]/.test(path)) throw new Error('云服务路径无效。');
  initCloud();
  try {
    return await wx.cloud.callContainer({
      config: { env: ENV }, path, method, data,
      header: { ...header, 'X-WX-SERVICE': SERVICE, 'X-DollFit-Client': 'wechat' },
      timeout: 60000, dataType: binary ? 'text' : 'json', responseType: binary ? 'arraybuffer' : 'text',
    });
  } catch (error) { throw cloudError(error); }
}

function utf8(value) {
  // TextEncoder is not present in all supported WeChat JS engines.
  const encoded = unescape(encodeURIComponent(value));
  const bytes = new Uint8Array(encoded.length);
  for (let index = 0; index < bytes.length; index++) bytes[index] = encoded.charCodeAt(index);
  return bytes;
}

async function request(path, method, data, header) {
  if (method !== 'POST' || data === undefined) return call(path, method, data, header);
  const text = JSON.stringify(data);
  if (text.length * 3 < CHUNK) return call(path, method, data, header);
  const bytes = utf8(text);
  if (bytes.length <= CHUNK) return call(path, method, data, header);
  if (bytes.length > 32 * CHUNK) throw new Error('单次上传不能超过32MB，请缩小照片。');
  const id = Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
  for (let offset = 0, index = 0; offset < bytes.length; offset += CHUNK, index++) {
    const result = await call('/api/mobile-upload/' + id + '/' + index, 'POST', bytes.slice(offset, offset + CHUNK).buffer,
      { ...header, 'Content-Type': 'application/octet-stream', 'X-DollFit-Target': path });
    if (result.statusCode !== 200) return result;
  }
  // The final business POST is sent exactly once; no automatic paid-generation retry.
  return call(path, method, { mobile_upload: id, bytes: bytes.length }, { ...header, 'X-DollFit-Upload': id });
}

function headerValue(response, name) {
  const headers = response.header || {};
  const key = Object.keys(headers).find(value => value.toLowerCase() === name.toLowerCase());
  return key ? String(headers[key]) : '';
}

function fileOp(method, options) {
  return new Promise((resolve, reject) => wx.getFileSystemManager()[method]({
    ...options, success: resolve, fail: () => reject(new Error('本机存储空间不足，无法保存文件。')),
  }));
}

async function download(path, header, retryRead, filePath) {
  const extension = /\.(png|jpg|jpeg|webp|svg|glb|json)(?:\?|$)/i.exec(path)?.[1] || 'bin';
  const target = filePath || wx.env.USER_DATA_PATH + '/dollfit-cloud-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2) + '.' + extension;
  const partial = target + '.part';
  let offset = 0, total, etag = '';
  try {
    do {
      const response = await retryRead(async () => {
        const result = await call(path, 'GET', undefined, {
          ...header, Range: 'bytes=' + offset + '-' + (offset + CHUNK - 1), ...(etag ? { 'If-Range': etag } : {}),
        }, true);
        if ([502, 503, 504].includes(result.statusCode)) {
          const error = new Error('云服务暂时繁忙，请稍后重试。'); error.status = result.statusCode; throw error;
        }
        return result;
      });
      if (![200, 206].includes(response.statusCode)) {
        const error = new Error(response.statusCode === 401 ? '请先登录。' : '文件暂时无法下载，请稍后重试。');
        error.status = response.statusCode; throw error;
      }
      const bytes = response.data;
      if (!bytes || typeof bytes.byteLength !== 'number') throw new Error('云服务未返回有效的文件。');
      const currentEtag = headerValue(response, 'etag');
      if (etag && currentEtag !== etag) throw new Error('文件已更新，请重新打开。');
      etag = currentEtag;
      if (response.statusCode === 206) {
        const range = /^bytes (\d+)-(\d+)\/(\d+)$/.exec(headerValue(response, 'content-range'));
        if (!range || Number(range[1]) !== offset || Number(range[2]) + 1 - offset !== bytes.byteLength || !bytes.byteLength) throw new Error('文件分段校验失败，请重试。');
        if (total !== undefined && total !== Number(range[3])) throw new Error('文件已更新，请重新打开。');
        total = Number(range[3]);
      } else {
        if (offset) throw new Error('文件已更新，请重新打开。');
        total = bytes.byteLength;
      }
      if (total > MAX_FILE || offset + bytes.byteLength > total) throw new Error('模型文件超过当前设备支持的大小。');
      await fileOp(offset ? 'appendFile' : 'writeFile', { filePath: partial, data: bytes });
      offset += bytes.byteLength;
    } while (offset < total);
    await fileOp('rename', { oldPath: partial, newPath: target });
    return target;
  } catch (error) {
    wx.getFileSystemManager().unlink({ filePath: partial, fail() {} });
    throw error;
  }
}

module.exports = { ENV, SERVICE, initCloud, request, download, headerValue };
