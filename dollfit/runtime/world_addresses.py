"""Rental addresses are independent of account-owned homes and their contents."""
import json
import secrets
import time

from . import community as social, world_town as town

LOT_COUNT = len(town.DATA['lots'])
REQUEST_LIFETIME = 3 * 86400


def init(conn):
    conn.executescript('''
        CREATE TABLE IF NOT EXISTS world_addresses (
            owner_id TEXT PRIMARY KEY REFERENCES world_homes(owner_id),
            neighborhood INTEGER NOT NULL,
            lot INTEGER NOT NULL,
            UNIQUE(neighborhood,lot)
        );
        CREATE TABLE IF NOT EXISTS world_address_requests (
            id TEXT PRIMARY KEY, sender TEXT NOT NULL REFERENCES users(id),
            recipient TEXT NOT NULL REFERENCES users(id), kind TEXT NOT NULL,
            details TEXT NOT NULL, status TEXT NOT NULL,
            expires INTEGER NOT NULL, request_key TEXT NOT NULL,
            UNIQUE(sender,request_key)
        );
        CREATE INDEX IF NOT EXISTS world_address_incoming ON world_address_requests(recipient,status,expires);
        CREATE INDEX IF NOT EXISTS world_address_outgoing ON world_address_requests(sender,status,expires);
        CREATE TABLE IF NOT EXISTS world_address_moves (
            owner_id TEXT NOT NULL REFERENCES users(id), request_key TEXT NOT NULL,
            PRIMARY KEY(owner_id,request_key)
        );
    ''')
    # The previous scheme had exactly twelve sequential lots per neighborhood.
    conn.execute('''INSERT OR IGNORE INTO world_addresses(owner_id,neighborhood,lot)
                    SELECT h.owner_id,(h.id-1)/12,(h.id-1)%12 FROM world_homes h
                    WHERE NOT EXISTS(SELECT 1 FROM world_addresses a WHERE a.owner_id=h.owner_id)''')


    # A resident who already moved can occupy an old address. Keep their
    # assignment and give only the unassigned home the next available lot.
    missing = conn.execute("""SELECT h.owner_id FROM world_homes h WHERE NOT EXISTS
        (SELECT 1 FROM world_addresses a WHERE a.owner_id=h.owner_id) ORDER BY h.id""").fetchall()
    for row in missing:
        enroll(conn, row['owner_id'])


def address(conn, owner):
    row = conn.execute('SELECT neighborhood,lot FROM world_addresses WHERE owner_id=?', (owner,)).fetchone()
    return dict(row) if row else None


def choices(conn, neighborhood):
    occupied = {row['lot'] for row in conn.execute(
        'SELECT lot FROM world_addresses WHERE neighborhood=?', (neighborhood,))}
    return [lot for lot in range(LOT_COUNT) if lot not in occupied]


def districts(conn):
    return max(1, 1 + conn.execute('SELECT COALESCE(MAX(neighborhood),0) FROM world_addresses').fetchone()[0])


def assign(conn, owner, neighborhood, lot):
    conn.execute('''INSERT INTO world_addresses VALUES(?,?,?)
        ON CONFLICT(owner_id) DO UPDATE SET neighborhood=excluded.neighborhood,lot=excluded.lot''',
                 (owner, neighborhood, lot))


def enroll(conn, owner):
    old = address(conn, owner)
    if old:
        return old
    conn.execute('INSERT OR IGNORE INTO world_homes(owner_id,title) VALUES(?,?)', (owner, '我的小衣之家'))
    for neighborhood in range(districts(conn) + 1):
        available = choices(conn, neighborhood)
        if available:
            assign(conn, owner, neighborhood, available[0])
            return {'neighborhood': neighborhood, 'lot': available[0]}


def list_for(conn, owner, neighborhood):
    if not 0 <= neighborhood < districts(conn):
        raise ValueError('这个街区尚未开放。')
    entries = conn.execute('''SELECT * FROM world_address_requests
        WHERE sender=? OR recipient=? ORDER BY rowid DESC LIMIT 60''', (owner, owner)).fetchall()
    requests = []
    timestamp = int(time.time())
    for row in entries:
        peer = row['sender'] if row['recipient'] == owner else row['recipient']
        if social.blocks(conn, owner, peer):
            continue
        person = social.find_user(conn, owner, peer)
        status = 'expired' if row['status'] == 'pending' and row['expires'] < timestamp else row['status']
        requests.append({'id': row['id'], 'kind': row['kind'], 'status': status,
                         'incoming': row['recipient'] == owner, 'name': person['display_name'],
                         'expires': row['expires'], **json.loads(row['details'])})
    return {
        'home': address(conn, owner), 'neighborhood': neighborhood, 'neighborhoods': districts(conn),
        'vacancies': choices(conn, neighborhood), 'requests': requests,
        'friends': [{'id': p['id'], 'name': p['display_name'], 'home': address(conn, p['id'])}
                    for p in social.contacts(conn, owner)['friends']],
    }


