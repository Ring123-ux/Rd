/* Browser-only build tool: original MOSS & LIGHT models, baked at the town's grid angle. */
import * as T from 'three';
import { createModel, createTree, createCat, box, cyl, ball, mat, mesh } from '../dollfit/assets/mosslight/source/models.js';
import { BY_ID } from '../dollfit/assets/mosslight/source/data.js';
import { CottageScene } from '../dollfit/assets/mosslight/source/scene.js';

const CELL=192,COLS=8,VERSION='20261130-mosslight1',PREFIX='/assets/mosslight/';
const tones={cream:null,sage:'#9aa886',rose:'#d5a694',sky:'#a5bbc0',honey:'#d7c5a1'};
const walls={cream:'#eee6d4',sage:'#c8d5bf',rose:'#d8bfae',sky:'#c8dce0'};
const floors={oak:'oak',walnut:'dark',ivory:'white',honey:'honey',tile:'tile',terracotta:'rose'};
const mappings={bed:'bed',wardrobe:'wardrobe',bookcase:'bookshelf',desk:'desk',sofa:'sofa',table:'coffee',chair:'chair',plant:'monstera',flowers:'flowers',lamp:'floorlamp',rug:'roundrug',wovenrug:'rug',pothos:'plant',tablelamp:'lamp'};
const canvas=document.querySelector('#preview');
let renderer;
const scene=new T.Scene();
const camera=new T.OrthographicCamera(-5,5,5,-5,.1,150);
camera.position.set(30,Math.sqrt(600),30);camera.lookAt(0,0,0);
const ambient=new T.HemisphereLight('#fff6dd','#9caa82',2.15);scene.add(ambient);
const sun=new T.DirectionalLight('#fff0cf',3.1);sun.position.set(-12,24,-14);sun.target.position.set(0,0,0);sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:.5,far:90});
sun.shadow.bias=-.0003;sun.shadow.normalBias=.025;sun.shadow.radius=4;scene.add(sun,sun.target);
const contents=new T.Group();scene.add(contents);
function point(x,y,z){return{x:(x-z)/Math.sqrt(2),y:y*Math.sqrt(.75)-(x+z)*.5/Math.sqrt(2)};}
function fit(group,width,height,margin=.5) {
  group.updateMatrixWorld(true);const b=new T.Box3().setFromObject(group);const p=[];
  for(const x of[b.min.x,b.max.x])for(const y of[b.min.y,b.max.y])for(const z of[b.min.z,b.max.z])p.push(point(x,y,z));
  let l=Math.min(...p.map(p=>p.x))-margin,r=Math.max(...p.map(p=>p.x))+margin,t=Math.max(...p.map(p=>p.y))+margin,bottom=Math.min(...p.map(p=>p.y))-margin;
  let w=r-l,h=t-bottom;const aspect=width/height;
  if(w/h<aspect){const extra=h*aspect-w;l-=extra/2;r+=extra/2;}else{const extra=w/aspect-h;t+=extra/2;bottom-=extra/2;}
  camera.left=l;camera.right=r;camera.top=t;camera.bottom=bottom;camera.zoom=1;camera.updateProjectionMatrix();
  renderer.setSize(width,height,false);renderer.shadowMap.needsUpdate=true;renderer.render(scene,camera);
  return{x:0,y:0,w:width,h:height,originX:-l/(r-l)*width,originY:t/(t-bottom)*height,unit:width/(r-l)/Math.sqrt(2)};
}
function clean() {
 for(const g of [...contents.children]){contents.remove(g);g.traverse(o=>{if(o.geometry?.userData.owned)o.geometry.dispose();if(o.userData.bakerOwned){o.geometry?.dispose();o.material?.dispose();}});}
}
function shadow(w,h,margin=1.2){const p=new T.Mesh(new T.PlaneGeometry(w+margin*2,h+margin*2),new T.ShadowMaterial({color:'#6b6049',opacity:.24}));p.userData.bakerOwned=true;p.rotation.x=-Math.PI/2;p.position.set(.25,-.015,.25);p.receiveShadow=true;contents.add(p);return p;}
function mailbox(color){const g=new T.Group(),wood=mat('#bb9163'),tint=mat(color);cyl(g,.07,.09,1.05,0,.52,0,wood);box(g,.65,.58,.46,0,1.15,0,tint,.07);box(g,.73,.08,.55,0,1.47,0,mat('#d0ae7f'),.03);box(g,.49,.025,.015,0,1.24,.24,mat('#735b43'),.005);box(g,.37,.19,.025,0,1.03,.25,mat('#fff2d6'),.009);return g;}
function stool(color){const g=new T.Group();cyl(g,.25,.25,.07,0,.48,0,mat(color),32);for(const x of[-.15,.15])for(const z of[-.15,.15])cyl(g,.025,.035,.46,x,.23,z,mat('#bb9163'),12);return g;}
function furniture(type,spec,tone,rot) {
  const source=mappings[type]||type,d=BY_ID[source],color=tones[tone]||d?.color||'#c1a078';
  const model=type==='mailbox'?mailbox(color):type==='stool'?stool(color):createModel(source,color);
  const dims=d||{w:type==='mailbox'?.73:.5,d:type==='mailbox'?.55:.5};
  const scale=Math.min(2,spec.w/dims.w,spec.h/dims.d)*.94;model.scale.setScalar(scale);model.rotation.y=-rot*Math.PI/2;contents.add(model);
  if(!['painting','clock'].includes(type)){const w=rot%2?spec.h:spec.w,h=rot%2?spec.w:spec.h;shadow(w,h,1.4);}
  return model;
}
function house(tone){const g=new T.Group(),wood=mat('#bb9163'),trim=mat('#d0ae7f'),wall=mat('#eee6d4'),roof=mat(tones[tone]||'#bbaa84');
 box(g,5.9,3.7,3.9,0,1.85,0,wall,.09);box(g,6.1,.24,4.1,0,.12,0,wood,.06);
 const shape=new T.Shape();shape.moveTo(-3.25,0);shape.lineTo(0,2.1);shape.lineTo(3.25,0);shape.closePath();
 const geo=new T.ExtrudeGeometry(shape,{depth:4.5,bevelEnabled:true,bevelSize:.045,bevelThickness:.04,bevelSegments:1,steps:1});geo.userData.owned=true;const r=mesh(g,geo,roof,0,3.7,-2.25);r.castShadow=true;
 for(const z of[-2.2,2.2]){const a=box(g,3.95,.10,.1,-1.62,4.74,z,trim,.015);a.rotation.z=Math.atan2(2.1,3.25);const b=box(g,3.95,.10,.1,1.62,4.74,z,trim,.015);b.rotation.z=-Math.atan2(2.1,3.25);}
 for(const x of[-2.85,2.85])box(g,.14,3.6,.15,x,1.95,2.02,wood,.02);
 box(g,1.15,2.45,.1,0,1.25,2.02,wood,.06);box(g,.95,2.2,.11,0,1.2,2.08,mat('#9a8a69'),.04);ball(g,.34,1.2,2.17,.055,.055,.035,mat('#d3b76d'));
 for(const x of[-1.9,1.9]){box(g,1.05,1.1,.09,x,2.25,2.04,trim,.03);box(g,.89,.96,.03,x,2.25,2.1,mat('#c1dcd5'),.025);box(g,.04,.97,.04,x,2.25,2.14,mat('#f8ebd1'));box(g,.9,.04,.04,x,2.25,2.14,mat('#f8ebd1'));box(g,1.3,.13,.5,x,1.62,2.16,wood,.02);const flowers=createModel('flowers','#d3b99f');flowers.scale.setScalar(1.5);flowers.position.set(x,1.66,2.21);g.add(flowers);}
 const chimney=box(g,.55,1.4,.55,-1.8,5.0,-.8,mat('#b8a58c'),.05);contents.add(g);shadow(6,4,2);return g;
}
function shell(wall,floor){
 const state={floors:[],edges:{},wallColor:walls[wall]};for(let x=0;x<11;x++)for(let z=0;z<8;z++)state.floors.push({x,z,material:floors[floor]});
 for(const k of['2,0,x','3,0,x','0,2,z','0,3,z'])state.edges[k]='window';state.edges['5,8,x']='door';state.edges['6,8,x']='door';
 const receiver={state, floors:new T.Group(),walls:new T.Group(),camera,renderer,cutaway:true,buildNavigation(){}};
 CottageScene.prototype.buildFloor.call(receiver);CottageScene.prototype.buildWalls.call(receiver);
 for(const group of[receiver.floors,receiver.walls]){group.scale.setScalar(2);group.position.set(1,0,1);contents.add(group);}
 for(const[type,x,z]of[['painting',11.5,1.18],['clock',16.5,1.18]]){const art=createModel(type,type==='painting'?'#c4a375':'#bc9b72');art.scale.setScalar(2);art.position.set(x,3.6,z);contents.add(art);}
}
const nextFrame=()=>new Promise(requestAnimationFrame);
async function save(name,canvas){const body=JSON.stringify({name,data:canvas.toDataURL('image/webp',.96)});for(let attempt=0;attempt<3;attempt++){try{const r=await fetch('/asset',{method:'POST',headers:{'Content-Type':'application/json','X-Export-Token':window.EXPORT_TOKEN},body});const b=await r.json();if(!r.ok)throw Error(b.error);return b;}catch(e){if(attempt===2||!(e instanceof TypeError))throw e;}}}
function canvas2d(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
async function run(){
 const button=document.querySelector('#generate'),status=document.querySelector('#status'),progress=document.querySelector('#progress'),result=document.querySelector('#result');
 button.disabled=true;result.textContent='';
 try{
  const {catalog}=await (await fetch('/config')).json();const types=Object.keys(catalog);
  if(types.some(type=>!['mailbox','stool'].includes(type)&&!BY_ID[mappings[type]||type]))throw Error('家具目录里有尚未映射的模型');
  renderer ||= new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(1);renderer.setClearColor(0,0);renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
  const rows=Math.ceil(types.length*4/COLS),manifest={version:VERSION,cell:CELL,atlasWidth:COLS*CELL,atlasHeight:rows*CELL,atlases:{},frames:{},room_shells:{},sceneryAtlas:PREFIX+'scenery.webp',sceneryFrames:{},sceneryWidth:COLS*CELL,sceneryHeight:Math.ceil(12/COLS)*CELL};
  progress.max=types.length*4*5+24+12;let done=0;
  const roomsOnly=new URLSearchParams(location.search).has('rooms');
  if(roomsOnly){const cached=await(await fetch('/manifest')).json();if(types.some(t=>!cached.frames?.[t]))throw Error('请先完整生成家具图集');Object.assign(manifest,cached);}
  if(!roomsOnly)for(const tone of Object.keys(tones)){
   const atlas=canvas2d(manifest.atlasWidth,manifest.atlasHeight),ctx=atlas.getContext('2d');let index=0;
   for(const type of types){for(let rot=0;rot<4;rot++){
    clean();furniture(type,catalog[type],tone,rot);const meta=fit(contents,CELL,CELL,.35),x=index%COLS*CELL,y=Math.floor(index/COLS)*CELL;
    ctx.drawImage(canvas,x,y);if(tone==='cream'){manifest.frames[type]||=[];manifest.frames[type][rot]={...meta,x,y};}
    index++;progress.value=++done;status.textContent='烘焙家具 '+tone+' · '+catalog[type].name+' · '+(rot+1)+'/4';if(index%8===0)await nextFrame();
   }}
   const name='furniture-'+tone+'.webp';await save(name,atlas);manifest.atlases[tone]=PREFIX+name;
  }
  for(const wall of Object.keys(walls))for(const floor of Object.keys(floors)){
   clean();shell(wall,floor);const meta=fit(contents,1120,840,.6),name='room-'+wall+'-'+floor+'.webp';await save(name,canvas);manifest.room_shells[wall+'-'+floor]={...meta,url:PREFIX+name};
   progress.value=++done;status.textContent='烘焙窗光与木纹 '+wall+' / '+floor;await nextFrame();
  }
  const scenery=canvas2d(manifest.sceneryWidth,manifest.sceneryHeight),sctx=scenery.getContext('2d');let i=0;
  const scenes=roomsOnly?[]:[...Object.keys(tones).map(t=>['house-'+t,()=>house(t)]),...['spring','summer','autumn','winter'].map(season=>['tree-'+season,()=>{const g=createTree(0,season);g.scale.setScalar(2);contents.add(g);shadow(3,3,2);return g;}]),['cat',()=>{const g=createCat();g.scale.setScalar(2);contents.add(g);shadow(1.2,1,1);return g;}],['flowers',()=>{const g=createModel('flowers','#d3b99f');g.scale.setScalar(2);contents.add(g);shadow(1,1,1);return g;}],['stones',()=>{const g=new T.Group();for(let n=0;n<3;n++){const rock=ball(g,(n-1)*.7,.09,(n%2)*.3,.4,.12,.3,mat('#bdc5b2'));rock.rotation.y=n*.6;}contents.add(g);return g;}]];
  for(const[key,create]of scenes){clean();create();const meta=fit(contents,CELL,CELL,.3),x=i%COLS*CELL,y=Math.floor(i/COLS)*CELL;sctx.drawImage(canvas,x,y);manifest.sceneryFrames[key]={...meta,x,y};i++;progress.value=++done;status.textContent='烘焙森林与小镇 '+key;await nextFrame();}
  if(!roomsOnly)await save('scenery.webp',scenery);
  const response=await fetch('/manifest',{method:'POST',headers:{'Content-Type':'application/json','X-Export-Token':window.EXPORT_TOKEN},body:JSON.stringify(manifest)});const data=await response.json();if(!response.ok)throw Error(data.error);
  status.textContent='全部素材生成完成';result.textContent=JSON.stringify({files:data.files,furnitureTypes:types.length,rotations:4,tones:5,roomShells:24,version:VERSION},null,2);
 }catch(e){console.error(e);status.textContent='生成失败：'+e.message;result.textContent=e.stack||e.message;}finally{button.disabled=false;}
}
document.querySelector('#generate').onclick=run;
