"""Server collision and stair validation for the one walkable, account-owned home."""
from collections import deque
from contextlib import closing
from functools import lru_cache
import json, math, time
from . import auth, community as social, world_cottage as cottages
R=.12

def length(a,b):return math.sqrt(sum((a[k]-b[k])**2 for k in ('x','y','z')))
def k(p):return (p['level'],math.floor(p['x']*2+.5),math.floor(p['z']*2+.5))

def init(conn):
    conn.execute('''CREATE TABLE IF NOT EXISTS world_house_presence(
        user_id TEXT PRIMARY KEY REFERENCES users(id), owner_id TEXT NOT NULL, client_id TEXT NOT NULL,
        position TEXT NOT NULL, seen REAL NOT NULL, moved REAL NOT NULL, sequence INTEGER NOT NULL DEFAULT 0)''')

def design_for(conn, owner):
    row=conn.execute('SELECT design,revision FROM world_cottages WHERE owner_id=?',(owner,)).fetchone()
    if row and row['design']!='null':return row['design'],row['revision']
    from . import community_world as world,world_room as rooms
    home=world.home(conn,owner);old=rooms.load(home);cat=cottages.catalogue();specs={s['id']:s for s in cat['furniture']}
    mapping={'bookcase':'bookshelf','table':'coffee','lamp':'floorlamp','rug':'roundrug','wovenrug':'rug','plant':'monstera','pothos':'plant','tablelamp':'lamp','stool':'chair'}
    d=json.loads(json.dumps(cat['defaults']['blank']));l=d['levels'][0];l.update(name='1F · 我原来的家',height=3.15,items=[],floors=[{'x':x,'z':z,'material':old['floor'] if old['floor'] in cat['floor_material_ids'] else 'oak','zone':'room','void':False} for x in range(11) for z in range(8)],edges={'5,8,x':'door','6,8,x':'door'},autoWindows=True,wallColor={'cream':'#eee6d4','sage':'#c8d5bf','rose':'#d8bfae','sky':'#c8dce0'}.get(old['wall'],'#eee6d4'))
    d.update(name=home['title'],template='blank',viewMode='edit',activeLevel=0)
    converted={}
    for item in old['items']:
        t=mapping.get(item['type'],item['type'])
        if t not in specs:continue
        w,h=rooms.dimensions(item);i={'id':item['id'],'type':t,'x':(item['x']+w/2-1)*.5,'z':(item['y']+h/2-1)*.5,'rot':item['rotation'],'color':{'sage':'#9aa886','rose':'#d5a694','sky':'#a5bbc0','cream':specs[t]['color']}.get(item['tone'],specs[t]['color']),'active':False,'garden':False,'customColor':True}
        if specs[t].get('mount')=='wall':
            if item['y']==1:i['z']=.10;i['wallKey']=str(math.floor(i['x']))+',0,x'
            else:i['x']=.10;i['wallKey']='0,'+str(math.floor(i['z']))+',z'
            l['edges'][i['wallKey']]='wall'
        l['items'].append(i);converted[item['id']]=i
    for item in old['items']:
        i=converted.get(item['id'])
        if not i or not specs[i['type']].get('small'):continue
        for parent in old['items']:
            p=converted.get(parent['id']);w,h=rooms.dimensions(parent)
            if p and specs[p['type']].get('surface') and parent['x']<=item['x']<parent['x']+w and parent['y']<=item['y']<parent['y']+h:i['supportId']=p['id'];break
    return cottages.encode(cottages.validate(d,cat)),row['revision'] if row else 0

