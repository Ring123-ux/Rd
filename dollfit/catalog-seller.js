'use strict';

(() => {
  const {$, request, priceFen, message, newKey} = CatalogUI;
  const form = $('#product-form');
  const merchantForm = $('#merchant-form');
  const pictureInput = $('#product-images');
  const status = $('#seller-status');
  const names = {draft: '草稿', listed: '已上架', unlisted: '已下架'};
  let token;
  let product = null;
  let photos = [];
  let products = [];
  let dirty = false;
  let busy = false;
  let readingPhotos = false;
  let draftKey;

  function stateActions() {
    const saved = Boolean(product?.id);
    $('#seller-product-state').textContent = names[product?.status || 'draft'];
    $('#seller-product-title').textContent = saved ? '编辑商品' : '新建草稿';
    $('#save-product').textContent = product?.status === 'listed' ? '保存商品' : '保存草稿';
    const preview = $('#preview-product');
    preview.hidden = !saved;
    if (saved) preview.href = 'shop.html?' + new URLSearchParams({preview: product.id});
    preview.setAttribute('aria-disabled', String(busy || readingPhotos || dirty));
    $('#list-product').hidden = !saved || product?.status === 'listed';
    $('#unlist-product').hidden = product?.status !== 'listed';
    $('#unlist-product').disabled = busy || readingPhotos;
    $('#list-product').disabled = busy || readingPhotos || dirty;
    $('#save-product').disabled = busy || readingPhotos;
  }

  function changed() {
    dirty = true;
    stateActions();
  }

  async function run(task) {
    if (busy || readingPhotos) return;
    busy = true;
    $('.seller-shell').setAttribute('aria-busy', 'true');
    message(status, '');
    for (const control of document.querySelectorAll('.seller-shell :is(input, select, textarea, button)')) {
      control.disabled = true;
    }
    stateActions();
    try {
      await task();
    } catch (error) {
      message(status, error.message, true);
      status.scrollIntoView({block: 'nearest'});
    } finally {
      busy = false;
      $('.seller-shell').removeAttribute('aria-busy');
      for (const control of document.querySelectorAll('.seller-shell :is(input, select, textarea, button)')) {
        control.disabled = false;
      }
      stateActions();
    }
  }

  function write(action, data, key = newKey()) {
    return request('catalog/' + action, {data, token, key});
  }

  function photoCard(photo, position) {
    const figure = document.createElement('figure');
    const image = document.createElement('img');
    image.src = photo.url || photo.data;
    image.alt = '商品照片 ' + (position + 1);
    const caption = document.createElement('figcaption');
    caption.textContent = position === 0 ? '封面' : '实物图 ' + (position + 1);
    figure.append(image, caption);
    if (position > 0) figure.append(button('设为封面', () => {
      photos.splice(position, 1);
      photos.unshift(photo);
      renderPhotos();
      changed();
    }));
    figure.append(button('移除照片', () => {
      photos.splice(position, 1);
      renderPhotos();
      changed();
    }));
    return figure;
  }

  function button(text, action) {
    const element = document.createElement('button');
    element.type = 'button';
    element.className = 'catalog-button';
    element.textContent = text;
    element.addEventListener('click', () => {
      if (!busy && !readingPhotos) action();
    });
    return element;
  }

  function renderPhotos() {
    $('#seller-photos').replaceChildren(...photos.map(photoCard));
  }

  function dataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('照片无法读取。'));
      reader.readAsDataURL(file);
    });
  }

  pictureInput.addEventListener('change', async () => {
    const files = Array.from(pictureInput.files);
    pictureInput.value = '';
    if (!files.length || busy || readingPhotos) return;
    if (files.length + photos.length > 4 || files.some(file => file.size > 4 * 1024 * 1024)) {
      message(status, '最多上传 4 张照片，每张不能超过 4 MB。', true);
      return;
    }
    readingPhotos = true;
    pictureInput.disabled = true;
    stateActions();
    try {
      photos.push(...(await Promise.all(files.map(dataURL))).map(data => ({data})));
      renderPhotos();
      changed();
      message(status, '');
    } catch (error) {
      message(status, error.message, true);
    } finally {
      readingPhotos = false;
      pictureInput.disabled = false;
      stateActions();
    }
  });

  function fitRow(container, fit = {}) {
    if (container.children.length >= 8) {
      message(status, '每个规格最多标注 8 个适配娃体。', true);
      return;
    }
    const row = $('#fit-template').content.firstElementChild.cloneNode(true);
    for (const input of row.querySelectorAll('[data-fit]')) input.value = fit[input.dataset.fit] || '';
    row.querySelector('.remove-fit').addEventListener('click', () => {
      row.remove();
      changed();
    });
    container.append(row);
  }

  function variantRow(variant = {}) {
    const container = $('#seller-variants');
    if (container.children.length >= 20) {
      message(status, '每件商品最多添加 20 个规格。', true);
      return;
    }
    const row = $('#variant-template').content.firstElementChild.cloneNode(true);
    if (variant.id) row.dataset.id = variant.id;
    row.querySelector('[data-field="label"]').value = variant.label || '';
    row.querySelector('[data-field="price"]').value = variant.price_fen ? (variant.price_fen / 100).toFixed(2) : '';
    row.querySelector('[data-field="stock"]').value = variant.stock ?? 0;
    const fits = row.querySelector('.variant-fits');
    for (const fit of variant.fits || []) fitRow(fits, fit);
    row.querySelector('.add-fit').addEventListener('click', () => {
      fitRow(fits);
      changed();
    });
    row.querySelector('.remove-variant').addEventListener('click', () => {
      row.remove();
      changed();
    });
    container.append(row);
  }

  function payload() {
    const data = Object.fromEntries(new FormData(form));
    data.images = photos.map(item => item.id ? {id: item.id} : {data: item.data});
    data.variants = Array.from($('#seller-variants').children, row => ({
      id: row.dataset.id,
      label: row.querySelector('[data-field="label"]').value,
      price_fen: priceFen(row.querySelector('[data-field="price"]').value),
      stock: Number(row.querySelector('[data-field="stock"]').value),
      fits: Array.from(row.querySelectorAll('.fit-fields'), fit => Object.fromEntries(
        Array.from(fit.querySelectorAll('[data-fit]'), input => [input.dataset.fit, input.value])
      )),
    }));
    if (product?.id) {
      data.id = product.id;
      data.revision = product.revision;
    }
    return data;
  }

  function renderProducts() {
    const list = $('#seller-products');
    list.replaceChildren();
    $('#seller-empty').hidden = Boolean(products.length);
    for (const item of products) {
      const control = document.createElement('button');
      control.type = 'button';
      control.setAttribute('aria-pressed', String(item.id === product?.id));
      const name = document.createElement('span');
      name.textContent = item.title || '未命名草稿';
      const state = document.createElement('span');
      state.className = 'pill';
      state.textContent = names[item.status];
      control.append(name, state);
      control.addEventListener('click', () => {
        if (busy || readingPhotos || !canSwitch()) return;
        run(async () => show(await request('catalog/own/' + item.id)));
      });
      list.append(control);
    }
  }

  function show(item) {
    product = item;
    draftKey = newKey();
    photos = item?.images || [];
    for (const key of ['title', 'description', 'size_guide']) form.elements[key].value = item?.[key] || '';
    $('#seller-variants').replaceChildren();
    for (const variant of item?.variants || []) variantRow(variant);
    renderPhotos();
    renderProducts();
    dirty = false;
    stateActions();
  }

  function canSwitch() {
    return !dirty || window.confirm('当前改动还没保存，确定切换商品吗？');
  }

  async function refreshList() {
    products = (await request('catalog/own')).products;
    renderProducts();
  }

  async function refreshAccess() {
    const permissions = await request('catalog/access');
    $('#seller-access').hidden = !permissions.admin;
    $('#seller-workspace').hidden = !permissions.seller;
    $('#seller-denied').hidden = permissions.seller || permissions.admin;
    $('#seller-login').hidden = permissions.signed_in;
    $('#denied-title').textContent = permissions.signed_in ? '当前账号尚无商品管理权限' : '请先登录';
    $('#denied-copy').textContent = permissions.signed_in ? '请联系管理员开通商家权限。' : '登录后可查看已开通的商家功能。';
    if (permissions.seller) await refreshList();
    else if (product || dirty) show(null);
  }

  merchantForm.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(merchantForm);
    run(async () => {
      const result = await write('merchant-access', {
        username: fields.get('username'), active: fields.get('active') === 'true',
      });
      await refreshAccess();
      message(status, result.username + (result.seller ? ' 已开通商家权限。' : ' 已停用商家权限，商品已下架。'));
    });
  });

  form.addEventListener('input', changed);
  form.addEventListener('submit', event => {
    event.preventDefault();
    let data;
    try {
      data = payload();
    } catch (error) {
      message(status, error.message, true);
      return;
    }
    run(async () => {
      show(await write('save', data, product ? newKey() : draftKey));
      await refreshList();
      message(status, product.status === 'listed' ? '商品已保存。' : '草稿已保存，可以预览商品。');
    });
  });
  $('#new-product').addEventListener('click', () => {
    if (!busy && !readingPhotos && canSwitch()) {
      show(null);
      form.elements.title.focus();
    }
  });
  $('#add-variant').addEventListener('click', () => {
    variantRow();
    changed();
  });
  for (const [control, state] of [['#list-product', 'listed'], ['#unlist-product', 'unlisted']]) {
    $(control).addEventListener('click', () => run(async () => {
      show(await write('status', {id: product.id, revision: product.revision, status: state}));
      await refreshList();
      message(status, state === 'listed' ? '商品已上架。' : '商品已下架。');
    }));
  }
  $('#preview-product').addEventListener('click', event => {
    if (event.currentTarget.getAttribute('aria-disabled') === 'true') event.preventDefault();
  });
  window.addEventListener('beforeunload', event => {
    if (dirty) event.preventDefault();
  });
  show(null);
  request('bootstrap').then(async account => {
    token = account.token;
    await refreshAccess();
  }).catch(error => message(status, error.message, true));
})();
