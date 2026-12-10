"""Public doll cards, looks and creator discovery sharing the community account."""
import base64
import json
import re
import time
import unicodedata
import uuid

from . import community as social
from .wardrobe_settings import ROOT


def init(conn):
    conn.executescript('''
        CREATE TABLE IF NOT EXISTS studio_dolls(
            id TEXT PRIMARY KEY, owner_id TEXT NOT NULL REFERENCES users(id),
            profile_id TEXT NOT NULL, data TEXT NOT NULL, cover BLOB,
            revision INTEGER NOT NULL DEFAULT 1, visible INTEGER NOT NULL DEFAULT 1,
            UNIQUE(owner_id, profile_id)
        );
        CREATE TABLE IF NOT EXISTS studio_follows(
            user_id TEXT NOT NULL REFERENCES users(id), kind TEXT NOT NULL,
            target_id TEXT NOT NULL, PRIMARY KEY(user_id,kind,target_id)
        );
        CREATE TABLE IF NOT EXISTS studio_looks(
            post_id INTEGER PRIMARY KEY REFERENCES community_posts(id) ON DELETE CASCADE,
            doll_id TEXT REFERENCES studio_dolls(id), data TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS studio_saves(
            user_id TEXT NOT NULL REFERENCES users(id),
            post_id INTEGER NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
            PRIMARY KEY(user_id,post_id)
        );
        CREATE TABLE IF NOT EXISTS studio_makers(
            user_id TEXT PRIMARY KEY REFERENCES users(id), data TEXT NOT NULL, updated_at INTEGER NOT NULL
        );
        CREATE TABLE IF NOT EXISTS tailoring_requests(
            id TEXT PRIMARY KEY, buyer_id TEXT NOT NULL REFERENCES users(id),
            maker_id TEXT NOT NULL REFERENCES users(id), snapshot TEXT NOT NULL,
            status TEXT NOT NULL, quote TEXT, revision INTEGER NOT NULL DEFAULT 1,
            created_at INTEGER NOT NULL, request_id TEXT NOT NULL,
            UNIQUE(buyer_id,request_id)
        );
        CREATE TABLE IF NOT EXISTS tailoring_photos(
            request_id TEXT NOT NULL REFERENCES tailoring_requests(id),
            position INTEGER NOT NULL, data BLOB NOT NULL, PRIMARY KEY(request_id,position)
        );
        CREATE TABLE IF NOT EXISTS tailoring_progress(
            id INTEGER PRIMARY KEY AUTOINCREMENT, request_id TEXT NOT NULL REFERENCES tailoring_requests(id),
            actor_id TEXT NOT NULL REFERENCES users(id), status TEXT NOT NULL, note TEXT NOT NULL,
            photo BLOB, created_at INTEGER NOT NULL, revision INTEGER NOT NULL
        );
        CREATE TABLE IF NOT EXISTS tailoring_reviews(
            request_id TEXT PRIMARY KEY REFERENCES tailoring_requests(id), data TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS studio_events(
            id TEXT PRIMARY KEY, creator_id TEXT NOT NULL REFERENCES users(id),
            group_id TEXT, data TEXT NOT NULL, closed INTEGER NOT NULL DEFAULT 0,
            created_at INTEGER NOT NULL, request_id TEXT NOT NULL,
            UNIQUE(creator_id,request_id)
        );
        CREATE INDEX IF NOT EXISTS tailoring_buyer ON tailoring_requests(buyer_id,created_at);
        CREATE INDEX IF NOT EXISTS tailoring_maker ON tailoring_requests(maker_id,created_at);
        CREATE INDEX IF NOT EXISTS studio_looks_doll ON studio_looks(doll_id);
        CREATE TABLE IF NOT EXISTS studio_rsvps(
            event_id TEXT NOT NULL REFERENCES studio_events(id), user_id TEXT NOT NULL REFERENCES users(id),
            PRIMARY KEY(event_id,user_id)
        );
        CREATE TABLE IF NOT EXISTS studio_event_entries(
            id INTEGER PRIMARY KEY AUTOINCREMENT, event_id TEXT NOT NULL REFERENCES studio_events(id),
            user_id TEXT NOT NULL REFERENCES users(id), text TEXT NOT NULL, photo BLOB,
            created_at INTEGER NOT NULL, request_id TEXT NOT NULL, UNIQUE(user_id,request_id)
        );
        CREATE TABLE IF NOT EXISTS studio_votes(
            event_id TEXT NOT NULL REFERENCES studio_events(id), user_id TEXT NOT NULL REFERENCES users(id),
            choice INTEGER NOT NULL, PRIMARY KEY(event_id,user_id)
        );
    ''')
    conn.execute('CREATE INDEX IF NOT EXISTS studio_entries_event ON studio_event_entries(event_id,id)')
    fields = {row['name'] for row in conn.execute('PRAGMA table_info(community_messages)')}
    for field in ('card_type', 'card_id'):
        if field not in fields:
            conn.execute(f"ALTER TABLE community_messages ADD COLUMN {field} TEXT NOT NULL DEFAULT ''")