class Graph:
    def __init__(self,d):
        self.d=d;self.specs={s['id']:s for s in cottages.catalogue()['furniture']};self.bases=[];y=1.1 if d['style']=='treehouse' else 0
        for l in d['levels']:self.bases.append(y);y+=l['height']
        self.floors=[{(f['x'],f['z']):f for f in l['floors']} for l in d['levels']];self.holes=[];self.edges=[];self.nodes={};self.stairs=[]
        for n,l in enumerate(d['levels']):
            holes=set()
            if n:
                for i in d['levels'][n-1]['items']:
                    if i['type']!='stairs':continue
                    w,z=(3,1) if i['rot']%2 else (1,3)
                    holes.update((x,y) for x in range(math.floor(i['x']-w/2+.02),math.ceil(i['x']+w/2-.02)) for y in range(math.floor(i['z']-z/2+.02),math.ceil(i['z']+z/2-.02)))
            self.holes.append(holes);edges={};cells=self.floors[n]
            for f in l['floors']:
                if f.get('void'):continue
                for dx,dz,axis,ox,oz in [(0,-1,'x',0,0),(0,1,'x',0,1),(-1,0,'z',0,0),(1,0,'z',1,0)]:
                    other=cells.get((f['x']+dx,f['z']+dz))
                    if not other or other.get('void') or (f.get('zone')!='outdoor' and other.get('zone')=='outdoor'):
                        x,z=f['x']+ox,f['z']+oz;key=f'{x},{z},{axis}'
                        edges[key]={'x':x,'z':z,'axis':axis,'kind':l['edges'].get(key,'rail' if f.get('zone')=='outdoor' else 'window' if l.get('autoWindows') and (x if axis=='x' else z)%3==1 else 'wall')}
            for key,kind in l['edges'].items():
                if key in edges:continue
                xs,zs,axis=key.split(',');x,z=int(xs),int(zs)
                if (axis=='x' and (x,z) in cells and (x,z-1) in cells) or (axis=='z' and (x,z) in cells and (x-1,z) in cells):edges[key]={'x':x,'z':z,'axis':axis,'kind':kind}
            self.edges.append([e for e in edges.values() if e['kind'] not in ('door','open')])
            for f in l['floors']:
                if f.get('void') or (f['x'],f['z']) in holes:continue
                for a in range(2):
                    for b in range(2):
                        p={'x':f['x']+.25+a*.5,'z':f['z']+.25+b*.5,'y':self.bases[n]+.045,'level':n}
                        if not self.blocked(p):self.nodes[k(p)]=p
        for n,l in enumerate(d['levels'][:-1]):
            for i in l['items']:
                if i['type']!='stairs':continue
                angle=i['rot']*math.pi/2
                def point(z,y,level):return {'x':i['x']+math.sin(angle)*z,'z':i['z']+math.cos(angle)*z,'y':y+.045,'level':level}
                bottom=point(1.75,self.bases[n],n);top=point(-1.75,self.bases[n+1],n+1);a,b=self.nearest(bottom),self.nearest(top)
                if not a or not b or math.hypot(a['x']-bottom['x'],a['z']-bottom['z'])>1.1 or math.hypot(b['x']-top['x'],b['z']-top['z'])>1.1:continue
                path=[a,bottom]+[point(1.5-j/16*3,self.bases[n]+j/16*l['height'],n if j/16<.55 else n+1) for j in range(17)]+[top,b]
                self.stairs.append({'from':n,'to':n+1,'a':k(a),'b':k(b),'path':path})
    def blocked(self,p):
        for i in self.d['levels'][p['level']]['items']:
            s=self.specs[i['type']];w,z=(s['d'],s['w']) if i['rot']%2 else (s['w'],s['d'])
            if s.get('solid') and not i.get('supportId') and not i.get('garden') and abs(i['x']-p['x'])<w/2+R and abs(i['z']-p['z'])<z/2+R:return True
        return False
    def nearest(self,p,level=None):
        nodes=[n for n in self.nodes.values() if n['level']==(p['level'] if level is None else level)]
        return min(nodes,key=lambda n:math.hypot(n['x']-p['x'],n['z']-p['z'])) if nodes else None
    def on_stair(self,p):
        for s in self.stairs:
            if p['level'] not in (s['from'],s['to']):continue
            for a,b in zip(s['path'],s['path'][1:]):
                v={k:b[k]-a[k] for k in ('x','y','z')};square=sum(x*x for x in v.values());t=max(0,min(1,sum((p[k]-a[k])*v[k] for k in v)/square)) if square else 0
                if math.sqrt(sum((p[k]-a[k]-t*v[k])**2 for k in v))<.21:return True
        return False
    def stand(self,p):
        if not 0<=p['level']<len(self.d['levels']):return False
        if self.on_stair(p):return True
        if abs(p['y']-self.bases[p['level']]-.045)>.09:return False
        for dx,dz in [(0,0),(-R,0),(R,0),(0,-R),(0,R)]:
            cell=(math.floor(p['x']+dx),math.floor(p['z']+dz));f=self.floors[p['level']].get(cell)
            if not f or f.get('void') or cell in self.holes[p['level']]:return False
        return not self.blocked(p)
    def segment(self,a,b):
        distance=length(a,b)
        if distance>12:return False
        steps=max(1,math.ceil(distance/.08))
        for i in range(steps+1):
            t=i/steps;p={key:a[key]+(b[key]-a[key])*t for key in ('x','y','z')};p['level']=a['level'] if t<.5 else b['level']
            if not self.stand(p):return False
        if a['level']==b['level'] and abs(a['y']-b['y'])<.1:
            for e in self.edges[a['level']]:
                aa,bb,c=(a['z'],b['z'],e['z']) if e['axis']=='x' else (a['x'],b['x'],e['x'])
                if (aa-c)*(bb-c)<0:
                    t=(c-aa)/(bb-aa);value=a['x']+(b['x']-a['x'])*t if e['axis']=='x' else a['z']+(b['z']-a['z'])*t;low=e['x'] if e['axis']=='x' else e['z']
                    if low-R<=value<=low+1+R:return False
        return True

