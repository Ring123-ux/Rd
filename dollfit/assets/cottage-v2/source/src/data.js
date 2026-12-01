import {EXTRA_CATALOG} from './data-extra.js';
export const COLORS=['#9aa886','#d7c5a1','#d5a694','#a5bbc0','#c4b5cb','#f0ead8','#7d8a73','#bd8f60'];
export const WALL_COLORS=['#eee6d4','#c8d5bf','#d8bfae','#c8dce0','#d9cfe0','#eddba7'];
export const FLOOR_TYPES=[{id:'oak',name:'原木地板',a:'#c7a279',b:'#b78e65'},{id:'honey',name:'蜂蜜木色',a:'#b78857',b:'#c99865'},{id:'white',name:'奶油橡木',a:'#ddd3b5',b:'#cdbf9e'},{id:'tile',name:'薄荷方砖',a:'#d7ded2',b:'#a5b9a5'},{id:'rose',name:'陶土棋盘',a:'#d5b5a1',b:'#eee1cd'},{id:'dark',name:'胡桃木纹',a:'#82684f',b:'#967957'}];
export const CATEGORIES=[['all','全部'],['living','起居'],['bedroom','卧室'],['study','书房'],['green','绿意'],['objects','小物'],['kitchen','厨卫']];
const item=(id,name,cat,w,d,h,extra={})=>({id,name,cat,w,d,h,color:'#c1a078',tag:'温润木作',solid:true,...extra});
export const CATALOG=[
item('sofa','苔绿双人沙发','living',2.1,.88,.92,{color:'#99a785',tag:'柔软棉麻'}),
item('armchair','午后阅读椅','living',.86,.86,.94,{color:'#d5b59a',tag:'安静角落'}),
item('coffee','圆角茶几','living',1.3,.7,.48,{surface:.48,tag:'放一杯热茶'}),
item('roundtable','小圆餐桌','living',1.2,1.2,.8,{surface:.8,tag:'两个人的晚餐'}),
item('console','藤编边柜','living',1.4,.42,.75,{surface:.75,interact:'drawer',tag:'收纳小秘密'}),
item('rug','手织方地毯','living',2.45,1.8,.025,{color:'#d6bd91',solid:false,layer:'rug',tag:'给脚步一点温柔'}),
item('roundrug','云朵圆地毯','living',1.65,1.65,.025,{color:'#a6b9ae',solid:false,layer:'rug',tag:'柔软的圆心'}),
item('floorlamp','蘑菇落地灯','living',.38,.38,1.55,{color:'#d8c69f',interact:'lamp',tag:'一盏暖光'}),
item('bed','森林好梦床','bedroom',1.62,2.22,.9,{color:'#9ead86',tag:'把晚安留给自己'}),
item('nightstand','床头小柜','bedroom',.6,.52,.58,{surface:.58,interact:'drawer',tag:'睡前的陪伴'}),
item('wardrobe','百叶衣橱','bedroom',1.2,.6,1.95,{interact:'door',tag:'装下四季'}),
item('catbed','奶糖的小窝','bedroom',.7,.62,.22,{color:'#c9ad91',tag:'猫咪专属'}),
item('desk','橡木写字台','study',1.55,.7,.79,{surface:.79,interact:'drawer',tag:'灵感发生的地方'}),
item('chair','弯木靠背椅','study',.5,.55,.85,{color:'#99aa8b',tag:'坐一会儿吧'}),
item('bookshelf','满满故事书架','study',1.15,.36,1.95,{tag:'一本书一个世界'}),
item('piano','旧时光立式琴','study',1.35,.53,1.15,{interact:'piano',tag:'弹一小段旋律'}),
item('monstera','龟背竹朋友','green',.65,.65,1.25,{color:'#d8c6a5',tag:'热带的呼吸'}),
item('fern','蓬松小蕨','green',.5,.5,.68,{color:'#c2c6a4',tag:'一小片森林'}),
item('rubber','橡皮树','green',.56,.56,1.5,{color:'#d0a78f',tag:'向着光生长'}),
item('flowers','窗边小雏菊','green',.32,.32,.48,{color:'#d3b99f',small:true,solid:false,tag:'今天也要盛开'}),
item('cactus','软萌仙人掌','green',.28,.28,.48,{color:'#d9c5a4',small:true,solid:false,tag:'一点点沙漠'}),
item('plant','小小绿萝','green',.34,.34,.46,{color:'#a9b698',small:true,solid:false,tag:'绿意慢慢蔓延'}),
item('lamp','布罩床头灯','objects',.3,.3,.52,{color:'#e6d4ac',small:true,solid:false,interact:'lamp',tag:'温柔的一盏光'}),
item('books','翻开的故事','objects',.4,.28,.12,{color:'#aab79e',small:true,solid:false,tag:'读到喜欢的一页'}),
item('mug','冒热气的茶','objects',.22,.22,.22,{color:'#b9c9b3',small:true,solid:false,interact:'tea',tag:'慢一点，喝口茶'}),
item('radio','复古小收音机','objects',.48,.23,.31,{color:'#9cbaa9',small:true,solid:false,interact:'radio',tag:'让旋律住进来'}),
item('candle','暖香蜡烛','objects',.19,.19,.24,{color:'#e5cba8',small:true,solid:false,interact:'candle',tag:'微微摇曳的火'}),
item('painting','森林小画框','objects',.68,.08,.62,{color:'#c4a375',mount:'wall',solid:false,tag:'墙上的小风景'}),
item('clock','木边小挂钟','objects',.4,.1,.4,{color:'#bc9b72',mount:'wall',solid:false,tag:'时间可以慢慢走'}),
item('kitchen','乡间料理台','kitchen',1.65,.65,.88,{surface:.9,interact:'drawer',tag:'炖一锅喜欢的汤'}),
item('fridge','奶油小冰箱','kitchen',.6,.62,1.5,{color:'#e5e2d1',interact:'door',tag:'藏一份甜点'}),
item('bathtub','泡泡浴缸','kitchen',1.7,.8,.6,{color:'#eee8d8',interact:'bath',tag:'把疲惫泡进水里'}),
item('basin','清晨洗手台','kitchen',.68,.5,.82,{color:'#c5b194',tag:'一天的清爽开场'}),
item('catfood','奶糖的饭碗','objects',.4,.35,.12,{color:'#b4bea2',interact:'feed',solid:true,tag:'开饭啦，奶糖'}),
];
CATALOG.push(...EXTRA_CATALOG);
CATEGORIES.push(['outdoor','庭院'],['architecture','建筑']);
FLOOR_TYPES.push({id:'deck',name:'露台木板',a:'#b69a73',b:'#aa8b64'},{id:'stone',name:'花园石砖',a:'#b7bbaa',b:'#d1d1bd'},{id:'grass',name:'柔软草坪',a:'#9dae82',b:'#9dae82'},{id:'tatami',name:'榻榻米席',a:'#bec4a0',b:'#b0b893'});
export const BY_ID=Object.fromEntries(CATALOG.map(i=>[i.id,i]));
export const BUILD_TOOLS=[['floor-add','▧','扩建地板'],['floor-remove','▱','拆除地板'],['wall','◫','添加隔墙'],['door','∩','设置门洞'],['window','⊞','设置窗户'],['wall-remove','⌁','拆除墙面'],['floor-paint','▨','铺设材质'],['balcony','⌑','扩建露台'],['void','▢','挑空洞口']];
export const QUESTS=[
{id:'green',icon:'❧',title:'把森林请进来',description:'在家里摆放 6 盆不同大小的绿植。',target:6,reward:40,type:'plants'},
{id:'sleep',icon:'☾',title:'好梦有了着落',description:'搭配一张床、床头柜和一盏床头灯。',target:3,reward:35,type:'sleep'},
{id:'read',icon:'▤',title:'给灵感留个位置',description:'准备书桌、椅子、书架和一摞书。',target:4,reward:40,type:'read'},
{id:'expand',icon:'⌂',title:'家在慢慢长大',description:'把房屋扩建到 72 格地板。',target:72,reward:60,type:'area'},
{id:'cat',icon:'♡',title:'奶糖也喜欢这里',description:'摸摸奶糖或喂食，累计互动 3 次。',target:3,reward:30,type:'pets'},
{id:'photo',icon:'▣',title:'收藏一个好天气',description:'进入摄影模式，为你的小屋保存一张照片。',target:1,reward:30,type:'photos'},
{id:'cozy',icon:'✿',title:'这就是理想的家',description:'让舒适度达到 90。多样家具、绿植与灯光都会带来提升。',target:90,reward:80,type:'comfort'}
];
export function legacyDefaultState(template='forest'){
 const state={version:1,name:template==='blank'?'等待被填满的小天地':template==='bedroom'?'一间装着好梦的房间':'森林里的第一间家',template,items:[],floors:[],edges:{},wallColor:template==='bedroom'?'#e7d9cd':'#eee6d4',time:'afternoon',weather:'sunny',season:'spring',stars:0,claimed:[],pets:0,photos:0,tipSeen:false,sound:{muted:false,ambience:.25,effects:.5},nextId:1};
 const w=template==='blank'?7:8,d=template==='bedroom'?6:7;for(let x=0;x<w;x++)for(let z=0;z<d;z++)state.floors.push({x,z,material:template==='bedroom'?'white':'oak'});
 const put=(type,x,z,rot=0,extra={})=>{const obj={id:'f'+state.nextId++,type,x,z,rot,color:BY_ID[type].color,active:['lamp','floorlamp','candle'].includes(type),...extra};state.items.push(obj);return obj.id;};
 if(template==='blank'){state.edges['2,0,x']='window';state.edges['3,0,x']='window';return state;}
 state.edges['3,0,x']='window';state.edges['4,0,x']='window';state.edges['0,3,z']='window';state.edges['0,4,z']='window';
 put('bed',1.35,1.55);const night=put('nightstand',2.58,.75);put('lamp',2.58,.75,0,{supportId:night});
 const desk=put('desk',4.5,.55);put('chair',4.5,1.5,2);put('books',4.13,.57,0,{supportId:desk});put('radio',4.72,.47,0,{supportId:desk});
 put('bookshelf',.28,3.65,1);put('monstera',2.8,1.8);put('fern',2.8,2.8);
 put('painting',1.1,.115,0,{wallKey:'1,0,x'});put('clock',5.8,.13,0,{wallKey:'5,0,x'});
 if(template==='bedroom'){
   put('wardrobe',7.22,.45);put('armchair',6.3,3.7,3);put('roundrug',5.9,3.8);put('floorlamp',7.25,3.65);const table=put('nightstand',5.45,4.75);put('mug',5.45,4.75,0,{supportId:table});put('catbed',1.45,4.7);put('rubber',7.3,5.2);put('catfood',2.45,4.8);return state;
 }
 const kitchen=put('kitchen',6.28,.45);put('fridge',7.55,.46);put('flowers',6.85,.45,0,{supportId:kitchen});
 put('sofa',5.65,4.1);put('rug',5.55,4.88,0,{color:'#c8baa0'});const coffee=put('coffee',5.55,5.35);put('mug',5.23,5.35,0,{supportId:coffee});put('books',5.74,5.35,0,{supportId:coffee});
 put('armchair',3.57,4.6,1);put('floorlamp',7.18,3.65);put('rubber',7.25,5.8);const consoleId=put('console',.32,5.75,1);put('plant',.32,5.8,0,{supportId:consoleId});put('catbed',1.72,5.65);put('catfood',1.75,4.82);put('roundrug',1.7,4.85,0,{color:'#c2c8ad'});
 return state;
}
