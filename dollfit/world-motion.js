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
      lastTime = null;
    function reset(s) {
      room = s.room;
      x = s.x;
      y = s.y;
      step = null;
      queue = [];
      held = "";
      lastTime = null;
      direction = "down";
    }
    function start(now) {
      let to = queue.shift();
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
      step = { from: [x, y], to, at: now };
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
      while (step && now - step.at >= STEP_MS && count++ < 4) {
        const end = step.at + STEP_MS;
        [x, y] = step.to;
        step = null;
        start(end);
      }
      return position(now);
    }
    function position(now) {
      const f = step ? Math.max(0, Math.min(1, (now - step.at) / STEP_MS)) : 0;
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
      queue = result;
      if (!step) start(now);
      return true;
    }
    function press(value, now) {
      held = value;
      queue = [];
      if (!step) start(now);
    }
    function release() {
      held = "";
    }
    function stop() {
      held = "";
      queue = [];
    }
    function pause() {
      stop();
      step = null;
      lastTime = null;
    }
    function idle() {
      return !step && !queue.length && !held;
    }
    reset(snapshot);
    return {
      reset,
      advance,
      position,
      route,
      press,
      release,
      stop,
      pause,
      idle,
    };
  }
  return { create, STEP_MS };
});
