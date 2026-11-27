"""Membership-scoped small group conversations using the account database."""

import time
import uuid

from . import community as social

MAX_MEMBERS = 50


def init(conn):
    conn.executescript("""
        CREATE TABLE IF NOT EXISTS community_groups(
            id TEXT PRIMARY KEY, title TEXT NOT NULL,
            owner_id TEXT NOT NULL REFERENCES users(id),
            creator_id TEXT NOT NULL REFERENCES users(id),
            created_at INTEGER NOT NULL, request_id TEXT NOT NULL,
            UNIQUE(creator_id, request_id)
        );
        CREATE TABLE IF NOT EXISTS community_group_members(
            group_id TEXT NOT NULL REFERENCES community_groups(id) ON DELETE CASCADE,
            user_id TEXT NOT NULL REFERENCES users(id),
            joined_after INTEGER NOT NULL DEFAULT 0,
            read_id INTEGER NOT NULL DEFAULT 0,
            PRIMARY KEY(group_id, user_id)
        );
        CREATE INDEX IF NOT EXISTS community_group_members_user
            ON community_group_members(user_id, group_id);
        CREATE TABLE IF NOT EXISTS community_group_messages(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            group_id TEXT NOT NULL REFERENCES community_groups(id) ON DELETE CASCADE,
            sender_id TEXT NOT NULL REFERENCES users(id),
            text TEXT NOT NULL, photo BLOB,
            created_at INTEGER NOT NULL, request_id TEXT NOT NULL,
            UNIQUE(sender_id, request_id)
        );
        CREATE INDEX IF NOT EXISTS community_group_messages_group
            ON community_group_messages(group_id, id);
    """)


def member(conn, viewer, group_id):
    record = conn.execute("""
        SELECT g.*, m.joined_after, m.read_id FROM community_groups g
        JOIN community_group_members m ON m.group_id=g.id
        WHERE g.id=? AND m.user_id=?
    """, (group_id, viewer)).fetchone()
    if not record:
        raise FileNotFoundError()
    return record


def describe(conn, viewer, group_id):
    group = member(conn, viewer, group_id)
    rows = conn.execute('SELECT user_id FROM community_group_members WHERE group_id=? ORDER BY user_id',
                        (group_id,)).fetchall()
    return {'id': group_id, 'title': group['title'], 'owner_id': group['owner_id'],
            'members': [social.find_user(conn, viewer, row['user_id'], allow_self=True) for row in rows],
            'member_limit': MAX_MEMBERS}


def invite(conn, viewer, group_id, values):
    member(conn, viewer, group_id)
    if not isinstance(values, list) or not values or len(values) > MAX_MEMBERS - 1:
        raise ValueError('请选择要邀请的好友。')
    peers = {social.find_user(conn, viewer, value)['id'] for value in values}
    existing = {row[0] for row in conn.execute(
        'SELECT user_id FROM community_group_members WHERE group_id=?', (group_id,))}
    peers -= existing
    if len(existing) + len(peers) > MAX_MEMBERS:
        raise ValueError(f'小群最多 {MAX_MEMBERS} 人。')
    for peer in peers:
        social.require_contact(conn, viewer, peer)
        relationship = social.friendship(conn, viewer, peer)
        if not relationship or not relationship['accepted']:
            raise PermissionError('请先添加对方为好友，再邀请进群。')
    cursor = conn.execute('SELECT COALESCE(MAX(id),0) FROM community_group_messages WHERE group_id=?',
                          (group_id,)).fetchone()[0]
    conn.executemany('INSERT INTO community_group_members VALUES(?,?,?,?)',
                     [(group_id, peer, cursor, cursor) for peer in peers])
    return describe(conn, viewer, group_id)


def title(body):
    value = body.get('title', '')
    if not isinstance(value, str) or not 1 <= len(value.strip()) <= 30:
        raise ValueError('群名称须为 1～30 个字符。')
    return value.strip()


def list_groups(conn, viewer):
    rows = conn.execute('SELECT group_id FROM community_group_members WHERE user_id=?', (viewer,)).fetchall()
    result = []
    for row in rows:
        group = member(conn, viewer, row['group_id'])
        latest = conn.execute(f"""
            SELECT id, text, created_at FROM community_group_messages
            WHERE group_id=:group AND id>:joined AND sender_id NOT IN ({social.HIDDEN_USERS})
            ORDER BY id DESC LIMIT 1
        """, {'group': group['id'], 'joined': group['joined_after'], 'viewer': viewer}).fetchone()
        unread = conn.execute(f"""
            SELECT COUNT(*) FROM community_group_messages WHERE group_id=:group
                AND id>:cursor AND sender_id<>:viewer AND sender_id NOT IN ({social.HIDDEN_USERS})
        """, {'group': group['id'], 'cursor': max(group['read_id'], group['joined_after']), 'viewer': viewer}).fetchone()[0]
        count = conn.execute('SELECT COUNT(*) FROM community_group_members WHERE group_id=?', (group['id'],)).fetchone()[0]
        result.append({'id': group['id'], 'title': group['title'], 'member_count': count,
                       'text': latest['text'] or '[图片]' if latest else '开始群聊吧',
                       'created_at': latest['created_at'] if latest else group['created_at'], 'unread': unread})
    return {'groups': sorted(result, key=lambda item: (item['created_at'], item['id']), reverse=True)}


