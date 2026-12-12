"""Opt-in pixel town. Persistent homes, short-lived presence, existing social ACLs."""
from contextlib import closing
from collections import deque
import re
import json
import math
import time

from . import auth, community as social, world_room as rooms, world_avatar as avatars, world_town as town, world_physics as physics, world_cottage as cottages, world_house as houses
from .world_room_import import import_untouched
from . import world_addresses as addresses
from . import world_guestbook as guestbook

WIDTH, HEIGHT = town.WIDTH, town.HEIGHT
LOTS = town.DATA['lots']
SHOPS = town.DATA['shops']
FURNITURE = [(3, 3, 4, 4), (16, 2, 5, 3), (10, 3, 3, 2), (3, 11, 4, 3), (18, 11, 2, 2)]
TTL = 25
PALETTES = ('rose', 'sage', 'sky', 'honey')
AVATAR_STYLES = ('dress', 'overalls', 'custom', 'profile')
HAIR = ('brown', 'black', 'cream')
SKIN = ('peach', 'tan', 'cocoa')


def init():
    with closing(auth.db()) as conn, conn:
        conn.executescript('''
            CREATE TABLE IF NOT EXISTS world_homes(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                owner_id TEXT UNIQUE NOT NULL REFERENCES users(id),
                title TEXT NOT NULL, welcome TEXT NOT NULL DEFAULT '',
                access TEXT NOT NULL DEFAULT 'friends',
                show_wardrobe INTEGER NOT NULL DEFAULT 0,
                palette TEXT NOT NULL DEFAULT 'rose',
                outfit TEXT NOT NULL DEFAULT 'rose',
                hair TEXT NOT NULL DEFAULT 'brown', skin TEXT NOT NULL DEFAULT 'peach'
            );
            CREATE TABLE IF NOT EXISTS world_presence(
                user_id TEXT PRIMARY KEY REFERENCES users(id),
                client_id TEXT NOT NULL, room TEXT NOT NULL,
                neighborhood INTEGER NOT NULL, x INTEGER NOT NULL, y INTEGER NOT NULL,
                direction TEXT NOT NULL DEFAULT 'down', seen REAL NOT NULL, moved REAL NOT NULL
            );
            CREATE INDEX IF NOT EXISTS world_presence_room ON world_presence(room,neighborhood,seen);
            CREATE TABLE IF NOT EXISTS world_street_return(
                user_id TEXT PRIMARY KEY REFERENCES users(id),
                neighborhood INTEGER NOT NULL, x INTEGER NOT NULL, y INTEGER NOT NULL
            );
            CREATE TABLE IF NOT EXISTS world_reports(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                reporter TEXT NOT NULL REFERENCES users(id), peer TEXT NOT NULL REFERENCES users(id),
                reason TEXT NOT NULL, created INTEGER NOT NULL,
                resolved INTEGER NOT NULL DEFAULT 0, request_id TEXT NOT NULL,
                UNIQUE(reporter,request_id)
            );
            CREATE TABLE IF NOT EXISTS world_room_imports(
                owner_id TEXT PRIMARY KEY REFERENCES users(id), cottage_revision INTEGER NOT NULL,
                levels INTEGER NOT NULL, skipped_ids TEXT NOT NULL
            );
        ''')
        cottages.init(conn)
        guestbook.init(conn)
        houses.init(conn)
        columns = {r['name'] for r in conn.execute('PRAGMA table_info(world_presence)')}
        if 'carrying' not in columns:
            conn.execute("ALTER TABLE world_presence ADD COLUMN carrying TEXT NOT NULL DEFAULT ''")
        if 'motion_sequence' not in columns:
            conn.execute('ALTER TABLE world_presence ADD COLUMN motion_sequence INTEGER NOT NULL DEFAULT 0')
        for name in ('precise_x', 'precise_y'):
            if name not in columns:
                conn.execute(f'ALTER TABLE world_presence ADD COLUMN {name} REAL')
        columns={r['name'] for r in conn.execute('PRAGMA table_info(world_homes)')}
        for name,definition in [('layout',"TEXT NOT NULL DEFAULT ''"),('layout_revision','INTEGER NOT NULL DEFAULT 0'),('avatar_job_id',"TEXT NOT NULL DEFAULT ''"),('avatar_style',"TEXT NOT NULL DEFAULT 'dress'"),('allow_guestbook','INTEGER NOT NULL DEFAULT 0')]:
            if name not in columns:conn.execute(f'ALTER TABLE world_homes ADD COLUMN {name} {definition}')
        if 'avatar_style' not in columns:
            conn.execute("UPDATE world_homes SET avatar_style='profile' WHERE avatar_job_id<>''")
        addresses.init(conn)
        conn.execute('CREATE TABLE IF NOT EXISTS world_scene_version (id INTEGER PRIMARY KEY CHECK(id=1), version INTEGER NOT NULL)')
        scene = conn.execute('SELECT version FROM world_scene_version WHERE id=1').fetchone()
        if not scene or scene['version'] != town.DATA['version']:
            conn.execute('DELETE FROM world_street_return')
            conn.execute("UPDATE world_presence SET x=?, y=?, precise_x=NULL, precise_y=NULL WHERE room='city'", town.DATA['spawn'])
            conn.execute('INSERT OR REPLACE INTO world_scene_version VALUES(1,?)', (town.DATA['version'],))


