const social = require('../../services/social');

Page({
  data:{ items:[],more:false,busy:false,error:'' },
  onLoad(query){
    this.local = query.local === '1' && social.isDevtools();
    this.api = social.forMode(this.local);
    this.visits = query.kind === 'visits';
    wx.setNavigationBarTitle({title:this.visits?'拜访留言':'互动通知'});
  },
  onShow(){ this.load(); },
  async load(append=false){
    if(this.data.busy) return;
    this.setData({busy:true,error:''});
    try {
      const before = append ? this.cursor : null;
      const data = this.visits ? await this.api.worldRead('guestbook'+(before?'?before='+before:'')) :
        await this.api.activity(before);
      const rows = (this.visits?data.notes:data.items).map(item=>({...item,name:item.visitor||item.author,time:social.formatTime(item.created_at)}));
      this.cursor=data.next;
      this.setData({items:append?this.data.items.concat(rows):rows,more:!!data.next});
      if(!append && data.unread && rows.length){
        if(this.visits) await this.api.worldWrite('guestbook-read',{id:rows[0].id});
        else await this.api.readActivity(rows[0].id);
      }
    } catch(error){ this.setData({error:error.message}); }
    finally { this.setData({busy:false}); }
  },
  more(){ this.load(true); },
  open(event){
    const {post,visitor}=event.currentTarget.dataset;
    social.navigate(this.visits ? social.memberUrl(visitor,this.local) : social.postUrl(post,'',this.local));
  }
});
