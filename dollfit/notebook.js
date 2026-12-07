'use strict';

const atelierDialog = document.getElementById('panel');
const atelierFrame = document.getElementById('atelier-frame');
const lookDialog = document.getElementById('look-dialog');
const accountLink = document.getElementById('home-account');
const dollPicker = document.getElementById('doll-picker');
const dollSelect = document.getElementById('doll-select');
const dollPhoto = document.getElementById('doll-photo');
const dollName = document.getElementById('doll-name');
const dollSummary = document.getElementById('doll-summary');
const dollAction = document.getElementById('doll-action');
const dollWardrobe = document.getElementById('doll-wardrobe');
const feedCards = document.getElementById('feed-cards');
const feedEmpty = document.getElementById('feed-empty');
const feedAction = document.getElementById('feed-action');
const searchForm = document.getElementById('home-search');
const searchInput = document.getElementById('search-input');
const searchSummary = document.getElementById('search-summary');
const dollPlaceholder = 'assets/homepage/rose-cotton.webp';
const workbenchSelection = 'dollfit-active-profile';
let user = null;
let profiles = [];
let selectedId = '';
let homeRequest;
let profileRequest;
let frameReady = false;
let frameEntry;
let openingEntry;

function workbenchURL(entry, profileId) {
  const query = new URLSearchParams({entry});
  if (profileId) query.set('profile', profileId);
  return 'workbench.html?' + query;
}

function setWorkbenchLink(link, entry, label, profileId = '') {
  link.dataset.workbench = entry;
  link.href = workbenchURL(entry, profileId);
  link.textContent = label;
}

function sendFrameEntry() {
  atelierFrame.contentWindow.postMessage(
    {type: 'dollfit:entry', entry: frameEntry.entry, profileId: frameEntry.profileId},
    location.origin,
  );
}

function openPanel(entry) {
  const profileId = entry === 'studio' || entry === 'details' ? selectedId : '';
  frameEntry = {entry, profileId};
  const title = entry === 'account' ? '登录 / 注册' : '娃衣小筑工作台';
  document.getElementById('home-atelier-title').textContent = title;
  if (!atelierFrame.hasAttribute('src')) {
    openingEntry = frameEntry;
    atelierFrame.src = workbenchURL(entry, profileId);
  } else if (frameReady) {
    sendFrameEntry();
  }
  if (!atelierDialog.open) atelierDialog.showModal();
}

atelierFrame.addEventListener('load', () => {
  frameReady = true;
  if (frameEntry !== openingEntry) sendFrameEntry();
});
atelierDialog.querySelector('.dialog-close').addEventListener('click', () => atelierDialog.close());
atelierDialog.addEventListener('close', refreshHome);
window.addEventListener('message', event => {
  if (event.origin === location.origin && event.source === atelierFrame.contentWindow &&
      event.data?.type === 'dollfit:close') atelierDialog.close();
});
document.addEventListener('click', event => {
  const link = event.target.closest('a[data-workbench]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  openPanel(link.dataset.workbench);
});

for (const card of document.querySelectorAll('[data-look]')) {
  card.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const image = card.querySelector('img');
    const preview = document.getElementById('look-photo');
    preview.src = card.href;
    preview.alt = image.alt;
    document.getElementById('look-title').textContent = card.querySelector('h3').textContent;
    document.getElementById('look-description').textContent = card.querySelector('.look-caption p').textContent;
    lookDialog.showModal();
  });
}
lookDialog.querySelector('.dialog-close').addEventListener('click', () => lookDialog.close());

