const dollfit = require('../../services/dollfit');
const catalog = require('../../services/catalog');
const { choosePhoto, readPhoto } = require('../../services/photos');
const { keyFor } = require('../../services/social');

function emptyFit() {
  return { family: '', brand: '', model: '', version: '' };
}

function editorProduct(product = {}) {
  const { id, revision, title = '', description = '', size_guide = '', status = 'draft' } = product;
  return {
    id, revision, title, description, size_guide, status,
    statusLabel: catalog.statuses[status],
    variants: (product.variants || []).map(variant => ({
      ...variant,
      price: (variant.price_fen / 100).toFixed(2),
      stockText: String(variant.stock),
    })),
  };
}

Page({
  data: {
    access: null, rows: [], form: null, photos: [], fitFields: catalog.fitFields,
    adminName: '', busy: false, error: '',
  },
  onLoad() {
    this.photoData = new Map();
    this.refresh();
  },
  async run(task) {
    if (this.data.busy) return;
    this.setData({ busy: true, error: '' });
    try {
      await task();
    } catch (error) {
      if (error.status === 401) {
        this.photoData.clear();
        this.setData({ access: null, rows: [], form: null, photos: [] });
      }
      this.setData({
        error: error.status === 409 ? '商品已在别处修改，请关闭编辑后重新载入。' : error.message,
      });
    } finally {
      this.setData({ busy: false });
    }
  },
  refresh() {
    return this.run(async () => {
      await dollfit.bootstrap();
      let access;
      try { access = await catalog.access(); }
      catch (error) { throw new Error(catalog.userMessage(error)); }
      this.setData({ access, rows: [] });
      if (access.seller) await this.loadRows();
    });
  },
  async loadRows() {
    const result = await catalog.own();
    this.setData({ rows: result.products.map(row => ({ ...row, statusLabel: catalog.statuses[row.status] })) });
  },
  async showEditor(product) {
    this.photoData.clear();
    this.saveKey = keyFor('catalog');
    const photos = await Promise.all((product?.images || []).map(async item => ({
      id: item.id, key: item.id, src: await catalog.privatePhoto(item.url).catch(() => ''),
    })));
    this.setData({ form: editorProduct(product), photos });
  },
  create() {
    if (this.data.access?.seller) return this.run(() => this.showEditor());
  },
  edit(event) {
    return this.run(async () => {
      const product = await catalog.detail(event.currentTarget.dataset.id, true);
      await this.showEditor(product);
    });
  },
  close() {
    if (this.data.busy) return;
    this.photoData.clear();
    this.setData({ form: null, photos: [], error: '' });
    this.refresh();
  },
  field(event) {
    const name = event.currentTarget.dataset.field;
    this.setData({ ['form.' + name]: event.detail.value });
  },
  variantField(event) {
    const { index, field } = event.currentTarget.dataset;
    this.setData({ ['form.variants[' + index + '].' + field]: event.detail.value });
  },
  fitField(event) {
    const { index, fit, field } = event.currentTarget.dataset;
    this.setData({ ['form.variants[' + index + '].fits[' + fit + '].' + field]: event.detail.value });
  },
  addVariant() {
    if (this.data.form.variants.length >= 20) return;
    const variant = { label: '', price: '', stockText: '0', fits: [emptyFit()] };
    this.setData({ 'form.variants': this.data.form.variants.concat(variant) });
  },
  removeVariant(event) {
    const index = Number(event.currentTarget.dataset.index);
    this.setData({ 'form.variants': this.data.form.variants.filter((row, position) => position !== index) });
  },
  addFit(event) {
    const index = Number(event.currentTarget.dataset.index);
    const variant = this.data.form.variants[index];
    if (variant.fits.length >= 8) return;
    this.setData({ ['form.variants[' + index + '].fits']: variant.fits.concat(emptyFit()) });
  },
  removeFit(event) {
    const index = Number(event.currentTarget.dataset.index);
    const fit = Number(event.currentTarget.dataset.fit);
    const variant = this.data.form.variants[index];
    this.setData({ ['form.variants[' + index + '].fits']: variant.fits.filter((row, position) => position !== fit) });
  },
  addPhoto() {
    return this.run(async () => {
      if (this.data.photos.length >= 4) return;
      const file = await choosePhoto();
      if (!file) return;
      const key = keyFor('photo');
      this.photoData.set(key, await readPhoto(file));
      this.setData({ photos: this.data.photos.concat({ key, src: file.path }) });
    });
  },
  moveCover(event) {
    const key = event.currentTarget.dataset.key;
    const photo = this.data.photos.find(row => row.key === key);
    if (photo) this.setData({ photos: [photo, ...this.data.photos.filter(row => row.key !== key)] });
  },
  removePhoto(event) {
    const key = event.currentTarget.dataset.key;
    this.photoData.delete(key);
    this.setData({ photos: this.data.photos.filter(row => row.key !== key) });
  },
  payload() {
    const form = this.data.form;
    const variants = form.variants.map(variant => {
      const price = catalog.cents(variant.price.trim());
      if (price < 1) throw new Error('规格价格须大于零。');
      const count = variant.stockText.trim();
      if (!/^\d{1,6}$/.test(count)) throw new Error('库存须为 0 至 999999 的整数。');
      const fits = variant.fits.map(fit => Object.fromEntries(catalog.fitFields.map(({ key }) => [key, (fit[key] || '').trim()])))
        .filter(fit => Object.values(fit).some(Boolean));
      return { ...(variant.id ? { id: variant.id } : {}), label: variant.label.trim(), price_fen: price, stock: Number(count), fits };
    });
    const images = this.data.photos.map(photo => photo.id ? { id: photo.id } : { data: this.photoData.get(photo.key) });
    return {
      ...(form.id ? { id: form.id, revision: form.revision } : {}),
      title: form.title.trim(), description: form.description.trim(), size_guide: form.size_guide.trim(), variants, images,
    };
  },
  async saveCurrent() {
    const body = this.payload();
    const saved = await catalog.save(body, body.id ? undefined : this.saveKey);
    await this.showEditor(saved);
    await this.loadRows();
    return saved;
  },
  save() {
    return this.run(async () => {
      await this.saveCurrent();
      wx.showToast({ title: '已保存' });
    });
  },
  preview() {
    return this.run(async () => {
      const saved = await this.saveCurrent();
      wx.navigateTo({ url: catalog.productUrl(saved.id, '', true) });
    });
  },
  changeStatus(event) {
    const status = event.currentTarget.dataset.status;
    return this.run(async () => {
      const current = status === 'listed' ? await this.saveCurrent() : this.data.form;
      if (!current?.id) throw new Error('请先保存商品。');
      const updated = await catalog.status(current.id, current.revision, status);
      await this.showEditor(updated);
      await this.loadRows();
      wx.showToast({ title: catalog.statuses[status] });
    });
  },
  adminInput(event) { this.setData({ adminName: event.detail.value }); },
  grant(event) {
    const enabled = event.currentTarget.dataset.enabled === '1';
    const username = this.data.adminName.trim();
    if (!username) return this.setData({ error: '请输入商家的网站用户名。' });
    wx.showModal({
      title: enabled ? '开通商家' : '停用商家',
      content: enabled ? '为 ' + username + ' 开通商品管理权限？' : '停用 ' + username + ' 会下架该账号在售的商品。',
      success: ({ confirm }) => {
        if (confirm) this.run(async () => {
          await catalog.merchantAccess(username, enabled);
          this.setData({ adminName: '', access: await catalog.access() });
          if (this.data.access.seller) await this.loadRows();
          wx.showToast({ title: '权限已更新' });
        });
      },
    });
  },
  login() { wx.navigateTo({ url: '/pages/profiles/index' }); },
});