def integer(value, low, high):
    if type(value) is not int or not low <= value <= high:
        raise ValueError('地图位置或街区编号无效。')
    return value


def text(body, key, limit, empty=True):
    value = body.get(key, '')
    if not isinstance(value, str) or len(value.strip()) > limit or (not empty and not value.strip()):
        raise ValueError(f'请检查填写内容，最多 {limit} 字。')
    return value.strip()


def inside(x, y, rect):
    a, b, w, h = rect
    return a <= x < a + w and b <= y < b + h


def walkable(room, x, y, layout=None):
    if type(x) is not int or type(y) is not int:
        return False
    if room == 'city':
        return town.walkable(x,y)
    if room in town.PLACES:
        return town.place_walkable(room, x, y)
    return (1 <= x < rooms.WIDTH - 1 and 1 <= y < rooms.HEIGHT - 1
            and not rooms.blocked(layout or rooms.default(), x, y))


def home(conn, owner):
    row = conn.execute('SELECT * FROM world_homes WHERE owner_id=?', (owner,)).fetchone()
    if not row:
        raise FileNotFoundError()
    return row


def can_visit(conn, viewer, row):
    if viewer == row['owner_id']:
        return True
    if social.blocks(conn, viewer, row['owner_id']):
        return False
    friendship = social.friendship(conn, viewer, row['owner_id'])
    return bool(row['access'] != 'private' and friendship and friendship['accepted'])


def describe(conn, viewer, row, details=False):
    result = {key: row[key] for key in ('title', 'access', 'palette', 'outfit', 'hair', 'skin', 'avatar_style')}
    if result['access'] == 'public':
        result['access'] = 'friends'
    result.update(owner=social.find_user(conn, viewer, row['owner_id'], allow_self=True),
                  mine=viewer == row['owner_id'], can_visit=bool(can_visit(conn, viewer, row)),
                  **addresses.address(conn, row['owner_id']))
    if details and result['can_visit']:
        result.update(welcome=row['welcome'], show_wardrobe=bool(row['show_wardrobe']),
                      allow_guestbook=bool(row['allow_guestbook']),room_layout=rooms.load(row),layout_revision=row['layout_revision'])
    result['avatar_job_id']=row['avatar_job_id']
    result['cottage']=cottages.summary(conn,row['owner_id'])
    return result


def current(conn, viewer, client_id):
    if not isinstance(client_id, str) or not re.fullmatch('[a-f0-9]{32}', client_id):
        raise ValueError('请重新进入小世界。')
    row = conn.execute('SELECT * FROM world_presence WHERE user_id=?', (viewer,)).fetchone()
    if not row or row['client_id'] != client_id:
        raise ValueError('小世界已在其他窗口打开，请点击重新进入。')
    return row


def route_distance(room, start, target, layout=None):
    """Bounded BFS on the same grid as clients; crossing a wall is never a valid shortcut."""
    if not walkable(room, *target, layout):
        return None
    queue, visited = deque([(start[0], start[1], 0)]), {tuple(start)}
    while queue:
        x, y, distance = queue.popleft()
        if (x, y) == tuple(target):
            return distance
        for dx, dy in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            point = (x + dx, y + dy)
            if point not in visited and walkable(room, *point, layout):
                visited.add(point)
                queue.append((*point, distance + 1))
    return None


