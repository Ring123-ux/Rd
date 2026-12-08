/* Shared local camera and touch math. Camera state never moves the player. */
(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(require("./world-town-data"));
  else root.DollTownCamera = factory(root.DollTownData);
})(typeof window === "object" ? window : this, function (Town) {
  const MIN_ZOOM = 0.5,
    MAX_ZOOM = 8;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const key = (s) =>
    s.room + (s.room === "city" ? ":" + (s.neighborhood || 0) : "");
  const roomArt = Town.room.reference;
  function worldPoint(s, x, y) {
    if (s.room === "city" || !roomArt) return [x-y,(x+y)*.5];
    const { axisX, axisY, unit } = roomArt;
    return [((x-1)*axisX[0]+(y-1)*axisY[0])/unit,
            ((x-1)*axisX[1]+(y-1)*axisY[1])/unit];
  }
  function bounds(s) {
    return s.room === "city"
      ? {
          left: -Town.illustration.origin[0] / Town.illustration.unit,
          right: (Town.illustration.size[0] - Town.illustration.origin[0]) / Town.illustration.unit,
          top: -Town.illustration.origin[1] / Town.illustration.unit,
          bottom: (Town.illustration.size[1] - Town.illustration.origin[1]) / Town.illustration.unit,
        }
      : { left:-roomArt.origin[0]/roomArt.unit, right:(roomArt.size[0]-roomArt.origin[0])/roomArt.unit,
          top:-roomArt.origin[1]/roomArt.unit, bottom:(roomArt.size[1]-roomArt.origin[1])/roomArt.unit };
  }
  function initial(s) {
    const b = bounds(s);
    return { zoom: 1, cx: (b.left + b.right) / 2, cy: (b.top + b.bottom) / 2 };
  }
  function projection(s, width, height, view = initial(s)) {
    const b = bounds(s),
      pad = Math.min(24, Math.max(8, width * 0.03));
    const fit = Math.max(
      0.1,
      Math.min(
        (width - pad * 2) / (b.right - b.left),
        (height - pad * 2) / (b.bottom - b.top),
      ),
    );
    const u = fit * clamp(view.zoom, MIN_ZOOM, MAX_ZOOM),
      v = u * 0.5;
    const ox = width / 2 - view.cx * u,
      oy = height / 2 - view.cy * u;
    return {
      u,
      v,
      ox,
      oy,
      reference:s.room === "city" ? null : roomArt,
      project(x, y, z = 0) {
        const [a,b] = worldPoint(s,x,y);
        return [ox+a*u, oy+(b-z)*u];
      },
      at(px, py) {
        const a = (px - ox) / u,
          b = (py - oy) / v;
        if (s.room !== "city") {
          const { axisX:[ax,ay], axisY:[bx,by], unit } = roomArt;
          const determinant = ax*by-ay*bx, sx = a*unit, sy = b*unit/2;
          return [Math.floor(1+(sx*by-sy*bx)/determinant+1e-9),
                  Math.floor(1+(ax*sy-ay*sx)/determinant+1e-9)];
        }
        return [Math.floor((a + b) / 2 + 1e-9), Math.floor((b - a) / 2 + 1e-9)];
      },
    };
  }
  function create() {
    const views = new Map();
    function get(s) {
      if (!views.has(key(s))) views.set(key(s), initial(s));
      return views.get(key(s));
    }
    function constrain(s, view) {
      const b = bounds(s),
        w = b.right - b.left,
        h = b.bottom - b.top;
      view.cx = clamp(view.cx, b.left - w / 2, b.right + w / 2);
      view.cy = clamp(view.cy, b.top - h / 2, b.bottom + h / 2);
      return view;
    }
    function pan(s, width, height, dx, dy) {
      if (![dx, dy].every(Number.isFinite)) return;
      const view = get(s),
        g = projection(s, width, height, view);
      view.cx -= dx / g.u;
      view.cy -= dy / g.u;
      constrain(s, view);
    }
    function zoomAt(s, width, height, factor, x = width / 2, y = height / 2) {
      if (![factor, x, y].every(Number.isFinite) || factor <= 0) return;
      const view = get(s),
        old = projection(s, width, height, view);
      const wx = (x - old.ox) / old.u,
        wy = (y - old.oy) / old.u;
      view.zoom = clamp(view.zoom * factor, MIN_ZOOM, MAX_ZOOM);
      const next = projection(s, width, height, view);
      view.cx = wx - (x - width / 2) / next.u;
      view.cy = wy - (y - height / 2) / next.u;
      constrain(s, view);
    }
    return {
      get,
      pan,
      zoomAt,
      frame(s, width, height, r) {
        const view = get(s),
          base = projection(s, width, height, initial(s)),
          pad = Math.min(32, width * 0.06);
        const unit = Math.min(
          (width - pad * 2) / (r[2] + r[3] + 4),
          (height - pad * 2) / ((r[2] + r[3]) / 2 + 8),
        );
        view.zoom = clamp(unit / base.u, MIN_ZOOM, MAX_ZOOM);
        [view.cx,view.cy] = worldPoint(s,r[0]+r[2]/2,r[1]+r[3]/2);
        view.cy -= 2;
        constrain(s, view);
      },
      reset(s) {
        views.set(key(s), initial(s));
      },
      locate(s) {
        const view = get(s);
        [view.cx,view.cy] = worldPoint(s,s.x,s.y);
        view.zoom = Math.max(view.zoom, s.room === "city" ? 2.4 : 1.6);
        constrain(s, view);
      },
      clear() {
        views.clear();
      },
    };
  }
  function gesture(camera) {
    let last = [],
      origin = null,
      moved = false,
      sceneKey = "";
    const valid = (points) =>
      points
        .filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y))
        .slice(0, 2)
        .map((p) => ({ x: p.x, y: p.y }));
    const center = (p) => ({
      x: (p[0].x + p[1].x) / 2,
      y: (p[0].y + p[1].y) / 2,
    });
    const distance = (p) => Math.hypot(p[1].x - p[0].x, p[1].y - p[0].y);
    function cancel() {
      last = [];
      origin = null;
      moved = false;
      sceneKey = "";
    }
    function start(s, points) {
      const next = valid(points);
      if (!next.length) return;
      if (!last.length || sceneKey !== key(s)) {
        cancel();
        origin = next[0];
      } else moved = true;
      sceneKey = key(s);
      last = next;
      if (next.length > 1) moved = true;
    }
    function move(s, width, height, points) {
      const next = valid(points);
      if (sceneKey !== key(s)) {
        cancel();
        return false;
      }
      if (!last.length || !next.length) return false;
      if (next.length !== last.length) {
        moved = true;
        last = next;
        return false;
      }
      if (next.length === 2) {
        const a = center(last),
          b = center(next),
          d = distance(last);
        if (d > 2)
          camera.zoomAt(s, width, height, distance(next) / d, a.x, a.y);
        camera.pan(s, width, height, b.x - a.x, b.y - a.y);
        moved = true;
      } else {
        if (
          !moved &&
          Math.hypot(next[0].x - origin.x, next[0].y - origin.y) <= 7
        )
          return false;
        camera.pan(
          s,
          width,
          height,
          next[0].x - last[0].x,
          next[0].y - last[0].y,
        );
        moved = true;
      }
      last = next;
      return true;
    }
    function end(points) {
      const remaining = valid(points),
        tap = last.length === 1 && !moved && !remaining.length;
      if (remaining.length) {
        last = remaining;
        moved = true;
      } else cancel();
      return tap;
    }
    return { start, move, end, cancel };
  }
  return {
    create,
    gesture,
    projection,
    bounds,
    initial,
    key,
    MIN_ZOOM,
    MAX_ZOOM,
  };
});
