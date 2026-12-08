const social = require('../../services/social');
const sortContacts = require('../../services/contact-sort');

Page({
  data: { groups: [], requests: [], blocked: [], name: '', filter: '', section: '', loading: false, searching: false, error: '' },

  onLoad(query) {
    this.local = query.local === '1';
    this.api = social.forMode(this.local);
    if (query.section === 'new') this.setData({ section: 'new' });
  },

  onShow() { this.refresh(); },

  onPullDownRefresh() {
    this.refresh().finally(() => wx.stopPullDownRefresh());
  },

  async refresh() {
    if (this.data.loading) return;
    this.setData({ loading: true, error: '' });
    try {
      const data = await this.api.contacts();
      this.friends = data.friends.map(social.displayUser);
      this.setData({ groups: sortContacts(this.friends, this.data.filter), requests: data.requests.map(social.displayUser), blocked: data.blocked.map(social.displayUser) });
    } catch (error) {
      this.setData({ error: error.message });
    } finally {
      this.setData({ loading: false });
    }
  },

  input(event) { this.setData({ name: event.detail.value, error: '' }); },
  filter(event) {
    const filter = event.detail.value;
    this.setData({ filter, groups: sortContacts(this.friends || [], filter) });
  },
  toggle(event) {
    const { section } = event.currentTarget.dataset;
    this.setData({ section: this.data.section === section ? '' : section });
  },
  openGroups() { social.navigate('/pages/groups/index?local=' + Number(this.local)); },
  chat(event) { social.navigate(social.chatUrl(event.currentTarget.dataset.peer, this.local)); },
  openPost(event) { social.navigate(social.postUrl(event.currentTarget.dataset.id, '', this.local)); },
  async accept(event) {
    const peer = event.currentTarget.dataset.peer;
    if (this.accepting) return;
    this.accepting = true;
    try {
      await this.api.friend(peer, 'accept');
      await this.refresh();
      social.navigate(social.chatUrl(peer, this.local));
    } catch (error) { this.setData({ error: error.message }); }
    finally { this.accepting = false; }
  },

  async search() {
    const name = this.data.name.trim();
    if (!name || this.data.searching) return;
    this.setData({ searching: true, error: '' });
    try {
      const { user } = await this.api.findUser(name);
      this.navigate(user.id);
    } catch (error) {
      this.setData({ error: error.message });
    } finally {
      this.setData({ searching: false });
    }
  },

  openMember(event) { this.navigate(event.currentTarget.dataset.peer); },
  async visitHome(event) {
    try { await social.visitHome(this.api,event.currentTarget.dataset.peer); }
    catch(error) { this.setData({error:error.message}); }
  },

  navigate(peer) { social.navigate(social.memberUrl(peer, this.local)); },
});
