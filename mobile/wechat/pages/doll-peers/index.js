const social = require('../../services/social');
const active = require('../../services/active-doll');

Page({
  data: { options:[], selected:0, brand:'', model:'', body_version:'', cards:[], posts:[], basis:'', error:'', busy:false, more:false },
  async onLoad(query) {
    this.local = query.local === '1' && social.isDevtools();
    this.api = social.forMode(this.local);
    try {
      this.account = await this.api.bootstrap();
      if (!this.account.user) throw Error('请先登录后查找娃友。');
      this.profiles = active.profilesOf(this.account);
      const preferred = active.selectedDoll(this.account);
      const found = this.profiles.findIndex(profile => profile.id === preferred?.id);
      const selected = found + 1;
      this.setData({ options:['手动选择娃体',...this.profiles.map(profile=>profile.name)], selected });
      if (selected) await this.search();
    } catch(error) { this.setData({error:error.message}); }
  },
  choose(event) {
    this.setData({ selected:Number(event.detail.value) });
    if (this.data.selected) this.search();
  },
  input(event) { this.setData({[event.currentTarget.dataset.field]:event.detail.value}); },
  async search(append = false) {
    if (this.data.busy) return;
    const profile = this.profiles?.[this.data.selected-1];
    this.setData({busy:true,error:''});
    try {
      if (!append) this.query = (profile ? {profile:profile.id} :
        Object.fromEntries(['brand','model','body_version'].map(key=>[key,this.data[key]])));
      const query = {...this.query,...(append&&this.cursor ? {before:this.cursor} : {})};
      const result = await this.api.studioRead('body-matches?'+Object.entries(query).map(([k,v])=>k+'='+encodeURIComponent(v)).join('&'));
      this.cursor = result.next;
      const basis = [result.basis.brand,result.basis.model,result.basis.body_version].filter(Boolean).join(' · ');
      const posts = result.posts.map(post=>({...post,author:social.displayUser(post.author)}));
      this.setData({ cards:result.dolls.map(card=>({...card,body:[card.brand,card.model,card.body_version].filter(Boolean).join(' · ')})),
        posts:append ? this.data.posts.concat(posts) : posts,
        basis:result.mode === 'incomplete' ? '娃体资料不足，请手动填写型号。' :
          basis + (result.basis.body_version ? '' : ' · 未指定体型版本，详情请核对') +
          (result.dolls.length ? '' : ' · 暂无公开匹配'),
        more:!!result.next });
    } catch(error) { this.setData({error:error.message}); }
    finally { this.setData({busy:false}); }
  },
  apply() { this.search(); },
  more() { this.search(true); },
  openMember(event) { social.navigate(social.memberUrl(event.currentTarget.dataset.id,this.local)); },
  openDoll(event) { social.navigate('/pages/discover/index?section=dolls&id='+event.currentTarget.dataset.id+'&local='+Number(this.local)); },
  openPost(event) {
    const {id,author} = event.currentTarget.dataset;
    social.navigate(social.postUrl(id,author,this.local));
  }
});
