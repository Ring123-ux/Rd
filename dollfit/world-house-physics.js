/* Continuous house collision and stair routes, independent of rendering/network. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.DollHousePhysics = factory();
})(typeof window === "object" ? window : this, function () {
  const R = 0.12;
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
  const key = (p) =>
    p.level + ":" + Math.round(p.x * 2) + "," + Math.round(p.z * 2);
  function build(design, specs) {
    const nodes = new Map(),
      edges = [],
      stairs = [],
      bases = [];
    let y = design.style === "treehouse" ? 1.1 : 0;
    for (const l of design.levels) {
      bases.push(y);
      y += l.height;
    }
    const footprint = (i) => ({
      w: i.rot % 2 ? specs[i.type].d : specs[i.type].w,
      d: i.rot % 2 ? specs[i.type].w : specs[i.type].d,
    });
    const holes = design.levels.map((l, n) => {
      const set = new Set();
      if (n)
        for (const i of design.levels[n - 1].items.filter(
          (i) => i.type === "stairs",
        )) {
          const w = i.rot % 2 ? 3 : 1,
            d = i.rot % 2 ? 1 : 3;
          for (
            let x = Math.floor(i.x - w / 2 + 0.02);
            x < Math.ceil(i.x + w / 2 - 0.02);
            x++
          )
            for (
              let z = Math.floor(i.z - d / 2 + 0.02);
              z < Math.ceil(i.z + d / 2 - 0.02);
              z++
            )
              set.add(x + "," + z);
        }
      return set;
    });
    const floors = design.levels.map(
      (l) => new Map(l.floors.map((f) => [f.x + "," + f.z, f])),
    );
    design.levels.forEach((l, n) => {
      const map = new Map(),
        cells = floors[n];
      for (const f of l.floors) {
        if (f.void) continue;
        for (const [dx, dz, axis, ox, oz] of [
          [0, -1, "x", 0, 0],
          [0, 1, "x", 0, 1],
          [-1, 0, "z", 0, 0],
          [1, 0, "z", 1, 0],
        ]) {
          const next = cells.get(f.x + dx + "," + (f.z + dz));
          if (
            !next ||
            next.void ||
            (f.zone !== "outdoor" && next.zone === "outdoor")
          ) {
            const x = f.x + ox,
              z = f.z + oz,
              k = x + "," + z + "," + axis;
            map.set(k, {
              x,
              z,
              axis,
              kind:
                l.edges[k] ||
                (f.zone === "outdoor"
                  ? "rail"
                  : l.autoWindows &&
                      (((axis === "x" ? x : z) % 3) + 3) % 3 === 1
                    ? "window"
                    : "wall"),
            });
          }
        }
      }
      for (const [k, kind] of Object.entries(l.edges)) {
        if (map.has(k)) continue;
        const [xs, zs, axis] = k.split(","),
          x = +xs,
          z = +zs;
        if (
          (axis === "x" &&
            cells.has(x + "," + z) &&
            cells.has(x + "," + (z - 1))) ||
          (axis === "z" && cells.has(x + "," + z) && cells.has(x - 1 + "," + z))
        )
          map.set(k, { x, z, axis, kind });
      }
      edges[n] = [...map.values()].filter(
        (e) => !["open", "door"].includes(e.kind),
      );
      for (const f of l.floors) {
        if (f.void || holes[n].has(f.x + "," + f.z)) continue;
        for (let a = 0; a < 2; a++)
          for (let b = 0; b < 2; b++) {
            const p = {
              x: f.x + 0.25 + a * 0.5,
              z: f.z + 0.25 + b * 0.5,
              y: bases[n] + 0.045,
              level: n,
            };
            if (
              !l.items.some((i) => {
                const s = specs[i.type],
                  f = footprint(i);
                return (
                  s.solid &&
                  !i.supportId &&
                  !i.garden &&
                  Math.abs(i.x - p.x) < f.w / 2 + R &&
                  Math.abs(i.z - p.z) < f.d / 2 + R
                );
              })
            )
              nodes.set(key(p), p);
          }
      }
    });
    const nearest = (p, level = p.level) => {
      let best = null,
        d = Infinity;
      for (const node of nodes.values())
        if (node.level === level) {
          const n = Math.hypot(p.x - node.x, p.z - node.z);
          if (n < d) {
            d = n;
            best = node;
          }
        }
      return best;
    };
    design.levels.forEach((l, n) => {
      if (n === design.levels.length - 1) return;
      for (const i of l.items.filter((i) => i.type === "stairs")) {
        const angle = (i.rot * Math.PI) / 2,
          point = (z, y, level) => ({
            x: i.x + Math.sin(angle) * z,
            z: i.z + Math.cos(angle) * z,
            y: y + 0.045,
            level,
          });
        const bottom = point(1.75, bases[n], n),
          top = point(-1.75, bases[n + 1], n + 1),
          a = nearest(bottom),
          b = nearest(top);
        if (
          !a ||
          !b ||
          Math.hypot(a.x - bottom.x, a.z - bottom.z) > 1.1 ||
          Math.hypot(b.x - top.x, b.z - top.z) > 1.1
        )
          continue;
        const path = [a, bottom];
        for (let j = 0; j <= 16; j++) {
          const f = j / 16;
          path.push({
            ...point(
              1.5 - f * 3,
              bases[n] + f * l.height,
              f < 0.55 ? n : n + 1,
            ),
            stairs: true,
          });
        }
        path.push(top, b);
        stairs.push({
          id: i.id,
          from: n,
          to: n + 1,
          a: key(a),
          b: key(b),
          path,
        });
      }
    });
    function onStair(p) {
      for (const s of stairs) {
        if (p.level !== s.from && p.level !== s.to) continue;
        for (let i = 1; i < s.path.length; i++) {
          const a = s.path[i - 1],
            b = s.path[i],
            dx = b.x - a.x,
            dy = b.y - a.y,
            dz = b.z - a.z,
            len = dx * dx + dy * dy + dz * dz,
            t = len
              ? Math.max(
                  0,
                  Math.min(
                    1,
                    ((p.x - a.x) * dx + (p.y - a.y) * dy + (p.z - a.z) * dz) /
                      len,
                  ),
                )
              : 0;
          if (
            Math.hypot(
              p.x - a.x - t * dx,
              p.y - a.y - t * dy,
              p.z - a.z - t * dz,
            ) < 0.21
          )
            return true;
        }
      }
      return false;
    }
    function stand(p) {
      const l = design.levels[p.level];
      if (!l) return false;
      if (onStair(p)) return true;
      if (Math.abs(p.y - bases[p.level] - 0.045) > 0.09) return false;
      for (const [dx, dz] of [
        [0, 0],
        [-R, 0],
        [R, 0],
        [0, -R],
        [0, R],
      ]) {
        const k = Math.floor(p.x + dx) + "," + Math.floor(p.z + dz),
          f = floors[p.level].get(k);
        if (!f || f.void || holes[p.level].has(k)) return false;
      }
      return !l.items.some((i) => {
        const s = specs[i.type],
          f = footprint(i);
        return (
          s.solid &&
          !i.supportId &&
          !i.garden &&
          Math.abs(i.x - p.x) < f.w / 2 + R &&
          Math.abs(i.z - p.z) < f.d / 2 + R
        );
      });
    }
    function segment(a, b) {
      if (distance(a, b) > 12) return false;
      const steps = Math.max(1, Math.ceil(distance(a, b) / 0.08));
      for (let i = 0; i <= steps; i++) {
        const f = i / steps,
          p = {
            x: a.x + (b.x - a.x) * f,
            y: a.y + (b.y - a.y) * f,
            z: a.z + (b.z - a.z) * f,
            level: f < 0.5 ? a.level : b.level,
          };
        if (!stand(p)) return false;
      }
      if (a.level === b.level && Math.abs(a.y - b.y) < 0.1)
        for (const e of edges[a.level]) {
          const aa = e.axis === "x" ? a.z : a.x,
            bb = e.axis === "x" ? b.z : b.x,
            c = e.axis === "x" ? e.z : e.x;
          if ((aa - c) * (bb - c) < 0) {
            const f = (c - aa) / (bb - aa),
              v =
                e.axis === "x" ? a.x + (b.x - a.x) * f : a.z + (b.z - a.z) * f,
              low = e.axis === "x" ? e.x : e.z;
            if (v >= low - R && v <= low + 1 + R) return false;
          }
        }
      return true;
    }
    function route(start, target) {
      const closest = nearest(start);
      if (closest && distance(start, closest) > 0.35 && onStair(start)) {
        const candidates = [];
        for (const stair of stairs) {
          let index = 0,
            dist = Infinity;
          stair.path.forEach((p, i) => {
            const d = distance(start, p);
            if (d < dist) {
              dist = d;
              index = i;
            }
          });
          if (dist > 0.35) continue;
          for (const prefix of [
            stair.path.slice(index + 1),
            stair.path.slice(0, index + 1).reverse(),
          ]) {
            if (!prefix.length || !segment(start, prefix[0])) continue;
            const tail = route(prefix.at(-1), target);
            if (tail) {
              const all = [...prefix, ...tail];
              let total = 0,
                last = start;
              for (const p of all) {
                total += distance(last, p);
                last = p;
              }
              candidates.push({ all, total });
            }
          }
        }
        return candidates.sort((a, b) => a.total - b.total)[0]?.all || null;
      }
      const a = closest,
        b = nearest(target);
      if (!a || !b) return null;
      const q = [key(a)],
        prev = new Map([[key(a), null]]);
      let at = 0;
      while (at < q.length) {
        const k = q[at++];
        if (k === key(b)) break;
        const node = nodes.get(k),
          neighbors = [];
        for (const [dx, dz] of [
          [0.5, 0],
          [-0.5, 0],
          [0, 0.5],
          [0, -0.5],
          [0.5, 0.5],
          [0.5, -0.5],
          [-0.5, 0.5],
          [-0.5, -0.5],
        ]) {
          const p = { ...node, x: node.x + dx, z: node.z + dz },
            other = nodes.get(key(p));
          if (other && segment(node, other))
            neighbors.push({ to: key(other), path: [other] });
        }
        for (const stair of stairs) {
          if (stair.a === k) neighbors.push({ to: stair.b, path: stair.path });
          if (stair.b === k)
            neighbors.push({ to: stair.a, path: [...stair.path].reverse() });
        }
        for (const n of neighbors)
          if (!prev.has(n.to)) {
            prev.set(n.to, { from: k, path: n.path });
            q.push(n.to);
          }
      }
      if (!prev.has(key(b))) return null;
      const chunks = [];
      for (let k = key(b); k !== key(a); ) {
        const p = prev.get(k);
        chunks.push(p.path);
        k = p.from;
      }
      const path = chunks.reverse().flat();
      if (segment(start, a)) path.unshift(a);
      else if (distance(start, a) > 0.4) return null;
      if (segment(b, target)) path.push(target);
      return path;
    }
    return { nodes, stairs, bases, edges, nearest, stand, segment, route };
  }
  return { build, distance, key };
});
