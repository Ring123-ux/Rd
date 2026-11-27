const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadPage(name, api, wx = {}) {
  let definition;
  const social = {
    forMode: () => api, formatTime: String, displayUser: user => ({ ...user, label: user.display_name, initial: '?' }),
    keyFor: () => 'retry_' + Math.random().toString(36).slice(2),
    groupChatUrl: id => '/pages/chat/index?group=' + id,
  };
  const context = { Page: page => { definition = page; }, wx, console, setTimeout: () => 0, clearTimeout() {},
    require: module => module.endsWith('/social') ? social : {} };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../wechat/pages', name, 'index.js'), 'utf8'), context);
  const page = { ...definition, data: JSON.parse(JSON.stringify(definition.data)) };
  page.setData = updates => {
    for (const [key, value] of Object.entries(updates)) {
      const parts = key.replace(/\[(\d+)\]/g, '.$1').split('.');
      let target = page.data;
      for (const part of parts.slice(0, -1)) target = target[part];
      target[parts.at(-1)] = value;
    }
  };
  return page;
}

test('a backgrounded image download hydrates the chat when the page returns', async () => {
  const api = { photo: async () => '/local/avatar.jpg' };
  const page = loadPage('chat', api);
  page.onLoad({ group: 'a'.repeat(32), local: '0' });
  page.active = false;
  page.setData({ messages: [{ id: 1, sender: { avatar: '/api/social/member-media/u/avatar/1' }, avatarSrc: '', photo: '' }] });
  await page.loadImages();
  assert.equal(page.data.messages[0].avatarSrc, '');
  page.active = true;
  await page.loadImages();
  assert.equal(page.data.messages[0].avatarSrc, '/local/avatar.jpg');
});

test('group message retry reuses its submission key and preserves the draft', async () => {
  const calls = [];
  const api = { sendGroup: async (...args) => {
    calls.push(args);
    if (calls.length === 1) throw Error('temporary network error');
  } };
  const page = loadPage('chat', api);
  page.onLoad({ group: 'b'.repeat(32), local: '0' });
  page.active = true;
  page.refresh = async () => {};
  page.data.draft = '一起聊娃衣 😊';
  await page.send();
  assert.equal(page.data.draft, '一起聊娃衣 😊');
  await page.send();
  assert.equal(calls.length, 2);
  assert.deepEqual(calls[0], calls[1]);
  assert.equal(page.data.draft, '');
});

test('creating a group after a network interruption retries the same group request', async () => {
  const calls = [], routes = [];
  const api = { createGroup: async (...args) => {
    calls.push(args);
    if (calls.length === 1) throw Error('temporary network error');
    return { id: 'c'.repeat(32) };
  } };
  const page = loadPage('group', api, { redirectTo: request => routes.push(request.url) });
  page.id = ''; page.local = false; page.api = api;
  page.data.title = '下午茶'; page.data.selected = ['d'.repeat(32)];
  await page.save(); await page.save();
  assert.deepEqual(calls[0], calls[1]);
  assert.equal(routes[0], '/pages/chat/index?group=' + 'c'.repeat(32));
});
