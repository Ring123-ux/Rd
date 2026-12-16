"use strict";
// Each shell is measured in artwork pixels. The two floors never share a
// collision layer. The stair polyline records the centre of each tread.
(function(root,make){
  if(typeof module==="object" && module.exports)module.exports=make(require("./world-room"));
  else root.TownHomes=make(root.DollRoom);
})(typeof window==="object"?window:this,function(Room){
 const names=["星窗蓝阁","杏桃花房","临湖云廊","月庭竹舍","玫瑰海盐","松针山舍","云帆水屋","栗果树屋","琥珀书塔","风谷白院","雾紫星台","碧溪长廊","蜜糖风车","雪松壁炉","晴空方盒","青苔地窖","红砖画室","荷风水榭","樱桃剧院","向日列车"];
 const W=1122, H=1402;
 const plans={
   1:{start:[565,1064],floors:[
     [[115,1000],[267,851],[816,851],[690,1009],[846,1052],[972,1025],[845,1155],[580,1190],[275,1166]],
     [[215,644],[405,491],[859,491],[915,538],[910,612],[814,642]]],
     stairs:[[713,1031],[800,994],[845,955],[888,916],[922,878],[944,838],[960,797],[960,757],[948,721],[937,685],[908,643],[827,602]],
     rail:[[367,584],[787,584],[787,664],[367,664]],
     furniture:[["bed",1,549,568,0],["bookcase",1,734,534,0],["nightstand",1,397,550,0],
       ["sofa",0,255,991,315],["desk",0,459,896,0],["wardrobe",0,667,895,0],["rug",0,420,1025,0],["fern",0,294,888,0]]
   },
   2:{start:[550,1094],floors:[
     [[340,920],[532,864],[995,974],[990,1052],[623,1189],[405,1153],[345,1101],[460,1057]],
     [[373,566],[391,525],[552,455],[1005,522],[1009,601],[804,639],[636,620],[476,575]]],
     stairs:[[442,1095],[329,1069],[284,1014],[246,969],[226,922],[218,875],[218,824],[231,775],[251,730],[286,691],[319,652],[351,617],[391,588],[452,548]],
     rail:[[468,532],[601,566],[762,583],[910,578],[1054,553],[1054,631],[896,661],[751,660],[618,641],[468,597]],
     furniture:[["bed",1,788,569,0],["nightstand",1,967,566,0],["bookcase",1,588,525,0],
       ["desk",0,475,954,0],["wardrobe",0,659,948,0],["sofa",0,881,1047,45],["rug",0,675,1047,0],["fern",0,397,997,0]]
   }
 };
 const xy=([x,y])=>({x,y});
 const rect=(l,t,r,b)=>[[l,t],[r,t],[r,b],[l,b]];
 // The furnished sample homes are measured on 288px contact prints.
 function model(id,start,floor,points,stairs,upper,rail){
   const pixel=p=>p.map(x=>Math.round(x*W/288));
   const floors=[floor.map(pixel)];
   if(upper)floors.push(upper.map(pixel));
   plans[id]={start:pixel(start),floors,stairs:stairs?.map(pixel),rail:rail?.map(pixel),
     points:points.map(([kind,x,y,f=0])=>({kind,...xy(pixel([x,y])),floor:f}))};
 }
 model(3,[166,252],[[37,252],[100,247],[100,230],[94,218],[51,212],[57,192],[147,191],[159,178],[203,186],[208,206],[236,225],[242,246],[208,263],[158,262],[158,232],[126,227],[119,251]],
   [["sleep",112,183],["wardrobe",174,182],["design",218,191],["sit",78,242]]);
 model(4,[144,266],[[111,283],[98,243],[102,238],[156,227],[143,202],[95,208],[95,235],[75,186],[131,168],[151,158],[183,181],[187,220],[220,235],[180,246],[181,273]],
   [["sleep",98,177],["books",123,150],["design",199,218],["wardrobe",233,229],["sit",92,242]]);
 model(5,[134,269],[[40,249],[111,230],[117,209],[189,208],[184,236],[149,239],[135,263],[195,268],[203,249],[240,254],[198,271],[132,280],[85,273]],
   [["sleep",87,236],["wardrobe",117,204],["design",164,206],["sit",202,246]]);
 model(6,[100,267],[[32,291],[44,275],[72,251],[131,246],[153,239],[188,244],[177,261],[147,266],[165,284],[100,289]],
   [["sleep",147,155,1],["books",83,156,1],["design",111,246],["wardrobe",156,240],["sit",199,265]],
   [[46,283],[32,276],[38,249],[48,218],[56,188],[61,160],[85,157]],[[56,158],[101,147],[177,153],[207,149],[232,164],[74,169]],rect(73,154,247,177));
 model(7,[134,245],[[82,247],[114,240],[113,218],[92,216],[129,189],[193,183],[224,204],[218,238],[167,249],[157,231],[140,250]],
   [["sleep",121,184],["wardrobe",193,181],["design",231,207],["sit",70,234]]);
 model(8,[148,241],[[97,252],[140,238],[134,217],[113,209],[116,188],[136,184],[155,201],[202,208],[181,225],[177,249],[140,253]],
   [["sleep",206,200],["wardrobe",136,180],["design",94,184],["sit",87,214]]);
 model(9,[195,277],[[115,286],[130,248],[159,251],[179,243],[221,253],[239,278],[252,286],[225,288],[174,289],[150,269]],
   [["sleep",111,157,1],["books",197,157,1],["design",148,248],["wardrobe",206,246],["sit",95,265]],
   [[235,280],[254,274],[249,249],[244,220],[238,195],[230,168],[209,163]],rect(46,156,239,173),rect(35,161,205,179));
 model(10,[135,259],[[65,252],[117,246],[123,222],[76,218],[142,195],[204,195],[207,212],[153,228],[155,250],[226,250],[160,267],[91,264]],
   [["sleep",115,198],["wardrobe",177,195],["design",210,200],["sit",65,226]]);
 model(11,[179,281],[[72,279],[110,269],[110,235],[76,221],[157,216],[186,207],[227,218],[226,246],[244,264],[202,285],[165,286],[165,253],[155,281]],
   [["sleep",119,217],["wardrobe",188,207],["design",221,214],["sit",93,248]]);
 model(12,[131,172],[[73,171],[90,163],[111,164],[116,142],[91,137],[140,136],[191,135],[225,141],[179,146],[172,171],[130,181]],
   [["sleep",114,136],["wardrobe",169,137],["design",212,141],["sit",78,154]]);
 model(13,[178,274],[[22,282],[37,269],[95,275],[134,272],[126,253],[165,250],[230,258],[237,285],[166,290],[134,281],[100,294],[56,285]],
   [["sleep",151,157,1],["books",214,151,1],["design",211,259],["wardrobe",164,249],["sit",94,272]],
   [[43,281],[31,273],[32,246],[38,218],[53,194],[66,172],[85,162]],rect(63,154,235,174),rect(96,158,246,178));
 model(14,[116,272],[[90,277],[94,253],[102,250],[106,225],[52,224],[102,201],[121,192],[198,193],[218,232],[197,249],[208,276],[180,275],[178,253],[118,251],[119,278]],
   [["sleep",77,218],["wardrobe",105,192],["books",204,193],["design",227,217],["sit",148,253]]);
 model(15,[159,276],[[78,275],[112,261],[111,244],[92,211],[135,205],[160,190],[194,199],[199,214],[160,227],[160,261],[239,270],[191,281]],
   [["sleep",92,199],["wardrobe",164,192],["design",216,212],["sit",92,249]]);
 model(16,[152,253],[[90,250],[133,242],[138,220],[93,204],[145,197],[180,195],[199,231],[239,241],[196,254],[136,257]],
   [["sleep",111,199],["wardrobe",170,193],["design",227,234],["sit",87,228],["books",231,189]]);
 model(17,[192,267],[[92,284],[96,276],[122,269],[126,249],[104,240],[107,232],[142,235],[183,245],[240,249],[255,273],[231,286],[174,284]],
   [["sleep",158,142,1],["books",101,226],["design",149,245],["wardrobe",224,145,1],["sit",73,246]],
   [[245,271],[265,265],[255,230],[250,193],[239,160],[220,142]],rect(53,137,242,151),rect(25,132,232,156));
 model(18,[146,253],[[47,233],[83,202],[171,195],[188,188],[249,210],[245,230],[192,252],[123,259],[93,246],[146,246],[172,231],[150,218],[87,224],[87,244]],
   [["sleep",128,196],["wardrobe",190,193],["design",224,206],["sit",59,217]]);
 model(19,[165,274],[[133,275],[169,272],[167,239],[131,228],[112,210],[128,192],[181,192],[216,204],[219,220],[184,218],[174,260],[245,265],[196,276]],
   [["sleep",95,210],["wardrobe",193,196],["design",232,221],["sit",112,252]]);
 model(20,[142,235],[[85,234],[96,216],[167,214],[173,227],[244,237],[154,242],[96,239]],
   [["sleep",78,228],["wardrobe",113,218],["design",151,218],["sit",198,228]]);
 // Built-in props in the painted homes have floor anchors too. Coordinates
 // match the 288px plan, with the contact point at the front of the prop.
 const fixtures={
   3:[["table",124,246],["chair",181,237],["lamp",71,192],["lamp",152,192],["lamp",252,218]],
   4:[["table",136,244],["plant",67,188],["lamp",166,168]],
   5:[["table",150,265],["stool",194,270],["lamp",71,189]],
   6:[["table",183,274],["lamp",208,230],["lamp",94,156,1]],
   7:[["table",120,243],["chair",179,237],["lamp",148,184]],
   8:[["table",116,236],["armchair",170,243],["lamp",165,173]],
   9:[["table",103,278],["armchair",201,163,1],["lamp",154,156,1]],
   10:[["table",126,249],["chair",181,247],["lamp",83,190]],
   11:[["table",135,273],["armchair",191,255],["lamp",238,238]],
   12:[["table",113,160],["table",202,165],["plant",157,129]],
   13:[["table",139,284],["lamp",110,154,1],["lamp",180,239]],
   14:[["table",151,270],["chair",84,258],["chair",208,266],["lamp",155,192]],
   15:[["table",138,264],["armchair",188,255],["lamp",77,194]],
   16:[["table",120,246],["lamp",146,169],["plant",68,201]],
   17:[["table",95,260],["stool",148,238],["plant",79,132,1]],
   18:[["table",141,241],["stool",178,238],["lamp",89,173],["stool",100,238]],
   19:[["table",140,269],["chair",201,254],["lamp",66,212]],
   20:[["table",208,212],["lamp",113,184]]
 };
 for(const [id,group] of Object.entries(fixtures)){
   plans[id].props=group.map(([type,u,v,floor=0],n)=>{
     const point=Room.interaction({type,id:"built-"+id+"-"+n});
     return {...point,x:Math.round(u*W/288),y:Math.round(v*W/288),floor};
   });
 }
 // A lamp behind a bed or a table behind a chair is reached from
 // the exposed end. Keep the drawing anchored at the prop itself.
 const approaches={
   5:{light:[63,243]},6:{light:[175,244],tea:[151,269],sit:[176,258]},9:{sit:[126,259]},
   15:{light:[97,219]},16:{light:[146,198],water:[95,204],books:[187,210]},
   17:{sit:[113,244]},19:{light:[119,214]},20:{tea:[221,235],light:[133,215]}
 };
 for(const [id,ends] of Object.entries(approaches)){
   for(const point of [...plans[id].props,...plans[id].points]){
     const anchor=ends[point.kind];
     if(anchor&&!point.floor&&(point.kind!=="sit"||!point.itemId))point.approach=anchor.map(v=>v*W/288);
   }
 }
 // Separate the place where the player can reach a prop from the contact
 // point in its painting. Sizes here use the same 288px plans as model().
 // Pillow [head centre x,y, tilt towards foot in degrees], then seats
 // [cushion x,y, facing in clockwise eighths from down], sofa first.
 const anchors={
   3: [[111,151,-10],[76,225,7],[181,229,1]],
   4: [[89,143,-25],[68,214,6]],
   5: [[53,193,16],[232,229,1],[231,249,1]],
   6: [[147,122,0],[232,255,1]],
   7: [[119,148,0],[72,214,7],[193,224,1]],
   8: [[223,147,-17],[73,204,7],[209,226,1]],
   9: [[109,137,0],[67,259,7],[199,154,1]],
   10:[[111,173,0],[52,222,6],[174,233,1]],
   11:[[124,177,0],[67,250,7],[192,248,1]],
   12:[[111,114,-8],[58,147,7]],
   13:[[154,125,0],[87,257,7]],
   14:[[54,177,21],[145,232,0],[63,251,7],[228,250,1]],
   15:[[95,164,-8],[80,241,7],[189,245,1]],
   16:[[102,167,0],[69,219,7]],
   17:[[151,112,0],[67,244,7],[148,225,4]],
   18:[[126,162,0],[57,198,7],[178,231,1],[100,231,7]],
   19:[[67,171,19],[85,246,7],[193,247,1]],
   20:[[62,190,-10],[194,210,7]]
 };
 for(const [id,[pillow,...seats]] of Object.entries(anchors)){
   const plan=plans[id];
   let seat=0;
   for(const prop of [...plan.points,...plan.props]){
     if(prop.kind!=="sleep"&&prop.kind!=="sit")continue;
     const [x,y,dir]=prop.kind==="sleep"?pillow:seats[seat++];
     prop.contact={x:x*W/288,y:y*W/288,dir};
   }
 }
 const actions=Room.interactions;
 const labels=Object.fromEntries(Object.values(actions));
 const dist=(x,y,p)=>Math.hypot(x-p[0],y-p[1]);
 function inside(poly,x,y){
   let yes=false;
   for(let i=0,j=poly.length-1;i<poly.length;j=i++){
     const [a,b]=poly[i],[c,d]=poly[j];
     if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)yes=!yes;
   }
   return yes;
 }
 function measure(item){
   const base=Room.baseType(item.type),spec=Room.catalog[base];
   const w=Room.frontWidth(item)*({bed:1.04,sofa:1.16,wardrobe:1.09,desk:1.25,bookcase:1.06,rug:1.37}[base]||1);
   return {w,rx:w*.423,ry:!spec.height?0:Math.min(43,w*(base==="bed"?.18:.143))};
 }
 function fixed(item){return {...item,...Room.turnTo(item,item.angle)}}
 function initial(id,bag){
   const counts={...bag};
   return (plans[id]?.furniture||[]).flatMap(([type,floor,x,y,angle],i)=>{
     if(bag && !counts[type])return [];
     counts[type]--;
     return [{type,id:"loft-"+i,x,y,floor,angle}];
   });
 }
 function createWalker(id){
   const plan=plans[id], keys=new Map();
   const stairs=plan.stairs;
   const player={...xy(plan.start),floor:0,face:"down",moving:false,climb:null};
   let stick=null,lock=false,near=null;
   function blocked(x,y,items,floor=player.floor){
     if(!inside(plan.floors[floor],x,y))return true;
     return items.some(item=>{
       if(item.floor!==floor||!Room.catalog[item.type].solid)return false;
       const {rx,ry}=measure(item);
       return Math.abs(x-item.x)<rx+9 && y>item.y-ry*1.52-9 && y<item.y+10;
     });
   }
   function nearStair(){
     if(!stairs)return false;
     const a=player.floor?stairs[stairs.length-1]:stairs[0];
     return dist(player.x,player.y,a)<(id<=2?112:88);
   }
   function climb(auto=true){
     if(player.climb){player.climb.auto=auto;return}
     if(!nearStair())return;
     const dir=player.floor?-1:1;
     const pts=player.floor?[...stairs].reverse():stairs;
     const points=[[player.x,player.y],...pts];
     const arc=[0];
     for(let i=1;i<points.length;i++)arc.push(arc[i-1]+dist(...points[i-1],points[i]));
     player.climb={dir,points,arc,progress:0,auto};
   }
   function stepStairs(dt,vy,speed){
     const path=player.climb;
     const {points,arc,dir}=path;
     // Keep a continuous arc-length cursor so reversing midway never jumps.
     const forward=dir*(Math.abs(vy)>.18?-Math.sign(vy):0);
     if(forward)path.auto=false;
     const velocity=forward?forward*speed:path.auto?1:0;
     if(!velocity)return;
     const end=arc[arc.length-1];
     const p=path.progress=Math.max(0,Math.min(end,path.progress+velocity*dt*264));
     let i=1;while(i<arc.length-1&&arc[i]<p)i++;
     const u=(p-arc[i-1])/Math.max(1,arc[i]-arc[i-1]);
     const [x,y]=points[i-1],[a,b]=points[i];
     player.x=x+(a-x)*u;player.y=y+(b-y)*u;
     player.face=Math.abs(a-x)>Math.abs(b-y)*1.3?(velocity*(a-x)>0?"right":"left"):dir*velocity>0?"up":"down";
     if(p===end||p===0){
       if(p===end)player.floor=1-player.floor;
       player.climb=null;lock=true;
     }
   }
   function focus(items){
     if(player.climb)return player.climb.auto?null:{kind:"stairs",title:player.floor?"继续下楼":"继续上楼"};
     if(nearStair())return {kind:"stairs",title:player.floor?"下楼":"上楼"};
     let best;
     for(const i of plan.points?[...plan.points,...items]:items){
       if(player.floor!==i.floor)continue;
       const {kind,title}=i.kind?{kind:i.kind,title:labels[i.kind]}:Room.interaction(i);
       if(!kind)continue;
       const d=i.approach?dist(player.x,player.y,i.approach):
         Math.hypot(player.x-i.x,(player.y-i.y)*1.1);
       const rug=!i.kind&&!Room.catalog[i.type].height;
       const rank=d+(rug?140:i.type==="fern"?-32:0);
       if(d<(i.approach?94:i.kind?176:rug?95:158)&&(!best||best.rank>rank))best={kind,title,itemId:i.id,type:i.type,x:i.x,y:i.y,rank,contact:i.contact};
     }
     for(const obj of plan.props||[]){
       if(obj.floor!==player.floor)continue;
       const rank=obj.approach?dist(player.x,player.y,obj.approach):
         Math.hypot(player.x-obj.x,(player.y-obj.y)*1.1);
       if(rank<(obj.approach?64:130)&&(!best||rank<best.rank))best={...obj,rank,builtIn:true};
     }
     return best;
   }
   function advance(dt,items=[]){
     let [vx,vy,speed]=stick||[0,0,1];
     for(const [a,b] of keys.values()){vx+=a;vy+=b}
     const len=Math.hypot(vx,vy),x=player.x,y=player.y;
     if(!len)lock=false;
     if(len){vx/=len;vy/=len}
     if(!player.climb && !lock && nearStair() && (player.floor?vy>.65:vy<-.65))climb(false);
     if(player.climb)stepStairs(dt,vy,speed);
     else if(len){
       const distance=speed*dt*351,n=Math.ceil(distance/3);
       for(let i=0;i<n;i++){
         const a=player.x+vx*distance/n,b=player.y+vy*distance/n;
         if(!blocked(a,player.y,items))player.x=a;
         if(!blocked(player.x,b,items))player.y=b;
       }
       player.face=Math.abs(vx)>Math.abs(vy)?(vx>0?"right":"left"):(vy>0?"down":"up");
     }
     player.moving=Math.hypot(x-player.x,y-player.y)>.01;
     near=focus(items);
   }
   return {player,advance,climb,blocked,near:()=>near,stop(){keys.clear();stick=null},
     press(key,vec){stick=null;keys.set(key,vec)},release(key){keys.delete(key)},
     steer(x,y,power){keys.clear();stick=power?[x,y,power]:null}};
 }
 function fits(id,layout,item,player){
   const {floor,x,y}=item,{rx,ry}=measure(item),plan=plans[id];
   if(!plan.floors[floor]||!inside(plan.floors[floor],x,y))return false;
   if(x-rx<77||x+rx>1048)return false;
   if(!ry)return true;
   if(plan.points?.some(a=>a.floor===floor&&Math.abs(x-a.x)<rx+64&&Math.abs(y-a.y)<ry+32))return false;
   const gate=plan.stairs?.[floor?plan.stairs.length-1:0];
   if(gate&&Math.abs(x-gate[0])<rx+35&&Math.abs(y-gate[1])<ry+35)return false;
   if(!floor&&Math.abs(x-plan.start[0])<rx+30&&Math.abs(y-plan.start[1])<ry+28)return false;
   if(player.floor===floor && Math.abs(x-player.x)<rx+16&&Math.abs(y-player.y)<ry+20)return false;
   return !layout.items.some(other=>{
     if(other.id===item.id||other.floor!==floor)return false;
     const r=measure(other);
     return r.ry&&Math.abs(other.x-x)<r.rx+rx+7&&Math.abs(other.y-y)<r.ry+ry+11;
   });
 }
 function create({$,artImages,spriteImages,loadArtwork,post,node,button,open,stop,scene,toast,creatures}){
   const tracks=TownCreatures.createTrail();
   let id=0,walker,tracker,last=0,previous="",saved=[],owner;
   const active=()=>!!id;
   const url=()=>"/assets/houses/"+(id<=2?"room":"model")+id+".webp";
   const data=()=>Village.data;
   const layout=()=>data()?.plans?.[id]||{revision:0,items:initial(id,data()?.bag)};
   function set(n,user){
     if(n===id&&user===owner)return;
     if(id)artImages.delete(url());
     tracks.clear();id=n;owner=user;previous="";last=0;
     walker=n?createWalker(id):null;tracker=null;
     $("#game").classList.toggle("in-house",!!id);
     $("#house-level").hidden=!id;
     $("#decorate").hidden=false;
     $("#house-type").textContent=id>2?"换房型":"房型";
     if(id){
       saved=layout().items;
       loadArtwork(url());
     }
   }
   function gallery(){
     const owned=data()?.owned_houses||[0];
     const container=open("我的房型","已拥有 "+owned.length+" 套小屋");
     const row=node("div",undefined,"house-gallery");
     const pick=async n=>{
       if(id!==n){
         stop();const user=owner;
         await post("house",{house:n});
         if(owner!==user)return;
         set(n,owner);
       }
       $("#world-dialog").close();scene();
       if(n && plans[n].stairs)toast("走近楼梯，向上或向下推摇杆");
     };
     const original=button("溪畔小屋"+(!id?" · 居住中":""),()=>pick(0),!id);
     original.dataset.house=0;
     original.setAttribute("aria-pressed",String(!id));
     container.append(original);
     if(owned.length<names.length+1)container.append(node("p","去家具工坊找店主，选择「购买新房」即可添置小屋。"));
     container.append(row);
     names.forEach((name,index)=>{
       const n=index+1;
       if(!owned.includes(n))return;
       const b=button("",()=>pick(n)),img=node("img");
       img.loading="lazy";img.alt=name;img.src="/assets/houses/model"+n+"-sm.webp";
       b.dataset.house=n;b.setAttribute("aria-pressed",String(n===id));
       const tag=(plans[n].stairs?"双层":"单层")+(n===id?" · 居住中":n<=2?" · 自由布置":" · 可添置");
       b.append(img,node("strong",name),node("small",tag));
       row.append(b);
     });
   }
   function place(draft,item){
     const floor=walker.player.floor;
     const poly=plans[id].floors[floor],area=poly.map(point=>point[1]);
     const obstacles=[...draft.items,...(plans[id].points||[]),...(plans[id].props||[])].filter(i=>i.floor===floor);
     const {rx,ry}=measure(item);
     let best,score=-Infinity;
     for(let y=Math.min(...area)+8;y<=Math.max(...area);y+=14)
       for(let x=112;x<=1016;x+=22){
         const candidate={id:item.id,type:item.type,angle:0,floor,x,y};
         if(!fits(id,draft,candidate,walker.player))continue;
         // Prefer a clear footprint over the first free pixel at a wall.
         const corners=[-rx,0,rx].flatMap(a=>[-ry,0].map(b=>inside(poly,x+a,y+b)));
         const clearance=Math.min(280,...obstacles.map(o=>Math.hypot(o.x-x,1.6*(o.y-y))));
         const value=clearance+corners.filter(Boolean).length*65;
         if(value>score){best=candidate;score=value}
       }
     return best;
   }
   function reposition(draft,item,change){
     const n={...item};
     if(change.angle!=null)n.angle=change.angle;
     if(change.x!=null){
       n.x=Math.round(change.x);n.y=Math.round(change.y);n.floor=plans[id].floors.findIndex(poly=>inside(poly,n.x,n.y));
       if(!fits(id,draft,n,walker.player))return;
     }
     return {...draft,items:draft.items.map(a=>a.id===item.id?n:a)};
   }
   async function save(draft,revision){
     await post("house",{house:id,revision,items:draft.items});
     if(id)saved=layout().items;
   }
   function prepare(draft){
     const items=draft?.items||saved;
     return [url(),DollFeltActors.url,DollFeltActors.motion,DollFeltActors.rest,...DollTownInterior.required(items.map(fixed)).slice(1)];
   }
   function draw(ctx,r,now,actor,opt){
     const items=opt.layout?.items||saved;
     const plan=plans[id],p=walker.player;
     const bg=artImages.get(url());
     const height=id===12?898:H;
     const k=Math.min(r.width/W,r.height/height);
     const left=(r.width-W*k)*.5,top=(r.height-height*k)*.45;
     const size=id<=2?194:id===20?155:174;
     const hits=[],targets=[];
     const g={actorHeight:size*k,furnishings:hits,level:p.floor,hit(x,y){
       const point=targets.find(b=>x>=b.left&&x<=b.right&&y>=b.top&&y<=b.bottom);
       return point&&{point};
     },floorPoint:(x,y)=>[(x-left)/k,(y-top)/k]};
     const dt=Math.max(0,Math.min(60,now-(last||now)))/1000;
     last=now;
     ctx.clearRect(0,0,r.width,r.height);
     if(!bg||!actor){
       ctx.save();ctx.textAlign="center";ctx.fillStyle="#385677";ctx.font="16px system-ui";
       ctx.fillText("正在打开"+names[id-1]+"…",r.width/2,r.height/2);ctx.restore();
       return g;
     }
     if(!opt.rest && !opt.layout && !document.querySelector("dialog[open]"))walker.advance(dt,items);
     else p.moving=false;
     const tag=names[id-1]+(plan.stairs?(p.climb?" · 楼梯":p.floor?" · 二楼":" · 一楼"):"");
     const key=[id,tag,walker.near()?.title,walker.near()?.itemId,!!opt.rest].join("/");
     if(previous!==key){
       previous=key;
       $("#house-level").textContent=tag;
       $("#decorate").hidden=!!p.climb;
       scene();
     }
     ctx.save();ctx.translate(left,top);ctx.scale(k,k);
     ctx.drawImage(bg,0,0,W,height);
     for(const prop of plan.props||[]){
       const box={left:prop.x-48,right:prop.x+48,top:prop.y-73,bottom:prop.y};
       TownStage.furnitureEffect(ctx,box,{id:prop.itemId,type:prop.type},opt);
     }
     const colors=DollTown.colors[actor.outfit]||DollTown.colors.rose;
     const player={...actor,drawX:p.x/50-.5,drawY:p.y/50-.5,moving:p.moving,direction:p.face,blocked:!p.moving};
     tracker=tracker||DollWalk.create();
     const step=tracker(player,"house"+id,(a,b)=>[a*50,b*50],size,opt.time);
     const drawPose=(pose,x,y)=>{
       const portrait=(!actor.avatar_style||actor.avatar_style==="profile")&&spriteImages.get(actor.avatar_images?.[pose.view]);
       DollWalk.draw(ctx,player,pose,x,y,size,artImages,portrait,colors);
     };
     function patch(poly){
       ctx.save();ctx.beginPath();poly.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
       ctx.closePath();ctx.clip();ctx.drawImage(bg,0,0,W,height);ctx.restore();
     }
     function doll(){
       if(opt.layout)return;
       if(opt.rest){
         if(opt.rest.itemId&&!opt.rest.builtIn)return;
         const {kind,contact}=opt.rest;
         if(kind==="sleep")TownStage.lie(ctx,DollWalk,drawPose,size,contact);
         else TownStage.sit(ctx,DollWalk,drawPose,size,contact);
         return;
       }
       ctx.save();ctx.fillStyle="#64422243";ctx.beginPath();
       ctx.ellipse(p.x,p.y,size*.24,size*.043,0,0,Math.PI*2);ctx.fill();ctx.restore();
       drawPose(step,p.x,p.y);
     }
     function furniture(i){
       const item=fixed(i),{w,ry}=measure(i);
       const geom={u:w/Room.frontWidth(item),reference:{unit:1}};
       // Fade foreground pieces that would otherwise hide the doll.
       ctx.save();
       if(!opt.layout&&!opt.rest&&i.floor===p.floor && i.y>p.y &&
          i.y-p.y<Math.max(w,152)&&Math.abs(i.x-p.x)<w*.51+size*.24)ctx.globalAlpha*=.52;
       const box=DollTownInterior.furniture(ctx,item,geom,artImages,i.x,i.y,0,0,0);
       ctx.restore();
       if(!box)return;
       TownStage.furnitureEffect(ctx,box,item,opt);
       const b={itemId:item.id,left:left+box.left*k,right:left+box.right*k,top:top+box.top*k,bottom:top+box.bottom*k};
       hits.push(b);
       if(opt.selected===item.id){
         ctx.save();ctx.strokeStyle="#407599";ctx.lineWidth=5;ctx.beginPath();
         ctx.ellipse(i.x,i.y,w*.48,ry||21,0,0,Math.PI*2);ctx.stroke();ctx.restore();
       }
       if(opt.rest?.itemId===item.id)
         TownStage.rest(ctx,box,item,player,DollWalk,{...opt,actorHeight:size},colors);
     }
     const queue=items.map(i=>({z:Room.catalog[i.type].height?i.y:0,draw:()=>furniture(i)}));
     queue.push({z:opt.rest?.contact?.y??p.y,draw:doll});
     if(!opt.layout){
       const pets=Object.entries(data()?.pets||{}).sort((a,b)=>Number(a[1]==="home")-Number(b[1]==="home"));
       const following=new Set();
       // The stair tread centres join the two walkable floors. A follower
       // stays on the same route even after the owner reaches the landing.
       function open(x,y){
         if(!walker.blocked(x,y,items,0)||(plan.stairs&&!walker.blocked(x,y,items,1)))return true;
         return plan.stairs?.some(([a,b],i)=>{
           if(!i)return false;
           const [u,v]=plan.stairs[i-1],dx=a-u,dy=b-v;
           const t=Math.max(0,Math.min(1,((x-u)*dx+(y-v)*dy)/(dx*dx+dy*dy)));
           return Math.hypot(x-u-t*dx,y-v-t*dy)<26;
         });
       }
       let n=0;
       for(const [pet,mode] of pets){
         if(mode==="home"&&p.floor)continue;
         let x=plan.start[0]+110*n,y=plan.start[1],track;
         if(mode==="follow"){
           following.add(pet);
           const gap=size*.61;
           track=tracks.follow(pet,{owner:[p.x,p.y],at:now,gap,
             spawn:[[p.x-gap,p.y],[p.x+gap,p.y],[p.x,p.y-gap*.7],[p.x,p.y+gap*.7]],
             clear:(a,b)=>TownCreatures.clearLine(a,b,open,3)
           });
           [x,y]=track.pos;
         }else if(walker.blocked(x,y,items,0)){
           x=plan.start[0]-110*n;
           if(walker.blocked(x,y,items,0))continue;
         }
         if(++n>3)break;
         queue.push({z:y,draw:()=>creatures.companion(ctx,x,y,size*.51,pet,opt.time,pet,track)});
         targets.unshift({kind:"companion",item:pet,follow:true,title:"抚摸",left:left+(x-54)*k,
           right:left+(x+54)*k,top:top+(y-102)*k,bottom:top+y*k});
       }
       tracks.retain(following);
     }
     for(const entry of queue.sort((a,b)=>a.z-b.z))entry.draw();
     if(plan.rail && (p.floor||p.climb||id<=2)){
       // Draw the top rail and posts, leaving gaps between them transparent.
       if(id===1){
         patch(rect(375,590,778,604));
         for(const x of [378,475,570,669,769])patch(rect(x-9,578,x+9,659));
         patch(rect(375,646,777,660));
       }else if(id===2){
         const pts=plan.rail.slice(0,5);patch([...pts,...[...pts].reverse().map(([x,y])=>[x,y+10])]);
         for(let x=476;x<1052;x+=37){
           const y=584-((x-782)**2)*.00052;
           patch(rect(x-4,y,x+4,y+56));
         }
       }else patch(plan.rail);
     }
     ctx.restore();
     return g;
   }
   return {active,set,gallery,save,layout,place,reposition,prepare,draw,
     stop:()=>walker?.stop(),walk:()=>walker,id:()=>id};
 }
 return {create,createWalker,plans,inside,initial,labels,names,measure,fits};
});
