const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');

const cloud = Boolean(process.env.DOLLFIT_TEST_CLOUD_URL);
const base = process.env.DOLLFIT_TEST_CLOUD_URL || process.env.DOLLFIT_TEST_URL;
if (cloud) assert.equal(base, 'https://dollfit-364006-8-1316404305.sh.run.tcloudbase.com/', 'Only the explicitly selected CloudBase service can be tested');
else assert.match(base || '', /^http:\/\/127\.0\.0\.1:\d+\/$/, 'Use a disposable loopback test server');
const root = path.resolve(__dirname, '../wechat');
const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'dollfit-mini-contract-'));
const photo = process.env.DOLLFIT_TEST_PHOTO || (process.env.DOLLFIT_TEST_PHOTO_FILE
  ? 'data:image/png;base64,' + fs.readFileSync(process.env.DOLLFIT_TEST_PHOTO_FILE).toString('base64') : '');
const sidePhoto = process.env.DOLLFIT_TEST_SIDE || (process.env.DOLLFIT_TEST_SIDE_FILE
  ? 'data:image/png;base64,' + fs.readFileSync(process.env.DOLLFIT_TEST_SIDE_FILE).toString('base64') : '');
assert.ok(photo, 'Provide a generated test PNG as a data URL');

function nativeClient() {
  const storage = new Map(), files = new Map();
  let downloads = 0;
  const wx = {
    env: { USER_DATA_PATH: directory },
    cloud: {
      init() {},
      async callContainer(options) {
        if (process.env.DOLLFIT_TEST_TRACE === 'true') console.log('[cloud check]', options.method, options.path);
        assert.equal(options.config.env, 'tiny-hornet-d4g7offy329a86791');
        assert.equal(options.header['X-WX-SERVICE'], 'dollfit');
        if (options.responseType === 'arraybuffer') downloads++;
        const binary = options.data instanceof ArrayBuffer;
        const response = await fetch(base.slice(0, -1) + options.path, { method: options.method, headers: options.header,
          signal: AbortSignal.timeout(options.timeout || 60000),
          body: options.data === undefined ? undefined : binary ? Buffer.from(options.data) : JSON.stringify(options.data) });
        let data;
        if (options.responseType === 'arraybuffer') data = await response.arrayBuffer();
        else { const text = await response.text(); try { data = JSON.parse(text); } catch (_) { data = text; } }
        return { statusCode: response.status, data, header: Object.fromEntries(response.headers) };
      },
    },
    getStorageSync: key => storage.get(key),
    setStorageSync: (key, value) => storage.set(key, value),
    removeStorageSync: key => storage.delete(key),
    getDeviceInfo: () => ({ platform: 'windows' }),
    getFileSystemManager: () => ({
      statSync: target => fs.statSync(target),
      writeFile: ({ filePath, data, success, fail }) => fs.writeFile(filePath, Buffer.from(data), error => error ? fail(error) : success()),
      appendFile: ({ filePath, data, success, fail }) => fs.appendFile(filePath, Buffer.from(data), error => error ? fail(error) : success()),
      rename: ({ oldPath, newPath, success, fail }) => fs.rename(oldPath, newPath, error => error ? fail(error) : success()),
      unlink: ({ filePath, success, fail }) => fs.unlink(filePath, error => error ? fail?.(error) : success?.()),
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
    const context = { wx, module: { exports: {} }, console, setTimeout, clearTimeout, ArrayBuffer, Uint8Array,
      require: request => load(path.posix.normalize(path.posix.join(path.posix.dirname(name), request + '.js'))) };
    let source = fs.readFileSync(path.join(root, name), 'utf8');
    if (name === 'services/api-environment.js' && !cloud) source = 'module.exports = {endpoint: ' + JSON.stringify(base) + ', apiUrl: ' + JSON.stringify(base) + ', isDevtools: () => false};';
    vm.runInNewContext(source, context, { filename: name });
    modules.set(name, context.module.exports);
    return context.module.exports;
  }
  const api = load('services/dollfit.js'), social = load('services/social.js').forMode(false);
  return { api, social, get downloads() { return downloads; } };
}

async function main() {
  const alice = nativeClient(), bob = nativeClient();
  if (cloud) {
    const state = await alice.api.bootstrap();
    assert.equal(state.features.ai_generation, false, 'Test only the deployed community edition');
    assert.equal(state.features.ai_measurement, false);
  }
  const quick = process.env.DOLLFIT_TEST_NICKNAME === 'true';
  const suffix = Date.now().toString(36);
  const a = (await (quick ? alice.api.enterTest('原生昵称联调') : alice.api.authenticate(cloud, { username: cloud ? 'qa_a_' + suffix : 'previewowner', password: cloud ? 'TestQa6789' : 'DollFit-local-preview-only' }))).user;
  const b = (await (quick ? bob.api.enterTest('原生昵称联调') : bob.api.authenticate(cloud, { username: cloud ? 'qa_b_' + suffix : 'previewfriend', password: cloud ? 'TestQa6789' : 'DollFit-local-preview-only' }))).user;
  if (quick) {
    const art=require('../wechat/services/mosslight-art');
    const artPath=await alice.social.artwork(art.atlases.cream),afterFirst=alice.downloads;
    assert.ok(fs.statSync(artPath).size>10000);
    assert.equal(await alice.social.artwork(art.atlases.cream),artPath);
    assert.equal(alice.downloads,afterFirst);
    await assert.rejects(()=>alice.social.artwork('/assets/../.env'));
    assert.notEqual(a.id, b.id);
    assert.equal((await alice.api.bootstrap()).user.id, a.id);
    const token = 'c'.repeat(32), town = await alice.social.worldWrite('join', {client_id:token});
    const layout = town.visiting.room_layout; layout.wall = 'sky';
    const saved = await alice.social.worldWrite('room-save', {client_id:token,revision:town.visiting.layout_revision,layout});
    assert.equal(saved.room_layout.wall, 'sky');
  }
  assert.equal(alice.api.getMeasurementFields().length, 13);
  if(!(await alice.social.contacts()).friends.some(member=>member.id===b.id)){
    await alice.social.friend(b.id,'request');
    await bob.social.friend(a.id,'accept');
  }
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
    notes: '六分体特殊体', manual_measurements_cm: { chest: 9.75 }, views: { front: photo, left: sidePhoto } });
  const exportPath = await alice.api.downloadTailoring(profile.id);
  assert.ok(fs.readFileSync(exportPath, 'utf8').includes('9.75'));
  await alice.api.saveProfile({ profile_id: profile.id, name: profile.name, height_cm: 17, gender: 'female',
    notes: '定制备注已更新', manual_measurements_cm: { chest: 10.2 }, views: {} });
  const nextExport = await alice.api.downloadTailoring(profile.id);
  assert.ok(fs.readFileSync(nextExport, 'utf8').includes('10.2'), 'A changed tailoring profile is downloaded fresh');
  const doll = await alice.social.studioWrite('doll-save', {
    profile_id:profile.id,name:'小草莓',brand:'自制',model:'17cm特体',style:'森系',cover:photo,visible:true
  });
  assert.ok(fs.statSync(await bob.social.photo(doll.cover)).size > 0);
  const look = await alice.social.publishLook({text:'小程序穿搭卡',photos:[photo],look:{
    doll_id:doll.id,source:'real',style:'森系',fit:'袖口合适',allow_reference:true
  }},'mini_look_'+Date.now());
  await bob.social.studioWrite('save-look',{post_id:look.id,saved:true});
  assert.ok((await bob.social.filteredFeed('saved=1&source=real')).posts.some(row=>row.id===look.id&&row.saved));
  assert.equal((await bob.social.studioRead('look/'+look.id)).look.fit,'袖口合适');
  assert.equal((await bob.social.studioRead('reference/'+look.id)).references.length,1);
  await bob.social.studioWrite('maker-save',{style:'森系',availability:'open',works:[]});
  let request=await alice.social.studioWrite('request-create',{maker_id:b.id,profile_id:profile.id,title:'小裙子',photos:[photo],
    extra_sizes:{head:12},dressing:'背部开口'},'mini_brief_'+Date.now());
  assert.ok(fs.statSync(await bob.social.photo(request.photos[0])).size>0);
  assert.equal(request.snapshot.measurements_cm.chest,10.2);
  assert.ok((await bob.social.messages(a.id)).messages.some(message=>message.card?.id===request.id));
  request=await bob.social.studioWrite('request-quote',{id:request.id,revision:request.revision,
    price:'150元',material:'棉布',schedule:'两周',confirmed_sizes:'胸围10.2cm + 松量',terms:'一套裙子'});
  request=await alice.social.studioWrite('request-confirm',{id:request.id,revision:request.revision});
  assert.equal(request.status,'accepted');
  const event=await alice.social.studioWrite('event-create',{title:'配色投票',kind:'poll',group_id:group.id,
    deadline:'2035-01-01',options:['粉白','奶油绿']},'mini_event_'+Date.now());
  const voted=await bob.social.studioWrite('vote',{id:event.id,choice:1});
  assert.equal(voted.choices[1].votes,1);
  const submission=await bob.social.studioWrite('event-submit',{id:event.id,text:'我的小裙子进度',photo},'mini_entry_'+Date.now());
  assert.ok(fs.statSync(await alice.social.photo(submission.entries[0].photo)).size>0);
  assert.equal((await bob.social.studioWrite('rsvp',{id:event.id,going:true})).participants,1);
  await alice.social.leaveGroup(group.id);
  await assert.rejects(() => alice.social.groupMessages(group.id));
  if (cloud) {
    await alice.social.deletePost(look.id);
    await alice.social.studioWrite('doll-save', { id: doll.id, profile_id: profile.id, name: '联调档案', brand: '自制', model: '17cm特体', visible: false });
  }
  await alice.api.logout();
  await assert.rejects(() => alice.social.photo(member.user.avatar));
  console.log('Mini-program services passed real HTTP account, group, avatar, image cache, public dolls, looks, reference permission, custom quotations, activity and tailoring export checks.');
}

main().catch(error => { console.error(error); process.exitCode = 1; });
