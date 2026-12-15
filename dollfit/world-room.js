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
  function initial() {
    return {
      items: reference.items.map(item=>({...item})),
      wall:"cream",
      floor:"oak",
    };
  }
  function withReference(l) {
    if (l?.wall === "cream" && l.floor === "oak" && l.items.length === defaults.length &&
      l.items.every((item, index) => {
        const [type,x,y] = defaults[index];
        return item.id === "default-"+index && item.type === type && item.x === x && item.y === y &&
          item.rotation === 0 && item.tone === (["bed","sofa"].includes(type) ? "sage" : "cream");
      })) return initial();
    return l;
  }
  function dimensions(item) {
    const s = catalog[item.type];
    return item.rotation % 2 ? [s.h, s.w] : [s.w, s.h];
  }
  function covers(item,x,y) {
    const [w,h]=dimensions(item), dx=x-item.x,dy=y-item.y;
    if(dx<0||dy<0||dx>=w||dy>=h)return false;
    if(["roundtable","rug","fern"].includes(item.type))
      return ((dx+.5)/w-.5)**2+((dy+.5)/h-.5)**2<=.211;
    return true;
  }
  function blocked(layout, x, y) {
    return layout.items.some((i) => {
      const [w, h] = dimensions(i);
      return (
        catalog[i.type].solid &&
        covers(i,x,y)
      );
    });
  }
  function fits(layout, item, occupied = []) {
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
    if (!catalog[item.type].solid) return true;
    for (let x = item.x; x < item.x + w; x++)
      for (let y = item.y; y < item.y + h; y++) {
        if(!covers(item,x,y))continue;
        if (
          (x === entry[0] && y >= entry[1]) ||
          occupied.some((p) => p[0] === x && p[1] === y) ||
          blocked(
            { ...layout, items: layout.items.filter((i) => i.id !== item.id) },
            x,
            y,
          )
        )
          return false;
      }
    return true;
  }
  function place(layout, item, occupied = []) {
    const wall = catalog[item.type].mount === "wall";
    for (let y = wall ? 1 : 2; y < height - 2; y++)
      for (let x = wall ? 1 : 2; x < width - 2; x++) {
        const p = {
          ...item,
          x,
          y,
          rotation: wall ? (y === 1 ? 0 : 3) : item.rotation,
        };
        if (fits(layout, p, occupied)) return p;
      }
    return null;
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
    dimensions, covers,
    blocked,
    fits,
    place,
    tones: ["cream", "sage", "rose", "sky", "honey"],
    walls: ["cream", "sage", "rose", "sky"],
    floors: ["oak", "walnut", "ivory", "honey", "tile", "terracotta"],
  };
});
