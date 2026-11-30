/* Device-local movement. Network snapshots never set the speed of this clock. */
(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(require("./world-map"));
  else root.DollTownMotion = factory(root.DollTown);
})(typeof window === "object" ? window : this, function (map) {
  const STEP_MS = 160,
    vectors = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  function create(snapshot) {
    let room,
      x,
      y,
      direction = "down",
      step = null,
      queue = [],
      held = "",
      analog = null,
      credit = [0, 0],
      lastTime = null;
    function reset(s) {
      room = s.room;
      x = s.x;
      y = s.y;
      step = null;
      queue = [];
      held = "";
      analog = null;
      credit = [0, 0];
      lastTime = null;
      direction = "down";
    }
    function start(now) {
      let to = queue.shift();
      const routed = !!to;
      if (!to && analog) {
        const weights = [Math.abs(analog.x), Math.abs(analog.y)];
        const candidates = [
          [x + Math.sign(analog.x), y],
          [x, y + Math.sign(analog.y)],
        ];
        const open = candidates.map(
          (p, i) => weights[i] > 0 && map.walkable(room, ...p),
        );
        credit = credit.map((value, i) => value + weights[i]);
        const preferred = credit[0] >= credit[1] ? 0 : 1;
        const chosen = open[preferred]
          ? preferred
          : open[1 - preferred]
            ? 1 - preferred
            : -1;
        if (chosen < 0) {
          credit = [0, 0];
          return;
        }
        to = candidates[chosen];
        if (open[0] && open[1]) credit[chosen] -= 1;
        else credit = [0, 0];
      }
      if (!to && vectors[held]) {
        const [a, b] = vectors[held];
        to = [x + a, y + b];
      }
      if (
        !to ||
        !map.walkable(room, ...to) ||
        Math.abs(to[0] - x) + Math.abs(to[1] - y) !== 1
      )
        return;
      direction =
        to[0] > x ? "right" : to[0] < x ? "left" : to[1] > y ? "down" : "up";
      if (analog && !routed) direction = analog.direction;
      step = {
        from: [x, y],
        to,
        at: now,
        duration: STEP_MS / (analog && !routed ? analog.speed : 1),
      };
    }
    function advance(now) {
      if (lastTime !== null && now - lastTime > 500) {
        if (step) step.at = now;
        lastTime = now;
        return position(now);
      }
      lastTime = now;
      if (!step) start(now);
      let count = 0;
      while (step && now - step.at >= step.duration && count++ < 4) {
        const end = step.at + step.duration;
        [x, y] = step.to;
        step = null;
        start(end);
      }
      return position(now);
    }
    function position(now) {
      const f = step
        ? Math.max(0, Math.min(1, (now - step.at) / step.duration))
        : 0;
      return {
        x,
        y,
        direction,
        drawX: step ? step.from[0] + (step.to[0] - step.from[0]) * f : x,
        drawY: step ? step.from[1] + (step.to[1] - step.from[1]) * f : y,
        moving: Boolean(step),
      };
    }
    function route(to, now) {
      const from = step ? step.to : [x, y],
        result = map.path(room, from, to);
      if (!result.length && (from[0] !== to[0] || from[1] !== to[1]))
        return false;
      held = "";
      analog = null;
      credit = [0, 0];
      queue = result;
      if (!step) start(now);
      return true;
    }
    function press(value, now) {
      analog = null;
      credit = [0, 0];
      held = value;
      queue = [];
      if (!step) start(now);
    }
    function release() {
      held = "";
      analog = null;
      credit = [0, 0];
    }
    function steer(vx, vy, strength, now) {
      if (![vx, vy, strength].every(Number.isFinite)) return;
      const total = Math.abs(vx) + Math.abs(vy);
      if (total < 1e-6 || strength <= 0) {
        stop();
        return;
      }
      if (
        !analog ||
        Math.sign(vx) !== Math.sign(analog.x) ||
        Math.sign(vy) !== Math.sign(analog.y)
      )
        credit = [0, 0];
      const sx = vx - vy,
        sy = (vx + vy) / 2;
      analog = {
        x: vx / total,
        y: vy / total,
        speed: 0.4 + 0.6 * Math.min(1, strength),
        direction:
          Math.abs(sx) > Math.abs(sy)
            ? sx > 0
              ? "right"
              : "left"
            : sy > 0
              ? "down"
              : "up",
      };
      held = "";
      queue = [];
      if (!step) start(now);
    }
    function stop() {
      held = "";
      queue = [];
      analog = null;
      credit = [0, 0];
    }
    function pause() {
      stop();
      step = null;
      lastTime = null;
    }
    function idle() {
      return !step && !queue.length && !held && !analog;
    }
    reset(snapshot);
    return {
      reset,
      advance,
      position,
      route,
      press,
      steer,
      release,
      stop,
      pause,
      idle,
    };
  }
  return { create, STEP_MS };
});
