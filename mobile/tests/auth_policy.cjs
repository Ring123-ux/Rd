const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function page(invited) {
  let definition;
  const calls = [];
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../wechat/pages/profiles/index.js'), 'utf8'), {
    Page(value) { definition = value; }, wx: {}, console,
    require(name) { return name.endsWith('/dollfit') ? {
      async authenticate(register, form) { calls.push({ register, ...form }); return { user: { id: 'u', name: 'alice' }, profiles: [] }; },
    } : { selectDoll() {} }; },
  });
  const p = { ...definition, data: { ...definition.data, register: true, invitationRequired: invited } };
  p.setData = update => Object.assign(p.data, update);
  p.showAccount = () => {};
  return { p, calls };
}

for (const invited of [false, true]) {
  test('native registration enforces 6–10 characters with invitation=' + invited, async () => {
    const { p, calls } = page(invited);
    for (const value of ['12345', '12345678901']) {
      await p.submitAccount({ detail: { value: { username: 'alice', password: value, invite_code: 'valid-invite' } } });
      assert.match(p.data.error, /6至10/);
    }
    assert.equal(calls.length, 0);
    for (const value of ['123456', '1234567890']) {
      p.data.register = true;
      await p.submitAccount({ detail: { value: { username: 'alice', password: value, invite_code: 'valid-invite' } } });
    }
    assert.equal(calls.length, 2);
    assert.equal(Object.hasOwn(calls[0], 'invite_code'), invited);
  });
}

test('native login keeps an existing long password compatible', async () => {
  const { p, calls } = page(false);
  p.data.register = false;
  await p.submitAccount({ detail: { value: { username: 'alice', password: 'an-existing-long-password' } } });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].password, 'an-existing-long-password');
});
