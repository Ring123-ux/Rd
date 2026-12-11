const { ENV, SERVICE } = require('./cloud-transport');
const endpoint = { type: 'cloudrun', env: ENV, service: SERVICE };
const apiUrl = 'https://dollfit-364006-8-1316404305.sh.run.tcloudbase.com/';

function isDevtools() {
  const device = wx.getDeviceInfo ? wx.getDeviceInfo() : wx.getSystemInfoSync?.();
  if (device?.platform !== 'devtools') return false;
  return true;
}

module.exports = { endpoint, apiUrl, isDevtools, isLocal: false };
