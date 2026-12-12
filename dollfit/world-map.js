/* Shared isometric geometry, local camera, and authorized Mosslight artwork. */
(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(
      require("./world-room"),
      require("./world-art"),
      require("./world-camera"),
      require("./world-terrain"),
      require("./world-collision"),
    );
  else
    root.DollTown = factory(
      root.DollRoom,
      root.DollTownArt,
      root.DollTownCamera,
      root.DollTownTerrain,
      root.DollTownCollision,
    );
})(
  typeof window === "object" ? window : this,
  function (Room, Art, Camera, Terrain, Collision) {
    "use strict";
    const lots = Terrain.data.lots,
      shops = Terrain.data.shops;
    const places = new Map(Terrain.data.places.map(p=>["place:"+p.id,p]));
    const asset = id => "/assets/places/"+id+".webp";
    function assets(s, layout) {
      const p=places.get(s.room);
      const files=Art?.required(s, layout) || [];
      return p ? [asset(p.id),asset(p.host.art),...(p.animal?[asset(p.animal.art)]:[]),...files] : files;
    }
    function resident(s, animal=false) {
      const p = places.get(s.room);
      if (!p || (animal && !p.animal)) return null;
      return {kind:animal?"animal":"host",placeId:p.id,title:animal?p.animal.action:p.action,
        x:animal?18:10,y:animal?7:2,rect:animal?[18,7,1,1]:[10,2,1,1]};
    }
    function response(p, animal=false) {
      if (animal) return p.animal.reply;
      const choices = p.host.reply.split("|");
      return choices.length > 1 ? "今天为你选了"+choices[Math.floor(Math.random()*choices.length)]+"。" : choices[0];
    }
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
      if (room.startsWith("home:")) layouts.set(room, Room.withReference(value) || Room.initial());
    }
    function layout(room) {
      return layouts.get(room) || Room.initial();
    }
    function walkable(room, x, y) {
      const city = room === "city";
      if (city) return Terrain.walkable(x, y);
      const venue=places.get(room);
      if (venue) {
        const [first,last,edge] = venue.floor;
        return Number.isInteger(x) && Number.isInteger(y) && x>=edge && x<=28-edge && y>=first && y<=last;
      }
      return (
        Number.isInteger(x) &&
        Number.isInteger(y) &&
        x >= 1 &&
        y >= 1 &&
        x < Room.width - 1 &&
        y < Room.height - 1 &&
        !Room.blocked(layout(room), x, y)
      );
    }
    function path(room, from, to) {
      from = from.map((v) => Math.floor(v + 0.5));
      if (!walkable(room, ...to)) return [];
      const city = room === "city", width = city ? Terrain.data.width : places.has(room) ? 29 : Room.width,
        height = city ? Terrain.data.height : Room.height;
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
    function roomExit(s) {
      const [doorX,doorY] = Room.door;
      const [x,y] = [[doorX,doorY],[doorX-1,doorY],[doorX+1,doorY],[doorX,doorY-1],Room.entry]
        .find(([a,b])=>walkable(s.room,a,b)) || Room.entry;
      return {kind:"exit",title:"出门逛逛",x,y,rect:[doorX-1,doorY,3,1]};
    }
    function points(s) {
      if (places.has(s.room)) return [resident(s),resident(s,true)].filter(Boolean);
      if (s.room === "city") {
        const houses = Terrain.data.homes.map(({target, box}, lot) => {
          const home = (s.houses || []).find(entry => entry.lot === lot);
          const vacant = (s.vacancies || []).includes(lot);
          return { kind:"house", lot, home, vacant, box, x:target[0], y:target[1],
            rect:[target[0],target[1],1,1], title:home?.title || (vacant ? "待入住的小家" : "住宅") };
        });
        const places = Terrain.data.places.map(place => ({
          kind: {greenhouse:"inspiration",post:"mail",tailor:"tailor",board:"board"}[place.id] || "place",
          placeId:place.id, title:place.name, x:place.target[0], y:place.target[1],
          rect:place.rect, box:place.box, description:place.description,
        }));
        return houses.concat(places);
      }
      return layout(s.room)
        .items.filter(i => !s.players?.some(p=>p.carrying===i.id))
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
            kind: Room.catalog[i.type].action || "furniture",
            title: Room.catalog[i.type].name,
            x: stand[0],
            y: stand[1],
            rect: [i.x, i.y, w, h],
            itemId: i.id,
          };
        })
        .concat(roomExit(s));
    }
    function nearest(s) {
      if (s.room === "city") return null;
      if (places.has(s.room)) return resident(s);
      return points(s).filter(p=>p.kind!=="furniture")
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
    function draw(ctx, s, width, height, opt = {}) {
      const g = projection(s, width, height, opt.camera),
        { u, v } = g,
        city = s.room === "city",
        place = places.get(s.room),
        home = !city && !place,
        source = home && Room.withReference(
          opt.layout ||
          s.visiting?.room_layout ||
          s.home?.room_layout ||
          layout(s.room)),
        lifted = (s.players||[]).filter(p=>p.carrying).map(p=>p.carrying),
        room = home && lifted.length ? {...source,items:source.items.filter(i=>!lifted.includes(i.id))} : source,
        hits = [],
        entities = [];
      if (home) configure(s.room, source);
      ctx.imageSmoothingEnabled = true;
      ctx.fillStyle = city ? "#f4eddb" : "#f9efe2";
      if (place && opt.transparentEdges) ctx.clearRect(0, 0, width, height);
      else ctx.fillRect(0, 0, width, height);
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
      function label(text, x, y, background="#fffdf4ed", color="#514039") {
        ctx.font = Math.max(10, Math.min(13, u * 0.65)) + "px sans-serif";
        ctx.textAlign = "center";
        const t = Array.from(text || "")
            .slice(0, 14)
            .join(""),
          w = ctx.measureText(t).width;
        ctx.fillStyle = background;
        const left=x-w/2-6,top=y-12,right=left+w+12,bottom=top+17,r=6;
        ctx.beginPath();
        ctx.moveTo(left+r,top);
        ctx.arcTo(right,top,right,bottom,r);
        ctx.arcTo(right,bottom,left,bottom,r);
        ctx.arcTo(left,bottom,left,top,r);
        ctx.arcTo(left,top,right,top,r);
        ctx.fill();
        ctx.fillStyle = color;
        ctx.fillText(t, x, y);
      }
      function furnishing(item) {
        const rendered = Art.furniture(ctx,item,room,g,opt.artImages);
        if (rendered) hits.push({ ...rendered, itemId:item.id });
        if (opt.selected === item.id)
          plane(item.x,item.y,...Room.dimensions(item),.03,"#a6668344","#a66683");
      }
      if (place) {
        const picture = opt.artImages?.get(asset(place.id));
        if (picture) ctx.drawImage(picture,g.ox,g.oy,36*u,24*u);
        else label("正在布置"+place.name+"…",width/2,height*.4);
        for (const point of points(s)) {
          const animal=point.kind==="animal", info=animal?place.animal:place.host;
          const sprite=opt.artImages?.get(asset(info.art));
          const time=opt.time||0, live=opt.reaction?.kind===point.kind && time>0;
          const age = live ? (time-opt.reaction.at)/1000 : 10;
          const wave = age>=0 && age<1.25 ? Math.sin(Math.PI*age/1.25) : 0;
          const flutter=info.art==="butterfly";
          const [cx,cy]=g.project(point.x+.5,point.y+.5);
          const bob = flutter? .7*Math.sin(time/520)-1.4 : 0;
          const x=cx+(animal? Math.sin(time/1710)*u*.32:0);
          const y=cy+u*(bob-wave*(animal ? .55 : .15)*Math.abs(Math.sin(age*8)));
          const h=animal?Math.max(39,Math.min(height*.20,u*(flutter?1.5:2.35))):Math.max(70,Math.min(height*.35,u*5.3));
          const w=h*(sprite?.width||.7)/(sprite?.height||1);
          entities.push({depth:point.y,paint() {
            disc(x,cy,w*.38,h*.053,"#5f382534");
            if(sprite) ctx.drawImage(sprite,x-w/2,y-h,w,h);
            label(animal?info.name:info.role+" · "+info.name,x,y-h-9,
              animal?"#fcf6e4f5":"#554134eb",animal?"#65452d":"#fffaf2");
            if(wave) label("♥",x,y-h-34-wave*12,"#fff9f1","#993750");
            hits.push({left:x-Math.max(w/2,32),right:x+Math.max(w/2,32),top:y-h-27,bottom:y+6,point});
          }});
        }
      } else if (city) {
        const { origin, unit, size, foreground } = Terrain.data.illustration;
        const ratio = u / unit;
        const left = g.ox - origin[0] * ratio, top = g.oy - origin[1] * ratio;
        const scene = opt.artImages?.get(Art.streetUrl);
        const screen = (x,y) => [left+x*ratio,top+y*ratio];
        if (scene) {
          ctx.drawImage(scene,left,top,size[0]*ratio,size[1]*ratio);
          for (const outline of foreground) {
            entities.push({depth:(Math.max(...outline.map(p=>p[1]))-origin[1])*2/unit,
              paint() {
                ctx.save();
                ctx.beginPath();
                outline.forEach(([x,y], i) => i ? ctx.lineTo(...screen(x,y)) : ctx.moveTo(...screen(x,y)));
                ctx.closePath();
                ctx.clip();
                ctx.drawImage(scene,left,top,size[0]*ratio,size[1]*ratio);
                ctx.restore();
              }});
          }
        } else {
          label("正在载入小衣镇地图…",width/2,height/2);
        }
        for (const point of points(s)) {
          const [x1,y1,x2,y2] = point.box;
          const [lx,ty] = screen(x1,y1), [rx,by] = screen(x2,y2);
          hits.push({ left:lx, top:ty, right:rx, bottom:by, point });
          if (["tailor","post","board","stone-bridge","middle-bridge","pond-bridge"].includes(point.placeId) && ratio>.72) {
            const labelY=point.placeId==="board"?ty:by-12;
            label(point.title,(lx+rx)/2,labelY,"#fff3dce8","#604333");
            hits.push({left:(lx+rx)/2-38,right:(lx+rx)/2+38,top:labelY-15,bottom:labelY+9,point});
          }
          if (point.kind !== "house") continue;
          const [cx,cy] = g.project(point.x+.5,point.y+.5);
          if (point.home?.mine || (ratio >= 1.25 && point.home?.can_visit)) {
            const name = point.home?.mine ? "我的家" : point.home ? point.home.owner.display_name + "的小家" : "待入住";
            entities.push({depth:Infinity, paint:()=>label(name,(lx+rx)/2,by-6)});
          }
        }
      } else {
        if (!Art.shell(ctx,room,g,opt.artImages)) label("正在载入房间…",width/2,height/2);
        for (const item of source.items) {
          if (lifted.includes(item.id)) plane(item.x,item.y,...Room.dimensions(item),.02,"#93644826","#876c4e88");
        }
        if (opt.landing) {
          const p=opt.landing;
          plane(p.x,p.y,...Room.dimensions(p),.03,"#a0e2ae96","#315b40");
        }
        const exit=roomExit(s), [x,y]=g.project(...Room.door);
        hits.push({left:x-u*3,top:y-u*.3,right:x+u*1.8,bottom:y+u*4.3,point:exit});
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
      for (const pet of city ? [] : opt.pets || [])
        entities.push({
          depth: place ? pet.drawY+.2 : pet.drawX + pet.drawY + 1.4,
          paint() {
            const [a, b] = g.project(pet.drawX + 0.5, pet.drawY + 0.5),
            size = Math.max(34,u * 2.3);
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
      for (const p of city ? [] : s.players || [])
        entities.push({
          depth: place ? (p.drawY ?? p.y) + .1 : (p.drawX ?? p.x) + (p.drawY ?? p.y) + 1.5,
          paint() {
            const [a, b] = g.project(
                (p.drawX ?? p.x) + 0.5,
                (p.drawY ?? p.y) + 0.5,
              ),
              mine = p.user?.id === opt.myId,
              size = Math.max(76, Math.min(height*.38,u * (place ? 5.6 : 7.6))),
              bob =
                p.moving && opt.time
                  ? Math.sin(opt.time / 85) * size * 0.035
                  : 0;
            disc(a,b,size*.27,size*.053,"#613e2c3d");
            const inHand = home && p.carrying && source.items.find(i=>i.id===p.carrying);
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
            if (inHand) {
              // Both hands support the object at chest height, matching the walking stride.
              const elapsed = (opt.time || 0) - (opt.liftTimes?.get(p.user.id) ?? -500);
              const raised = opt.time ? 1-Math.pow(1-Math.min(1,Math.max(0,elapsed/320)),3) : 1;
              const lift = b - size*(.01 + raised*.14) + bob - Math.abs(Math.sin((opt.time||0)/180))*size*.018;
              const skin={peach:"#f8d7b7",tan:"#cf936b",cocoa:"#9b6146"}[p.skin]||"#f8d7b7";
              for (const side of [-1,1]) disc(a+side*.215*size,lift-.16*size,.072*size,.106*size,"#fff1da");
              Art.held(ctx,inHand,opt.artImages,a,lift,size*.76);
              for (const side of [-1,1]) disc(a+side*.18*size,lift-.095*size,.067*size,.058*size,skin);
            }
            label((p.user?.display_name || "旅行者")+(mine?" · 我":""), a, b - size - 8,
              mine?"#fff9ee":"#36544feb",mine?"#783b4a":"#fff");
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
      if (home) Art.foreground(ctx,g,opt.artImages);

      if (opt.target) {
        const [a, b] = g.project(opt.target[0] + 0.5, opt.target[1] + 0.5);
        disc(a, b, u * 0.3, v * 0.4, "#a6668388");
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
      lots,
      shops,
      town: Terrain.data,
      furniture: Room.initial()
        .items.filter((i) => Room.catalog[i.type].solid)
        .map((i) => [i.x, i.y, ...Room.dimensions(i)]),
      colors,
      places, asset, resident, response, requiredAssets: assets,
      configure,
      layout,
      walkable,
      closestStreet: Terrain.closest,
      path,
      points,
      nearest,
      occupied: (players) => players.flatMap((p) => Collision.cells(p.x, p.y)),
      projection,
      draw,
    };
  },
);
