/* Local continuous motion; network latency never controls the movement clock. */
(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(
      require("./world-map"),
      require("./world-collision"),
    );
  else root.DollTownMotion = factory(root.DollTown, root.DollTownCollision);
})(typeof window === "object" ? window : this, function (map, Collision) {
  const STEP_MS = 160,
    SPEED = 1000 / STEP_MS,
    vectors = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  function snapshot(s) {
    function precise(p) {
      const { fx, fy, ...rest } = p;
      return {
        ...rest,
        x: Number.isFinite(fx) ? fx : p.x,
        y: Number.isFinite(fy) ? fy : p.y,
      };
    }
    return { ...precise(s), players: (s.players || []).map(precise) };
  }
  function peerPosition(peer, now, immediate = false) {
    const ratio = immediate ? 1 : Math.max(0,Math.min(1,(now-peer.at)/peer.duration));
    return {
      x: peer.fromX + (peer.x-peer.fromX)*ratio,
      y: peer.fromY + (peer.y-peer.fromY)*ratio,
      moving: ratio<1 && Math.hypot(peer.x-peer.fromX,peer.y-peer.fromY)>.02,
    };
  }
  function peerSample(previous, next, now) {
    const origin = previous ? peerPosition(previous,now) : next;
    const seconds = Math.hypot(origin.x-next.x,origin.y-next.y) / SPEED;
    const duration = previous ? Math.min(900,Math.max(320,now-previous.at,seconds*1000)) : 320;
    if (seconds > 1.7) return {fromX:next.x,fromY:next.y,x:next.x,y:next.y,at:now,duration};
    return {fromX:origin.x,fromY:origin.y,x:next.x,y:next.y,at:now,duration};
  }
  function create(s, pace = () => 1) {
    let room,
      x,
      y,
      direction = "down",
      queue = [],
      held = new Set(),
      analog = null,
      lastTime = null,
      moving = false, blocked = false;
    let generation = 0,
      serial = 0,
      trail = [];
    const open = (a, b) => map.walkable(room, a, b);
    function reset(s) {
      s = snapshot(s);
      room = s.room;
      x = s.x;
      y = s.y;
      direction = "down";
      blocked=false;
      queue = [];
      held.clear();
      analog = null;
      lastTime = null;
      moving = false;
      generation++;
      trail = [{ id: ++serial, p: [x, y] }];
    }
    function record(p) {
      if (
        Math.hypot(
          p[0] - trail[trail.length - 1].p[0],
          p[1] - trail[trail.length - 1].p[1],
        ) < 1e-9
      )
        return;
      const vertex = { id: ++serial, p: [...p] };
      if (trail.length > 1) {
        const a = trail[trail.length - 2].p,
          b = trail[trail.length - 1].p,
          ux = b[0] - a[0],
          uy = b[1] - a[1],
          vx = p[0] - b[0],
          vy = p[1] - b[1];
        if (Math.abs(ux * vy - uy * vx) < 1e-8 && ux * vx + uy * vy >= 0) {
          trail[trail.length - 1] = vertex;
          return;
        }
      }
      trail.push(vertex);
    }
    function face(vx, vy) {
      const flat = room.startsWith("place:");
      const sx = flat ? vx : vx - vy,
        sy = flat ? vy : (vx + vy) / 2;
      // Hysteresis prevents a lightly wobbling diagonal stick from rapidly
      // swapping front and side artwork while the travel vector stays free.
      const lateral = direction === "left" || direction === "right";
      direction =
        Math.abs(sx) > Math.abs(sy) * (lateral ? .87 : 1.15)
          ? sx > 0
            ? "right"
            : "left"
          : sy > 0
            ? "down"
            : "up";
    }
    function input() {
      if (analog) return analog;
      let vx = 0,
        vy = 0;
      for (const k of held) {
        vx += vectors[k][0];
        vy += vectors[k][1];
      }
      const length = Math.hypot(vx, vy);
      return length ? { vx: vx / length, vy: vy / length, speed: 1 } : null;
    }
    function advance(now) {
      if (lastTime === null) {
        lastTime = now;
        return position();
      }
      let dt = now - lastTime;
      lastTime = now;
      if (dt <= 0) return position();
      if (dt > 500) {
        moving = false;
        return position();
      }
      blocked=false;
      let remaining = (Math.min(dt, 100) * SPEED) / 1000;
      moving = false;
      const v = input();
      if (v) {
        face(v.vx, v.vy);
        remaining *= pace(v.vx, v.vy, SPEED);
        const result = Collision.move(
          open,
          [x, y],
          v.vx * remaining * v.speed,
          v.vy * remaining * v.speed,
        );
        const distance=Math.hypot(result.x-x,result.y-y);
        moving=distance>1e-8;
        blocked=!moving;
        if (moving) face(result.x-x,result.y-y);
        for (const p of result.trail) record(p);
        x = result.x;
        y = result.y;
      } else {
        while (queue.length && remaining > 1e-9) {
          const to = queue[0],
            dx = to[0] - x,
            dy = to[1] - y,
            d = Math.hypot(dx, dy);
          if (d < 1e-8) {
            [x, y] = to;
            queue.shift();
            continue;
          }
          face(dx, dy);
          const rate = pace(dx / d, dy / d, SPEED),
            amount = Math.min(d, remaining * rate),
            p =
              amount === d
                ? to
                : [x + (dx / d) * amount, y + (dy / d) * amount];
          if (!Collision.straight(open, [x, y], p)) {
            queue = [];
            break;
          }
          [x, y] = p;
          record(p);
          moving = true;
          remaining -= amount / rate;
          if (amount === d) queue.shift();
        }
      }
      return position();
    }
    const position = () => ({ x, y, drawX: x, drawY: y, direction, moving, blocked });
    function route(to, now) {
      advance(now);
      to = to.map((v) => Math.floor(v + 0.5));
      if (!Collision.stand(open, ...to)) return false;
      const result = map.path(room, [x, y], to);
      if (
        !result.length &&
        Math.hypot(x - to[0], y - to[1]) > 0.01 &&
        !Collision.straight(open, [x, y], to)
      )
        return false;
      const points = result.length ? result : [to],
        smooth = [];
      let from = [x, y],
        i = 0;
      while (i < points.length) {
        let far = i;
        while (
          far + 1 < points.length &&
          Collision.straight(open, from, points[far + 1])
        )
          far++;
        if (!Collision.straight(open, from, points[far])) return false;
        from = points[far];
        smooth.push(from);
        i = far + 1;
      }
      held.clear();
      analog = null;
      queue = smooth;
      lastTime = now;
      return true;
    }
    function press(value, now) {
      if (!vectors[value]) return;
      advance(now);
      analog = null;
      held.add(value);
      queue = [];
      lastTime = now;
    }
    function release(value, now) {
      if (Number.isFinite(now)) advance(now);
      if (value) held.delete(value);
      else held.clear();
      analog = null;
      moving = false;
    }
    function steer(vx, vy, strength, now) {
      if (![vx, vy, strength].every(Number.isFinite)) return;
      advance(now);
      const length = Math.hypot(vx, vy);
      held.clear();
      queue = [];
      analog =
        length > 1e-6 && strength > 0
          ? {
              vx: vx / length,
              vy: vy / length,
              speed: 0.15 + 0.85 * Math.min(1, strength),
            }
          : null;
      if (!analog) moving = false;
      lastTime = now;
    }
    function stop() {
      blocked=false;
      held.clear();
      analog = null;
      queue = [];
      moving = false;
    }
    function pause() {
      stop();
      lastTime = null;
    }
    function packet() {
      return {
        generation,
        cutId: trail[trail.length - 1].id,
        origin: [...trail[0].p],
        trail: trail.slice(1).map((v) => [...v.p]),
        target: [x, y],
      };
    }
    function ack(p) {
      if (p.generation !== generation) return;
      trail = [
        { id: p.cutId, p: [...p.target] },
        ...trail.filter((v) => v.id > p.cutId),
      ];
    }
    reset(s);
    return {
      reset,
      advance,
      position,
      route,
      press,
      release,
      steer,
      stop,
      pause,
      idle: () => !queue.length && !input(),
      packet,
      ack,
    };
  }
  return { create, snapshot, STEP_MS, peerPosition, peerSample };
});
