const social = require('../../services/social');

const labels = { pending: '待确认', accepted: '已同意', declined: '已拒绝', cancelled: '已取消', expired: '已过期' };
const address = value => value ? '第 ' + (value.neighborhood + 1) + ' 街区 · ' + (value.lot + 1) + ' 号' : '尚无住宅';

Page({
  data: { loading: true, busy: false, error: '', home: '', districts: [], district: 0, empty: [], lot: 0, friends: [], friend: 0, requests: [] },
  onLoad(query) {
    this.api = social.forMode(query.local === '1');
    this.initialLot = query.lot === undefined ? null : Number(query.lot);
    this.setData({ district: Math.max(0, Number(query.district) || 0) });
  },
  onShow() { this.refresh(); },
  onUnload() { this.destroyed = true; },
  onPullDownRefresh() { this.refresh().finally(() => wx.stopPullDownRefresh()); },
  async refresh() {
    const sequence = (this.sequence || 0) + 1;
    this.sequence = sequence;
    this.setData({ loading: true, error: '' });
    try {
      const data = await this.api.worldRead('housing?neighborhood=' + this.data.district);
      if (this.destroyed || sequence !== this.sequence) return;
      this.vacancies = data.vacancies;
      this.friends = data.friends;
      this.setData({
        home: address(data.home), ownedDistrict: data.home?.neighborhood ?? -1,
        districts: Array.from({length:data.neighborhoods}, (_,i)=>'第 ' + (i+1) + ' 街区'),
        empty: data.vacancies.map(lot=>(lot+1) + ' 号待入住'),
        lot: Math.max(0,data.vacancies.indexOf(this.initialLot)),
        friends: data.friends.map(friend=>friend.name + ' · ' + address(friend.home)), friend:0,
        requests: data.requests.map(row=>({
          ...row, label: labels[row.status], target: row.destination ? address(row.destination) : address(row.sender_home) + ' ↔ ' + address(row.recipient_home),
        })),
      });
      this.initialLot = null;
    } catch (error) {
      if (!this.destroyed && sequence === this.sequence)
        this.setData({ error: error.status === 404 ? '新版住宅服务暂未部署。' : error.message });
    } finally {
      if (!this.destroyed && sequence === this.sequence) this.setData({ loading: false });
    }
  },
  district(event) { this.setData({ district: Number(event.detail.value) }); this.refresh(); },
  lot(event) { this.setData({ lot: Number(event.detail.value) }); },
  friend(event) { this.setData({ friend: Number(event.detail.value) }); },
  move(event) {
    if (this.data.busy || this.data.loading || !this.vacancies?.length) return;
    const random = event.currentTarget.dataset.random === 'yes';
    wx.showModal({
      title: random ? '随机搬家' : '搬到这栋空房',
      content: '家具、猫咪和小家的设置会保留。现在确认搬家吗？',
      success: result => {
        if (result.confirm) this.submit('move',{ neighborhood:this.data.district,lot:this.vacancies[this.data.lot],random });
      },
    });
  },
  invite() {
    const peer = this.friends?.[this.data.friend], lot = this.vacancies?.[this.data.lot];
    if (!peer || lot == null || this.data.ownedDistrict !== this.data.district) return;
    this.submit('invite',{peer_id:peer.id,lot});
  },
  swap() {
    const peer = this.friends?.[this.data.friend];
    if (peer) this.submit('swap',{peer_id:peer.id});
  },
  answer(event) {
    const { id,decision } = event.currentTarget.dataset;
    this.submit('answer',{id,decision});
  },
  async submit(action,body) {
    if (this.data.busy || this.data.loading) return;
    const signature = JSON.stringify([action,body]);
    if (this.attempt?.signature !== signature) this.attempt = {signature,key:social.keyFor('housing')};
    this.setData({ busy:true,error:'' });
    try {
      await this.api.worldWrite('housing-'+action,body,this.attempt.key);
      this.attempt=null;
      if (!this.destroyed) {
        await this.refresh();
        wx.showToast({title:'住宅记录已更新',icon:'none'});
      }
    } catch (error) {
      if (!this.destroyed) this.setData({error:error.message});
    } finally {
      if (!this.destroyed) this.setData({busy:false});
    }
  },
});
