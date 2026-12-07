/* Canonical geometry shared by rendering, local movement and server tests. */
(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(require("./world-town-data"));
  else root.DollTownTerrain = factory(root.DollTownData);
})(typeof window === "object" ? window : this, function (data) {
  const inside = (x, y, r) =>
    x >= r[0] && y >= r[1] && x < r[0] + r[2] && y < r[1] + r[3];
  function riverY(x) {
    const points = data.river.points;
    for (let i = 1; i < points.length; i++)
      if (x <= points[i][0]) {
        const a = points[i - 1],
          b = points[i];
        return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
      }
    return points[points.length - 1][1];
  }
  function water(x, y) {
    if (Math.abs(y + 0.5 - riverY(x + 0.5)) < data.river.width / 2) return true;
    return data.ponds.some(
      (r) =>
        Math.pow((x + 0.5 - r[0] - r[2] / 2) / (r[2] / 2), 2) +
          Math.pow((y + 0.5 - r[1] - r[3] / 2) / (r[3] / 2), 2) <
        1,
    );
  }
  const solids = data.lots
    .map((p) => [...p, 6, 4])
    .concat(
      data.shops,
      data.facilities.map((f) => f.rect),
      data.props.filter((p) => p.solid).map((p) => p.rect),
      data.fences,
    );
  const cells = new Uint8Array(data.width * data.height);
  function insideBoundary(x, y) {
    let result = false;
    for (let i = 0, j = data.boundary.length - 1; i < data.boundary.length; j = i++) {
      const [ax, ay] = data.boundary[i], [bx, by] = data.boundary[j];
      if ((ay > y) !== (by > y) && x < (bx-ax)*(y-ay)/(by-ay)+ax) result = !result;
    }
    return result;
  }
  for (let y = 1; y < data.height - 1; y++)
    for (let x = 1; x < data.width - 1; x++)
      cells[y * data.width + x] = Number(
        insideBoundary(x + 0.5, y + 0.5) &&
          (!water(x, y) || data.bridges.some((b) => inside(x, y, b.rect))) &&
          !solids.some((r) => inside(x, y, r)),
      );
  function walkable(x, y) {
    return (
      Number.isInteger(x) &&
      Number.isInteger(y) &&
      x >= 1 &&
      x < data.width - 1 &&
      y >= 1 &&
      y < data.height - 1 &&
      cells[y * data.width + x] === 1
    );
  }
  return { data, inside, riverY, water, walkable, cells };
});
