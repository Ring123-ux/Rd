"""Owned, revisioned room layouts. The same footprints drive decoration and movement."""
import json
import math
from collections import deque
from .world_town import DATA

WIDTH, HEIGHT = DATA['room']['width'], DATA['room']['height']
ENTRY = tuple(DATA['room']['entry'])
REFERENCE = DATA['room']['reference']

CATALOG = {'bed': {'name': '森林好梦床', 'w': 4, 'h': 4, 'height': 3, 'solid': True, 'category': 'bedroom'},
 'wardrobe': {'name': '百叶衣橱',
              'w': 5,
              'h': 3,
              'height': 5,
              'solid': True,
              'action': 'wardrobe',
              'category': 'bedroom'},
 'bookcase': {'name': '满满故事书架',
              'w': 3,
              'h': 2,
              'height': 4,
              'solid': True,
              'action': 'album',
              'category': 'study'},
 'desk': {'name': '橡木写字台',
          'w': 4,
          'h': 3,
          'height': 2,
          'solid': True,
          'action': 'design',
          'category': 'study',
          'surface': 1.5228},
 'mailbox': {'name': '小小信箱',
             'w': 2,
             'h': 2,
             'height': 2,
             'solid': True,
             'action': 'mail',
             'category': 'objects'},
 'sofa': {'name': '苔绿双人沙发', 'w': 4, 'h': 2, 'height': 2, 'solid': True, 'category': 'living'},
 'table': {'name': '圆角茶几',
           'w': 3,
           'h': 2,
           'height': 1,
           'solid': True,
           'category': 'living',
           'surface': 0.94},
 'chair': {'name': '弯木靠背椅', 'w': 1, 'h': 1, 'height': 2, 'solid': True, 'category': 'study'},
 'plant': {'name': '龟背竹朋友', 'w': 1, 'h': 1, 'height': 3, 'solid': True, 'category': 'green'},
 'flowers': {'name': '窗边小雏菊', 'w': 1, 'h': 1, 'height': 2, 'solid': True, 'category': 'green'},
 'lamp': {'name': '蘑菇落地灯', 'w': 1, 'h': 1, 'height': 4, 'solid': True, 'category': 'living'},
 'rug': {'name': '云朵圆地毯', 'w': 6, 'h': 4, 'height': 0, 'solid': False, 'category': 'living'},
 'stool': {'name': '圆木凳', 'w': 1, 'h': 1, 'height': 1, 'solid': True, 'category': 'living'},
 'armchair': {'name': '午后阅读椅', 'w': 2, 'h': 2, 'height': 3, 'solid': True, 'category': 'living'},
 'roundtable': {'name': '小圆餐桌',
                'w': 3,
                'h': 3,
                'height': 2,
                'solid': True,
                'category': 'living',
                'surface': 1.5416},
 'console': {'name': '藤编边柜',
             'w': 3,
             'h': 1,
             'height': 2,
             'solid': True,
             'category': 'living',
             'surface': 1.4476},
 'wovenrug': {'name': '手织方地毯', 'w': 5, 'h': 4, 'height': 0, 'solid': False, 'category': 'living'},
 'nightstand': {'name': '床头小柜',
                'w': 2,
                'h': 2,
                'height': 2,
                'solid': True,
                'category': 'bedroom',
                'surface': 1.128},
 'catbed': {'name': '奶糖的小窝', 'w': 2, 'h': 2, 'height': 1, 'solid': True, 'category': 'bedroom'},
 'fern': {'name': '蓬松小蕨', 'w': 2, 'h': 2, 'height': 2, 'solid': True, 'category': 'green'},
 'rubber': {'name': '橡皮树', 'w': 2, 'h': 2, 'height': 4, 'solid': True, 'category': 'green'},
 'cactus': {'name': '软萌仙人掌',
            'w': 1,
            'h': 1,
            'height': 2,
            'solid': False,
            'category': 'green',
            'small': True},
 'pothos': {'name': '小小绿萝',
            'w': 1,
            'h': 1,
            'height': 2,
            'solid': False,
            'category': 'green',
            'small': True},
 'tablelamp': {'name': '布罩床头灯',
               'w': 1,
               'h': 1,
               'height': 2,
               'solid': False,
               'category': 'objects',
               'small': True},
 'books': {'name': '翻开的故事',
           'w': 1,
           'h': 1,
           'height': 1,
           'solid': False,
           'category': 'objects',
           'small': True},
 'mug': {'name': '冒热气的茶',
         'w': 1,
         'h': 1,
         'height': 1,
         'solid': False,
         'category': 'objects',
         'small': True},
 'radio': {'name': '复古小收音机',
           'w': 1,
           'h': 1,
           'height': 1,
           'solid': False,
           'category': 'objects',
           'small': True},
 'candle': {'name': '暖香蜡烛',
            'w': 1,
            'h': 1,
            'height': 1,
            'solid': False,
            'category': 'objects',
            'small': True},
 'painting': {'name': '森林小画框',
              'w': 2,
              'h': 1,
              'height': 2,
              'solid': False,
              'category': 'objects',
              'mount': 'wall'},
 'clock': {'name': '木边小挂钟',
           'w': 1,
           'h': 1,
           'height': 1,
           'solid': False,
           'category': 'objects',
           'mount': 'wall'},
 'piano': {'name': '旧时光立式琴', 'w': 3, 'h': 2, 'height': 3, 'solid': True, 'category': 'study'},
 'kitchen': {'name': '乡间料理台',
             'w': 4,
             'h': 2,
             'height': 3,
             'solid': True,
             'category': 'kitchen',
             'surface': 1.7296},
 'fridge': {'name': '奶油小冰箱', 'w': 2, 'h': 2, 'height': 4, 'solid': True, 'category': 'kitchen'},
 'bathtub': {'name': '泡泡浴缸', 'w': 4, 'h': 2, 'height': 2, 'solid': True, 'category': 'kitchen'},
 'basin': {'name': '清晨洗手台', 'w': 2, 'h': 2, 'height': 2, 'solid': True, 'category': 'kitchen'},
 'catfood': {'name': '奶糖的饭碗', 'w': 1, 'h': 1, 'height': 1, 'solid': True, 'category': 'objects'}}
