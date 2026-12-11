const { connection } = require('./dollfit');

const productId = /^[a-f0-9]{32}$/;
const statuses = { draft: '草稿', listed: '已上架', unlisted: '已下架' };
const fitFields = [
  { key: 'family', title: '娃体类型' },
  { key: 'brand', title: '品牌' },
  { key: 'model', title: '型号' },
  { key: 'version', title: '体型版本' },
];

function params(values) {
  return Object.entries(values)
    .filter(([, value]) => value !== '' && value !== undefined && value !== null)
    .map(([key, value]) => key + '=' + encodeURIComponent(value))
    .join('&');
}

function cents(value) {
  if (!/^\d{1,6}(\.\d{1,2})?$/.test(value)) throw new Error('请填写有效的人民币金额，最多两位小数。');
  const [whole, decimals = ''] = value.split('.');
  return Number(whole) * 100 + Number(decimals.padEnd(2, '0'));
}

function money(value) {
  return '¥' + (value / 100).toFixed(2);
}

function photoPath(value) {
  return /^\/api\/catalog\/photo\/[a-f0-9]{32}$/.test(value || '') ? value : '';
}

async function photoUrl(value) {
  const path = photoPath(value);
  return path ? connection.download(path).catch(() => '') : '';
}

function privatePhoto(value) {
  const path = photoPath(value);
  if (!path) return Promise.reject(new Error('商品照片地址无效。'));
  return connection.download(path);
}

function fitLabel(fit) {
  return fitFields.map(field => fit[field.key]).filter(Boolean).join(' · ');
}

async function tile(product) {
  const { min_price_fen: low, max_price_fen: high, fit } = product;
  return {
    ...product,
    image: await photoUrl(product.cover),
    price: money(low) + (low === high ? '' : ' 起'),
    stockLabel: product.variant_in_stock ? '有现货' : product.available ? '部分规格有现货' : '缺货',
    fitNote: fit === 'match' ? '适配当前娃体' : fit ? '需核对尺寸' : '',
  };
}

function listing(filters = {}) {
  return connection.read('catalog/products?' + params(filters));
}

function detail(id, own = false) {
  if (!productId.test(id)) return Promise.reject(new Error('商品编号无效。'));
  return connection.read('catalog/' + (own ? 'own/' : 'product/') + id);
}

function userMessage(error, missing = '网站暂未提供商品目录。') {
  return error.status === 404 ? missing : error.message;
}

module.exports = {
  statuses, fitFields, cents, money, fitLabel, tile, photoUrl, privatePhoto, listing, detail, userMessage,
  access: () => connection.read('catalog/access'),
  own: () => connection.read('catalog/own'),
  save: (body, key) => connection.write('catalog/save', body, key),
  status: (id, revision, status) => connection.write('catalog/status', { id, revision, status }),
  merchantAccess: (username, active) => connection.write('catalog/merchant-access', { username, active }),
  cart: () => connection.read('catalog/cart'),
  addToCart: (product, variant, key) => connection.write('catalog/cart-add', { product, variant }, key),
  setCart: (product, variant, quantity) => connection.write('catalog/cart-set', { product, variant, quantity }),
  shoppingInbox: () => connection.read('catalog/shopping-inbox'),
  shoppingThread: (id, before) => connection.read('catalog/shopping-thread/' + id + (before ? '?before=' + before : '')),
  openShopping: product => connection.write('catalog/shopping-open', { product }),
  sendShopping: (message, key) => connection.write('catalog/shopping-send', message, key),
  readShopping: (id, through) => connection.write('catalog/shopping-read', { id, through }),
  productUrl: (id, variant = '', preview = false) => '/pages/product/index?' + params({ id, variant, preview: preview ? '1' : '' }),
};