def encoded(value):
    return json.dumps(value, ensure_ascii=False)


def text(body, key, maximum=120, required=False):
    value = body.get(key, '')
    if not isinstance(value, str) or len(value.strip()) > maximum or (required and not value.strip()):
        raise ValueError(f'请核对填写内容，最多 {maximum} 字。')
    return value.strip()


def flag(body, key, default=False):
    value = body.get(key, default)
    if type(value) is not bool:
        raise ValueError('开关选项无效。')
    return value


def record_id(value):
    if not isinstance(value, str) or not re.fullmatch('[a-f0-9]{32}', value):
        raise ValueError('记录编号无效。')
    return value


def owned_profile(viewer, value):
    path = ROOT / 'profiles' / record_id(value) / 'profile.json'
    try:
        profile = json.loads(path.read_text(encoding='utf-8'))
    except (OSError, ValueError):
        raise FileNotFoundError() from None
    if profile.get('owner_id') != viewer:
        raise FileNotFoundError()
    return profile


def doll(conn, viewer, value, own=False):
    row = conn.execute('SELECT * FROM studio_dolls WHERE id=?', (record_id(value),)).fetchone()
    if not row or (own and row['owner_id'] != viewer) or (not row['visible'] and row['owner_id'] != viewer):
        raise FileNotFoundError()
    social.require_contact(conn, viewer, row['owner_id'])
    return row


def doll_card(conn, viewer, row):
    data = json.loads(row['data'])
    followed = conn.execute('SELECT 1 FROM studio_follows WHERE user_id=? AND kind=? AND target_id=?',
                            (viewer, 'doll', row['id'])).fetchone()
    return {**data, 'id': row['id'], 'owner': social.find_user(conn, viewer, row['owner_id'], allow_self=True),
            'owner_followed': bool(conn.execute("SELECT 1 FROM studio_follows WHERE user_id=? AND kind='user' AND target_id=?", (viewer, row['owner_id'])).fetchone()),
            'mine': row['owner_id'] == viewer, 'visible': bool(row['visible']), 'followed': bool(followed),
            'cover': f'/api/social/studio/doll-photo/{row["id"]}/{row["revision"]}' if row['cover'] else ''}


def save_doll(conn, viewer, body):
    profile = owned_profile(viewer, body.get('profile_id'))
    data = {key: text(body, key, limit, key in ('name', 'brand', 'model')) for key, limit in
            (('name', 40), ('brand', 60), ('model', 80), ('body_version', 60), ('style', 80), ('story', 1000))}
    data['height_cm'] = profile['height_cm']
    previous = conn.execute('SELECT * FROM studio_dolls WHERE owner_id=? AND profile_id=?', (viewer, profile['id'])).fetchone()
    cover = previous['cover'] if previous else None
    revision = previous['revision'] if previous else 1
    if 'cover' in body:
        cover = social.normalize_photo(body['cover']) if body['cover'] else None
        revision += 1
    if flag(body, 'visible', True) and not cover:
        raise ValueError('请选择一张用于公开展示的娃娃照片。')
    did = previous['id'] if previous else uuid.uuid4().hex
    conn.execute('''INSERT INTO studio_dolls VALUES(?,?,?,?,?,?,?)
        ON CONFLICT(owner_id,profile_id) DO UPDATE SET data=excluded.data,cover=excluded.cover,
            revision=excluded.revision,visible=excluded.visible''',
        (did, viewer, profile['id'], encoded(data), cover, revision, flag(body, 'visible', True)))
    return doll_card(conn, viewer, doll(conn, viewer, did, own=True))


