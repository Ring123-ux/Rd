"use strict";
// Each shell is measured in artwork pixels. The two floors never share a
// collision layer. The stair polyline records the centre of each tread.
(function(root,make){
  if(typeof module==="object" && module.exports)module.exports=make(require("./world-room"),require("./world-interior"));
  else root.TownHomes=make(root.DollRoom,root.DollTownInterior);
})(typeof window==="object"?window:this,function(Room,Interior){
 const names=["星窗蓝阁","杏桃花房","临湖云廊","月庭竹舍","玫瑰海盐","松针山舍","云帆水屋","栗果树屋","琥珀书塔","风谷白院","雾紫星台","碧溪长廊","蜜糖风车","雪松壁炉","晴空方盒","青苔地窖","红砖画室","荷风水榭","樱桃剧院","向日列车"];
 const W=1122, H=1402;
 const plans={
   1:{start:[565,1064],floors:[
     [[115,1000],[267,851],[816,851],[690,1009],[846,1052],[972,1025],[845,1155],[580,1190],[275,1166]],
     [[215,644],[405,491],[859,491],[915,538],[910,612],[814,642]]],
     stairs:[[713,1031],[800,994],[845,955],[888,916],[922,878],[944,838],[960,797],[960,757],[948,721],[937,685],[908,643],[827,602]],
     rail:[[367,584],[787,584],[787,664],[367,664]],
     furniture:[["bed",1,549,568,0],["bookcase",1,734,534,0],["nightstand",1,397,550,0],
       ["sofa",0,244,991,315],["desk",0,464,896,0],["wardrobe",0,667,895,0],["rug",0,420,1025,0],["fern",0,210,1074,0]]
   },
   2:{start:[550,1094],floors:[
     [[340,920],[532,864],[995,974],[990,1052],[623,1189],[405,1153],[345,1101],[460,1057]],
     [[373,566],[391,525],[552,455],[1005,522],[1009,601],[804,639],[636,620],[476,575]]],
     stairs:[[442,1095],[329,1069],[284,1014],[246,969],[226,922],[218,875],[218,824],[231,775],[251,730],[286,691],[319,652],[351,617],[391,588],[452,548]],
     rail:[[468,532],[601,566],[762,583],[910,578],[1054,553],[1054,631],[896,661],[751,660],[618,641],[468,597]],
     furniture:[["bed",1,788,569,0],["nightstand",1,967,566,0],["bookcase",1,588,525,0],
       ["desk",0,475,954,0],["wardrobe",0,659,948,0],["sofa",0,881,1047,45],["rug",0,675,1047,0],["fern",0,795,1090,0]]
   }
 };
 const xy=([x,y])=>({x,y});
 const rect=(l,t,r,b)=>[[l,t],[r,t],[r,b],[l,b]];
 // The furnished homes are measured on 288px prints. The outer floor
 // follows the walls. Each fixture has its own solid outline, independent
 // of where the player reaches it or where the sitting pose is drawn.
 const unit=W/288;
 const pixel=p=>p.map(x=>Math.round(x*unit));
 const oval=(l,t,r,b)=>Array.from({length:12},(_,i)=>{
   const a=i*Math.PI/6;
   return [(l+r+(r-l)*Math.cos(a))/2,(t+b+(b-t)*Math.sin(a))/2];
 }).flat();
 function outline(coords){
   if(coords.length===4)return rect(...pixel(coords));
   const poly=[];
   for(let i=0;i<coords.length;i+=2)poly.push(pixel(coords.slice(i,i+2)));
   return poly;
 }
 function model(id,start,floor,points,props,stairs,upper,rail){
   const floors=[floor.map(pixel)];
   if(upper)floors.push(upper.map(pixel));
   const obstacles=floors.map(()=>[]);
   function fixture([key,x,y,shape,floor=0],index){
     const point=index==null?{kind:key}:Room.interaction({type:key,id:"built-"+id+"-"+index});
     const footprint=outline(shape);
     obstacles[floor].push(footprint);
     return {...point,...xy(pixel([x,y])),floor,footprint};
   }
   plans[id]={start:pixel(start),floors,stairs:stairs?.map(pixel),rail:rail?.map(pixel),
     points:points.map(p=>fixture(p)),props:props.map(fixture),obstacles};
 }
 // Rows are action or item, interaction anchor, footprint, optional floor.
 // Four coordinates describe a rectangle. Longer lists trace the silhouette.
 model(3,[154,262],[[34,248],[52,194],[110,173],[208,181],[245,205],[236,247],[195,265],[94,268]],
   [["sleep",112,183,[69,138,143,186]],["wardrobe",174,182,[155,132,203,182]],["design",218,191,[202,154,246,193]],
    ["sit",78,242,[30,207,58,186,101,199,122,219,112,234,79,250,43,247]]],
   [["table",126,251,oval(98,221,156,256)],["chair",181,237,[160,214,180,201,205,209,205,240,186,247,160,238]],
    ["lamp",71,192,[66,152,86,178]],["lamp",152,192,[136,150,155,176]],["lamp",252,218,[230,200,280,247]]]);
 model(4,[144,263],[[52,201],[83,178],[152,153],[214,185],[247,219],[172,275],[113,278]],
   [["sleep",98,177,[34,142,89,123,123,173,64,187]],["books",123,150,[96,111,131,152]],
    ["design",199,218,[184,177,234,197,234,223,184,218]],["wardrobe",233,229,[232,165,271,228]],
    ["sit",92,242,[38,192,68,182,96,237,65,257,37,241]]],
   [["table",136,225,[96,202,135,198,153,222,115,235]],["plant",67,188,[50,163,72,189]],["lamp",166,168,[149,130,181,164]]]);
 model(5,[128,271],[[28,246],[60,209],[178,199],[256,230],[247,259],[196,276],[132,280],[80,274]],
   [["sleep",87,236,[16,186,84,179,114,209,114,232,66,246,24,232]],["wardrobe",117,204,[83,143,139,205]],
    ["design",164,206,[139,170,189,208]],["sit",202,246,[190,205,258,208,273,240,252,254,191,242]]],
   [["table",165,265,oval(141,230,196,268)],["stool",218,262,oval(212,240,248,270)],["lamp",71,189,[68,166,93,203]]]);
 model(6,[100,267],[[23,290],[42,257],[86,238],[187,227],[233,246],[231,286],[141,291],[95,292]],
   [["sleep",147,155,[114,101,179,158],1],["books",83,156,[50,104,94,151],1],
    ["design",111,246,[84,204,132,248]],["wardrobe",156,240,[131,189,179,237]],
    ["sit",199,265,[206,235,254,235,278,280,206,285,204,260]]],
   [["table",183,274,oval(171,249,210,282)],["lamp",208,230,[178,185,237,241]],["lamp",94,156,[93,123,116,148],1]],
   [[46,283],[32,276],[38,249],[48,218],[56,188],[61,160],[85,157]],[[55,157],[99,141],[179,144],[207,149],[232,164],[74,170]],rect(73,154,247,177));
 model(7,[138,254],[[30,232],[62,189],[110,176],[204,177],[256,201],[257,227],[212,251],[156,260],[97,256],[53,248]],
   [["sleep",121,184,[84,121,156,121,169,185,79,185]],["wardrobe",193,181,[169,131,212,187]],
    ["design",231,207,[209,169,280,183,276,212,211,204]],["sit",70,234,[29,200,59,187,101,198,118,217,117,226,84,238,80,246,33,246]]],
   [["table",132,246,oval(104,211,160,249)],["chair",181,237,[172,214,193,200,219,206,219,238,198,247,171,236]],
    ["lamp",148,184,[151,150,170,177]]]);
 model(8,[148,245],[[58,215],[100,174],[226,177],[251,222],[226,250],[167,256],[98,252]],
   [["sleep",206,200,[184,138,267,138,261,198,239,210,180,202]],["wardrobe",136,180,[119,114,158,181]],
    ["design",94,184,[74,137,123,183]],["sit",87,214,[24,185,81,174,114,192,114,216,76,240,45,236]]],
   [["table",116,236,oval(96,211,139,240)],["armchair",188,243,[187,211,216,201,237,210,235,242,211,250,185,239]],
    ["lamp",165,173,[143,143,189,187]]]);
 model(9,[195,277],[[52,272],[102,253],[150,235],[220,244],[254,285],[178,294],[92,289]],
   [["sleep",111,157,[73,112,145,158],1],["books",197,157,[172,98,224,154],1],
    ["design",148,248,[120,195,171,250]],["wardrobe",206,246,[181,182,229,249]],["sit",95,265,[22,244,86,226,108,241,103,271,52,284,19,271]]],
   [["table",103,278,[79,259,101,252,122,260,121,277,96,287,79,279]],["armchair",201,163,[181,134,219,160],1],["lamp",154,156,[145,123,166,156],1]],
   [[235,280],[254,274],[249,249],[244,220],[238,195],[230,168],[210,165]],rect(46,147,239,174),rect(35,161,205,179));
 model(10,[135,259],[[46,243],[100,200],[188,191],[231,212],[241,251],[160,267],[91,264]],
   [["sleep",115,198,[75,145,141,200]],["wardrobe",177,195,[151,135,190,190]],
    ["design",210,200,[191,160,234,195]],["sit",65,226,[10,202,47,180,75,202,71,222,46,249,20,245]]],
   [["table",102,245,oval(74,215,123,246)],["chair",181,247,[153,217,177,207,200,215,200,245,178,252,151,242]],
    ["lamp",83,190,[68,153,87,192]]]);
 model(11,[173,284],[[28,244],[94,209],[165,195],[226,209],[248,265],[218,285],[161,291],[92,289],[46,280]],
   [["sleep",119,217,[86,147,160,215]],["wardrobe",188,207,[166,143,206,203]],["design",221,214,[205,168,257,219]],
    ["sit",93,248,oval(16,220,107,281)]],
   [["table",135,273,oval(110,241,162,282)],["armchair",191,255,[170,239,202,219,219,227,218,266,194,275,170,265]],
    ["lamp",238,238,[232,185,284,266]]]);
 model(12,[131,172],[[37,151],[85,129],[224,129],[262,143],[259,170],[202,177],[130,181],[55,169]],
   [["sleep",114,136,[80,86,132,132]],["wardrobe",169,137,[153,89,187,133]],
    ["design",212,141,[190,96,244,137]],["sit",78,154,[26,124,75,124,88,141,47,165,29,161]]],
   [["table",106,160,[70,146,103,139,114,147,105,166,72,166]],["table",212,157,oval(194,135,232,168)],
    ["plant",157,129,[132,97,150,130]]]);
 model(13,[178,274],[[21,287],[42,268],[115,239],[213,242],[249,264],[240,288],[169,293],[100,297],[59,290]],
   [["sleep",151,157,[119,106,191,156],1],["books",214,151,[201,108,239,153],1],
    ["design",211,259,[185,199,237,257]],["wardrobe",164,249,[138,190,185,247]],
    ["sit",94,272,[57,242,108,224,124,232,123,263,78,281,54,275]]],
   [["table",139,284,oval(96,253,137,289)],["lamp",110,154,[106,112,122,146],1],["lamp",180,239,[178,212,197,246]]],
   [[43,281],[31,273],[32,246],[38,218],[53,194],[66,172],[85,162]],rect(63,151,235,174),rect(96,158,246,178));
 model(14,[120,280],[[24,229],[88,200],[128,184],[221,191],[265,222],[239,281],[155,286],[52,280]],
   [["sleep",77,218,[15,158,70,153,104,198,93,218,41,229,12,207]],["wardrobe",105,192,[75,133,116,189]],
    ["books",204,193,[176,138,211,189]],["design",227,217,[212,175,277,187,277,223,214,217]],
    ["sit",148,253,[98,224,117,206,177,206,197,227,190,254,99,254]]],
   [["table",151,270,oval(118,245,175,279)],["chair",84,258,[39,238,58,225,86,239,86,264,62,274,39,266]],
    ["chair",208,266,[207,238,229,224,253,240,250,266,226,276,206,266]],["lamp",155,192,[117,138,175,190]]]);
 model(15,[159,276],[[24,241],[67,207],[151,189],[233,200],[260,246],[225,279],[146,284],[61,277]],
   [["sleep",92,199,[61,139,129,199]],["wardrobe",164,192,[137,137,188,191]],
    ["design",216,212,[192,164,257,213]],["sit",92,249,[25,221,72,206,111,216,126,238,112,252,75,255,62,277,27,272]]],
   [["table",134,263,oval(106,235,156,274)],["armchair",188,255,[161,227,199,211,220,223,216,256,195,266,162,254]],
    ["lamp",77,194,[54,146,76,193]]]);
 model(16,[152,253],[[49,224],[100,199],[164,193],[229,190],[252,239],[201,255],[141,259],[80,251]],
   [["sleep",111,199,[67,142,134,201]],["wardrobe",170,193,[146,140,191,195]],
    ["design",227,234,[193,197,263,204,253,236,218,237,193,226]],["sit",87,228,[15,213,81,188,98,211,95,227,58,246,21,239]],
    ["books",231,189,[228,140,274,194]]],
   [["table",120,246,oval(79,218,133,247)],["lamp",146,169,[121,145,144,191]],["plant",68,201,[58,164,75,196]]]);
 model(17,[192,267],[[50,274],[96,227],[212,233],[249,246],[256,273],[229,285],[92,285]],
   [["sleep",158,142,[120,99,192,144],1],["books",101,226,[66,158,117,229]],["design",149,245,[123,182,177,234]],
    ["wardrobe",224,145,[212,98,244,136],1],["sit",73,246,[21,236,55,211,99,222,100,248,46,269,21,269]]],
   [["table",95,260,[71,249,103,244,117,253,116,267,86,277,71,269]],["stool",148,238,[134,222,159,243]],
    ["plant",79,132,[74,102,96,136],1]],
   [[245,271],[265,265],[255,230],[250,193],[239,160],[220,142]],rect(53,130,242,152),rect(25,132,232,156));
 model(18,[146,255],[[33,231],[75,193],[181,181],[252,197],[249,231],[193,253],[123,260],[72,251]],
   [["sleep",128,196,[88,128,162,193]],["wardrobe",190,193,[169,130,209,185]],
    ["design",224,206,[207,163,269,168,269,211,210,201]],["sit",59,217,[14,192,70,164,87,179,86,200,40,232,15,228]]],
   [["table",141,241,oval(115,215,165,245)],["stool",178,238,oval(164,224,193,243)],
    ["lamp",89,173,[76,140,92,182]],["stool",100,238,oval(85,224,114,244)]]);
 model(19,[173,274],[[32,227],[130,182],[207,191],[251,219],[242,268],[194,282],[104,279],[41,267]],
   [["sleep",95,210,[31,168,94,158,124,195,115,207,72,217,31,214]],["wardrobe",193,196,[171,132,216,200]],
    ["design",232,221,[214,172,277,184,275,221,215,217]],["sit",112,252,[32,235,83,206,122,213,134,241,97,254,66,276,37,270]]],
   [["table",140,269,oval(109,238,167,278)],["chair",201,254,[172,227,204,211,219,222,216,260,196,268,171,256]],["lamp",66,212,[12,169,40,217]]]);
 model(20,[142,235],[[63,233],[106,208],[188,208],[249,226],[249,237],[161,243],[96,240]],
   [["sleep",78,228,[24,153,84,233]],["wardrobe",113,218,[87,134,130,216]],["design",151,218,[130,162,177,215]],
    ["sit",198,228,[177,179,261,229]]],
   [["table",208,212,oval(195,200,239,235)],["lamp",113,184,[81,154,96,211]]]);

 // Additional scenery with a floor footprint but no interaction.
 const scenery={
   3:[[20,215,45,252]], 5:[[10,187,36,237]], 6:[[193,270,220,291],[65,213,89,254]],
   7:[[23,219,44,247],[69,144,89,175]], 8:[[18,206,48,245]],
   9:[[17,231,42,285]],10:[[208,204,278,239]],
   11:[[28,182,77,216]],12:[[181,139,204,165],[228,136,251,166],[245,95,273,143]],
   13:[[47,245,61,285],[234,218,260,273]],
   14:[[86,252,111,276]],15:[[232,210,277,275],[8,221,36,272],[180,175,194,207]],
   16:[[62,235,95,262],[247,212,274,238]],17:[[52,268,82,290],[180,210,229,249]],
   19:[[119,146,154,187]]
 };
 for(const [id,shapes] of Object.entries(scenery))plans[id].obstacles[0].push(...shapes.map(outline));
 // The entrance awnings are in front of the walkway, not on the floor.
 const awnings={
   6:[107,292,141,266,175,292,175,303,107,303],
   9:[108,288,150,269,177,288,177,298,108,298],
   13:[89,297,145,273,186,297,186,308,89,308],
   17:[110,284,147,266,177,284,177,298,110,298]
 };
 for(const [id,shape] of Object.entries(awnings))plans[id].awning=outline(shape);
 // A lamp behind a bed or a table behind a chair is reached from
 // the exposed end. Keep the drawing anchored at the prop itself.
 const approaches={
   5:{light:[63,243]},6:{light:[175,244],tea:[151,269],sit:[176,258]},9:{sit:[126,259]},
   13:{sit:[88,284]},15:{light:[97,208]},16:{light:[146,198],water:[95,204],books:[187,210],sit:[103,212]},
   10:{light:[92,207]},17:{sit:[113,244]},18:{light:[89,198]},
   19:{light:[119,214]},20:{tea:[221,235],light:[133,215]}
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
 const scales={bed:1.04,sofa:1.16,wardrobe:1.09,desk:1.25,bookcase:1.06,rug:1.37};
 const depths={bed:.61,sofa:.48,chair:.46,armchair:.49,stool:.75,roundtable:.74,table:.71,
   catbed:.78,catfood:.8,bathtub:.57,desk:.41,nightstand:.51,console:.44,lamp:.2};
 const rounded=new Set(["roundtable","stool","catbed","catfood","lamp","plant","fern","rubber","flowers","rose","tulip","iris","daisy"]);
 const measurements=new WeakMap();
 function fixed(item){return {...item,...Room.turnTo(item,item.angle??0)}}
 function measure(item){
   const old=measurements.get(item);
   if(old&&old.type===item.type&&old.angle===item.angle)return old;
   const base=Room.baseType(item.type),spec=Room.catalog[base],pose=fixed(item);
   const k=scales[base]||1,w=Room.frontWidth(item)*k;
   const art=Interior.dimensions(pose,k)||{w,h:w};
   const {scale,shear}=Interior.projection(pose);
   const rx=art.w*scale*.45;
   // Item coordinates are at the front of the base, not the centre of
   // the sprite. Upright decorations block only at their feet.
   const ry=Room.occupiesFloor(base)?Math.max(10,art.h*(depths[base]??(spec.small?.6:.29))*.5):0;
   const result={type:item.type,angle:item.angle,w,rx,ry,slope:shear/scale,round:rounded.has(base)};
   measurements.set(item,result);
   return result;
 }
 function touches(item,x,y,pad=10){
   const {rx,ry,slope,round}=measure(item);
   const dx=x-item.x;
   if(!ry||Math.abs(dx)>rx+pad)return false;
   const dy=y-item.y-dx*slope+ry;
   return round?(dx/(rx+pad))**2+(dy/(ry+pad))**2<=1:Math.abs(dy)<=ry+pad;
 }
 function outlineDistance(poly,x,y){
   let squared=Infinity;
   for(let i=0,j=poly.length-1;i<poly.length;j=i++){
     const [a,b]=poly[j],dx=poly[i][0]-a,dy=poly[i][1]-b;
     const t=Math.min(1,Math.max(0,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1)));
     squared=Math.min(squared,(x-a-t*dx)**2+(y-b-t*dy)**2);
   }
   return Math.sqrt(squared);
 }
 const bounds=new WeakMap();
 function extent(poly){
   if(!bounds.has(poly)){
     const xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]);
     bounds.set(poly,[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]);
   }
   return bounds.get(poly);
 }
 function hitsFixed(plan,floor,x,y){
   return plan.obstacles?.[floor].some(poly=>{
     const [l,t,r,b]=extent(poly);
     return x>=l-5&&x<=r+5&&y>=t-5&&y<=b+5&&(inside(poly,x,y)||outlineDistance(poly,x,y)<=5);
   })||false;
 }
 // Compare the rotated base with both painted obstacles and other items
 // before accepting a drop or a turn. No screen or zoom coordinates here.
 function baseOutline(item){
   const {x,y}=item,{rx,ry,slope,round}=measure(item);
   const offsets=round?oval(-rx,-ry,rx,ry):[-rx,-ry,rx,-ry,rx,ry,-rx,ry];
   const poly=[];
   for(let j=0;j<offsets.length;j+=2){
     const dx=offsets[j];
     poly.push([x+dx,y-ry+offsets[j+1]+dx*slope]);
   }
   return poly;
 }
 function overlaps(a,b){
   const [l,t,r,d]=extent(a),[x,y,u,v]=extent(b);
   if(l>u+6||r<x-6||t>v+6||d<y-6)return false;
   if(a.some(([x,y])=>inside(b,x,y)||outlineDistance(b,x,y)<6)||
      b.some(([x,y])=>inside(a,x,y)||outlineDistance(a,x,y)<6))return true;
   // Two narrow bases can cross without any corner being inside the other.
   const side=([x,y],[u,v],[s,t])=>(s-x)*(v-y)-(t-y)*(u-x);
   return a.some((p,i)=>{
     const q=a[(i+1)%a.length];
     return b.some((c,j)=>{
       const d=b[(j+1)%b.length];
       return side(p,q,c)*side(p,q,d)<0&&side(c,d,p)*side(c,d,q)<0;
     });
   });
 }
 function initial(id,bag){
   const counts={...bag};
   return (plans[id]?.furniture||[]).flatMap(([type,floor,x,y,angle],i)=>{
     if(bag && !counts[type])return [];
     counts[type]--;
     return [{type,id:"loft-"+i,x,y,floor,angle}];
   });
 }
 function createWalker(id,initialItems=[]){
   const plan=plans[id], keys=new Map();
   const stairs=plan.stairs;
   const player={...xy(plan.start),floor:0,face:"down",moving:false,climb:null};
   let stick=null,lock=false,near=null;
   function blocked(x,y,items=[],floor=player.floor){
     return !inside(plan.floors[floor],x,y)||
       hitsFixed(plan,floor,x,y)||
       items.some(item=>item.floor===floor&&touches(item,x,y));
   }
   // A saved layout may predate the entrance clearance rule. Resolve
   // the spawn once, without changing the owner's furniture or walk path.
   if(blocked(player.x,player.y,initialItems)){
     const [x0,y0]=plan.start;
     let best=Infinity;
     const [l,t,r,b]=extent(plan.floors[0]);
     for(let y=t;y<=b;y+=6)for(let x=l;x<=r;x+=6){
       const distance=(x-x0)**2+(y-y0)**2;
       if(distance<best&&!blocked(x,y,initialItems)){
         player.x=x;player.y=y;best=distance;
       }
     }
   }
   function nearStair(items){
     if(!stairs)return false;
     const a=player.floor?stairs[stairs.length-1]:stairs[0];
     const length=dist(player.x,player.y,a);
     if(length>=(id<=2?96:88))return false;
     // A stair prompt must not pull a player through intervening furniture.
     const steps=Math.ceil(length/4);
     for(let i=1;i<=steps;i++){
       const x=player.x+(a[0]-player.x)*i/steps,y=player.y+(a[1]-player.y)*i/steps;
       if(blocked(x,y,items))return false;
     }
     const exit=player.floor?stairs[0]:stairs.at(-1);
     return !blocked(...exit,items,1-player.floor);
   }
   let furnishings=initialItems;
   function climb(auto=true){
     if(player.climb){player.climb.auto=auto;return}
     if(!nearStair(furnishings))return;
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
     if(nearStair(items))return {kind:"stairs",title:player.floor?"下楼":"上楼"};
     let best;
     for(const i of plan.points?[...plan.points,...items]:items){
       if(player.floor!==i.floor)continue;
       const {kind,title}=i.kind?{kind:i.kind,title:labels[i.kind]}:Room.interaction(i);
       if(!kind)continue;
       let d=i.approach?dist(player.x,player.y,i.approach):
         Math.hypot(player.x-i.x,(player.y-i.y)*1.1);
       if(i.footprint&&!i.approach){
         d=Math.min(d,outlineDistance(i.footprint,player.x,player.y)+58);
       }else if(!i.kind&&Room.occupiesFloor(i.type)){
         const {rx,ry,slope}=measure(i),dx=player.x-i.x;
         const edge=Math.hypot(Math.max(0,Math.abs(dx)-rx),
           Math.max(0,Math.abs(player.y-i.y+ry-dx*slope)-ry));
         d=Math.min(d,edge+58);
       }
       const rug=!i.kind&&!Room.catalog[i.type].height;
       const rank=d+(rug?140:i.type==="fern"?-32:0);
       if(d<(i.approach?94:i.kind?176:rug?95:158)&&(!best||best.rank>rank))best={kind,title,itemId:i.id,type:i.type,x:i.x,y:i.y,rank,contact:i.contact};
     }
     for(const obj of plan.props||[]){
       if(obj.floor!==player.floor)continue;
       const rank=obj.approach?dist(player.x,player.y,obj.approach):
         Math.min(Math.hypot(player.x-obj.x,(player.y-obj.y)*1.1),
           outlineDistance(obj.footprint,player.x,player.y)+58);
       if(rank<(obj.approach?64:130)&&(!best||rank<best.rank))best={...obj,rank,builtIn:true};
     }
     return best;
   }
   function advance(dt,items=[]){
     furnishings=items;
     let [vx,vy,speed]=stick||[0,0,1];
     for(const [a,b] of keys.values()){vx+=a;vy+=b}
     const len=Math.hypot(vx,vy),x=player.x,y=player.y;
     if(!len)lock=false;
     if(len){vx/=len;vy/=len}
     if(!player.climb && !lock && (player.floor?vy>.65:vy<-.65))climb(false);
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
   if(hitsFixed(plan,floor,x,y))return false;
   if(!ry)return true;
   const poly=baseOutline(item);
   if(plan.obstacles?.[floor].some(o=>overlaps(o,poly)))return false;
   const gate=plan.stairs?.[floor?plan.stairs.length-1:0];
   if(gate&&touches(item,...gate,35))return false;
   if(!floor&&touches(item,...plan.start,29))return false;
   if(player?.floor===floor && touches(item,player.x,player.y,18))return false;
   return !layout.items.some(other=>{
     if(other.id===item.id||other.floor!==floor)return false;
     return measure(other).ry&&overlaps(poly,baseOutline(other));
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
     saved=id?layout().items:[];
     walker=n?createWalker(id,saved):null;tracker=null;
     $("#game").classList.toggle("in-house",!!id);
     $("#house-level").hidden=!id;
     $("#decorate").hidden=false;
     $("#house-type").textContent=id>2?"换房型":"房型";
     if(id)loadArtwork(url());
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
     }
     if(!fits(id,draft,n,walker.player))return;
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
     if(plan.awning)patch(plan.awning);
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