def destination(conn, neighborhood, lot, random=False):
    if type(neighborhood) is not int or not 0 <= neighborhood < districts(conn):
        raise ValueError('请选择已开放的街区。')
    available = choices(conn, neighborhood)
    if random:
        if not available:
            raise ValueError('这个街区暂时没有空房。')
        return neighborhood, secrets.choice(available)
    if type(lot) is not int or lot not in available:
        raise ValueError('这栋房子已不可入住，请重新选择。')
    return neighborhood, lot


def require_friend(conn, sender, other):
    friend = social.friendship(conn, sender, other)
    if sender == other or social.blocks(conn, sender, other) or not friend or not friend['accepted']:
        raise PermissionError('邀请和换房仅限已添加的好友。')


def move(conn, owner, value):
    conn.execute('INSERT OR IGNORE INTO world_homes(owner_id,title) VALUES(?,?)', (owner, '我的小衣之家'))
    assign(conn, owner, *value)
    conn.execute('DELETE FROM world_street_return WHERE user_id=? AND neighborhood=?', (owner, value[0]))


def write(conn, action, owner, body, request_key):
    original = address(conn, owner)
    if action == 'housing-move':
        if not original:
            raise ValueError('请先领取自己的小家。')
        key = social.request_key(request_key)
        if conn.execute('SELECT 1 FROM world_address_moves WHERE owner_id=? AND request_key=?',
                        (owner, key)).fetchone():
            return {'home': original}
        value = destination(conn, body.get('neighborhood'), body.get('lot'), body.get('random') is True)
        move(conn, owner, value)
        conn.execute('INSERT INTO world_address_moves VALUES(?,?)', (owner, key))
        return {'home': address(conn, owner)}
    if action in ('housing-invite', 'housing-swap'):
        if not original:
            raise ValueError('请先领取自己的小家。')
        key = social.request_key(request_key)
        previous = conn.execute('SELECT id FROM world_address_requests WHERE sender=? AND request_key=?',
                                (owner, key)).fetchone()
        if previous:
            return {'id': previous['id']}
        other = social.find_user(conn, owner, body.get('peer_id'))['id']
        require_friend(conn, owner, other)
        target = address(conn, other)
        kind = 'invite' if action == 'housing-invite' else 'swap'
        details = {'sender_home': original, 'recipient_home': target}
        if kind == 'invite':
            neighborhood, lot = destination(conn, original['neighborhood'], body.get('lot'))
            details['destination'] = {'neighborhood': neighborhood, 'lot': lot}
        elif not target:
            raise ValueError('好友领取小家后才能互换。')
        key_id = secrets.token_hex(16)
        conn.execute('INSERT INTO world_address_requests VALUES(?,?,?,?,?,?,?,?)',
                     (key_id, owner, other, kind, json.dumps(details), 'pending', int(time.time()) + REQUEST_LIFETIME, key))
        return {'id': key_id}
    if action != 'housing-answer':
        raise FileNotFoundError()
    row = conn.execute('SELECT * FROM world_address_requests WHERE id=? AND (sender=? OR recipient=?)',
                       (body.get('id'), owner, owner)).fetchone()
    if not row:
        raise FileNotFoundError()
    decision = body.get('decision')
    if decision == 'cancel' and owner == row['sender']:
        result = 'cancelled'
    elif decision == 'decline' and owner == row['recipient']:
        result = 'declined'
    elif decision == 'accept' and owner == row['recipient']:
        result = 'accepted'
    else:
        raise PermissionError('只有接收人可以接受或拒绝申请。')
    if row['status'] != 'pending':
        if row['status'] == result:
            return {'status': result, 'home': address(conn, owner)}
        raise ValueError('这条申请已经处理。')
    if row['expires'] < time.time():
        raise ValueError('这条申请已过期。')
    if result == 'accepted':
        sender, recipient = row['sender'], row['recipient']
        require_friend(conn, sender, recipient)
        details = json.loads(row['details'])
        first, second = address(conn, sender), address(conn, recipient)
        if first != details['sender_home'] or second != details['recipient_home']:
            raise ValueError('双方地址已有变化，请重新发起申请。')
        if row['kind'] == 'invite':
            target = details['destination']
            move(conn, recipient, destination(conn, target['neighborhood'], target['lot']))
        else:
            conn.execute('DELETE FROM world_addresses WHERE owner_id IN (?,?)', (sender, recipient))
            move(conn, sender, (second['neighborhood'], second['lot']))
            move(conn, recipient, (first['neighborhood'], first['lot']))
    conn.execute('UPDATE world_address_requests SET status=? WHERE id=?', (result, row['id']))
    return {'status': result, 'home': address(conn, owner)}
