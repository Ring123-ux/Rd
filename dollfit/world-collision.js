/* Continuous foot collision, shared by the browser and native mini program. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.DollTownCollision = factory();
})(typeof window === "object" ? window : this, function () {
  const RADIUS = 0.18,
    EPS = 1e-7,
    SAMPLE = 0.1;
  function cells(x, y) {
    const result = [];
    for (
      let a = Math.floor(x + 0.5 - RADIUS + EPS);
      a <= Math.floor(x + 0.5 + RADIUS - EPS);
      a++
    )
      for (
        let b = Math.floor(y + 0.5 - RADIUS + EPS);
        b <= Math.floor(y + 0.5 + RADIUS - EPS);
        b++
      )
        result.push([a, b]);
    return result;
  }
  const stand = (open, x, y) =>
    Number.isFinite(x) &&
    Number.isFinite(y) &&
    cells(x, y).every((p) => open(...p));
  function straight(open, from, to) {
    // Footprint cells change only when an edge crosses a grid line. Checking
    // each interval is exact, independent of frame rate or segment length.
    const times = [0, 1];
    for (let axis = 0; axis < 2; axis++) {
      const delta = to[axis] - from[axis];
      if (Math.abs(delta) < 1e-12) continue;
      for (const edge of [-RADIUS, RADIUS]) {
        const a = from[axis] + 0.5 + edge,
          b = to[axis] + 0.5 + edge;
        for (
          let k = Math.ceil(Math.min(a, b));
          k <= Math.floor(Math.max(a, b));
          k++
        ) {
          const t = (k - a) / delta;
          if (t > 0 && t < 1) times.push(t);
        }
      }
    }
    times.sort((a, b) => a - b);
    const at = (t) =>
      stand(
        open,
        from[0] + (to[0] - from[0]) * t,
        from[1] + (to[1] - from[1]) * t,
      );
    if (!at(0) || !at(1)) return false;
    for (let i = 1; i < times.length; i++)
      if (!at((times[i - 1] + times[i]) / 2)) return false;
    return true;
  }
  function move(open, from, dx, dy) {
    let [x, y] = from;
    const n = Math.max(
      1,
      Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / SAMPLE),
    );
    dx /= n;
    dy /= n;
    const trail = [];
    for (let i = 0; i < n; i++) {
      let nx = x + dx,
        ny = y + dy;
      if (!straight(open, [x, y], [nx, ny])) {
        // Slide along walls; never cut through blocked diagonal corners.
        if (Math.abs(dx) >= Math.abs(dy) && straight(open, [x, y], [nx, y]))
          ny = y;
        else if (straight(open, [x, y], [x, ny])) nx = x;
        else if (straight(open, [x, y], [nx, y])) ny = y;
        else continue;
      }
      x = nx;
      y = ny;
      trail.push([x, y]);
    }
    return { x, y, trail };
  }
  return { RADIUS, cells, stand, straight, move };
});
