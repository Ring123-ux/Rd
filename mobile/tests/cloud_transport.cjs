const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');

function harness(handler, shared = {}) {
  const directory = shared.directory || fs.mkdtempSync(path.join(os.tmpdir(), 'dollfit-cloud-test-'));
  const storage = shared.storage || new Map(), calls = [], cache = new Map();
  let inits = 0;
  const methods = {
    access(o) { fs.access(o.path, e => e ? o.fail(e) : o.success({})); },
    writeFile(o) { fs.writeFile(o.filePath, Buffer.from(o.data), e => e ? o.fail(e) : o.success({})); },
    appendFile(o) { fs.appendFile(o.filePath, Buffer.from(o.data), e => e ? o.fail(e) : o.success({})); },
    rename(o) { fs.rename(o.oldPath, o.newPath, e => e ? o.fail(e) : o.success({})); },
    copyFile(o) { fs.copyFile(o.srcPath, o.destPath, e => e ? o.fail(e) : o.success({})); },
    unlink(o) { fs.unlink(o.filePath, e => e ? o.fail?.(e) : o.success?.({})); },
  };
  const wx = {
    env: { USER_DATA_PATH: directory },
    getFileSystemManager: () => methods,
    getStorageSync: key => storage.get(key), setStorageSync: (key, value) => storage.set(key, value), removeStorageSync: key => storage.delete(key),
    request() { throw Error('Unexpected public HTTP request'); }, downloadFile() { throw Error('Unexpected public HTTP download'); },
    cloud: { init() { inits++; }, async callContainer(options) { calls.push(options); return handler(options); } },
  };
  function load(file) {
    if (cache.has(file)) return cache.get(file).exports;
    const module = { exports: {} }; cache.set(file, module);
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../wechat/services', file + '.js'), 'utf8'), {
      wx, module, console, Uint8Array, ArrayBuffer, unescape, encodeURIComponent,
      setTimeout: callback => setTimeout(callback, 0),
      require: name => load(name.replace('./', '')),
    }, { filename: file });
    return module.exports;
  }
  return { load, calls, directory, storage, get inits() { return inits; } };
}

const endpoint = { type: 'cloudrun', env: 'tiny-hornet-d4g7offy329a86791', service: 'dollfit' };
const ok = (data, header = {}) => ({ statusCode: 200, data, header });

test('login, account storage and social mutations use only callContainer with native session headers', async () => {
  const session = 's'.repeat(48), guest = 'g'.repeat(32) + '.' + 'a'.repeat(64);
  const h = harness(o => {
    assert.equal(o.config.env, endpoint.env); assert.equal(o.header['X-WX-SERVICE'], 'dollfit');
    if (o.path === '/api/bootstrap') return ok({ token: 'csrf', user: o.header['X-DollFit-Session'] === session ? { id: 'u' } : null }, { 'X-DollFit-Guest': guest });
    if (o.path === '/api/auth/login') {
      assert.equal(o.header['X-DollFit-Guest'], guest); assert.equal(o.header['X-DollFit-Token'], 'csrf');
      return ok({ user: { id: 'u' } }, { 'X-DollFit-Session': session });
    }
    assert.equal(o.header['X-DollFit-Session'], session);
    assert.equal(o.header['Idempotency-Key'], 'message-once');
    return ok({ saved: true });
  });
  const client = h.load('connection').createConnection(endpoint, 60000, true);
  assert.equal((await client.authenticate(false, { username: 'alice', password: '123456' })).user.id, 'u');
  await client.write('social/send', { text: '测试' }, 'message-once');
  assert.equal(h.inits, 1);
  const restored = h.load('connection').createConnection(endpoint, 60000, true);
  assert.equal((await restored.bootstrap()).user.id, 'u');
});

test('business mutations are not resubmitted after an ambiguous network failure', async () => {
  let writes = 0;
  const h = harness(o => {
    if (o.path === '/api/bootstrap') return ok({ token: 'csrf', user: { id: 'u' } });
    writes++; throw { errMsg: 'network timeout' };
  });
  const client = h.load('connection').createConnection(endpoint);
  await assert.rejects(() => client.write('tripo', { job_id: 'a'.repeat(32) }, 'generate-once'));
  assert.equal(writes, 1);
});

test('large UTF-8 requests upload ordered binary parts then submit the business action once', async () => {
  const chunks = [];
  const h = harness(o => {
    if (o.path.startsWith('/api/mobile-upload/')) {
      assert.equal(o.header['X-DollFit-Target'], '/api/profile'); chunks.push(Buffer.from(o.data)); return ok({ uploaded: true });
    }
    assert.equal(o.path, '/api/profile');
    assert.equal(o.data.bytes, Buffer.concat(chunks).length);
    assert.equal(JSON.parse(Buffer.concat(chunks)).notes.length, 800000);
    return ok({ id: 'p' });
  });
  await h.load('cloud-transport').request('/api/profile', 'POST', { notes: '娃'.repeat(800000) }, {});
  assert.equal(chunks.length, 3); assert.equal(h.calls.filter(o => o.path === '/api/profile').length, 1);
});

test('range download preserves exact bytes, deduplicates parallel reads, and caches across client restarts', async () => {
  const bytes = Buffer.alloc(2 * 1024 * 1024 + 79, 0x5a);
  const url = '/media/design/' + 'a'.repeat(32) + '/tripo_model.glb';
  let downloads = 0;
  const h = harness(o => {
    if (o.path === '/api/bootstrap') return ok({ token: 'csrf', user: null });
    downloads++; assert.equal(o.responseType, 'arraybuffer');
    const [, start, end] = /bytes=(\d+)-(\d+)/.exec(o.header.Range).map(Number);
    const last = Math.min(end, bytes.length - 1), part = bytes.subarray(start, last + 1);
    return { statusCode: 206, data: Uint8Array.from(part).buffer, header: { ETag: 'fixed', 'Content-Range': `bytes ${start}-${last}/${bytes.length}` } };
  });
  const client = h.load('connection').createConnection(endpoint, 60000, true);
  const files = await Promise.all([client.download(url), client.download(url)]);
  assert.equal(files[0], files[1]); assert.deepEqual(fs.readFileSync(files[0]), bytes); assert.equal(downloads, 3);
  const restarted = h.load('connection').createConnection(endpoint, 60000, true);
  assert.equal(await restarted.download(url), files[0]); assert.equal(downloads, 3);
});

test('changed or malformed ranges never produce a saved GLB', async () => {
  const h = harness(() => ({ statusCode: 206, data: new ArrayBuffer(10), header: { 'Content-Range': 'bytes 99-108/200' } }));
  await assert.rejects(() => h.load('cloud-transport').download('/media/test.glb', {}, fn => fn()), /分段校验/);
  assert.equal(fs.readdirSync(h.directory).filter(name => name.endsWith('.glb')).length, 0);
});

test('missing CloudBase support fails visibly and never falls back to Render', async () => {
  const h = harness(() => { throw { errMsg: 'Your server is Forbidden For CallContainer' }; });
  await assert.rejects(() => h.load('cloud-transport').request('/api/bootstrap', 'GET'), /访问权限/);
  assert.equal(h.calls.length, 1);
  const source = fs.readFileSync(path.join(__dirname, '../wechat/services/api-environment.js'), 'utf8');
  assert.doesNotMatch(source, /onrender\.com|127\.0\.0\.1/);
});
