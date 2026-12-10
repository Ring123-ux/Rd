const LOCAL_API_URL = 'http://127.0.0.1:10000/';
const RELEASE_API_URL = 'https://rd-1-2co1.onrender.com/';

function isDevtools() {
  const device = wx.getDeviceInfo ? wx.getDeviceInfo() : wx.getSystemInfoSync?.();
  if (device?.platform !== 'devtools') return false;
  const account = wx.getAccountInfoSync ? wx.getAccountInfoSync() : null;
  const version = account && account.miniProgram && account.miniProgram.envVersion;
  return !version || version === 'develop';
}

const isLocal = isDevtools();
const apiUrl = isLocal ? LOCAL_API_URL : RELEASE_API_URL;

module.exports = { apiUrl, isDevtools, isLocal };