def relocate(conn, viewer, room, neighborhood=0):
    if room == 'city' or room in town.PLACES:
        neighborhood = integer(neighborhood, 0, 100000)
        if neighborhood >= addresses.districts(conn):
            raise ValueError('这个街区尚未开放。')
        if room == 'city':
            previous = conn.execute('SELECT x,y FROM world_street_return WHERE user_id=? AND neighborhood=?',
                                    (viewer, neighborhood)).fetchone()
            x, y = (previous['x'], previous['y']) if previous and walkable('city', previous['x'], previous['y']) else town.DATA['spawn']
        else:
            # Use distinct landing spots so two arrivals remain visible and selectable.
            occupied = {(r['x'],r['y']) for r in conn.execute(
                'SELECT x,y FROM world_presence WHERE room=? AND neighborhood=? AND user_id<>? AND seen>?',
                (room, neighborhood, viewer, time.time() - TTL))}
            options = [(14, 5), (10, 8), (18, 3), (6, 5), (22, 5)]
            options.extend((x, y) for y in range(1, 10) for x in range(29)
                           if walkable(room, x, y) and (x, y) not in ((10, 2), (18, 7)))
            x, y = max(options, key=lambda pos: min((min(4, math.dist(pos, p)) for p in occupied), default=4))
    else:
        match = re.fullmatch('home:([a-f0-9]{32})', room)
        if not match:
            raise ValueError('房间无效。')
        target = home(conn, match[1])
        if not can_visit(conn, viewer, target):
            raise PermissionError('这扇家门暂未对你开放，可先发送好友申请。')
        import_untouched(conn, target)
        neighborhood = addresses.address(conn, target['owner_id'])['neighborhood']
        x, y = rooms.ENTRY
        occupied = [(p['x'],p['y']) for p in conn.execute(
            'SELECT x,y FROM world_presence WHERE room=? AND user_id<>? AND seen>?',
            (room,viewer,time.time()-TTL))]
        if occupied:
            layout = rooms.load(target)
            # Spread new arrivals around the entrance, without crossing walls.
            for point in (rooms.ENTRY, (16,13), (11,9), (17,17), (7,16), (18,9)):
                if all(math.dist(point,p) >= 4 for p in occupied) and route_distance(room,rooms.ENTRY,point,layout) is not None:
                    x,y = point
                    break
        remember_street(conn, viewer)
    conn.execute("UPDATE world_presence SET carrying='' WHERE user_id=?", (viewer,))
    conn.execute('UPDATE world_presence SET room=?,neighborhood=?,x=?,y=?,seen=?,moved=?,precise_x=NULL,precise_y=NULL WHERE user_id=?',
                 (room, neighborhood, x, y, time.time(), time.time(), viewer))


def remember_street(conn, viewer):
    street = conn.execute("SELECT neighborhood,x,y FROM world_presence WHERE user_id=? AND room='city'", (viewer,)).fetchone()
    if street:
        conn.execute('INSERT OR REPLACE INTO world_street_return(user_id,neighborhood,x,y) VALUES(?,?,?,?)',
                     (viewer, street['neighborhood'], street['x'], street['y']))


