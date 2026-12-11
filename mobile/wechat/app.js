const { initCloud } = require('./services/cloud-transport');
App({
  onLaunch() {
    try { initCloud(); }
    catch (error) { console.warn(error.message); }
  },
});
