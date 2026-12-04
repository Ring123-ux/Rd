"""The public doll-clothing catalog and its authenticated seller workspace."""
from contextlib import closing
import json
import re
import time
import uuid

from . import auth, community

PAGE_SIZE = 24
MAX_IMAGES = 4
MAX_VARIANTS = 20
MAX_PRICE = 99_999_999
MAX_STOCK = 999_999
FIT_FIELDS = ('family', 'brand', 'model', 'version')


class Conflict(ValueError):
    pass


def init():
    with closing(auth.db()) as conn, conn:
        conn.executescript('''
            CREATE TABLE IF NOT EXISTS catalog_sellers (
                user_id TEXT PRIMARY KEY REFERENCES users(id),
                active INTEGER NOT NULL CHECK(active IN (0, 1))
            );
            CREATE TABLE IF NOT EXISTS catalog_products (
                id TEXT PRIMARY KEY, seller_id TEXT NOT NULL REFERENCES catalog_sellers(user_id),
                title TEXT NOT NULL DEFAULT '', description TEXT NOT NULL DEFAULT '',
                size_guide TEXT NOT NULL DEFAULT '',
                status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft', 'listed', 'unlisted')),
                revision INTEGER NOT NULL DEFAULT 1, updated_at REAL NOT NULL, listed_at REAL,
                create_key TEXT NOT NULL, UNIQUE(seller_id, create_key)
            );
            CREATE TABLE IF NOT EXISTS catalog_variants (
                id TEXT PRIMARY KEY, product_id TEXT NOT NULL REFERENCES catalog_products(id) ON DELETE CASCADE,
                position INTEGER NOT NULL, label TEXT NOT NULL,
                price_fen INTEGER NOT NULL CHECK(price_fen BETWEEN 1 AND 99999999),
                stock INTEGER NOT NULL CHECK(stock BETWEEN 0 AND 999999),
                fits TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS catalog_images (
                id TEXT PRIMARY KEY, product_id TEXT NOT NULL REFERENCES catalog_products(id) ON DELETE CASCADE,
                position INTEGER NOT NULL, data BLOB NOT NULL
            );
            CREATE INDEX IF NOT EXISTS catalog_listing ON catalog_products(status, listed_at DESC, id);
            CREATE INDEX IF NOT EXISTS catalog_seller_products ON catalog_products(seller_id, updated_at DESC);
            CREATE INDEX IF NOT EXISTS catalog_product_variants ON catalog_variants(product_id, position);
            CREATE INDEX IF NOT EXISTS catalog_product_images ON catalog_images(product_id, position);
        ''')


def identifier(value):
    if not isinstance(value, str) or not re.fullmatch(r'[a-f0-9]{32}', value):
        raise FileNotFoundError()
    return value


def text(value, maximum):
    if not isinstance(value, str) or len(value.strip()) > maximum:
        raise ValueError(f'此字段最多填写 {maximum} 个字符。')
    return value.strip()


def number(value, minimum, maximum, label):
    if type(value) is not int or not minimum <= value <= maximum:
        raise ValueError(f'{label}超出允许范围。')
    return value


def seller_active(conn, user):
    return bool(user and conn.execute(
        'SELECT 1 FROM catalog_sellers WHERE user_id=? AND active=1', (user['id'],)
    ).fetchone())


def access(user):
    with closing(auth.db()) as conn:
        return {'signed_in': bool(user), 'seller': seller_active(conn, user), 'admin': bool(user and user['admin'])}


def seller_name(conn, seller_id):
    owner = community.find_user(conn, seller_id, seller_id, allow_self=True)
    work = conn.execute('SELECT data FROM studio_makers WHERE user_id=?', (seller_id,)).fetchone()
    return {
        'id': seller_id, 'name': owner['display_name'],
        'has_workshop': bool(work),
    }


def merchant(conn, user):
    if not seller_active(conn, user):
        raise PermissionError('请联系管理员为当前账号开通商品管理权限。')


def own_product(conn, user, product_id):
    merchant(conn, user)
    row = conn.execute('SELECT * FROM catalog_products WHERE id=? AND seller_id=?',
                       (identifier(product_id), user['id'])).fetchone()
    if not row:
        raise FileNotFoundError()
    return row


def public_product(conn, product_id):
    row = conn.execute('''
        SELECT p.* FROM catalog_products p JOIN catalog_sellers s ON s.user_id=p.seller_id
        WHERE p.id=? AND p.status='listed' AND s.active=1
    ''', (identifier(product_id),)).fetchone()
    if not row:
        raise FileNotFoundError()
    return row


