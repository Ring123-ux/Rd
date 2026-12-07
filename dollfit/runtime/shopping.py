"""Account-owned carts and shop conversations, independent of social messages."""
from contextlib import closing
import time
from uuid import uuid4

from . import auth, catalog, community


def init():
    with closing(auth.db()) as conn, conn:
        conn.executescript('''
            CREATE TABLE IF NOT EXISTS shopping_cart (
                buyer TEXT NOT NULL REFERENCES users(id), product TEXT NOT NULL, variant TEXT NOT NULL,
                title TEXT NOT NULL, label TEXT NOT NULL, quantity INTEGER NOT NULL, price INTEGER NOT NULL,
                updated REAL NOT NULL, PRIMARY KEY(buyer,product,variant)
            );
            CREATE TABLE IF NOT EXISTS shopping_cart_add (
                buyer TEXT NOT NULL REFERENCES users(id), request_key TEXT NOT NULL, created REAL NOT NULL,
                PRIMARY KEY(buyer,request_key)
            );
            CREATE TABLE IF NOT EXISTS shopping_threads (
                id TEXT PRIMARY KEY, buyer TEXT NOT NULL REFERENCES users(id),
                seller TEXT NOT NULL REFERENCES catalog_sellers(user_id), UNIQUE(buyer,seller)
            );
            CREATE INDEX IF NOT EXISTS shopping_threads_seller ON shopping_threads(seller);
            CREATE TABLE IF NOT EXISTS shopping_messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT, thread_id TEXT NOT NULL REFERENCES shopping_threads(id),
                sender TEXT NOT NULL REFERENCES users(id), request_key TEXT NOT NULL, text TEXT NOT NULL,
                product TEXT NOT NULL DEFAULT '', variant TEXT NOT NULL DEFAULT '',
                title TEXT NOT NULL DEFAULT '', label TEXT NOT NULL DEFAULT '',
                created REAL NOT NULL, read INTEGER NOT NULL DEFAULT 0,
                UNIQUE(thread_id,sender,request_key)
            );
            CREATE INDEX IF NOT EXISTS shopping_messages_thread ON shopping_messages(thread_id,id DESC);
        ''')


def listed_variant(conn, product, variant):
    item = catalog.public_product(conn, product)
    value = conn.execute('SELECT * FROM catalog_variants WHERE product_id=? AND id=?', (product, variant)).fetchone()
    if not value:
        raise FileNotFoundError()
    return item, value


def cover(conn, product):
    photo = conn.execute('SELECT id FROM catalog_images WHERE product_id=? ORDER BY position LIMIT 1', (product,)).fetchone()
    return '/api/catalog/photo/' + photo['id'] if photo else ''


def cart(conn, buyer):
    rows = []
    for row in conn.execute('SELECT * FROM shopping_cart WHERE buyer=? ORDER BY updated DESC', (buyer,)):
        item = {key: row[key] for key in ('product', 'variant', 'title', 'label', 'quantity')}
        seller = conn.execute('SELECT seller_id FROM catalog_products WHERE id=?', (item['product'],)).fetchone()
        item.update(seller=catalog.seller_name(conn, seller['seller_id']) if seller else {'id': '', 'name': '原店铺'},
                    price_fen=row['price'], price_changed=False, stock=0, image='', status='unavailable')
        try:
            product, variant = listed_variant(conn, item['product'], item['variant'])
        except FileNotFoundError:
            pass
        else:
            item.update(title=product['title'], label=variant['label'], stock=variant['stock'],
                        image=cover(conn, item['product']), price_fen=variant['price_fen'],
                        price_changed=row['price'] != variant['price_fen'],
                        status='available' if row['quantity'] <= variant['stock'] else 'short')
        rows.append(item)
    return {'rows': rows}


def thread_access(conn, user, thread_id):
    row = conn.execute('SELECT * FROM shopping_threads WHERE id=?', (catalog.identifier(thread_id),)).fetchone()
    if not row or (row['buyer'] != user['id'] and
                   (row['seller'] != user['id'] or not catalog.seller_active(conn, user))):
        raise FileNotFoundError()
    return row


def thread_label(conn, thread, user):
    if thread['buyer'] == user['id']:
        return catalog.seller_name(conn, thread['seller'])['name']
    buyer = thread['buyer']
    return community.find_user(conn, buyer, buyer, allow_self=True)['display_name']


def threads(conn, user):
    uid = user['id']
    seller = uid if catalog.seller_active(conn, user) else ''
    rows = conn.execute('''
        SELECT t.*, MAX(m.id) AS last_id,
               SUM(CASE WHEN m.sender<>? AND m.read=0 THEN 1 ELSE 0 END) AS unread
        FROM shopping_threads t LEFT JOIN shopping_messages m ON m.thread_id=t.id
        WHERE t.buyer=? OR t.seller=? GROUP BY t.id ORDER BY last_id DESC
        ''', (uid, uid, seller)).fetchall()
    unread = sum(r['unread'] for r in rows)
    result = []
    for row in rows:
        if row['last_id'] is None:
            continue
        message = conn.execute('SELECT text,title,created FROM shopping_messages WHERE id=?', (row['last_id'],)).fetchone()
        result.append({'id': row['id'], 'name': thread_label(conn, row, user),
                       'store': catalog.seller_name(conn, row['seller'])['name'],
                       'seller_view': row['seller'] == uid, 'unread': row['unread'],
                       'snippet': message['text'] or message['title'], 'created': message['created']})
    return {'rows': result, 'unread': unread}


