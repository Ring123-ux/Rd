import {legacyDefaultState,BY_ID} from './data.js';
export const MAX_LEVELS=4;
export const STYLES={
 forest:{name:'林间原木',icon:'❧',wall:'#e8dfc9',wood:'#b78f63',trim:'#947652',roof:'#75866a',floor:'oak',accent:'#9eae89',roofType:'gable',description:'暖木、苔绿、玻璃阁楼与露台'},
 japanese:{name:'日式庭院',icon:'庭',wall:'#e7e1cf',wood:'#a18361',trim:'#685b48',roof:'#6d7470',floor:'tatami',accent:'#afb99a',roofType:'hip',description:'深木格窗、回廊、榻榻米与坪庭'},
 nordic:{name:'北欧林居',icon:'△',wall:'#dce1db',wood:'#c9b797',trim:'#89958c',roof:'#63736c',floor:'white',accent:'#a6b8b2',roofType:'steep',description:'陡坡屋顶、浅木、壁炉与雪景'},
 coastal:{name:'湖畔度假',icon:'≈',wall:'#e8eee1',wood:'#ceb992',trim:'#8daaa7',roof:'#abc6bd',floor:'white',accent:'#9dbdb4',roofType:'flat',description:'白墙、大片玻璃、临水平台与遮阳伞'},
 cottage:{name:'奶油花园',icon:'❀',wall:'#efdfcc',wood:'#c4a07e',trim:'#b49479',roof:'#b48573',floor:'rose',accent:'#d7b6a5',roofType:'gable',description:'红瓦、凸窗、门廊与盛开的花箱'},
 treehouse:{name:'森林树屋',icon:'♧',wall:'#b4b28c',wood:'#9b805b',trim:'#6f704f',roof:'#779071',floor:'honey',accent:'#a7ba88',roofType:'gable',description:'架高木屋、环树平台、秋千与爬藤'}
};
export const PRESETS=[
 {id:'forest',name:'林间复式与阁楼',style:'forest',icon:'⌂',detail:'三层 · 阁楼 · 双楼梯 · 观景阳台'},
 {id:'japanese',name:'日式庭院之家',style:'japanese',icon:'庭',detail:'两层 · L 形院落 · 榻榻米茶室'},
 {id:'nordic',name:'北欧雪境小屋',style:'nordic',icon:'△',detail:'两层 · 陡坡顶 · 冬日壁炉'},
 {id:'coastal',name:'湖畔玻璃别墅',style:'coastal',icon:'≈',detail:'两层 · 露台 · 水岸花园'},
 {id:'cottage',name:'奶油花园别墅',style:'cottage',icon:'❀',detail:'三层 · 花房 · 奶油红瓦'},
 {id:'treehouse',name:'森林里的树屋',style:'treehouse',icon:'♧',detail:'两层 · 架空平台 · 藤木秋千'},
 {id:'blank',name:'从一块地开始',style:'forest',icon:'▢',detail:'单层空白 · 可加至四层 · 自由扩建'},
 {id:'bedroom',name:'保留经典单层',style:'forest',icon:'☾',detail:'原来的奶油好梦屋 · 兼容旧版'}
];
export function attachAliases(s){
 if(!Array.isArray(s.levels)||!s.levels.length)throw Error('小屋需要至少一层');s.activeLevel=Math.max(0,Math.min(s.levels.length-1,Number(s.activeLevel)||0));
 s.levels.forEach((l,i)=>{l.index=i;l.name=l.name||`${i+1}F`;l.height=l.height||3.15;l.items=l.items||[];l.edges=l.edges||{};});
 for(const key of ['floors','items','edges','wallColor'])Object.defineProperty(s,key,{configurable:true,enumerable:false,get(){return this.levels[this.activeLevel][key]},set(v){this.levels[this.activeLevel][key]=v}});
 return s;
}
export function elevation(s,index=s.activeLevel||0){let y=s.style==='treehouse'?1.1:0;for(let i=0;i<index;i++)y+=s.levels[i].height;return y;}
export function worldHeight(s){return elevation(s,s.levels.length-1)+(s.levels.at(-1).floors.every(f=>f.zone==='outdoor')?1:s.levels.at(-1).height);}
export function levelItems(s){return s.levels.flatMap((l,i)=>l.items.map(item=>({...item,level:i})));}
export function stairRect(stair){return {w:stair.rot%2?3:1,d:stair.rot%2?1:3};}
export function stairPoints(s,stair,from){const a=stair.rot*Math.PI/2,toWorld=(z,y)=>({x:stair.x+Math.sin(a)*z,y,z:stair.z+Math.cos(a)*z,level:from});const bottom=toWorld(1.75,elevation(s,from)),top=toWorld(-1.75,elevation(s,from+1));top.level=from+1;return{bottom,top};}
export function shaftCells(s,index){const set=new Set();if(index<1)return set;for(const stairs of s.levels[index-1].items.filter(i=>i.type==='stairs')){const a=stairRect(stairs);for(let x=Math.floor(stairs.x-a.w/2+.02);x<Math.ceil(stairs.x+a.w/2-.02);x++)for(let z=Math.floor(stairs.z-a.d/2+.02);z<Math.ceil(stairs.z+a.d/2-.02);z++)set.add(x+','+z);}return set;}
export function currentLevel(s){return s.levels[s.activeLevel];}
function makeLevel(index,name,w,d,material='oak'){const l={index,name,autoWindows:true,height:3.15,wallColor:'#e8dfc9',items:[],floors:[],edges:{}};for(let x=0;x<w;x++)for(let z=0;z<d;z++)l.floors.push({x,z,material,zone:'room'});return l;}
export function defaultState(preset='forest'){
 if(preset==='blank'||preset==='bedroom'){
  const old=legacyDefaultState(preset);return attachAliases({...old,version:2,style:'forest',roof:{type:'gable',color:'#75866a',chimney:true},viewMode:'edit',activeLevel:0,levels:[{name:'1F · 起居层',height:3.15,items:old.items,floors:old.floors.map(f=>({...f,zone:'room'})),edges:old.edges,wallColor:old.wallColor}],slotName:'我的小屋'});
 }
 const style=STYLES[preset]?preset:'forest',old=legacyDefaultState('forest'),s={version:2,name:PRESETS.find(p=>p.id===style).name,template:style,style,roof:{type:STYLES[style].roofType,color:STYLES[style].roof,chimney:style!=='coastal'},viewMode:'exterior',activeLevel:0,levels:[],stars:0,claimed:[],pets:0,photos:0,tipSeen:false,sound:{muted:false,ambience:.25,effects:.5},nextId:1,time:'afternoon',weather:'sunny',season:style==='nordic'?'winter':'spring'};
 const ground=makeLevel(0,'1F · 起居与厨房',8,7),upper=makeLevel(1,'2F · 卧室与书房',8,7);s.levels.push(ground,upper);
 const put=(level,type,x,z,rot=0,extra={})=>{const i={id:'f'+s.nextId++,type,x,z,rot,color:BY_ID[type].color,active:['lamp','floorlamp','candle','fireplace','gardenlamp'].includes(type),...extra};s.levels[level].items.push(i);return i.id;};
 const omitted=new Set(['bed','nightstand','lamp']);const remap=new Map();for(const i of old.items){if(omitted.has(i.type))continue;const id='f'+s.nextId++;remap.set(i.id,id);ground.items.push({...i,id});}for(const i of ground.items)if(i.supportId)i.supportId=remap.get(i.supportId);
 const food=ground.items.find(i=>i.type==='catfood');if(food){food.x=2.45;food.z=5.1;}ground.edges={...old.edges,'1,7,x':'door'};put(0,'stairs',1.5,2.5);put(0,'fireplace',2.7,.3);const kitchen=ground.items.find(i=>i.type==='kitchen');if(kitchen)kitchen.active=false;
 put(1,'bed',4.5,1.6);const night=put(1,'nightstand',6,.65);put(1,'lamp',6,.65,0,{supportId:night});put(1,'wardrobe',2.7,.45);put(1,'desk',.5,5.5,1);put(1,'chair',1.4,5.5,3);put(1,'armchair',3.3,4.0,1);put(1,'roundrug',3.6,4.35);put(1,'bookshelf',7.72,1.5,3);put(1,'floorlamp',4.2,4.4);put(1,'rubber',2.5,2.8);put(1,'sofa',4.5,5.7);put(1,'painting',2.7,.115,0,{wallKey:'2,0,x'});
 upper.edges={'3,0,x':'window','4,0,x':'window','5,0,x':'window','0,4,z':'window','0,5,z':'window','8,4,z':'door'};
 for(let x=8;x<10;x++)for(let z=3;z<7;z++)upper.floors.push({x,z,material:'deck',zone:'outdoor'});
 put(1,'bench',9,5.5,1);put(1,'planter',9,3.35);put(1,'gardenlamp',9.6,6.6);
 for(let x=0;x<8;x++)for(let z=7;z<9;z++)ground.floors.push({x,z,material:'deck',zone:'outdoor'});
 put(0,'picnic',4.5,8);put(0,'planter',6.9,8.35);put(0,'gardenlamp',.6,8.4);put(0,'mailbox',.25,8);
 if(style==='forest'||style==='cottage'){
  const loft=makeLevel(2,'3F · 阳光阁楼',8,4);loft.floors=loft.floors.filter(f=>f.x>=3);loft.height=2.65;s.levels.push(loft);put(1,'stairs',6.5,4.5);loft.edges={'3,1,z':'window','4,0,x':'window','5,0,x':'window'};const d=put(2,'desk',4.1,.55);put(2,'books',4.1,.55,0,{supportId:d});put(2,'chair',4.1,1.5,2);put(2,'easel',7.4,1.6);put(2,'armchair',4.25,2.8);put(2,'plant',5.2,3.3);put(2,'floorlamp',3.3,2.3);
 }
 if(style==='japanese'){
  ground.floors=ground.floors.filter(f=>!(f.x>=3&&f.x<=5&&f.z>=3&&f.z<=5));ground.items=ground.items.filter(i=>!['armchair','sofa','rug','coffee','mug','books'].includes(i.type)||i.supportId&&ground.items.some(p=>p.id===i.supportId&&p.type==='desk'));
  const ids=new Set(ground.items.map(i=>i.id));ground.items=ground.items.filter(i=>!i.supportId||ids.has(i.supportId));put(0,'lowtable',6.6,4.5,1);put(0,'zabuton',7.4,4.5);put(0,'shoji',3,2.35);const fern=ground.items.find(i=>i.type==='fern');if(fern){fern.x=2.75;fern.z=6.5;}put(0,'tatami',6.8,4.5,1);put(0,'pond',4.5,4.5,0,{garden:true});upper.floors=upper.floors.filter(f=>f.x<3||f.z<3||f.x>=7);upper.items=upper.items.filter(i=>!(i.x>=3&&i.x<7&&i.z>=3));const tree=upper.items.find(i=>i.type==='rubber');if(tree){tree.x=2.4;tree.z=6.4;}const bed=upper.items.find(i=>i.type==='bed');if(bed)bed.z=1.45;
 }
 if(style==='coastal'){put(0,'parasol',6.5,8,0);put(1,'parasol',9,4.1);put(0,'barbecue',1.8,8.2);}
 if(style==='nordic'){put(1,'fireplace',5.5,3.2);put(0,'basket',3,6.35);}
 if(style==='cottage'){put(0,'hydrangea',.5,7.3);put(1,'flowers',8.4,6.65);}
 if(style==='treehouse'){put(0,'swing',9.2,4.6,0,{garden:true});put(0,'trellis',7.6,2.75,1);upper.name='2F · 林梢休息室';}
 for(const l of s.levels){for(const i of l.items)if(i.wallKey)l.edges[i.wallKey]='wall';l.wallColor=STYLES[style].wall;for(const f of l.floors)if(f.zone!=='outdoor')f.material=STYLES[style].floor;for(const i of l.items)if(['sofa','bed','armchair','rug'].includes(i.type))i.color=STYLES[style].accent;}
 return attachAliases(s);
}
export function migrateLegacy(raw){const old=JSON.parse(JSON.stringify(raw));return attachAliases({...old,version:2,style:'forest',roof:{type:'gable',color:'#75866a',chimney:true},viewMode:'edit',activeLevel:0,levels:[{index:0,name:'1F · 旧版设计',height:3.15,items:old.items,floors:old.floors.map(f=>({...f,zone:'room'})),edges:old.edges,wallColor:old.wallColor}]});}