def normalize_fit(value):
    if not isinstance(value, dict):
        raise ValueError('适配娃体格式无效。')
    fit = {field: text(value.get(field, ''), 80) for field in FIT_FIELDS}
    if not any(fit.values()):
        raise ValueError('请为适配范围填写娃体类型或具体型号。')
    fit.update({field + '_key': value.casefold() for field, value in fit.items()})
    fit['search'] = ' '.join(fit[field + '_key'] for field in FIT_FIELDS)
    return fit


def owned_references(conn, table, product_id):
    return {row['id'] for row in conn.execute(
        f'SELECT id FROM {table} WHERE product_id=?', (product_id,)
    )}


def entry_id(value, owned, used):
    value = value or uuid.uuid4().hex
    if value in used or (owned is not None and value not in owned):
        raise ValueError('商品规格或照片编号无效。')
    used.add(value)
    return value


def variant_input(conn, product_id, values):
    if not isinstance(values, list) or len(values) > MAX_VARIANTS:
        raise ValueError(f'每件商品最多添加 {MAX_VARIANTS} 个规格。')
    owned = owned_references(conn, 'catalog_variants', product_id)
    used, labels, result = set(), set(), []
    for value in values:
        if not isinstance(value, dict):
            raise ValueError('规格内容无效。')
        raw_id = value.get('id')
        variation_id = entry_id(identifier(raw_id) if raw_id else None, owned if raw_id else None, used)
        label = text(value.get('label', ''), 60)
        if not label or label.casefold() in labels:
            raise ValueError('请为每个规格填写不同的名称。')
        labels.add(label.casefold())
        price = number(value.get('price_fen'), 1, MAX_PRICE, '价格')
        stock = number(value.get('stock'), 0, MAX_STOCK, '库存')
        fits = value.get('fits', [])
        if not isinstance(fits, list) or len(fits) > 8:
            raise ValueError('每个规格最多标注 8 个适配娃体。')
        result.append((variation_id, label, price, stock, [normalize_fit(fit) for fit in fits]))
    return result


def image_input(conn, product_id, values):
    if not isinstance(values, list) or len(values) > MAX_IMAGES:
        raise ValueError(f'每件商品最多添加 {MAX_IMAGES} 张照片。')
    owned = owned_references(conn, 'catalog_images', product_id)
    used, result = set(), []
    for value in values:
        if not isinstance(value, dict):
            raise ValueError('照片内容无效。')
        raw_id = value.get('id')
        if raw_id and 'data' in value:
            raise ValueError('替换照片时请重新上传。')
        photo_id = entry_id(identifier(raw_id) if raw_id else None, owned if raw_id else None, used)
        data = None if raw_id else community.normalize_photo(value.get('data'), max_edge=1440)
        result.append((photo_id, data))
    return result


def variant_view(row):
    return {
        'id': row['id'], 'label': row['label'], 'price_fen': row['price_fen'], 'stock': row['stock'],
        'fits': [{key: fit[key] for key in FIT_FIELDS} for fit in json.loads(row['fits'])],
    }


def product_view(conn, row, private=False):
    product_id = row['id']
    images = [{'id': image['id'], 'url': '/api/catalog/photo/' + image['id']}
              for image in conn.execute('SELECT id FROM catalog_images WHERE product_id=? ORDER BY position', (product_id,))]
    variants = [variant_view(variant) for variant in conn.execute(
        'SELECT * FROM catalog_variants WHERE product_id=? ORDER BY position', (product_id,)
    )]
    product = {
        'id': product_id, 'title': row['title'], 'description': row['description'], 'size_guide': row['size_guide'],
        'seller': seller_name(conn, row['seller_id']), 'images': images, 'variants': variants,
    }
    if private:
        product.update(status=row['status'], revision=row['revision'])
    return product


def validate_listing(title, size_guide, images, variants):
    if not title or not size_guide or not images or not variants:
        raise ValueError('上架前请填写商品名称、尺码说明，上传照片并添加规格。')
    if any(not variant['fits'] for variant in variants):
        raise ValueError('上架前请为每个规格至少标注一个适配娃体。')


def list_own(user):
    with closing(auth.db()) as conn:
        merchant(conn, user)
        return {'products': [dict(row) for row in conn.execute('''
            SELECT id, title, status, revision FROM catalog_products WHERE seller_id=?
            ORDER BY updated_at DESC, id
        ''', (user['id'],))]}


def read_own(user, product_id):
    with closing(auth.db()) as conn, conn:
        conn.execute('BEGIN')
        return product_view(conn, own_product(conn, user, product_id), private=True)


def detail(product_id):
    with closing(auth.db()) as conn, conn:
        conn.execute('BEGIN')
        return product_view(conn, public_product(conn, product_id))


def photo(photo_id, user):
    with closing(auth.db()) as conn:
        row = conn.execute('''
            SELECT i.data, p.seller_id, p.status, s.active
            FROM catalog_images i JOIN catalog_products p ON p.id=i.product_id
            JOIN catalog_sellers s ON s.user_id=p.seller_id WHERE i.id=?
        ''', (identifier(photo_id),)).fetchone()
        if not row or not row['active'] or (row['status'] != 'listed' and
                                             (not user or row['seller_id'] != user['id'])):
            raise FileNotFoundError()
        return row['data']


