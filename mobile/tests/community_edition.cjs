const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '../wechat');

test('community package has no creation pages or native calls into removed AI endpoints', () => {
  const app = JSON.parse(fs.readFileSync(path.join(root, 'app.json'), 'utf8'));
  assert.ok(!app.pages.includes('pages/design/index'));
  assert.ok(!app.pages.includes('pages/website/index'));
  for (const page of app.pages) assert.ok(fs.existsSync(path.join(root, page + '.js')), page);
  function inspect(directory) {
    for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
      const file = path.join(directory, item.name);
      if (item.isDirectory()) inspect(file);
      else if (/\.(js|wxml)$/.test(file)) {
        const source = fs.readFileSync(file, 'utf8');
        assert.doesNotMatch(source, /\.(submitDesign|submitModel|retryDesign|startMeasurement)\(|bindtap="(generateAvatar|startModel|retryViews|startDesign)"|pages\/design\/index/, file);
      }
    }
  }
  inspect(root);
  const ui = require('../wechat/services/studio-ui');
  assert.equal(ui.forms.reference, undefined);
  assert.deepEqual(Object.keys(ui.forms.look.fields.find(field => field.key === 'source').options), ['real']);
});

test('wardrobe gallery still opens saved images and an existing model without generation controls', async () => {
  let page;
  const job = { id: 'a'.repeat(32), name: '已有穿搭', images: { front: '/media/front.png' }, tripo: { model_url: '/media/model.glb' } };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'pages/outfit/index.js'), 'utf8'), {
    Page: value => { page = value; }, wx: {},
    require: name => name.endsWith('/dollfit') ? { getDesign: async () => job } : require(path.join(root, 'services', name.split('/').pop())),
  });
  page.setData = data => Object.assign(page.data, data);
  page.onLoad({ id: job.id }); page.visible = true;
  await page.refresh();
  assert.equal(page.data.photos.length, 1); assert.equal(page.data.storedModel, true);
  assert.equal(page.startModel, undefined); assert.equal(page.retryViews, undefined);
});
