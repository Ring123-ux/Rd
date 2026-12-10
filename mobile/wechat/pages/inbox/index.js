const social = require('../../services/social');
const catalog = require('../../services/catalog');

Page({
  data: { rows: [], groupRows: [], shoppingUnread: 0, name: '', filter: '', error: '', listError: '', searching: false },

  onLoad(query) {
    this.avatarCache = new Map();
    this.local = query.local === '1';
    this.setData({ local: this.local });
    this.api = social.forMode(this.local);
  },

  onShow() {
    this.active = true;
    this.refresh();
  },

  onHide() { this.stop(); },
  onUnload() { this.stop(); },

  stop() {
    this.active = false;
    clearTimeout(this.timer);
  },

  onPullDownRefresh() {
    this.refresh().finally(() => wx.stopPullDownRefresh());
  },

  async refresh() {
    if (this.loading) return;
    clearTimeout(this.timer);
    this.loading = true;
    try {
      const [{ conversations }, groups, shopping, guestbook, activity] = await Promise.all([
        this.api.conversations(),
        this.api.groups().catch(() => ({ groups: [] })),
        this.local ? null : catalog.shoppingInbox().catch(() => null),
        this.api.worldRead('guestbook-unread').catch(()=>null),
        this.api.activity().catch(()=>null),
      ]);
      if (!this.active) return;
      const rows = await Promise.all(conversations.map(async row => {
        let avatarSrc = this.avatarCache.get(row.avatar) || '';
        if (row.avatar && !avatarSrc) {
          try { avatarSrc = await this.api.photo(row.avatar); this.avatarCache.set(row.avatar, avatarSrc); }
          catch (_) {}
        }
        return { ...social.displayUser(row), avatarSrc, time: social.formatTime(row.created_at) };
      }));
      this.directRows = rows;
      this.groupRows = groups.groups.map(row => ({ ...row, time: social.formatTime(row.created_at) }));
      if (this.active) this.setData({
        ...this.filtered(this.data.filter),
        shoppingUnread: shopping?.unread || 0,
        guestUnread: guestbook?.unread || 0,
        activityUnread: activity?.unread || 0,
        listError: '',
      });
    } catch (error) {
      if (this.active) this.setData({ listError: error.message });
    } finally {
      this.loading = false;
      if (this.active) this.timer = setTimeout(() => this.refresh(), 6000);
    }
  },

  openGroup(event) { social.navigate(social.groupChatUrl(event.currentTarget.dataset.id, this.local)); },
  openShopping() { wx.navigateTo({ url: '/pages/shopping/index?view=inbox' }); },
  openContacts() { social.navigate('/pages/contacts/index?local=' + Number(this.local)); },
  openNotices(event) { social.navigate('/pages/social-notices/index?kind='+event.currentTarget.dataset.kind+'&local='+Number(this.local)); },
  filtered(value) {
    const query = value.trim().toLowerCase();
    return {
      rows:(this.directRows || []).filter(row=>[row.label,row.name,row.text].join(' ').toLowerCase().includes(query)),
      groupRows:(this.groupRows || []).filter(row=>[row.title,row.text].join(' ').toLowerCase().includes(query)),
    };
  },
  filter(event) {
    const filter = event.detail.value;
    this.setData({filter,...this.filtered(filter)});
  },

  input(event) {
    this.setData({ name: event.detail.value, error: '' });
  },

  async search() {
    const name = this.data.name.trim();
    if (!name || this.data.searching) return;
    this.setData({ searching: true, error: '' });
    try {
      const { user } = await this.api.findUser(name);
      wx.navigateTo({ url: social.chatUrl(user.id, this.local) });
    } catch (error) {
      this.setData({ error: error.message });
    } finally {
      this.setData({ searching: false });
    }
  },

  open(event) {
    wx.navigateTo({ url: social.chatUrl(event.currentTarget.dataset.peer, this.local) });
  },

  openMember(event) {
    social.navigate(social.memberUrl(event.currentTarget.dataset.peer, this.local));
  },
});
