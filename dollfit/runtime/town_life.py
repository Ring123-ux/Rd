"""Account-bound village inventory, doll choices and scoped publishing."""
import io
import json
import re
import secrets
import time
from collections import Counter
from PIL import Image, ImageStat
from . import community as social, world_room as rooms

PETS = {'golden':180, 'labrador':180, 'lamb':160, 'kitten':140, 'rabbit':120, 'puppy':150, 'duckling':90, 'squirrel':110,
        'cloud-kitten':140, 'snow-bluebird':110}
FLOWERS = {'rose':(12,36,28), 'daisy':(6,20,14), 'tulip':(10,30,22), 'iris':(15,45,35)}
FURNITURE = {k: 12 + 4*v['w']*v['h'] + 3*v['height'] for k,v in rooms.CATALOG.items()
             if k not in ('mailbox','flowers',*FLOWERS)}
PRICES = {**PETS, **FURNITURE, **{k:v[1] for k,v in FLOWERS.items()}, **{'seed-'+k:v[0] for k,v in FLOWERS.items()}}
SHOPS = {'furniture-shop':FURNITURE, 'clinic':PETS, 'greenhouse':FLOWERS, 'florist':{'seed-'+k for k in FLOWERS}}
LOFTS = {1, 2, 6, 9, 13, 17}
HOUSE_PRICES = {n: 85 if n in LOFTS else 60 for n in range(1, 21)}
PRESETS = {'dress':('dress','rose','brown'), 'overalls':('overalls','sage','brown'),
           'mint':('custom','sage','cream'), 'blue':('custom','sky','black'),
           'bjd-ink':('custom','sage','black'), 'bjd-lace':('custom','sky','brown'),
           'bjd-silver':('custom','sky','black'), 'bjd-crane':('custom','rose','cream')}


def init(conn):
    conn.executescript("""
    CREATE TABLE IF NOT EXISTS town_accounts (owner TEXT PRIMARY KEY, data TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS town_receipts (owner TEXT, nonce TEXT, action TEXT, PRIMARY KEY(owner,nonce));
    CREATE TABLE IF NOT EXISTS town_doll_photos (owner TEXT, doll TEXT, side TEXT, jpeg BLOB, PRIMARY KEY(owner,doll,side));
    CREATE TABLE IF NOT EXISTS town_posts (id INTEGER PRIMARY KEY AUTOINCREMENT, owner TEXT NOT NULL,
        scope TEXT NOT NULL, body TEXT NOT NULL, created INTEGER, sketch TEXT, photos INTEGER DEFAULT 0);
    CREATE INDEX IF NOT EXISTS town_timeline ON town_posts(scope,id);
    CREATE TABLE IF NOT EXISTS town_pictures (post INTEGER REFERENCES town_posts(id) ON DELETE CASCADE,
        slot INTEGER, jpeg BLOB, PRIMARY KEY(post,slot));
    CREATE TABLE IF NOT EXISTS town_likes (post INTEGER REFERENCES town_posts(id) ON DELETE CASCADE,
        owner TEXT, PRIMARY KEY(post,owner));
    CREATE TABLE IF NOT EXISTS town_replies (id INTEGER PRIMARY KEY AUTOINCREMENT, post INTEGER REFERENCES town_posts(id) ON DELETE CASCADE,
        owner TEXT NOT NULL, body TEXT, parent INTEGER, created INTEGER);
    CREATE INDEX IF NOT EXISTS town_conversation ON town_replies(post,id);
    """)


def load(conn, uid):
    row = conn.execute('SELECT data FROM town_accounts WHERE owner=?',(uid,)).fetchone()
    data = json.loads(row[0]) if row else dict(coins=1000, v=1, bag={}, plots=[None]*6, pets={}, affection={}, dolls=[], active='')
    # Keep pre-shop layouts in plans, without treating previews as purchases.
    owned = data.setdefault('owned_houses', [0])
    if data.get('house') not in owned:
        data['house'] = 0
    for doll in data['dolls']:
        doll.pop('costume', None)  # Legacy previews never change a preset's body.
    return data


