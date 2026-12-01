import * as T from 'three';
import {box,cyl,ball,mat,mesh,optimize,createModel} from './models.js';
import {STYLES,elevation,shaftCells,stairPoints} from './house.js';
import {FLOOR_TYPES,BY_ID} from './data.js';
export function edgesForLevel(l){
 const cells=new Map(l.floors.map(f=>[f.x+','+f.z,f])),map=new Map();
 const add=(f,x,z,axis,nx,nz)=>{const key=`${x},${z},${axis}`,outdoor=f.zone==='outdoor',auto=l.autoWindows&&((axis==='x'?x:z)%3+3)%3===1;map.set(key,{key,x,z,axis,nx,nz,boundary:true,outdoor,kind:l.edges[key]||(outdoor?'rail':auto?'window':'wall')});};
 for(const f of l.floors){if(f.void)continue;for(const [dx,dz,axis,ox,oz]of [[0,-1,'x',0,0],[0,1,'x',0,1],[-1,0,'z',0,0],[1,0,'z',1,0]]){const n=cells.get((f.x+dx)+','+(f.z+dz));if(!n||n.void||(f.zone!=='outdoor'&&n.zone==='outdoor'))add(f,f.x+ox,f.z+oz,axis,dx,dz);}}
 for(const [key,kind]of Object.entries(l.edges)){if(map.has(key))continue;const [xs,zs,axis]=key.split(','),x=+xs,z=+zs;if(axis==='x'&&cells.has(x+','+z)&&cells.has(x+','+(z-1))||axis==='z'&&cells.has(x+','+z)&&cells.has((x-1)+','+z))map.set(key,{key,x,z,axis,kind,boundary:false,nx:0,nz:0});}
 return [...map.values()];
}
export function rail(g,x,z,axis,length=1,h=.83,color='#ac9570'){
 const root=new T.Group();root.position.set(x,0,z);root.rotation.y=axis==='z'?Math.PI/2:0;
 for(const xx of [-length/2+.025,length/2-.025])box(root,.04,h,.04,xx,h/2,0,mat(color),.008);
 for(let xx=-length/2+.17;xx<length/2-.06;xx+=.18)box(root,.017,h-.13,.022,xx,h/2,0,mat(color),.004);
 box(root,length+.035,.045,.055,0,h,0,mat(color),.012);box(root,length,.035,.04,0,.12,0,mat(color),.008);g.add(root);
}
export function wallGroup(level,y,house,camera,cutaway=true){
 const group=new T.Group(),style=STYLES[house.style]||STYLES.forest,fullH=(level.height||3.15)-.22;
 for(const e of edgesForLevel(level)){
  if(e.kind==='open')continue;const cx=e.x+(e.axis==='x'?.5:0),cz=e.z+(e.axis==='z'?.5:0),front=e.boundary&&((camera.x-cx)*e.nx+(camera.z-cz)*e.nz>0);
  if(e.kind==='rail'){rail(group,cx,cz,e.axis,1,level.index>0?.83:.44,style.trim);continue;}
  const h=cutaway?(e.boundary?(front?.14:fullH):.92):fullH,g=new T.Group();g.position.set(cx,0,cz);g.rotation.y=e.axis==='z'?Math.PI/2:0;
  const plaster=mat(level.wallColor||style.wall),wood=mat(style.trim),sill=mat(style.wood);const window=e.kind==='window'&&h>1;
  if(window){
   const low=.85,high=Math.min(fullH-.32,2.25),opening=high-low;
   box(g,1,low,.14,0,low/2,0,plaster,.008);box(g,1,fullH-high,.14,0,(fullH+high)/2,0,plaster,.008);
   for(const x of [-.47,.47])box(g,.06,opening+.06,.18,x,(high+low)/2,0,wood,.008);
   for(const yy of [low,high])box(g,1,.065,.2,0,yy,0,wood,.01);
   const glass=mat(house.time==='night'?'#d8be8c':'#bad7ce',{transparent:true,opacity:.38,side:T.DoubleSide,roughness:.2,emissive:house.time==='night'?'#b98e54':'#000000',emissiveIntensity:.23});box(g,.88,opening-.06,.012,0,(high+low)/2,0,glass,.001);
   const lines=house.style==='japanese'?4:2;for(let i=1;i<=lines;i++)box(g,.022,opening,.07,-.47+i*.94/(lines+1),(low+high)/2,.01,wood,.002);
   if(house.style!=='coastal')box(g,.96,.022,.07,0,(low+high)/2,.01,wood,.002);box(g,1.05,.05,.31,0,low-.02,.06,sill,.012);
   if(['forest','cottage'].includes(house.style))for(const x of [-.39,.39])box(g,.12,opening+.08,.075,x,(low+high)/2,.13,mat('#e5d6ac'),.035);
   if(house.style==='cottage'){box(g,.72,.15,.23,0,low-.16,-.15,mat('#b69c7b'));for(let j=0;j<4;j++)ball(g,-.27+j*.18,low-.04,-.23,.09,.07,.07,mat(j%2?'#c7bd9b':'#d6b7b1'));}
  }else if(e.kind==='door'){
   for(const x of [-.45,.45]){box(g,.1,h,.14,x,h/2,0,plaster);box(g,.035,Math.min(h,2.38),.2,x*.83,Math.min(h,2.38)/2,0,wood);}
   if(h>2.38){box(g,1,h-2.38,.14,0,(h+2.38)/2,0,plaster);box(g,.8,.05,.2,0,2.38,0,wood);}
  }else{
   box(g,1.004,h,.14,0,h/2,0,plaster,.008);
   if(h>1&&['forest','treehouse','japanese'].includes(house.style))box(g,.045,h,.17,-.49,h/2,0,wood,.005);
   if(h>1&&house.style==='coastal')for(let yy=.25;yy<h-.1;yy+=.25)box(g,.99,.009,.006,0,yy,-.075,mat('#c5d5c9'),.001);
  }
  if(h>1){box(g,1.01,.07,.19,0,h,0,sill,.008);box(g,1,.09,.045,0,.11,.09,sill,.005);}group.add(g);
 }
 group.position.y=y;optimize(group);return group;
}
const roofTextures=new Map();
function roofMaterial(color,glass=false){if(glass)return mat('#bdd7ce',{transparent:true,opacity:.48,roughness:.2,side:T.DoubleSide});if(!roofTextures.has(color)){const c=document.createElement('canvas');c.width=128;c.height=128;const x=c.getContext('2d');x.fillStyle=color;x.fillRect(0,0,128,128);for(let j=0;j<8;j++){x.strokeStyle='#30432c35';x.beginPath();x.moveTo(0,j*16);x.lineTo(128,j*16);x.stroke();for(let i=0;i<8;i++){x.strokeStyle='#ffffff18';x.beginPath();x.moveTo(i*16+(j%2)*8,j*16);x.lineTo(i*16+(j%2)*8,j*16+16);x.stroke();}}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3,3);roofTextures.set(color,new T.MeshStandardMaterial({map:t,roughness:.97,side:T.DoubleSide}));}return roofTextures.get(color);}
function rectangles(floors){const cells=new Set(floors.map(f=>f.x+','+f.z)),rects=[];while(cells.size){const [x,z]=[...cells][0].split(',').map(Number);let w=1,d=1;while(cells.has((x+w)+','+z))w++;outer:while(true){for(let i=0;i<w;i++)if(!cells.has((x+i)+','+(z+d)))break outer;d++;}for(let a=x;a<x+w;a++)for(let b=z;b<z+d;b++)cells.delete(a+','+b);rects.push({x,z,w,d});}return rects;}
export function roofGroup(level,y,house,above=null){
 const g=new T.Group(),blocked=new Set(above?.floors.map(f=>f.x+','+f.z)||[]),cells=level.floors.filter(f=>f.zone!=='outdoor'&&!blocked.has(f.x+','+f.z)),style=STYLES[house.style]||STYLES.forest,type=house.roof?.type||style.roofType,color=house.roof?.color||style.roof;
 for(const r of rectangles(cells)){const x0=r.x-.18,x1=r.x+r.w+.18,z0=r.z-.18,z1=r.z+r.d+.18,base=y+level.height-.12,w=x1-x0,d=z1-z0;
  if(type==='flat'){
   box(g,w,.16,d,(x0+x1)/2,base,(z0+z1)/2,mat(color),.045);rail(g,(x0+x1)/2,z0,'x',w,.45,style.trim);const last=g.children.at(-1);last.position.y=base+.08;continue;
  }
  const rise=Math.min(2.6,Math.max(.5,w*(type==='steep'?.65:type==='hip'?.26:.34))),mid=(x0+x1)/2,vertices=[],uv=[];
  const tri=(a,b,c)=>{vertices.push(...a,...b,...c);for(const p of [a,b,c])uv.push((p[0]-x0)/w,(p[2]-z0)/d);};
  if(type==='hip'){
   const rz0=z0+Math.min(d*.25,w*.3),rz1=z1-Math.min(d*.25,w*.3);tri([x0,base,z0],[mid,base+rise,rz0],[x1,base,z0]);tri([x0,base,z1],[x1,base,z1],[mid,base+rise,rz1]);tri([x0,base,z0],[x0,base,z1],[mid,base+rise,rz1]);tri([x0,base,z0],[mid,base+rise,rz1],[mid,base+rise,rz0]);tri([x1,base,z0],[mid,base+rise,rz1],[x1,base,z1]);tri([x1,base,z0],[mid,base+rise,rz0],[mid,base+rise,rz1]);
  }else{tri([x0,base,z0],[mid,base+rise,z0],[mid,base+rise,z1]);tri([x0,base,z0],[mid,base+rise,z1],[x0,base,z1]);tri([mid,base+rise,z0],[x1,base,z0],[x1,base,z1]);tri([mid,base+rise,z0],[x1,base,z1],[mid,base+rise,z1]);
   for(const z of [z0+.12,z1-.12]){const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute([x0+.12,base,z,mid,base+rise-.08,z,x1-.12,base,z],3));ge.computeVertexNormals();ge.userData.owned=true;mesh(g,ge,mat(level.wallColor||style.wall,{side:T.DoubleSide}));}
  }
  const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geom.computeVertexNormals();geom.userData.owned=true;mesh(g,geom,roofMaterial(color,type==='glass'));
  box(g,w,.09,.12,mid,base,z0,mat(style.trim));box(g,w,.09,.12,mid,base,z1,mat(style.trim));if(type!=='hip'){const ridge=cyl(g,.07,.07,d,mid,base+rise,(z0+z1)/2,mat(color),10);ridge.rotation.x=Math.PI/2;}
  if(house.roof?.chimney&&r.w>=3&&r.d>=2){box(g,.45,1.15,.42,x1-.9,base+rise*.6+.32,z0+.8,mat('#bca58b'),.02);box(g,.53,.08,.51,x1-.9,base+rise*.6+.92,z0+.8,mat('#9f937a'),.025);}
 }
 optimize(g);return g;
}
export function levelFloorGroup(level,y,house,index,floorMat){
 const g=new T.Group(),holes=shaftCells(house,index);for(const f of level.floors){if(f.void||holes.has(f.x+','+f.z))continue;box(g,.998,.23,.998,f.x+.5,-.14,f.z+.5,mat('#c2b79e'),.018);const m=mesh(g,new T.PlaneGeometry(.998,.998),floorMat(f.material),f.x+.5,-.011,f.z+.5);m.rotation.x=-Math.PI/2;m.castShadow=false;}
 optimize(g);g.position.y=y;return g;
}
export function stairRails(level,index,house,y){
 const g=new T.Group(),holes=shaftCells(house,index);if(!index)return g;const floors=new Set(level.floors.map(f=>f.x+','+f.z)),tops=house.levels[index-1].items.filter(i=>i.type==='stairs').map(s=>stairPoints(house,s,index-1).top);
 for(const cell of holes){const [x,z]=cell.split(',').map(Number);if(!floors.has(cell))continue;for(const [dx,dz,axis,cx,cz]of [[1,0,'z',x+1,z+.5],[-1,0,'z',x,z+.5],[0,1,'x',x+.5,z+1],[0,-1,'x',x+.5,z]]){if(holes.has((x+dx)+','+(z+dz))||!floors.has((x+dx)+','+(z+dz)))continue;if(tops.some(p=>Math.hypot(p.x-cx,p.z-cz)<.85))continue;rail(g,cx,cz,axis,1,.72,(STYLES[house.style]||STYLES.forest).trim);}}
 g.position.y=y;optimize(g);return g;
}
