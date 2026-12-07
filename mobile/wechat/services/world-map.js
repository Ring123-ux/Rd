/* Shared isometric geometry, local camera, and authorized Mosslight artwork. */
(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(
      require("./world-room"),
      require("./world-art"),
      require("./world-camera"),
      require("./world-terrain"),
      require("./world-landscape"),
      require("./world-collision"),
    );
  else
    root.DollTown = factory(
      root.DollRoom,
      root.DollTownArt,
      root.DollTownCamera,
      root.DollTownTerrain,
      root.DollTownLandscape,
      root.DollTownCollision,
    );
})(
  typeof window === "object" ? window : this,
  function (Room, Art, Camera, Terrain, Landscape, Collision) {
    "use strict";
    const lots = Terrain.data.lots,
      shops = Terrain.data.shops;
    const colors = {
        rose: ["#ac7288", "#eed5d8", "#795366"],
        sage: ["#809780", "#dce5cc", "#596e59"],
        sky: ["#8ba7b0", "#dce9e9", "#5f7e88"],
        honey: ["#b59465", "#f1e1be", "#856547"],
        cream: ["#c2ac92", "#fff4dd", "#91785e"],
      },
      layouts = new Map();
    const inside = (x, y, r) =>
      x >= r[0] && y >= r[1] && x < r[0] + r[2] && y < r[1] + r[3];
    function configure(room, value) {
      if (room !== "city") layouts.set(room, value || Room.initial());
    }
    function layout(room) {
      return layouts.get(room) || Room.initial();
    }
    function walkable(room, x, y) {
      const city = room === "city";
      if (city) return Terrain.walkable(x, y);
      return (
        Number.isInteger(x) &&
        Number.isInteger(y) &&
        x >= 1 &&
        y >= 1 &&
        x < 23 &&
        y < 17 &&
        !Room.blocked(layout(room), x, y)
      );
    }
    function path(room, from, to) {
      from = from.map((v) => Math.floor(v + 0.5));
      if (!walkable(room, ...to)) return [];
      const city = room === "city", width = city ? Terrain.data.width : 24,
        height = city ? Terrain.data.height : 18;
      if (from[0]<0 || from[0]>=width || from[1]<0 || from[1]>=height) return [];
      const start = from[1]*width+from[0], target = to[1]*width+to[0];
      if (start === target) return [];
      const queue = new Int32Array(width*height), prev = new Int32Array(width*height);
      prev.fill(-1);
      queue[0] = start;
      prev[start] = start;
      let count = 1;
      const open = city ? Terrain.walkable : (x,y) => walkable(room,x,y);
      for (let n = 0; n < count; n++) {
        const key = queue[n];
        if (key === target) {
          const result = [];
          for (let at=key;at!==start;at=prev[at]) {
            result.push([at%width,Math.floor(at/width)]);
          }
          return result.reverse();
        }
        const x = key % width, y = Math.floor(key / width);
        for (const [dx, dy] of [
          [0, 1],
          [1, 0],
          [0, -1],
          [-1, 0],
        ]) {
          const a=x+dx,b=y+dy,k=b*width+a;
          if (open(a,b) && prev[k] === -1) {
            prev[k] = key;
            queue[count++] = k;
          }
        }
      }
      return [];
    }
    function points(s) {
      if (s.room === "city")
        return lots
          .concat(shops.map((p) => p.slice(0, 2)))
          .map(([x, y], i) => {
            const isHome = i < lots.length,
              home = isHome ? (s.houses || []).find((h) => h.lot === i) : null,
              shop = isHome ? null : shops[i - lots.length],
              vacant = Array.isArray(s.vacancies) && s.vacancies.includes(i);
            return {
              kind:
                isHome
                  ? "house"
                  : ["inspiration", "mail", "tailor", "board"][i - lots.length],
              title:
                isHome
                  ? home?.title || (vacant ? "待入住的小家" : "住宅")
                  : ["灵感花房", "邮局 · 好友与消息", "裁缝小铺", "小镇告示牌"][
                      i - lots.length
                    ],
              x: x + 2,
              y: y + (shop?.[3] || 4),
              rect: [x, y, shop?.[2] || 6, (shop?.[3] || 4) + 1],
              lot: isHome ? i : null,
              vacant,
              home,
            };
          })
          .concat(
            Terrain.data.places.map((p) => ({
              kind: "place",
              placeId: p.id,
              title: p.name,
              x: p.target[0],
              y: p.target[1],
              rect: p.rect,
              description: p.description,
            })),
          );
      return layout(s.room)
        .items.filter((i) => Room.catalog[i.type].action)
        .map((i) => {
          const [w, h] = Room.dimensions(i),
            edges = [];
          for (let x = i.x; x < i.x + w; x++)
            edges.push([x, i.y + h], [x, i.y - 1]);
          for (let y = i.y; y < i.y + h; y++)
            edges.push([i.x + w, y], [i.x - 1, y]);
          const stand = edges
            .filter((p) => walkable(s.room, ...p))
            .find(
              (p) =>
                path(s.room, [s.x, s.y], p).length ||
                (p[0] === s.x && p[1] === s.y),
            ) || [i.x, i.y + h];
          return {
            kind: Room.catalog[i.type].action,
            title: Room.catalog[i.type].name,
            x: stand[0],
            y: stand[1],
            rect: [i.x, i.y, w, h],
            itemId: i.id,
          };
        })
        .concat([
          {
            kind: "exit",
            title: "出门逛逛",
            x: 11,
            y: 16,
            rect: [10, 16, 3, 1],
          },
        ]);
    }
    function nearest(s) {
      return points(s)
        .filter((p) => Math.abs(p.x - s.x) + Math.abs(p.y - s.y) <= 2)
        .sort(
          (a, b) =>
            Math.abs(a.x - s.x) +
            Math.abs(a.y - s.y) -
            Math.abs(b.x - s.x) -
            Math.abs(b.y - s.y),
        )[0];
    }
    function projection(s, width, height, view) {
      return Camera.projection(s, width, height, view);
    }
    function atmosphere(date = new Date()) {
      const hour = date.getHours();
      return {
        light: hour < 6 || hour > 20 ? "夜晚" : hour < 11 ? "晨光" : hour < 17 ? "午后" : "黄昏",
        sky: ["晴好", "微云", "清风"][date.getDate() % 3],
        season: ["冬日", "春日", "夏日", "秋日", "冬日"][Math.floor((date.getMonth() + 1) / 3)],
      };
    }
    function draw(ctx, s, width, height, opt = {}) {
      const g = projection(s, width, height, opt.camera),
        { u, v } = g,
        city = s.room === "city",
        room =
          opt.layout ||
          s.visiting?.room_layout ||
          s.home?.room_layout ||
          layout(s.room),
        hits = [],
        entities = [];
      if (!city) configure(s.room, room);
      ctx.imageSmoothingEnabled = true;
      ctx.fillStyle = city ? "#f4eddb" : "#efe6d6";
      ctx.fillRect(0, 0, width, height);
      function poly(ps, color, stroke) {
        if (
          Math.max(...ps.map((p) => p[0])) < 0 ||
          Math.min(...ps.map((p) => p[0])) > width ||
          Math.max(...ps.map((p) => p[1])) < 0 ||
          Math.min(...ps.map((p) => p[1])) > height
        )
          return;
        ctx.beginPath();
        ps.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p)));
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        if (stroke) {
          ctx.strokeStyle = stroke;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
      function disc(x, y, rx, ry, color) {
        ctx.beginPath();
        ctx.ellipse(
          x,
          y,
          Math.max(0.1, rx),
          Math.max(0.1, ry),
          0,
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = color;
        ctx.fill();
      }
      function plane(x, y, w, h, z, color, stroke) {
        poly(
          [
            g.project(x, y, z),
            g.project(x + w, y, z),
            g.project(x + w, y + h, z),
            g.project(x, y + h, z),
          ],
          color,
          stroke,
        );
      }
      function cube(x, y, w, h, z, p) {
        const t = [
            g.project(x, y, z),
            g.project(x + w, y, z),
            g.project(x + w, y + h, z),
            g.project(x, y + h, z),
          ],
          b = [
            g.project(x, y),
            g.project(x + w, y),
            g.project(x + w, y + h),
            g.project(x, y + h),
          ];
        poly([t[1], t[2], b[2], b[1]], p[0]);
        poly([t[3], t[2], b[2], b[3]], p[2]);
        poly(t, p[1]);
        return {
          left: Math.min(...t.map((p) => p[0])),
          right: Math.max(...t.map((p) => p[0])),
          top: Math.min(...t.map((p) => p[1])),
          bottom: Math.max(...b.map((p) => p[1])),
        };
      }
      function label(text, x, y) {
        ctx.font = Math.max(10, Math.min(13, u * 0.65)) + "px sans-serif";
        ctx.textAlign = "center";
        const t = Array.from(text || "")
            .slice(0, 14)
            .join(""),
          w = ctx.measureText(t).width;
        ctx.fillStyle = "#fffdf4ed";
        const left=x-w/2-6,top=y-12,right=left+w+12,bottom=top+17,r=6;
        ctx.beginPath();
        ctx.moveTo(left+r,top);
        ctx.arcTo(right,top,right,bottom,r);
        ctx.arcTo(right,bottom,left,bottom,r);
        ctx.arcTo(left,bottom,left,top,r);
        ctx.arcTo(left,top,right,top,r);
        ctx.fill();
        ctx.fillStyle = "#60554d";
        ctx.fillText(t, x, y);
      }
      function plant(x, y, z = 2.3, flower = false) {
        const [a, b] = g.project(x + 0.5, y + 0.5);
        cube(x + 0.15, y + 0.15, 0.7, 0.7, 0.6, colors.cream);
        ctx.strokeStyle = "#6f936f";
        ctx.lineWidth = Math.max(1, u * 0.1);
        ctx.beginPath();
        ctx.moveTo(a, b - u * 0.4);
        ctx.lineTo(a, b - u * z);
        ctx.stroke();
        for (let j = 0; j < 5; j++)
          disc(
            a + (j % 2 ? 1 : -1) * u * 0.33,
            b - u * (0.9 + j * 0.25),
            u * 0.35,
            u * 0.17,
            flower
              ? ["#d8a6ad", "#f3d8b6"][j % 2]
              : ["#8da780", "#b5c69a"][j % 2],
          );
        disc(a, b - u * z, u * 0.22, u * 0.2, flower ? "#ebc0c7" : "#8da780");
      }
      const actionPoints = city ? points(s) : null;
      function furnishing(i) {
        const spec = Room.catalog[i.type],
          [w, h] = Room.dimensions(i),
          p = colors[i.tone] || colors.cream,
          x = i.x,
          y = i.y;
        const rendered = Art?.furniture(ctx, i, room, g, opt.artImages);
        if (rendered) {
          hits.push({ ...rendered, itemId: i.id });
          if (opt.selected === i.id)
            plane(x, y, w, h, 0.03, "#a6668344", "#a66683");
          return;
        }
        const turn = (a, b) =>
          i.rotation === 1
            ? [x + spec.h - b, y + a]
            : i.rotation === 2
              ? [x + spec.w - a, y + spec.h - b]
              : i.rotation === 3
                ? [x + b, y + spec.w - a]
                : [x + a, y + b];
        function rotated(a, b, c, d, z, color, isCube = false) {
          const ps = [
            turn(a, b),
            turn(a + c, b),
            turn(a + c, b + d),
            turn(a, b + d),
          ];
          if (isCube) {
            const xs = ps.map((p) => p[0]),
              ys = ps.map((p) => p[1]);
            return cube(
              Math.min(...xs),
              Math.min(...ys),
              Math.max(...xs) - Math.min(...xs),
              Math.max(...ys) - Math.min(...ys),
              z,
              color,
            );
          }
          poly(
            ps.map((p) => g.project(...p, z)),
            color,
          );
        }
        let box;
        if (i.type === "rug") {
          const [a, b] = g.project(x + w / 2, y + h / 2);
          disc(a, b, w * u * 0.68, h * v * 0.85, p[1]);
          disc(a, b, w * u * 0.6, h * v * 0.73, p[0] + "55");
          hits.push({
            left: a - w * u * 0.68,
            right: a + w * u * 0.68,
            top: b - h * v * 0.85,
            bottom: b + h * v * 0.85,
            itemId: i.id,
          });
          return;
        }
        plane(x + 0.1, y + 0.1, w, h, 0, "#52604418");
        if (["plant", "flowers"].includes(i.type)) {
          plant(x, y, spec.height * 0.8, i.type === "flowers");
          const [a, b] = g.project(x + 0.5, y + 0.5);
          box = { left: a - u, right: a + u, top: b - u * 3, bottom: b + v };
        } else if (i.type === "lamp") {
          const [a, b] = g.project(x + 0.5, y + 0.5);
          disc(a, b, u * 0.5, v * 0.5, p[2]);
          ctx.fillStyle = p[2];
          ctx.fillRect(a - u * 0.06, b - u * 3, u * 0.12, u * 3);
          poly(
            [
              [a - u * 0.6, b - u * 2.3],
              [a + u * 0.6, b - u * 2.3],
              [a + u * 0.35, b - u * 3.2],
              [a - u * 0.35, b - u * 3.2],
            ],
            "#fff0bc",
          );
          box = { left: a - u, right: a + u, top: b - u * 3.3, bottom: b };
        } else {
          const z = ["wardrobe", "bookcase"].includes(i.type)
            ? spec.height * 0.65
            : i.type === "bed"
              ? 0.8
              : i.type === "sofa"
                ? 1
                : Math.max(0.45, spec.height * 0.5);
          box = cube(x, y, w, h, z, p);
          if (i.type === "bed") {
            rotated(0, 0, spec.w, 0.35, 1.5, p, true);
            rotated(0.2, 0.5, spec.w - 0.4, 1, 0.86, "#fff9ea");
            rotated(0.15, 1.7, spec.w - 0.3, spec.h - 1.85, 0.87, p[0]);
            for (let k = 0.4; k < spec.w; k += 0.6)
              rotated(k, 1.9, 0.07, spec.h - 2.1, 0.88, p[1]);
          }
          if (i.type === "sofa") {
            rotated(0, 0, spec.w, 0.5, 1.8, p, true);
            rotated(0, 0, 0.4, spec.h, 1.4, p, true);
            rotated(spec.w - 0.4, 0, 0.4, spec.h, 1.4, p, true);
            rotated(0.5, 0.6, spec.w - 1, spec.h - 0.8, 1.03, p[1]);
          }
          if (["desk", "table"].includes(i.type)) {
            plane(
              x + 0.5,
              y + 0.5,
              Math.min(1.2, w - 0.6),
              0.85,
              z + 0.02,
              "#fff9ed",
            );
            plant(x + w - 0.9, y + 0.1, 0.9);
          }
          if (["wardrobe", "bookcase"].includes(i.type)) {
            const a = g.project(x + w / 2, y + h, z * 0.5),
              t = g.project(x + w / 2, y + h, z),
              b = g.project(x + w / 2, y + h);
            ctx.strokeStyle = p[2];
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(...t);
            ctx.lineTo(...b);
            ctx.stroke();
            disc(a[0] - u * 0.2, a[1], u * 0.06, u * 0.09, "#b48a50");
            disc(a[0] + u * 0.2, a[1], u * 0.06, u * 0.09, "#b48a50");
            if (i.type === "bookcase")
              for (let k = 0.3; k < w - 0.1; k += 0.4)
                cube(
                  x + k,
                  y + h - 0.35,
                  0.25,
                  0.22,
                  z * 0.85,
                  colors[k % 1 > 0.5 ? "sage" : "rose"],
                );
          }
        }
        if (box) hits.push({ ...box, itemId: i.id });
        if (opt.selected === i.id)
          plane(x, y, w, h, 0.03, "#a6668355", "#a66683");
      }
      if (city) {
        const painter = {
          ctx,
          g,
          width,
          height,
          opt,
          plane,
          poly,
          cube,
          disc,
          label,
          plant,
          hits,
          entities,
          points: actionPoints,
        };
        Landscape.ground(painter);
        Landscape.entities(painter);
        lots.concat(shops.map((p) => p.slice(0, 2))).forEach(([x, y], i) =>
          entities.push({
            depth: x + y + 8,
            occlusion: [x - 0.8, y - 0.8, 7.6, 5.6, 8],
            paint() {
              const isHome = i < lots.length, point = actionPoints[i],
                h = point.home,
                [sx, sy] = g.project(x + 3, y + 2),
                margin = u * 13;
              if (sx < -margin || sx > width + margin || sy < -margin || sy > height + margin) return;
              const shopNumber = i - lots.length,
                caption = isHome
                  ? h?.mine ? "我的家" : h ? h.owner.display_name + "的小家" : point.vacant ? "待入住" : ""
                  : ["灵感花房", "小镇邮局", "裁缝小铺", "告示牌"][shopNumber],
                tone = h?.palette || ["honey", "sage", "rose", "sky"][i % 4];
              const drawCaption = () => {
                if (caption && (h?.mine || g.u > (isHome ? point.vacant ? 7.5 : 5.5 : 2.0))) {
                  const [left, top] = g.project(x + 3, point.y + 0.8);
                  label(caption, left, top + 14);
                } else if (isHome && point.vacant) {
                  const [left,top] = g.project(x+3,point.y+.65);
                  disc(left,top,Math.max(2,u*.43),Math.max(1.5,u*.29),"#f9ebca");
                }
              };
              const rendered = Art?.felt(
                ctx, isHome ? "home-" + (["rose","sage","honey","sky"].indexOf(tone) + 4) % 4
                  : ["greenhouse","post","tailor","office"][shopNumber],
                g, x + 3, y + 3, opt.artImages, isHome ? 10.8 : shopNumber === 0 ? 13.8 : 10.8,
              ) || Art?.scenery(
                ctx,
                "house-" + tone,
                g,
                x + 3,
                y + 2,
                opt.artImages,
              );
              if (rendered) {
                hits.push({ ...rendered, point });
                drawCaption();
                return;
              }
              const home = (s.houses || []).find((h) => h.lot === i),
                p =
                  colors[home?.palette] ||
                  colors[["honey", "sage", "rose", "sky"][i % 4]],
                box = cube(x, y, 6, 4, 3.7, [p[1], "#fff1d9", "#d1b397"]),
                a = g.project(x - 0.3, y - 0.3, 3.8),
                b = g.project(x + 6.3, y + 4.3, 3.8),
                c = g.project(x - 0.3, y + 4.3, 3.8),
                d = g.project(x + 6.3, y - 0.3, 3.8),
                e = g.project(x + 3, y - 0.3, 6),
                f = g.project(x + 3, y + 4.3, 6);
              poly([a, e, f, c], p[1]);
              poly([e, d, b, f], p[0]);
              poly(
                [
                  g.project(x + 2, y + 4),
                  g.project(x + 3.2, y + 4),
                  g.project(x + 3.2, y + 4, 2.7),
                  g.project(x + 2, y + 4, 2.7),
                ],
                "#98785f",
              );
              const facade = (left, right, bottom, top, fill, edge) => poly([
                g.project(x + left, y + 4.03, bottom), g.project(x + right, y + 4.03, bottom),
                g.project(x + right, y + 4.03, top), g.project(x + left, y + 4.03, top),
              ], fill, edge);
              facade(2.03, 3.17, 0.1, 2.61, "#a98770", "#765d50");
              facade(2.48, 2.59, 0.58, 2.38, "#8f6f59");
              facade(3.68, 5.25, 1.46, 2.85, "#f7e6c8", "#9c7962");
              facade(3.85, 5.08, 1.62, 2.69, "#afc9b3");
              facade(4.42, 4.54, 1.62, 2.69, "#f5e2c8");
              facade(3.85, 5.08, 2.09, 2.21, "#f5e2c8");
              if (i % 3 === 0) {
                plane(x + 3.6, y + 4.04, 1.78, 0.27, 1.36, "#996b52");
                for (let n = 0; n < 3; n++) plant(x + 3.91 + n * 0.43, y + 4.15, 1.57, true);
              } else if (i % 3 === 1) {
                plane(x + 1.48, y + 4.02, 2.03, 0.93, 2.86, p[0]);
                for (const board of [1.61, 3.37])
                  facade(board, board + 0.12, 0.08, 2.85, "#8f6f59");
                plane(x + 1.51, y + 4.05, 1.99, 0.67, 0.13, "#bb9877");
              } else {
                facade(3.39, 3.7, 1.46, 2.85, "#a97c63");
                facade(5.24, 5.55, 1.46, 2.85, "#a97c63");
                const [atticX, atticY] = g.project(x + 2.98, y + 4.28, 4.47);
                disc(atticX, atticY, u * 0.38, u * 0.43, "#fff0d4");
                disc(atticX, atticY, u * 0.29, u * 0.32, "#9bb49e");
              }
              plant(x + 5, y + 4, 0.9, true);
              hits.push({
                ...box,
                top: Math.min(e[1], f[1]),
                point: actionPoints[i],
              });
              drawCaption();
            },
          }),
        );
      } else {
        const hasShell = Art?.shell(ctx, room, g, opt.artImages);
        if (!hasShell) {
          const wall = colors[room.wall] || colors.cream;
          poly(
            [
              g.project(1, 1),
              g.project(23, 1),
              g.project(23, 1, 4.5),
              g.project(1, 1, 4.5),
            ],
            wall[1],
          );
          poly(
            [
              g.project(1, 1),
              g.project(1, 17),
              g.project(1, 17, 4.5),
              g.project(1, 1, 4.5),
            ],
            wall[0],
          );
          const f = {
            oak: ["#e9cfab", "#e3c39b"],
            walnut: ["#ab846b", "#b48c73"],
            ivory: ["#f4ead7", "#ebdfc7"],
          }[room.floor] || ["#e9cfab", "#e3c39b"];
          for (let y = 1; y < 17; y++)
            for (let x = 1; x < 23; x++)
              plane(x, y, 1, 1, 0, f[(x + Math.floor(y / 2)) % 2], "#c5a78655");
          plane(10, 16, 3, 1, 0.02, "#b99780");
          poly(
            [
              g.project(1, 5, 1.5),
              g.project(1, 8, 1.5),
              g.project(1, 8, 3.8),
              g.project(1, 5, 3.8),
            ],
            "#d3e5dc",
            "#fff8e8",
          );
        }
        for (const i of room.items) {
          if (Room.catalog[i.type].height === 0) furnishing(i);
          else {
            const [w, h] = Room.dimensions(i);
            const support = Art?.support(room, i),
              baseDepth = support
                ? support.x +
                  support.y +
                  Room.dimensions(support).reduce((a, b) => a + b, 0) +
                  0.1
                : i.x + i.y + w + h;
            entities.push({
              depth: baseDepth,
              occlusion: [i.x, i.y, w, h, Room.catalog[i.type].height + 1],
              paint: () => furnishing(i),
            });
          }
        }
      }
      for (const pet of opt.pets || [])
        entities.push({
          depth: pet.drawX + pet.drawY + 1.4,
          paint() {
            const [a, b] = g.project(pet.drawX + 0.5, pet.drawY + 0.5),
              size = u * 1.35;
            const coat = {
              honey: ["#d0a570", "#f0d7b4"],
              cream: ["#eadcc7", "#fff6e8"],
              gray: ["#92999c", "#dce1df"],
            }[pet.coat] || ["#d0a570", "#f0d7b4"];
            const flip = pet.direction === "left" ? -1 : 1,
              bob = pet.moving
                ? Math.sin((opt.time || 0) / 95) * size * 0.04
                : 0;
            disc(a, b, u * 0.38, v * 0.28, "#5e64482a");
            const drawn = pet.coat === "honey" && Art?.actor(ctx, "cat-" + (pet.direction === "left" ? "left" : "right"),
              opt.artImages,a,b+bob,size*0.9);
            if (drawn) {
              hits.push({...drawn,pet});
              return;
            }
            disc(a, b - size * 0.22 + bob, size * 0.42, size * 0.24, coat[0]);
            const head = a + flip * size * 0.29,
              hy = b - size * 0.48 + bob;
            disc(head, hy, size * 0.23, size * 0.25, coat[1]);
            for (const d of [-1, 1]) {
              poly(
                [
                  [head + d * size * 0.2, hy - size * 0.1],
                  [head + d * size * 0.15, hy - size * 0.4],
                  [head + d * size * 0.03, hy - size * 0.19],
                ],
                coat[0],
              );
              disc(
                head + d * size * 0.08,
                hy,
                size * 0.018,
                size * 0.035,
                "#544f4d",
              );
              disc(
                a + d * size * 0.22,
                b - size * 0.04,
                size * 0.08,
                size * 0.05,
                coat[1],
              );
            }
            ctx.strokeStyle = coat[0];
            ctx.lineWidth = Math.max(2, size * 0.1);
            ctx.beginPath();
            ctx.moveTo(a - flip * size * 0.35, b - size * 0.23);
            ctx.quadraticCurveTo(
              a - flip * size * 0.72,
              b - size * 0.7,
              a - flip * size * 0.45,
              b - size * 0.77,
            );
            ctx.stroke();
            hits.push({
              left: a - size * 0.8,
              right: a + size * 0.8,
              top: b - size,
              bottom: b + 2,
              pet,
            });
          },
        });
      for (const p of s.players || [])
        entities.push({
          depth: (p.drawX ?? p.x) + (p.drawY ?? p.y) + 1.5,
          paint() {
            const [a, b] = g.project(
                (p.drawX ?? p.x) + 0.5,
                (p.drawY ?? p.y) + 0.5,
              ),
              mine = p.user?.id === opt.myId,
              size = u * 3.25,
              bob =
                p.moving && opt.time
                  ? Math.sin(opt.time / 85) * size * 0.035
                  : 0;
            disc(a, b, u * 0.45, v * 0.4, "#4d62522b");
            const view = {
                down: "front",
                up: "back",
                left: "left",
                right: "right",
              }[p.direction || "down"],
              img = (!p.avatar_style || p.avatar_style === "profile") && opt.images?.get(p.avatar_images?.[view]);
            if (img)
              ctx.drawImage(
                img,
                a - size * 0.4,
                b - size + bob,
                size * 0.8,
                size,
              );
            else if (p.avatar_style === "custom" || !Art?.actor(ctx,(p.avatar_style === "overalls" ? "boy" : "girl") + "-" + view,
              opt.artImages,a,b+bob,size,p.moving ? Math.sin((opt.time || 0)/75)*size*0.046 : 0)) {
              const c = colors[p.outfit] || colors.rose,
                hair = { brown: "#654638", black: "#453943", cream: "#b39461" }[p.hair] || "#654638",
                skin = { peach: "#f5d6bd", tan: "#cda17e", cocoa: "#98735c" }[p.skin] || "#f5d6bd",
                turn = view === "left" ? -0.11 : view === "right" ? 0.11 : 0,
                stride = p.moving ? Math.sin((opt.time || 0) / 84) * 0.07 : 0;
              const part = (x, y, rx, ry, color, lift = bob) =>
                disc(a + x * size, b - y * size + lift, rx * size, ry * size, color);
              for (const d of [-1, 1]) {
                part(d * (0.116 + stride), 0.081 + Math.max(0, d * stride), 0.08, 0.055, "#604138", 0);
                part(d * 0.211, 0.327 + d * stride, 0.083, 0.103, "#fff0df");
                part(d * 0.23, 0.258 + d * stride, 0.039, 0.037, skin);
              }
              part(0, 0.294, 0.205, 0.17, c[1]);
              part(0, 0.202, 0.219, 0.078, "#fff0df");
              part(0, 0.228, 0.22, 0.064, c[0]);
              part(0, 0.365, 0.093, 0.037, "#fff0df");
              part(0, 0.632, 0.282, 0.256, hair);
              part(-0.233, 0.575, 0.082, 0.139, hair);
              part(0.233, 0.575, 0.082, 0.139, hair);
              if (view !== "back") {
                part(turn, 0.6, 0.21, 0.177, skin);
                part(-0.095 + turn * 0.5, 0.756, 0.175, 0.082, hair);
                part(0.111 + turn * 0.5, 0.737, 0.11, 0.062, hair);
                for (const d of [-1, 1]) {
                  part(turn + d * 0.073, 0.607, 0.021, 0.031, "#452f2b");
                  part(turn + d * 0.132, 0.555, 0.032, 0.014, "#d2837c");
                }
              }
              const ribbon = view === "left" ? 0.18 : -0.18;
              part(ribbon - 0.049, 0.797, 0.064, 0.034, "#a4495e");
              part(ribbon + 0.049, 0.807, 0.064, 0.034, "#c87484");
              part(ribbon, 0.796, 0.035, 0.032, "#953b51");
            }
            hits.push({
              left: a - size * 0.4,
              right: a + size * 0.4,
              top: b - size,
              bottom: b,
              player: p,
            });
            if (mine || city)
              label(p.user?.display_name || "旅行者", a, b - size - 8);
          },
        });
      const self = (s.players || []).find((p) => p.user?.id === opt.myId);
      const foot =
        self &&
        g.project((self.drawX ?? self.x) + 0.5, (self.drawY ?? self.y) + 0.5);
      const selfDepth =
        self && (self.drawX ?? self.x) + (self.drawY ?? self.y) + 1.5;
      entities
        .sort((a, b) => a.depth - b.depth)
        .forEach((e) => {
          let behind = false;
          if (foot && e.occlusion && e.depth > selfDepth) {
            const [x, y, w, h, z] = e.occlusion;
            const corners = [
              [x, y],
              [x + w, y],
              [x, y + h],
              [x + w, y + h],
            ].map((p) => g.project(...p));
            const left = Math.min(...corners.map((p) => p[0])),
              right = Math.max(...corners.map((p) => p[0]));
            const top = Math.min(...corners.map((p) => p[1])) - z * u,
              bottom = Math.max(...corners.map((p) => p[1]));
            behind =
              foot[0] + u * 0.7 > left &&
              foot[0] - u * 0.7 < right &&
              foot[1] > top &&
              foot[1] - u * 2.8 < bottom;
          }
          if (behind) {
            ctx.save();
            ctx.globalAlpha = 0.32;
          }
          e.paint();
          if (behind) ctx.restore();
        });
      if (city) Landscape.labels({ ctx, g, label });
      if (opt.target) {
        const [a, b] = g.project(opt.target[0] + 0.5, opt.target[1] + 0.5);
        disc(a, b, u * 0.3, v * 0.4, "#a6668388");
      }
      if (opt.night) {
        ctx.fillStyle = "#45496a28";
        ctx.fillRect(0, 0, width, height);
      }
      return {
        ...g,
        tile: u * 2,
        offsetX: g.ox,
        offsetY: g.oy,
        hit(px, py) {
          return [...hits]
            .reverse()
            .find(
              (h) =>
                px >= h.left && px <= h.right && py >= h.top && py <= h.bottom,
            );
        },
      };
    }
    return {
      atmosphere,
      lots,
      shops,
      town: Terrain.data,
      furniture: Room.initial()
        .items.filter((i) => Room.catalog[i.type].solid)
        .map((i) => [i.x, i.y, ...Room.dimensions(i)]),
      colors,
      requiredAssets: (s, l) => Art?.required(s, l) || [],
      configure,
      layout,
      walkable,
      path,
      points,
      nearest,
      occupied: (players) => players.flatMap((p) => Collision.cells(p.x, p.y)),
      projection,
      draw,
    };
  },
);