def view(data):
    return {**data, 'prices':PRICES, 'house_prices':HOUSE_PRICES, 'market':FLOWERS, 'now':int(time.time())}


def save(conn,uid,data):
    conn.execute('INSERT OR REPLACE INTO town_accounts VALUES(?,?)',(uid,json.dumps(data,ensure_ascii=False)))


def furnish(layout, data):
    # Keep placed purchases in place. Only move the missing original pieces.
    original = rooms.default()['items']
    existing = {item['id'] for item in layout['items']}
    missing = [item for item in original if item['id'] not in existing]
    positions = [(x, y) for y in range(1, rooms.HEIGHT-1) for x in range(1, rooms.WIDTH-1)]
    retry = []
    def place(item, x, y):
        candidate = dict(item, x=x, y=y)
        if rooms.CATALOG[item['type']]['solid'] and rooms.covers(candidate, 17, 11):
            return False
        try:
            rooms.validate(dict(layout, items=layout['items']+[candidate]))
        except ValueError:
            return False
        layout['items'].append(candidate)
        return True

    for item in missing:
        add(data, item['type'])
        if not place(item, item['x'], item['y']):
            retry.append(item)
    for item in retry:
        # A completely full house keeps the piece in its decor inventory.
        if len(layout['items']) >= 40:
            break
        for x,y in sorted(positions, key=lambda p: (p[0]-item['x'])**2 + (p[1]-item['y'])**2):
            if place(item, x, y):
                break


def setup_home(conn,uid):
    home = conn.execute('SELECT layout,layout_revision FROM world_homes WHERE owner_id=?',(uid,)).fetchone()
    data = load(conn,uid)
    if not data.get('starter_v2'):
        layout = rooms.load(home)
        old_count = len(layout['items'])
        if not data.get('furnished'):
            for item in layout['items']:
                add(data,item['type'])
        # Empty-start accounts had no reference IDs. Do not undo decoration
        # choices in legacy homes that already received the starter set.
        originals = {item['id'] for item in rooms.default()['items']}
        if not any(i['id'] in originals for i in layout['items']):
            furnish(layout, data)
        if len(layout['items']) != old_count:
            conn.execute('UPDATE world_homes SET layout=?,layout_revision=layout_revision+1 WHERE owner_id=?',
                         (json.dumps(layout),uid))
        data['furnished'] = data['starter_v2'] = True
        save(conn,uid,data)
    activate(conn,uid,data)


def activate(conn,uid,data):
    chosen = next((a for a in data['dolls'] if a['id']==data['active']),None)
    if chosen:
        conn.execute("UPDATE world_homes SET avatar_job_id='',avatar_style=?,outfit=?,hair=?,skin='peach' WHERE owner_id=?",
                     (chosen['avatar_style'],chosen['outfit'],chosen['hair'],uid))


def add(data,key,n=1):
    count=data['bag'].get(key,0)+n
    if count<0:
        raise ValueError('物品数量不足。')
    data['bag'][key]=count


def inventory(conn,uid,layout):
    data=load(conn,uid)
    if not data.get('furnished'):
        return False
    for key,count in Counter(i['type'] for i in layout['items']).items():
        if count>data['bag'].get(key,0):
            raise ValueError('请先购买或收获相应的物品。')
    return True


def text(s,limit,required=False):
    if not isinstance(s,str) or len(s.strip())>limit or (required and not s.strip()):
        raise ValueError('请检查填写内容和长度。')
    return s.strip()


def number(n,limit):
    if type(n) is not int or not 0<=n<limit:
        raise ValueError('选项无效。')
    return n


