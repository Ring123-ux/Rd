"""Versioned custom-clothing briefs, quotations and delivery progress."""
import json
import math
import time
import uuid

from . import community as social, community_studio as studio

STAGES = ('accepted', 'pattern', 'fabric', 'sewing', 'shipped', 'completed')
LABELS = {'inquiry': '等待报价', 'quoted': '等待确认', 'accepted': '已确认', 'pattern': '打版中',
          'fabric': '选布中', 'sewing': '缝制中', 'shipped': '已寄出', 'completed': '已完成', 'cancelled': '已取消'}


def record(conn, viewer, rid):
    row = conn.execute('SELECT * FROM tailoring_requests WHERE id=?', (studio.record_id(rid),)).fetchone()
    if not row or viewer not in (row['buyer_id'], row['maker_id']):
        raise FileNotFoundError()
    return row


def view(conn, viewer, row):
    progress = conn.execute('SELECT id,actor_id,status,note,created_at,revision,photo IS NOT NULL AS has_photo FROM tailoring_progress WHERE request_id=? ORDER BY id', (row['id'],)).fetchall()
    photos = conn.execute('SELECT position FROM tailoring_photos WHERE request_id=? ORDER BY position', (row['id'],)).fetchall()
    review = conn.execute('SELECT data FROM tailoring_reviews WHERE request_id=?', (row['id'],)).fetchone()
    return {'id': row['id'], 'buyer': social.find_user(conn, viewer, row['buyer_id'], allow_self=True),
            'maker': social.find_user(conn, viewer, row['maker_id'], allow_self=True),
            'mine': viewer == row['buyer_id'], 'status': row['status'], 'status_label': LABELS[row['status']],
            'revision': row['revision'], 'snapshot': json.loads(row['snapshot']),
            'quote': json.loads(row['quote']) if row['quote'] else None,
            'photos': [f'/api/social/studio/request-photo/{row["id"]}/{p["position"]}' for p in photos],
            'progress': [{**dict(p), 'photo': f'/api/social/studio/progress-photo/{row["id"]}/{p["id"]}' if p['has_photo'] else ''} for p in progress],
            'review': json.loads(review['data']) if review else None}


def brief(viewer, body):
    profile = studio.owned_profile(viewer, body.get('profile_id'))
    details = {key: studio.text(body, key, maximum, key == 'title') for key, maximum in
               (('title', 80), ('required_details', 1200), ('acceptable_changes', 600), ('material', 300),
                ('budget', 80), ('needed_by', 80), ('dressing', 300), ('measurement_date', 80), ('body_type', 200))}
    sizes = body.get('extra_sizes', {})
    if not isinstance(sizes, dict) or sizes.keys() - {'neck', 'head', 'hand', 'foot'}:
        raise ValueError('补充尺寸项目无效。')
    if any(type(v) not in (int, float) or not math.isfinite(v) or not 0 < v <= 300 for v in sizes.values()):
        raise ValueError('补充尺寸须大于 0 且不超过 300 cm。')
    snapshot = {**details, 'profile_id': profile['id'], 'doll_name': profile['name'], 'height_cm': profile['height_cm'],
                'measurements_cm': profile.get('manual_measurements_cm', {}), 'measurement_source': 'user_entered',
                'notes': profile.get('notes', ''), 'extra_sizes': sizes, 'captured_at': int(time.time())}
    return snapshot, profile


def log(conn, rid, actor, status, note, revision, photo=None):
    conn.execute('INSERT INTO tailoring_progress(request_id,actor_id,status,note,photo,created_at,revision) VALUES(?,?,?,?,?,?,?)',
                 (rid, actor, status, note, photo, int(time.time()), revision))


def read(conn, path, user, query):
    viewer = user['id']
    kind, _, value = path.partition('/')
    if kind == 'requests':
        rows = conn.execute('SELECT * FROM tailoring_requests WHERE buyer_id=? OR maker_id=? ORDER BY created_at DESC LIMIT 100', (viewer, viewer)).fetchall()
        return {'requests': [view(conn, viewer, row) for row in rows]}
    rid, _, position = value.partition('/')
    row = record(conn, viewer, rid)
    if kind == 'request':
        return view(conn, viewer, row)
    if kind == 'request-photo':
        photo = conn.execute('SELECT data FROM tailoring_photos WHERE request_id=? AND position=?', (rid, int(social.number(position, default=0)) if position != '0' else 0)).fetchone()
    elif kind == 'progress-photo':
        photo = conn.execute('SELECT photo FROM tailoring_progress WHERE request_id=? AND id=?', (rid, social.number(position))).fetchone()
    else:
        raise FileNotFoundError()
    if not photo or photo[0] is None:
        raise FileNotFoundError()
    return photo[0]


