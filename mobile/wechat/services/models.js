const { PHOTO_VIEWS } = require('./photos');

const ACTIVE = ['uploading', 'submitting', 'queued', 'running', 'downloading'];
const LABELS = {
  idle: '待生成',
  uploading: '准备试穿图',
  submitting: '提交中',
  queued: '排队中',
  running: '正在生成',
  downloading: '正在保存模型',
  succeeded: '已完成',
  failed: '生成失败',
  needs_attention: '待恢复',
  cancelled: '已取消',
  expired: '任务已过期',
  banned: '服务商未通过任务',
};

function describeModel(job) {
  const state = job.tripo || {};
  const status = state.status || 'idle';
  const path = state.model_url === '/media/design/' + job.id + '/tripo_model.glb' ? state.model_url : '';
  const active = ACTIVE.includes(status);
  const missing = PHOTO_VIEWS.filter(({ key }) => !job.images?.[key]).map(({ label }) => label);
  const uncertain = Boolean(state.submission_uncertain && !state.task_id);
  const recover = Boolean(state.task_id);
  let action = '';
  if (!path && !active && !missing.length) {
    action = uncertain ? '输入编号找回任务' : recover ? '恢复查询或下载' : '用四张试穿图生成 3D';
  }
  const percent = Number(state.progress);
  return {
    path,
    status,
    label: LABELS[status] || '等待更新',
    active,
    progress: Number.isFinite(percent) ? Math.round(Math.max(0, Math.min(100, percent))) : 0,
    missing: missing.join('、'),
    taskId: state.task_id || '',
    uncertain,
    message: state.message || '',
    action,
    newTask: Boolean(action && !uncertain && !recover),
  };
}

const DEFAULT_FRAME = { scale: 1, offset: '0 0 0' };
const MAX_JSON_BYTES = 4 * 1024 * 1024;

function readAt(filePath, position, length, encoding) {
  return new Promise((resolve, reject) => {
    const options = {
      filePath,
      position,
      length,
      success: ({ data }) => resolve(data),
      fail: reject,
    };
    if (encoding) options.encoding = encoding;
    wx.getFileSystemManager().readFile(options);
  });
}

async function readGlbFrame(filePath, aspectRatio) {
  let data;
  try {
    data = await readAt(filePath, 0, 20);
  } catch {
    throw new Error('无法读取模型文件，请重新加载。');
  }
  if (data.byteLength !== 20) throw new Error('模型文件不完整。');

  const header = new DataView(data);
  if (header.getUint32(0, true) !== 0x46546c67 || header.getUint32(4, true) !== 2) {
    throw new Error('无法读取模型，请选择 GLB 2.0 文件。');
  }

  const jsonLength = header.getUint32(12, true);
  if (!jsonLength || jsonLength + 20 > header.getUint32(8, true) || header.getUint32(16, true) !== 0x4e4f534a) {
    throw new Error('GLB 模型数据不完整。');
  }
  if (jsonLength > MAX_JSON_BYTES) return DEFAULT_FRAME;
  try {
    const json = await readAt(filePath, 20, jsonLength, 'utf8');
    return frameForScene(JSON.parse(json), aspectRatio);
  } catch {
    return DEFAULT_FRAME;
  }
}

function transformPoint(node, point) {
  const x = point[0];
  const y = point[1];
  const z = point[2];
  const m = node.matrix;
  if (m) {
    return [
      m[0] * x + m[4] * y + m[8] * z + m[12],
      m[1] * x + m[5] * y + m[9] * z + m[13],
      m[2] * x + m[6] * y + m[10] * z + m[14],
    ];
  }

  const scale = node.scale || [1, 1, 1];
  const rotation = node.rotation || [0, 0, 0, 1];
  const translation = node.translation || [0, 0, 0];
  const qx = rotation[0];
  const qy = rotation[1];
  const qz = rotation[2];
  const qw = rotation[3];
  const vx = x * scale[0];
  const vy = y * scale[1];
  const vz = z * scale[2];
  const cx = 2 * (qy * vz - qz * vy);
  const cy = 2 * (qz * vx - qx * vz);
  const cz = 2 * (qx * vy - qy * vx);
  return [
    vx + qw * cx + qy * cz - qz * cy + translation[0],
    vy + qw * cy + qz * cx - qx * cz + translation[1],
    vz + qw * cz + qx * cy - qy * cx + translation[2],
  ];
}

function frameForScene(gltf, aspectRatio) {
  const nodes = gltf.nodes || [];
  const meshes = gltf.meshes || [];
  const accessors = gltf.accessors || [];
  const scene = gltf.scenes?.[gltf.scene ?? 0];
  const children = new Set();
  nodes.forEach((node) => (node.children || []).forEach((id) => children.add(id)));
  const roots = scene ? scene.nodes || [] : nodes.map((_, id) => id).filter((id) => !children.has(id));
  const low = [Infinity, Infinity, Infinity];
  const high = [-Infinity, -Infinity, -Infinity];
  const ancestors = new Set();

  function addNode(id, parentTransform) {
    const node = nodes[id];
    if (!node || ancestors.has(id) || ancestors.size >= 128) return;
    ancestors.add(id);
    const transform = (point) => parentTransform(transformPoint(node, point));

    for (const primitive of meshes[node.mesh]?.primitives || []) {
      const position = accessors[primitive.attributes?.POSITION];
      const min = position?.min;
      const max = position?.max;
      if (min?.length !== 3 || max?.length !== 3 || !min.every(Number.isFinite) || !max.every(Number.isFinite)) continue;

      // glTF bounds are local to the mesh. Transform all eight corners into the scene.
      for (const x of [min[0], max[0]]) {
        for (const y of [min[1], max[1]]) {
          for (const z of [min[2], max[2]]) {
            const point = transform([x, y, z]);
            if (!point.every(Number.isFinite)) continue;
            point.forEach((value, axis) => {
              low[axis] = Math.min(low[axis], value);
              high[axis] = Math.max(high[axis], value);
            });
          }
        }
      }
    }

    (node.children || []).forEach((child) => addNode(child, transform));
    ancestors.delete(id);
  }

  roots.forEach((id) => addNode(id, (point) => point));
  const span = high.map((value, axis) => value - low[axis]);
  const widthWhileRotating = Math.hypot(span[0], span[2]);
  const extent = Math.max(span[1], widthWhileRotating / Math.min(aspectRatio, 1));
  if (!Number.isFinite(extent) || extent <= 0) return DEFAULT_FRAME;

  return {
    scale: 2.35 / extent,
    offset: high.map((value, axis) => -(value + low[axis]) / 2).join(' '),
  };
}

module.exports = { describeModel, readGlbFrame };
