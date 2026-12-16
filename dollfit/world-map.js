/* Shared isometric geometry, local camera, and authorized Mosslight artwork. */
(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(
      require("./world-room"),
      require("./world-art"),
      require("./world-camera"),
      require("./world-terrain"),
      require("./world-collision"),
      require("./world-walk"),
      require("./world-stage"),
    );
  else
    root.DollTown = factory(
      root.DollRoom,
      root.DollTownArt,
      root.DollTownCamera,
      root.DollTownTerrain,
      root.DollTownCollision,
      root.DollWalk,
      root.TownStage,
    );
})(
  typeof window === "object" ? window : this,
  function (Room, Art, Camera, Terrain, Collision, Walk, Stage) {
    "use strict";
    const lots = Terrain.data.lots,
      shops = Terrain.data.shops;
    // Web interactions use the same artwork and coordinates as existing saves.
    const activities = {
      tailor:["裁缝小铺","看样衣，挑选手作裁缝。","想为娃娃做件什么衣服？来看看今天接单的裁缝吧。","找裁缝",""],
      "furniture-shop":["家具工坊","挑选家具和新房。","想添置家具，还是看看新房？买好后回家就能切换房型。","购买家具",""],
      greenhouse:["灵感花房","挑选鲜花或出售收获。","花儿开得正好，想带哪一盆回去？","买花 / 卖花",""],
      florist:["种子铺","在后花园种下花籽。","每三小时长大一点，一天就能开花。","购买种子",""],
      clinic:["宠物商店","挑一只可爱的伙伴。","想带谁一起回家？","购买宠物",""],
      "middle-bridge":["花溪木桥","沿木桥前往河对岸。","过了木桥就到风铃公园啦。","去风铃公园",""]
    };
    const town = {...Terrain.data, places: Terrain.data.places.map(p => {
      if (!activities[p.id]) return {...p};
      const [name,description,line,action,reply]=activities[p.id];
      return {...p,name,description,action,host:{...p.host,line,reply,role:p.id==="clinic"?"饲养员":p.host.role}};
    })};
    const places = new Map(town.places.map(p=>["place:"+p.id,p]));
    for(const [id,art,name] of [["clinic","puppy","奶糖"],["photo-studio","cat","橙子"],["tailor","squirrel","松松"],["furniture-shop","sparrow","点点"]]){
      places.get("place:"+id).animal={art,name,action:"抚摸"};
    }
    const garden=(w,h)=>"/assets/places/portrait/"+(Stage.portrait(w,h)?"hd/garden":"garden-wide")+".webp";
    const asset = id => "/assets/places/"+id+".webp";
    function assets(s, layout, width=1, height=1) {
      const p=places.get(s.room);
      const files=Art?.required(s, layout) || [];
      if (s.room.startsWith("home:")) files.push(garden(width,height));
      if(p?.id==="park" && Stage.portrait(width,height))files.push(Stage.parkPlate);
      return p ? [Stage.picture(p.id,width,height),asset(p.host.art),...(p.animal?[asset(p.animal.art)]:[]),...files] : files;
    }
    function resident(s, animal=false) {
      const p = places.get(s.room);
      if (!p || (animal && !p.animal)) return null;
      const x=animal?21:6,y=animal?7:3;
      return {kind:animal?"animal":"host",placeId:p.id,title:animal?"抚摸":p.action,
        x,y,rect:[x,y,1,1]};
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
      return {kind:"exit",title:"后花园",x,y,rect:[doorX-1,doorY,3,1]};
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
        const places = town.places.map(place => ({
          kind: {greenhouse:"inspiration",tailor:"tailor",board:"board"}[place.id] || "place",
          placeId:place.id, title:place.name, x:place.target[0], y:place.target[1],
          rect:place.rect, box:place.box, description:place.description,
        }));
        return houses.concat(places);
      }
      return layout(s.room)
        .items
        .map((i) => {
          const [w, h] = Room.dimensions(i), cx=Math.round(i.x),cy=Math.round(i.y),
            edges = [];
          for(let x=cx;x<cx+w;x++)edges.push([x,cy+h],[x,cy-1]);
          for(let y=cy;y<cy+h;y++)edges.push([cx+w,y],[cx-1,y]);
          const stand = edges
            .filter((p) => walkable(s.room, ...p))
            .find(
              (p) =>
                path(s.room, [s.x, s.y], p).length ||
                (p[0] === s.x && p[1] === s.y),
            ) || [cx, cy + h];
          return {
            ...Room.interaction(i),
            x: stand[0],
            y: stand[1],
            rect: [i.x, i.y, w, h],
            itemId: i.id,
          };
        })
        .concat(roomExit(s));
    }
    // The same cell can be much taller than it is wide on a phone.
    function inReach(s,p,g) {
      if(g?.stage && g.actorHeight) {
        const range=p.kind==="host"?.82:.63;
        return Math.hypot((s.x-p.x)*g.u,(s.y-p.y)*g.v*2)<=g.actorHeight*range;
      }
      return Math.hypot(s.x-p.x,s.y-p.y)<=2.15;
    }
    function nearest(s,g) {
      if (s.room === "city") return null;
      if(s.room==="place:park"&&g?.stage?.tall && s.y<=2.25 && Math.min(Math.abs(s.x-10),Math.abs(s.x-18))<3.6){
        const seat=s.x<14?0:1;
        return {kind:"swing",title:"荡秋千",seat,x:seat?18:10,y:1,placeId:"park"};
      }
      if (places.has(s.room)) return points(s)
        .filter(p=>inReach(s,p,g))
        .sort((a,b)=>Math.hypot(s.x-a.x,s.y-a.y)-Math.hypot(s.x-b.x,s.y-b.y))[0] || null;
      // Use the whole rotated footprint. The old approach picked one
      // arbitrary reachable edge, leaving the other sides unresponsive.
      let best=null,score=Infinity;
      for(const item of layout(s.room).items){
        const distance=Room.distance(item,s.x,s.y);
        if(distance>2)continue;
        const spec=Room.catalog[item.type];
        const rank=distance+(!spec.height?1.4:spec.small?-.18:0);
        if(rank>=score)continue;
        score=rank;
        best={...Room.interaction(item),x:item.x,y:item.y};
      }
      if(best)return best;
      const exit=roomExit(s);
      return Math.hypot(s.x-exit.x,s.y-exit.y)<1.8?exit:null;
    }
    function projection(s, width, height, view) {
      if (places.has(s.room)) return Stage.placeProjection(width,height,places.get(s.room));
      const g=Camera.projection(s,width,height,s.room==="city"?view:Camera.initial(s));
      if(g.reference)g.floorPoint=(px,py)=>{
        const {axisX:[ax,ay],axisY:[bx,by],unit}=g.reference;
        const det=ax*by-ay*bx, sx=(px-g.ox)*unit/g.u, sy=(py-g.oy)*unit/g.u;
        return [1+(sx*by-sy*bx)/det,1+(ax*sy-ay*sx)/det];
      };
      return g;
    }
    const walkers = new WeakMap();
    function draw(ctx, s, width, height, opt = {}) {
      if (!walkers.has(ctx)) walkers.set(ctx, Walk.create());
      const gait = walkers.get(ctx);
      const g = projection(s, width, height, opt.camera),
        { u, v } = g,
        city = s.room === "city",
        place = places.get(s.room),
        actorHeight = place
          ? .93*Math.min(height*.31,Math.max(74, Math.min(185, u*(g.stage.tall?9.4:6.1))))
          : Math.min(height*.28,u*Room.actorUnits),
        home = !city && !place,
        room = home && Room.withReference(
          opt.layout ||
          s.visiting?.room_layout ||
          s.home?.room_layout ||
          layout(s.room)),
        hits = [],
        entities = [];
      if (home) configure(s.room, room);
      ctx.imageSmoothingEnabled = true;
      ctx.fillStyle = city ? "#e6f3fa" : "#eaf4ff";
      if(opt.externalScenery)ctx.clearRect(0,0,width,height);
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
        x=Math.max(w/2+8,Math.min(width-w/2-8,x));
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
        if (rendered) {
          hits.push({ ...rendered, itemId:item.id });
          Stage.furnitureEffect(ctx,rendered,item,opt);
        }
        if(rendered && opt.rest?.itemId===item.id) {
          const sleeper=s.players?.find(p=>p.user?.id===opt.myId);
          if(sleeper)Stage.rest(ctx,rendered,item,sleeper,Walk,{...opt,actorHeight},colors[sleeper.outfit]||colors.rose);
        }
        if (rendered && opt.selected===item.id){
          const x=(rendered.left+rendered.right)/2, y=rendered.bottom;
          ctx.save();ctx.beginPath();
          ctx.ellipse(x,y-2,(rendered.right-rendered.left)*.48,Math.max(4,u*.83),0,0,Math.PI*2);
          ctx.strokeStyle="#fff";ctx.lineWidth=3.5;ctx.stroke();
          ctx.strokeStyle="#437aaa";ctx.lineWidth=1.6;ctx.stroke();
          const rad=Room.degrees(item)*Math.PI/180;
          ctx.translate(x-Math.sin(rad)*(rendered.right-rendered.left)*.5,y+Math.cos(rad)*u*1.1);
          ctx.rotate(rad);ctx.beginPath();ctx.moveTo(-6,-4);ctx.lineTo(0,6);ctx.lineTo(6,-4);ctx.closePath();
          ctx.fillStyle="#286295";ctx.fill();ctx.strokeStyle="#fff";ctx.stroke();ctx.restore();
        }
      }
      if (place) {
        const picture = opt.artImages?.get(Stage.picture(place.id,width,height));
        if (picture) { if(!opt.externalScenery)Stage.placeArt(ctx,picture,g.stage); }
        else label("正在布置"+place.name+"…",width/2,height*.4);
        if(picture&&place.id==="fountain")Stage.fountain(ctx,g.stage,opt.time);
        if(picture&&place.id==="park"&&g.stage.tall){
          const rider=s.players?.find(p=>p.user?.id===opt.myId);
          Stage.swing(ctx,g,opt,picture,rider,Walk,actorHeight,colors[rider?.outfit]||colors.rose,hits);
        }
        for (const point of points(s)) {
          const animal=point.kind==="animal", info=animal?place.animal:place.host;
          const sprite=opt.artImages?.get(asset(info.art));
          const time=opt.time||0, live=opt.reaction?.kind===point.kind && time>0;
          const age = live ? (time-opt.reaction.at)/1000 : 10;
          const wave = age>=0 && age<1.25 ? Math.sin(Math.PI*age/1.25) : 0;
          const flutter=info.art==="butterfly";
          const [cx,cy]=g.project(point.x+.5,point.y+.5);
          const x=cx,y=animal?cy:cy-u*wave*.15*Math.abs(Math.sin(age*8));
          const h=animal?Math.max(36,actorHeight*(flutter?.35:.49)/.93):actorHeight;
          const w=h*(sprite?.width||.7)/(sprite?.height||1);
          entities.push({depth:point.y,paint() {
            disc(x,cy,w*.38,h*.053,"#5f382534");
            if(animal && opt.creatures) opt.creatures.paint(ctx,info.art,x,cy,h,time);
            else if(sprite) ctx.drawImage(sprite,x-w/2,y-h,w,h);
            label(animal?info.name:info.role+" · "+info.name,x,y-h-9,
              animal?"#fcf6e4f5":"#554134eb",animal?"#65452d":"#fffaf2");
            if(wave && !animal) label("♥",x,y-h-34-wave*12,"#fff9f1","#993750");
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
          label("正在载入地图…",width/2,height/2);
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
          if (point.placeId === "housing") {
            // Cover the obsolete lettering embedded in the shared background.
            entities.push({depth:Infinity,paint() {
              const [x,y]=screen(616,337);
              ctx.save();
              ctx.translate(x,y); ctx.scale(ratio,ratio);
              ctx.fillStyle="#ffebcb";
              ctx.fillRect(-51,-12,102,24);
              ctx.fillStyle="#583519";
              ctx.textAlign="center"; ctx.textBaseline="middle";
              ctx.font="bold 19px serif";
              ctx.fillText(point.title,0,1);
              ctx.restore();
            }});
          }
          if (point.kind !== "house") continue;
          const [cx,cy] = g.project(point.x+.5,point.y+.5);
          if (point.home?.mine || (ratio >= 1.25 && point.home?.can_visit)) {
            const name = point.home?.mine ? "我的家" : point.home ? point.home.owner.display_name + "的小家" : "待入住";
            entities.push({depth:Infinity, paint:()=>label(name,(lx+rx)/2,by-6)});
          }
        }
      } else {
        const landscape=opt.artImages?.get(garden(width,height));
        if (landscape) Stage.yard(ctx,opt.externalScenery?null:landscape,width,height,g);
        if (!Art.shell(ctx,room,g,opt.artImages)) label("正在载入房间…",width/2,height/2);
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
      if(!city && opt.creatures) opt.creatures.add(ctx,s,g,actorHeight,opt,entities,hits);
      for (const pet of city ? [] : opt.pets || [])
        entities.push({
          // A companion crossing a player's path should pass behind their boots.
          depth: place ? pet.drawY-1 : pet.drawX + pet.drawY + .25,
          paint() {
            const [a, b] = g.project(pet.drawX + 0.5, pet.drawY + 0.5),
            size = Math.min(actorHeight*.39, Math.max(34,u * 2.3));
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
      for (const p of city ? [] : s.players || []) {
        // The resting player belongs to the seat/bed depth, behind nearer objects.
        if ((home && opt.rest || place?.id==="park" && opt.rest?.kind==="swing" && g.stage.tall) && p.user?.id===opt.myId) continue;
        entities.push({
          depth: place ? (p.drawY ?? p.y) + .1 : (p.drawX ?? p.x) + (p.drawY ?? p.y) + 1.5,
          paint() {
            const [a, b] = g.project(
                (p.drawX ?? p.x) + 0.5,
                (p.drawY ?? p.y) + 0.5,
              ),
              mine = p.user?.id === opt.myId,
              size = actorHeight,
              step = gait(p, s.room, g.project, size, opt.time || 0),
              img = (!p.avatar_style || p.avatar_style === "profile") &&
                opt.images?.get(p.avatar_images?.[step.view]);
            disc(a,b,size*.24,size*.054,"#613e2c30");
            Walk.draw(ctx, p, step, a, b, size, opt.artImages, img, colors[p.outfit] || colors.rose);
            hits.push({
              left: a - size * 0.4,
              right: a + size * 0.4,
              top: b - size,
              bottom: b,
              player: p,
            });
            label((p.user?.display_name || "旅行者")+(mine?" · 我":""), a, b - size - 8,
              mine?"#f7fcff":"#274f7eef",mine?"#164976":"#fff");
          },
        });
      }
      const self = (s.players || []).find((p) => p.user?.id === opt.myId);
      // No standing sprite to uncover while resting or arranging furniture.
      const foot =
        self && !opt.rest && !opt.layout &&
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
              foot[1] > top + actorHeight*.12 &&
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
        actorHeight,
        furnishings:home ? hits.filter(h=>h.itemId) : null,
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
      town,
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
      nearest, inReach,
      occupied: (players) => players.flatMap((p) => Collision.cells(p.x, p.y)),
      projection,
      draw,
    };
  },
);
