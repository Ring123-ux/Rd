const social = require('../../services/social');

Page({
  data: { group: null, title: '', members: [], friends: [], selected: [], owner: false, busy: false, error: '' },
  onLoad(query) {
    this.id = query.id || '';
    this.local = query.local === '1';
    this.api = social.forMode(this.local);
    this.load();
  },
  async load() {
    this.setData({ busy: true, error: '' });
    try {
      const [state, contacts, group] = await Promise.all([
        this.api.bootstrap(), this.api.contacts(), this.id ? this.api.group(this.id) : Promise.resolve(null),
      ]);
      const ids = new Set(group ? group.members.map(user => user.id) : []);
      this.setData({ group, title: group ? group.title : '', selected: [],
        owner: Boolean(group && group.owner_id === state.user.id),
        members: group ? group.members.map(social.displayUser) : [],
        friends: contacts.friends.filter(user => !ids.has(user.id)).map(social.displayUser) });
    } catch (error) { this.setData({ error: error.message }); }
    finally { this.setData({ busy: false }); }
  },
  activities() {social.navigate('/pages/discover/index?section=events&group_id='+this.id+'&local='+Number(this.local));},
  input(event) { this.setData({ title: event.detail.value }); },
  select(event) { this.setData({ selected: event.detail.value }); },
  async save() {
    if (this.data.busy) return;
    const title = this.data.title.trim();
    if ((!this.id && !title) || !this.data.selected.length) {
      this.setData({ error: '填写群名并选择要邀请的好友。' });
      return;
    }
    this.setData({ busy: true, error: '' });
    try {
      if (this.id) {
        await this.api.inviteGroup(this.id, this.data.selected);
        await this.load();
        wx.showToast({ title: '好友已加入小群' });
      } else {
        const signature = JSON.stringify([title, this.data.selected]);
        if (!this.attempt || this.attempt.signature !== signature) {
          this.attempt = { signature, key: social.keyFor('group') };
        }
        const group = await this.api.createGroup(title, this.data.selected, this.attempt.key);
        wx.redirectTo({ url: social.groupChatUrl(group.id, this.local) });
      }
    } catch (error) { this.setData({ error: error.message }); }
    finally { this.setData({ busy: false }); }
  },
  async rename() {
    if (this.data.busy || !this.data.owner) return;
    this.setData({ busy: true, error: '' });
    try {
      await this.api.renameGroup(this.id, this.data.title.trim());
      await this.load();
      wx.showToast({ title: '群名称已更新' });
    } catch (error) { this.setData({ error: error.message }); }
    finally { this.setData({ busy: false }); }
  },
  leave() {
    if (this.data.busy) return;
    wx.showModal({ title: '退出这个小群？', content: '退出后将无法查看群消息。群主退出时由其他成员接任。',
      success: async ({ confirm }) => {
        if (!confirm) return;
        this.setData({ busy: true, error: '' });
        try {
          await this.api.leaveGroup(this.id);
          wx.redirectTo({ url: '/pages/groups/index?local=' + Number(this.local) });
        } catch (error) { this.setData({ error: error.message }); }
        finally { this.setData({ busy: false }); }
      } });
  },
  openMember(event) { social.navigate(social.memberUrl(event.currentTarget.dataset.id, this.local)); },
});
