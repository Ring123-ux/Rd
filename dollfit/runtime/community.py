"""Shared account-backed community feed and private messaging."""

import base64
from contextlib import closing

from . import capabilities
from datetime import date
import io
import json
import re
import secrets
import time

from PIL import Image, ImageOps

from . import auth


PAGE = 16
MESSAGES = 40
COMMENTS = 12
PHOTO_BYTES = 4 * 1024 * 1024
LAST_ID = 9007199254740991

HIDDEN_USERS = """
    SELECT blocked_id AS user_id FROM community_blocks WHERE blocker_id=:viewer
    UNION
    SELECT blocker_id FROM community_blocks WHERE blocked_id=:viewer
"""


def init():
    with closing(auth.db()) as conn, conn:
        conn.executescript("""
            CREATE TABLE IF NOT EXISTS community_posts(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                author_id TEXT NOT NULL REFERENCES users(id),
                text TEXT NOT NULL,
                created_at INTEGER NOT NULL,
                request_id TEXT NOT NULL,
                UNIQUE(author_id, request_id)
            );
            CREATE TABLE IF NOT EXISTS community_photos(
                post_id INTEGER NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
                position INTEGER NOT NULL,
                data BLOB NOT NULL,
                PRIMARY KEY(post_id, position)
            );
            CREATE TABLE IF NOT EXISTS community_likes(
                post_id INTEGER NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
                user_id TEXT NOT NULL REFERENCES users(id),
                PRIMARY KEY(post_id, user_id)
            );
            CREATE TABLE IF NOT EXISTS community_comments(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                post_id INTEGER NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
                author_id TEXT NOT NULL REFERENCES users(id),
                text TEXT NOT NULL,
                created_at INTEGER NOT NULL,
                request_id TEXT NOT NULL,
                UNIQUE(author_id, request_id)
            );
            CREATE INDEX IF NOT EXISTS community_comments_post ON community_comments(post_id, id);
            CREATE TABLE IF NOT EXISTS community_comment_reads(
                user_id TEXT PRIMARY KEY REFERENCES users(id), last_id INTEGER NOT NULL
            );
            CREATE TABLE IF NOT EXISTS community_messages(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                first_id TEXT NOT NULL REFERENCES users(id),
                second_id TEXT NOT NULL REFERENCES users(id),
                sender_id TEXT NOT NULL REFERENCES users(id),
                text TEXT NOT NULL,
                created_at INTEGER NOT NULL,
                request_id TEXT NOT NULL,
                UNIQUE(sender_id, request_id),
                CHECK(first_id < second_id),
                CHECK(sender_id = first_id OR sender_id = second_id)
            );
            CREATE INDEX IF NOT EXISTS community_messages_pair ON community_messages(first_id, second_id, id);
            CREATE INDEX IF NOT EXISTS community_messages_second ON community_messages(second_id, id);
            CREATE TABLE IF NOT EXISTS community_reads(
                reader_id TEXT NOT NULL REFERENCES users(id),
                peer_id TEXT NOT NULL REFERENCES users(id),
                message_id INTEGER NOT NULL,
                PRIMARY KEY(reader_id, peer_id)
            );
            CREATE INDEX IF NOT EXISTS community_posts_author ON community_posts(author_id, id);
            CREATE TABLE IF NOT EXISTS community_blocks(
                blocker_id TEXT NOT NULL REFERENCES users(id),
                blocked_id TEXT NOT NULL REFERENCES users(id),
                PRIMARY KEY(blocker_id, blocked_id),
                CHECK(blocker_id <> blocked_id)
            );
            CREATE INDEX IF NOT EXISTS community_blocks_target ON community_blocks(blocked_id, blocker_id);
            CREATE TABLE IF NOT EXISTS community_friends(
                first_id TEXT NOT NULL REFERENCES users(id),
                second_id TEXT NOT NULL REFERENCES users(id),
                sender_id TEXT NOT NULL REFERENCES users(id),
                accepted INTEGER NOT NULL DEFAULT 0 CHECK(accepted IN (0, 1)),
                PRIMARY KEY(first_id, second_id),
                CHECK(first_id < second_id),
                CHECK(sender_id = first_id OR sender_id = second_id)
            );
            CREATE INDEX IF NOT EXISTS community_friends_second ON community_friends(second_id, first_id);
            CREATE TABLE IF NOT EXISTS community_member_profiles(
                user_id TEXT PRIMARY KEY REFERENCES users(id),
                nickname TEXT NOT NULL DEFAULT '',
                gender TEXT NOT NULL DEFAULT '',
                avatar BLOB,
                avatar_revision INTEGER NOT NULL DEFAULT 0,
                cover BLOB,
                cover_revision INTEGER NOT NULL DEFAULT 0,
                region TEXT NOT NULL DEFAULT '',
                birthday TEXT NOT NULL DEFAULT '',
                signature TEXT NOT NULL DEFAULT ''
            );
        """)
        columns = {row['name'] for row in conn.execute('PRAGMA table_info(community_friends)')}
        for field, definition in (('greeting', "TEXT NOT NULL DEFAULT ''"), ('source_post_id', 'INTEGER')):
            if field not in columns:
                conn.execute(f'ALTER TABLE community_friends ADD COLUMN {field} {definition}')
        from . import community_groups
        community_groups.init(conn)
        from . import community_studio
        community_studio.init(conn)
        message_columns = {row['name'] for row in conn.execute('PRAGMA table_info(community_messages)')}
        if 'photo' not in message_columns:
            conn.execute('ALTER TABLE community_messages ADD COLUMN photo BLOB')
        conn.execute('BEGIN IMMEDIATE')
        columns = {row['name'] for row in conn.execute('PRAGMA table_info(community_member_profiles)')}
        for field in ('region', 'birthday', 'signature'):
            if field not in columns:
                conn.execute(f"ALTER TABLE community_member_profiles ADD COLUMN {field} TEXT NOT NULL DEFAULT ''")


