const dollfit = require("../../services/dollfit");
const social = require("../../services/social");
const active = require("../../services/active-doll");
const entry = require("../../services/world-entry");

Page({
  data:{
    profiles:[], names:[], index:0, current:null, signed:false, photo:"", views:[],
    top:38, titleHeight:32, toolsRight:104, busy:false, error:"", accountLabel:"登录 / 注册"
  },
  onLoad(){
    const capsule=wx.getMenuButtonBoundingClientRect();
    const info=wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
    if(capsule?.height && capsule.top && info.windowWidth) {
      this.setData({top:capsule.top,titleHeight:capsule.height,toolsRight:Math.max(86,info.windowWidth-capsule.left+8)});
    }
    this.api=social.forMode();
    this.sequence=0;
  },
  onShow(){this.refresh();},
  onHide(){this.sequence++;},
  onPullDownRefresh(){this.refresh().finally(()=>wx.stopPullDownRefresh());},
  async refresh(){
    const n=++this.sequence;
    this.state=this.home=this.role=null;
    this.jobs=[];
    this.setData({profiles:[],names:[],current:null,photo:"",views:[],busy:true,error:"",signed:false,accountLabel:"登录 / 注册"});
    try{
      const state=await dollfit.bootstrap();
      if(n!==this.sequence)return;
      this.state=state;
      const profiles=active.profilesOf(state);
      this.setData({signed:!!state.user,accountLabel:state.user?.display_name||state.user?.name||"登录 / 注册"});
      if(!profiles.length)return;
      const [world,roles]=await Promise.all([this.api.worldRead("bootstrap"),this.api.worldRead("avatars")]).catch(()=>[null,null]);
      if(n!==this.sequence)return;
      this.home=world?.home;
      this.jobs=roles?.jobs||[];
      this.setData({profiles,names:profiles.map(p=>p.name)});
      await this.pick(active.selectedDoll(state));
    } catch(e) {
      if(n===this.sequence)this.setData({error:"档案暂时未连接，可以先逛小镇。"});
    } finally {if(n===this.sequence)this.setData({busy:false});}
  },
  async pick(p){
    if(!p)return;
    const n=++this.sequence;
    active.selectDoll(this.state,p.id);
    const profiles=this.data.profiles;
    const role=this.role=entry.role(p,profiles,this.jobs,this.home);
    this.setData({current:p,index:profiles.findIndex(item=>item.id===p.id),photo:"",views:[],busy:true,error:""});
    try{
      if(role){
        const views=await Promise.all(["front","left","back","right"].map(v=>this.api.photo(role.images[v])));
        if(n===this.sequence)this.setData({views,photo:views[0]});
      }else{
        const profile=await dollfit.getProfile(p.id);
        const src=profile.photos?.front;
        if(!/^\/media\/original\/[a-f0-9]{32}\/front\.png$/.test(src))throw Error();
        const photo=await dollfit.connection.download(src);
        if(n===this.sequence)this.setData({photo});
      }
    }catch(_){
      if(n===this.sequence)this.setData({error:"未能读取角色预览，请下拉重试。"});
    }finally{if(n===this.sequence)this.setData({busy:false});}
  },
  selectDoll(e){this.pick(this.data.profiles[Number(e.detail.value)]);},
  step(e){
    const {profiles,index}=this.data;
    this.pick(profiles[(index+Number(e.currentTarget.dataset.step)+profiles.length)%profiles.length]);
  },
  showView(e){this.setData({photo:e.currentTarget.dataset.src});},
  account(){wx.navigateTo({url:"/pages/profiles/index"});},
  newDoll(){return this.data.signed?wx.navigateTo({url:"/pages/profile-form/index"}):this.account();},
  details(){
    if(!this.data.current)return this.newDoll();
    wx.navigateTo({url:active.profileRoute("profile",this.data.current.id)});
  },
  enter(){
    const change=entry.change(this.role,this.home), owner=this.state?.user?.id;
    const visit=()=>{
      if(owner && change) wx.setStorageSync(entry.key(owner),change);
      wx.switchTab({url:"/pages/world/index"});
    };
    if(!change || change==="default")return visit();
    if(this.data.views.length!==4)return wx.showToast({title:"请等四面预览加载完成",icon:"none"});
    wx.showModal({title:"使用这个角色进镇？",content:"同场玩家将看到角色的四面造型，档案原照不会公开。",confirmText:"使用",success:r=>{if(r.confirm)visit();}});
  }
});
