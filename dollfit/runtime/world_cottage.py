"""Account-owned Mosslight 2.0 houses, private albums and one-use web handoff."""
from pathlib import Path
import hashlib
import json
import math
import re
import secrets
import time

CATALOG_PATH = Path(__file__).resolve().parents[1] / 'cottage-catalog.json'


class Conflict(ValueError):
    pass


def init(conn):
    conn.executescript('''
      CREATE TABLE IF NOT EXISTS world_cottages(
        owner_id TEXT PRIMARY KEY REFERENCES users(id), revision INTEGER NOT NULL DEFAULT 0,
        design TEXT NOT NULL DEFAULT 'null', slots TEXT NOT NULL DEFAULT '[]',
        pet TEXT NOT NULL DEFAULT '{}', summary TEXT NOT NULL DEFAULT '{}',
        updated REAL NOT NULL DEFAULT 0, last_pet REAL NOT NULL DEFAULT 0,
        request_id TEXT NOT NULL DEFAULT '', request_hash TEXT NOT NULL DEFAULT ''
      );
      CREATE TABLE IF NOT EXISTS world_cottage_photos(
        id TEXT PRIMARY KEY, owner_id TEXT NOT NULL REFERENCES users(id),
        name TEXT NOT NULL, image BLOB NOT NULL, created REAL NOT NULL,
        request_id TEXT NOT NULL, UNIQUE(owner_id,request_id)
      );
      CREATE TABLE IF NOT EXISTS world_cottage_tickets(
        digest TEXT PRIMARY KEY, owner_id TEXT NOT NULL REFERENCES users(id),
        expires REAL NOT NULL
      );
    ''')


def catalogue():
    return json.loads(CATALOG_PATH.read_text(encoding='utf-8-sig'))


def label(value, maximum=24):
    if not isinstance(value, str) or not 1 <= len(value.strip()) <= maximum or re.search(r'[<>\x00-\x1f&"\\]', value):
        raise ValueError(f'名称需为 1 至 {maximum} 个普通文字字符。')
    return value.strip()


def number(value, low, high, whole=False):
    if type(value) not in (int, float) or not math.isfinite(value) or not low <= value <= high or (whole and type(value) is not int):
        raise ValueError('小屋包含无效位置或数量。')
    return value


def color(value, fallback):
    return value if isinstance(value, str) and re.fullmatch(r'#[a-fA-F0-9]{6}', value) else fallback


