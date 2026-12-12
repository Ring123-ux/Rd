/* Local companion movement: collision-safe, decorative and independent of RTT. */
(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(require("./world-map"), require("./world-motion"));
  else root.DollTownPets = factory(root.DollTown, root.DollTownMotion);
})(typeof window === "object" ? window : this, function (map, Motion) {
  function create() {
    let scene = "",
      actors = new Map(),
      routeAt = 0;
    function clear() {
      scene = "";
      actors.clear();
      routeAt = 0;
    }
    function update(s, myId, now) {
      const current = s.room + ":" + s.neighborhood;
      if (current !== scene) {
        clear();
        scene = current;
      }
      const self = s.players.find((p) => p.user.id === myId) || s;
      const players = s.players
        .filter((p) => p.pet?.enabled && (s.room.startsWith("home:") || p.pet.follow))
        .filter(
          (p) =>
            p.user.id === myId || Math.hypot(p.x - self.x, p.y - self.y) < 12,
        )
        .sort((a, b) =>
          a.user.id === myId
            ? -1
            : b.user.id === myId
              ? 1
              : Math.hypot(a.x - self.x, a.y - self.y) -
                Math.hypot(b.x - self.x, b.y - self.y),
        )
        .slice(0, 8);
      const keep = new Set(players.map((p) => p.user.id));
      for (const id of actors.keys()) if (!keep.has(id)) actors.delete(id);
      const due = now - routeAt > 600;
      if (due) routeAt = now;
      const result = [];
      for (const player of players) {
        const x = player.drawX ?? player.x,
          y = player.drawY ?? player.y;
        // Rest beside the owner, leaving both feet visible at the usual camera angle.
        const flat = s.room.startsWith("place:");
        const sides = flat ? [[3,0],[-3,0],[2,-1],[-2,-1]] : [[1,-1],[-1,1]];
        const targets = [...sides, [0,-1],[-1,0],[1,0],[0,1],[0,0]]
          .map(([a, b]) => [Math.floor(x + 0.5) + a, Math.floor(y + 0.5) + b])
          .filter((p) => map.walkable(s.room, ...p));
        if (!targets.length) continue;
        let actor = actors.get(player.user.id);
        if (!actor) {
          actor = Motion.create({
            room: s.room,
            x: targets[0][0],
            y: targets[0][1],
          });
          actors.set(player.user.id, actor);
        }
        let at = actor.advance(now);
        if (due && (Math.hypot(at.x - x, at.y - y) > (flat ? 3.6 : 1.9) ||
          Math.hypot(at.x - x, at.y - y) < 1.1)) {
          const beside = targets.filter(([tx,ty]) => flat
            ? Math.abs(tx - x) >= 1.8 : Math.abs(tx - x - (ty - y)) > 1.3);
          const target = (beside.length ? beside : targets).sort(
            (a, b) =>
              Math.hypot(a[0] - at.x, a[1] - at.y) -
              Math.hypot(b[0] - at.x, b[1] - at.y),
          )[0];
          actor.route(target, now);
        }
        actor.ack(actor.packet());
        result.push({
          ...at,
          name: player.pet.name,
          coat: player.pet.coat,
          ownerId: player.user.id,
        });
      }
      return result;
    }
    return { update, clear };
  }
  return { create };
});
