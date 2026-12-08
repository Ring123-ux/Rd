'use strict';

window.CatalogUI = (() => {
  const yuan = new Intl.NumberFormat('zh-CN', {
    style: 'currency', currency: 'CNY', minimumFractionDigits: 0, maximumFractionDigits: 2,
  });
  const $ = selector => document.querySelector(selector);

  async function request(path, {signal, data, token, key} = {}) {
    const init = {cache: 'no-store', credentials: 'same-origin', signal};
    if (data !== undefined) {
      init.method = 'POST';
      init.headers = {'Content-Type': 'application/json', 'X-DollFit-Token': token, 'Idempotency-Key': key};
      init.body = JSON.stringify(data);
    }
    const response = await fetch('/api/' + path, init);
    let result;
    try {
      result = await response.json();
    } catch {
      throw new Error('暂时无法读取网站数据，请稍后重试。');
    }
    if (!response.ok) {
      const error = new Error(result.error || '操作失败，请稍后重试。');
      error.status = response.status;
      throw error;
    }
    return result;
  }

  function priceFen(value) {
    const match = /^(?=.+)(\d{0,6})(?:\.(\d{1,2}))?$/.exec(value);
    if (!match) throw new Error('请填写最多两位小数的有效价格。');
    return Number(match[1]) * 100 + Number((match[2] || '').padEnd(2, '0'));
  }

  function message(target, content, error = false) {
    target.hidden = !content;
    target.textContent = content;
    target.dataset.error = String(error);
  }

  function getStored(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function newKey() {
    return Array.from(crypto.getRandomValues(new Uint8Array(16)),
      byte => byte.toString(16).padStart(2, '0')).join('');
  }

  return {$, request, priceFen, message, getStored, newKey, money: fen => yuan.format(fen / 100)};
})();
