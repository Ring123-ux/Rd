import {buildExtraModel} from './models-extra.js';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {BY_ID} from './data.js';
const geos=new Map(),mats=new Map();
export function mat(color,extra={}){const key=color+JSON.stringify(extra);if(!mats.has(key))mats.set(key,new T.MeshStandardMaterial({color,roughness:.88,...extra}));return mats.get(key);}
const wood=mat('#bb9163'),woodLight=mat('#d0ae7f'),woodDark=mat('#8c704e'),cream=mat('#eee6d4'),metal=mat('#667368',{roughness:.65}),leafMats=['#658763','#7b9c70','#93aa7b','#547a5b'].map(c=>mat(c));
function geo(key,fn){if(!geos.has(key))geos.set(key,fn());return geos.get(key);}
export function mesh(g,geometry,material,x=0,y=0,z=0){const m=new T.Mesh(geometry,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;}
export function box(g,w,h,d,x,y,z,material=wood,round=.025){w=Math.max(.005,w);h=Math.max(.005,h);d=Math.max(.005,d);const r=Math.min(round,w/3,h/3,d/3),key=`b${w},${h},${d},${r}`;return mesh(g,geo(key,()=>r>.001?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d)),material,x,y,z);}
export function cyl(g,rt,rb,h,x,y,z,material=wood,n=18){return mesh(g,geo(`c${rt},${rb},${h},${n}`,()=>new T.CylinderGeometry(rt,rb,h,n)),material,x,y,z);}
export function ball(g,x,y,z,sx,sy,sz,material){const m=mesh(g,geo('sphere',()=>new T.SphereGeometry(1,12,8)),material,x,y,z);m.scale.set(sx,sy,sz);return m;}
export function tube(g,points,r,material){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));return mesh(g,new T.TubeGeometry(curve,12,r,6,false),material);}
function legs(g,w,d,h,material=wood){for(const x of [-w/2+.08,w/2-.08])for(const z of [-d/2+.08,d/2-.08]){const leg=cyl(g,.035,.026,h,x,h/2,z,material,10);leg.rotation.z=-x*.04;}}
function knob(g,x,y,z){ball(g,x,y,z,.026,.026,.025,mat('#a68c5a',{roughness:.5}));}
function cabinet(g,w,d,h,color,drawers=2){box(g,w,h-.12,d,0,h/2+.06,0,wood);legs(g,w,d,.15);for(let i=0;i<drawers;i++){const dy=(h-.18)/drawers,y=.15+dy*(i+.5);box(g,w-.08,dy-.025,.045,0,y,d/2+.014,mat(color));knob(g,0,y,d/2+.047)}box(g,w+.04,.055,d+.025,0,h+.01,0,woodLight);}
function addBooks(g,x,y,z,count=8,scale=1){const colors=['#a5b3a0','#d1b48a','#b69783','#ece0bb','#819a94','#c6b3be'];for(let i=0;i<count;i++){const h=(.26+(i*7%5)*.025)*scale,w=.052*scale;box(g,w,h,.17*scale,x+i*.064*scale,y+h/2,z,mat(colors[i%colors.length]),.005);box(g,w*.7,.012,.004,x+i*.064*scale,y+h*.7,z+.087*scale,cream,.001)}}
function rug(g,w,d,color,round=false){if(round){const r=cyl(g,w/2,w/2,.018,0,.012,0,mat(color),64);r.castShadow=false;for(const radius of [w*.43,w*.45,w*.33]){const m=mesh(g,new T.TorusGeometry(radius,.006,4,64),mat('#eadfc4'),0,.026,0);m.rotation.x=Math.PI/2;m.castShadow=false;}}else{box(g,w,.018,d,0,.012,0,mat(color),.05);for(const x of [-w/2+.08,w/2-.08])box(g,.018,.005,d-.13,x,.023,0,mat('#eee0c1'),.002);for(const z of [-d/2+.08,d/2-.08])box(g,w-.13,.005,.018,0,.023,z,mat('#eee0c1'),.002);for(let i=0;i<16;i++)for(const z of [-d/2-.025,d/2+.025])box(g,.018,.008,.09,-w/2+.08+i*(w-.16)/15,.012,z,mat('#c7b998'),.002)}}
function pot(g,r,h,color){cyl(g,r*.85,r*.62,h,0,h/2,0,mat(color));cyl(g,r,r,.048,0,h-.02,0,mat(color));cyl(g,r*.84,r*.84,.01,0,h+.009,0,mat('#6d6249'));}
function plant(g,type,color){
 const tall=type==='rubber',small=['plant','flowers','cactus'].includes(type),r=small?.12:type==='monstera'?.21:.17,h=small?.17:type==='rubber'?.4:.27;pot(g,r,h,color);g.userData.plant=true;
 if(type==='cactus'){cyl(g,.075,.07,.23,0,h+.11,0,leafMats[1],12);ball(g,0,h+.23,0,.074,.06,.074,leafMats[1]);for(const side of [-1,1]){cyl(g,.03,.03,.13,side*.09,h+.12,0,leafMats[1],10);ball(g,side*.09,h+.19,0,.03,.03,.03,leafMats[1]);box(g,.06,.04,.05,side*.06,h+.08,0,leafMats[1]);}for(let i=0;i<5;i++){const a=i*1.25;box(g,.005,.16,.005,Math.cos(a)*.074,h+.1,Math.sin(a)*.074,mat('#b1c098'),.001)}return;}
 if(type==='flowers'){for(let i=0;i<5;i++){const a=i*2.4,x=Math.cos(a)*.1,z=Math.sin(a)*.1,y=h+.15+(i%3)*.04;tube(g,[[0,h,0],[x*.4,y-.06,z*.5],[x,y,z]],.006,leafMats[1]);for(let p=0;p<5;p++){const ang=p*1.256;ball(g,x+Math.cos(ang)*.034,y,z+Math.sin(ang)*.034,.026,.015,.026,mat(i%3?'#eee9d2':'#dab6ae'))}ball(g,x,y+.009,z,.018,.014,.018,mat('#d3b75f'));}return;}
 const leaves=type==='fern'?18:tall?11:type==='monstera'?10:12,maxh=tall?1.35:type==='monstera'?1.05:small?.4:.56;
 if(tall)cyl(g,.018,.025,maxh-h,0,(maxh+h)/2,0,mat('#7f7d50'),10);
 for(let i=0;i<leaves;i++){const a=i*2.3999,spread=(type==='fern'?.3:small?.17:.38)*(i%3*.14+.7),y=tall?h+.2+i*.065:h+(maxh-h)*(.3+(i%5)*.16),x=Math.cos(a)*spread,z=Math.sin(a)*spread;tube(g,[[0,h,0],[x*.35,y-.1,z*.35],[x,y,z]],small?.005:.009,leafMats[0]);const leaf=ball(g,x,y,z,small?.075:type==='fern'?.065:.13,small?.02:.03,small?.13:type==='fern'?.25:.22,leafMats[i%4]);leaf.rotation.set(.15+Math.cos(a)*.35,a,Math.sin(a)*.3);}
}
export function optimize(g){
 g.updateMatrixWorld(true);const groups=new Map(),inverse=g.matrixWorld.clone().invert();
 g.traverse(o=>{if(!o.isMesh||o.material.transparent)return;let n=o,dynamic=false;while(n&&n!==g){if(n.userData.dynamic)dynamic=true;n=n.parent}if(dynamic)return;let a=groups.get(o.material.uuid);if(!a){a={material:o.material,geometries:[],objects:[]};groups.set(o.material.uuid,a)}const geometry=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();geometry.applyMatrix4(inverse.clone().multiply(o.matrixWorld));a.geometries.push(geometry);a.objects.push(o);});
 for(const a of groups.values()){const geometry=mergeGeometries(a.geometries,false);for(const original of a.geometries)original.dispose();if(geometry){for(const o of a.objects)o.removeFromParent();geometry.userData.owned=true;mesh(g,geometry,a.material);}}
 return g;
}
export function createModel(type,color=BY_ID[type]?.color||'#c5ad88',fast=false){
 const g=new T.Group(),tint=mat(color),fabric=mat(color,{roughness:1});g.userData.type=type;g.userData.dynamicParts=[];
 if(type==='sofa'||type==='armchair'){
  const w=type==='sofa'?2.1:.86,d=.86;legs(g,w-.12,d-.06,.17,woodDark);box(g,w-.07,.21,d-.04,0,.24,0,fabric,.07);box(g,w-.16,.53,.19,0,.57,-.33,fabric,.075);for(const x of [-w/2+.1,w/2-.1])box(g,.18,.4,.86,x,.44,0,fabric,.08);
  const n=type==='sofa'?2:1;for(let i=0;i<n;i++)box(g,(w-.4)/n-.025,.18,.64,-(w-.4)/2+(w-.4)/n*(i+.5),.44,.05,mat(color,{roughness:.98}),.07);const cushion=box(g,.31,.32,.12,-w*.22,.67,-.19,mat('#e1d0ab'),.07);cushion.rotation.z=.15;const second=box(g,.28,.27,.12,w*.22,.65,-.18,mat('#b5b991'),.06);second.rotation.z=-.15;
 }else if(type==='bed'){
  legs(g,1.55,2.1,.2);box(g,1.65,.21,2.18,0,.28,0,woodLight,.045);box(g,1.7,.78,.1,0,.5,-1.07,wood,.05);for(const x of [-.8,.8])cyl(g,.045,.045,.86,x,.48,-1.07,woodLight);box(g,1.51,.23,2.06,0,.46,.01,cream,.09);box(g,1.53,.15,1.42,0,.61,.32,fabric,.08);box(g,1.54,.22,.12,0,.57,1.02,fabric,.04);for(const x of [-.38,.38]){const pillow=box(g,.62,.15,.42,x,.63,-.67,mat('#ece6d2'),.07);pillow.rotation.x=-.09}box(g,.31,.025,1.37,.48,.7,.3,mat('#b6bc97'),.02);for(let i=0;i<8;i++)box(g,1.3,.005,.008,0,.696,-.2+i*.15,mat('#bcc59e'),.001);
 }else if(type==='nightstand'){
  cabinet(g,.6,.52,.56,color,2);const drawer=new T.Group();drawer.userData.dynamic=true;box(drawer,.5,.18,.045,0,.39,.28,tint);knob(drawer,0,.39,.31);g.add(drawer);g.userData.dynamicParts.push({node:drawer,kind:'drawer'});
 }else if(type==='desk'){
  box(g,1.55,.07,.7,0,.76,0,woodLight,.045);legs(g,1.43,.61,.72);box(g,.43,.44,.57,-.47,.49,-.025,wood);for(let i=0;i<3;i++){box(g,.36,.12,.04,-.47,.35+i*.135,.28,tint,.014);knob(g,-.47,.35+i*.135,.31)}const drawer=new T.Group();drawer.userData.dynamic=true;box(drawer,.71,.11,.045,.25,.675,.28,tint);knob(drawer,.25,.675,.31);g.add(drawer);g.userData.dynamicParts.push({node:drawer,kind:'drawer'});
 }else if(type==='chair'){
  legs(g,.46,.49,.4);box(g,.51,.1,.49,0,.42,0,fabric,.045);for(const x of [-.2,.2])cyl(g,.018,.018,.42,x,.63,-.22,wood,10);box(g,.47,.24,.055,0,.73,-.22,tint,.065);
 }else if(type==='coffee'||type==='roundtable'){
  const round=type==='roundtable',w=round?1.2:1.3,d=round?1.2:.7,h=round?.8:.48;if(round){cyl(g,.6,.6,.07,0,h-.025,0,woodLight,64);cyl(g,.065,.12,h-.12,0,(h-.12)/2,0,wood);for(let i=0;i<3;i++){const a=i*2.094;const b=box(g,.54,.07,.07,Math.cos(a)*.17,.06,Math.sin(a)*.17,wood);b.rotation.y=-a}}else{box(g,w,.07,d,0,h-.025,0,tint,.13);legs(g,w-.14,d-.1,h-.07);box(g,w-.18,.035,d-.18,0,.19,0,woodLight,.03)}
 }else if(type==='console'){
  cabinet(g,1.4,.42,.73,color,1);for(let i=0;i<23;i++)box(g,.018,.46,.012,-.64+i*.056,.43,.242,mat('#d8c2a0'),.003);box(g,.015,.49,.02,0,.43,.25,woodDark);const door=new T.Group();door.userData.dynamic=true;box(door,.57,.45,.035,.34,.43,.247,tint);for(let i=0;i<9;i++)box(door,.012,.4,.008,.1+i*.056,.43,.27,woodLight,.002);knob(door,.08,.43,.28);g.add(door);g.userData.dynamicParts.push({node:door,kind:'drawer'});
 }else if(type==='bookshelf'){
  box(g,1.15,1.92,.06,0,.98,-.15,tint);for(const x of [-.55,.55])box(g,.065,1.94,.37,x,.98,0,woodDark);for(let i=0;i<5;i++)box(g,1.17,.05,.38,0,.08+i*.46,0,woodLight);for(let i=0;i<4;i++){addBooks(g,-.43,.105+i*.46,0,i===2?9:11,.92);if(i===1){box(g,.23,.09,.2,.35,.72,0,mat('#b59c81'));box(g,.25,.05,.2,.35,.79,0,cream)}}
 }else if(type==='wardrobe'){
  legs(g,1.18,.56,.13);box(g,1.2,1.8,.59,0,1.02,0,tint);box(g,1.26,.07,.64,0,1.94,0,woodLight);for(const x of [-.3,.3]){const door=new T.Group();door.userData.dynamic=true;door.position.set(x-.27,.17,.31);box(door,.54,1.7,.045,.27,.85,0,tint);for(let i=0;i<17;i++)box(door,.47,.022,.018,.27,.17+i*.078,.026,woodLight,.002);knob(door,x<0?.49:.06,.86,.045);g.add(door);g.userData.dynamicParts.push({node:door,kind:'door'});}
 }else if(['monstera','fern','plant','flowers','rubber','cactus'].includes(type)){plant(g,type,color);
 }else if(type==='rug'||type==='roundrug'){rug(g,BY_ID[type].w,BY_ID[type].d,color,type==='roundrug');
 }else if(type==='floorlamp'||type==='lamp'){
  const floor=type==='floorlamp',h=floor?1.55:.52;cyl(g,floor?.17:.12,floor?.18:.13,.035,0,.025,0,woodDark,30);cyl(g,.018,.024,h*.73,0,h*.37,0,woodDark,10);const shadeMat=new T.MeshStandardMaterial({color,roughness:.85,emissive:'#f2b86d',emissiveIntensity:.18,side:T.DoubleSide});cyl(g,floor?.14:.095,floor?.26:.17,floor?.27:.18,0,h-.14,0,shadeMat,32);cyl(g,floor?.23:.145,floor?.23:.145,.012,0,h-(floor?.27:.23),0,cream,32);g.userData.glowing=shadeMat;const bulb=ball(g,0,h-.23,0,.045,.05,.045,mat('#ffe2a9',{emissive:'#ffd28b',emissiveIntensity:1}));bulb.castShadow=false;
 }else if(type==='books'){
  const bookColors=[color,'#d6bb94','#b0bba2'];for(let i=0;i<3;i++){const stack=new T.Group();box(stack,.38,.032,.26,0,.018,0,mat(bookColors[i]),.006);box(stack,.35,.024,.245,-.005,.038,-.003,cream,.002);box(stack,.38,.008,.26,0,.054,0,mat(bookColors[i]),.003);stack.position.y=i*.048;stack.rotation.y=(i-1)*.12;g.add(stack)}
 }else if(type==='mug'){
  cyl(g,.085,.07,.16,0,.095,0,tint,24);cyl(g,.077,.077,.01,0,.18,0,mat('#6d7350'),24);const handle=mesh(g,new T.TorusGeometry(.055,.015,6,16),tint,.09,.11,0);handle.rotation.y=Math.PI/2;cyl(g,.12,.12,.012,0,.012,0,cream,32);g.userData.steam=true;
 }else if(type==='radio'){
  box(g,.48,.28,.23,0,.17,0,tint,.035);for(let i=0;i<7;i++)box(g,.23,.007,.004,-.065,.087+i*.025,.12,mat('#557267'),.001);box(g,.14,.07,.01,.13,.24,.12,mat('#e3d8b6'),.004);for(const y of [.14,.07]){const knobM=cyl(g,.027,.027,.015,.145,y,.126,cream,16);knobM.rotation.x=Math.PI/2}tube(g,[[-.13,.32,0],[-.1,.38,0],[.09,.38,0],[.13,.32,0]],.013,woodDark);box(g,.006,.26,.006,.18,.45,-.06,metal,.001);
 }else if(type==='candle'){
  cyl(g,.085,.085,.19,0,.11,0,tint,24);cyl(g,.074,.074,.008,0,.21,0,cream,24);const flame=ball(g,0,.25,0,.02,.045,.02,new T.MeshStandardMaterial({color:'#f9d594',emissive:'#ffaf55',emissiveIntensity:1.2}));flame.userData.dynamic=true;g.userData.flame=flame;
 }else if(type==='catbed'){
  const base=cyl(g,.34,.3,.13,0,.08,0,tint,40);base.scale.z=.83;const ring=mesh(g,new T.TorusGeometry(.27,.065,8,40),tint,0,.13,0);ring.rotation.x=Math.PI/2;ring.scale.y=.85;const cushion=ball(g,0,.13,0,.25,.07,.2,mat('#e6d6b7'));
 }else if(type==='catfood'){
  box(g,.4,.018,.32,0,.02,0,mat('#c7b998'),.07);for(const x of [-.095,.095]){cyl(g,.075,.062,.055,x,.055,0,tint,24);cyl(g,.064,.064,.004,x,.084,0,mat(x>0?'#9ab7b2':'#ac8658'),24);if(x<0)for(let i=0;i<7;i++)ball(g,x+Math.sin(i*2)*.04,.09,Math.cos(i*2)*.04,.012,.009,.012,woodDark)}
 }else if(type==='kitchen'){
  cabinet(g,1.65,.65,.86,color,2);box(g,1.71,.07,.69,0,.87,0,mat('#ddd8bd'),.02);box(g,.54,.028,.41,-.35,.918,0,metal,.07);box(g,.43,.02,.31,-.35,.933,0,mat('#a5b9ad'),.06);tube(g,[[-.35,.93,-.16],[-.35,1.18,-.16],[-.35,1.22,.03],[-.35,1.1,.04]],.018,metal);for(const z of [-.12,.13]){cyl(g,.115,.115,.012,.35,.918,z,woodDark,24);const ring=mesh(g,new T.TorusGeometry(.068,.009,5,20),metal,.35,.929,z);ring.rotation.x=Math.PI/2}cyl(g,.09,.085,.12,.35,1,.1,mat('#a0b5a1'),24);cyl(g,.094,.094,.012,.35,1.065,.1,cream,24);knob(g,.35,1.08,.1);g.userData.steam=true;
 }else if(type==='fridge'){
  box(g,.6,1.46,.61,0,.75,0,tint,.07);const door=new T.Group();door.userData.dynamic=true;door.position.set(-.27,.05,.32);box(door,.56,1.36,.06,.27,.7,0,tint,.06);box(door,.035,.3,.04,.49,.83,.05,woodDark,.012);box(door,.5,.008,.003,.27,1.04,.032,mat('#bdc4b1'),.001);box(door,.11,.13,.004,.18,.73,.036,mat('#c7d1a7'),.005);box(door,.12,.1,.004,.35,.88,.037,mat('#ddb4a1'),.005);g.add(door);g.userData.dynamicParts.push({node:door,kind:'door'});
 }else if(type==='bathtub'){
  box(g,1.7,.48,.8,0,.3,0,tint,.2);box(g,1.48,.06,.61,0,.55,0,mat('#d0e1d8',{roughness:.28,transparent:true,opacity:.85}),.18);box(g,1.58,.045,.7,0,.57,0,cream,.19);box(g,1.38,.012,.5,0,.6,0,mat('#b6d5cd',{roughness:.2}),.14);for(const x of [-.55,.55])for(const z of [-.25,.25])ball(g,x,.08,z,.06,.09,.05,woodDark);tube(g,[[.7,.58,-.3],[.7,.85,-.3],[.6,.88,-.26],[.58,.78,-.2]],.02,metal);g.userData.bubbles=true;
 }else if(type==='basin'){
  cabinet(g,.68,.5,.77,color,1);box(g,.71,.05,.54,0,.79,0,cream,.04);const bowl=cyl(g,.21,.15,.07,0,.83,0,cream,32);bowl.scale.z=.75;const water=cyl(g,.14,.14,.01,0,.87,0,mat('#b5cec0'),32);water.scale.z=.75;tube(g,[[0,.82,-.18],[0,1.03,-.18],[0,1.05,-.06],[0,.98,0]],.016,metal);
 }else if(type==='piano'){
  box(g,1.35,1.02,.3,0,.59,-.1,mat('#746447'));box(g,1.45,.06,.57,0,.5,.05,tint);for(const x of [-.59,.59])box(g,.075,.5,.48,x,.25,.02,woodDark);for(let i=0;i<18;i++){box(g,.065,.035,.24,-.59+i*.069,.551,.17,cream,.004);if(i%7!==2&&i%7!==6)box(g,.034,.03,.14,-.556+i*.069,.58,.11,mat('#525342'),.003)}box(g,.65,.35,.03,0,.85,.07,woodLight);for(let i=0;i<4;i++)box(g,.05,.009,.2,-.15+i*.1,.06,.3,mat('#b39963'));
 }else if(type==='painting'){
  box(g,.68,.62,.05,0,0,0,tint,.015);box(g,.58,.52,.01,0,0,.032,mat('#e7e4cb'),.004);const art=new T.Group();box(art,.5,.44,.006,0,0,.042,mat('#cbd7bc'),.002);for(let i=0;i<5;i++){const tree=mesh(art,new T.ConeGeometry(.06+i*.003,.21+(i%2)*.1,3),leafMats[i%4],-.2+i*.105,-.05,.055);tree.rotation.z=(i%2-.5)*.1;}ball(art,.15,.13,.055,.045,.045,.005,mat('#e2c382'));g.add(art);
 }else if(type==='clock'){
  const face=cyl(g,.2,.2,.06,0,0,0,tint,48);face.rotation.x=Math.PI/2;const dial=cyl(g,.17,.17,.008,0,0,.035,cream,48);dial.rotation.x=Math.PI/2;for(let i=0;i<12;i++){const a=i*TAU/12;box(g,.009,.024,.004,Math.sin(a)*.14,Math.cos(a)*.14,.042,woodDark,.002)}box(g,.008,.105,.005,0,.043,.047,woodDark,.002);const hand=box(g,.08,.01,.005,.03,0,.048,woodDark,.002);g.userData.clockHand=hand;
 }
 if(!['sofa','armchair','bed','nightstand','desk','chair','coffee','roundtable','console','bookshelf','wardrobe','monstera','fern','plant','flowers','rubber','cactus','rug','roundrug','floorlamp','lamp','books','mug','radio','candle','catbed','catfood','kitchen','fridge','bathtub','basin','piano','painting','clock'].includes(type))buildExtraModel(g,type,color);
 if(!fast)optimize(g);g.userData.height=BY_ID[type]?.h||1;return g;
}
const TAU=Math.PI*2;
export function createCat(){const g=new T.Group(),fur=mat('#d5af7d'),white=mat('#f1dec0'),dark=mat('#57634d');ball(g,0,.17,0,.23,.16,.12,fur);const head=new T.Group();head.position.set(.19,.26,0);ball(head,0,0,0,.13,.12,.12,fur);for(const z of [-.078,.078]){const ear=mesh(head,new T.ConeGeometry(.055,.12,3),fur,0,.12,z);ear.rotation.x=z>0?.15:-.15;ball(head,.105,.015,z*.7,.012,.021,.012,dark)}ball(head,.124,-.035,0,.018,.014,.023,mat('#b68c7d'));g.add(head);for(const x of [-.13,.12])for(const z of [-.07,.07])ball(g,x,.055,z,.055,.07,.045,white);const tail=tube(g,[[-.18,.18,0],[-.36,.24,.03],[-.39,.38,.02],[-.32,.43,.01]],.035,fur);tail.userData.dynamic=true;g.userData.head=head;g.userData.tail=tail;return g;}
export function createTree(seed=0,season='spring'){const g=new T.Group(),trunk=mat('#a08b67');cyl(g,.13,.2,1.8,0,.8,0,trunk,9);const colors=season==='autumn'?['#b6a66d','#c3b17c','#b59465']:season==='winter'?['#a4b5a3','#cbd8c9','#c5d1be']:season==='summer'?['#7b9c6c','#93ad77','#698e66']:['#a0b27a','#b0bd8a','#8fa974'];for(let i=0;i<5;i++){const a=i*2.4+seed,r=.4+(i%2)*.12;ball(g,Math.cos(a)*r,1.85+(i%3)*.3,Math.sin(a)*r,.7,.78,.67,mat(colors[i%3]));}return optimize(g);}

export function setWoodStyle(style){wood.color.set(style.wood);woodDark.color.set(style.trim);woodLight.color.set(style.wood).lerp(new T.Color('#eee2c9'),.25);}
