import * as T from 'three';
import {box,cyl,ball,tube,mat,mesh,createModel} from './models.js';
const TAU=Math.PI*2;
export function buildExtraModel(g,type,color){
 const wood=mat('#b89b72'),dark=mat('#7f735b'),light=mat('#d6c3a0'),tint=mat(color),cream=mat('#eee8d6'),green=mat('#86a27b'),metal=mat('#75877d'),glass=mat('#c5ddd3',{transparent:true,opacity:.2,side:T.DoubleSide,roughness:.2});
 const leg=(x,z,h=.7)=>cyl(g,.028,.036,h,x,h/2,z,wood,10),plant=(x,y,z,scale=1)=>{const p=createModel('plant','#c7b498');p.position.set(x,y,z);p.scale.setScalar(scale);g.add(p);};
 if(type==='stairs'){
  for(let i=0;i<12;i++){const y=(i+1)*3.15/12,z=1.5-(i+.5)*3/12;box(g,1,.075,.29,0,y-.038,z,wood,.015);for(const x of [-.47,.47]){if(i%2===0)cyl(g,.017,.017,.8,x,y+.35,z,dark,8);}}
  for(const x of [-.47,.47]){tube(g,[[x,.85,1.43],[x,2.38,0],[x,3.98,-1.43]],.024,light);const stringer=box(g,.07,4.35,.1,x,1.55,0,dark);stringer.rotation.x=-Math.atan2(3.0,3.15);}
 }else if(type==='bench'){
  for(const x of [-.58,.58]){box(g,.09,.43,.48,x,.22,0,dark);box(g,.07,.63,.07,x,.49,-.2,wood);}for(let i=0;i<4;i++)box(g,1.45,.055,.105,0,.46,-.17+i*.115,tint);for(let i=0;i<3;i++)box(g,1.43,.085,.045,0,.6+i*.1,-.22,tint);
 }else if(type==='picnic'){
  box(g,1.65,.065,.66,0,.76,0,wood,.035);for(const x of [-.56,.56])for(const side of [-1,1]){const l=box(g,.08,.8,.08,x,.38,side*.26,dark);l.rotation.x=side*.28;}for(const z of [-.53,.53])box(g,1.65,.065,.28,0,.44,z,tint,.035);for(const x of [-.56,.56])box(g,.08,.075,1.2,x,.38,0,dark);
 }else if(type==='swing'||type==='hammock'){
  const swing=type==='swing',height=swing?2.1:.9;for(const x of [-.72,.72]){if(swing){for(const z of [-.4,.4]){const pole=box(g,.075,height,.075,x,height/2,z,wood);pole.rotation.x=z>0?-.18:.18;}}else{cyl(g,.045,.055,.9,x,.45,0,wood);}}
  if(swing)box(g,1.7,.1,.12,0,2.04,0,wood);const seat=new T.Group();seat.userData.dynamic=true;seat.position.y=swing?1.95:.86;const drop=swing?1.35:.35;for(const x of [-.5,.5])cyl(seat,.009,.009,drop,x,-drop/2,0,dark,6);box(seat,swing?1.1:1.55,.09,swing?.5:.65,0,-drop,0,tint,.09);if(swing)box(seat,1.1,.35,.07,0,-drop+.13,-.22,tint,.045);g.add(seat);g.userData.swing=seat;
 }else if(type==='pergola'||type==='greenhouse'){
  const house=type==='greenhouse',w=house?2.1:2.2,d=house?1.8:2.2,h=house?1.85:2.35;for(const x of [-w/2+.05,w/2-.05])for(const z of [-d/2+.05,d/2-.05])box(g,.075,h,.075,x,h/2,z,wood);for(const x of [-w/2,w/2])box(g,.08,.12,d+.15,x,h,0,wood);for(const z of [-d/2,d/2])box(g,w+.15,.12,.08,0,h,z,wood);
  if(house){for(const z of [-d/2,d/2]){box(g,w,h,.015,0,h/2,z,glass,.001);for(let i=-1;i<=1;i++)box(g,.035,h,.035,i*w/4,h/2,z,wood,.002);}for(const x of [-w/2,w/2])box(g,.015,h,d,x,h/2,0,glass,.001);for(const side of [-1,1]){const roof=box(g,w*.56,.025,d+.08,side*w*.25,h+.2,0,glass,.002);roof.rotation.z=-side*.37;tube(g,[[side*w/2,h,-d/2],[0,h+.4,-d/2],[side*w/2,h,d/2],[0,h+.4,d/2]],.025,wood);}plant(-.6,.02,-.4,1.4);plant(.55,.02,.4,1.4);}else{for(let i=0;i<9;i++)box(g,w+.2,.06,.045,0,h+.08,-d/2+i*d/8,light);for(let i=0;i<12;i++){const a=i*.7;ball(g,-w/2+.1,h-.1+i%3*.05,-d/2+i*.14,.12,.04,.17,green);if(i%3===0)ball(g,-w/2+.08,h-.2,-d/2+i*.14,.08,.09,.08,mat('#d8b8ba'));}}
 }else if(type==='planter'){
  box(g,1.2,.35,.4,0,.2,0,tint,.045);box(g,1.12,.018,.32,0,.385,0,mat('#7a6e52'),.005);for(let i=0;i<7;i++){const x=-.48+i*.16;cyl(g,.009,.012,.22,x,.49,0,green,6);ball(g,x,.59,.01,.095,.075,.085,mat(i%2?'#d8c6b0':'#b8c5a5'));}
 }else if(type==='pond'){
  const p=cyl(g,.83,.8,.09,0,.05,0,mat('#b6baa7'),48);p.scale.z=.75;const water=cyl(g,.73,.73,.018,0,.102,0,mat('#9abeb3',{roughness:.23}),48);water.scale.z=.75;for(let i=0;i<4;i++){const a=i*1.7;const leaf=cyl(g,.12,.12,.008,Math.cos(a)*.4,.12,Math.sin(a)*.3,green,16);ball(g,Math.cos(a)*.4,.15,Math.sin(a)*.3,.04,.025,.04,mat('#e7c2bd'));}g.userData.water=true;
 }else if(type==='fountain'){
  cyl(g,.42,.4,.15,0,.08,0,tint,32);cyl(g,.33,.33,.018,0,.16,0,mat('#a8c9bc'),32);cyl(g,.08,.14,.56,0,.4,0,tint);cyl(g,.25,.12,.07,0,.72,0,tint,32);ball(g,.06,.84,0,.11,.08,.07,mat('#b6bc9d'));g.userData.water=true;
 }else if(type==='parasol'){
  cyl(g,.025,.035,2.15,0,1.07,0,wood);cyl(g,.17,.2,.05,0,.03,0,mat('#b6b9a2'),20);const cap=mesh(g,new T.ConeGeometry(.85,.35,12),tint,0,2.05,0);for(let i=0;i<12;i++){const a=i*TAU/12;tube(g,[[0,2.22,0],[Math.cos(a)*.43,2.07,Math.sin(a)*.43],[Math.cos(a)*.82,1.88,Math.sin(a)*.82]],.008,cream);}
 }else if(type==='gardenlamp'||type==='walllamp'){
  const wall=type==='walllamp';if(!wall){cyl(g,.1,.13,.04,0,.025,0,dark);cyl(g,.018,.025,.65,0,.35,0,wood);}else{box(g,.12,.22,.07,0,0,-.045,wood);tube(g,[[0,.03,0],[0,.02,.13],[0,-.03,.15]],.016,dark);}
  const y=wall?-.05:.72,lamp=new T.MeshStandardMaterial({color:'#f4deb2',emissive:'#ffcf83',emissiveIntensity:.3,roughness:.8});box(g,.16,.18,.16,0,y,wall?.13:0,lamp,.025);cyl(g,.13,.09,.09,0,y+.13,wall?.13:0,dark,8);g.userData.glowing=lamp;
 }else if(type==='hydrangea'||type==='lemon'||type==='succulent'||type==='vase'){
  if(type==='succulent'){box(g,.31,.095,.22,0,.05,0,tint,.025);for(let i=0;i<3;i++)for(let j=0;j<5;j++){const a=j*1.256;ball(g,-.1+i*.1+Math.cos(a)*.035,.13,Math.sin(a)*.035,.035,.025,.055,green);}g.userData.plant=true;}
  else if(type==='vase'){cyl(g,.045,.085,.22,0,.11,0,tint);for(let i=0;i<3;i++){tube(g,[[0,.2,0],[(i-1)*.025,.32,0],[(i-1)*.06,.4,0]],.004,green);for(let j=0;j<5;j++){const a=j*1.25;ball(g,(i-1)*.06+Math.cos(a)*.025,.4,Math.sin(a)*.025,.02,.012,.02,mat('#dfc7c3'));}}g.userData.plant=true;}
  else{cyl(g,.2,.15,.3,0,.15,0,tint);cyl(g,.18,.18,.01,0,.31,0,dark);cyl(g,.016,.026,type==='lemon'?.85:.22,0,type==='lemon'?.7:.4,0,wood);for(let i=0;i<10;i++){const a=i*2.4,r=type==='lemon'?.25:.22,y=type==='lemon'?.8+(i%3)*.14:.45+(i%3)*.07;ball(g,Math.cos(a)*r,y,Math.sin(a)*r,.16,.16,.13,type==='lemon'?green:mat(i%3?'#aab9bc':'#c3b0c1'));if(type==='lemon'&&i%2===0)ball(g,Math.cos(a)*r, y-.07,Math.sin(a)*r+.05,.04,.055,.04,mat('#e0cb75'));}g.userData.plant=true;}
 }else if(type==='trellis'||type==='fence'){
  const tall=type==='trellis',w=tall?1.15:1,h=tall?1.65:.8;for(const x of [-w/2+.04,w/2-.04])box(g,.06,h,.07,x,h/2,0,wood);for(let i=0;i<(tall?5:3);i++)box(g,w,.035,.03,0,.17+i*(h-.25)/(tall?4:2),.02,light);for(let i=0;i<6;i++)box(g,.025,h-.12,.04,-w/2+.1+i*(w-.2)/5,h/2,0,wood);if(tall)for(let i=0;i<12;i++){const a=i*2.4;ball(g,Math.cos(a)*w*.36,.2+i*.115,.07,.09,.055,.04,green);}
 }else if(type==='bicycle'){
  for(const x of [-.5,.5]){const wheel=mesh(g,new T.TorusGeometry(.29,.026,8,32),dark,x,.31,0);for(let i=0;i<8;i++){const a=i*TAU/8;tube(g,[[x,.31,0],[x+Math.cos(a)*.28,.31+Math.sin(a)*.28,0]],.004,light);}}
  tube(g,[[-.5,.31,0],[0,.31,0],[-.17,.64,0],[-.5,.31,0]],.022,tint);tube(g,[[-.17,.64,0],[.38,.68,0],[0,.31,0]],.022,tint);tube(g,[[.5,.31,0],[.36,.74,0],[.4,.85,0]],.018,metal);box(g,.18,.045,.13,-.2,.72,0,dark,.025);box(g,.16,.018,.23,.4,.85,0,metal,.01);
 }else if(type==='mailbox'){
  box(g,.06,.85,.06,0,.43,0,wood);box(g,.35,.28,.3,0,.94,0,tint,.05);box(g,.23,.018,.009,0,.98,.158,dark,.002);box(g,.2,.005,.12,0,.91,.16,cream,.003);
 }else if(type==='barbecue'||type==='firepit'||type==='fireplace'){
  const hearth=type==='fireplace';if(hearth){box(g,1.2,1.08,.38,0,.54,0,tint,.035);box(g,.85,.62,.045,0,.42,.21,dark,.12);box(g,1.3,.075,.48,0,1.11,0,cream,.025);box(g,1.25,.09,.52,0,.045,.08,tint,.03);}else{cyl(g,type==='firepit'?.43:.35,.24,.25,0,type==='firepit'?.19:.6,0,dark,24);if(type==='barbecue')for(const x of [-.27,.27])for(const z of [-.16,.16])leg(x,z,.58);}
  const y=hearth?.25:type==='firepit'?.24:.65,z=hearth?.24:0;for(let i=0;i<3;i++){const log=box(g,.4,.045,.06,0,y,z,wood,.01);log.rotation.y=i*1.05;}const flame=ball(g,0,y+.11,z,.07,.14,.06,new T.MeshStandardMaterial({color:'#efc385',emissive:'#f2a45b',emissiveIntensity:.8}));flame.userData.dynamic=true;g.userData.flame=flame;
 }else if(type==='easel'){
  for(const x of [-.2,.2]){const l=box(g,.045,1.3,.045,x,.64,0,wood);l.rotation.z=-x*.22;}const back=box(g,.04,1.1,.04,0,.52,-.2,wood);back.rotation.x=-.25;box(g,.61,.045,.15,0,.55,.06,wood);box(g,.51,.62,.035,0,.93,.025,cream);box(g,.43,.5,.006,0,.93,.046,mat('#b8c5a4'));for(let i=0;i<3;i++){const m=mesh(g,new T.ConeGeometry(.08,.25,3),green,-.13+i*.13,.86,.055);}
 }else if(type==='recordplayer'){
  box(g,.45,.12,.35,0,.08,0,tint,.025);const record=cyl(g,.14,.14,.012,-.04,.15,0,mat('#4b5c53'),36);record.userData.dynamic=true;g.userData.record=record;box(record,.06,.008,.015,.07,.009,0,light,.002);cyl(g,.027,.027,.014,-.04,.16,0,light,20);tube(g,[[.16,.16,-.1],[.14,.18,.08],[.06,.18,.11]],.009,metal);
 }else if(type==='laptop'){
  box(g,.4,.022,.28,0,.017,0,tint,.015);const display=new T.Group();display.position.set(0,.025,-.13);box(display,.4,.28,.018,0,.14,0,tint,.015);const panel=new T.MeshStandardMaterial({color:'#8faeaa',emissive:'#8db4ad',emissiveIntensity:.2});box(display,.35,.22,.004,0,.15,.012,panel,.008);display.rotation.x=-.13;g.add(display);g.userData.screen=panel;for(let i=0;i<4;i++)box(g,.29,.001,.012,0,.03,-.05+i*.025,dark,.001);
 }else if(type==='futon'||type==='tatami'){
  const bed=type==='futon';box(g,bed?1.35:1.8,bed?.12:.025,bed?1.95:.9,0,bed?.08:.014,0,tint,.06);if(bed){box(g,1.3,.09,1.35,0,.18,.27,mat('#c8c8a9'),.06);box(g,1.1,.12,.38,0,.2,-.68,cream,.08);}else for(const x of [-.86,.86])box(g,.05,.005,.86,x,.03,0,mat('#7e8f71'),.002);
 }else if(type==='lowtable'||type==='island'){
  const low=type==='lowtable',w=low?1.1:1.4,d=low?.65:.78,h=low?.34:.9;box(g,w,.065,d,0,h-.03,0,low?wood:cream,.04);if(low){for(const x of [-.43,.43])for(const z of [-.23,.23])leg(x,z,.28);}else{box(g,w-.1,h-.1,d-.08,0,h/2-.03,0,tint);for(const x of [-.34,.34]){box(g,.61,.58,.02,x,.46,d/2,wood,.012);box(g,.18,.016,.025,x,.68,d/2+.02,dark,.005);}}
 }else if(type==='zabuton'){box(g,.5,.1,.5,0,.06,0,tint,.08);box(g,.04,.005,.04,0,.115,0,light,.01);
 }else if(type==='shoji'){
  box(g,1.35,1.93,.06,0,.98,0,cream,.015);for(const x of [-.65,.65])box(g,.055,1.97,.1,x,.99,0,wood);for(let i=0;i<6;i++)box(g,.018,1.86,.08,-.55+i*.22,.98,0,wood,.003);for(let i=0;i<8;i++)box(g,1.27,.018,.08,0,.15+i*.235,0,wood,.003);
 }else if(type==='toilet'){
  box(g,.42,.68,.22,0,.37,-.23,cream,.045);const bowl=cyl(g,.24,.15,.22,0,.35,.08,cream,28);bowl.scale.z=1.22;const rim=mesh(g,new T.TorusGeometry(.17,.04,8,32),tint,0,.48,.08);rim.rotation.x=Math.PI/2;rim.scale.y=1.3;box(g,.27,.25,.3,0,.16,.03,cream,.07);box(g,.09,.012,.04,.1,.72,-.23,metal,.007);
 }else if(type==='shower'){
  box(g,.85,.07,.85,0,.05,0,cream,.08);box(g,.014,1.85,.85,-.41,.97,0,glass,.001);box(g,.85,1.85,.014,0,.97,-.41,glass,.001);for(const x of [-.42,.42])box(g,.018,1.9,.018,x,.98,-.42,metal);tube(g,[[-.32,1.1,-.3],[-.32,1.7,-.3],[-.2,1.82,-.2]],.016,metal);const head=cyl(g,.1,.1,.025,-.2,1.8,-.2,metal);g.userData.water=true;
 }else if(type==='dresser'){
  box(g,1.1,.065,.45,0,.71,0,wood,.035);for(const x of [-.46,.46])leg(x,.13,.7);box(g,.42,.57,.39,-.29,.37,0,tint);box(g,.35,.5,.02,-.29,.39,.21,wood);box(g,.08,.02,.03,-.29,.57,.235,dark);const mirror=cyl(g,.27,.27,.025,0,1.03,-.17,mat('#cadcd4',{metalness:.3,roughness:.12}),40);mirror.rotation.x=Math.PI/2;
 }else if(type==='washer'){
  box(g,.6,.8,.59,0,.42,0,tint,.04);const door=cyl(g,.19,.19,.035,0,.4,.31,metal,32);door.rotation.x=Math.PI/2;const win=cyl(g,.15,.15,.04,0,.4,.335,mat('#94b2aa',{roughness:.2}),32);win.rotation.x=Math.PI/2;const spin=new T.Group();spin.userData.dynamic=true;spin.position.set(0,.4,.36);box(spin,.22,.025,.006,0,0,0,light,.006);box(spin,.025,.18,.006,0,0,0,cream,.006);g.add(spin);g.userData.drumSpin=spin;box(g,.46,.05,.018,0,.72,.306,dark,.004);for(const x of [-.17,.17])ball(g,x,.72,.33,.024,.024,.014,cream);
 }else if(type==='teaset'){
  box(g,.4,.018,.3,0,.015,0,wood,.055);ball(g,-.06,.11,0,.09,.075,.07,tint);cyl(g,.055,.065,.035,-.06,.19,0,tint);ball(g,-.06,.22,0,.015,.022,.015,dark);for(const x of [.09,.17])cyl(g,.04,.035,.06,x,.06,.06,cream,16);g.userData.steam=true;
 }else if(type==='bread'){
  box(g,.3,.018,.22,0,.013,0,light,.05);ball(g,0,.08,0,.13,.07,.08,tint);for(let i=0;i<3;i++){const slash=box(g,.012,.006,.09,-.07+i*.07,.144,0,cream,.005);slash.rotation.y=-.4;}
 }else if(type==='basket'){
  box(g,.4,.27,.35,0,.15,0,tint,.06);for(let i=0;i<6;i++)box(g,.39,.007,.008,0,.05+i*.04,.178,light,.002);tube(g,[[-.15,.28,0],[-.13,.43,0],[.13,.43,0],[.15,.28,0]],.018,wood);
 }
 return true;
}