for flower, name in [('rose','蔷薇'), ('tulip','郁金香'), ('iris','鸢尾'), ('daisy','小雏菊')]:
    CATALOG[flower] = dict(name=name, w=2, h=2, height=3, solid=True, category='green')

# The themed collection inherits the footprints and interaction types of
# the starter furniture. Price and inventory checks use distinct product ids.
COLLECTION = [
    ('edition01', 'bed', '格纹星夜床'),
    ('edition02', 'sofa', '杏桃软沙发'),
    ('edition03', 'wardrobe', '云廊藤编衣柜'),
    ('edition04', 'bookcase', '月庭书架'),
    ('edition05', 'bed', '珍珠贝壳床'),
    ('edition06', 'sofa', '松针格纹沙发'),
    ('edition07', 'desk', '晴湾缝纫台'),
    ('edition08', 'wardrobe', '栗果衣柜'),
    ('edition09', 'bookcase', '灯塔书架'),
    ('edition10', 'sofa', '琥珀绒沙发'),
    ('edition11', 'bed', '月牙星光床'),
    ('edition12', 'wardrobe', '青瓷格栅衣柜'),
    ('edition13', 'sofa', '蜜糖格纹沙发'),
    ('edition14', 'bed', '雪松暖冬床'),
    ('edition15', 'wardrobe', '三原色衣柜'),
    ('edition16', 'bookcase', '青苔拱门书架'),
    ('edition17', 'desk', '红砖缝纫台'),
    ('edition18', 'bed', '荷风竹帐床'),
    ('edition19', 'sofa', '樱桃剧院沙发'),
    ('edition20', 'wardrobe', '远行箱衣柜'),
]
for sku, base, title in COLLECTION:
    CATALOG[sku] = dict(CATALOG[base], name=title, base=base)

