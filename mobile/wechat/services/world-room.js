/* Original room catalogue and grid model shared by the web and WeChat clients. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.DollRoom = factory();
})(typeof window === "object" ? window : this, function () {
  const catalog = {
    bed: { name: "木框软床", w: 4, h: 4, height: 3, solid: true },
    wardrobe: {
      name: "奶油衣柜",
      w: 5,
      h: 3,
      height: 5,
      solid: true,
      action: "wardrobe",
    },
    bookcase: {
      name: "娃娃相册柜",
      w: 3,
      h: 2,
      height: 4,
      solid: true,
      action: "album",
    },
    desk: {
      name: "手作书桌",
      w: 4,
      h: 3,
      height: 2,
      solid: true,
      action: "design",
    },
    mailbox: {
      name: "小小信箱",
      w: 2,
      h: 2,
      height: 2,
      solid: true,
      action: "mail",
    },
    sofa: { name: "云朵沙发", w: 4, h: 2, height: 2, solid: true },
    table: { name: "圆角茶几", w: 3, h: 2, height: 1, solid: true },
    chair: { name: "木背小椅", w: 1, h: 1, height: 2, solid: true },
    plant: { name: "龟背竹", w: 1, h: 1, height: 3, solid: true },
    flowers: { name: "花束与陶瓶", w: 1, h: 1, height: 2, solid: true },
    lamp: { name: "暖光落地灯", w: 1, h: 1, height: 4, solid: true },
    rug: { name: "柔软圆毯", w: 6, h: 4, height: 0, solid: false },
    stool: { name: "圆木凳", w: 1, h: 1, height: 1, solid: true },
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
  ];
  function initial() {
    return {
      items: defaults.map(([type, x, y], i) => ({
        id: "default-" + i,
        type,
        x,
        y,
        rotation: 0,
        tone: ["bed", "sofa"].includes(type) ? "sage" : "cream",
      })),
      wall: "cream",
      floor: "oak",
    };
  }
  function dimensions(item) {
    const s = catalog[item.type];
    return item.rotation % 2 ? [s.h, s.w] : [s.w, s.h];
  }
  function blocked(layout, x, y) {
    return layout.items.some((i) => {
      const [w, h] = dimensions(i);
      return (
        catalog[i.type].solid &&
        x >= i.x &&
        x < i.x + w &&
        y >= i.y &&
        y < i.y + h
      );
    });
  }
  function fits(layout, item, occupied = []) {
    const [w, h] = dimensions(item);
    if (item.x < 1 || item.y < 1 || item.x + w > 23 || item.y + h > 17)
      return false;
    if (!catalog[item.type].solid) return true;
    for (let x = item.x; x < item.x + w; x++)
      for (let y = item.y; y < item.y + h; y++) {
        if (
          (x === 11 && y >= 14 && y <= 16) ||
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
    for (let y = 2; y < 16; y++)
      for (let x = 2; x < 22; x++) {
        const p = { ...item, x, y };
        if (fits(layout, p, occupied)) return p;
      }
    return null;
  }
  return {
    catalog,
    initial,
    dimensions,
    blocked,
    fits,
    place,
    tones: ["cream", "sage", "rose", "sky", "honey"],
    walls: ["cream", "sage", "rose", "sky"],
    floors: ["oak", "walnut", "ivory"],
  };
});