def identity(conn, user, profile_id, read_profile):
    profile = read_profile(profile_id, user)
    row = conn.execute('SELECT data FROM studio_dolls WHERE owner_id=? AND profile_id=?',
                       (user['id'], profile_id)).fetchone()
    card = json.loads(row['data']) if row else {}
    return {field: str(profile.get(field) or card.get(field) or '').strip().casefold()
            for field in ('brand', 'model', 'body_version')}


def query_number(query, key, maximum, label):
    value = query.get(key, '')
    if value == '':
        return None
    if not re.fullmatch(r'[0-9]{1,9}', value):
        raise ValueError(f'{label}格式无效。')
    return number(int(value), 0, maximum, label)


def listing(query, user, read_profile):
    profile_id = query.get('profile', '')
    if profile_id and not user:
        raise PermissionError('请登录后使用我的娃娃筛选。')
    minimum = query_number(query, 'min_price', MAX_PRICE, '最低价格')
    maximum = query_number(query, 'max_price', MAX_PRICE, '最高价格')
    if minimum is not None and maximum is not None and minimum > maximum:
        raise ValueError('最低价格不能高于最高价格。')
    offset = query_number(query, 'offset', 1_000_000, '浏览位置') or 0
    body = text(query.get('body', ''), 80).casefold()
    with closing(auth.db()) as conn, conn:
        conn.execute('BEGIN')
        owned = identity(conn, user, identifier(profile_id), read_profile) if profile_id else {}
        exact = bool(owned.get('brand') and owned.get('model'))
        params = {
            'body': body, 'minimum': minimum, 'maximum': maximum, 'offset': offset,
            'stock': query.get('in_stock') == '1', 'limit': PAGE_SIZE + 1,
            'brand': owned.get('brand', ''), 'model': owned.get('model', ''),
            'version': owned.get('body_version', ''), 'match': exact,
        }
        rows = conn.execute('''
            WITH eligible AS (
                SELECT p.id, p.title, p.seller_id, p.listed_at, v.id AS variant_id, v.position, v.price_fen, v.stock,
                    CASE WHEN :match=1 AND NOT EXISTS (
                        SELECT 1 FROM json_each(v.fits) f
                        WHERE f.value ->> '$.brand_key'=:brand AND f.value ->> '$.model_key'=:model
                            AND (f.value ->> '$.version_key'='' OR f.value ->> '$.version_key'=:version)
                            AND (:body='' OR instr(f.value ->> '$.search', :body)>0)
                    ) THEN 1 ELSE 0 END AS check_fit
                FROM catalog_products p JOIN catalog_sellers s ON s.user_id=p.seller_id
                JOIN catalog_variants v ON v.product_id=p.id
                WHERE p.status='listed' AND s.active=1
                  AND (:stock=0 OR v.stock>0)
                  AND (:minimum IS NULL OR v.price_fen>=:minimum)
                  AND (:maximum IS NULL OR v.price_fen<=:maximum)
                  AND ((:body='' AND :match=0) OR EXISTS (
                    SELECT 1 FROM json_each(v.fits) f
                    WHERE (:body='' OR instr(f.value ->> '$.search', :body)>0)
                      AND (:match=0 OR (f.value ->> '$.brand_key'=:brand AND f.value ->> '$.model_key'=:model
                        AND (:version='' OR f.value ->> '$.version_key'='' OR f.value ->> '$.version_key'=:version)))
                  ))
            ), ranked AS (
                SELECT *, ROW_NUMBER() OVER (PARTITION BY id ORDER BY check_fit, (stock=0), position) AS rank,
                    MIN(price_fen) OVER (PARTITION BY id) AS low,
                    MAX(price_fen) OVER (PARTITION BY id) AS high,
                    MAX(stock>0) OVER (PARTITION BY id) AS available
                FROM eligible
            )
            SELECT *, (SELECT i.id FROM catalog_images i WHERE i.product_id=ranked.id ORDER BY i.position LIMIT 1) AS cover
            FROM ranked WHERE rank=1 ORDER BY listed_at DESC, id DESC LIMIT :limit OFFSET :offset
        ''', params).fetchall()
        products = [{
            'id': row['id'], 'title': row['title'], 'seller': seller_name(conn, row['seller_id']),
            'cover': '/api/catalog/photo/' + row['cover'] if row['cover'] else '',
            'variant_id': row['variant_id'], 'min_price_fen': row['low'], 'max_price_fen': row['high'],
            'available': bool(row['available']), 'variant_in_stock': row['stock'] > 0,
            'fit': ('check' if row['check_fit'] else 'match') if exact else ('unknown' if profile_id else ''),
        } for row in rows[:PAGE_SIZE]]
        return {'products': products, 'has_more': len(rows) > PAGE_SIZE,
                'match_mode': ('model' if exact else 'unknown') if profile_id else 'manual'}


