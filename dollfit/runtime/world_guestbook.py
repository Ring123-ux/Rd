"""Account-owned visit notes and a cross-device read cursor."""
import time

from . import community as social


def init(conn):
    conn.executescript('''
        CREATE TABLE IF NOT EXISTS world_guestbook (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            owner_id TEXT NOT NULL REFERENCES world_homes(owner_id),
            visitor_id TEXT NOT NULL REFERENCES users(id),
            text TEXT NOT NULL,
            created_at INTEGER NOT NULL,
            request_id TEXT NOT NULL,
            UNIQUE(visitor_id,request_id)
        );
        CREATE INDEX IF NOT EXISTS world_guestbook_owner ON world_guestbook(owner_id,id);
        CREATE TABLE IF NOT EXISTS world_guestbook_reads(
            owner_id TEXT PRIMARY KEY REFERENCES users(id),
            last_id INTEGER NOT NULL
        );
    ''')


def unread(conn, viewer):
    return conn.execute(f"""WITH blocked(user_id) AS ({social.HIDDEN_USERS})
        SELECT COUNT(*) FROM world_guestbook g
        WHERE g.owner_id=:viewer AND g.visitor_id NOT IN (SELECT user_id FROM blocked)
        AND g.id>COALESCE((SELECT last_id FROM world_guestbook_reads WHERE owner_id=:viewer),0)""",
                        {'viewer':viewer}).fetchone()[0]


def inbox(conn, viewer, before):
    rows = conn.execute(f"""WITH blocked(user_id) AS ({social.HIDDEN_USERS})
        SELECT g.id,g.visitor_id,g.text,g.created_at,COALESCE(NULLIF(m.nickname,''),u.name) AS visitor
        FROM world_guestbook g JOIN users u ON u.id=g.visitor_id
        LEFT JOIN community_member_profiles m ON m.user_id=g.visitor_id
        WHERE g.owner_id=:viewer AND g.visitor_id NOT IN (SELECT user_id FROM blocked)
        AND g.id<:before ORDER BY g.id DESC LIMIT 41""", {'viewer':viewer,'before':before}).fetchall()
    return {'notes':[dict(row) for row in rows[:40]],'next':rows[39]['id'] if len(rows)>40 else None,
            'unread':unread(conn,viewer)}


def leave(conn, visitor, owner, note, request_id):
    key = social.request_key(request_id)
    prior = conn.execute('SELECT id,owner_id,text FROM world_guestbook WHERE visitor_id=? AND request_id=?',
                         (visitor,key)).fetchone()
    if prior:
        if prior['owner_id'] != owner or prior['text'] != note:
            raise ValueError('此留言请求已用于不同内容。')
        return {'id':prior['id']}
    row = conn.execute("""INSERT INTO world_guestbook(owner_id,visitor_id,text,created_at,request_id)
        VALUES(?,?,?,?,?) RETURNING id""",(owner,visitor,note,int(time.time()),key)).fetchone()
    return {'id':row['id']}


def mark_read(conn, viewer, last):
    if not conn.execute('SELECT 1 FROM world_guestbook WHERE owner_id=? AND id=?',(viewer,last)).fetchone():
        raise FileNotFoundError()
    conn.execute("""INSERT INTO world_guestbook_reads VALUES(?,?)
        ON CONFLICT(owner_id) DO UPDATE SET last_id=MAX(last_id,excluded.last_id)""",(viewer,last))
    return {'ok':True}
