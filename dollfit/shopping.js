'use strict';

(() => {
  const { $, request, message, money, newKey } = CatalogUI;
  const query = new URLSearchParams(location.search);
  const view = query.get('view') || 'inbox';
  const id = query.get('id');
  const list = $('#shopping-list');
  const status = $('#shopping-status');
  const more = $('#shopping-more');
  const identifier = /^[a-f0-9]{32}$/;
  let account, draft, timer, fetching, next, attempt, cartChanging;
  let inbox = [];

  function node(tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function link(text, url) {
    const element = node('a', text);
    element.href = url;
    return element;
  }

  const read = action => request('catalog/' + action);
  const write = (action, data, key = newKey()) => request('catalog/' + action, { data, key, token: account.token });

  function productCard(item) {
    const content = node(item.unavailable ? 'div' : 'a', '', 'shopping-line');
    if (!item.unavailable) content.href = 'shop.html?' + new URLSearchParams({ product: item.product, variant: item.variant });
    if (item.image) {
      const image = node('img');
      image.src = item.image;
      image.alt = '';
      content.append(image);
    }
    const detail = node('div', item.title);
    detail.append(node('small', item.label + (item.unavailable ? ' · 暂不可用' : '')));
    content.append(detail);
    return content;
  }

  function drawInbox() {
    const filter = $('#shopping-query').value.trim().toLowerCase();
    const rows = inbox.filter(row => (row.name + ' ' + row.store + ' ' + row.snippet).toLowerCase().includes(filter));
    list.replaceChildren();
    for (const row of rows) {
      const article = node('article', '', 'card shopping-row');
      const title = link(row.name, 'shopping.html?view=chat&id=' + row.id);
      if (row.unread) title.append(node('span', String(row.unread), 'shopping-badge'));
      article.append(title, node('span', (row.seller_view ? row.store + ' · ' : '') + row.snippet));
      list.append(article);
    }
    if (!rows.length) list.append(node('p', filter ? '没有匹配的咨询。' : '暂无购物消息。可以在商品详情联系商家。', 'card'));
  }

  function renderCart(result) {
    list.replaceChildren();
    const shops = new Map();
    for (const row of result.rows) {
      if (!shops.has(row.seller.id)) {
        const group = node('section', '', 'card');
        group.append(node('h2', row.seller.name));
        shops.set(row.seller.id, group);
        list.append(group);
      }
      const line = node('article', '', 'shopping-row');
      line.append(productCard({ ...row, unavailable: row.status === 'unavailable' }));
      line.append(node('p', money(row.price_fen) + (row.price_changed ? ' · 价格已更新' : '') +
        (row.status === 'short' ? ' · 库存剩余 ' + row.stock + ' 件' : '')));
      const controls = node('div', '', 'shopping-qty');
      const decrease = row.status === 'short' && row.stock > 0 ? row.stock : row.quantity - 1;
      for (const [label, value, disable] of [
        ['−', decrease, row.quantity === 1 || !row.stock], ['＋', row.quantity + 1, row.quantity >= Math.min(row.stock, 99)], ['移除', 0, false],
      ]) {
        if (label === '＋') controls.append(node('span', String(row.quantity)));
        const control = node('button', label);
        control.disabled = disable;
        control.onclick = async () => {
          if (cartChanging) return;
          cartChanging = true;
          try {
            renderCart(await write('cart-set', { product: row.product, variant: row.variant, quantity: value }));
            message(status, '');
          } catch (error) { message(status, error.message, true); }
          finally { cartChanging = false; }
        };
        controls.append(control);
      }
      line.append(controls);
      shops.get(row.seller.id).append(line);
    }
    if (!shops.size) list.append(node('p', '购物车还是空的。', 'card'), link('河畔衣铺', 'shop.html'));
  }

  function renderMessage(item) {
    const bubble = node('article', '', 'card shopping-bubble' + (item.mine ? ' mine' : ''));
    bubble.append(node('small', new Date(item.created * 1000).toLocaleString('zh-CN')));
    if (item.text) bubble.append(node('p', item.text));
    if (item.card) bubble.append(productCard(item.card));
    return bubble;
  }

  let pageSize = 0;
  async function refresh(before) {
    if (fetching || document.hidden) return;
    fetching = true;
    clearTimeout(timer);
    try {
      if (view === 'cart') renderCart(await read('cart'));
      else if (view === 'chat') {
        const result = await read('shopping-thread/' + id + (before ? '?before=' + before : ''));
        $('#shopping-title').textContent = result.name;
        if (before) list.prepend(...result.rows.map(renderMessage));
        else {
          const fresh = result.rows.map(renderMessage);
          if (pageSize && list.children.length > pageSize) {
            const alreadyThere = [...list.children].slice(0, -pageSize);
            list.replaceChildren(...alreadyThere, ...fresh);
          } else list.replaceChildren(...fresh);
          pageSize = fresh.length;
          if (!before && list.children.length === pageSize) next = result.next;
          if (result.rows.length) write('shopping-read', { id, through: result.rows[result.rows.length - 1].id }).catch(() => {});
        }
        if (before) next = result.next;
        more.hidden = !next;
      } else if (view === 'inbox') {
        inbox = (await read('shopping-inbox')).rows;
        drawInbox();
      }
      message(status, '');
    } catch (error) {
      if ([401, 403, 404].includes(error.status)) {
        list.replaceChildren();
        $('#shopping-compose').hidden = true;
        $('#shopping-login').hidden = error.status !== 401;
      }
      message(status, error.message, true);
    } finally {
      fetching = false;
      if (view === 'inbox' || view === 'chat') timer = setTimeout(() => refresh(), 6500);
    }
  }

  async function init() {
    $('#shopping-title').textContent = { cart: '购物车', orders: '我的订单', chat: '店铺咨询' }[view] || '购物消息';
    account = await request('bootstrap');
    if (!account.user) {
      $('#shopping-login').hidden = false;
      return;
    }
    $('#shopping-content').hidden = false;
    if (view === 'orders') {
      list.append(node('p', '暂无订单。交易功能开放后可在此查看。', 'card'));
    } else if (view === 'chat') {
      if (!identifier.test(id)) throw Error('会话不存在。');
      $('#shopping-compose').hidden = false;
      const product = query.get('product'), variant = query.get('variant');
      if (identifier.test(product) && identifier.test(variant)) {
        const item = await read('product/' + product).catch(() => null);
        const spec = item?.variants.find(value => value.id === variant);
        if (spec) {
          draft = { product, variant, title: item.title, label: spec.label, image: item.images[0]?.url };
          const remove = node('button', '移除商品卡片');
          remove.type = 'button';
          remove.onclick = () => { draft = null; $('#shopping-card').replaceChildren(); };
          $('#shopping-card').append(productCard(draft), remove);
        }
      }
      await refresh();
    } else {
      if (view === 'inbox') $('#shopping-search').hidden = false;
      await refresh();
    }
  }

  $('#shopping-query').oninput = drawInbox;
  more.onclick = () => refresh(next);
  $('#shopping-compose').onsubmit = async event => {
    event.preventDefault();
    const send = $('#shopping-send'), input = $('#shopping-text'), text = input.value.trim();
    if (send.disabled || (!text && !draft)) return;
    const data = { id, text, product: draft?.product || '', variant: draft?.variant || '' };
    const signature = JSON.stringify(data);
    if (attempt?.signature !== signature) attempt = { signature, key: newKey() };
    send.disabled = true;
    try {
      await write('shopping-send', data, attempt.key);
      attempt = null;
      draft = null;
      input.value = '';
      $('#shopping-card').replaceChildren();
      await refresh();
    } catch (error) { message(status, error.message, true); }
    finally { send.disabled = false; }
  };
  document.addEventListener('visibilitychange', () => { if (!document.hidden && account?.user) refresh(); });
  init().catch(error => message(status, error.message, true));
})();
