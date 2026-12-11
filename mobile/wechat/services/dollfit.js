const { createConnection } = require('./connection');
const { endpoint, apiUrl: WEBSITE_URL } = require('./api-environment');
const connection = createConnection(endpoint, 60000, true);
let measurementFields = [];
let modelFaceCounts = [];

function updateOptions(state) {
  measurementFields = Array.isArray(state.measurement_fields) ? state.measurement_fields : [];
  modelFaceCounts = Array.isArray(state.tripo_face_counts) ? state.tripo_face_counts.filter(Number.isInteger) : [];
  return state;
}

async function bootstrap() {
  return updateOptions(await connection.bootstrap());
}

async function authenticate(register, form) {
  return updateOptions(await connection.authenticate(register, form));
}

function getMeasurementFields() {
  return measurementFields;
}

function getProfile(profileId) {
  return connection.read('profile/' + encodeURIComponent(profileId));
}

async function writeAuthenticated(path, body, requestId) {
  if (!connection.hasSession()) await bootstrap();
  try {
    return await connection.write(path, body, requestId);
  } catch (error) {
    if (error.status === 401) error.message = '登录已过期，请返回我的档案重新登录。';
    throw error;
  }
}

function saveProfile(profile) {
  return writeAuthenticated('profile', profile);
}

function startMeasurement(profileId) {
  return writeAuthenticated('measure', { profile_id: profileId });
}

function submitDesign(data, requestId) {
  return writeAuthenticated('design', data, requestId);
}

function getDesign(designId) {
  return connection.read('job/' + encodeURIComponent(designId));
}

function importDesign(profileId, views, requestId) {
  return writeAuthenticated('import-design', { profile_id: profileId, views }, requestId);
}

function retryDesign(jobId, requestId) {
  return writeAuthenticated('retry-design', { job_id: jobId, confirmed: true }, requestId);
}

function downloadTailoring(profileId, filePath) {
  if (!/^[a-f0-9]{32}$/.test(profileId)) return Promise.reject(new Error('档案编号无效。'));
  return downloadDesignFile('/api/profile/' + profileId + '/tailoring', filePath);
}

function downloadCover(path) {
  if (!/^\/media\/design\/[a-f0-9]{32}\/(wardrobe_cover\.jpg|front_dressed\.png)$/.test(path)) {
    return Promise.reject(new Error('封面地址无效。'));
  }
  return downloadDesignFile(path);
}

function getModelFaceCounts() {
  return modelFaceCounts.slice();
}

function submitModel(data, requestId) {
  return writeAuthenticated('tripo', data, requestId);
}

async function downloadDesignFile(path, filePath) {
  try {
    return await connection.download(path, filePath);
  } catch (error) {
    if (error.status === 401) error.message = '登录已过期，请返回我的档案重新登录。';
    throw error;
  }
}

function downloadTrialImage(path) {
  if (typeof path !== 'string' || !/^\/media\/design\/[a-f0-9]{32}\/(front|left|back|right)_dressed\.png$/.test(path)) {
    return Promise.reject(new Error('试穿图地址无效。'));
  }
  return downloadDesignFile(path);
}

function downloadModel(designId, path, filePath) {
  if (!/^[a-f0-9]{32}$/.test(designId) || path !== '/media/design/' + designId + '/tripo_model.glb') {
    return Promise.reject(new Error('3D 模型地址无效。'));
  }
  return downloadDesignFile(path, filePath);
}

module.exports = {
  importDesign, retryDesign, downloadTailoring, downloadCover,
  WEBSITE_URL,
  connection,
  enterTest: async (nickname) => updateOptions(await connection.enterTest(nickname)),
  bootstrap,
  authenticate,
  logout: connection.logout,
  hasSession: connection.hasSession,
  getMeasurementFields,
  getProfile,
  saveProfile,
  startMeasurement,
  submitDesign,
  getDesign,
  downloadTrialImage,
  getModelFaceCounts,
  submitModel,
  downloadModel,
};