def look_details(conn, viewer, post_id):
    row = conn.execute('SELECT data,doll_id FROM studio_looks WHERE post_id=?', (post_id,)).fetchone()
    if not row:
        return None
    data = json.loads(row['data'])
    if row['doll_id']:
        try:
            card = doll_card(conn, viewer, doll(conn, viewer, row['doll_id']))
            data['doll'] = card
        except (FileNotFoundError, PermissionError):
            data['doll'] = None
    data['saved'] = bool(conn.execute('SELECT 1 FROM studio_saves WHERE user_id=? AND post_id=?', (viewer, post_id)).fetchone())
    return data


def attach_look(conn, viewer, post_id, body):
    if not body.get('look'):
        return
    info = body['look']
    if not isinstance(info, dict):
        raise ValueError('穿搭信息无效。')
    did = info.get('doll_id') or None
    if did:
        row = doll(conn, viewer, did, own=True)
        if not row['visible']:
            raise ValueError('请先公开这只娃娃的名片。')
    source = info.get('source', 'real')
    if source not in ('real', 'ai'):
        raise ValueError('请选择实拍或 AI 设计稿。')
    data = {key: text(info, key, maximum) for key, maximum in
            (('style', 80), ('brand', 60), ('model', 80), ('clothing_author', 80), ('fit', 400), ('closure', 120))}
    data.update(source=source, allow_reference=flag(info, 'allow_reference'))
    if did:
        identity = json.loads(row['data'])
        data.update(brand=identity['brand'], model=identity['model'], body_version=identity['body_version'])
    conn.execute('INSERT INTO studio_looks VALUES(?,?,?)', (post_id, did, encoded(data)))


def maker_card(conn, viewer, row):
    data = json.loads(row['data'])
    user = social.find_user(conn, viewer, row['user_id'], allow_self=True)
    works = []
    for post_id in data.get('works', []):
        post = conn.execute('SELECT author_id FROM community_posts WHERE id=?', (post_id,)).fetchone()
        if post and post['author_id'] == user['id']:
            has_photo = conn.execute('SELECT 1 FROM community_photos WHERE post_id=? AND position=0', (post_id,)).fetchone()
            works.append({'post_id': post_id, 'photo': f'/api/social/photo/{post_id}/0' if has_photo else '',
                          'look': look_details(conn, viewer, post_id)})
    reviews = conn.execute('''SELECT r.data FROM tailoring_reviews r JOIN tailoring_requests q ON q.id=r.request_id
                              WHERE q.maker_id=? ORDER BY q.created_at DESC LIMIT 20''', (user['id'],)).fetchall()
    return {**data, 'user': user, 'portfolio': works, 'reviews': [json.loads(item['data']) for item in reviews],
            'followed': bool(conn.execute('SELECT 1 FROM studio_follows WHERE user_id=? AND kind=? AND target_id=?',
                                         (viewer, 'user', user['id'])).fetchone())}