@lru_cache(maxsize=24)
def graph(raw):return Graph(json.loads(raw))

def context(conn,user,body):
    from . import community_world as world
    me=world.current(conn,user['id'],body.get('client_id'));owner=body.get('owner_id')
    if me['room']!='home:'+str(owner):raise PermissionError('已经离开这间家，请回到当前场景。')
    home=world.home(conn,owner)
    if not world.can_visit(conn,user['id'],home):raise PermissionError('主人调整了家门权限。')
    raw,revision=design_for(conn,owner);return me,owner,graph(raw),revision

def snapshot(conn,user,owner,g,revision):
    from . import community_world as world,world_avatar as avatars
    players=[]
    for r in conn.execute('''SELECT h.*,u.outfit,u.hair,u.skin,u.avatar_job_id FROM world_house_presence h JOIN world_homes u ON u.owner_id=h.user_id JOIN world_presence p ON p.user_id=h.user_id AND p.client_id=h.client_id WHERE h.owner_id=? AND p.room=? AND h.seen>? LIMIT 80''',(owner,'home:'+owner,time.time()-25)):
        if social.blocks(conn,user['id'],r['user_id']):continue
        players.append({'user':social.find_user(conn,user['id'],r['user_id'],allow_self=True),'outfit':r['outfit'],'hair':r['hair'],'skin':r['skin'],'avatar_images':avatars.public_images(r['user_id'],r['avatar_job_id']),'house_position':json.loads(r['position'])})
    mine=next((p['house_position'] for p in players if p['user']['id']==user['id']),None)
    return {'players':players,'position':mine,'revision':revision,'owner_id':owner}

def sync(conn,user,body):
    me,owner,g,revision=context(conn,user,body);row=conn.execute('SELECT * FROM world_house_presence WHERE user_id=?',(user['id'],)).fetchone();now=time.time()
    old=json.loads(row['position']) if row and row['owner_id']==owner and row['client_id']==me['client_id'] else None
    corrected=False
    if not old or not g.stand(old):
        spawn=g.nearest({'x':5.5,'z':6.75,'level':0})
        if not spawn:raise ValueError('一楼没有可站立的空间，请先收纳家具。')
        old={**spawn,'direction':'down','moving':False};corrected=True
        conn.execute('INSERT OR REPLACE INTO world_house_presence VALUES(?,?,?,?,?,?,0)',(user['id'],owner,me['client_id'],cottages.encode(old),now,now))
        row=conn.execute('SELECT * FROM world_house_presence WHERE user_id=?',(user['id'],)).fetchone()
    trail=body.get('trail',[]);sequence=body.get('sequence',0)
    if type(sequence) is not int or sequence<0:raise ValueError('行走编号无效。')
    if not isinstance(trail,list) or len(trail)>192:raise ValueError('行走记录过长，请重新同步。')
    if sequence>row['sequence'] and trail and not corrected:
        points=[]
        for p in trail:
            if not isinstance(p,dict) or any(type(p.get(key)) not in (int,float) or not math.isfinite(p[key]) for key in ('x','y','z')) or type(p.get('level')) is not int:raise ValueError('行走位置无效。')
            points.append({key:p[key] for key in ('x','y','z','level')})
        all_points=[old,*points];travel=sum(length(a,b) for a,b in zip(all_points,all_points[1:]));budget=.7+min(3600,max(0,now-row['moved']))*2.7
        if body.get('revision')==revision and travel<=budget and all(g.segment(a,b) for a,b in zip(all_points,all_points[1:])):
            old={**points[-1],'direction':body.get('direction') if body.get('direction') in ('up','down','left','right') else 'down','moving':bool(body.get('moving'))}
            moved=max(now-3600,row['moved']+travel/2.7)
        else:corrected=True;moved=now
        conn.execute('UPDATE world_house_presence SET position=?,sequence=?,moved=? WHERE user_id=?',(cottages.encode(old),sequence,moved,user['id']))
    conn.execute('UPDATE world_house_presence SET seen=? WHERE user_id=?',(now,user['id']))
    conn.execute('UPDATE world_presence SET seen=? WHERE user_id=?',(now,user['id']))
    result=snapshot(conn,user,owner,g,revision);result.update(corrected=corrected,sequence=sequence)
    return result
