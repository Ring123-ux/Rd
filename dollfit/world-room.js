/* Original room catalogue and grid model shared by the web and WeChat clients. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./world-town-data").room);
  else root.DollRoom = factory(root.DollTownData.room);
})(typeof window === "object" ? window : this, function (room) {
  const { width, height, entry, reference } = room;
  const catalog = {
    bed: {
      name: "森林好梦床",
      w: 4,
      h: 4,
      height: 3,
      solid: true,
      category: "bedroom",
    },
    wardrobe: {
      name: "百叶衣橱",
      w: 5,
      h: 3,
      height: 5,
      solid: true,
      action: "wardrobe",
      category: "bedroom",
    },
    bookcase: {
      name: "满满故事书架",
      w: 3,
      h: 2,
      height: 4,
      solid: true,
      action: "album",
      category: "study",
    },
    desk: {
      name: "橡木写字台",
      w: 4,
      h: 3,
      height: 2,
      solid: true,
      action: "design",
      category: "study",
      surface: 1.5228,
    },
    mailbox: {
      name: "复古邮筒",
      w: 2,
      h: 2,
      height: 2,
      solid: true,
      category: "objects",
    },
    sofa: {
      name: "苔绿双人沙发",
      w: 4,
      h: 2,
      height: 2,
      solid: true,
      category: "living",
    },
    table: {
      name: "圆角茶几",
      w: 3,
      h: 2,
      height: 1,
      solid: true,
      category: "living",
      surface: 0.94,
    },
    chair: {
      name: "弯木靠背椅",
      w: 1,
      h: 1,
      height: 2,
      solid: true,
      category: "study",
    },
    plant: {
      name: "龟背竹朋友",
      w: 1,
      h: 1,
      height: 3,
      solid: true,
      category: "green",
    },
    flowers: {
      name: "窗边小雏菊",
      w: 1,
      h: 1,
      height: 2,
      solid: true,
      category: "green",
    },
    lamp: {
      name: "蘑菇落地灯",
      w: 1,
      h: 1,
      height: 4,
      solid: true,
      category: "living",
    },
    rug: {
      name: "云朵圆地毯",
      w: 6,
      h: 4,
      height: 0,
      solid: false,
      category: "living",
    },
    stool: {
      name: "圆木凳",
      w: 1,
      h: 1,
      height: 1,
      solid: true,
      category: "living",
    },
    armchair: {
      name: "午后阅读椅",
      w: 2,
      h: 2,
      height: 3,
      solid: true,
      category: "living",
    },
    roundtable: {
      name: "小圆餐桌",
      w: 3,
      h: 3,
      height: 2,
      solid: true,
      category: "living",
      surface: 1.5416,
    },
    console: {
      name: "藤编边柜",
      w: 3,
      h: 1,
      height: 2,
      solid: true,
      category: "living",
      surface: 1.4476,
    },
    wovenrug: {
      name: "手织方地毯",
      w: 5,
      h: 4,
      height: 0,
      solid: false,
      category: "living",
    },
    nightstand: {
      name: "床头小柜",
      w: 2,
      h: 2,
      height: 2,
      solid: true,
      category: "bedroom",
      surface: 1.128,
    },
    catbed: {
      name: "奶糖的小窝",
      w: 2,
      h: 2,
      height: 1,
      solid: true,
      category: "bedroom",
    },
    fern: {
      name: "蓬松小蕨",
      w: 2,
      h: 2,
      height: 2,
      solid: true,
      category: "green",
    },
    rubber: {
      name: "橡皮树",
      w: 2,
      h: 2,
      height: 4,
      solid: true,
      category: "green",
    },
    cactus: {
      name: "软萌仙人掌",
      w: 1,
      h: 1,
      height: 2,
      solid: false,
      category: "green",
      small: true,
    },
    pothos: {
      name: "小小绿萝",
      w: 1,
      h: 1,
      height: 2,
      solid: false,
      category: "green",
      small: true,
    },
    tablelamp: {
      name: "布罩床头灯",
      w: 1,
      h: 1,
      height: 2,
      solid: false,
      category: "objects",
      small: true,
    },
    books: {
      name: "翻开的故事",
      w: 1,
      h: 1,
      height: 1,
      solid: false,
      category: "objects",
      small: true,
    },
    mug: {
      name: "冒热气的茶",
      w: 1,
      h: 1,
      height: 1,
      solid: false,
      category: "objects",
      small: true,
    },
    radio: {
      name: "复古小收音机",
      w: 1,
      h: 1,
      height: 1,
      solid: false,
      category: "objects",
      small: true,
    },
    candle: {
      name: "暖香蜡烛",
      w: 1,
      h: 1,
      height: 1,
      solid: false,
      category: "objects",
      small: true,
    },
    painting: {
      name: "森林小画框",
      w: 2,
      h: 1,
      height: 2,
      solid: false,
      category: "objects",
      mount: "wall",
    },
    clock: {
      name: "木边小挂钟",
      w: 1,
      h: 1,
      height: 1,
      solid: false,
      category: "objects",
      mount: "wall",
    },
    piano: {
      name: "旧时光立式琴",
      w: 3,
      h: 2,
      height: 3,
      solid: true,
      category: "study",
    },
    kitchen: {
      name: "乡间料理台",
      w: 4,
      h: 2,
      height: 3,
      solid: true,
      category: "kitchen",
      surface: 1.7296,
    },
    fridge: {
      name: "奶油小冰箱",
      w: 2,
      h: 2,
      height: 4,
      solid: true,
      category: "kitchen",
    },
    bathtub: {
      name: "泡泡浴缸",
      w: 4,
      h: 2,
      height: 2,
      solid: true,
      category: "kitchen",
    },
    basin: {
      name: "清晨洗手台",
      w: 2,
      h: 2,
      height: 2,
      solid: true,
      category: "kitchen",
    },
    catfood: {
      name: "奶糖的饭碗",
      w: 1,
      h: 1,
      height: 1,
      solid: true,
      category: "objects",
    },
  };
  const collection = [
    ["edition01","bed","格纹星夜床"],
    ["edition02","sofa","杏桃软沙发"],
    ["edition03","wardrobe","云廊藤编衣柜"],
    ["edition04","bookcase","月庭书架"],
    ["edition05","bed","珍珠贝壳床"],
    ["edition06","sofa","松针格纹沙发"],
    ["edition07","desk","晴湾缝纫台"],
    ["edition08","wardrobe","栗果衣柜"],
    ["edition09","bookcase","灯塔书架"],
    ["edition10","sofa","琥珀绒沙发"],
    ["edition11","bed","月牙星光床"],
    ["edition12","wardrobe","青瓷格栅衣柜"],
    ["edition13","sofa","蜜糖格纹沙发"],
    ["edition14","bed","雪松暖冬床"],
    ["edition15","wardrobe","三原色衣柜"],
    ["edition16","bookcase","青苔拱门书架"],
    ["edition17","desk","红砖缝纫台"],
    ["edition18","bed","荷风竹帐床"],
    ["edition19","sofa","樱桃剧院沙发"],
    ["edition20","wardrobe","远行箱衣柜"],
  ];
  for(const [id,base,name] of collection) catalog[id]={...catalog[base],base,name};
  const baseType=type=>catalog[type]?.base||type;
  const defaults = [
    ["bed", 3, 3],
    ["wardrobe", 16, 2],
    ["bookcase", 10, 3],
    ["desk", 3, 11],
    ["mailbox", 18, 11],
    ["rug", 9, 7],
    ["sofa", 5, 7],
    ["table", 13, 9],
    ["plant", 21, 3],
    ["plant", 21, 13],
    ["flowers", 2, 9],
    ["lamp", 8, 3],
    ["kitchen", 16, 7],
    ["fridge", 21, 7],
    ["armchair", 8, 11],
    ["nightstand", 8, 5],
    ["pothos", 8, 5],
    ["tablelamp", 9, 5],
    ["books", 4, 11],
    ["mug", 14, 9],
    ["catbed", 18, 14],
    ["catfood", 20, 14],
  ];
  for (const [type,name] of Object.entries({rose:"蔷薇",daisy:"小雏菊",tulip:"郁金香",iris:"鸢尾"}))
    catalog[type]={name,w:2,h:2,height:3,solid:true,category:"green"};
  // Place the new knitted pieces on real cells. Keep the lamp on the
  // nightstand, the stool in front of the desk and the wardrobe clear.
  const previousStarter = {desk:[14,1],wardrobe:[21,1],sofa:[5,12],tablelamp:[1,7],stool:[16,5],fern:[25,6]};
  const oldStarter={...previousStarter,bed:[1,2],bookcase:[9,1],desk:[15,1],roundtable:[14,13]};
  const starter={...oldStarter,bed:[1,2],bookcase:[10,1],desk:[15,1],stool:[16,5],
    wardrobe:[23,1],fern:[25,8],sofa:[6,12]};
  function initial(positions=starter) {
    return {
      items: reference.items.map(item=>{
        const [x,y]=positions[item.type]||[item.x,item.y];
        const rotation=positions===starter&&item.type==="wardrobe"?1:item.rotation;
        return {...item,x,y,rotation};
      }),
      wall:"cream",
      floor:"oak",
    };
  }
  const originalLayouts=[reference.items,initial(previousStarter).items,initial(oldStarter).items];
  function withReference(l) {
    // Only migrate a complete, untouched starter. A player's own design wins.
    if(l?.items.length===reference.items.length && originalLayouts.some(original=>
      original.every((item,index)=>l.items[index].angle==null && Object.keys(item).every(k=>item[k]===l.items[index][k]))))
      return {...l,items:initial().items};
    if (l?.wall === "cream" && l.floor === "oak" && l.items.length === defaults.length &&
      l.items.every((item, index) => {
        const [type,x,y] = defaults[index];
        return item.id === "default-"+index && item.type === type && item.x === x && item.y === y &&
          item.rotation === 0 && item.tone === (["bed","sofa"].includes(type) ? "sage" : "cream");
      })) return initial();
    return l;
  }
  // Keep the four original diagonal save codes. 4,5,6,7 are down,
  // left, up and right. The illustrator drew some front views facing SW.
  const sw = new Set(["bookcase","desk","nightstand","chair","piano","console","kitchen","fridge","basin","radio","bathtub","table"]);
  const southeast=[4,1,5,2,6,3,7,0], southwest=[4,0,5,2,6,3,7,1];
  const compass = item => sw.has(baseType(item.type)) ? southwest : southeast;
  const heading = item => compass(item).indexOf(item.rotation);
  const degrees=item=>item.angle??heading(item)*45;
  function turnTo(item,value){
    const angle=(Math.round(value)%360+360)%360;
    return {angle,rotation:compass(item)[Math.round(angle/45)%8]};
  }
  function position(item,x,y){
    const [w,h]=dimensions(item);
    const fit=(n,max)=>Math.round(Math.max(1,Math.min(max,n))*1000)/1000;
    x=fit(x,width-1-w);y=fit(y,height-1-h);
    if(catalog[item.type].mount==="wall"){
      if(x<y)x=1;else y=1;
    }
    return {x,y};
  }
  const nextTurn = item => compass(item)[(heading(item)+1)%8];
  function dimensions(item) {
    const s=catalog[item.type];
    if(item.rotation>=4 && s.w!==s.h && !s.mount){
      // Halfway between the two diagonal axes. Preserve occupied area
      // and keep the centre on the same whole/half-cell lattice.
      const side=Math.round(Math.sqrt(s.w*s.h));
      return [side,Math.ceil(s.w*s.h/side)];
    }
    return item.rotation%2 ? [s.h,s.w] : [s.w,s.h];
  }
  function covers(item,x,y) {
    const [w,h]=dimensions(item), dx=x-Math.round(item.x),dy=y-Math.round(item.y);
    if(dx<0||dy<0||dx>=w||dy>=h)return false;
    if(["roundtable","rug","fern"].includes(item.type))
      return ((dx+.5)/w-.5)**2+((dy+.5)/h-.5)**2<=.211;
    return true;
  }
  // A small accessory on a table shares the support's cell. On the floor
  // it needs its own collision, without changing which layers can stack.
  function occupiesFloor(type) {
    return catalog[type].solid || !!catalog[type].small;
  }
  function blocked(layout, x, y) {
    return layout.items.some(i=>occupiesFloor(i.type) && covers(i,x,y));
  }
  // Widths in illustration units. Use the same contact areas for placement
  // and for drawing both starter pieces and inventory copies.
  // A standing doll is 9.1 units high. Calibrate the furnishings against
  // that height, independent of device scale or inventory provenance.
  const actorUnits=9.1;
  const widths={bed:252,wardrobe:158,bookcase:135,desk:148,sofa:248,rug:228,
    nightstand:80,tablelamp:52,roundtable:153,stool:66,fern:101,chair:104,armchair:202,
    table:124,plant:88,lamp:92,console:121,catbed:98,wovenrug:193,rubber:92,
    cactus:48,pothos:52,books:48,mug:38,radio:51,candle:33,painting:68,clock:64,
    piano:164,kitchen:145,fridge:112,bathtub:178,basin:120,catfood:55};
  function frontWidth(item){
    if(catalog[item.type].base)return widths[baseType(item.type)];
    return (widths[item.type] || (catalog[item.type].small?38:90)) * (item.type in starter || ['nightstand','tablelamp','rug','chair','armchair'].includes(item.type)?1:1.13);
  }
  function contact(i) {
    const [w,h]=dimensions(i);
    const {axisX:[ax,ay],axisY:[bx,by]}=reference;
    const x=i.x+w/2-1, y=i.y+h/2-1;
    return {x:reference.origin[0]+x*ax+y*bx,y:reference.origin[1]+x*ay+y*by,
      width:frontWidth(i),
      depth:w*ay+h*by};
  }
  function layer(i) {
    const s=catalog[i.type];
    return s.mount==="wall"?"wall":!s.height?"rug":s.small?"object":"floor";
  }
  function supports(parent,item) {
    if(!catalog[parent.type].surface || !catalog[item.type].small)return false;
    const [w,h]=dimensions(parent);
    return item.x>=parent.x && item.x<parent.x+w && item.y>=parent.y && item.y<parent.y+h;
  }
  function reposition(layout,item,change,occupied=[]) {
    const next={...item,...change}, [w,h]=dimensions(item), [nw,nh]=dimensions(next);
    const turning=next.rotation!==item.rotation;
    if(change.rotation!=null && change.angle==null)delete next.angle;
    if(turning && change.angle!=null){
      Object.assign(next,position(next,item.x===1?1:item.x+(w-nw)/2,item.y===1?1:item.y+(h-nh)/2));
    }else if(turning){
      // Use differences of integer offsets so eight turns do not walk
      // an odd-sized cabinet across the floor.
      if(change.x==null)next.x=item.x===1?1:Math.max(1,Math.min(width-1-nw,item.x+Math.floor(w/2)-Math.floor(nw/2)));
      if(change.y==null)next.y=item.y===1?1:Math.max(1,Math.min(height-1-nh,item.y+Math.floor(h/2)-Math.floor(nh/2)));
    }
    const moved=layout.items.map(child=>{
      if(child.id===item.id)return next;
      if(!supports(item,child))return child;
      let dx=child.x-item.x,dy=child.y-item.y;
      // A 45-degree turn of a square tabletop does not create a new
      // grid cell. Change the decoration cell on each completed quarter.
      if(turning){
        const quarter=t=>Math.floor(((heading(t)+(sw.has(t.type)?7:1))%8)/2);
        const turns=item.rotation<4 && next.rotation<4
          ? (next.rotation-item.rotation+4)%4
          : (quarter(next)-quarter(item)+4)%4;
        let cw=w,ch=h;
        for(let i=0;i<turns;i++){
          [dx,dy]=[ch-1-dy,dx];
          [cw,ch]=[ch,cw];
        }
        dx=Math.min(nw-1,Math.floor((dx+.5)*nw/cw));
        dy=Math.min(nh-1,Math.floor((dy+.5)*nh/ch));
      }
      return {...child,x:next.x+dx,y:next.y+dy};
    });
    const result={...layout,items:moved};
    return moved.every((entry,i)=>entry===layout.items[i]||fits(result,entry,occupied)) ? result : null;
  }
  function conflict(a,b) {
    const la=layer(a),lb=layer(b);
    if(la!==lb && (la==="wall"||lb==="wall"||la==="rug"||lb==="rug"||
      catalog[a.type].surface||catalog[b.type].surface))return false;
    const [w,h]=dimensions(a),[u,v]=dimensions(b);
    for(let x=Math.max(Math.round(a.x),Math.round(b.x));x<Math.min(Math.round(a.x)+w,Math.round(b.x)+u);x++)
      for(let y=Math.max(Math.round(a.y),Math.round(b.y));y<Math.min(Math.round(a.y)+h,Math.round(b.y)+v);y++)
        if(covers(a,x,y)&&covers(b,x,y))return true;
    if(la!==lb || la==="rug")return false;
    const p=contact(a),q=contact(b);
    return Math.hypot((p.x-q.x)/((p.width+q.width)*.43),
      (p.y-q.y)/((p.depth+q.depth)*.42))<1;
  }
  function fits(layout, item, occupied = []) {
    if(!Number.isFinite(item.x)||!Number.isFinite(item.y))return false;
    if(item.angle!=null&&(!Number.isInteger(item.angle)||item.angle<0||item.angle>=360))return false;
    if(!Number.isInteger(item.rotation)||item.rotation<0||item.rotation>7)return false;
    const [w, h] = dimensions(item);
    if (item.x < 1 || item.y < 1 || item.x + w >= width || item.y + h >= height)
      return false;
    if (catalog[item.type].mount === "wall" && item.x !== 1 && item.y !== 1)
      return false;
    if (
      catalog[item.type].mount === "wall" &&
      ((item.y === 1 && item.x < 9 && item.x + w > 5) ||
        (item.x === 1 && item.y < 9 && item.y + h > 5))
    )
      return false;
    if(layout.items.some(i=>i.id!==item.id && conflict(item,i)))return false;
    if (!occupiesFloor(item.type)) return true;
    const cx=Math.round(item.x), cy=Math.round(item.y);
    for (let x=cx;x<cx+w;x++)
      for(let y=cy;y<cy+h;y++) {
        if(!covers(item,x,y))continue;
        if (
          (x === entry[0] && y >= entry[1]) ||
          (x===reference.door[0] && y===reference.door[1]) ||
          occupied.some((p) => p[0] === x && p[1] === y)
        )
          return false;
      }
    return true;
  }
  function place(layout, item, occupied = []) {
    const wall = catalog[item.type].mount === "wall";
    let best=null,clearance=-Infinity;
    const peers=layout.items.filter(i=>layer(i)===layer(item)).map(contact);
    for (let y = 1; y < height - 1; y++)
      for (let x = 1; x < width - 1; x++) {
        const p = {
          ...item,
          x,
          y,
          rotation: wall ? (y === 1 ? 0 : 3) : item.rotation,
        };
        if (!fits(layout,p,occupied))continue;
        const c=contact(p);
        // Prefer open space over the first legal cell behind another item.
        const gap=Math.min(100,...peers.map(q=>Math.hypot(c.x-q.x,(c.y-q.y)*1.15)-(c.width+q.width)/2));
        // Keep new pieces away from the foreground porch and railing.
        const left=c.x-c.width/2;
        const [pw,ph]=dimensions(p);
        const edge=Math.min(width-1-x-pw,height-1-y-ph);
        const score=gap-Math.hypot(x-14,y-9)*2-(left<185?150:0)
          - Math.max(0,2-edge)*c.width*.18;
        if(score>clearance){best=p;clearance=score}
      }
    return best;
  }
  // Item roles are shared by the isometric house and the furnished floor plans.
  const interactions={
    wardrobe:["wardrobe","打开衣柜"],desk:["design","设计衣服"],bookcase:["books","翻看设计集"],
    bed:["sleep","躺下"],sofa:["sit","坐下"],chair:["sit","坐下"],armchair:["sit","坐下"],stool:["sit","坐下"],
    rug:["sit","坐下"],wovenrug:["sit","坐下"],
    tablelamp:["light","开灯"],lamp:["light","开灯"],candle:["light","点燃蜡烛"],
    table:["tea","喝茶"],roundtable:["tea","喝茶"],mug:["tea","喝茶"],
    books:["books","翻看设计集"],piano:["piano","弹琴"],radio:["radio","听音乐"],
    catbed:["pets","看看宠物"],catfood:["pets","看看宠物"],clock:["time","看时间"],
    kitchen:["cook","做点心"],fridge:["cold","拿饮料"],bathtub:["bubbles","放泡泡"],basin:["wash","洗手"],
    painting:["look","欣赏画作"],nightstand:["look","查看床头柜"],console:["look","查看边柜"],
    mailbox:["look","看看邮筒"]
  };
  for(const key of ["plant","flowers","cactus","pothos","rubber","fern","rose","iris","tulip","daisy"])
    interactions[key]=["water","浇水"];
  function interaction(item){
    const [kind,title]=interactions[baseType(item.type)]||["look","查看"];
    return {kind,title,type:item.type,itemId:item.id};
  }
  // Distances use grid cells at the feet, identical to the server check.
  function distance(item, x, y) {
    const [w,h] = dimensions(item);
    return Math.hypot(Math.max(0,item.x-x,x-item.x-w+1), Math.max(0,item.y-y,y-item.y-h+1));
  }
  function nearby(s, preferred) {
    if (!s.room.startsWith("home:")) return [];
    const items = s.visiting?.room_layout?.items || initial().items;
    return items.filter(i => distance(i,s.x,s.y) <= 2.25)
      .sort((a,b) => Number(b.id===preferred)-Number(a.id===preferred) ||
        Number(!catalog[a.type].height)-Number(!catalog[b.type].height) ||
        distance(a,s.x,s.y)-distance(b,s.x,s.y));
  }
  function landing(s, item, occupied) {
    const layout = s.visiting?.room_layout || initial();
    const [w,h] = dimensions(item), x=Math.round(s.x), y=Math.round(s.y);
    let best=null, score=Infinity;
    for(let a=x-w-1;a<=x+2;a++) for(let b=y-h-1;b<=y+2;b++) {
      const test = {...item,x:a,y:b};
      if (distance(test,s.x,s.y)>2.25 || !fits(layout,test,occupied)) continue;
      const dx=a+(w-1)/2-s.x, dy=b+(h-1)/2-s.y;
      const d=Math.hypot(dx,dy) + (a===item.x && b===item.y ? 5:0);
      if(d<score) { best=test; score=d; }
    }
    return best;
  }
  return {
    distance, nearby, landing, interaction, interactions,
    width,
    height,
    entry,
    door: reference.door,
    catalog, baseType, collection,
    initial,
    withReference,
    dimensions, covers, widths, supports, reposition, heading, degrees, turnTo, position, nextTurn, compass, actorUnits, frontWidth,
    blocked, occupiesFloor,
    fits,
    place,
    tones: ["cream", "sage", "rose", "sky", "honey"],
    walls: ["cream", "sage", "rose", "sky"],
    floors: ["oak", "walnut", "ivory", "honey", "tile", "terracotta"],
  };
});