def body_matches(conn, user, query):
    viewer = user['id']
    fields = ('brand','model','body_version')
    normalize = lambda value: ' '.join(unicodedata.normalize('NFKC',str(value or '')).casefold().split())
    profile_id = query.get('profile','')
    mode = 'profile' if profile_id else 'manual'
    if profile_id:
        profile = owned_profile(viewer,profile_id)
        row = conn.execute('SELECT data FROM studio_dolls WHERE owner_id=? AND profile_id=?',(viewer,profile_id)).fetchone()
        card = json.loads(row['data']) if row else {}
        basis = {field:profile.get(field) or card.get(field,'') for field in fields}
    else:
        basis = {field:text(query,field,80) for field in fields}
    wanted = {field:normalize(value) for field,value in basis.items()}
    if not wanted['model'] or (profile_id and not wanted['brand']):
        return {'mode':'incomplete','basis':basis,'dolls':[],'posts':[],'next':None}
    results = []
    for row in conn.execute('SELECT * FROM studio_dolls WHERE visible=1 AND owner_id<>? ORDER BY rowid DESC',(viewer,)):
        detail = json.loads(row['data'])
        if any(normalize(detail.get(field)) != value for field,value in wanted.items() if value):
            continue
        if social.blocks(conn,viewer,row['owner_id']):
            continue
        results.append(doll_card(conn,viewer,row))
        if len(results) == 80:
            break
    posts = social.feed(conn,user,social.number(query.get('before'),default=social.LAST_ID),
                        filters={'doll_ids':[card['id'] for card in results]}) if results else {'posts':[],'next':None}
    return {'mode':mode,'basis':basis,'dolls':results,**posts}


def read(conn, path, user, query):
    viewer = user['id']
    kind, _, value = path.partition('/')
    if kind == 'body-matches':
        return body_matches(conn,user,query)
    if kind in ('dolls', 'recommendations'):
        rows = conn.execute('SELECT * FROM studio_dolls ORDER BY rowid DESC').fetchall()
        own_data = [json.loads(row['data']) for row in rows if row['owner_id'] == viewer]
        own_tags = {(item['brand'], item['model'], item['body_version']) for item in own_data}
        own_styles = {tag.strip() for item in own_data for tag in re.split('[,，、/]', item['style']) if tag.strip()}
        cards = []
        for row in rows:
            if (not row['visible'] and row['owner_id'] != viewer) or social.blocks(conn, viewer, row['owner_id']):
                continue
            card = doll_card(conn, viewer, row)
            if query.get('owner') and row['owner_id'] != query['owner']:
                continue
            if query.get('mine') == '1' and not card['mine']:
                continue
            if query.get('following') == '1' and not card['followed']:
                continue
            if not all(query.get(key, '').casefold() in str(card.get(key, '')).casefold() for key in ('brand', 'model', 'style')):
                continue
            card['same_body'] = (card['brand'], card['model'], card['body_version']) in own_tags
            card['same_style'] = bool(own_styles.intersection(re.split('[,，、/]', card['style'])))
            cards.append(card)
        if kind == 'recommendations':
            cards = sorted((item for item in cards if not item['mine']), key=lambda item: (item['same_body'], item['same_style']), reverse=True)
        return {'dolls': cards[:100]}
    if kind == 'doll-draft':
        profile = owned_profile(viewer, value)
        row = conn.execute('SELECT * FROM studio_dolls WHERE owner_id=? AND profile_id=?', (viewer, profile['id'])).fetchone()
        return {**(doll_card(conn, viewer, row) if row else {'name': profile['name']}), 'profile_id': profile['id']}
    if kind == 'doll':
        row = doll(conn, viewer, value)
        data = doll_card(conn, viewer, row)
        data['posts'] = social.feed(conn, user, social.LAST_ID, author=row['owner_id'], filters={'doll': value})['posts']
        data['profile_id'] = row['profile_id'] if row['owner_id'] == viewer else None
        return data
    if kind == 'doll-photo':
        did, _, revision = value.partition('/')
        row = doll(conn, viewer, did)
        if str(row['revision']) != revision or not row['cover']:
            raise FileNotFoundError()
        return row['cover']
    if kind == 'makers':
        rows = conn.execute('SELECT * FROM studio_makers ORDER BY updated_at DESC').fetchall()
        cards = []
        for row in rows:
            if social.blocks(conn, viewer, row['user_id']):
                continue
            card = maker_card(conn, viewer, row)
            if all(query.get(key, '').casefold() in card.get(key, '').casefold() for key in ('style', 'bodies')):
                cards.append(card)
        return {'makers': cards[:100]}
    if kind == 'maker':
        row = conn.execute('SELECT * FROM studio_makers WHERE user_id=?', (record_id(value),)).fetchone()
        if not row:
            raise FileNotFoundError()
        social.require_contact(conn, viewer, value)
        return maker_card(conn, viewer, row)
    if kind == 'look':
        post = social.find_post(conn, value)
        social.require_contact(conn, viewer, post['author_id'])
        posts = social.feed(conn, user, post['id'] + 1, author=post['author_id'])['posts']
        return next(item for item in posts if item['id'] == post['id'])
    if kind == 'reference':
        post = social.find_post(conn, value)
        social.require_contact(conn, viewer, post['author_id'])
        details = look_details(conn, viewer, post['id'])
        if not details or not details['allow_reference']:
            raise PermissionError('作者尚未开放参考设计。')
        row = conn.execute('SELECT text FROM community_posts WHERE id=?', (post['id'],)).fetchone()
        photos = conn.execute('SELECT data FROM community_photos WHERE post_id=? ORDER BY position', (post['id'],)).fetchall()
        return {'prompt': row['text'], 'references': [('data:image/png;base64,' if p['data'].startswith(b'\x89PNG') else 'data:image/jpeg;base64,') + base64.b64encode(p['data']).decode() for p in photos]}
    if kind in ('requests', 'request', 'request-photo', 'progress-photo'):
        from . import tailoring
        return tailoring.read(conn, path, user, query)
    if kind in ('events', 'event', 'event-photo'):
        from . import community_events
        return community_events.read(conn, path, user, query)
    raise FileNotFoundError()


