/* Original pixel artwork and shared geometry, no external game assets. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.DollTown = factory();
})(typeof window === "object" ? window : this, function () {
  "use strict";
  const lots = [3, 11, 19].flatMap((y) => [4, 14, 24, 34].map((x) => [x, y]));
  const shops = [4, 14, 24, 34].map((x) => [x, 27, 6, 4]);
  const furniture = [
    [3, 3, 4, 4],
    [16, 2, 5, 3],
    [10, 3, 3, 2],
    [3, 11, 4, 3],
    [18, 11, 2, 2],
  ];
  const colors = {
    rose: ["#ad657e", "#f3c4bb", "#7b4659"],
    sage: ["#6f8d72", "#d7dfb5", "#465f50"],
    sky: ["#6e94a2", "#c7dfe1", "#4c6578"],
    honey: ["#b18b54", "#f0d9a4", "#795934"],
  };
  const skins = { peach: "#f3c9a5", tan: "#c99066", cocoa: "#855840" };
  const hairs = { brown: "#795044", black: "#3e3641", cream: "#e5d3a0" };
  const inside = (x, y, r) =>
    x >= r[0] && y >= r[1] && x < r[0] + r[2] && y < r[1] + r[3];
  function walkable(room, x, y) {
    if (!Number.isInteger(x) || !Number.isInteger(y)) return false;
    const city = room === "city";
    return (
      x >= 1 &&
      y >= 1 &&
      x < (city ? 43 : 23) &&
      y < (city ? 35 : 17) &&
      !(
        city
          ? lots.map(([a, b]) => [a, b, 6, 4]).concat(shops, [[20, 26, 3, 3]])
          : furniture
      ).some((r) => inside(x, y, r))
    );
  }
  function path(room, from, to) {
    if (!walkable(room, ...to)) return [];
    const key = (x, y) => x + "," + y,
      queue = [from],
      previous = new Map([[key(...from), null]]);
    for (let n = 0; n < queue.length; n++) {
      const p = queue[n];
      if (p[0] === to[0] && p[1] === to[1]) {
        const result = [];
        let at = p;
        while (previous.get(key(...at))) {
          result.push(at);
          at = previous.get(key(...at));
        }
        return result.reverse();
      }
      for (const [dx, dy] of [
        [0, 1],
        [1, 0],
        [0, -1],
        [-1, 0],
      ]) {
        const next = [p[0] + dx, p[1] + dy],
          k = key(...next);
        if (walkable(room, ...next) && !previous.has(k)) {
          previous.set(k, p);
          queue.push(next);
        }
      }
    }
    return [];
  }
  function points(state) {
    if (state.room === "city")
      return lots
        .map(([x, y], i) => {
          const home = (state.houses || []).find((h) => h.lot === i);
          return {
            kind: "house",
            x: x + 2,
            y: y + 4,
            rect: [x, y, 6, 5],
            title: home ? home.title : "待入住的小家",
            home,
          };
        })
        .concat(
          shops.map(([x, y, w, h], i) => ({
            kind: ["inspiration", "mail", "tailor", "board"][i],
            title: ["灵感花房", "邮局 · 好友与消息", "裁缝小铺", "小镇告示牌"][
              i
            ],
            x: x + 2,
            y: y + h,
            rect: [x, y, w, h + 1],
          })),
        );
    return [
      { kind: "wardrobe", title: "衣柜", x: 18, y: 5, rect: [16, 2, 5, 4] },
      { kind: "album", title: "娃娃相册", x: 11, y: 5, rect: [10, 3, 3, 3] },
      { kind: "design", title: "设计书桌", x: 5, y: 14, rect: [3, 11, 4, 4] },
      { kind: "mail", title: "信箱", x: 19, y: 13, rect: [18, 11, 2, 3] },
      { kind: "exit", title: "出门逛逛", x: 11, y: 16, rect: [10, 16, 3, 1] },
    ];
  }
  function nearest(state) {
    return points(state)
      .filter((p) => Math.abs(p.x - state.x) + Math.abs(p.y - state.y) <= 2)
      .sort(
        (a, b) =>
          Math.abs(a.x - state.x) +
          Math.abs(a.y - state.y) -
          (Math.abs(b.x - state.x) + Math.abs(b.y - state.y)),
      )[0];
  }
  function rect(ctx, color, x, y, w, h) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function label(ctx, text, x, y, ink = "#574a46", paper = "#fff8e8") {
    ctx.font = "7px monospace";
    ctx.textAlign = "center";
    const t = Array.from(text || "")
        .slice(0, 11)
        .join(""),
      width = ctx.measureText(t).width + 8;
    rect(ctx, paper, x - width / 2, y - 8, width, 11);
    ctx.fillStyle = ink;
    ctx.fillText(t, x, y);
  }
  function tree(ctx, x, y) {
    rect(ctx, "#9a7853", x + 6, y + 15, 4, 10);
    rect(ctx, "#536f56", x, y + 6, 16, 14);
    rect(ctx, "#789063", x - 3, y + 4, 22, 11);
    rect(ctx, "#91a777", x + 2, y, 12, 8);
    rect(ctx, "#afc18b", x + 4, y + 2, 5, 3);
  }
  function house(ctx, x, y, palette, title, empty, shop) {
    const c = colors[palette] || colors.rose;
    rect(ctx, "#6b76572b", x - 3, y + 8, 104, 62);
    rect(ctx, "#d6b991", x, y + 8, 96, 53);
    rect(ctx, "#fff0ce", x + 3, y + 10, 90, 48);
    rect(ctx, "#c7a881", x + 1, y + 54, 94, 7);
    rect(ctx, c[2], x - 6, y + 4, 108, 16);
    rect(ctx, c[0], x - 3, y - 6, 102, 17);
    rect(ctx, c[0], x + 6, y - 15, 84, 10);
    rect(ctx, c[0], x + 18, y - 23, 60, 9);
    rect(ctx, c[1], x + 18, y - 22, 60, 3);
    for (let n = 0; n < 6; n++)
      rect(ctx, c[2] + "55", x + n * 16, y - 4, 2, 13);
    rect(ctx, "#967356", x + 35, y + 31, 16, 31);
    rect(ctx, "#745a49", x + 38, y + 34, 10, 28);
    rect(ctx, "#f1ce78", x + 45, y + 47, 2, 3);
    for (const a of [10, 65]) {
      rect(ctx, "#9d7b5f", x + a, y + 25, 21, 21);
      rect(ctx, "#b9d8cf", x + a + 2, y + 27, 17, 17);
      rect(ctx, "#fff2d5", x + a + 10, y + 27, 2, 17);
      rect(ctx, "#fff2d5", x + a + 2, y + 35, 17, 2);
      rect(ctx, c[0], x + a - 2, y + 46, 25, 3);
    }
    if (!empty) {
      for (const a of [14, 72]) {
        rect(ctx, "#789564", x + a, y + 51, 8, 7);
        rect(ctx, "#e3a5a0", x + a + 2, y + 49, 4, 4);
      }
    }
    if (shop) {
      rect(ctx, c[0], x - 3, y + 12, 102, 9);
      for (let n = 0; n < 9; n++)
        rect(ctx, "#f5e2c7", x + n * 12, y + 12, 6, 9);
    }
    label(
      ctx,
      title || "待入住",
      x + 48,
      y + 73,
      empty ? "#71685b" : "#574a46",
      empty ? "#e7e2c9" : "#fff8e8",
    );
  }
  function avatar(ctx, p, x, y, time, moving, mine) {
    const c = colors[p.outfit] || colors.rose,
      skin = skins[p.skin] || skins.peach,
      hair = hairs[p.hair] || hairs.brown;
    const step = moving ? Math.sin(time / 90) * 2 : 0;
    rect(ctx, "#59694c44", x - 5, y + 6, 11, 3);
    rect(ctx, "#695046", x - 4, y + 3 + step, 3, 4);
    rect(ctx, "#695046", x + 2, y + 3 - step, 3, 4);
    rect(ctx, c[2], x - 5, y - 6, 11, 10);
    rect(ctx, c[0], x - 4, y - 5, 9, 9);
    rect(ctx, c[1], x - 2, y - 3, 5, 2);
    rect(ctx, skin, x - 7, y - 4 + step, 3, 6);
    rect(ctx, skin, x + 5, y - 4 - step, 3, 6);
    rect(ctx, hair, x - 6, y - 19, 12, 12);
    rect(ctx, skin, x - 4, y - 15, 8, 8);
    rect(ctx, hair, x - 5, y - 17, 10, 4);
    rect(ctx, hair, x - 6, y - 13, 2, 7);
    if (p.direction !== "up") {
      rect(ctx, "#413840", x - 2, y - 11, 1, 2);
      rect(ctx, "#413840", x + 2, y - 11, 1, 2);
    }
    if (mine) {
      rect(ctx, "#fff8df", x - 2, y - 25, 5, 2);
      rect(ctx, c[0], x, y - 24, 1, 2);
    }
    label(
      ctx,
      p.user?.display_name || "旅行者",
      x,
      y - 29,
      mine ? "#71475b" : "#574a46",
    );
  }
  function interior(ctx, palette) {
    const c = colors[palette] || colors.rose;
    for (let y = 0; y < 18; y++)
      for (let x = 0; x < 24; x++) {
        rect(
          ctx,
          x === 0 || y === 0 || x === 23 || y === 17
            ? "#9d8068"
            : (x + y) % 2
              ? "#ead3ac"
              : "#efdcb9",
          x * 16,
          y * 16,
          16,
          16,
        );
        if (x > 0 && x < 23 && y > 0 && y < 17)
          rect(ctx, "#d9bc94", x * 16, y * 16 + 15, 16, 1);
      }
    rect(ctx, "#f8e9d0", 16, 16, 352, 13);
    rect(ctx, c[2], 16, 29, 352, 3);
    rect(ctx, c[0], 130, 120, 116, 77);
    rect(ctx, c[1], 134, 124, 108, 69);
    for (let i = 0; i < 8; i++)
      rect(ctx, "#fff3dd99", 139 + i * 13, 128, 4, 61);
    // Bed, wardrobe, album shelf, desk and letterbox share authoritative collision rectangles.
    rect(ctx, "#8a6954", 48, 48, 64, 64);
    rect(ctx, c[0], 51, 51, 58, 56);
    rect(ctx, "#fff1dd", 54, 52, 52, 15);
    rect(ctx, c[1], 52, 74, 56, 32);
    rect(ctx, "#815e49", 256, 32, 80, 48);
    rect(ctx, "#b48967", 259, 35, 74, 42);
    rect(ctx, "#e6c09a", 264, 40, 29, 33);
    rect(ctx, "#e6c09a", 300, 40, 29, 33);
    rect(ctx, "#815e49", 290, 55, 2, 5);
    rect(ctx, "#815e49", 301, 55, 2, 5);
    rect(ctx, "#8c6b53", 160, 48, 48, 32);
    for (let i = 0; i < 5; i++)
      rect(ctx, [c[0], c[2], "#ddaa7e"][i % 3], 164 + i * 8, 51, 5, 23);
    rect(ctx, "#9b7656", 48, 176, 64, 48);
    rect(ctx, "#cfab7d", 51, 178, 58, 37);
    rect(ctx, "#fff5df", 61, 181, 25, 22);
    rect(ctx, c[0], 63, 183, 21, 3);
    rect(ctx, "#6b8261", 94, 183, 9, 17);
    rect(ctx, c[2], 288, 176, 32, 32);
    rect(ctx, c[0], 291, 179, 26, 23);
    rect(ctx, "#fff1dc", 296, 185, 16, 10);
    rect(ctx, c[2], 296, 185, 16, 2);
    rect(ctx, "#b08c68", 160, 256, 48, 16);
    rect(ctx, c[0], 166, 257, 36, 10);
    label(ctx, "衣柜", 294, 95);
    label(ctx, "娃娃相册", 184, 95);
    label(ctx, "设计书桌", 80, 239);
    label(ctx, "信箱", 304, 224);
    label(ctx, "出门", 184, 272);
    rect(ctx, "#95795d", 21, 54, 19, 41);
    rect(ctx, "#b8d5c9", 23, 56, 15, 36);
    rect(ctx, "#fff4dc", 29, 56, 2, 36);
    rect(ctx, "#fff4dc", 23, 73, 15, 2);
    rect(ctx, "#a7ad7a", 344, 208, 15, 18);
    rect(ctx, "#7a916a", 340, 196, 23, 17);
    rect(ctx, "#d4aa8c", 345, 223, 14, 12);
  }
  function draw(ctx, state, width, height, options = {}) {
    const tile = options.tile || 32,
      scale = tile / 16,
      w = state.room === "city" ? 44 : 24,
      h = state.room === "city" ? 36 : 18;
    const me = (state.players || []).find(
      (p) => p.user?.id === options.myId,
    ) || { x: state.x, y: state.y, user: { display_name: "旅行者" } };
    const dx = Math.max(
      0,
      Math.min(w * tile - width, (me.drawX ?? me.x) * tile - width / 2),
    );
    const dy = Math.max(
      0,
      Math.min(h * tile - height, (me.drawY ?? me.y) * tile - height / 2),
    );
    const offsetX = w * tile < width ? (width - w * tile) / 2 : -dx,
      offsetY = h * tile < height ? (height - h * tile) / 2 : -dy;
    ctx.imageSmoothingEnabled = false;
    rect(
      ctx,
      state.room === "city" ? "#a8bb8b" : "#b6a080",
      0,
      0,
      width,
      height,
    );
    ctx.save();
    ctx.translate(Math.round(offsetX), Math.round(offsetY));
    ctx.scale(scale, scale);
    if (state.room === "city") {
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          const road =
            [7, 15, 23, 32].includes(y) || [11, 21, 31].includes(x) || y >= 31;
          rect(
            ctx,
            road
              ? (x + y) % 2
                ? "#deca9f"
                : "#e6d3aa"
              : (x * 17 + y * 7) % 5
                ? "#a9bd8c"
                : "#b1c494",
            x * 16,
            y * 16,
            16,
            16,
          );
          if (!road && (x * 13 + y * 31) % 9 === 0) {
            rect(ctx, "#90a879", x * 16 + 4, y * 16 + 10, 2, 3);
            rect(ctx, "#8da775", x * 16 + 8, y * 16 + 9, 2, 4);
          }
          if (!road && (x * 23 + y * 19) % 37 === 0) {
            rect(ctx, "#f2d3bc", x * 16 + 8, y * 16 + 8, 3, 3);
            rect(ctx, "#759468", x * 16 + 9, y * 16 + 11, 1, 4);
          }
        }
      for (let x = 1; x < 44; x += 4) {
        tree(ctx, x * 16, 0);
        tree(ctx, x * 16, 35 * 16);
      }
      for (let y = 3; y < 34; y += 4) {
        tree(ctx, 0, y * 16);
        tree(ctx, 43 * 16, y * 16);
      }
      lots.forEach(([x, y], i) => {
        const home = (state.houses || []).find((h) => h.lot === i);
        house(
          ctx,
          x * 16,
          y * 16,
          home?.palette || "honey",
          home ? home.owner.display_name + "的小家" : "待入住的小家",
          !home,
        );
      });
      shops.forEach(([x, y], i) =>
        house(
          ctx,
          x * 16,
          y * 16,
          ["sage", "sky", "rose", "honey"][i],
          ["灵感花房", "小镇邮局", "裁缝小铺", "小镇告示牌"][i],
          false,
          true,
        ),
      );
      rect(ctx, "#b2b995", 320, 430, 42, 34);
      rect(ctx, "#94b7b5", 324, 434, 34, 25);
      rect(ctx, "#d9ebe0", 334, 437, 14, 3);
      rect(ctx, "#d3d8b0", 334, 427, 12, 7);
    } else interior(ctx, state.visiting?.palette || state.home?.palette);
    if (options.target) {
      const [x, y] = options.target;
      rect(ctx, "#fff3d2", x * 16 + 3, y * 16 + 5, 10, 2);
      rect(ctx, "#b07689", x * 16 + 7, y * 16 + 2, 2, 8);
    }
    const now = options.time || 0;
    [...(state.players || [])]
      .sort((a, b) => (a.drawY ?? a.y) - (b.drawY ?? b.y))
      .forEach((p) =>
        avatar(
          ctx,
          p,
          (p.drawX ?? p.x) * 16 + 8,
          (p.drawY ?? p.y) * 16 + 11,
          now,
          p.moving,
          p.user?.id === options.myId,
        ),
      );
    if (options.night) {
      ctx.fillStyle = "#34355735";
      ctx.fillRect(0, 0, w * 16, h * 16);
    }
    ctx.restore();
    return {
      tile,
      offsetX,
      offsetY,
      at(px, py) {
        return [
          Math.floor((px - offsetX) / tile),
          Math.floor((py - offsetY) / tile),
        ];
      },
    };
  }
  return {
    lots,
    shops,
    furniture,
    walkable,
    path,
    points,
    nearest,
    draw,
    colors,
  };
});
