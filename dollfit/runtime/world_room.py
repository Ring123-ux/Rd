"""Owned, revisioned room layouts. The same footprints drive decoration and movement."""
import json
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
STARTER = {**PREVIOUS_STARTER, 'bed': (1, 2), 'bookcase': (9, 1), 'desk': (15, 1),
           'roundtable': (14, 13)}


def default(positions=STARTER):
    items = [dict(item) for item in REFERENCE['items']]
    for item in items:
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


def covers(item,x,y):
    w,h=dimensions(item)
    dx,dy=x-item['x'],y-item['y']
    if not (0<=dx<w and 0<=dy<h):
        return False
    return item['type'] not in ('roundtable','rug','fern') or ((dx+.5)/w-.5)**2+((dy+.5)/h-.5)**2<=.211


def blocked(layout,x,y):
    for item in layout['items']:
        if not CATALOG[item['type']]['solid']:continue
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
        if not isinstance(item,dict) or set(item)!= {'id','type','x','y','rotation','tone'}:raise ValueError('家具记录无效。')
        identifier=item['id']
        if not isinstance(identifier,str) or not 1<=len(identifier)<=48 or not all(c.isalnum() or c in '-_' for c in identifier):raise ValueError('家具编号无效。')
        if identifier in ids or not isinstance(item['type'],str) or item['type'] not in CATALOG or item['tone'] not in TONES:raise ValueError('家具类型或颜色无效。')
        if any(type(item[k]) is not int for k in ('x','y','rotation')) or item['rotation'] not in range(8):raise ValueError('家具位置无效。')
        w,h=dimensions(item)
        if CATALOG[item['type']].get('mount')=='wall' and item['x']!=1 and item['y']!=1:raise ValueError('画框和挂钟请靠着后墙摆放。')
        if CATALOG[item['type']].get('mount')=='wall' and ((item['y']==1 and item['x']<9 and item['x']+w>5) or (item['x']==1 and item['y']<9 and item['y']+h>5)):raise ValueError('窗户前不能悬挂装饰，请移到完整墙面。')
        if item['x']<1 or item['y']<1 or item['x']+w>=WIDTH or item['y']+h>=HEIGHT:raise ValueError('家具超出了房间地板。')
        ids.add(identifier)
        spec = CATALOG[item['type']]
        covered={(x,y) for x in range(item['x'],item['x']+w) for y in range(item['y'],item['y']+h) if covers(item,x,y)}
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
        if layer == 'floor':
            if covered & reserved:
                raise ValueError('请留出人物、入户点与门前的通道。')
            if spec.get('surface'):
                surfaces.update(covered)
        layers[layer].update(covered)
        result['items'].append(dict(item))
    if layers['object'] & (cells-surfaces):
        raise ValueError('小摆件请放到空地或桌面上。')
    reachable={ENTRY};queue=deque([ENTRY])
    while queue:
        x,y=queue.popleft()
        for p in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
            if 1<=p[0]<WIDTH-1 and 1<=p[1]<HEIGHT-1 and p not in cells and p not in reachable:reachable.add(p);queue.append(p)
    for item in result['items']:
        if not CATALOG[item['type']].get('action'):continue
        w,h=dimensions(item);edges={(x,item['y']+h) for x in range(item['x'],item['x']+w)}|{(x,item['y']-1) for x in range(item['x'],item['x']+w)}|{(item['x']-1,y) for y in range(item['y'],item['y']+h)}|{(item['x']+w,y) for y in range(item['y'],item['y']+h)}
        if not edges&reachable:raise ValueError('衣柜、书桌或信箱被围住了，请留出走近的位置。')
    return result


def load(row):
    layout = json.loads(row['layout']) if row['layout'] else None
    if layout is None or layout == legacy_default():
        return default()
    if layout['items'] in (REFERENCE['items'], default(PREVIOUS_STARTER)['items']):
        layout['items'] = default()['items']
    return layout
