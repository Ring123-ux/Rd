const { choosePhoto, readPhoto } = require('../../services/photos');
const social = require('../../services/social');

Page({
  data: { groupId: '', messages: [], peerName: '', older: false, draft: '', sending: false, emojiOpen: false,
    loading: false, unavailable: false, error: '', anchor: '' },

  onLoad(query) {
    this.peer = query.peer;
    this.groupId = query.group || '';
    this.setData({ groupId: this.groupId });
    this.mediaCache = new Map();
    this.local = query.local === '1';
    this.api = social.forMode(this.local);
  },

  openBrief(event) {social.navigate('/pages/discover/index?section=requests&id='+event.currentTarget.dataset.id+'&local='+Number(this.local));},
  openPost(event) { social.navigate(social.postUrl(event.currentTarget.dataset.id, '', this.local)); },
  onShow() {
    this.active = true;
    this.me = null;
    this.refresh();
  },

  onHide() { this.stop(); },
  onUnload() { this.stop(); },

  stop() {
    this.active = false;
    clearTimeout(this.timer);
  },

  async refresh(earlier = false) {
    if (this.loading || !this.active) return;
    clearTimeout(this.timer);
    this.loading = true;
    if (earlier) this.setData({ loading: true });
    try {
      let messages = this.data.messages;
      const after = !earlier && messages.length ? messages[messages.length - 1].id : 0;
      const before = earlier && messages.length ? messages[0].id : 0;
      if (!this.me) {
        const state = await this.api.bootstrap();
        this.me = (await this.api.member(state.user.id)).user;
      }
      const cards = messages.filter(message => message.card?.type === 'post' && !message.card.unavailable).slice(-100).map(message => message.id);
      const result = this.groupId ? await this.api.groupMessages(this.groupId, after, before)
        : await this.api.messages(this.peer, after, before, cards);
      if (!this.active) return;
      const peerName = this.groupId ? result.group.title : result.peer.display_name || result.peer.name;
      wx.setNavigationBarTitle({ title: peerName });
      const incoming = result.messages.map((message) => {
        const sender = message.sender || (message.mine ? this.me : result.peer);
        return { ...message, sender: social.displayUser(sender), avatarSrc: this.mediaCache.get(sender.avatar) || '',
          photoSrc: this.mediaCache.get(message.photo) || '', time: social.formatTime(message.created_at) };
      });
      const updates = { error: '', unavailable: false, peerName };
      if (Object.values(result.cards || {}).some(card => card.unavailable)) {
        messages = messages.map(message => result.cards[message.id] ? { ...message, card: result.cards[message.id] } : message);
        updates.messages = messages;
      }
      if (!after) updates.older = result.more;
      if (incoming.length) {
        updates.messages = earlier ? incoming.concat(messages) : messages.concat(incoming);
        if (earlier) updates.anchor = 'message-' + messages[0].id;
        else updates.anchor = 'message-' + incoming[incoming.length - 1].id;
      }
      this.setData(updates);
      this.loadImages();
      const latest = after && !incoming.length ? messages[messages.length - 1] :
        incoming[incoming.length - 1];
      if (!earlier && latest && latest.id !== this.readId) {
        if (this.groupId) await this.api.readGroup(this.groupId, latest.id);
        else await this.api.markRead(this.peer, latest.id);
        this.readId = latest.id;
      }
      this.moreNew = Boolean(after && result.more);
    } catch (error) {
      if (this.active) this.showError(error);
    } finally {
      this.loading = false;
      if (this.active) {
        if (earlier) this.setData({ loading: false });
        this.timer = setTimeout(() => this.refresh(), this.moreNew ? 150 : 3000);
        this.moreNew = false;
      }
    }
  },

  loadEarlier() {
    if (this.data.older) this.refresh(true);
  },

  input(event) {
    this.setData({ draft: event.detail.value });
  },

  openMember() {
    if (this.groupId) social.navigate('/pages/group/index?id=' + this.groupId + '&local=' + Number(this.local));
    else social.navigate(social.memberUrl(this.peer, this.local));
  },

  async loadImages() {
    const jobs = this.data.messages.flatMap(message => [
      { path: message.photo, field: 'photoSrc', id: message.id, src: message.photoSrc },
      { path: message.sender.avatar, field: 'avatarSrc', id: message.id, src: message.avatarSrc },
    ]).filter(image => image.path && !image.src);
    await Promise.all(jobs.map(async image => {
      try {
        let promise = this.mediaCache.has(image.path) ? Promise.resolve(this.mediaCache.get(image.path))
          : this.imageRequests && this.imageRequests.get(image.path);
        if (!promise) {
          if (!this.imageRequests) this.imageRequests = new Map();
          promise = this.api.photo(image.path);
          this.imageRequests.set(image.path, promise);
        }
        const src = await promise;
        this.mediaCache.set(image.path, src);
        if (!this.active) return;
        const index = this.data.messages.findIndex(message => message.id === image.id);
        if (index >= 0) this.setData({ ['messages[' + index + '].' + image.field]: src });
      } catch (error) {
        if (this.active && error.status === 401) this.showError(error);
      } finally {
        this.imageRequests?.delete(image.path);
      }
    }));
  },

  previewPhoto(event) {
    const src = event.currentTarget.dataset.src;
    if (src) wx.previewImage({ current: src, urls: [src] });
  },

  async sendPhoto() {
    if (this.data.sending || this.data.unavailable) return;
    this.setData({ sending: true, error: '' });
    try {
      if (!this.photoAttempt) {
        const file = await choosePhoto();
        if (!file) return;
        this.photoAttempt = { data: await readPhoto(file), key: social.keyFor('photo') };
      }
      const attempt = this.photoAttempt;
      if (this.groupId) await this.api.sendGroup(this.groupId, '', attempt.key, attempt.data);
      else await this.api.send(this.peer, '', attempt.key, attempt.data);
      this.photoAttempt = null;
      await this.refresh();
    } catch (error) { if (this.active) this.showError(error); }
    finally { this.setData({ sending: false }); }
  },

  toggleEmoji() {
    this.setData({ emojiOpen: !this.data.emojiOpen });
  },

  addEmoji(event) {
    this.setData({ draft: social.addEmoji(this.data.draft, event.detail.emoji, 1000) });
  },

  showError(error) {
    if ([401, 403, 404].includes(error.status)) {
      this.setData({ unavailable: true, messages: [], older: false, emojiOpen: false });
    }
    this.setData({ error: error.message });
  },

  async send() {
    const text = this.data.draft.trim();
    if (this.data.sending || this.data.unavailable || !text) return;
    if (!this.attempt || this.attempt.text !== text) this.attempt = { text, key: social.keyFor('message') };
    this.setData({ sending: true, error: '' });
    try {
      if (this.groupId) await this.api.sendGroup(this.groupId, text, this.attempt.key);
      else await this.api.send(this.peer, text, this.attempt.key);
      this.attempt = null;
      if (this.data.draft.trim() === text) this.setData({ draft: '', emojiOpen: false });
      await this.refresh();
    } catch (error) {
      if (this.active) this.showError(error);
    } finally {
      this.setData({ sending: false });
    }
  },
});