def write(conn, path, body, user, request_id):
    viewer = user['id']
    if path == 'request-create':
        social.request_key(request_id)
        previous = conn.execute('SELECT * FROM tailoring_requests WHERE buyer_id=? AND request_id=?', (viewer, request_id)).fetchone()
        if previous:
            return view(conn, viewer, previous)
        maker_id = social.find_user(conn, viewer, body.get('maker_id'))['id']
        social.require_contact(conn, viewer, maker_id)
        maker = conn.execute('SELECT data FROM studio_makers WHERE user_id=?', (maker_id,)).fetchone()
        if not maker or json.loads(maker['data'])['availability'] == 'rest':
            raise ValueError('这位作者当前暂休，请选择接单中的作者。')
        snapshot, profile = brief(viewer, body)
        photos = body.get('photos', [])
        if not isinstance(photos, list) or len(photos) > 3:
            raise ValueError('最多添加 3 张参考照片。')
        pictures = [social.normalize_photo(photo) for photo in photos]
        jid = body.get('job_id')
        if jid:
            from . import wardrobe_jobs as wardrobe
            if jid not in profile['jobs']:
                raise FileNotFoundError()
            job = wardrobe.read_job(studio.record_id(jid))
            if job.get('owner_id') != viewer:
                raise FileNotFoundError()
            snapshot['job_id'] = jid
            for key in wardrobe.VIEWS:
                if key in job['results']:
                    pictures.append((wardrobe.job_path(jid) / (key + '_dressed.png')).read_bytes())
            snapshot['design_prompt'] = job['user_prompt']
        rid = uuid.uuid4().hex
        conn.execute('INSERT INTO tailoring_requests VALUES(?,?,?,?,?,?,1,?,?)',
                     (rid, viewer, maker_id, studio.encoded(snapshot), 'inquiry', None, int(time.time()), request_id))
        conn.executemany('INSERT INTO tailoring_photos VALUES(?,?,?)', [(rid, i, data) for i, data in enumerate(pictures)])
        log(conn, rid, viewer, 'inquiry', '提交定制需求与尺寸快照', 1)
        first, second = sorted((viewer, maker_id))
        conn.execute('''INSERT INTO community_messages(first_id,second_id,sender_id,text,created_at,request_id,card_type,card_id)
                        VALUES(?,?,?,?,?,?,?,?)''',
                     (first, second, viewer, '定制咨询 · ' + snapshot['title'], int(time.time()), 'brief_' + rid, 'tailoring', rid))
        return view(conn, viewer, record(conn, viewer, rid))
    row = record(conn, viewer, body.get('id'))
    if type(body.get('revision')) is not int or body['revision'] != row['revision']:
        raise ValueError('这份需求已更新，请刷新后再确认。')
    if path == 'review':
        if viewer != row['buyer_id'] or row['status'] != 'completed':
            raise PermissionError('完成定制后，委托人可以填写评价。')
        review = {key: body.get(key) for key in ('fit', 'craft', 'communication', 'delivery')}
        if any(type(value) is not int or not 1 <= value <= 5 for value in review.values()):
            raise ValueError('请为每项选择 1～5 分。')
        review.update(text=studio.text(body, 'text', 600), created_at=int(time.time()))
        conn.execute('INSERT INTO tailoring_reviews VALUES(?,?) ON CONFLICT(request_id) DO UPDATE SET data=excluded.data',
                     (row['id'], studio.encoded(review)))
        return view(conn, viewer, row)
    status, quote = row['status'], row['quote']
    note = studio.text(body, 'note', 1000)
    photo = social.normalize_photo(body['photo']) if body.get('photo') else None
    revision = row['revision'] + 1
    if path == 'request-quote':
        if viewer != row['maker_id'] or status not in ('inquiry', 'quoted'):
            raise PermissionError('作者可在需求确认前报价。')
        details = {key: studio.text(body, key, maximum, True) for key, maximum in
                   (('price', 80), ('material', 300), ('schedule', 200), ('confirmed_sizes', 1000), ('terms', 1000))}
        details['revision'] = revision
        quote, status = studio.encoded(details), 'quoted'
        note = '作者更新报价、材料、尺寸和工期'
    elif path == 'request-confirm':
        if viewer != row['buyer_id'] or status != 'quoted':
            raise PermissionError('委托人可以确认当前报价。')
        status, note = 'accepted', '委托人已确认这版报价、材料与尺寸'
    elif path == 'request-progress':
        desired = body.get('status')
        if desired == 'completed':
            allowed = viewer == row['buyer_id'] and status == 'shipped'
        else:
            allowed = viewer == row['maker_id'] and status in STAGES[:-2] and desired == STAGES[STAGES.index(status) + 1]
        if not allowed:
            raise PermissionError('当前阶段或操作人不符，请按制作顺序更新。')
        status = desired
    elif path == 'request-cancel':
        if viewer != row['buyer_id'] or status not in ('inquiry', 'quoted'):
            raise PermissionError('委托人可在确认前取消需求。')
        status = 'cancelled'
    else:
        raise FileNotFoundError()
    conn.execute('UPDATE tailoring_requests SET status=?,quote=?,revision=? WHERE id=?', (status, quote, revision, row['id']))
    log(conn, row['id'], viewer, status, note, revision, photo)
    return view(conn, viewer, record(conn, viewer, row['id']))