def number(value, default=None):
    value = str(value)
    if re.fullmatch(r'[1-9][0-9]{0,15}', value) and int(value) <= LAST_ID:
        return int(value)
    if value == 'None' and default is not None:
        return default
    raise ValueError('编号无效。')


def text_value(body, maximum, allow_empty=False):
    text = body.get('text', '')
    if not isinstance(text, str):
        raise ValueError('内容格式无效。')
    text = text.strip()
    if len(text) > maximum:
        raise ValueError(f'最多输入 {maximum} 个字符。')
    if not text and not allow_empty:
        raise ValueError('请输入内容。')
    return text


def normalize_photo(value, max_edge=1280):
    if not isinstance(value, str) or len(value) > 4 * ((PHOTO_BYTES + 2) // 3) + 32:
        raise ValueError('每张照片不能超过 4 MB。')
    try:
        header, encoded = value.split(',', 1)
        if header not in ('data:image/jpeg;base64', 'data:image/png;base64', 'data:image/webp;base64'):
            raise ValueError()
        raw = base64.b64decode(encoded, validate=True)
        if len(raw) > PHOTO_BYTES:
            raise ValueError()
        with Image.open(io.BytesIO(raw)) as source:
            if source.format not in ('JPEG', 'PNG', 'WEBP') or source.width * source.height > 12_000_000:
                raise ValueError()
            rgba = ImageOps.exif_transpose(source).convert('RGBA')
        rgba.thumbnail((max_edge, max_edge))
        rgb = Image.new('RGB', rgba.size, 'white')
        rgb.paste(rgba, mask=rgba.getchannel('A'))
        output = io.BytesIO()
        rgb.save(output, format='JPEG', quality=83)
        return output.getvalue()
    except (ValueError, OSError, Image.DecompressionBombError):
        raise ValueError('照片无法读取。请选择 4 MB 以内的 JPG、PNG 或 WebP。') from None


def member_image(user_id, kind, revision):
    return f'/api/social/member-media/{user_id}/{kind}/{revision}' if revision else ''


def find_user(conn, viewer, user_id, *, allow_self=False):
    if not isinstance(user_id, str) or not re.fullmatch(r'[a-f0-9]{32}', user_id):
        raise ValueError('账号编号无效。')
    if viewer == user_id and not allow_self:
        raise ValueError('请选择其他账号。')
    other = conn.execute("""
        SELECT u.id, u.name, COALESCE(NULLIF(m.nickname, ''), u.name) AS display_name,
            CASE WHEN m.avatar IS NOT NULL THEN m.avatar_revision END AS avatar_revision
        FROM users u LEFT JOIN community_member_profiles m ON m.user_id=u.id WHERE u.id=?
        """, (user_id,)).fetchone()
    if not other:
        raise FileNotFoundError()
    user = dict(other)
    user['avatar'] = member_image(user_id, 'avatar', user.pop('avatar_revision'))
    return user


def blocks(conn, viewer, peer):
    rows = conn.execute("""
        SELECT blocker_id FROM community_blocks
        WHERE (blocker_id=? AND blocked_id=?) OR (blocker_id=? AND blocked_id=?)
        """, (viewer, peer, peer, viewer)).fetchall()
    return {row['blocker_id'] for row in rows}


def require_contact(conn, viewer, peer):
    if blocks(conn, viewer, peer):
        raise PermissionError('暂时无法与该用户互动。')


def friendship(conn, viewer, peer):
    first, second = sorted((viewer, peer))
    return conn.execute('SELECT sender_id, accepted FROM community_friends WHERE first_id=? AND second_id=?',
                        (first, second)).fetchone()


def require_friend(conn, viewer, peer):
    if not capabilities.community_enabled():
        record = friendship(conn, viewer, peer)
        if not record or not record['accepted']:
            raise PermissionError('请先添加对方为好友。')


def find_post(conn, value):
    post_id = number(value)
    post = conn.execute('SELECT id, author_id FROM community_posts WHERE id=?', (post_id,)).fetchone()
    if not post:
        raise FileNotFoundError()
    return post


def post_comments(conn, post_id, poster, viewer, before=LAST_ID):
    rows = conn.execute(f"""
        WITH hidden(user_id) AS ({HIDDEN_USERS})
        SELECT c.id, c.text, c.author_id, COALESCE(NULLIF(m.nickname, ''), u.name) AS author
        FROM community_comments c JOIN users u ON u.id=c.author_id
        LEFT JOIN community_member_profiles m ON m.user_id=u.id
        WHERE c.post_id=:post AND c.id<:before
            AND c.author_id NOT IN (SELECT user_id FROM hidden)
        ORDER BY c.id DESC LIMIT :limit
        """, {'viewer': viewer, 'post': post_id, 'before': before, 'limit': COMMENTS + 1}).fetchall()
    page = rows[:COMMENTS]
    return {
        'comments': [
            {'id': row['id'], 'text': row['text'], 'author': row['author'],
             'can_delete': viewer in (poster, row['author_id'])}
            for row in reversed(page)
        ],
        'comments_next': page[-1]['id'] if len(rows) > COMMENTS else None,
    }


def feed(conn, user, before, author=None, filters=None, post_id=None):
    from . import community_studio as studio
    filters = filters or {}
    params = {'viewer': user['id'], 'before': before, 'author': author, 'limit': PAGE + 1, 'post': post_id}
    params.update({key: filters.get(key, '') for key in ('brand', 'model', 'style', 'source', 'doll')})
    params['saved'] = filters.get('saved') == '1'
    params['following'] = filters.get('following') == '1'
    params['doll_ids'] = json.dumps(filters['doll_ids']) if filters.get('doll_ids') else ''
    rows = conn.execute(f"""
        WITH hidden(user_id) AS ({HIDDEN_USERS})
        SELECT p.id, p.author_id, p.text, p.created_at, u.name, COALESCE(NULLIF(m.nickname, ''), u.name) AS display_name,
            CASE WHEN m.avatar IS NOT NULL THEN m.avatar_revision END AS avatar_revision,
            (SELECT COUNT(*) FROM community_likes l WHERE l.post_id=p.id
                AND l.user_id NOT IN (SELECT user_id FROM hidden)) AS likes,
            EXISTS(SELECT 1 FROM community_likes l WHERE l.post_id=p.id AND l.user_id=:viewer) AS liked,
            EXISTS(SELECT 1 FROM studio_saves s WHERE s.post_id=p.id AND s.user_id=:viewer) AS saved,
            (SELECT COUNT(*) FROM community_comments c WHERE c.post_id=p.id
                AND c.author_id NOT IN (SELECT user_id FROM hidden)) AS comment_count
        FROM community_posts p JOIN users u ON u.id=p.author_id
        LEFT JOIN studio_looks k ON k.post_id=p.id
        LEFT JOIN community_member_profiles m ON m.user_id=u.id
        WHERE p.id < :before AND (:author IS NULL OR p.author_id=:author) AND (:post IS NULL OR p.id=:post)
            AND p.author_id NOT IN (SELECT user_id FROM hidden)
            AND (:brand='' OR instr(lower(COALESCE(json_extract(k.data,'$.brand'),'')),lower(:brand))>0)
            AND (:model='' OR instr(lower(COALESCE(json_extract(k.data,'$.model'),'')),lower(:model))>0)
            AND (:style='' OR instr(lower(COALESCE(json_extract(k.data,'$.style'),'')),lower(:style))>0)
            AND (:source='' OR json_extract(k.data,'$.source')=:source)
            AND (:doll='' OR k.doll_id=:doll)
            AND (:doll_ids='' OR k.doll_id IN (SELECT value FROM json_each(NULLIF(:doll_ids,''))))
            AND (:saved=0 OR EXISTS(SELECT 1 FROM studio_saves s WHERE s.user_id=:viewer AND s.post_id=p.id))
            AND (:following=0 OR EXISTS(SELECT 1 FROM studio_follows f WHERE f.user_id=:viewer
                AND ((f.kind='user' AND f.target_id=p.author_id) OR (f.kind='doll' AND f.target_id=k.doll_id))))
        ORDER BY p.id DESC LIMIT :limit
        """, params).fetchall()
    posts = []
    for row in rows[:PAGE]:
        post_id = row['id']
        comments = post_comments(conn, post_id, row['author_id'], user['id'])
        photos = conn.execute(
            'SELECT position FROM community_photos WHERE post_id=? ORDER BY position', (post_id,)
        ).fetchall()
        mine = row['author_id'] == user['id']
        posts.append({
            'id': post_id, 'look': studio.look_details(conn, user['id'], post_id), 'author': {'id': row['author_id'], 'name': row['name'], 'display_name': row['display_name'],
                                      'avatar': member_image(row['author_id'], 'avatar', row['avatar_revision'])},
            'text': row['text'], 'created_at': row['created_at'], 'mine': mine,
            'saved': bool(row['saved']), 'can_delete': mine or user['admin'], 'liked': bool(row['liked']), 'likes': row['likes'],
            'comment_count': row['comment_count'], **comments,
            'photos': [f"/api/social/photo/{post_id}/{item['position']}" for item in photos],
        })
    return {'posts': posts, 'next': posts[-1]['id'] if len(rows) > PAGE else None}


def visible_post(conn, user, post_id):
    posts = feed(conn, user, LAST_ID, post_id=number(post_id))['posts']
    if not posts:
        raise FileNotFoundError()
    return posts[0]


def message_data(row, viewer):
    return {
        'id': row['id'], 'text': row['text'], 'created_at': row['created_at'],
        'mine': row['sender_id'] == viewer,
        'sender_id': row['sender_id'],
        'card': {'type': row['card_type'], 'id': row['card_id']} if 'card_type' in row.keys() and row['card_type'] else None,
        'photo': f'/api/social/message-photo/{row["id"]}' if 'has_photo' in row.keys() and row['has_photo'] else '',
    }


def post_reference(conn, viewer, post_id, peer=None):
    try:
        post = visible_post(conn, {'id': viewer, 'admin': False}, post_id)
        if peer is not None:
            require_contact(conn, peer, post['author']['id'])
    except (FileNotFoundError, PermissionError):
        return {'type': 'post', 'unavailable': True}
    return {'type': 'post', 'id': post['id'], 'label': '查看来源动态'}


def conversation_list(conn, user):
    viewer = user['id']
    rows = conn.execute(f"""
        WITH hidden(user_id) AS ({HIDDEN_USERS}), own AS (
            SELECT *, CASE WHEN first_id=:viewer THEN second_id ELSE first_id END AS peer_id
            FROM community_messages WHERE first_id=:viewer OR second_id=:viewer
        ), grouped AS (
            SELECT own.peer_id, MAX(own.id) AS latest,
                SUM(own.sender_id<>:viewer AND own.id>COALESCE(r.message_id, 0)) AS unread
            FROM own LEFT JOIN community_reads r ON r.reader_id=:viewer AND r.peer_id=own.peer_id
            GROUP BY own.peer_id
        )
        SELECT m.id, CASE WHEN m.text='' AND m.photo IS NOT NULL THEN '[图片]' ELSE m.text END AS text,
            m.created_at, m.sender_id, g.peer_id, g.unread, u.name,
            CASE WHEN p.avatar IS NOT NULL THEN p.avatar_revision END AS avatar_revision,
            COALESCE(NULLIF(p.nickname, ''), u.name) AS display_name
        FROM grouped g JOIN community_messages m ON m.id=g.latest
        JOIN users u ON u.id=g.peer_id LEFT JOIN community_member_profiles p ON p.user_id=u.id
        WHERE g.peer_id NOT IN (SELECT user_id FROM hidden)
        ORDER BY g.latest DESC
        """, {'viewer': viewer}).fetchall()
    return {'conversations': [
        {**message_data(row, viewer), 'peer_id': row['peer_id'], 'name': row['name'],
         'display_name': row['display_name'], 'unread': row['unread'],
         'avatar': member_image(row['peer_id'], 'avatar', row['avatar_revision'])}
        for row in rows
    ]}


def chat_messages(conn, viewer, peer_id, query):
    peer = find_user(conn, viewer, peer_id)
    require_contact(conn, viewer, peer_id)
    require_friend(conn, viewer, peer_id)
    first, second = sorted((viewer, peer['id']))
    after = query.get('after')
    before = query.get('before')
    if after and before:
        raise ValueError('消息范围无效。')
    if after:
        rows = conn.execute("""
            SELECT id, sender_id, text, created_at, card_type,card_id,photo IS NOT NULL AS has_photo FROM community_messages WHERE first_id=? AND second_id=? AND id>?
            ORDER BY id LIMIT ?
            """, (first, second, number(after), MESSAGES + 1)).fetchall()
    else:
        rows = conn.execute("""
            SELECT id, sender_id, text, created_at, card_type,card_id,photo IS NOT NULL AS has_photo FROM community_messages WHERE first_id=? AND second_id=? AND id<?
            ORDER BY id DESC LIMIT ?
            """, (first, second, number(before, default=LAST_ID), MESSAGES + 1)).fetchall()
    messages = []
    for row in (rows[:MESSAGES] if after else reversed(rows[:MESSAGES])):
        message = message_data(row, viewer)
        if row['card_type'] == 'post':
            message['card'] = post_reference(conn, viewer, row['card_id'], peer_id)
        messages.append(message)
    previous_cards = {}
    card_ids = [number(value) for value in query.get('cards', '').split(',')[:100] if value]
    if card_ids:
        marks = ','.join('?' for _ in card_ids)
        for row in conn.execute(f"""SELECT id, card_id FROM community_messages
            WHERE first_id=? AND second_id=? AND card_type='post' AND id IN ({marks})""",
                                (first, second, *card_ids)):
            previous_cards[str(row['id'])] = post_reference(conn, viewer, row['card_id'], peer_id)
    return {'peer': peer, 'messages': messages, 'more': len(rows) > MESSAGES, 'cards': previous_cards}


def member_page(conn, user, peer_id, before):
    viewer = user['id']
    peer = find_user(conn, viewer, peer_id, allow_self=True)
    if viewer == peer_id:
        state = 'self'
    else:
        blocked = blocks(conn, viewer, peer_id)
        if viewer in blocked:
            peer['avatar'] = ''
            return {'user': peer, 'relationship': 'blocked', 'posts': [], 'next': None}
        if blocked:
            raise FileNotFoundError()
        record = friendship(conn, viewer, peer_id)
        if not record:
            state = 'none'
        elif record['accepted']:
            state = 'friend'
        else:
            state = 'outgoing' if record['sender_id'] == viewer else 'incoming'
    profile = conn.execute("""
        SELECT nickname, gender, region, birthday, signature,
            CASE WHEN cover IS NOT NULL THEN cover_revision END AS cover_revision
        FROM community_member_profiles WHERE user_id=?
        """, (peer_id,)).fetchone()
    peer['gender'] = profile['gender'] if profile else ''
    peer['region'] = profile['region'] if profile else ''
    peer['signature'] = profile['signature'] if profile else ''
    birthday = profile['birthday'] if profile else ''
    peer['birthday'] = birthday if state == 'self' else birthday[5:]
    peer['cover'] = member_image(peer_id, 'cover', profile['cover_revision'] if profile else None)
    if state == 'self':
        peer['nickname'] = profile['nickname'] if profile else ''
    if not capabilities.community_enabled():
        return {'user': peer, 'relationship': state}
    return {'user': peer, 'relationship': state, **feed(conn, user, before, author=peer_id)}


def contacts(conn, viewer):
    rows = conn.execute("""
        SELECT u.id, u.name, COALESCE(NULLIF(m.nickname, ''), u.name) AS display_name, f.accepted, f.greeting, f.source_post_id,
               CASE WHEN m.avatar IS NOT NULL THEN m.avatar_revision END AS avatar_revision
        FROM community_friends f JOIN users u ON u.id=CASE WHEN f.first_id=:me THEN f.second_id ELSE f.first_id END
        LEFT JOIN community_member_profiles m ON m.user_id=u.id
        WHERE (f.first_id=:me OR f.second_id=:me) AND (f.accepted=1 OR f.sender_id<>:me)
        ORDER BY u.name
        """, {'me': viewer}).fetchall()
    blocked = conn.execute("""
        SELECT u.id, u.name, COALESCE(NULLIF(m.nickname, ''), u.name) AS display_name
        FROM community_blocks b JOIN users u ON u.id=b.blocked_id
        LEFT JOIN community_member_profiles m ON m.user_id=u.id
        WHERE b.blocker_id=? ORDER BY u.name
        """, (viewer,)).fetchall()
    return {
        'friends': [{'id': row['id'], 'name': row['name'], 'display_name': row['display_name'],
                     'avatar': member_image(row['id'], 'avatar', row['avatar_revision'])} for row in rows if row['accepted']],
        'requests': [{'id': row['id'], 'name': row['name'], 'display_name': row['display_name'],
                      'greeting': row['greeting'], 'avatar': member_image(row['id'], 'avatar', row['avatar_revision']),
                      'card': post_reference(conn, viewer, row['source_post_id'], row['id']) if row['source_post_id'] else None}
                     for row in rows if not row['accepted']],
        'blocked': [dict(row) for row in blocked],
    }

def comment_activity(conn, viewer, before):
    params = {'viewer':viewer,'before':before,'limit':PAGE+1}
    scope = f"""WITH hidden(user_id) AS ({HIDDEN_USERS})
        SELECT c.id,c.post_id,c.text,c.created_at,COALESCE(NULLIF(m.nickname,''),u.name) AS author
        FROM community_comments c JOIN community_posts p ON c.post_id=p.id JOIN users u ON u.id=c.author_id
        LEFT JOIN community_member_profiles m ON m.user_id=u.id
        WHERE p.author_id=:viewer AND c.author_id<>:viewer
        AND c.author_id NOT IN (SELECT user_id FROM hidden)"""
    rows = conn.execute(scope+' AND c.id<:before ORDER BY c.id DESC LIMIT :limit',params).fetchall()
    unread = conn.execute('SELECT COUNT(*) FROM ('+scope+
        ' AND c.id>COALESCE((SELECT last_id FROM community_comment_reads WHERE user_id=:viewer),0))',
        params).fetchone()[0]
    return {'items':[dict(row) for row in rows[:PAGE]],'next':rows[PAGE-1]['id'] if len(rows)>PAGE else None,'unread':unread}


def read(path, user, query):
    from . import community_groups as groups
    with closing(auth.db()) as conn:
        conn.execute('BEGIN')
        if path.startswith('studio/'):
            from . import community_studio
            return community_studio.read(conn, path.removeprefix('studio/'), user, query)
        if path == 'feed':
            return feed(conn, user, number(query.get('before'), default=LAST_ID), filters=query)
        if path == 'conversations':
            return conversation_list(conn, user)
        if path == 'activity':
            return comment_activity(conn,user['id'],number(query.get('before'),default=LAST_ID))
        if path == 'contacts':
            return contacts(conn, user['id'])
        if path == 'people':
            name = query.get('name', '').strip().lower()
            if not re.fullmatch(r'[a-z0-9_-]{3,32}', name):
                raise ValueError('请输入对方的完整用户名。')
            peer = conn.execute('SELECT id, name FROM users WHERE name=?', (name,)).fetchone()
            if not peer:
                raise FileNotFoundError()
            if peer['id'] in blocks(conn, user['id'], peer['id']):
                raise FileNotFoundError()
            person = find_user(conn, user['id'], peer['id'])
            record = friendship(conn, user['id'], peer['id'])
            person['relationship'] = ('none' if not record else 'friend' if record['accepted']
                                      else 'outgoing' if record['sender_id'] == user['id'] else 'incoming')
            return {'user': person}
        if path == 'groups':
            return groups.list_groups(conn, user['id'])
        kind, _, item = path.partition('/')
        if kind == 'post':
            return {'post': visible_post(conn, user, item)}
        if kind == 'group':
            return groups.describe(conn, user['id'], item)
        if kind == 'group-messages':
            return groups.messages(conn, user['id'], item, query)
        if kind == 'group-photo':
            group_id, _, message_id = item.partition('/')
            return groups.photo(conn, user['id'], group_id, message_id)
        if kind == 'message-photo':
            row = conn.execute('SELECT first_id, second_id, photo FROM community_messages WHERE id=?',
                                (number(item),)).fetchone()
            if not row or user['id'] not in (row['first_id'], row['second_id']) or row['photo'] is None:
                raise FileNotFoundError()
            peer = row['second_id'] if user['id'] == row['first_id'] else row['first_id']
            require_contact(conn, user['id'], peer)
            return row['photo']
        if kind == 'comments':
            post = find_post(conn, item)
            require_contact(conn, user['id'], post['author_id'])
            return post_comments(conn, post['id'], post['author_id'], user['id'],
                                 number(query.get('before'), default=LAST_ID))
        if kind == 'member':
            return member_page(conn, user, item, number(query.get('before'), default=LAST_ID))
        if kind == 'member-media':
            match = re.fullmatch(r'([a-f0-9]{32})/(avatar|cover)/([1-9][0-9]{0,15})', item)
            if not match:
                raise FileNotFoundError()
            owner, media, revision = match.groups()
            if blocks(conn, user['id'], owner):
                raise FileNotFoundError()
            sql = ('SELECT avatar FROM community_member_profiles WHERE user_id=? AND avatar_revision=?'
                   if media == 'avatar' else
                   'SELECT cover FROM community_member_profiles WHERE user_id=? AND cover_revision=?')
            row = conn.execute(sql, (owner, number(revision))).fetchone()
            if not row or row[0] is None:
                raise FileNotFoundError()
            return row[0]
        if kind == 'messages':
            return chat_messages(conn, user['id'], item, query)
        if kind == 'photo':
            post_id, sep, position = item.partition('/')
            if not sep or position not in ('0', '1', '2'):
                raise FileNotFoundError()
            photo = conn.execute("""
                SELECT ph.data, p.author_id FROM community_photos ph JOIN community_posts p ON p.id=ph.post_id
                WHERE ph.post_id=? AND ph.position=?
                """, (number(post_id), int(position))).fetchone()
            if not photo or blocks(conn, user['id'], photo['author_id']):
                raise FileNotFoundError()
            return photo['data']
    raise FileNotFoundError()


def request_key(value):
    if not re.fullmatch(r'[A-Za-z0-9_-]{8,80}', value):
        raise ValueError('请求编号无效，请刷新后重试。')
    return value


def publish(user, body, request_id):
    request_key(request_id)
    text = text_value(body, 1000, allow_empty=True)
    if body.get('look') is not None and not isinstance(body.get('look'), dict):
        raise ValueError('穿搭信息无效。')
    photos = body.get('photos', [])
    if not isinstance(photos, list) or len(photos) > 3:
        raise ValueError('一条动态最多添加 3 张照片。')
    if not text and not photos and not body.get('job_id'):
        raise ValueError('写点内容或添加照片后再发布。')
    with closing(auth.db()) as conn, conn:
        previous = conn.execute('SELECT id FROM community_posts WHERE author_id=? AND request_id=?',
                                (user['id'], request_id)).fetchone()
        if previous:
            return {'id': previous['id']}
        photos = [normalize_photo(photo) for photo in photos]
        if body.get('job_id'):
            from . import wardrobe_jobs as wardrobe, community_studio as studio
            job = wardrobe.read_job(studio.record_id(body['job_id']))
            if job.get('owner_id') != user['id']:
                raise FileNotFoundError()
            photos = [(wardrobe.job_path(job['id']) / (view + '_dressed.png')).read_bytes()
                      for view in ('front', 'left', 'back') if view in job['results']]
            body = {**body, 'look': {**(body.get('look') or {}), 'source': 'ai'}}
        if not text and not photos:
            raise ValueError('试穿图尚未完成，请等待生成后再分享。')
        post_id = conn.execute("""
            INSERT INTO community_posts(author_id, text, created_at, request_id) VALUES(?,?,?,?)
            ON CONFLICT(author_id, request_id) DO NOTHING RETURNING id
            """, (user['id'], text, int(time.time()), request_id)).fetchone()
        if not post_id:
            return {'id': conn.execute('SELECT id FROM community_posts WHERE author_id=? AND request_id=?',
                                       (user['id'], request_id)).fetchone()['id']}
        conn.executemany('INSERT INTO community_photos VALUES(?,?,?)',
                         [(post_id['id'], position, photo) for position, photo in enumerate(photos)])
        from . import community_studio
        community_studio.attach_look(conn, user['id'], post_id['id'], body)
        return {'id': post_id['id']}


def update_relationship(conn, path, body, viewer):
    peer = find_user(conn, viewer, body.get('peer_id'))['id']
    pair = tuple(sorted((viewer, peer)))
    if path == 'block':
        blocked = body.get('blocked')
        if not isinstance(blocked, bool):
            raise ValueError('拉黑状态无效。')
        if blocked:
            conn.execute('INSERT OR IGNORE INTO community_blocks VALUES(?,?)', (viewer, peer))
            conn.execute('DELETE FROM community_friends WHERE first_id=? AND second_id=?', pair)
        else:
            conn.execute('DELETE FROM community_blocks WHERE blocker_id=? AND blocked_id=?', (viewer, peer))
        return {'ok': True}

    require_contact(conn, viewer, peer)
    action = body.get('action')
    record = friendship(conn, viewer, peer)
    if action == 'request':
        if record and not record['accepted'] and record['sender_id'] != viewer:
            raise ValueError('对方已发送好友申请，请先处理。')
        if not record:
            greeting = body.get('greeting', '')
            if not isinstance(greeting, str) or len(greeting.strip()) > 160:
                raise ValueError('好友申请留言最多 160 字。')
            source = body.get('post_id')
            if source is not None:
                source = number(source)
                post = visible_post(conn, {'id': viewer, 'admin': False}, source)
                if post['author']['id'] != peer:
                    raise ValueError('来源动态应由申请对象发布。')
            conn.execute("""INSERT INTO community_friends(first_id,second_id,sender_id,greeting,source_post_id)
                            VALUES(?,?,?,?,?)""", (*pair, viewer, greeting.strip(), source))
    elif action == 'accept':
        if not record or (not record['accepted'] and record['sender_id'] != peer):
            raise ValueError('该好友申请已失效。')
        if not record['accepted']:
            context = conn.execute('SELECT greeting,source_post_id FROM community_friends WHERE first_id=? AND second_id=?', pair).fetchone()
            conn.execute('UPDATE community_friends SET accepted=1 WHERE first_id=? AND second_id=?', pair)
            source = context['source_post_id']
            if context['greeting'] or source:
                conn.execute("""INSERT INTO community_messages(first_id,second_id,sender_id,text,created_at,request_id,card_type,card_id)
                    VALUES(?,?,?,?,?,?,?,?)""", (*pair, peer, context['greeting'], int(time.time()),
                                                 secrets.token_hex(16), 'post' if source else '', str(source) if source else ''))
        return {'ok': True, 'peer_id': peer}
    elif action in ('decline', 'cancel'):
        sender = peer if action == 'decline' else viewer
        conn.execute('DELETE FROM community_friends WHERE first_id=? AND second_id=? AND sender_id=? AND accepted=0',
                     (*pair, sender))
    elif action == 'remove':
        conn.execute('DELETE FROM community_friends WHERE first_id=? AND second_id=? AND accepted=1', pair)
    else:
        raise ValueError('好友操作无效。')
    return {'ok': True}


def save_member(viewer, body):
    if set(body) - {'nickname', 'gender', 'region', 'birthday', 'signature', 'avatar', 'cover'}:
        raise ValueError('个人资料包含无效字段。')
    profile = {}
    for field, label, maximum in (('nickname', '昵称', 24), ('region', '地区', 40), ('signature', '签名', 80)):
        if field not in body:
            continue
        value = body[field]
        if not isinstance(value, str) or len(value.strip()) > maximum:
            raise ValueError(f'{label}最多输入 {maximum} 个字符。')
        profile[field] = value.strip()
    if 'gender' in body:
        gender = body['gender']
        if gender not in ('', 'female', 'male', 'other'):
            raise ValueError('性别选项无效。')
        profile['gender'] = gender
    if 'birthday' in body:
        birthday = body['birthday']
        if birthday != '':
            try:
                value = date.fromisoformat(birthday)
                if birthday != value.isoformat() or not date(1900, 1, 1) <= value <= date.today():
                    raise ValueError()
            except (TypeError, ValueError):
                raise ValueError('请选择有效的生日。') from None
        profile['birthday'] = birthday
    images = {
        kind: normalize_photo(body[kind], size) if body[kind] is not None else None
        for kind, size in (('avatar', 512), ('cover', 1280)) if kind in body
    }
    with closing(auth.db()) as conn, conn:
        conn.execute('INSERT OR IGNORE INTO community_member_profiles(user_id) VALUES(?)', (viewer,))
        if profile:
            sql = ', '.join(f'{field}=?' for field in profile)
            conn.execute(f'UPDATE community_member_profiles SET {sql} WHERE user_id=?', (*profile.values(), viewer))
        if 'avatar' in images:
            conn.execute('UPDATE community_member_profiles SET avatar=?, avatar_revision=avatar_revision+1 WHERE user_id=?',
                         (images['avatar'], viewer))
        if 'cover' in images:
            conn.execute('UPDATE community_member_profiles SET cover=?, cover_revision=cover_revision+1 WHERE user_id=?',
                         (images['cover'], viewer))
    return {'ok': True}


def delete_comment(conn, post, value, viewer):
    comment_id = number(value)
    comment = conn.execute('SELECT author_id FROM community_comments WHERE post_id=? AND id=?',
                           (post['id'], comment_id)).fetchone()
    if comment:
        if viewer not in (post['author_id'], comment['author_id']):
            raise PermissionError('只能删除自己的评论或自己动态下的评论。')
        conn.execute('DELETE FROM community_comments WHERE post_id=? AND id=?', (post['id'], comment_id))
    total = conn.execute(f"""
        WITH hidden(user_id) AS ({HIDDEN_USERS})
        SELECT COUNT(*) FROM community_comments
        WHERE post_id=:post AND author_id NOT IN (SELECT user_id FROM hidden)
        """, {'post': post['id'], 'viewer': viewer}).fetchone()[0]
    return {'ok': True, 'comment_count': total}


def message_content(body):
    text = text_value(body, 1000, allow_empty=True)
    photo = normalize_photo(body['photo']) if body.get('photo') else None
    if not text and photo is None:
        raise ValueError('请输入消息或选择一张图片。')
    return text, photo


def write(path, body, user, request_id):
    from . import community_groups as groups
    if path == 'post':
        return publish(user, body, request_id)
    viewer = user['id']
    if path == 'member-settings':
        return save_member(viewer, body)
    with closing(auth.db()) as conn, conn:
        conn.execute('BEGIN IMMEDIATE')
        if path.startswith('studio/'):
            from . import community_studio
            return community_studio.write(conn, path.removeprefix('studio/'), body, user, request_id)
        if path.startswith('group-'):
            return groups.write(conn, path, body, viewer, request_id)
        if path in ('friend', 'block'):
            return update_relationship(conn, path, body, viewer)
        if path == 'activity-read':
            last = number(body.get('id'))
            if not conn.execute("""SELECT 1 FROM community_comments c JOIN community_posts p ON p.id=c.post_id
                WHERE c.id=? AND p.author_id=?""",(last,viewer)).fetchone():
                raise FileNotFoundError()
            conn.execute("""INSERT INTO community_comment_reads VALUES(?,?)
                ON CONFLICT(user_id) DO UPDATE SET last_id=MAX(last_id,excluded.last_id)""",(viewer,last))
            return {'ok':True}
        if path in ('delete', 'like', 'comment', 'delete-comment'):
            post = find_post(conn, body.get('post_id'))
            post_id = post['id']
            if path != 'delete':
                require_contact(conn, viewer, post['author_id'])
            if path == 'delete-comment':
                return delete_comment(conn, post, body.get('comment_id'), viewer)
            if path == 'delete':
                if post['author_id'] != viewer and not user['admin']:
                    raise PermissionError('只能删除自己发布的动态。')
                conn.execute('DELETE FROM community_posts WHERE id=?', (post_id,))
            elif path == 'like':
                liked = body.get('liked')
                if not isinstance(liked, bool):
                    raise ValueError('点赞状态无效。')
                if liked:
                    conn.execute('INSERT OR IGNORE INTO community_likes VALUES(?,?)', (post_id, viewer))
                else:
                    conn.execute('DELETE FROM community_likes WHERE post_id=? AND user_id=?', (post_id, viewer))
                tally = conn.execute(f"""
                    WITH hidden(user_id) AS ({HIDDEN_USERS})
                    SELECT COUNT(*) FROM community_likes
                    WHERE post_id=:post AND user_id NOT IN (SELECT user_id FROM hidden)
                    """, {'viewer': viewer, 'post': post_id}).fetchone()[0]
                return {'ok': True, 'likes': tally}
            else:
                conn.execute("""
                    INSERT INTO community_comments(post_id, author_id, text, created_at, request_id) VALUES(?,?,?,?,?)
                    ON CONFLICT(author_id, request_id) DO NOTHING
                    """, (post_id, viewer, text_value(body, 300), int(time.time()), request_key(request_id)))
            return {'ok': True}
        if path in ('send', 'read'):
            peer = find_user(conn, viewer, body.get('peer_id'))['id']
            require_contact(conn, viewer, peer)
            require_friend(conn, viewer, peer)
            first, second = sorted((viewer, peer))
            if path == 'send':
                request_key(request_id)
                previous = conn.execute('SELECT id, first_id, second_id FROM community_messages WHERE sender_id=? AND request_id=?',
                                        (viewer, request_id)).fetchone()
                if previous:
                    if (previous['first_id'], previous['second_id']) != (first, second):
                        raise ValueError('该请求编号已用于其他私聊。')
                    return {'id': previous['id']}
                text, photo = message_content(body)
                result = conn.execute("""
                    INSERT INTO community_messages(first_id, second_id, sender_id, text, photo, created_at, request_id)
                    VALUES(?,?,?,?,?,?,?) RETURNING id
                    """, (first, second, viewer, text, photo, int(time.time()), request_id)).fetchone()
                return {'id': result['id']}
            else:
                message_id = number(body.get('message_id'))
                if not conn.execute('SELECT 1 FROM community_messages WHERE first_id=? AND second_id=? AND id=?',
                                    (first, second, message_id)).fetchone():
                    raise FileNotFoundError()
                conn.execute("""
                    INSERT INTO community_reads VALUES(?,?,?)
                    ON CONFLICT(reader_id, peer_id) DO UPDATE SET message_id=MAX(message_id, excluded.message_id)
                    """, (viewer, peer, message_id))
            return {'ok': True}
    raise FileNotFoundError()