def make_doll(conn,uid,data,b):
    key=text(b.get('id',''),32)
    old=next((a for a in data['dolls'] if a['id']==key),None)
    if key and not old:
        raise ValueError('找不到这位娃娃。')
    if not old and len(data['dolls'])>=50:
        raise ValueError('最多保存50位娃娃。')
    kind=text(b.get('kind'),16)
    name=text(b.get('name',''),24) or '娃娃'+str(len(data['dolls'])+1)
    sex=text(b.get('sex', (old or {}).get('sex', '未设置')),6)
    if sex not in ('女','男','未设置'):
        raise ValueError('性别选项无效。')
    key=key or secrets.token_hex(16)
    a=dict(id=key,name=name,sex=sex,kind=kind)
    if kind=='tailored' and old and old['kind']==kind and not b.get('photos'):
        old.update(a)
        data['active']=key
        return
    conn.execute('DELETE FROM town_doll_photos WHERE owner=? AND doll=?',(uid,key))
    if kind in PRESETS:
        style,outfit,hair=PRESETS[kind]
    elif kind=='tailored':
        photos=b.get('photos')
        if not isinstance(photos,dict) or not photos.get('front'):
            raise ValueError('请先提供一张正面照片。')
        if data['v']<1:
            raise ValueError('V 币不足，暂未开放充值。')
        tones=[]
        for side in ('front','left','back','right'):
            if not photos.get(side):
                continue
            jpg=social.normalize_photo(photos[side],900)
            conn.execute('INSERT INTO town_doll_photos VALUES(?,?,?,?)',(uid,key,side,jpg))
            with Image.open(io.BytesIO(jpg)) as im:
                thumb=im.resize((64,64))
                tones.append(ImageStat.Stat(thumb.crop((20,29,44,52))).mean)
                if side=='front':
                    head=sum(ImageStat.Stat(thumb.crop((22,6,42,18))).mean)/3
        hair='black' if head<82 else 'brown' if head<173 else 'cream'
        rgb=[round(sum(c)/len(c)) for c in zip(*tones)]
        palette={'sky':(123,159,190),'sage':(135,162,115),'rose':(183,111,135),'honey':(201,161,98)}
        outfit=min(palette,key=lambda k:sum((x-y)**2 for x,y in zip(palette[k],rgb)))
        style='custom'
        a['swatch']='#%02x%02x%02x'%tuple(rgb)
        data['v']-=1
    else:
        raise ValueError('请选一个角色。')
    a.update(avatar_style=style,outfit=outfit,hair=hair)
    if old:
        data['dolls'].remove(old)
    data['dolls'].append(a)
    data['active']=key


def visible(conn,uid,row):
    if not row:
        return False
    peer=row['owner']
    if uid==peer:
        return True
    if social.blocks(conn,uid,peer):
        return False
    if row['scope']!='circle':
        return True
    friend=social.friendship(conn,uid,peer)
    return bool(friend and friend['accepted'])


def post(conn,uid,pid):
    row=conn.execute('SELECT * FROM town_posts WHERE id=?',(number(pid,2**63),)).fetchone()
    if not visible(conn,uid,row):
        raise FileNotFoundError()
    return row


def author(conn,uid,peer):
    u=social.find_user(conn,uid,peer,allow_self=True)
    return dict(id=peer,name=u['display_name'],avatar=u.get('avatar',''))


def read(conn,uid,path,q):
    if path=='life':
        return view(load(conn,uid))
    if path.startswith('life/photo/'):
        _,_,pid,slot=path.split('/')
        post(conn,uid,int(pid))
        row=conn.execute('SELECT jpeg FROM town_pictures WHERE post=? AND slot=?',(pid,slot)).fetchone()
        if not row:
            raise FileNotFoundError()
        return row[0]
    scope=q.get('scope')
    if path!='life/feed' or scope not in ('circle','square','design'):
        raise FileNotFoundError()
    before=number(int(q.get('before') or 2**62),2**63)
    items=[]
    rows=conn.execute("""SELECT p.* FROM town_posts p WHERE scope=? AND id<?
        AND (scope!='circle' OR owner=? OR EXISTS (SELECT 1 FROM community_friends
            WHERE accepted=1 AND first_id=min(?,p.owner) AND second_id=max(?,p.owner)))
        ORDER BY id DESC""",(scope,before,uid,uid,uid))
    for row in rows:
        if not visible(conn,uid,row):
            continue
        pid=row['id']
        likes=[r[0] for r in conn.execute('SELECT owner FROM town_likes WHERE post=?',(pid,)) if not social.blocks(conn,uid,r[0])]
        replies=[]
        for r in conn.execute('SELECT * FROM town_replies WHERE post=? ORDER BY id',(pid,)):
            if not social.blocks(conn,uid,r['owner']):
                replies.append(dict(id=r['id'],by=author(conn,uid,r['owner']),body=r['body'],parent=r['parent']))
        items.append(dict(id=pid,by=author(conn,uid,row['owner']),body=row['body'],created=row['created'],
            sketch=json.loads(row['sketch']) if row['sketch'] else None,likes=len(likes),liked=uid in likes,
            replies=replies,photos=[f'/api/social/world/life/photo/{pid}/{i}' for i in range(row['photos'])]))
        if len(items)==12:
            break
    return {'items':items,'next':items[-1]['id'] if len(items)==12 else None}


