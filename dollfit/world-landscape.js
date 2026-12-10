/* Soft isometric town scenery, reusing the existing furniture and tree artwork. */
(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(
      require("./world-terrain"),
      require("./world-art"),
    );
  else root.DollTownLandscape = factory(root.DollTownTerrain, root.DollTownArt);
})(typeof window === "object" ? window : this, function (T, Art) {
  const D = T.data,
    wood = ["#b58c65", "#e4c7a0", "#957250"],
    cream = ["#ded2b7", "#fff2d8", "#b9a98b"],
    green = ["#73977b", "#a8c29b", "#607f64"];
  function setup(P) {
    const { ctx, g } = P;
    function line(points, color = "#8a765e", width = 0.12) {
      ctx.beginPath();
      points.forEach((p, i) =>
        i ? ctx.lineTo(...g.project(...p)) : ctx.moveTo(...g.project(...p)),
      );
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(0.65, g.u * width);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
    }
    function visible(r, z = 7) {
      const a = [
        [r[0], r[1]],
        [r[0] + r[2], r[1]],
        [r[0], r[1] + r[3]],
        [r[0] + r[2], r[1] + r[3]],
      ].map((p) => g.project(...p));
      return !(
        Math.max(...a.map((p) => p[0])) < -30 ||
        Math.min(...a.map((p) => p[0])) > P.width + 30 ||
        Math.max(...a.map((p) => p[1])) < -30 ||
        Math.min(...a.map((p) => p[1])) - z * g.u > P.height + 30
      );
    }
    function hit(r, z, point) {
      if (!point) return;
      const a = [
        [r[0], r[1]],
        [r[0] + r[2], r[1]],
        [r[0], r[1] + r[3]],
        [r[0] + r[2], r[1] + r[3]],
      ].map((p) => g.project(...p));
      P.hits.push({
        left: Math.min(...a.map((p) => p[0])),
        right: Math.max(...a.map((p) => p[0])),
        top: Math.min(...a.map((p) => p[1])) - z * g.u,
        bottom: Math.max(...a.map((p) => p[1])),
        point,
      });
    }
    function box(x, y, w, h, bottom, top, colors) {
      const a = [
        [x, y],
        [x + w, y],
        [x + w, y + h],
        [x, y + h],
      ].map((p) => g.project(...p, top));
      const b = [
        [x, y],
        [x + w, y],
        [x + w, y + h],
        [x, y + h],
      ].map((p) => g.project(...p, bottom));
      P.poly([a[1], a[2], b[2], b[1]], colors[0]);
      P.poly([a[3], a[2], b[2], b[3]], colors[2]);
      P.poly(a, colors[1]);
    }
    return { line, visible, hit, box };
  }
  function ground(P) {
    const { g, ctx, plane, poly } = P,
      { line } = setup(P);
    const edge = D.boundary.map(([x,y]) => g.project(x,y));
    poly(edge.map(([x,y]) => [x,y+g.u*0.9]), "#a18b65");
    ctx.save();
    ctx.beginPath();
    edge.forEach(([x,y],i)=>i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = "#c6c58f";
    ctx.fillRect(0,0,P.width,P.height);
    for (const [x,y,w,h,color] of [
      [15,23,20,13,"#aeb97980"], [41,20,24,13,"#d9cb8d75"], [79,16,25,16,"#b1be8283"],
      [113,39,28,14,"#ddce9688"], [29,76,35,15,"#b2b88085"],
      [66,72,20,13,"#d7c78e83"], [111,86,25,17,"#aebd7a87"],
    ]) {
      const [cx,cy] = g.project(x,y);
      if (!ctx.createRadialGradient) continue;
      ctx.save();
      ctx.translate(cx,cy);
      ctx.scale(g.u*w,g.u*h);
      const blend = ctx.createRadialGradient(0,0,.15,0,0,1);
      blend.addColorStop(0,color);
      blend.addColorStop(1,color.slice(0,7)+"00");
      ctx.fillStyle=blend;
      ctx.fillRect(-1,-1,2,2);
      ctx.restore();
    }
    function trail(points, width, color) {
      const screen = points.map(([x,y]) => g.project(x,y));
      ctx.beginPath();
      ctx.moveTo(...screen[0]);
      for (let i=1;i<screen.length-1;i++) {
        const [x,y] = screen[i], [nx,ny] = screen[i+1];
        ctx.quadraticCurveTo(x,y,(x+nx)/2,(y+ny)/2);
      }
      ctx.lineTo(...screen[screen.length-1]);
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1,g.u*width);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
    }
    for (const road of D.paths) {
      trail(road.points, road.width + .55, "#ab9c7377");
      trail(road.points, road.width, "#efdbb8");
    }
    for (const [x, y] of D.lots) {
      const [cx,cy] = g.project(x+3,y+2);
      P.disc(cx,cy,g.u*5.2,g.u*2.3,"#b3ba8288");
      trail([[x+2,y+3],[x+2.2,y+5],[x+3.4,y+6.6]],1.3,"#e7cc9f");
    }
    for (const [x,y,w,h] of D.shops.concat(D.facilities.map(f=>f.rect))) {
      trail([[x+w/2,y+h/2],[x+w/2,y+h+1.5],[x+w/2+2,y+h+2.6]],1.6,"#ecd6b0");
    }
    const fountain = D.props.find(p=>p.id==="fountain");
    if (fountain) {
      const [x,y,w,h] = fountain.rect, [cx,cy] = g.project(x+w/2,y+h/2);
      P.disc(cx,cy,g.u*8.1,g.u*3.8,"#e7d0aa");
      P.disc(cx,cy,g.u*6.7,g.u*3.1,"#ebd7b6");
    }
    for (const road of D.roads) plane(...road, 0.008, "#e9dec9");
    const ribbon = (extra, color) => {
      const a = D.river.points.map(([x, y]) =>
        g.project(x, y - D.river.width / 2 - extra),
      );
      const b = [...D.river.points]
        .reverse()
        .map(([x, y]) => g.project(x, y + D.river.width / 2 + extra));
      poly(a.concat(b), color);
    };
    ribbon(0.9, "#aeb293");
    ribbon(0, "#6faaa3");
    for (let x=2;x<D.width-2;x+=3.7) {
      const y=T.riverY(x);
      for (const sign of [-1,1]) {
        const at=g.project(x,y+sign*(3.75+(Math.sin(x*3.1)+1)*.24));
        if (at[0]<-4 || at[1]<-4 || at[0]>P.width+4 || at[1]>P.height+4) continue;
        const size=.29+.17*(Math.sin(x*5)+1);
        P.disc(...at,g.u*size,g.u*size*.55,"#8e8d72");
        P.disc(at[0]-.08*g.u,at[1]-.1*g.u,g.u*size*.8,g.u*size*.4,"#b9b298");
      }
    }
    for (let x = 3; x < D.width - 2; x += 7) {
      const y = T.riverY(x);
      line(
        [
          [x - 1, y - 0.8, 0.01],
          [x + 1.3, y - 0.8, 0.01],
        ],
        "#c4e2dd",
        0.075,
      );
      line(
        [
          [x, y + 1.2, 0.01],
          [x + 1.1, y + 1.2, 0.01],
        ],
        "#b1d9d8",
        0.065,
      );
    }
    for (const pond of D.ponds) {
      const a = [];
      for (let k = 0; k < 40; k++) {
        const t = (k * Math.PI) / 20;
        a.push(
          g.project(
            pond[0] + pond[2] / 2 + (Math.cos(t) * pond[2]) / 2,
            pond[1] + pond[3] / 2 + (Math.sin(t) * pond[3]) / 2,
          ),
        );
      }
      poly(a, "#90c4c0", "#b1d0ac");
    }
    for (const b of D.bridges) {
      const [x, y, w, h] = b.rect;
      plane(x - 0.18, y - 0.18, w + 0.36, h + 0.36, 0.02, "#9c8063");
      for (let row = 0; row < h; row++)
        plane(
          x,
          y + row,
          w,
          0.9,
          0.025,
          b.id === "middle-bridge"
            ? "#d7d1be"
            : row % 2
              ? "#d3b28a"
              : "#dfc099",
        );
    }
    for (let x = 4; x < D.width - 2; x += 7) {
      const y = T.riverY(x) - 4.2;
      for (const dy of [-0.3, 0.4]) {
        const at = g.project(x, y + dy);
        P.disc(at[0], at[1], g.u * 0.25, g.v * 0.27, "#edc9b6");
      }
    }
    // Sparse, deterministic grass texture instead of repainting 7,920 grid tiles.
    for (let i = 0; i < 150; i++) {
      const x = ((i * 31 + 7) % (D.width-2)) + 1,
        y = ((i * 17 + 3) % (D.height-2)) + 1;
      if (
        T.water(x, y) ||
        D.roads.some((r) => T.inside(x, y, r)) ||
        !T.walkable(x, y)
      )
        continue;
      line(
        [
          [x, y, 0],
          [x + 0.3, y - 0.2, 0.04],
        ],
        "#bdd0a5",
        0.05,
      );
    }
    ctx.lineCap = "butt";
    ctx.restore();
  }
  function entities(P) {
    const { ctx, g, plane, cube, disc, label, entities: items } = P,
      { line, visible, hit, box } = setup(P);
    const point = (id) => P.points.find((p) => p.placeId === id);
    function flowers(x, y, w, h) {
      cube(x, y, w, h, 0.35, wood);
      plane(x + 0.12, y + 0.12, w - 0.24, h - 0.24, 0.37, "#83a279");
      for (let k = 0; k < Math.ceil(w * h); k++) {
        const xx = x + 0.35 + ((k * 0.71) % (w - 0.6)),
          yy = y + 0.3 + ((k * 0.43) % (h - 0.5)),
          a = g.project(xx, yy, 0.55);
        disc(
          a[0],
          a[1],
          g.u * 0.19,
          g.u * 0.15,
          ["#e6b5bc", "#f4deb4", "#c6b7d2"][k % 3],
        );
      }
    }
    for (const b of D.bridges)
      items.push({
        depth: b.rect[0] + b.rect[1] + b.rect[2] + b.rect[3],
        paint() {
          if (!visible(b.rect, 2)) return;
          const [x, y, w, h] = b.rect;
          for (const a of [x + 0.1, x + w - 0.1]) {
            line(
              [
                [a, y, 0.75],
                [a, y + h, 0.75],
              ],
              b.id === "middle-bridge" ? "#bbb5a6" : "#aa8361",
              0.13,
            );
            for (let row = 0; row <= h; row += 2)
              cube(a - 0.09, y + row - 0.09, 0.18, 0.18, 1, wood);
          }
          hit(b.rect, 1, point(b.id));
        },
      });
    for (const r of D.fences)
      items.push({
        depth: r[0] + r[1] + r[2] + r[3],
        paint() {
          if (!visible(r, 2)) return;
          const [x, y, w, h] = r;
          line(
            [
              [x + 0.3, y + 0.3, 0.9],
              [x + w - 0.3, y + h - 0.3, 0.9],
            ],
            "#a5b08d",
            0.16,
          );
          for (let k = 0; k < Math.max(w, h); k += 1.5)
            cube(
              x + (w > 1 ? k : 0),
              y + (h > 1 ? k : 0),
              0.23,
              0.23,
              1.35,
              green,
            );
        },
      });
    for (const f of D.facilities)
      items.push({
        depth: f.rect[0] + f.rect[1] + f.rect[2] + f.rect[3] + 1,
        occlusion: [...f.rect, 8],
        paint() {
          if (!visible(f.rect)) return;
          const [x, y, w, h] = f.rect;
          const rendered = Art?.felt(ctx,f.id,g,x+w/2,y+h/2,P.opt.artImages,w+h+1) || Art?.scenery(
            ctx,
            "house-" + f.tone,
            g,
            x + w / 2,
            y + h / 2,
            P.opt.artImages,
            1.08,
          );
          if (!rendered) cube(x, y, w, h, 4, cream);
          if (!rendered && (f.id === "cafe" || f.id === "bakery" || f.id === "florist")) {
            for (let k = 0; k < w; k++)
              plane(
                x + k,
                y + h - 0.4,
                1,
                1.1,
                2.1,
                k % 2 ? "#fff1da" : f.id === "cafe" ? "#bc8d99" : "#b5bd8c",
              );
            flowers(x + w - 1, y + h + 0.1, 0.8, 0.8);
          }
          if (!rendered && g.u > 3) {
            const a = g.project(x + w / 2, y + h, 2.8);
            disc(a[0], a[1], g.u * 0.55, g.u * 0.55, "#fff7e4");
            ctx.font = Math.max(9, g.u * 0.7) + "px sans-serif";
            ctx.textAlign = "center";
            ctx.fillStyle = f.id === "clinic" ? "#bb8290" : "#7f715c";
            ctx.fillText(f.icon, a[0], a[1] + g.u * 0.23);
          }
          if (g.u > 2.1) {
            const p = g.project(x + w / 2, y + h + 0.7);
            label(f.name, ...p);
          }
          if (rendered) P.hits.push({...rendered,point:point(f.id)});
          else hit(f.rect, 6, point(f.id));
        },
      });
    for (const o of D.props)
      items.push({
        depth: o.rect[0] + o.rect[1] + o.rect[2] + o.rect[3],
        occlusion: o.solid ? [...o.rect, 5] : null,
        paint() {
          const r = o.rect;
          if (!visible(r)) return;
          const [x, y, w, h] = r;
          switch (o.type) {
            case "tree":
            case "fruit": {
              const scale = o.type === "fruit" ? 0.65 : o.scale || 1;
              if (
                !Art?.felt(ctx,"tree",g,x+.5,y+.5,P.opt.artImages,7.2*scale) && !Art?.scenery(
                  ctx,
                  "tree-spring",
                  g,
                  x + 0.5,
                  y + 0.5,
                  P.opt.artImages,
                  scale,
                )
              )
                P.plant(x, y, 3.5);
              if (o.type === "fruit")
                for (const [a, b, z] of [
                  [0.3, 0.4, 3.4],
                  [-0.3, 0.2, 3],
                  [0.7, 0.6, 3],
                ]) {
                  const p = g.project(x + a, y + b, z);
                  disc(...p, g.u * 0.18, g.u * 0.18, "#e7b56e");
                }
              break;
            }
            case "lamp": {
              cube(x + 0.3, y + 0.3, 0.25, 0.25, 2.7, green);
              box(x + 0.1, y + 0.1, 0.65, 0.65, 2.6, 2.95, cream);
              box(x + 0.08, y + 0.08, 0.7, 0.7, 2.95, 3.1, green);
              break;
            }
            case "bench": {
              cube(x + 0.2, y + 0.1, 0.25, 0.7, 0.55, wood);
              cube(x + w - 0.45, y + 0.1, 0.25, 0.7, 0.55, wood);
              plane(x, y, w, 1, 0.65, "#cfaa7c");
              cube(x, y, w, 0.15, 1.3, wood);
              break;
            }
            case "flowerbed":
              flowers(x, y, w, h);
              break;
            case "sandbox": {
              cube(x, y, w, h, 0.28, wood);
              plane(x + 0.25, y + 0.25, w - 0.5, h - 0.5, 0.3, "#eddbad");
              cube(x + 2, y + 2, 0.6, 0.6, 0.8, [
                "#af8a9d",
                "#d8b9ca",
                "#886b7a",
              ]);
              break;
            }
            case "swing": {
              for (const a of [x + 0.25, x + w - 0.25]) {
                line(
                  [
                    [a, y, 0],
                    [a, y + 1.5, 4.3],
                    [a, y + h, 0],
                  ],
                  "#a68967",
                  0.19,
                );
              }
              line(
                [
                  [x + 0.25, y + 1.5, 4.3],
                  [x + w - 0.25, y + 1.5, 4.3],
                ],
                "#9c7d5d",
                0.24,
              );
              const sway = P.opt.time ? Math.sin(P.opt.time / 1200) * 0.15 : 0;
              for (const a of [x + 1.4, x + 4.4]) {
                for (const b of [a, a + 1.2])
                  line(
                    [
                      [b, y + 1.5, 4.2],
                      [b, y + 1.5 + sway, 1.1],
                    ],
                    "#b3b6a2",
                    0.055,
                  );
                plane(a - 0.1, y + 1.1 + sway, 1.4, 0.85, 1.1, "#ba94a1");
              }
              break;
            }
            case "slide": {
              for (const a of [x + 0.3, x + w - 0.3])
                line(
                  [
                    [a, y, 0.1],
                    [a, y + 1, 3.2],
                  ],
                  "#9baa88",
                  0.18,
                );
              plane(x, y, w, 1, 3.2, "#d7b8b6");
              P.poly(
                [
                  g.project(x + 0.5, y + 1, 3.1),
                  g.project(x + w - 0.5, y + 1, 3.1),
                  g.project(x + w - 0.5, y + h, 0.25),
                  g.project(x + 0.5, y + h, 0.25),
                ],
                "#d4a6a9",
                "#b68d90",
              );
              for (let k = 0; k < 5; k++)
                line(
                  [
                    [x + 0.4, y - 0.7 + k * 0.3, k * 0.55],
                    [x + w - 0.4, y - 0.7 + k * 0.3, k * 0.55],
                  ],
                  "#c0aa83",
                  0.1,
                );
              break;
            }
            case "seesaw": {
              cube(x + w / 2 - 0.45, y + 0.4, 0.9, 0.9, 0.9, wood);
              P.poly(
                [
                  g.project(x, y, 0.5),
                  g.project(x + w, y, 1.3),
                  g.project(x + w, y + h, 1.3),
                  g.project(x, y + h, 0.5),
                ],
                "#b8c994",
                "#879c74",
              );
              plane(x, y + 0.2, 1.3, 1.6, 0.6, "#d4b1bc");
              plane(x + w - 1.3, y + 0.2, 1.3, 1.6, 1.4, "#d4b1bc");
              line(
                [
                  [x + 0.7, y + 0.4, 1.3],
                  [x + 0.7, y + 1.2, 1.3],
                ],
                "#8b7866",
                0.12,
              );
              line(
                [
                  [x + w - 0.7, y + 0.4, 2.1],
                  [x + w - 0.7, y + 1.2, 2.1],
                ],
                "#8b7866",
                0.12,
              );
              line(
                [
                  [x + 0.7, y + 0.5, 0.65],
                  [x + 0.7, y + 0.5, 1.3],
                ],
                "#8b7866",
                0.12,
              );
              line(
                [
                  [x + w - 0.7, y + 0.5, 1.5],
                  [x + w - 0.7, y + 0.5, 2.1],
                ],
                "#8b7866",
                0.12,
              );
              break;
            }
            case "picnic": {
              cube(x + 1, y + 0.7, 0.4, 1.5, 1.2, wood);
              cube(x + w - 1.5, y + 0.7, 0.4, 1.5, 1.2, wood);
              plane(x, y + 0.4, w, 2, 1.3, "#dfc399");
              plane(x, y - 0.2, w, 0.5, 0.7, "#bf9a72");
              plane(x, y + 2.6, w, 0.5, 0.7, "#bf9a72");
              const p = g.project(x + w / 2, y + 1.4, 1.6);
              disc(...p, g.u * 0.45, g.u * 0.25, "#b994aa");
              break;
            }
            case "gazebo": {
              plane(x, y, w, h, 0.1, "#ded1b6");
              for (const [a, b] of [
                [x, y],
                [x + w, y],
                [x, y + h],
                [x + w, y + h],
              ])
                cube(a, b, 0.25, 0.25, 3.5, wood);
              const top = g.project(x + w / 2, y + h / 2, 5.3),
                corners = [
                  [x - 0.4, y - 0.4],
                  [x + w + 0.4, y - 0.4],
                  [x + w + 0.4, y + h + 0.4],
                  [x - 0.4, y + h + 0.4],
                ].map((p) => g.project(...p, 3.5));
              for (let i = 0; i < 4; i++)
                P.poly(
                  [top, corners[i], corners[(i + 1) % 4]],
                  ["#c0c6a0", "#a5b68b", "#91a47c", "#b9c39d"][i],
                );
              break;
            }
            case "fountain": {
              cube(x, y, w, h, 0.35, cream);
              plane(x + 0.4, y + 0.4, w - 0.8, h - 0.8, 0.37, "#9dcbd0");
              cube(x + w / 2 - 0.3, y + h / 2 - 0.3, 0.6, 0.6, 1.7, cream);
              for (const dx of [-0.8, 0, 0.8])
                line(
                  [
                    [x + w / 2, y + h / 2, 2],
                    [x + w / 2 + dx, y + h / 2 + 1, 0.6],
                  ],
                  "#d0ebe8",
                  0.08,
                );
              break;
            }
            case "stall": {
              cube(x + 0.1, y + 0.1, w - 0.2, h - 0.2, 1.1, wood);
              for (const a of [x, x + w - 0.2])
                cube(a, y, 0.17, 0.17, 2.8, wood);
              const tones = {
                rose: "#c494a2",
                honey: "#d9bb83",
                sage: "#a8bd92",
                sky: "#a6c4c6",
              };
              for (let k = 0; k < w; k++)
                plane(
                  x + k,
                  y - 0.2,
                  1,
                  h + 0.6,
                  2.8,
                  k % 2 ? "#fff1d6" : tones[o.tone],
                );
              break;
            }
            case "bus": {
              cube(x, y, w, 0.25, 2.8, green);
              plane(x - 0.3, y - 0.4, w + 0.6, h + 0.6, 3, "#b3c0a4");
              plane(x + 0.3, y + 0.4, w - 0.6, 0.7, 0.6, "#cfb48c");
              line(
                [
                  [x + w + 1, y, 0],
                  [x + w + 1, y, 3.5],
                ],
                "#89977f",
                0.12,
              );
              const p = g.project(x + w + 1, y, 3.7);
              disc(...p, g.u * 0.5, g.u * 0.5, "#ead7b8");
              break;
            }
          }
          hit(r, o.type === "tree" ? 6 : 4, point(o.id));
        },
      });
  }
  function labels(P) {
    if (P.g.u > 7) return;
    for (const district of D.districts)
      P.label(district.name, ...P.g.project(...district.label));
    P.label("花溪河", ...P.g.project(74,T.riverY(74)));
  }
  return { ground, entities, labels };
});