function readSelection(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function rememberSelection(ownerId, profileId) {
  try {
    localStorage.setItem(workbenchSelection, profileId);
    localStorage.setItem('dollfit-home-profile:' + ownerId, profileId);
  } catch {
    // The current selection also travels directly to the workbench.
  }
}

async function readAPI(path, signal) {
  const response = await fetch(path, {cache: 'no-store', credentials: 'same-origin', signal});
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.json();
}

function localImage(value) {
  if (typeof value !== 'string' || !value) return null;
  try {
    const url = new URL(value, location.href);
    return url.origin === location.origin && ['http:', 'https:'].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

dollPhoto.addEventListener('error', () => {
  if (!dollPhoto.src.endsWith(dollPlaceholder)) dollPhoto.src = dollPlaceholder;
});

async function selectDoll(id) {
  const choice = profiles.find(profile => profile.id === id);
  if (!user || !choice) return;
  profileRequest?.abort();
  const request = new AbortController();
  profileRequest = request;
  selectedId = choice.id;
  rememberSelection(user.id, selectedId);
  dollSelect.value = selectedId;
  dollName.textContent = choice.name;
  dollPhoto.src = dollPlaceholder;
  dollSummary.textContent = '正在加载档案…';
  setWorkbenchLink(dollAction, 'details', '查看档案', selectedId);
  setWorkbenchLink(dollWardrobe, 'studio', '我的衣柜', selectedId);
  try {
    const profile = await readAPI('/api/profile/' + encodeURIComponent(selectedId), request.signal);
    if (request.signal.aborted) return;
    const image = localImage(profile.photos?.front);
    if (image) dollPhoto.src = image;
    const details = [];
    if (Number.isFinite(profile.height_cm) && profile.height_cm > 0) {
      details.push('身高 ' + profile.height_cm + ' cm');
    }
    if (Array.isArray(profile.designs)) {
      details.push('衣柜 ' + profile.designs.length + ' 套');
    }
    dollSummary.textContent = details.join(' · ') || '查看完整的娃娃档案。';
  } catch {
    if (!request.signal.aborted) dollSummary.textContent = '暂时无法读取档案详情。';
  }
}

function renderDolls() {
  const signedIn = Boolean(user);
  if (signedIn) {
    delete accountLink.dataset.workbench;
    accountLink.href = 'community.html#profile';
  } else {
    accountLink.dataset.workbench = 'account';
    accountLink.href = workbenchURL('account');
  }
  accountLink.querySelector('span').textContent = user?.display_name || user?.name || '登录 / 注册';
  dollPicker.hidden = profiles.length < 2;
  dollSelect.replaceChildren();
  for (const profile of profiles) dollSelect.add(new Option(profile.name, profile.id));
  if (profiles.length) {
    const lastWorkbench = readSelection(workbenchSelection);
    const lastForUser = readSelection('dollfit-home-profile:' + user.id);
    const choice = [lastWorkbench, lastForUser, selectedId]
      .map(id => profiles.find(profile => profile.id === id))
      .find(Boolean) || profiles[0];
    selectDoll(choice.id);
    return;
  }
  profileRequest?.abort();
  selectedId = '';
  dollPhoto.src = dollPlaceholder;
  dollName.textContent = signedIn ? '给娃娃建一份档案' : '我的娃娃档案';
  dollSummary.textContent = signedIn ? '把照片和尺寸收进你的衣柜。' : '登录后查看档案和衣柜。';
  setWorkbenchLink(dollAction, signedIn ? 'profile' : 'account', signedIn ? '新建娃娃档案' : '登录查看');
  setWorkbenchLink(dollWardrobe, 'studio', '我的衣柜');
}
dollSelect.addEventListener('change', () => selectDoll(dollSelect.value));

function makePost(post) {
  const card = document.createElement('article');
  card.className = 'feed-post surface';
  card.dataset.searchable = '';
  const photo = localImage(post.photos?.[0]);
  if (photo) {
    const image = document.createElement('img');
    image.className = 'post-photo';
    image.src = photo;
    image.alt = '娃友动态配图';
    image.loading = 'lazy';
    image.addEventListener('error', () => image.remove(), {once: true});
    card.append(image);
  }
  const copy = document.createElement('div');
  copy.className = 'post-copy';
  const author = document.createElement('div');
  author.className = 'post-author';
  const avatar = localImage(post.author?.avatar);
  if (avatar) {
    const image = document.createElement('img');
    image.className = 'post-avatar';
    image.src = avatar;
    image.alt = '';
    image.loading = 'lazy';
    image.addEventListener('error', () => image.remove(), {once: true});
    author.append(image);
  }
  const name = document.createElement('strong');
  name.textContent = post.author?.display_name || '娃友';
  const excerpt = document.createElement('p');
  excerpt.className = 'post-text';
  excerpt.textContent = post.text || '分享了一张照片';
  const meta = document.createElement('p');
  meta.className = 'post-meta';
  meta.textContent = [
    Number.isInteger(post.likes) ? post.likes + ' 个赞' : '',
    Number.isInteger(post.comment_count) ? post.comment_count + ' 条评论' : '',
  ].filter(Boolean).join(' · ');
  author.append(name);
  copy.append(author, excerpt);
  if (meta.textContent) copy.append(meta);
  card.append(copy);
  return card;
}

function showFeedMessage(title, note, login) {
  feedCards.replaceChildren();
  feedCards.hidden = true;
  feedEmpty.hidden = false;
  document.getElementById('feed-note-title').textContent = title;
  document.getElementById('feed-note').textContent = note;
  if (login) {
    setWorkbenchLink(feedAction, 'account', '登录看动态');
  } else {
    delete feedAction.dataset.workbench;
    feedAction.href = 'community.html';
    feedAction.textContent = '逛娃友社区';
  }
  filterHome();
}

async function loadFeed(signal) {
  if (!user) {
    showFeedMessage('看看娃友的新穿搭', '登录后浏览最新动态，也可以分享你的娃衣作品。', true);
    return;
  }
  try {
    const {posts} = await readAPI('/api/social/feed', signal);
    if (signal.aborted) return;
    if (!Array.isArray(posts) || !posts.length) {
      showFeedMessage('还没有新动态', '可以去社区分享第一套娃衣穿搭。', false);
      return;
    }
    feedCards.replaceChildren(...posts.slice(0, 3).map(makePost));
    feedCards.hidden = false;
    feedEmpty.hidden = true;
    filterHome();
  } catch {
    if (!signal.aborted) showFeedMessage('暂时无法读取动态', '可以进入社区刷新查看。', false);
  }
}

async function refreshHome() {
  homeRequest?.abort();
  profileRequest?.abort();
  const request = new AbortController();
  homeRequest = request;
  try {
    const data = await readAPI('/api/bootstrap', request.signal);
    if (request.signal.aborted) return;
    if (data.user?.id !== user?.id) {
      selectedId = '';
      feedCards.replaceChildren();
      feedCards.hidden = true;
    }
    user = data.user || null;
    profiles = user && Array.isArray(data.profiles) ? data.profiles : [];
    renderDolls();
    await loadFeed(request.signal);
  } catch {
    if (request.signal.aborted) return;
    user = null;
    profiles = [];
    renderDolls();
    dollSummary.textContent = '暂时无法连接，刷新后重试。';
    showFeedMessage('暂时无法读取动态', '可以进入社区刷新查看。', false);
  }
}

function filterHome() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  let found = 0;
  for (const item of document.querySelectorAll('[data-searchable]')) {
    item.hidden = Boolean(query) && !item.textContent.toLocaleLowerCase().includes(query);
    if (!item.hidden) found++;
  }
  searchSummary.hidden = !query;
  if (query) searchSummary.textContent = found ? '本页找到 ' + found + ' 条相关内容。' : '本页没有匹配的内容。';
}
searchInput.addEventListener('input', filterHome);
searchForm.addEventListener('submit', event => {
  event.preventDefault();
  filterHome();
  document.getElementById('inspiration').scrollIntoView({block: 'start'});
});
searchForm.hidden = false;
window.addEventListener('pageshow', event => {
  if (event.persisted) refreshHome();
});
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && !atelierDialog.open) refreshHome();
});
refreshHome();
