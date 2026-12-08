"""Project the existing cottage ground floor onto the 2D collision grid."""
from collections import Counter
import json

from . import world_room as rooms

TYPE_MAP = {
    'bookshelf': 'bookcase', 'coffee': 'table', 'floorlamp': 'lamp',
    'roundrug': 'rug', 'rug': 'wovenrug', 'monstera': 'plant',
    'plant': 'pothos', 'lamp': 'tablelamp',
}
COLORS = {
    'cream': (238, 224, 204), 'sage': (154, 168, 134), 'rose': (213, 166, 148),
    'sky': (165, 187, 192), 'honey': (207, 174, 122),
}


def color(value, palette):
    try:
        rgb = tuple(bytes.fromhex(value.removeprefix('#')))
    except (AttributeError, ValueError):
        return 'cream'
    if len(rgb) != 3:
        return 'cream'
    return min(palette, key=lambda name: sum((a - b) ** 2 for a, b in zip(rgb, COLORS[name])))


def project(design):
    level = design['levels'][0]
    floors = Counter(cell['material'] for cell in level['floors'] if not cell['void'] and cell['material'] in rooms.FLOORS)
    layout = {'items': [], 'wall': color(level['wallColor'], rooms.WALLS),
              'floor': floors.most_common(1)[0][0] if floors else 'oak'}
    skipped = []
    for source in level['items']:
        kind = TYPE_MAP.get(source['type'], source['type'])
        if kind not in rooms.CATALOG or source.get('garden') or len(layout['items']) >= 40:
            skipped.append(source['id'])
            continue
        rotation = source['rot'] % 4
        item = {'id': source['id'], 'type': kind, 'rotation': rotation, 'tone': color(source['color'], rooms.TONES)}
        w, h = rooms.dimensions(item)
        x = min(max(1, round(source['x'] * 2 + 1 - w / 2)), 23 - w)
        y = min(max(1, round(source['z'] * 2 + 1 - h / 2)), 17 - h)
        if rooms.CATALOG[kind].get('mount') == 'wall':
            if x < y:
                x = 1
            else:
                y = 1
        item.update(x=x, y=y)
        try:
            rooms.validate({**layout, 'items': [*layout['items'], item]})
        except ValueError:
            skipped.append(source['id'])
        else:
            layout['items'].append(item)
    return layout, skipped


def import_untouched(conn, home):
    if home['layout_revision'] or home['layout']:
        return
    row = conn.execute('SELECT design,revision FROM world_cottages WHERE owner_id=?', (home['owner_id'],)).fetchone()
    if not row or not row['design'] or row['design'] == 'null':
        return
    design = json.loads(row['design'])
    layout, skipped = project(design)
    if not layout['items'] and design['levels'][0]['items']:
        return
    conn.execute('UPDATE world_homes SET layout=?,layout_revision=1 WHERE owner_id=? AND layout_revision=0 AND layout=?',
                 (json.dumps(layout, ensure_ascii=False), home['owner_id'], ''))
    conn.execute('INSERT OR IGNORE INTO world_room_imports VALUES(?,?,?,?)',
                 (home['owner_id'], row['revision'], len(design['levels']), json.dumps(skipped)))