def validate(raw, cat=None):
    cat = cat or catalogue()
    specs = {i['id']: i for i in cat['furniture']}
    styles = cat['styles']
    if not isinstance(raw, dict) or raw.get('version') != 2 or not isinstance(raw.get('levels'), list) or not 1 <= len(raw['levels']) <= 4:
        raise ValueError('请提交包含 1 至 4 层的新版小屋设计。')
    style = raw.get('style', 'forest')
    if style not in styles:
        raise ValueError('小屋建筑风格无效。')
    result = {'version': 2, 'name': label(raw.get('name', '我的整栋小家')), 'style': style,
              'template': raw.get('template') if raw.get('template') in {p['id'] for p in cat['presets']} else 'blank',
              'viewMode': raw.get('viewMode') if raw.get('viewMode') in ('edit', 'exterior', 'exploded') else 'edit',
              'activeLevel': number(raw.get('activeLevel', 0), 0, len(raw['levels'])-1, True), 'levels': []}
    ids, total = set(), 0
    for index, value in enumerate(raw['levels']):
        if not isinstance(value, dict) or not isinstance(value.get('floors'), list) or not 1 <= len(value['floors']) <= 400 or not isinstance(value.get('items'), list) or len(value['items']) > 220:
            raise ValueError('每层需要 1 至 400 格地板，最多 220 件家具。')
        level = {'index': index, 'name': label(value.get('name', f'{index+1}F'), 20),
                 'height': number(value.get('height', 3.15), 2.4, 4), 'wallColor': color(value.get('wallColor'), styles[style]['wall']),
                 'autoWindows': bool(value.get('autoWindows')), 'floors': [], 'items': [], 'edges': {}}
        cells = set()
        for f in value['floors']:
            if not isinstance(f, dict):
                raise ValueError('地板记录无效。')
            x, z = number(f.get('x'), -8, 17, True), number(f.get('z'), -8, 17, True)
            if (x,z) in cells or f.get('material') not in cat['floor_material_ids']:
                raise ValueError('地板重复或材质无效。')
            cells.add((x,z))
            level['floors'].append({'x': x, 'z': z, 'material': f['material'], 'zone': 'outdoor' if f.get('zone') == 'outdoor' else 'room', 'void': bool(f.get('void'))})
        if all(f['void'] for f in level['floors']):
            raise ValueError('每层至少需要一格可用地板。')
        for item in value['items']:
            if not isinstance(item, dict) or item.get('type') not in specs or not isinstance(item.get('id'), str) or not re.fullmatch(r'[A-Za-z0-9_-]{1,50}', item['id']) or item['id'] in ids:
                raise ValueError('家具种类或编号无效。')
            ids.add(item['id']); total += 1
            i = {'id': item['id'], 'type': item['type'], 'x': number(item.get('x'), -9, 19), 'z': number(item.get('z'), -9, 19),
                 'rot': number(item.get('rot', 0), 0, 3, True), 'color': color(item.get('color'), specs[item['type']]['color']),
                 'active': bool(item.get('active')), 'customColor': bool(item.get('customColor')), 'garden': index == 0 and bool(item.get('garden'))}
            if 'supportId' in item:
                i['supportId'] = item['supportId']
            if 'wallKey' in item:
                if not isinstance(item['wallKey'], str) or not re.fullmatch(r'-?\d{1,2},-?\d{1,2},[xz]', item['wallKey']):
                    raise ValueError('墙面装饰位置无效。')
                i['wallKey'] = item['wallKey']
            level['items'].append(i)
        by_id = {i['id']: i for i in level['items']}
        for item in level['items']:
            if 'supportId' in item:
                parent = by_id.get(item['supportId']) if isinstance(item['supportId'], str) else None
                if not parent or parent['id'] == item['id'] or 'supportId' in parent or not specs[parent['type']].get('surface') or not specs[item['type']].get('small'):
                    raise ValueError('台面与小物必须在同一层，且有有效支撑。')
        edges = value.get('edges', {})
        if not isinstance(edges, dict) or len(edges) > 1600:
            raise ValueError('墙面记录过多或无效。')
        for key, kind in edges.items():
            if not re.fullmatch(r'-?\d{1,2},-?\d{1,2},[xz]', key) or kind not in ('wall', 'door', 'window', 'open', 'rail'):
                raise ValueError('门窗或隔墙记录无效。')
            level['edges'][key] = kind
        result['levels'].append(level)
    if total > 600:
        raise ValueError('整栋小屋最多保存 600 件家具。')
    roof = raw.get('roof', {})
    if not isinstance(roof, dict) or roof.get('type', 'gable') not in cat['roof_ids']:
        raise ValueError('屋顶样式无效。')
    result['roof'] = {'type': roof.get('type', 'gable'), 'color': color(roof.get('color'), styles[style]['roof']), 'chimney': roof.get('chimney') is not False, 'enabled': roof.get('enabled') is not False}
    for key, allowed in [('time', ('afternoon','evening','night')), ('weather', ('sunny','rain','cloudy')), ('season', ('spring','summer','autumn','winter'))]:
        result[key] = raw.get(key) if raw.get(key) in allowed else allowed[0]
    for key in ('stars','pets','photos'):
        result[key] = number(raw.get(key, 0), 0, 10000000, True)
    claimed = raw.get('claimed', [])
    if not isinstance(claimed, list) or any(c not in cat['quest_ids'] for c in claimed):
        raise ValueError('手账记录无效。')
    result['claimed'] = list(dict.fromkeys(claimed))
    result['nextId'] = number(raw.get('nextId', 1), 1, 1000000000, True)
    result['tipSeen'] = bool(raw.get('tipSeen'))
    sound = raw.get('sound', {})
    if not isinstance(sound, dict):
        raise ValueError('声音设置无效。')
    result['sound'] = {'muted': bool(sound.get('muted')), 'ambience': number(sound.get('ambience', .25), 0, 1), 'effects': number(sound.get('effects', .5), 0, 1)}
    return result


def encode(value):
    return json.dumps(value, ensure_ascii=False, separators=(',', ':'), allow_nan=False)


def pet(row):
    saved = json.loads(row['pet']) if row else {}
    return {'name':'奶糖','enabled':True,'follow':True,'coat':'honey','interactions':0,'feeds':0, **saved}


def summary(conn, owner):
    row = conn.execute('SELECT summary,pet FROM world_cottages WHERE owner_id=?', (owner,)).fetchone()
    return {**(json.loads(row['summary']) if row else {}), 'pet': pet(row)}


def ensure(conn, owner):
    conn.execute('INSERT OR IGNORE INTO world_cottages(owner_id) VALUES(?)', (owner,))
    return conn.execute('SELECT * FROM world_cottages WHERE owner_id=?', (owner,)).fetchone()


def read(conn, user, owner):
    from . import community_world as world
    from . import world_house as houses
    owner = owner or user['id']
    home = world.home(conn, owner)
    if not world.can_visit(conn, user['id'], home):
        raise PermissionError('主人还没有对你开放小家。')
    row = conn.execute('SELECT * FROM world_cottages WHERE owner_id=?', (owner,)).fetchone()
    mine = owner == user['id']
    raw_design,_ = houses.design_for(conn,owner)
    photos = conn.execute('SELECT id,name,created FROM world_cottage_photos WHERE owner_id=? ORDER BY created DESC', (owner,)).fetchall() if mine else []
    return {'owner_id': owner, 'mine': mine, 'revision': row['revision'] if row else 0,
            'design': json.loads(raw_design), 'slots': json.loads(row['slots']) if row and mine else [],
            'pet': pet(row), 'summary': summary(conn, owner), 'furniture_specs':catalogue()['furniture'], 'photos': [{**dict(p), 'url':'/api/social/world/cottage-photo/'+p['id']} for p in photos]}


