"""Owned, revisioned room layouts. The same footprints drive decoration and movement."""
import json
from collections import deque

CATALOG = {
    'bed': {'name':'木框软床','w':4,'h':4,'height':3,'solid':True},
    'wardrobe': {'name':'奶油衣柜','w':5,'h':3,'height':5,'solid':True,'action':'wardrobe'},
    'bookcase': {'name':'娃娃相册柜','w':3,'h':2,'height':4,'solid':True,'action':'album'},
    'desk': {'name':'手作书桌','w':4,'h':3,'height':2,'solid':True,'action':'design'},
    'mailbox': {'name':'小小信箱','w':2,'h':2,'height':2,'solid':True,'action':'mail'},
    'sofa': {'name':'云朵沙发','w':4,'h':2,'height':2,'solid':True},
    'table': {'name':'圆角茶几','w':3,'h':2,'height':1,'solid':True},
    'chair': {'name':'木背小椅','w':1,'h':1,'height':2,'solid':True},
    'plant': {'name':'龟背竹','w':1,'h':1,'height':3,'solid':True},
    'flowers': {'name':'花束与陶瓶','w':1,'h':1,'height':2,'solid':True},
    'lamp': {'name':'暖光落地灯','w':1,'h':1,'height':4,'solid':True},
    'rug': {'name':'柔软圆毯','w':6,'h':4,'height':0,'solid':False},
    'stool': {'name':'圆木凳','w':1,'h':1,'height':1,'solid':True},
}
TONES = ('rose','sage','sky','honey','cream')
WALLS = ('cream','sage','rose','sky')
FLOORS = ('oak','walnut','ivory')


def default():
    entries=[('bed',3,3),('wardrobe',16,2),('bookcase',10,3),('desk',3,11),('mailbox',18,11),
             ('rug',9,7),('sofa',5,7),('table',13,9),('plant',21,3),('plant',21,13),('flowers',2,9),('lamp',8,3)]
    return {'items':[{'id':f'default-{i}','type':t,'x':x,'y':y,'rotation':0,'tone':'sage' if t in ('sofa','bed') else 'cream'}
                     for i,(t,x,y) in enumerate(entries)],'wall':'cream','floor':'oak'}


def dimensions(item):
    spec=CATALOG[item['type']]
    return (spec['h'],spec['w']) if item['rotation']%2 else (spec['w'],spec['h'])


def blocked(layout,x,y):
    for item in layout['items']:
        if not CATALOG[item['type']]['solid']:continue
        w,h=dimensions(item)
        if item['x']<=x<item['x']+w and item['y']<=y<item['y']+h:return True
    return False


def validate(value,occupied=()):
    if not isinstance(value,dict) or value.get('wall') not in WALLS or value.get('floor') not in FLOORS:
        raise ValueError('请选择墙面与地板样式。')
    items=value.get('items')
    if not isinstance(items,list) or len(items)>40:raise ValueError('房间最多摆放40件家具。')
    result={'items':[],'wall':value['wall'],'floor':value['floor']};ids=set();cells=set()
    for item in items:
        if not isinstance(item,dict) or set(item)!= {'id','type','x','y','rotation','tone'}:raise ValueError('家具记录无效。')
        identifier=item['id']
        if not isinstance(identifier,str) or not 1<=len(identifier)<=48 or not all(c.isalnum() or c in '-_' for c in identifier):raise ValueError('家具编号无效。')
        if identifier in ids or item['type'] not in CATALOG or item['tone'] not in TONES:raise ValueError('家具类型或颜色无效。')
        if any(type(item[k]) is not int for k in ('x','y','rotation')) or item['rotation'] not in (0,1,2,3):raise ValueError('家具位置无效。')
        w,h=dimensions(item)
        if item['x']<1 or item['y']<1 or item['x']+w>23 or item['y']+h>17:raise ValueError('家具超出了房间地板。')
        ids.add(identifier)
        if CATALOG[item['type']]['solid']:
            covered={(x,y) for x in range(item['x'],item['x']+w) for y in range(item['y'],item['y']+h)}
            if covered&cells:raise ValueError('家具不能互相重叠；地毯可以铺在家具下。')
            if covered&({(11,14),(11,15),(11,16)}|set(occupied)):raise ValueError('请留出人物、入户点与门前的通道。')
            cells|=covered
        result['items'].append(dict(item))
    start=(11,14);reachable={start};queue=deque([start])
    while queue:
        x,y=queue.popleft()
        for p in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
            if 1<=p[0]<23 and 1<=p[1]<17 and p not in cells and p not in reachable:reachable.add(p);queue.append(p)
    for item in result['items']:
        if not CATALOG[item['type']].get('action'):continue
        w,h=dimensions(item);edges={(x,item['y']+h) for x in range(item['x'],item['x']+w)}|{(x,item['y']-1) for x in range(item['x'],item['x']+w)}|{(item['x']-1,y) for y in range(item['y'],item['y']+h)}|{(item['x']+w,y) for y in range(item['y'],item['y']+h)}
        if not edges&reachable:raise ValueError('衣柜、书桌或信箱被围住了，请留出走近的位置。')
    return result


def load(row):
    return json.loads(row['layout']) if row['layout'] else default()
