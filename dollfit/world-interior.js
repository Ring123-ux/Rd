/* Painted 2D surfaces follow the same isometric grid as the room editor. */
(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(require("./world-room"), require("./world-felt-interior"));
  else root.DollTownInterior = factory(root.DollRoom, root.DollFeltInterior);
})(typeof window === "object" ? window : this, function (Room, Art) {
  const walls = {
    cream: ["#fff2dc", "#e9caa3", "#9a654e"],
    sage: ["#eef0d7", "#c7cba4", "#797656"],
    rose: ["#fff0e6", "#e9c1b2", "#a37269"],
    sky: ["#eef2e8", "#c8d6cf", "#678581"],
  };
  const floors = {
    oak: ["#dbab7c", "#e5b789", "#d2a274", "#a97551"],
    walnut: ["#b18164", "#ba8d6d", "#a9795c", "#78513d"],
    ivory: ["#ead8b9", "#f1e1c6", "#e1cda8", "#a99571"],
    honey: ["#ddae70", "#e7b87d", "#d4a66d", "#a67844"],
    tile: ["#ded3ba", "#e7dac1", "#dbceb4", "#b4a58b"],
    terracotta: ["#c99178", "#d79f84", "#c5886e", "#a06d55"],
  };
  function sprite(ctx, images, key, x, y, width, height) {
    const image = images?.get(Art.url);
    if (!image) return false;
    ctx.drawImage(image, ...Art.frames[key], x, y, width, height);
    return true;
  }
  function quad(ctx, points, color) {
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    for (const point of points.slice(1)) ctx.lineTo(...point);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }
  function wall(ctx, g, side, length, paint, images, showStitch) {
    const [x,y] = g.project(1,1,4.65), u = g.u;
    ctx.save();
    ctx.transform(side*u,g.v,0,u,x,y);
    const wash = ctx.createLinearGradient(0,0,length,4.65);
    wash.addColorStop(0,paint[1]);
    wash.addColorStop(.3,paint[0]);
    wash.addColorStop(1,paint[1]);
    ctx.fillStyle = wash;
    ctx.fillRect(0,0,length,4.68);
    ctx.fillStyle = "#84644828";
    ctx.fillRect(0,3.86,length,0.78);
    ctx.strokeStyle = "#795b3c28";
    ctx.lineWidth = 0.035;
    ctx.beginPath();
    for (let panel = .7; panel < length; panel += .85) {
      ctx.moveTo(panel,3.88);
      ctx.lineTo(panel,4.57);
    }
    ctx.stroke();
    ctx.fillStyle = paint[2];
    ctx.fillRect(0,-.16,length,.24);
    ctx.fillRect(0,4.46,length,.22);
    ctx.fillStyle = "#f8e5c4b3";
    ctx.fillRect(0,-.12,length,.047);
    ctx.fillRect(0,3.80,length,.11);
    ctx.fillRect(0,4.48,length,.045);
    if (!sprite(ctx,images,"window",4,.36,4,3.08)) {
      ctx.fillStyle = "#af8865";
      ctx.fillRect(4,.63,4,2.62);
      ctx.fillStyle = "#d7ddbc";
      ctx.fillRect(4.17,.81,3.66,2.25);
      ctx.fillStyle = "#ae8764";
      ctx.fillRect(5.9,.81,.14,2.25);
      ctx.fillRect(4.17,1.8,3.66,.13);
    }
    if (showStitch) sprite(ctx,images,"stitch",11.6,.26,1.28,1.58);
    ctx.restore();
  }
  function floor(ctx, g, width, depth, palette, tiled) {
    const [x,y] = g.project(1,1), u = g.u;
    ctx.save();
    ctx.transform(u,g.v,-u,g.v,x,y);
    const wash = ctx.createLinearGradient(0,0,width,depth);
    wash.addColorStop(0,palette[2]);
    wash.addColorStop(.48,palette[1]);
    wash.addColorStop(1,palette[0]);
    ctx.fillStyle = wash;
    ctx.fillRect(0,0,width,depth);
    const plank = tiled ? 1.25 : .68, length = tiled ? 1.45 : 4.3;
    ctx.lineWidth = .026;
    ctx.strokeStyle = palette[3]+"80";
    ctx.beginPath();
    for (let row = 0; row * plank < depth; row++) {
      const a = row*plank, b = Math.min(depth,a+plank);
      ctx.moveTo(0,a);
      ctx.lineTo(width,a);
      for (let joint = tiled ? length : .72+row*1.91%length; joint < width; joint += length) {
        ctx.moveTo(joint,a);
        ctx.lineTo(joint,b);
      }
    }
    ctx.stroke();
    if (!tiled) {
      ctx.lineWidth = .02;
      ctx.strokeStyle = "#85523329";
      ctx.beginPath();
      for (let row = 0; row * plank+.22 < depth; row++) {
        const x1 = .8+row*1.73%(width-7), y1 = row*plank+.22;
        ctx.moveTo(x1,y1);
        ctx.quadraticCurveTo(x1+2.3,y1+.12,x1+5.5,y1);
      }
      ctx.stroke();
    }
    ctx.restore();
  }
  function shell(ctx, layout, g, images) {
    const w = Room.width-1, d = Room.height-1, door = Room.entry[0];
    const wallPaint = walls[layout.wall] || walls.cream;
    const floorPaint = floors[layout.floor] || floors.oak;
    const point = (x,y,z=0) => g.project(x,y,z);
    floor(ctx,g,w-1,d-1,floorPaint,layout.floor === "tile");
    const showStitch = !layout.items.some(item => Room.catalog[item.type].mount === "wall" &&
      item.y === 1 && item.x < 14 && item.x+Room.dimensions(item)[0] > 12.6);
    wall(ctx,g,1,w-1,wallPaint,images,showStitch);
    wall(ctx,g,-1,d-1,wallPaint,images,false);
    const a = point(w,1), b = point(w,d), c = point(1,d);
    quad(ctx,[a,b,point(w,d,-.64),point(w,1,-.64)],floorPaint[3]);
    quad(ctx,[c,b,point(w,d,-.64),point(1,d,-.64)],floorPaint[2]);
    for (const [from,to] of [[1,door-1],[door+2,w]]) {
      quad(ctx,[point(from,d),point(to,d),point(to,d-.20,.16),point(from,d-.20,.16)],"#edd1a8");
    }
    quad(ctx,[point(door-1,d),point(door+2,d),point(door+2,d+.85,-.30),point(door-1,d+.85,-.30)],"#dcb88d");
    quad(ctx,[point(door-1,d+.85,-.30),point(door+2,d+.85,-.30),point(door+2,d+.85,-.64),point(door-1,d+.85,-.64)],"#c19a73");
  }
  return { url: Art.url, shell, sprite };
});
