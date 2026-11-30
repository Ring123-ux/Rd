"""Continuous foot geometry and reconciliation of a client's traversed polyline."""
import math

RADIUS = .18
EPS = 1e-7


def cells(x, y):
    return [(a, b)
            for a in range(math.floor(x + .5 - RADIUS + EPS), math.floor(x + .5 + RADIUS - EPS) + 1)
            for b in range(math.floor(y + .5 - RADIUS + EPS), math.floor(y + .5 + RADIUS - EPS) + 1)]


def stand(open_cell, point):
    return all(open_cell(*p) for p in cells(*point))


def straight(open_cell, start, end):
    times = [0, 1]
    for axis in (0, 1):
        delta = end[axis] - start[axis]
        if abs(delta) < 1e-12:
            continue
        for edge in (-RADIUS, RADIUS):
            a, b = start[axis] + .5 + edge, end[axis] + .5 + edge
            times += [(k - a) / delta for k in range(math.ceil(min(a, b)), math.floor(max(a, b)) + 1)
                      if 0 < (k - a) / delta < 1]
    times.sort()
    at = lambda t: stand(open_cell, [start[j] + (end[j] - start[j]) * t for j in (0, 1)])
    return at(0) and at(1) and all(at((a+b)/2) for a, b in zip(times, times[1:]))


def point(value):
    if (not isinstance(value, list) or len(value) != 2 or
            any(type(v) not in (int, float) or not math.isfinite(v) or abs(v) > 1000 for v in value)):
        raise ValueError('行走位置无效。')
    return value


def distance(body, current, open_cell):
    target, origin = point(body.get('target')), point(body.get('origin'))
    trail = body.get('trail')
    if not isinstance(trail, list):
        raise ValueError('行走路径无效。')
    if len(trail) > 512:
        return None
    points = [origin] + [point(p) for p in trail]
    if math.dist(points[-1], target) > 1e-6:
        raise ValueError('行走路径与终点不一致。')
    # A lost response can leave an already committed prefix in the next packet.
    suffix = None
    if math.dist(points[-1], current) < 1e-5:
        suffix = [current]
    else:
        for i in range(len(points) - 1):
            a, b = points[i:i + 2]
            length = sum((b[j] - a[j]) ** 2 for j in (0, 1))
            t = sum((current[j] - a[j]) * (b[j] - a[j]) for j in (0, 1)) / length if length else 0
            if -1e-6 <= t <= 1 + 1e-6 and math.dist(current, [a[j] + t * (b[j] - a[j]) for j in (0, 1)]) < 1e-5:
                suffix = [current] + points[i + 1:]
    if suffix is None or not stand(open_cell, current):
        return None
    total = sum(math.dist(a, b) for a, b in zip(suffix, suffix[1:]))
    if total > 481 or not all(straight(open_cell, a, b) for a, b in zip(suffix, suffix[1:])):
        return None
    return total
