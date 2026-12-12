function connectionError(error) {
  if (error instanceof Error) return error;
  const detail = error.errMsg || '';
  if (/url not in domain list|合法域名/i.test(detail)) {
    return new Error('接口域名尚未配置，请检查开发者工具设置。');
  }
  const failure = new Error('连接到网站时中断，请稍后重试。');
  failure.retryable = !/ERR_CERT|ERR_SSL|\b(?:abort|cancel)(?:led|ed)?\b/i.test(detail);
  return failure;
}

async function retryRead(load) {
  try {
    return await load();
  } catch (error) {
    if (!error.retryable && ![502, 503, 504].includes(error.status)) throw error;
    await new Promise((resolve) => setTimeout(resolve, 850));
    return load();
  }
}

function expired() {
  const error = new Error('请先登录。');
  error.status = 401;
  return error;
}

function createConnection(baseUrl, timeout = 60000, rememberLogin = false) {
  const cloud = typeof baseUrl === 'object' && baseUrl?.type === 'cloudrun' ? require('./cloud-transport') : null;
  const identity = cloud ? 'cloudrun:' + baseUrl.env + ':' + baseUrl.service : baseUrl;
  const cookies = {};
  const mediaCache = new Map();
  const pendingMedia = new Map();
  let csrfToken = '';
  let signedIn = false;
  const storageKey = rememberLogin ? 'dollfit-login:' + identity : '';
  const cacheStorageKey = cloud && rememberLogin ? 'dollfit-media:' + identity : '';

  if (cacheStorageKey && typeof wx.getStorageSync === 'function') {
    try {
      const rows = wx.getStorageSync(cacheStorageKey);
      if (Array.isArray(rows)) for (const [key, path] of rows.slice(-80)) {
        if (typeof key === 'string' && typeof path === 'string' && path.startsWith(wx.env.USER_DATA_PATH + '/dollfit-cloud-')) mediaCache.set(key, path);
      }
    } catch (_) {}
  }

  function saveMedia(limit = 128 * 1024 * 1024) {
    if (!cacheStorageKey) return;
    let bytes = 0;
    const filesystem = wx.getFileSystemManager();
    const size = path => { try { return filesystem.statSync?.(path)?.size || 0; } catch (_) { return 0; } };
    for (const path of mediaCache.values()) bytes += size(path);
    while (mediaCache.size > 80 || (bytes > limit && mediaCache.size > 1)) {
      const first = mediaCache.keys().next().value;
      const path = mediaCache.get(first);
      bytes -= size(path);
      mediaCache.delete(first);
      wx.getFileSystemManager().unlink({ filePath: path, fail() {} });
    }
    try { wx.setStorageSync(cacheStorageKey, [...mediaCache]); } catch (_) {}
  }

  if (storageKey && typeof wx.getStorageSync === 'function') {
    try {
      const token = wx.getStorageSync(storageKey);
      if (typeof token === 'string' && /^[A-Za-z0-9_-]{32,120}$/.test(token)) cookies.dollfit_session = token;
    } catch (_) {}
  }

  function saveSession() {
    if (!storageKey) return;
    try {
      if (cookies.dollfit_session) wx.setStorageSync(storageKey, cookies.dollfit_session);
      else wx.removeStorageSync(storageKey);
    } catch (_) {}
  }

  function clearSession() {
    if (cloud) for (const path of mediaCache.values()) wx.getFileSystemManager().unlink({ filePath: path, fail() {} });
    mediaCache.clear();
    saveMedia();
    delete cookies.dollfit_session;
    csrfToken = '';
    signedIn = false;
    saveSession();
  }

  function receiveCookies(response) {
    const header = response.header || {};
    const cookieHeader = Object.keys(header).find((key) => key.toLowerCase() === 'set-cookie');
    const values = [].concat(header[cookieHeader] || [], response.cookies || []);
    for (const value of values) {
      const pattern = /(?:^|,\s*)(dollfit_guest|dollfit_session)=([^;,\r\n]*)/g;
      let match;
      while ((match = pattern.exec(value))) {
        const name = match[1];
        const token = match[2].trim();
        if (token && token !== '""') cookies[name] = token;
        else delete cookies[name];
      }
    }
    for (const [field, name] of [['x-dollfit-session', 'dollfit_session'], ['x-dollfit-guest', 'dollfit_guest']]) {
      const key = Object.keys(header).find(value => value.toLowerCase() === field);
      if (key !== undefined) {
        if (header[key]) cookies[name] = String(header[key]);
        else delete cookies[name];
      }
    }
  }

  function sessionHeaders() {
    if (cloud) return {
      ...(cookies.dollfit_session ? { 'X-DollFit-Session': cookies.dollfit_session } : {}),
      ...(cookies.dollfit_guest ? { 'X-DollFit-Guest': cookies.dollfit_guest } : {}),
    };
    const cookie = Object.keys(cookies).map((name) => name + '=' + cookies[name]).join('; ');
    return cookie ? { Cookie: cookie } : {};
  }

  function request(path, body, requestId) {
    const header = sessionHeaders();
    if (body !== undefined) {
      header['Content-Type'] = 'application/json';
      header['X-DollFit-Token'] = csrfToken;
      if (requestId) header['Idempotency-Key'] = requestId;
    }

    return new Promise((resolve, reject) => {
      const options = {
        url: cloud ? undefined : baseUrl + 'api/' + path,
        method: body === undefined ? 'GET' : 'POST',
        data: body,
        header,
        timeout,
        success(response) {
          receiveCookies(response);
          const data = response.data;
          if (response.statusCode >= 200 && response.statusCode < 300 &&
              data && typeof data === 'object' && !Array.isArray(data)) {
            resolve(data);
            return;
          }
          if (response.statusCode === 401) clearSession();
          const message = data && typeof data.error === 'string' ? data.error : '网站暂时无法响应，请稍后重试。';
          const error = new Error(message);
          error.status = response.statusCode;
          reject(error);
        },
        fail(error) {
          reject(connectionError(error));
        },
      };
      if (cloud) cloud.request('/api/' + path, options.method, body, header).then(options.success, options.fail);
      else wx.request(options);
    });
  }

  function read(path) {
    return retryRead(() => request(path));
  }

  async function bootstrap() {
    const state = await read('bootstrap');
    if (typeof state.token !== 'string' || !state.token) {
      throw new Error('网站未返回会话信息，请稍后重试。');
    }
    signedIn = Boolean(state.user);
    if (!signedIn) delete cookies.dollfit_session;
    csrfToken = state.token;
    saveSession();
    return state;
  }

  async function authenticate(register, form) {
    await bootstrap();
    const result = await request(register ? 'auth/register' : 'auth/login', form);
    const state = await bootstrap();
    if (!result.user || !state.user || state.user.id !== result.user.id) {
      clearSession();
      throw new Error('登录会话未能建立，请重新登录。');
    }
    return state;
  }

  async function enterTest(nickname) {
    await bootstrap();
    const result = await request('auth/play', { nickname });
    const state = await bootstrap();
    if (!result.user || !state.user || result.user.id !== state.user.id) {
      clearSession(); throw new Error('身份未能保存，请重试。');
    }
    return state;
  }

  async function logout() {
    const state = await bootstrap();
    if (state.user) await request('auth/logout', {});
    clearSession();
  }

  function hasSession() {
    return signedIn;
  }

  async function write(path, body, requestId) {
    if (!hasSession()) await bootstrap();
    if (!hasSession()) throw expired();
    try {
      return await request(path, body, requestId);
    } catch (error) {
      if (error.status === 403 && error.message === '页面验证已失效，请刷新后重试。') {
        clearSession();
        throw expired();
      }
      throw error;
    }
  }

  async function download(path, filePath) {
    const key = (cookies.dollfit_session || '') + ':' + path;
    const cacheable = /^\/assets\/(?:mosslight|places)\//.test(path) || /^\/api\/catalog\/photo\//.test(path) || /^\/api\/social\/studio\/.*photo\//.test(path) || /^\/api\/social\/world\/avatar-media\//.test(path) || /^\/media\//.test(path) || /^\/api\/social\/(photo|member-media|message-photo|group-photo)\//.test(path);
    const cached = cacheable && mediaCache.get(key);
    if (cached) {
      const exists = await new Promise(resolve => wx.getFileSystemManager().access({
        path: cached, success: () => resolve(true), fail: () => resolve(false),
      }));
      if (exists) {
        mediaCache.delete(key); mediaCache.set(key, cached);
        if (!filePath) return cached;
        await new Promise((resolve, reject) => wx.getFileSystemManager().copyFile({
          srcPath: cached, destPath: filePath, success: resolve,
          fail: () => reject(new Error('本机存储空间不足，无法准备文件。')),
        }));
        return filePath;
      }
      mediaCache.delete(key);
    }
    if (cloud) {
      saveMedia(48 * 1024 * 1024);
      const session = cookies.dollfit_session || '';
      const scope = sessionHeaders();
      if (!pendingMedia.has(key)) pendingMedia.set(key, cloud.download(path, scope, retryRead).then(target => {
        if (session && session !== (cookies.dollfit_session || '')) {
          wx.getFileSystemManager().unlink({ filePath: target, fail() {} });
          throw expired();
        }
        if (cacheable && session === (cookies.dollfit_session || '')) { mediaCache.set(key, target); saveMedia(); }
        return target;
      }).catch(error => {
        if (error.status === 401) clearSession();
        throw error;
      }).finally(() => pendingMedia.delete(key)));
      const target = await pendingMedia.get(key);
      if (!filePath) return target;
      await new Promise((resolve, reject) => wx.getFileSystemManager().copyFile({ srcPath: target, destPath: filePath,
        success: resolve, fail: () => reject(new Error('本机存储空间不足，无法准备文件。')) }));
      return filePath;
    }
    return retryRead(() => new Promise((resolve, reject) => {
      const options = {
        url: baseUrl.slice(0, -1) + path,
        header: sessionHeaders(),
        timeout: 120000,
        success(response) {
          const target = response.filePath || response.tempFilePath;
          if (response.statusCode === 200 && target) {
            if (cacheable && !filePath && cookies.dollfit_session) mediaCache.set(key, target);
            resolve(target);
            return;
          }
          if (response.statusCode === 401) {
            clearSession();
            reject(expired());
            return;
          }
          const error = new Error('文件暂时无法下载，请稍后重试。');
          error.status = response.statusCode;
          reject(error);
        },
        fail(error) {
          reject(connectionError(error));
        },
      };
      if (filePath) options.filePath = filePath;
      wx.downloadFile(options);
    }));
  }

  return { bootstrap, authenticate, enterTest, logout, hasSession, read, write, download };
}

module.exports = { createConnection };
