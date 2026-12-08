/* Shared street mask sampled from the paving in the source illustration. */
(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(require("./world-town-data"));
  else root.DollTownTerrain = factory(root.DollTownData);
})(typeof window === "object" ? window : this, function (data) {
  const cells = new Uint8Array(data.width * data.height), street = [];
  for (const [y, ...runs] of data.illustration.rows) {
    for (let i = 0; i < runs.length; i += 2) {
      for (let x = runs[i]; x <= runs[i + 1]; x++) {
        cells[y * data.width + x] = 1;
        street.push([x,y]);
      }
    }
  }
  function walkable(x, y) {
    return Number.isInteger(x) && Number.isInteger(y) &&
      x >= 1 && x < data.width - 1 && y >= 1 && y < data.height - 1 &&
      cells[y * data.width + x] === 1;
  }
  function closest(x, y) {
    if (walkable(x,y)) return [x,y];
    let best, score = Infinity;
    for (const cell of street) {
      const dx = cell[0]-x, dy = cell[1]-y;
      const distance = (dx-dy)**2 + ((dx+dy)*.5)**2;
      if (distance < score) {
        score = distance;
        best = cell;
      }
    }
    return best;
  }
  return { data, walkable, closest, cells };
});