def save(conn, user, body, request_id):
    from . import community_world as world, community as social
    world.home(conn, user['id'])
    row = ensure(conn, user['id'])
    request_id = social.request_key(request_id)
    digest = hashlib.sha256(encode(body).encode()).hexdigest()
    if request_id == row['request_id']:
        if digest != row['request_hash']:
            raise Conflict('同一次保存内容已变化，请重新保存。')
        return {'ok':True, 'revision':row['revision'], 'summary':summary(conn,user['id'])}
    if type(body.get('revision')) is not int or body['revision'] != row['revision']:
        raise Conflict('小家已在其他窗口更新。请先导出当前设计，再重新载入。')
    cat = catalogue()
    design = validate(body.get('design'), cat)
    slots = body.get('slots', [])
    if not isinstance(slots, list) or len(slots) > 6:
        raise ValueError('最多收藏六份小屋设计。')
    slots = [validate(s, cat) if s is not None else None for s in slots]
    info = {'configured':True, 'style':design['style'], 'levels':len(design['levels']), 'roof':design['roof']['type'],
            'name':design['name'], 'furniture':sum(len(l['items']) for l in design['levels'])}
    conn.execute('UPDATE world_cottages SET design=?,slots=?,summary=?,revision=revision+1,updated=?,request_id=?,request_hash=? WHERE owner_id=?',
                 (encode(design),encode(slots),encode(info),time.time(),request_id,digest,user['id']))
    return {'ok':True,'revision':row['revision']+1,'summary':{**info,'pet':pet(row)}}


def pet_action(conn, user, body):
    from . import community_world as world
    world.home(conn,user['id']);row=ensure(conn,user['id']);value=pet(row)
    action=body.get('action')
    if action in ('pet','feed'):
        if time.time()-row['last_pet']<1:
            return {'pet':value}
        value['interactions']+=1
        if action=='feed':value['feeds']+=1
        conn.execute('UPDATE world_cottages SET last_pet=? WHERE owner_id=?',(time.time(),user['id']))
    elif action=='settings':
        if 'name' in body:value['name']=label(body['name'],16)
        for k in ('enabled','follow'):
            if k in body:
                if type(body[k]) is not bool:raise ValueError('宠物开关无效。')
                value[k]=body[k]
        if 'coat' in body:
            if body['coat'] not in ('honey','cream','gray'):raise ValueError('请选择猫咪毛色。')
            value['coat']=body['coat']
    else:raise ValueError('宠物操作无效。')
    conn.execute('UPDATE world_cottages SET pet=? WHERE owner_id=?',(encode(value),user['id']))
    return {'pet':value}


def photo(conn, user, body, request_id):
    from . import community as social, community_world as world
    world.home(conn,user['id']);request_id=social.request_key(request_id)
    old=conn.execute('SELECT id FROM world_cottage_photos WHERE owner_id=? AND request_id=?',(user['id'],request_id)).fetchone()
    if old:return {'url':'/api/social/world/cottage-photo/'+old['id']}
    if conn.execute('SELECT COUNT(*) FROM world_cottage_photos WHERE owner_id=?',(user['id'],)).fetchone()[0]>=24:
        raise ValueError('小家相册已存满24张，请把新照片下载到本地。')
    image=social.normalize_photo(body.get('image'),1600)
    pid=secrets.token_hex(16)
    conn.execute('INSERT INTO world_cottage_photos VALUES(?,?,?,?,?,?)',(pid,user['id'],label(body.get('name','我的小家')),image,time.time(),request_id))
    return {'url':'/api/social/world/cottage-photo/'+pid}


def ticket(conn,user):
    from . import community_world as world
    world.home(conn,user['id']);key=secrets.token_urlsafe(32)
    conn.execute('DELETE FROM world_cottage_tickets WHERE expires<?',(time.time(),))
    conn.execute('INSERT INTO world_cottage_tickets VALUES(?,?,?)',(hashlib.sha256(key.encode()).hexdigest(),user['id'],time.time()+120))
    return {'ticket':key,'expires_in':120}


def consume_ticket(key):
    from . import auth
    from contextlib import closing
    if not isinstance(key,str) or not re.fullmatch(r'[A-Za-z0-9_-]{43}',key):raise PermissionError('小家登录链接无效或已过期。')
    with closing(auth.db()) as conn,conn:
        conn.execute('BEGIN IMMEDIATE')
        row=conn.execute('SELECT * FROM world_cottage_tickets WHERE digest=?',(hashlib.sha256(key.encode()).hexdigest(),)).fetchone()
        if not row or row['expires']<time.time():raise PermissionError('小家登录链接无效或已过期，请回小程序重新打开。')
        conn.execute('DELETE FROM world_cottage_tickets WHERE digest=?',(row['digest'],))
        user=conn.execute('SELECT id,name,admin FROM users WHERE id=?',(row['owner_id'],)).fetchone()
        if not user:raise PermissionError('账号已不可用。')
        return dict(user)
