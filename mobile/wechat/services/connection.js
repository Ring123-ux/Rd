function connectionError(error) {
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
  const cookies = {};
  const mediaCache = new Map();
  let csrfToken = '';
  let signedIn = false;
  const storageKey = rememberLogin ? 'dollfit-login:' + baseUrl : '';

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
    mediaCache.clear();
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
  }

  function sessionHeaders() {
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
      wx.request({
        url: baseUrl + 'api/' + path,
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
      });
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
      throw new Error('登录会话未能建立，请重试或使用原网站入口。');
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
    const cacheable = /^\/assets\/mosslight\//.test(path) || /^\/api\/social\/world\/avatar-media\//.test(path) || /^\/media\//.test(path) || /^\/api\/social\/(photo|member-media|message-photo|group-photo)\//.test(path);
    const cached = cacheable && mediaCache.get(key);
    if (cached) {
      const exists = await new Promise(resolve => wx.getFileSystemManager().access({
        path: cached, success: () => resolve(true), fail: () => resolve(false),
      }));
      if (exists) {
        if (!filePath) return cached;
        await new Promise((resolve, reject) => wx.getFileSystemManager().copyFile({
          srcPath: cached, destPath: filePath, success: resolve,
          fail: () => reject(new Error('本机存储空间不足，无法准备文件。')),
        }));
        return filePath;
      }
      mediaCache.delete(key);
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