TONES = ('rose','sage','sky','honey','cream')
WALLS = ('cream','sage','rose','sky')
FLOORS = ('oak', 'walnut', 'ivory', 'honey', 'tile', 'terracotta')


def legacy_default():
    entries=[('bed',3,3),('wardrobe',16,2),('bookcase',10,3),('desk',3,11),('mailbox',18,11),
             ('rug',9,7),('sofa',5,7),('table',13,9),('plant',21,3),('plant',21,13),('flowers',2,9),('lamp',8,3),
             ('kitchen',16,7),('fridge',21,7),('armchair',8,11),('nightstand',8,5),('pothos',8,5),('tablelamp',9,5),('books',4,11),('mug',14,9),('catbed',18,14),('catfood',20,14)]
    return {'items':[{'id':f'default-{i}','type':t,'x':x,'y':y,'rotation':0,'tone':'sage' if t in ('sofa','bed') else 'cream'}
                     for i,(t,x,y) in enumerate(entries)],'wall':'cream','floor':'oak'}


PREVIOUS_STARTER = {'desk': (14, 1), 'wardrobe': (21, 1), 'sofa': (5, 12),
                    'tablelamp': (1, 7), 'stool': (16, 5), 'fern': (25, 6)}
OLD_STARTER = {**PREVIOUS_STARTER, 'bed': (1, 2), 'bookcase': (9, 1), 'desk': (15, 1),
           'roundtable': (14, 13)}


STARTER = {**OLD_STARTER, 'bed': (1, 2), 'bookcase': (10, 1), 'desk': (15, 1),
           'stool': (16, 5), 'wardrobe': (23, 1), 'fern': (25, 8), 'sofa': (6, 12)}


def default(positions=STARTER):
    items = [dict(item) for item in REFERENCE['items']]
    for item in items:
        if positions is STARTER and item['type'] == 'wardrobe':
            item['rotation'] = 1
        position = positions.get(item['type'])
        if position:
            item['x'], item['y'] = position
    return {'items': items, 'wall': 'cream', 'floor': 'oak'}


def dimensions(item):
    spec=CATALOG[item['type']]
    if item['rotation'] >= 4 and spec['w'] != spec['h'] and not spec.get('mount'):
        area = spec['w'] * spec['h']
        side = int(area ** 0.5 + 0.5)
        return side, (area + side - 1) // side
    return (spec['h'],spec['w']) if item['rotation']%2 else (spec['w'],spec['h'])


def cell(value):
    # Furniture has continuous coordinates, while avatar paths still visit
    # integer cells. Use the same half-up convention as the browser.
    return math.floor(value + .5)


def covers(item,x,y):
    w,h=dimensions(item)
    dx,dy=x-cell(item['x']),y-cell(item['y'])
    if not (0<=dx<w and 0<=dy<h):
        return False
    return item['type'] not in ('roundtable','rug','fern') or ((dx+.5)/w-.5)**2+((dy+.5)/h-.5)**2<=.211


def blocked(layout,x,y):
    for item in layout['items']:
        spec=CATALOG[item['type']]
        if not (spec['solid'] or spec.get('small')):continue
        if covers(item,x,y):return True
    return False


