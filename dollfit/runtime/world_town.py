"""One canonical town geometry; no client-supplied terrain is trusted."""
from pathlib import Path
import json

DATA = json.loads((Path(__file__).resolve().parents[1]/'world-town.json').read_text(encoding='utf-8'))
WIDTH, HEIGHT = DATA['width'], DATA['height']

def inside(x, y, r):
    return r[0] <= x < r[0]+r[2] and r[1] <= y < r[1]+r[3]

def river_y(x):
    points = DATA['river']['points']
    for a, b in zip(points, points[1:]):
        if x <= b[0]:
            return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])
    return points[-1][1]

def water(x, y):
    if abs(y+.5-river_y(x+.5)) < DATA['river']['width']/2:
        return True
    return any(((x+.5-r[0]-r[2]/2)/(r[2]/2))**2+((y+.5-r[1]-r[3]/2)/(r[3]/2))**2 < 1 for r in DATA['ponds'])

SOLIDS = ([p+[6,4] for p in DATA['lots']]+DATA['shops']+[f['rect'] for f in DATA['facilities']]
          +[p['rect'] for p in DATA['props'] if p['solid']]+DATA['fences'])

def inside_boundary(x, y):
    result = False
    boundary = DATA['boundary']
    for (ax, ay), (bx, by) in zip(boundary, boundary[1:] + boundary[:1]):
        if (ay > y) != (by > y) and x < (bx-ax)*(y-ay)/(by-ay)+ax:
            result = not result
    return result

CELLS = frozenset((x,y) for y in range(1,HEIGHT-1) for x in range(1,WIDTH-1)
                  if inside_boundary(x+.5,y+.5)
                  and (not water(x,y) or any(inside(x,y,b['rect']) for b in DATA['bridges']))
                  and not any(inside(x,y,r) for r in SOLIDS))

def walkable(x, y):
    return type(x) is int and type(y) is int and (x,y) in CELLS