def messages(conn, viewer, group_id, query):
    group = member(conn, viewer, group_id)
    after, before = query.get('after'), query.get('before')
    if after and before:
        raise ValueError('消息范围无效。')
    params = {'group': group_id, 'viewer': viewer, 'joined': group['joined_after'],
              'cursor': social.number(after or before, default=social.LAST_ID), 'limit': social.MESSAGES + 1}
    comparison, order = ('>', 'ASC') if after else ('<', 'DESC')
    rows = conn.execute(f"""
        SELECT id, sender_id, text, created_at, photo IS NOT NULL AS has_photo
        FROM community_group_messages WHERE group_id=:group AND id>:joined AND id{comparison}:cursor
            AND sender_id NOT IN ({social.HIDDEN_USERS}) ORDER BY id {order} LIMIT :limit
    """, params).fetchall()
    page = rows[:social.MESSAGES] if after else reversed(rows[:social.MESSAGES])
    items = []
    for row in page:
        items.append({**social.message_data(row, viewer),
                      'sender': social.find_user(conn, viewer, row['sender_id'], allow_self=True),
                      'photo': f'/api/social/group-photo/{group_id}/{row["id"]}' if row['has_photo'] else ''})
    return {'group': {'id': group_id, 'title': group['title']}, 'messages': items, 'more': len(rows) > social.MESSAGES}


def photo(conn, viewer, group_id, value):
    group = member(conn, viewer, group_id)
    row = conn.execute('SELECT sender_id, photo FROM community_group_messages WHERE group_id=? AND id=? AND id>?',
                        (group_id, social.number(value), group['joined_after'])).fetchone()
    if not row or row['photo'] is None or social.blocks(conn, viewer, row['sender_id']):
        raise FileNotFoundError()
    return row['photo']


def write(conn, path, body, viewer, request_id):
    if path == 'group-create':
        social.request_key(request_id)
        previous = conn.execute('SELECT id FROM community_groups WHERE creator_id=? AND request_id=?',
                                (viewer, request_id)).fetchone()
        if previous:
            return describe(conn, viewer, previous['id'])
        group_id = uuid.uuid4().hex
        conn.execute('INSERT INTO community_groups VALUES(?,?,?,?,?,?)',
                     (group_id, title(body), viewer, viewer, int(time.time()), request_id))
        conn.execute('INSERT INTO community_group_members VALUES(?,?,0,0)', (group_id, viewer))
        return invite(conn, viewer, group_id, body.get('member_ids'))
    group_id = body.get('group_id')
    group = member(conn, viewer, group_id)
    if path == 'group-invite':
        return invite(conn, viewer, group_id, body.get('member_ids'))
    if path == 'group-send':
        social.request_key(request_id)
        previous = conn.execute('SELECT id, group_id FROM community_group_messages WHERE sender_id=? AND request_id=?',
                                (viewer, request_id)).fetchone()
        if previous:
            if previous['group_id'] != group_id:
                raise ValueError('该请求编号已用于其他群聊。')
            return {'id': previous['id']}
        text, image = social.message_content(body)
        row = conn.execute('INSERT INTO community_group_messages(group_id,sender_id,text,photo,created_at,request_id) VALUES(?,?,?,?,?,?) RETURNING id',
                            (group_id, viewer, text, image, int(time.time()), request_id)).fetchone()
        return {'id': row['id']}
    if path == 'group-read':
        message_id = social.number(body.get('message_id'))
        if not conn.execute(f'SELECT 1 FROM community_group_messages WHERE group_id=:group AND id=:id AND id>:joined AND sender_id NOT IN ({social.HIDDEN_USERS})',
                             {'group': group_id, 'id': message_id, 'joined': group['joined_after'], 'viewer': viewer}).fetchone():
            raise FileNotFoundError()
        conn.execute('UPDATE community_group_members SET read_id=MAX(read_id,?) WHERE group_id=? AND user_id=?',
                     (message_id, group_id, viewer))
    elif path == 'group-settings':
        if group['owner_id'] != viewer:
            raise PermissionError('群主可以修改群名称。')
        conn.execute('UPDATE community_groups SET title=? WHERE id=?', (title(body), group_id))
    elif path == 'group-leave':
        conn.execute('DELETE FROM community_group_members WHERE group_id=? AND user_id=?', (group_id, viewer))
        successor = conn.execute('SELECT user_id FROM community_group_members WHERE group_id=? ORDER BY joined_after,user_id LIMIT 1', (group_id,)).fetchone()
        if not successor:
            conn.execute('DELETE FROM community_groups WHERE id=?', (group_id,))
        elif group['owner_id'] == viewer:
            conn.execute('UPDATE community_groups SET owner_id=? WHERE id=?', (successor[0], group_id))
    else:
        raise FileNotFoundError()
    return {'ok': True}
