const STATUSES = {
  queued: '排队中',
  pending: '排队中',
  running: '正在生成',
  succeeded: '已完成',
  partial_failure: '部分角度失败',
  failed: '生成失败',
  cancelled: '已取消',
};

function isRecordId(value) {
  return typeof value === 'string' && /^[a-f0-9]{32}$/.test(value);
}

function isGenerating(status) {
  return ['queued', 'pending', 'running'].includes(status);
}

function describeDesign(job) {
  const prompt = job.prompt || '';
  return {
    id: job.id,
    title: job.name || prompt.slice(0, 34) || '娃娃试穿',
    prompt,
    label: STATUSES[job.status] || '等待更新',
    imageCount: Object.keys(job.images || {}).length,
  };
}

module.exports = { isRecordId, isGenerating, describeDesign };