def snapshot(conn, user, client_id):
    viewer = user['id']
    me = current(conn, viewer, client_id)
    own = home(conn, viewer)
    ejected = False
    repositioned = False
    if me['room']=='city' and not walkable('city',me['x'],me['y']):
        relocate(conn,viewer,'city',me['neighborhood'])
        me=current(conn,viewer,client_id)
        repositioned = True
    if me['room'].startswith('home:'):
        target = home(conn, me['room'][5:])
        if not can_visit(conn, viewer, target):
            relocate(conn, viewer, 'city', me['neighborhood'])
            me = current(conn, viewer, client_id)
            ejected = True
        elif not walkable(me['room'],me['x'],me['y'],rooms.load(target)):
            relocate(conn,viewer,me['room'])
            me=current(conn,viewer,client_id)
        else:
            district = addresses.address(conn, target['owner_id'])['neighborhood']
            if district != me['neighborhood']:
                conn.execute('UPDATE world_presence SET neighborhood=? WHERE user_id=?',(district,viewer))
                me=current(conn,viewer,client_id)
    layout = rooms.load(home(conn, me['room'][5:])) if me['room'].startswith('home:') else None
    position = [me['precise_x'] if me['precise_x'] is not None else me['x'],
                me['precise_y'] if me['precise_y'] is not None else me['y']]
    if not physics.stand(lambda x,y: walkable(me['room'],x,y,layout), position):
        relocate(conn, viewer, me['room'], me['neighborhood'])
        me = current(conn, viewer, client_id)
        repositioned = True
    rows = conn.execute('''SELECT h.* FROM world_addresses a JOIN world_homes h ON h.owner_id=a.owner_id
        WHERE a.neighborhood=? ORDER BY a.lot''', (me['neighborhood'],)).fetchall()
    houses = [describe(conn, viewer, r) for r in rows if not social.blocks(conn, viewer, r['owner_id'])]
    players = []
    for p in conn.execute('''SELECT p.*,h.outfit,h.hair,h.skin,h.avatar_job_id,h.avatar_style FROM world_presence p
        JOIN world_homes h ON h.owner_id=p.user_id
        WHERE p.room=? AND p.neighborhood=? AND p.seen>?
        ORDER BY (p.user_id=?) DESC,p.user_id LIMIT 80''',
                          (me['room'], me['neighborhood'], time.time() - TTL, viewer)):
        if p['user_id'] != viewer and social.blocks(conn, viewer, p['user_id']):
            continue
        if layout and p['user_id'] != viewer and not can_visit(conn, p['user_id'], target):
            continue
        players.append({'carrying': p['carrying'], **{k: p[k] for k in ('x', 'y', 'direction', 'outfit', 'hair', 'skin', 'avatar_style')},
                        'fx': p['precise_x'] if p['precise_x'] is not None else p['x'],
                        'fy': p['precise_y'] if p['precise_y'] is not None else p['y'],
                        'user': social.find_user(conn, viewer, p['user_id'], allow_self=True),
                        'avatar_images':avatars.public_images(p['user_id'],p['avatar_job_id']),
                        'pet':cottages.summary(conn,p['user_id'])['pet']})
    return {'room': me['room'], 'neighborhood': me['neighborhood'], 'neighborhoods': addresses.districts(conn),
            'x': me['x'], 'y': me['y'], 'houses': houses, 'players': players,
            'vacancies': addresses.choices(conn, me['neighborhood']),
            'fx': me['precise_x'] if me['precise_x'] is not None else me['x'],
            'fy': me['precise_y'] if me['precise_y'] is not None else me['y'],
            'home': describe(conn, viewer, own, True), 'ejected': ejected,
            'visiting': describe(conn, viewer, home(conn, me['room'][5:]), True) if me['room'].startswith('home:') else None,
            'presence_ttl': TTL, 'sync_mode': 'polling', 'map_version':town.DATA['version'],
            'map_size':{'width':WIDTH,'height':HEIGHT},'motion_corrected':repositioned}


def read(path, user, query):
    with closing(auth.db()) as conn, conn:
        conn.execute('BEGIN')
        if path == 'guestbook':
            return guestbook.inbox(conn,user['id'],social.number(query.get('before'),default=social.LAST_ID))
        if path == 'guestbook-unread':
            return {'unread':guestbook.unread(conn,user['id'])}
        if path.startswith('visit/'):
            target = home(conn,path.removeprefix('visit/'))
            if not can_visit(conn,user['id'],target):
                raise PermissionError('这扇家门暂未对你开放。')
            return {'owner_id':target['owner_id'], **addresses.address(conn,target['owner_id'])}
        if path == 'housing':
            current_address = addresses.address(conn, user['id'])
            neighborhood = query.get('neighborhood', current_address['neighborhood'] if current_address else 0)
            try:
                neighborhood = int(neighborhood)
            except (TypeError, ValueError):
                raise ValueError('街区编号无效。') from None
            return addresses.list_for(conn, user['id'], neighborhood)
        if path == 'pet':
            home(conn, user['id'])
            return {'pet': cottages.summary(conn, user['id'])['pet']}
        if path.startswith('cottage-access/'):
            target=home(conn,path.removeprefix('cottage-access/'))
            if not can_visit(conn,user['id'],target):raise PermissionError('主人调整了家门权限，请回到小镇。')
            return {'viewer_id':user['id'],'allowed':True}
        if path == 'cottage' or path.startswith('cottage/'):
            return cottages.read(conn,user,path.removeprefix('cottage').strip('/'))
        if path.startswith('cottage-photo/'):
            row=conn.execute('SELECT owner_id,image FROM world_cottage_photos WHERE id=?',(path.removeprefix('cottage-photo/'),)).fetchone()
            if not row or row['owner_id']!=user['id']:raise FileNotFoundError()
            return bytes(row['image'])
        if path.startswith('avatar-media/'):
            return avatars.media(conn,user,path.removeprefix('avatar-media/').split('/'))
        if path.startswith('avatar/'):
            return avatars.view(avatars.read(path.removeprefix('avatar/'),user))
        if path=='avatars':
            jobs=[]
            for p in avatars.JOBS.glob('*/job.json'):
                job=avatars.wardrobe.read_json(p)
                if job['owner_id']==user['id']:jobs.append(job)
            return {'jobs':[avatars.view(j) for j in sorted(jobs,key=lambda j:j['created_at'],reverse=True)[:8]]}
        if path == 'bootstrap':
            row = conn.execute('SELECT * FROM world_homes WHERE owner_id=?', (user['id'],)).fetchone()
            return {'enrolled': bool(row), 'home': describe(conn, user['id'], row, True) if row else None}
        if path == 'state':
            return snapshot(conn, user, query.get('client_id'))
        if path.startswith('wardrobe/'):
            owner = path.removeprefix('wardrobe/')
            row = home(conn, owner)
            if not can_visit(conn, user['id'], row) or (owner != user['id'] and not row['show_wardrobe']):
                raise PermissionError('主人还没有开放衣柜。私人试穿图和尺寸档案不会对访客开放。')
            page = social.feed(conn, user, social.number(query.get('before'), default=social.LAST_ID), author=owner)
            return {'posts': [p for p in page['posts'] if p['look']], 'next': page['next'], 'title': row['title']}
        if path == 'reports' and user['admin']:
            rows = conn.execute('SELECT * FROM world_reports WHERE resolved=0 ORDER BY id DESC LIMIT 50').fetchall()
            return {'reports': [{**dict(r), 'reporter_name': social.find_user(conn, user['id'], r['reporter'], allow_self=True)['display_name'],
                                 'peer_name': social.find_user(conn, user['id'], r['peer'], allow_self=True)['display_name']} for r in rows]}
    raise FileNotFoundError()


