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
  const starter={...previousStarter,bed:[1,2],bookcase:[9,1],desk:[15,1],roundtable:[14,13]};
  function initial(positions=starter) {
    return {
      items: reference.items.map(item=>{
        const [x,y]=positions[item.type]||[item.x,item.y];
        return {...item,x,y};
      }),
      wall:"cream",
      floor:"oak",
    };
  }
  const originalLayouts=[reference.items,initial(previousStarter).items];
  function withReference(l) {
    // Only migrate a complete, untouched starter. A player's own design wins.
    if(l?.items.length===reference.items.length && originalLayouts.some(original=>
      original.every((item,index)=>Object.keys(item).every(k=>item[k]===l.items[index][k]))))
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
  const compass = item => sw.has(item.type) ? southwest : southeast;
  const heading = item => compass(item).indexOf(item.rotation);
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
    const [w,h]=dimensions(item), dx=x-item.x,dy=y-item.y;
    if(dx<0||dy<0||dx>=w||dy>=h)return false;
    if(["roundtable","rug","fern"].includes(item.type))
      return ((dx+.5)/w-.5)**2+((dy+.5)/h-.5)**2<=.211;
    return true;
  }
  function blocked(layout, x, y) {
    return layout.items.some(i=>catalog[i.type].solid && covers(i,x,y));
  }
  // Widths in illustration units. Use the same contact areas for placement
  // and for drawing both starter pieces and inventory copies.
  // A standing doll is 9.1 units high. Calibrate the furnishings against
  // that height, independent of device scale or inventory provenance.
  const actorUnits=9.1;
  const widths={bed:205,wardrobe:140,bookcase:122,desk:132,sofa:197,rug:202,
    nightstand:70,tablelamp:46,roundtable:135,stool:58,fern:90,chair:86,armchair:145,
    table:124,plant:88,lamp:92,console:121,catbed:98,wovenrug:193,rubber:92,
    cactus:48,pothos:52,books:48,mug:38,radio:51,candle:33,painting:68,clock:64,
    piano:164,kitchen:145,fridge:112,bathtub:178,basin:120,catfood:55};
  function frontWidth(item){
    return widths[item.type] || (catalog[item.type].small?38:90);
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
    if(turning){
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
    for(let x=Math.max(a.x,b.x);x<Math.min(a.x+w,b.x+u);x++)
      for(let y=Math.max(a.y,b.y);y<Math.min(a.y+h,b.y+v);y++)
        if(covers(a,x,y)&&covers(b,x,y))return true;
    if(la!==lb || la==="rug")return false;
    const p=contact(a),q=contact(b);
    return Math.hypot((p.x-q.x)/((p.width+q.width)*.43),
      (p.y-q.y)/((p.depth+q.depth)*.42))<1;
  }
  function fits(layout, item, occupied = []) {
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
    if (!catalog[item.type].solid) return true;
    for (let x = item.x; x < item.x + w; x++)
      for (let y = item.y; y < item.y + h; y++) {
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
    distance, nearby, landing,
    width,
    height,
    entry,
    door: reference.door,
    catalog,
    initial,
    withReference,
    dimensions, covers, widths, supports, reposition, heading, nextTurn, compass, actorUnits, frontWidth,
    blocked,
    fits,
    place,
    tones: ["cream", "sage", "rose", "sky", "honey"],
    walls: ["cream", "sage", "rose", "sky"],
    floors: ["oak", "walnut", "ivory", "honey", "tile", "terracotta"],
  };
});
