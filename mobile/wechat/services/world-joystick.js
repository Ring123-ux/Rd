/* Screen-space joystick shared by mobile web and WeChat; no network calls. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.DollTownJoystick = factory();
})(typeof window === "object" ? window : this, function () {
  function sample(dx, dy, radius = 36) {
    if (![dx, dy, radius].every(Number.isFinite) || radius <= 0)
      return { x: 0, y: 0, vx: 0, vy: 0, strength: 0 };
    const length = Math.hypot(dx, dy),
      clamped = Math.min(length, radius),
      scale = length ? clamped / length : 0;
    const result = { x: dx * scale, y: dy * scale, vx: 0, vy: 0, strength: 0 };
    if (length <= radius * 0.18) return result;
    // Invert the isometric projection: screen X=x-y, screen Y=(x+y)/2.
    const vx = dx + dy * 2,
      vy = dy * 2 - dx,
      total = Math.abs(vx) + Math.abs(vy);
    result.vx = vx / total;
    result.vy = vy / total;
    result.strength = Math.min(1, (clamped / radius - 0.18) / 0.82);
    return result;
  }
  return { sample };
});