def nearby(me, item):
    w, h = rooms.dimensions(item)
    x = me['precise_x'] if me['precise_x'] is not None else me['x']
    y = me['precise_y'] if me['precise_y'] is not None else me['y']
    return math.hypot(max(0,item['x'] - x, x - item['x'] - w + 1),
                      max(0,item['y'] - y, y - item['y'] - h + 1)) <= 2.25


def handle_furniture(conn, user, body, action):
    # Serialized by write()'s BEGIN IMMEDIATE. The original position stays reserved
    # until a valid drop; leaving, timing out or cancelling loses no furniture.
    viewer, client_id = user['id'], body.get('client_id')
    me = current(conn, viewer, client_id)
    room = me['room']
    if not room.startswith('home:') or body.get('room') != room:
        raise PermissionError('请先进入相应的小家。')
    owner = home(conn, room[5:])
    if not can_visit(conn, viewer, owner):
        raise PermissionError('主人已关闭家门，或好友关系已变更。')
    if action == 'furniture-cancel':
        conn.execute("UPDATE world_presence SET carrying='' WHERE user_id=?", (viewer,))
        return snapshot(conn, user, client_id)
    if body.get('revision') != owner['layout_revision']:
        raise ValueError('家具位置刚刚更新，请确认后再试。')
    layout = rooms.load(owner)
    item = next((i for i in layout['items'] if i['id'] == body.get('item_id')), None)
    if not item:
        raise ValueError('家具不在这间小屋。')
    now = time.time()
    conn.execute("UPDATE world_presence SET carrying='' WHERE room=? AND seen<=?", (room,now-TTL))
    if action == 'furniture-lift':
        if not nearby(me,item):
            raise ValueError('再走近这件家具一点。')
        if me['carrying'] or conn.execute('SELECT 1 FROM world_presence WHERE room=? AND carrying=?',
                                          (room,item['id'])).fetchone():
            raise ValueError('手里已有家具，或这件家具正在搬动中。')
        conn.execute('UPDATE world_presence SET carrying=?,seen=? WHERE user_id=?',(item['id'],now,viewer))
    else:
        if me['carrying'] != item['id'] or now - me['seen'] >= TTL:
            raise ValueError('请先走近并搬起这件家具。')
        # No owner id, replacement layout, permissions or other attributes from a guest.
        item.update(x=integer(body.get('x'),1,rooms.WIDTH-2), y=integer(body.get('y'),1,rooms.HEIGHT-2))
        if not nearby(me,item):
            raise ValueError('只能放在自己身边。')
        occupied = [p for r in conn.execute('SELECT * FROM world_presence WHERE room=? AND seen>?',(room,now-TTL))
                    for p in physics.cells(r['precise_x'] if r['precise_x'] is not None else r['x'],
                                           r['precise_y'] if r['precise_y'] is not None else r['y'])]
        value = rooms.validate(layout, occupied)
        conn.execute('UPDATE world_homes SET layout=?,layout_revision=layout_revision+1 WHERE owner_id=?',
                     (json.dumps(value,ensure_ascii=False), owner['owner_id']))
        conn.execute("UPDATE world_presence SET carrying='',seen=? WHERE user_id=?", (now,viewer))
    return snapshot(conn, user, client_id)