def publish(conn,uid,b):
    scope=b.get('scope')
    if scope not in ('circle','square','design'):
        raise ValueError('请选择发布范围。')
    photos=b.get('photos',[])
    if not isinstance(photos,list) or len(photos)>9:
        raise ValueError('每次最多上传九张照片。')
    sketch=None
    if scope=='design':
        sketch=json.dumps(dict(kind=number(b.get('kind'),3),tone=number(b.get('tone'),5),
                               name=text(b.get('name'),24,True)),ensure_ascii=False)
        photos=[]
    body=text(b.get('body',''),600,not (photos or sketch))
    pid=conn.execute('INSERT INTO town_posts(owner,scope,body,created,sketch,photos) VALUES(?,?,?,?,?,?)',
                     (uid,scope,body,int(time.time()),sketch,len(photos))).lastrowid
    for i,photo in enumerate(photos):
        conn.execute('INSERT INTO town_pictures VALUES(?,?,?)',(pid,i,social.normalize_photo(photo)))


def respond(conn,uid,b,action):
    pid=b.get('post')
    row=post(conn,uid,pid)
    if action=='delete':
        if row['owner']!=uid:
            raise PermissionError('只能删除自己的作品。')
        for table in ('town_pictures','town_replies','town_likes'):
            conn.execute(f'DELETE FROM {table} WHERE post=?',(pid,))
        conn.execute('DELETE FROM town_posts WHERE id=?',(pid,))
    elif action=='like':
        if b.get('on') is True:
            conn.execute('INSERT OR IGNORE INTO town_likes VALUES(?,?)',(pid,uid))
        else:
            conn.execute('DELETE FROM town_likes WHERE post=? AND owner=?',(pid,uid))
    else:
        parent=b.get('parent')
        if parent is not None:
            target=conn.execute('SELECT owner FROM town_replies WHERE id=? AND post=?',(number(parent,2**63),pid)).fetchone()
            if not target or social.blocks(conn,uid,target[0]):
                raise ValueError('回复对象不存在。')
        conn.execute('INSERT INTO town_replies(post,owner,body,parent,created) VALUES(?,?,?,?,?)',
                     (pid,uid,text(b.get('body'),240,True),parent,int(time.time())))


def save_house(data, body):
    """Separate floor plans reuse the owner's inventory. Only one plan is active."""
    number_ = number(body.get('house'), 21)
    if number_ not in data['owned_houses']:
        raise ValueError('请先到家具工坊购买这套小屋。')
    if 'items' not in body:
        data['house'] = number_
        return
    if not number_:
        raise ValueError('请先选择新房型。')
    floor_count = 2 if number_ in LOFTS else 1
    plans = data.setdefault('plans', {})
    revision = plans.get(str(number_), {}).get('revision', 0)
    if body.get('revision') != revision:
        raise ValueError('这套房子已在另一处更新，请取消后重新布置。')
    items = body['items']
    if not isinstance(items, list) or len(items) > 48:
        raise ValueError('请最多摆放 48 件家具。')
    counts, ids, result = Counter(), set(), []
    for item in items:
        if not isinstance(item, dict):
            raise ValueError('家具格式无效。')
        sku = text(item.get('type'), 48)
        key = text(item.get('id'), 64, True)
        if sku not in rooms.CATALOG or key in ids or not re.fullmatch(r'[A-Za-z0-9_-]+', key):
            raise ValueError('请检查家具编号。')
        counts[sku] += 1
        if counts[sku] > data['bag'].get(sku, 0):
            raise ValueError('请先购买或收获这件物品。')
        ids.add(key)
        result.append(dict(id=key, type=sku, floor=number(item.get('floor'), floor_count),
                           x=number(item.get('x'), 1123), y=number(item.get('y'), 899 if number_ == 12 else 1403),
                           angle=number(item.get('angle'), 360)))
    plans[str(number_)] = dict(items=result, revision=revision + 1)