def write(conn, path, body, user, request_id):
    viewer = user['id']
    if path == 'doll-save':
        return save_doll(conn, viewer, body)
    if path == 'follow':
        kind = body.get('kind')
        target = body.get('target_id')
        if kind == 'doll':
            doll(conn, viewer, target)
        elif kind == 'user':
            social.find_user(conn, viewer, target)
            social.require_contact(conn, viewer, target)
        else:
            raise ValueError('关注对象无效。')
        if flag(body, 'followed'):
            conn.execute('INSERT OR IGNORE INTO studio_follows VALUES(?,?,?)', (viewer, kind, target))
        else:
            conn.execute('DELETE FROM studio_follows WHERE user_id=? AND kind=? AND target_id=?', (viewer, kind, target))
        return {'ok': True}
    if path == 'save-look':
        post = social.find_post(conn, body.get('post_id'))
        social.require_contact(conn, viewer, post['author_id'])
        if flag(body, 'saved'):
            conn.execute('INSERT OR IGNORE INTO studio_saves VALUES(?,?)', (viewer, post['id']))
        else:
            conn.execute('DELETE FROM studio_saves WHERE user_id=? AND post_id=?', (viewer, post['id']))
        return {'ok': True}
    if path == 'maker-save':
        data = {key: text(body, key, limit, key == 'style') for key, limit in
                (('style', 120), ('bodies', 200), ('intro', 1000), ('price_range', 80), ('schedule', 120))}
        if body.get('availability') not in ('open', 'queued', 'rest'):
            raise ValueError('接单状态无效。')
        works = body.get('works', [])
        if not isinstance(works, list) or len(works) > 12:
            raise ValueError('作品集最多选 12 条自己的动态。')
        selected = []
        for value in works:
            post = social.find_post(conn, value)
            if post['author_id'] != viewer:
                raise PermissionError('请选择自己发布的作品。')
            selected.append(post['id'])
        data.update(availability=body['availability'], works=selected)
        conn.execute('INSERT INTO studio_makers VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET data=excluded.data,updated_at=excluded.updated_at',
                     (viewer, encoded(data), int(time.time())))
        return maker_card(conn, viewer, conn.execute('SELECT * FROM studio_makers WHERE user_id=?', (viewer,)).fetchone())
    if path.startswith('request-') or path == 'review':
        from . import tailoring
        return tailoring.write(conn, path, body, user, request_id)
    if path.startswith('event-') or path in ('rsvp', 'vote'):
        from . import community_events
        return community_events.write(conn, path, body, user, request_id)
    raise FileNotFoundError()