def write(path, body, user, request_id):
    viewer = user['id']
    if path=='avatar-create':
        from .capabilities import generation_enabled
        if not generation_enabled():raise PermissionError('此版本不提供AI生成功能。')
        from .cloud_app import queue
        job=avatars.create(user,body,request_id)
        if job['status']=='queued':queue('avatar:'+job['id'],lambda:avatars.run(job['id']))
        return avatars.view(job)
    with closing(auth.db()) as conn, conn:
        conn.execute('BEGIN IMMEDIATE')
        if path == 'guestbook-write':
            here = current(conn,viewer,body.get('client_id'))
            owner = body.get('owner_id')
            if not isinstance(owner,str) or owner == viewer or here['room'] != 'home:'+owner:
                raise PermissionError('请先拜访这位娃友的小家。')
            target = home(conn,owner)
            if not can_visit(conn,viewer,target) or not target['allow_guestbook']:
                raise PermissionError('这间小家暂未开放留言。')
            return guestbook.leave(conn,viewer,owner,text(body,'text',300,False),request_id)
        if path == 'guestbook-read':
            return guestbook.mark_read(conn,viewer,social.number(body.get('id')))
        if path.startswith('housing-'):
            return addresses.write(conn, path, viewer, body, request_id)
        if path == 'avatar-style':
            style = body.get('style')
            if style not in AVATAR_STYLES:
                raise ValueError('请选择角色造型。')
            row = home(conn, viewer)
            if style == 'profile' and not row['avatar_job_id']:
                raise ValueError('请先选择一个已保存的娃娃角色。')
            conn.execute('UPDATE world_homes SET avatar_style=? WHERE owner_id=?', (style, viewer))
            return {'style': style}
        if path=='house-sync':return houses.sync(conn,user,body)
        if path.startswith('cottage-') and body.get('owner_id',viewer)!=viewer:raise PermissionError('账号已变化，请重新打开自己的小家。')
        if path=='cottage-save':return cottages.save(conn,user,body,request_id)
        if path=='cottage-pet':return cottages.pet_action(conn,user,body)
        if path=='cottage-photo':return cottages.photo(conn,user,body,request_id)
        if path=='cottage-link':return cottages.ticket(conn,user)
        if path=='avatar-use':
            if body.get('job_id'):
                job=avatars.read(body.get('job_id'),user)
                if job['status']!='review' or body.get('confirmed') is not True:raise ValueError('请先预览四方向，并确认使用这个Q版角色。')
                jid=job['id']
            else:jid=''
            home(conn,viewer)
            conn.execute('UPDATE world_homes SET avatar_job_id=?,avatar_style=? WHERE owner_id=?',
                         (jid,'profile' if jid else 'dress',viewer))
            return {'ok':True,'avatar_job_id':jid}
        if path in ('furniture-lift', 'furniture-drop', 'furniture-cancel'):
            return handle_furniture(conn, user, body, path)
        if path == 'room-save':
            current_room=current(conn,viewer,body.get('client_id'))
            if current_room['room']!='home:'+viewer:raise PermissionError('请回到自己的小家后布置，不能修改别人的房间。')
            own=home(conn,viewer)
            if body.get('revision')!=own['layout_revision']:raise ValueError('房间已在另一处更新，请重新载入后布置。')
            occupied=[p for r in conn.execute('SELECT x,y,precise_x,precise_y FROM world_presence WHERE room=? AND seen>?',(current_room['room'],time.time()-TTL))
                      for p in physics.cells(r['precise_x'] if r['precise_x'] is not None else r['x'],
                                             r['precise_y'] if r['precise_y'] is not None else r['y'])]
            value=rooms.validate(body.get('layout'),occupied)
            previous = {i['id']:i for i in rooms.load(own)['items']}
            updated = {i['id']:i for i in value['items']}
            for key, item in updated.items():
                old = previous.get(key)
                if old and any(item[k] != old[k] for k in ('x','y','type')):
                    raise ValueError('走近家具，搬起来后再放下。')
                if not old and not nearby(current_room, item):
                    raise ValueError('请把新家具放在身边。')
            for lift in conn.execute("SELECT carrying FROM world_presence WHERE room=? AND seen>? AND carrying<>''",
                                     (current_room['room'],time.time()-TTL)):
                key = lift['carrying']
                if previous.get(key) != updated.get(key):
                    raise ValueError('这件家具正在搬动中。')
            conn.execute('UPDATE world_homes SET layout=?,layout_revision=layout_revision+1 WHERE owner_id=?',(__import__('json').dumps(value,ensure_ascii=False),viewer))
            return describe(conn,viewer,home(conn,viewer),True)
        if path == 'join':
            client_id = body.get('client_id')
            if not isinstance(client_id, str) or not re.fullmatch('[a-f0-9]{32}', client_id):
                raise ValueError('进入凭证无效。')
            # Only an explicit Join creates a public doorplate, never a passive page visit.
            own_address = addresses.enroll(conn, viewer)
            remember_street(conn, viewer)
            conn.execute('''INSERT INTO world_presence(user_id,client_id,room,neighborhood,x,y,seen,moved)
                VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET client_id=excluded.client_id,
                room=excluded.room,neighborhood=excluded.neighborhood,x=excluded.x,y=excluded.y,seen=excluded.seen,moved=excluded.moved,motion_sequence=0,precise_x=NULL,precise_y=NULL,carrying=excluded.carrying''',
                         (viewer, client_id, 'home:' + viewer, own_address['neighborhood'], *rooms.ENTRY, time.time(), time.time()))
            if body.get('room') == 'city':
                neighborhood = body.get('neighborhood', own_address['neighborhood'])
                relocate(conn, viewer, 'city', neighborhood)
                previous = conn.execute('SELECT x,y FROM world_street_return WHERE user_id=? AND neighborhood=?',
                                        (viewer, neighborhood)).fetchone()
                if previous and walkable('city', previous['x'], previous['y']):
                    conn.execute('UPDATE world_presence SET x=?,y=? WHERE user_id=?',
                                 (previous['x'], previous['y'], viewer))
            return snapshot(conn, user, client_id)
        if path == 'settings':
            own = home(conn, viewer)
            access = body.get('access', own['access'])
            if access == 'public':  # Older builds used this value. Never grant strangers access.
                access = 'friends'
            if access not in ('friends', 'private') or type(body.get('show_wardrobe')) is not bool:
                raise ValueError('请选择家门与衣柜的开放权限。')
            for key, choices in (('palette', PALETTES), ('outfit', PALETTES), ('hair', HAIR), ('skin', SKIN)):
                if body.get(key, own[key]) not in choices:
                    raise ValueError('外观选项无效。')
            allow_guestbook = body.get('allow_guestbook',bool(own['allow_guestbook']))
            if type(allow_guestbook) is not bool:
                raise ValueError('留言簿权限无效。')
            conn.execute('UPDATE world_homes SET allow_guestbook=? WHERE owner_id=?',(allow_guestbook,viewer))
            conn.execute('''UPDATE world_homes SET title=?,welcome=?,access=?,show_wardrobe=?,palette=?,outfit=?,hair=?,skin=?
                WHERE owner_id=?''', (text(body, 'title', 24, False), text(body, 'welcome', 160), access,
                                     body['show_wardrobe'], *[body.get(k, own[k]) for k in ('palette', 'outfit', 'hair', 'skin')], viewer))
            return describe(conn, viewer, home(conn, viewer), True)
        if path == 'report':
            peer = social.find_user(conn, viewer, body.get('peer_id'))['id']
            key = social.request_key(request_id)
            previous = conn.execute('SELECT id FROM world_reports WHERE reporter=? AND request_id=?', (viewer, key)).fetchone()
            if previous:
                return {'id': previous['id']}
            count = conn.execute('SELECT COUNT(*) FROM world_reports WHERE reporter=? AND created>?', (viewer, time.time()-86400)).fetchone()[0]
            if count >= 5:
                raise ValueError('今日举报次数已达上限，请耐心等待管理员处理。')
            result = conn.execute('INSERT INTO world_reports(reporter,peer,reason,created,request_id) VALUES(?,?,?,?,?)',
                                 (viewer, peer, text(body, 'reason', 300, False), int(time.time()), key))
            return {'id': result.lastrowid}
        if path == 'report-resolve' and user['admin']:
            conn.execute('UPDATE world_reports SET resolved=1 WHERE id=?', (integer(body.get('id'), 1, social.LAST_ID),))
            return {'ok': True}
        client_id = body.get('client_id')
        me = current(conn, viewer, client_id)
        if me['carrying'] and me['seen'] <= time.time() - TTL:
            conn.execute("UPDATE world_presence SET carrying='' WHERE user_id=?", (viewer,))
            me = current(conn, viewer, client_id)
        if path == 'leave':
            conn.execute('DELETE FROM world_presence WHERE user_id=? AND client_id=?', (viewer, client_id))
            return {'ok': True}
        if path == 'enter':
            room = body.get('room')
            if not isinstance(room, str):
                raise ValueError('房间无效。')
            relocate(conn, viewer, room, body.get('neighborhood', me['neighborhood']))
        elif path == 'sync':
            sequence = integer(body.get('sequence'), 1, social.LAST_ID)
            # A retry after a lost response acknowledges the original commit, never moves twice.
            if sequence <= me['motion_sequence']:
                result = snapshot(conn, user, client_id)
                result['motion_ack'] = me['motion_sequence']
                return result
            if me['room'].startswith('home:') and not can_visit(conn, viewer, home(conn, me['room'][5:])):
                result = snapshot(conn, user, client_id)
                result.update(motion_ack=sequence, motion_corrected=True)
                return result
            target = body.get('target')
            continuous = body.get('motion_mode') == 'continuous-v1'
            if continuous:
                physics.point(target)
            elif not isinstance(target, list) or len(target) != 2 or any(type(v) is not int for v in target):
                raise ValueError('行走位置无效。')
            same_room = body.get('room') == me['room'] and body.get('neighborhood') == me['neighborhood']
            layout=rooms.load(home(conn,me['room'][5:])) if me['room'].startswith('home:') else None
            if continuous:
                start = [me['precise_x'] if me['precise_x'] is not None else me['x'],
                         me['precise_y'] if me['precise_y'] is not None else me['y']]
                distance = physics.distance(body, start, lambda x,y: walkable(me['room'],x,y,layout)) if same_room else None
            else:
                distance = route_distance(me['room'], (me['x'], me['y']), target,layout) if same_room else None
            elapsed = min(60, max(0, time.time() - me['moved']))
            budget = 1 + int(elapsed * 8)
            accepted = distance is not None and distance <= budget
            if accepted:
                direction = body.get('direction', 'down')
                if direction not in ('up', 'down', 'left', 'right'):
                    raise ValueError('行走方向无效。')
                # Retain unused elapsed walking time; idle heartbeats don't erase distance credit.
                moved = max(time.time() - 60, me['moved'] + distance / 8)
                cell = [math.floor(v+.5) for v in target]
                precise = target if continuous else [None, None]
                conn.execute('UPDATE world_presence SET x=?,y=?,precise_x=?,precise_y=?,direction=?,moved=? WHERE user_id=?',
                             (*cell, *precise, direction, moved, viewer))
            conn.execute('UPDATE world_presence SET motion_sequence=? WHERE user_id=?', (sequence, viewer))
            conn.execute('UPDATE world_presence SET seen=? WHERE user_id=?', (time.time(), viewer))
            result = snapshot(conn, user, client_id)
            result.update(motion_ack=sequence, motion_corrected=not accepted)
            return result
        elif path == 'move':
            steps = body.get('steps')
            if not isinstance(steps, list) or not 1 <= len(steps) <= 4:
                raise ValueError('一次最多移动四格。')
            now = time.time()
            budget = min(4, 1 + int(max(0, now - me['moved']) * 8))
            if len(steps) > budget:
                raise ValueError('走得太快了，稍等一下再走。')
            x, y, direction = me['x'], me['y'], me['direction']
            for point in steps:
                if not isinstance(point, list) or len(point) != 2:
                    raise ValueError('行走路径无效。')
                a, b = point
                layout=rooms.load(home(conn,me['room'][5:])) if me['room'].startswith('home:') else None
                if not walkable(me['room'], a, b,layout) or abs(a - x) + abs(b - y) != 1:
                    raise ValueError('不能穿过墙壁或家具，请重新选择路线。')
                direction = 'right' if a > x else 'left' if a < x else 'down' if b > y else 'up'
                x, y = a, b
            conn.execute('UPDATE world_presence SET x=?,y=?,direction=?,moved=?,precise_x=NULL,precise_y=NULL WHERE user_id=?', (x, y, direction, now, viewer))
        elif path != 'heartbeat':
            raise FileNotFoundError()
        conn.execute('UPDATE world_presence SET seen=? WHERE user_id=?', (time.time(), viewer))
        conn.execute('DELETE FROM world_presence WHERE seen<?', (time.time() - 86400,))
        return snapshot(conn, user, client_id)