def write(conn,uid,b,nonce):
    action=text(b.get('action'),24,True)
    if not re.fullmatch(r'[a-zA-Z0-9_-]{8,90}',nonce or ''):
        raise ValueError('请重新提交。')
    data=load(conn,uid)
    if not conn.execute('INSERT OR IGNORE INTO town_receipts VALUES(?,?,?)',(uid,nonce,action)).rowcount:
        return view(data)
    key=text(b.get('item',''),48)
    if action=='doll':
        make_doll(conn,uid,data,b)
        activate(conn,uid,data)
    elif action=='switch':
        if not any(d['id']==key for d in data['dolls']):
            raise ValueError('找不到这位娃娃。')
        data['active']=key
        activate(conn,uid,data)
    elif action=='publish':
        publish(conn,uid,b)
    elif action in ('delete','like','comment'):
        respond(conn,uid,b,action)
    elif action=='house':
        save_house(data,b)
    elif action=='buy_house':
        house = number(b.get('house'), 21)
        if b.get('shop') != 'furniture-shop' or house not in HOUSE_PRICES:
            raise ValueError('请在家具工坊选择新房。')
        if house in data['owned_houses']:
            raise ValueError('你已拥有这套小屋。')
        cost = HOUSE_PRICES[house]
        if data['coins'] < cost:
            raise ValueError('小衣币不足，种花后可到花房出售。')
        data['coins'] -= cost
        data['owned_houses'].append(house)
    elif action=='buy':
        if key not in PRICES or key not in SHOPS.get(text(b.get('shop'),32),()):
            raise ValueError('此处没有这款商品。')
        if data['coins']<PRICES[key]:
            raise ValueError('小衣币不足，种花后可到花房出售。')
        if key in PETS:
            if key in data['pets']:
                raise ValueError('你已拥有这只宠物。')
            data['pets'][key]='home' if 'follow' in data['pets'].values() else 'follow'
        else:
            add(data,key)
        data['coins']-=PRICES[key]
    elif action=='pet':
        if key not in data['pets'] or b.get('mode') not in ('follow','home'):
            raise ValueError('请先在宠物商店购买。')
        if b['mode']=='follow':
            for other in data['pets']:
                data['pets'][other]='home'
        data['pets'][key]=b['mode']
    elif action=='stroke':
        if key not in data['pets'] and key not in ('wild-'+n for n in
                ('rabbit','puppy','kitten','duckling','pigeon','butterfly','frog','bluebird','cat','squirrel','sparrow')):
            raise ValueError('没有找到这个小伙伴。')
        data['affection'][key]=min(9999,data['affection'].get(key,0)+1)
    elif action in ('plant','harvest'):
        idx=number(b.get('index'),6)
        plant=data['plots'][idx]
        if action=='plant':
            if plant or key not in FLOWERS:
                raise ValueError('请选择空地和种子。')
            add(data,'seed-'+key,-1)
            data['plots'][idx]=dict(item=key,at=int(time.time()))
        else:
            if not plant or time.time()-plant['at']<86400:
                raise ValueError('花儿还没有成熟。')
            add(data,plant['item'])
            data['plots'][idx]=None
    elif action=='sell':
        home=conn.execute('SELECT layout FROM world_homes WHERE owner_id=?',(uid,)).fetchone()
        placed=sum(i['type']==key for i in rooms.load(home)['items']) if home else 0
        for plan in data.get('plans', {}).values():
            placed = max(placed, sum(i['type'] == key for i in plan['items']))
        if key not in FLOWERS or data['bag'].get(key,0)<=placed:
            raise ValueError('没有可出售的花，已摆放的花请先收回。')
        add(data,key,-1)
        data['coins']+=FLOWERS[key][2]
    else:
        raise ValueError('操作无效。')
    save(conn,uid,data)
    return view(data)
