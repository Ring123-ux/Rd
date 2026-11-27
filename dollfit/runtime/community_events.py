"""Theme challenges, group polls and RSVP events."""
from datetime import datetime, timezone
import json
import time
import uuid

from . import community as social, community_groups as groups, community_studio as studio


def record(conn, viewer, value):
    row = conn.execute('SELECT * FROM studio_events WHERE id=?', (studio.record_id(value),)).fetchone()
    if not row:
        raise FileNotFoundError()
    if row['group_id']:
        groups.member(conn, viewer, row['group_id'])
    social.require_contact(conn, viewer, row['creator_id'])
    return row


def view(conn, viewer, row):
    data = json.loads(row['data'])
    votes = conn.execute('SELECT choice,COUNT(*) AS count FROM studio_votes WHERE event_id=? GROUP BY choice', (row['id'],)).fetchall()
    totals = {item['choice']: item['count'] for item in votes}
    choice = conn.execute('SELECT choice FROM studio_votes WHERE event_id=? AND user_id=?', (row['id'], viewer)).fetchone()
    going = conn.execute('SELECT 1 FROM studio_rsvps WHERE event_id=? AND user_id=?', (row['id'], viewer)).fetchone()
    count = conn.execute('SELECT COUNT(*) FROM studio_rsvps WHERE event_id=?', (row['id'],)).fetchone()[0]
    entries = conn.execute('SELECT * FROM studio_event_entries WHERE event_id=? ORDER BY id DESC LIMIT 30', (row['id'],)).fetchall()
    submissions = [{'id': entry['id'], 'user': social.find_user(conn, viewer, entry['user_id'], allow_self=True),
                    'text': entry['text'], 'created_at': entry['created_at'],
                    'photo': f'/api/social/studio/event-photo/{row["id"]}/{entry["id"]}' if entry['photo'] else ''}
                   for entry in entries if not social.blocks(conn, viewer, entry['user_id'])]
    return {**data, 'entries': submissions, 'id': row['id'], 'group_id': row['group_id'], 'creator': social.find_user(conn, viewer, row['creator_id'], allow_self=True),
            'closed': bool(row['closed']) or data['deadline'] <= time.time(), 'mine': viewer == row['creator_id'],
            'choices': [{'text': text, 'votes': totals.get(i, 0), 'index': i} for i, text in enumerate(data['options'])],
            'choice': choice[0] if choice else None, 'going': bool(going), 'participants': count}


def read(conn, path, user, query):
    kind, _, value = path.partition('/')
    viewer = user['id']
    if kind == 'event-photo':
        eid, _, entry_id = value.partition('/')
        record(conn, viewer, eid)
        entry = conn.execute('SELECT * FROM studio_event_entries WHERE event_id=? AND id=?', (eid, social.number(entry_id))).fetchone()
        if not entry or not entry['photo'] or social.blocks(conn, viewer, entry['user_id']):
            raise FileNotFoundError()
        return entry['photo']
    if kind == 'event':
        return view(conn, viewer, record(conn, viewer, value))
    rows = conn.execute('SELECT * FROM studio_events ORDER BY created_at DESC LIMIT 200').fetchall()
    result = []
    for row in rows:
        if query.get('group_id') and row['group_id'] != query['group_id']:
            continue
        try:
            record(conn, viewer, row['id'])
        except (FileNotFoundError, PermissionError):
            continue
        result.append(view(conn, viewer, row))
    return {'events': result[:100]}


def write(conn, path, body, user, request_id):
    viewer = user['id']
    if path == 'event-create':
        social.request_key(request_id)
        previous = conn.execute('SELECT * FROM studio_events WHERE creator_id=? AND request_id=?', (viewer, request_id)).fetchone()
        if previous:
            return view(conn, viewer, record(conn, viewer, previous['id']))
        group_id = body.get('group_id') or None
        if group_id:
            groups.member(conn, viewer, group_id)
        kind = body.get('kind')
        if kind not in ('theme', 'poll', 'meetup', 'progress'):
            raise ValueError('活动类型无效。')
        options = body.get('options', [])
        if not isinstance(options, list) or len(options) > 6 or (kind == 'poll' and len(options) < 2):
            raise ValueError('投票请填写 2～6 个选项。')
        if any(not isinstance(option, str) or not 1 <= len(option.strip()) <= 60 for option in options):
            raise ValueError('投票选项最多 60 字。')
        try:
            raw = body.get('deadline', '')
            if not isinstance(raw, str):
                raise ValueError()
            if len(raw) == 10:
                raw += 'T15:59:59+00:00'
            moment = datetime.fromisoformat(raw)
            deadline = moment.replace(tzinfo=moment.tzinfo or timezone.utc).timestamp()
        except (ValueError, TypeError):
            raise ValueError('请选择截止日期。') from None
        if deadline <= time.time():
            raise ValueError('截止日期须晚于现在。')
        data = {'title': studio.text(body, 'title', 80, True), 'description': studio.text(body, 'description', 1500),
                'location': studio.text(body, 'location', 120), 'kind': kind, 'options': [v.strip() for v in options],
                'deadline': deadline, 'date': body['deadline']}
        eid = uuid.uuid4().hex
        conn.execute('INSERT INTO studio_events VALUES(?,?,?,?,0,?,?)',
                     (eid, viewer, group_id, studio.encoded(data), int(time.time()), request_id))
        return view(conn, viewer, record(conn, viewer, eid))
    row = record(conn, viewer, body.get('id'))
    data = view(conn, viewer, row)
    if path == 'event-close':
        if row['creator_id'] != viewer:
            raise PermissionError('活动发起人可以结束活动。')
        conn.execute('UPDATE studio_events SET closed=1 WHERE id=?', (row['id'],))
        return {'ok': True}
    if data['closed']:
        raise ValueError('活动已结束。')
    if path == 'event-submit':
        social.request_key(request_id)
        text = studio.text(body, 'text', 1000)
        photo = social.normalize_photo(body['photo']) if body.get('photo') else None
        if not text and not photo:
            raise ValueError('写点交流内容，或添加一张作品照片。')
        conn.execute('''INSERT INTO studio_event_entries(event_id,user_id,text,photo,created_at,request_id)
                        VALUES(?,?,?,?,?,?) ON CONFLICT(user_id,request_id) DO NOTHING''',
                     (row['id'], viewer, text, photo, int(time.time()), request_id))
    elif path == 'rsvp':
        if studio.flag(body, 'going'):
            conn.execute('INSERT OR IGNORE INTO studio_rsvps VALUES(?,?)', (row['id'], viewer))
        else:
            conn.execute('DELETE FROM studio_rsvps WHERE event_id=? AND user_id=?', (row['id'], viewer))
    elif path == 'vote':
        choice = body.get('choice')
        if data['kind'] != 'poll' or type(choice) is not int or not 0 <= choice < len(data['options']):
            raise ValueError('请选择有效的投票选项。')
        conn.execute('INSERT INTO studio_votes VALUES(?,?,?) ON CONFLICT(event_id,user_id) DO UPDATE SET choice=excluded.choice',
                     (row['id'], viewer, choice))
    else:
        raise FileNotFoundError()
    return view(conn, viewer, record(conn, viewer, row['id']))
