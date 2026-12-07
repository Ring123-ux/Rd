'use strict';

(() => {
  const {$, request, priceFen, message, getStored, money} = CatalogUI;
  const form = $('#catalog-filters');
  const profile = $('#catalog-profile');
  const grid = $('#catalog-grid');
  const status = $('#catalog-status');
  const more = $('#catalog-more');
  const query = new URLSearchParams(location.search);
  let listingRequest;
  let currentOffset = 0;
  let activeQuery;

  function filters() {
    const values = new FormData(form);
    const result = new URLSearchParams();
    const body = values.get('body').trim();
    if (body) result.set('body', body);
    if (profile.value) result.set('profile', profile.value);
    if (values.has('in_stock')) result.set('in_stock', '1');
    for (const field of ['min_price', 'max_price']) {
      if (values.get(field) !== '') result.set(field, String(priceFen(values.get(field))));
    }
    if (result.has('min_price') && result.has('max_price') &&
        Number(result.get('min_price')) > Number(result.get('max_price'))) {
      throw new Error('最低价格不能高于最高价格。');
    }
    return result;
  }

  function tile(item) {
    const card = $('#catalog-tile').content.cloneNode(true);
    card.querySelector('a').href = 'shop.html?' + new URLSearchParams({product: item.id, variant: item.variant_id});
    const image = card.querySelector('img');
    image.src = item.cover;
    image.alt = item.title;
    card.querySelector('.seller-name').textContent = item.seller.name;
    card.querySelector('h3').textContent = item.title;
    card.querySelector('.catalog-price').textContent = item.min_price_fen === item.max_price_fen
      ? money(item.min_price_fen) : money(item.min_price_fen) + ' 起';
    const stock = card.querySelector('.catalog-stock');
    stock.textContent = item.variant_in_stock ? '有现货' : item.available ? '部分规格有现货' : '缺货';
    stock.dataset.available = String(item.available);
    const note = card.querySelector('.tile-fit');
    if (item.fit) {
      note.hidden = false;
      note.textContent = item.fit === 'match' ? '商家标注适配当前娃体' : '需核对尺寸';
    }
    return card;
  }

  async function loadList(append = false) {
    listingRequest?.abort();
    const controller = new AbortController();
    listingRequest = controller;
    const signal = controller.signal;
    message(status, '');
    grid.setAttribute('aria-busy', 'true');
    more.disabled = true;
    if (!append) {
      currentOffset = 0;
      grid.replaceChildren();
      more.hidden = true;
      $('#catalog-empty').hidden = true;
      $('#fit-note').hidden = true;
      $('#catalog-results').textContent = '正在加载…';
    }
    try {
      if (!append) activeQuery = filters();
      const params = new URLSearchParams(activeQuery);
      params.set('offset', String(currentOffset));
      const result = await request('catalog/products?' + params, {signal});
      if (signal.aborted) return;
      grid.append(...result.products.map(tile));
      currentOffset += result.products.length;
      $('#catalog-results').textContent = currentOffset ? '已展示 ' + currentOffset + ' 件' : '';
      more.hidden = !result.has_more;
      const note = $('#fit-note');
      note.hidden = result.match_mode === 'manual';
      if (result.match_mode === 'unknown') {
        note.textContent = '这个档案缺少品牌或具体型号。请手动选择娃体，或打开商品详情核对尺码。';
      } else if (result.match_mode === 'model') {
        note.textContent = '按档案的品牌、型号和已记录的体型版本，比对商家标注的适配范围。';
      }
      if (!currentOffset) {
        const filtered = ['body', 'min_price', 'max_price', 'in_stock'].some(key => params.has(key)) ||
          result.match_mode === 'model';
        $('#catalog-empty').hidden = false;
        $('#empty-title').textContent = filtered ? '没有符合条件的娃衣' : '暂时没有上架的娃衣';
        $('#empty-copy').textContent = filtered ? '试试调整娃体、价格或现货条件。' : '可以先去灵感馆逛逛娃友的穿搭。';
        $('#empty-link').hidden = filtered;
      }
    } catch (error) {
      if (signal.aborted) return;
      $('#catalog-results').textContent = '';
      message(status, error.message, true);
    } finally {
      if (!signal.aborted) {
        grid.setAttribute('aria-busy', 'false');
        more.disabled = false;
      }
    }
  }

  async function showDetail(id, preview) {
    $('#catalog-list').hidden = true;
    $('#catalog-detail').hidden = false;
    $('#preview-note').hidden = !preview;
    if (preview) {
      $('#detail-back').textContent = '← 返回商品管理';
      $('#detail-back').href = 'catalog-seller.html';
    }
    message(status, '正在加载商品…');
    try {
      const item = await request('catalog/' + (preview ? 'own/' : 'product/') + encodeURIComponent(id));
      $('#detail-title').textContent = item.title || '未命名商品';
      $('#detail-seller').textContent = item.seller.name;
      if (item.seller.has_workshop) {
        const workshop = document.createElement('a');
        workshop.href = 'atelier.html?' + new URLSearchParams({section: 'makers', id: item.seller.id});
        workshop.textContent = ' · 查看手作工作室';
        $('#detail-seller').append(workshop);
      }
      $('#detail-size').textContent = item.size_guide || '尚未填写尺码说明';
      $('#detail-description-section').hidden = !item.description;
      $('#detail-description').textContent = item.description;
      $('#photo-placeholder').hidden = Boolean(item.images.length);
      const image = $('#detail-photo');
      const thumbnails = $('#detail-thumbnails');
      const showPhoto = index => {
        image.src = item.images[index].url;
        image.alt = item.title + ' · 实物图 ' + (index + 1);
        for (const [position, button] of Array.from(thumbnails.children).entries()) {
          button.setAttribute('aria-pressed', String(position === index));
        }
      };
      item.images.forEach((photo, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-label', '查看实物图 ' + (index + 1));
        const thumb = document.createElement('img');
        thumb.src = photo.url;
        thumb.alt = '';
        button.append(thumb);
        button.addEventListener('click', () => showPhoto(index));
        thumbnails.append(button);
      });
      if (item.images.length) {
        showPhoto(0);
        image.hidden = false;
      }
      const select = $('#detail-spec');
      for (const variant of item.variants) select.add(new Option(variant.label, variant.id));
      const first = item.variants.find(variant => variant.id === query.get('variant')) ||
        item.variants.find(variant => variant.stock) || item.variants[0];
      if (first) select.value = first.id;
      $('#detail-spec-field').hidden = !first;
      const showVariant = () => {
        const variant = item.variants.find(value => value.id === select.value);
        $('#detail-contact').disabled = !variant;
        $('#detail-add-cart').disabled = !variant?.stock;
        $('#detail-price').textContent = variant ? money(variant.price_fen) : '尚未添加规格';
        const stock = $('#detail-stock');
        stock.hidden = !variant;
        if (variant) {
          stock.dataset.available = String(variant.stock > 0);
          stock.textContent = variant.stock ? '有现货 · 库存 ' + variant.stock + ' 件' : '缺货 · 库存 0 件';
        }
        const rows = (variant?.fits || []).map(fit =>
          [fit.family, fit.brand, fit.model, fit.version].filter(Boolean).join(' · ')
        );
        $('#detail-fit').replaceChildren(...(rows.length ? rows : ['尚未标注适配娃体']).map(text => {
          const li = document.createElement('li');
          li.textContent = text;
          return li;
        }));
      };
      select.addEventListener('change', showVariant);
      showVariant();
      if (!preview) setupShopping(item, select);
      $('#detail-card').hidden = false;
      message(status, '');
    } catch (error) {
      message(status, error.message, true);
    }
  }

  async function setupShopping(item, select) {
    const { newKey } = CatalogUI;
    const box = $('#detail-shopping'), status = $('#detail-shopping-status'), save = $('#detail-save');
    box.hidden = false;
    let account, saved = false, attempt;
    const ensure = async () => {
      account ||= await request('bootstrap');
      if (!account.user) {
        location.href = 'community.html';
        return false;
      }
      return true;
    };
    const write = (path, data, key = newKey()) => request(path, { data, key, token: account.token });
    const action = (control, callback) => {
      control.onclick = async () => {
        control.disabled = true;
        try { if (await ensure()) await callback(); }
        catch (error) { message(status, error.message, true); }
        finally {
          const variant = item.variants.find(value => value.id === select.value);
          control.disabled = control.id === 'detail-add-cart' ? !variant?.stock : control.id === 'detail-contact' && !variant;
        }
      };
    };
    action($('#detail-contact'), async () => {
      const { id } = await write('catalog/shopping-open', { product: item.id });
      location.href = 'shopping.html?' + new URLSearchParams({ view: 'chat', id, product: item.id, variant: select.value });
    });
    action($('#detail-add-cart'), async () => {
      const variant = select.value;
      if (attempt?.variant !== variant) attempt = { variant, key: newKey() };
      await write('catalog/cart-add', { product: item.id, variant }, attempt.key);
      attempt = null;
      message(status, '已加入购物车');
    });
    action(save, async () => {
      const result = await write('social/library/save', { kind: 'product', id: item.id, saved: !saved });
      saved = result.saved;
      save.textContent = saved ? '已收藏' : '收藏商品';
    });
    try {
      account = await request('bootstrap');
      if (account.user) {
        write('social/library/visit', { kind: 'product', id: item.id }).catch(() => {});
        saved = (await request('social/library?' + new URLSearchParams({ kind: 'product', id: item.id }))).saved;
        save.textContent = saved ? '已收藏' : '收藏商品';
      }
    } catch {}
  }

  async function init() {
    const preview = query.has('preview');
    const id = query.get(preview ? 'preview' : 'product');
    if (preview || query.has('product')) showDetail(id || '', preview);
    try {
      const [account, permissions] = await Promise.all([request('bootstrap'), request('catalog/access')]);
      $('#seller-link').hidden = !(permissions.seller || permissions.admin);
      $('#account-link').textContent = account.user ? '我的主页' : '登录';
      if (account.user) $('#account-link').href = 'community.html#profile';
      if (account.profiles?.length) {
        profile.add(new Option('手动筛选', ''));
        for (const doll of account.profiles) profile.add(new Option(doll.name, doll.id));
        const last = getStored('dollfit-active-profile');
        const own = getStored('dollfit-home-profile:' + account.user.id);
        profile.value = [last, own].find(value => account.profiles.some(doll => doll.id === value)) ||
          account.profiles[0].id;
        $('#profile-field').hidden = false;
      }
    } catch {
      // The catalog is public even if the current sign-in status is unavailable.
    }
    if (!preview && !query.has('product')) await loadList();
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    loadList();
  });
  profile.addEventListener('change', () => loadList());
  $('#reset-filters').addEventListener('click', () => {
    form.reset();
    profile.value = '';
    loadList();
  });
  more.addEventListener('click', () => loadList(true));
  init();
})();