def validate(value,occupied=()):
    if not isinstance(value,dict) or value.get('wall') not in WALLS or value.get('floor') not in FLOORS:
        raise ValueError('请选择墙面与地板样式。')
    items=value.get('items')
    if not isinstance(items,list) or len(items)>40:raise ValueError('房间最多摆放40件家具。')
    result={'items':[],'wall':value['wall'],'floor':value['floor']};ids=set();cells=set()
    layers = {'wall':set(), 'rug':set(), 'object':set(), 'floor':cells}
    surfaces = set()
    reserved = set(occupied) | {tuple(REFERENCE['door'])}
    reserved.update((ENTRY[0],y) for y in range(ENTRY[1],HEIGHT-1))
    for item in items:
        if not isinstance(item,dict) or set(item) - {'angle'} != {'id','type','x','y','rotation','tone'}:raise ValueError('家具记录无效。')
        identifier=item['id']
        if not isinstance(identifier,str) or not 1<=len(identifier)<=48 or not all(c.isalnum() or c in '-_' for c in identifier):raise ValueError('家具编号无效。')
        if identifier in ids or not isinstance(item['type'],str) or item['type'] not in CATALOG or item['tone'] not in TONES:raise ValueError('家具类型或颜色无效。')
        if (type(item['rotation']) is not int or item['rotation'] not in range(8)
                or any(type(item[k]) not in (int,float) or not 1 <= item[k] <= WIDTH for k in ('x','y'))):
            raise ValueError('家具位置无效。')
        if 'angle' in item and (type(item['angle']) is not int or not 0 <= item['angle'] < 360):
            raise ValueError('家具角度无效。')
        w,h=dimensions(item)
        if CATALOG[item['type']].get('mount')=='wall' and item['x']!=1 and item['y']!=1:raise ValueError('画框和挂钟请靠着后墙摆放。')
        if CATALOG[item['type']].get('mount')=='wall' and ((item['y']==1 and item['x']<9 and item['x']+w>5) or (item['x']==1 and item['y']<9 and item['y']+h>5)):raise ValueError('窗户前不能悬挂装饰，请移到完整墙面。')
        if item['x']<1 or item['y']<1 or item['x']+w>=WIDTH or item['y']+h>=HEIGHT:raise ValueError('家具超出了房间地板。')
        ids.add(identifier)
        spec = CATALOG[item['type']]
        cx,cy=cell(item['x']),cell(item['y'])
        covered={(x,y) for x in range(cx,cx+w) for y in range(cy,cy+h) if covers(item,x,y)}
        if spec.get('mount') == 'wall':
            layer = 'wall'
        elif not spec['height']:
            layer = 'rug'
        elif spec.get('small'):
            layer = 'object'
        else:
            layer = 'floor'
        if covered & layers[layer]:
            raise ValueError('这里已经有一件同层的家具了，请换个位置。')
        if layer in ('floor','object'):
            if covered & reserved:
                raise ValueError('请留出人物、入户点与门前的通道。')
            if spec.get('surface'):
                surfaces.update(covered)
        layers[layer].update(covered)
        result['items'].append(dict(item))
    if layers['object'] & (cells-surfaces):
        raise ValueError('小摆件请放到空地或桌面上。')
    cells.update(layers['object'])
    reachable={ENTRY};queue=deque([ENTRY])
    while queue:
        x,y=queue.popleft()
        for p in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
            if 1<=p[0]<WIDTH-1 and 1<=p[1]<HEIGHT-1 and p not in cells and p not in reachable:reachable.add(p);queue.append(p)
    for item in result['items']:
        if not CATALOG[item['type']].get('action'):continue
        w,h=dimensions(item)
        cx,cy=cell(item['x']),cell(item['y'])
        edges={(x,y) for x in range(cx,cx+w) for y in (cy-1,cy+h)}
        edges.update((x,y) for y in range(cy,cy+h) for x in (cx-1,cx+w))
        if not edges&reachable:raise ValueError('衣柜、书桌或信箱被围住了，请留出走近的位置。')
    return result


def load(row):
    layout = json.loads(row['layout']) if row['layout'] else None
    if layout is None or layout == legacy_default():
        return default()
    if layout['items'] in (REFERENCE['items'], default(PREVIOUS_STARTER)['items'], default(OLD_STARTER)['items']):
        layout['items'] = default()['items']
    return layout
