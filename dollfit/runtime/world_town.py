"""Illustration-aligned street mask shared by both clients and the server."""
from pathlib import Path
import json

DATA = json.loads((Path(__file__).resolve().parents[1] / 'world-town.json').read_text(encoding='utf-8'))
WIDTH, HEIGHT = DATA['width'], DATA['height']

CELLS = frozenset((x, y) for y, *runs in DATA['illustration']['rows']
                  for lo, hi in zip(runs[::2], runs[1::2]) for x in range(lo, hi + 1))


def walkable(x, y):
    return type(x) is int and type(y) is int and (x, y) in CELLS


# Place coordinates refer to the illustrated floor, separate from the legacy street mask.
PLACES = {'place:' + p['id']: p for p in DATA['places']}


def place_walkable(room, x, y):
    first, last, edge = PLACES[room]['floor']
    return first <= y <= last and edge <= x <= 28 - edge