def save_product(conn, user, body, key):
    product_id = body.get('id')
    if product_id:
        previous = own_product(conn, user, product_id)
        if body.get('revision') != previous['revision']:
            raise Conflict('商品已更新，请重新打开后再编辑。')
    else:
        if not re.fullmatch(r'[A-Za-z0-9_-]{8,80}', key):
            raise ValueError('请求编号缺失，请刷新后重试。')
        previous = conn.execute('SELECT * FROM catalog_products WHERE seller_id=? AND create_key=?',
                                (user['id'], key)).fetchone()
        if previous:
            return product_view(conn, previous, private=True)
        product_id = uuid.uuid4().hex
        conn.execute('INSERT INTO catalog_products(id,seller_id,create_key,updated_at) VALUES(?,?,?,?)',
                     (product_id, user['id'], key, time.time()))
    title = text(body.get('title', ''), 100)
    description = text(body.get('description', ''), 2500)
    size_guide = text(body.get('size_guide', ''), 1000)
    variants = variant_input(conn, product_id, body.get('variants', []))
    images = image_input(conn, product_id, body.get('images', []))
    if previous and previous['status'] == 'listed':
        validate_listing(title, size_guide, images, [{'fits': variant[4]} for variant in variants])
    conn.execute('UPDATE catalog_products SET title=?,description=?,size_guide=?,revision=revision+?,updated_at=? WHERE id=?',
                 (title, description, size_guide, 1 if previous else 0, time.time(), product_id))
    conn.execute('DELETE FROM catalog_variants WHERE product_id=?', (product_id,))
    conn.executemany('INSERT INTO catalog_variants VALUES(?,?,?,?,?,?,?)',
                     [(vid, product_id, pos, label, price, stock, json.dumps(fits, ensure_ascii=False))
                      for pos, (vid, label, price, stock, fits) in enumerate(variants)])
    keep = {photo_id for photo_id, _ in images}
    conn.executemany('DELETE FROM catalog_images WHERE id=?',
                     [(value,) for value in owned_references(conn, 'catalog_images', product_id) - keep])
    for pos, (photo_id, data) in enumerate(images):
        if data is None:
            conn.execute('UPDATE catalog_images SET position=? WHERE id=?', (pos, photo_id))
        else:
            conn.execute('INSERT INTO catalog_images VALUES(?,?,?,?)', (photo_id, product_id, pos, data))
    return product_view(conn, own_product(conn, user, product_id), private=True)


def change_status(conn, user, body):
    row = own_product(conn, user, body.get('id'))
    status = body.get('status')
    if status not in ('listed', 'unlisted'):
        raise ValueError('商品状态无效。')
    if status == row['status']:
        return product_view(conn, row, private=True)
    if body.get('revision') != row['revision']:
        raise Conflict('商品已更新，请重新打开后再操作。')
    if status == 'listed':
        view = product_view(conn, row)
        validate_listing(row['title'], row['size_guide'], view['images'], view['variants'])
    now = time.time()
    conn.execute('UPDATE catalog_products SET status=?,listed_at=?,updated_at=?,revision=revision+1 WHERE id=?',
                 (status, now if status == 'listed' else None, now, row['id']))
    return product_view(conn, own_product(conn, user, row['id']), private=True)


def set_seller(conn, user, body):
    if not user['admin']:
        raise PermissionError('仅管理员可调整商家权限。')
    active = body.get('active')
    if type(active) is not bool:
        raise ValueError('权限状态无效。')
    name = text(body.get('username', ''), 32).lower()
    account = conn.execute('SELECT id FROM users WHERE name=?', (name,)).fetchone()
    if not account:
        raise FileNotFoundError()
    seller_id = account['id']
    conn.execute('''
        INSERT INTO catalog_sellers VALUES(?,?)
        ON CONFLICT(user_id) DO UPDATE SET active=excluded.active
    ''', (seller_id, active))
    if not active:
        conn.execute('''
            UPDATE catalog_products SET status='unlisted',listed_at=NULL,updated_at=?,revision=revision+1
            WHERE seller_id=? AND status='listed'
        ''', (time.time(), seller_id))
    return {'username': name, 'seller': active}


def write(path, user, body, key):
    with closing(auth.db()) as conn, conn:
        conn.execute('BEGIN IMMEDIATE')
        if path == 'merchant-access':
            return set_seller(conn, user, body)
        merchant(conn, user)
        if path == 'save':
            return save_product(conn, user, body, key)
        if path == 'status':
            return change_status(conn, user, body)
        raise FileNotFoundError()