def thread_messages(conn, user, thread, before):
    rows = conn.execute('''SELECT * FROM shopping_messages WHERE thread_id=? AND id<?
                          ORDER BY id DESC LIMIT 41''', (thread['id'], before)).fetchall()
    result = []
    for row in reversed(rows[:40]):
        message = {'id': row['id'], 'mine': row['sender'] == user['id'],
                   'text': row['text'], 'created': row['created']}
        if row['product']:
            card = {key: row[key] for key in ('product', 'variant', 'title', 'label')}
            try:
                catalog.public_product(conn, row['product'])
            except FileNotFoundError:
                card.update(unavailable=True, image='')
            else:
                card.update(unavailable=False, image=cover(conn, row['product']))
            message['card'] = card
        result.append(message)
    return {'name': thread_label(conn, thread, user), 'rows': result,
            'next': rows[39]['id'] if len(rows) > 40 else None}


def read(path, user, query):
    with closing(auth.db()) as conn:
        if path == 'cart':
            return cart(conn, user['id'])
        if path == 'shopping-inbox':
            return threads(conn, user)
        if path.startswith('shopping-thread/'):
            thread = thread_access(conn, user, path.split('/', 1)[1])
            before = community.number(query.get('before'), default=community.LAST_ID)
            return thread_messages(conn, user, thread, before)
        raise FileNotFoundError()


def change_cart(conn, user, path, body, key):
    buyer = user['id']
    product, variant = (catalog.identifier(body.get(field)) for field in ('product', 'variant'))
    line = (buyer, product, variant)
    if path == 'cart-set':
        quantity = catalog.number(body.get('quantity'), 0, 99, '商品数量')
        if not quantity:
            conn.execute('DELETE FROM shopping_cart WHERE buyer=? AND product=? AND variant=?', line)
            return cart(conn, buyer)
    else:
        key = community.request_key(key)
        if conn.execute('SELECT 1 FROM shopping_cart_add WHERE buyer=? AND request_key=?', (buyer, key)).fetchone():
            return cart(conn, buyer)
        previous = conn.execute('SELECT quantity FROM shopping_cart WHERE buyer=? AND product=? AND variant=?', line).fetchone()
        quantity = (previous['quantity'] if previous else 0) + 1
    item, spec = listed_variant(conn, product, variant)
    if quantity > min(99, spec['stock']):
        raise ValueError('当前库存不足，请减少数量。')
    conn.execute('''INSERT INTO shopping_cart VALUES(?,?,?,?,?,?,?,?)
                    ON CONFLICT(buyer,product,variant) DO UPDATE SET title=excluded.title,label=excluded.label,
                    quantity=excluded.quantity,price=excluded.price,updated=excluded.updated''',
                 (*line, item['title'], spec['label'], quantity, spec['price_fen'], time.time()))
    if path == 'cart-add':
        conn.execute('INSERT INTO shopping_cart_add VALUES(?,?,?)', (buyer, key, time.time()))
    return cart(conn, buyer)


def write(path, user, body, key):
    uid = user['id']
    with closing(auth.db()) as conn, conn:
        conn.execute('BEGIN IMMEDIATE')
        if path in ('cart-add', 'cart-set'):
            return change_cart(conn, user, path, body, key)
        if path == 'shopping-open':
            item = catalog.public_product(conn, catalog.identifier(body.get('product')))
            seller = item['seller_id']
            if seller == uid:
                raise ValueError('这是你自己的店铺。')
            conn.execute('INSERT OR IGNORE INTO shopping_threads VALUES(?,?,?)', (uuid4().hex, uid, seller))
            row = conn.execute('SELECT id FROM shopping_threads WHERE buyer=? AND seller=?', (uid, seller)).fetchone()
            return {'id': row['id']}
        if path not in ('shopping-send', 'shopping-read'):
            raise FileNotFoundError()
        thread = thread_access(conn, user, body.get('id'))
        if path == 'shopping-read':
            through = community.number(body.get('through'))
            conn.execute('UPDATE shopping_messages SET read=1 WHERE thread_id=? AND sender<>? AND id<=?',
                         (thread['id'], uid, through))
            return {'ok': True}
        key = community.request_key(key)
        existing = conn.execute('SELECT id FROM shopping_messages WHERE thread_id=? AND sender=? AND request_key=?',
                                (thread['id'], uid, key)).fetchone()
        if existing:
            return {'id': existing['id']}
        if not conn.execute('SELECT 1 FROM catalog_sellers WHERE user_id=? AND active=1', (thread['seller'],)).fetchone():
            raise PermissionError('店铺暂未开放咨询。')
        text = catalog.text(body.get('text', ''), 1000)
        product = variant = title = label = ''
        if body.get('product') or body.get('variant'):
            product, variant = (catalog.identifier(body.get(field)) for field in ('product', 'variant'))
            item, spec = listed_variant(conn, product, variant)
            if item['seller_id'] != thread['seller']:
                raise PermissionError('请选择当前店铺的商品。')
            title, label = item['title'], spec['label']
        if not text and not product:
            raise ValueError('请填写咨询内容或附上商品。')
        result = conn.execute('''INSERT INTO shopping_messages
            (thread_id,sender,request_key,text,product,variant,title,label,created) VALUES(?,?,?,?,?,?,?,?,?)''',
            (thread['id'], uid, key, text, product, variant, title, label, time.time()))
        return {'id': result.lastrowid}
