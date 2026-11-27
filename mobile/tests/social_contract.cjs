const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');

const base = process.env.DOLLFIT_TEST_URL;
assert.match(base || '', /^http:\/\/127\.0\.0\.1:\d+\/$/, 'Use a disposable loopback test server');
const root = path.resolve(__dirname, '../wechat');
const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'dollfit-mini-contract-'));
const photo = process.env.DOLLFIT_TEST_PHOTO;
assert.ok(photo, 'Provide a generated test PNG as a data URL');

function nativeClient() {
  const storage = new Map(), files = new Map();
  let downloads = 0;
  const wx = {
    getStorageSync: key => storage.get(key),
    setStorageSync: (key, value) => storage.set(key, value),
    removeStorageSync: key => storage.delete(key),
    getDeviceInfo: () => ({ platform: 'windows' }),
    getFileSystemManager: () => ({
      access: ({ path: target, success, fail }) => fs.existsSync(target) ? success() : fail(),
      copyFile: ({ srcPath, destPath, success, fail }) => {
        try { fs.copyFileSync(srcPath, destPath); success(); } catch (error) { fail(error); }
      },
    }),
    request(options) {
      fetch(options.url, { method: options.method, headers: options.header,
        body: options.data === undefined ? undefined : JSON.stringify(options.data) })
        .then(async response => options.success({ statusCode: response.status, data: await response.json(),
          header: {}, cookies: response.headers.getSetCookie() }))
        .catch(error => options.fail({ errMsg: error.message }));
    },
    downloadFile(options) {
      downloads++;
      fetch(options.url, { headers: options.header }).then(async response => {
        const target = options.filePath || path.join(directory, String(Math.random()));
        if (response.ok) fs.writeFileSync(target, Buffer.from(await response.arrayBuffer()));
        files.set(options.url, target);
        options.success({ statusCode: response.status, tempFilePath: target });
      }).catch(error => options.fail({ errMsg: error.message }));
    },
  };
  const modules = new Map();
  function load(name) {
    if (modules.has(name)) return modules.get(name);
    const context = { wx, module: { exports: {} }, console, setTimeout, clearTimeout,
      require: request => load(path.posix.normalize(path.posix.join(path.posix.dirname(name), request + '.js'))) };
    let source = fs.readFileSync(path.join(root, name), 'utf8');
    source = source.replace("'https://rd-1-2co1.onrender.com/'", JSON.stringify(base));
    vm.runInNewContext(source, context, { filename: name });
    modules.set(name, context.module.exports);
    return context.module.exports;
  }
  const api = load('services/dollfit.js'), social = load('services/social.js').forMode(false);
  return { api, social, get downloads() { return downloads; } };
}

async function main() {
  const alice = nativeClient(), bob = nativeClient();
  const a = (await alice.api.authenticate(false, { username: 'previewowner', password: 'DollFit-local-preview-only' })).user;
  const b = (await bob.api.authenticate(false, { username: 'previewfriend', password: 'DollFit-local-preview-only' })).user;
  assert.equal(alice.api.getMeasurementFields().length, 13);
  const group = await alice.social.createGroup('小程序联调群', [b.id], 'mini_group_' + Date.now());
  const sent = await bob.social.sendGroup(group.id, '来自小程序服务层的消息 😊', 'mini_send_' + Date.now(), photo);
  const history = await alice.social.groupMessages(group.id);
  assert.equal(history.messages[0].id, sent.id);
  const downloaded = await alice.social.photo(history.messages[0].photo);
  assert.ok(fs.statSync(downloaded).size > 0);
  const count = alice.downloads;
  assert.equal(await alice.social.photo(history.messages[0].photo), downloaded);
  assert.equal(alice.downloads, count, 'A second image open reuses the account-scoped native cache');
  await alice.social.readGroup(group.id, sent.id);
  const listed = await alice.social.groups();
  assert.equal(listed.groups.find(item => item.id === group.id).unread, 0);
  await alice.social.renameGroup(group.id, '小程序与网站共同的小群');
  assert.equal((await bob.social.group(group.id)).title, '小程序与网站共同的小群');
  await bob.social.saveMember({ nickname: '联调娃友', avatar: photo });
  const member = await alice.social.member(b.id);
  assert.ok(fs.statSync(await alice.social.photo(member.user.avatar)).size > 0);
  const direct = await alice.social.send(b.id, '私聊也能收图', 'mini_direct_' + Date.now(), photo);
  const inbox = await bob.social.messages(a.id);
  assert.ok(inbox.messages.some(message => message.id === direct.id && message.photo));
  const profile = await alice.api.saveProfile({ name: '小程序档案联调', height_cm: 17, gender: 'female',
    notes: '六分体特殊体', manual_measurements_cm: { chest: 9.75 }, views: { front: photo, left: process.env.DOLLFIT_TEST_SIDE } });
  const exportPath = await alice.api.downloadTailoring(profile.id);
  assert.ok(fs.readFileSync(exportPath, 'utf8').includes('9.75'));
  await alice.api.saveProfile({ profile_id: profile.id, name: profile.name, height_cm: 17, gender: 'female',
    notes: '定制备注已更新', manual_measurements_cm: { chest: 10.2 }, views: {} });
  const nextExport = await alice.api.downloadTailoring(profile.id);
  assert.ok(fs.readFileSync(nextExport, 'utf8').includes('10.2'), 'A changed tailoring profile is downloaded fresh');
  await alice.social.leaveGroup(group.id);
  await assert.rejects(() => alice.social.groupMessages(group.id));
  await alice.api.logout();
  await assert.rejects(() => alice.social.photo(member.user.avatar));
  console.log('Mini-program services passed real HTTP account, group, avatar, image cache and tailoring export checks.');
}

main().catch(error => { console.error(error); process.exitCode = 1; });
