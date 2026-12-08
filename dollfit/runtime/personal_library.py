"""Own-account saves and browsing history for visible posts and listed products."""
from contextlib import closing
import time

from . import auth, catalog, community

COLLECTIONS = ('saved', 'history')
KINDS = ('product', 'post')
PAGE_SIZE = 24


def init():
    with closing(auth.db()) as conn, conn:
        conn.executescript('''
            CREATE TABLE IF NOT EXISTS personal_library (
                user_id TEXT NOT NULL REFERENCES users(id),
                collection TEXT NOT NULL CHECK(collection IN ('saved','history')),
                kind TEXT NOT NULL CHECK(kind IN ('post','product')),
                item_id TEXT NOT NULL,
                updated REAL NOT NULL,
                PRIMARY KEY(user_id,collection,kind,item_id)
            );
            CREATE INDEX IF NOT EXISTS personal_library_page
                ON personal_library(user_id,collection,kind,updated DESC,item_id DESC);
        ''')


def item_key(kind, value):
    if kind == 'product':
        return catalog.identifier(value)
    return str(community.number(value))


def item(conn, user, kind, identifier):
    if kind == 'post':
        post = community.visible_post(conn, user, identifier)
        return {'id': identifier, 'title': post['text'] or '图片动态',
                'subtitle': post['author']['display_name'], 'author_id': post['author']['id'],
                'cover': next(iter(post['photos']), '')}
    product = catalog.product_view(conn, catalog.public_product(conn, identifier))
    return {'id': identifier, 'title': product['title'], 'subtitle': product['seller']['name'],
            'cover': next((row['url'] for row in product['images']), '')}


def read(user, query):
    kind, collection = query.get('kind'), query.get('collection', 'saved')
    if kind not in KINDS or collection not in COLLECTIONS:
        raise ValueError('列表类型无效。')
    with closing(auth.db()) as conn:
        conn.execute('BEGIN')
        if query.get('id') is not None:
            identifier = item_key(kind, query['id'])
            row = conn.execute('SELECT 1 FROM personal_library WHERE user_id=? AND collection=? AND kind=? AND item_id=?',
                               (user['id'], collection, kind, identifier)).fetchone()
            return {'saved': bool(row)}
        offset = catalog.query_number(query, 'offset', 1000000, '列表位置') or 0
        entries = conn.execute('''SELECT item_id,updated FROM personal_library
            WHERE user_id=? AND collection=? AND kind=? ORDER BY updated DESC,item_id DESC LIMIT ? OFFSET ?''',
                               (user['id'], collection, kind, PAGE_SIZE + 1, offset)).fetchall()
        rows = []
        for entry in entries[:PAGE_SIZE]:
            key = entry['item_id']
            try:
                current = item(conn, user, kind, key)
            except (FileNotFoundError, PermissionError):
                current = {'id': key, 'title': '内容已不可用', 'unavailable': True}
            rows.append({**current, 'updated': entry['updated']})
        return {'rows': rows, 'next': offset + PAGE_SIZE if len(entries) > PAGE_SIZE else None}


def write(action, user, body):
    kind = body.get('kind')
    if kind not in KINDS:
        raise ValueError('内容类型无效。')
    with closing(auth.db()) as conn, conn:
        conn.execute('BEGIN IMMEDIATE')
        if action == 'clear':
            conn.execute("DELETE FROM personal_library WHERE user_id=? AND collection='history' AND kind=?",
                         (user['id'], kind))
            return {'ok': True}
        identifier = item_key(kind, body.get('id'))
        entry = (user['id'], 'history' if action == 'visit' else 'saved', kind, identifier)
        if action == 'save' and body.get('saved') is False:
            conn.execute('DELETE FROM personal_library WHERE user_id=? AND collection=? AND kind=? AND item_id=?', entry)
            return {'saved': False}
        if action == 'save' and body.get('saved') is True:
            item(conn, user, kind, identifier)
            conn.execute('INSERT OR IGNORE INTO personal_library VALUES(?,?,?,?,?)', (*entry, time.time()))
            return {'saved': True}
        if action == 'visit':
            item(conn, user, kind, identifier)
            conn.execute('''INSERT INTO personal_library VALUES(?,?,?,?,?)
                ON CONFLICT(user_id,collection,kind,item_id) DO UPDATE SET updated=excluded.updated''', (*entry, time.time()))
            return {'ok': True}
        raise ValueError('操作无效。')
