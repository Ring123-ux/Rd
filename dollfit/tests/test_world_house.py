"""One home: migration, real floors/stairs, movement and guest permissions."""
import json,subprocess,time
from contextlib import closing
from pathlib import Path
from fastapi.testclient import TestClient
from test_cloud import client,account,send,auth,cloud
from test_world import join,command,make_friends,settings
from test_cottage import save,design
from runtime import world_house as h

def move(c,token,owner,**kw):return send(c,'social/world/house-sync',{'client_id':token,'owner_id':owner,**kw})

def test_original_home_is_migrated_with_its_existing_furniture_not_a_second_template(client):
 user=account(client);token,state=join(client)
 data=client.get('/api/social/world/cottage').json()['design']
 assert len(data['levels'])==1 and data['levels'][0]['name']=='1F · 我原来的家'
 assert {i['id'] for i in data['levels'][0]['items']}=={i['id'] for i in state['home']['room_layout']['items']}
 g=h.Graph(data);assert g.nodes
 result=move(client,token,user['id']);assert result.status_code==200,result.text
 assert g.stand(result.json()['position'])
 assert command(client,token,'heartbeat').json()['room']=='home:'+user['id']

def test_python_and_browser_graphs_match_for_every_original_house():
 c=h.cottages.catalogue();script="const c=require('./cottage-catalog.json'),P=require('./world-house-physics');console.log(JSON.stringify(Object.fromEntries(Object.entries(c.defaults).map(([id,d])=>{const g=P.build(d,Object.fromEntries(c.furniture.map(i=>[i.id,i])));return [id,{nodes:g.nodes.size,stairs:g.stairs.length}]}))));"
 js=json.loads(subprocess.check_output(['node','-e',script],cwd=Path(__file__).resolve().parents[1]))
 for name,d in c['defaults'].items():
  g=h.Graph(d);assert len(g.nodes)==js[name]['nodes'];assert len(g.stairs)==js[name]['stairs']
  for s in g.stairs:assert all(g.segment(a,b) for a,b in zip(s['path'],s['path'][1:]))

def test_avatar_climbs_actual_stair_path_and_cannot_teleport_between_floors(client):
 user=account(client);token,_=join(client);assert save(client).status_code==200
 move(client,token,user['id']);g=h.Graph(design());stair=g.stairs[0]
 with closing(auth.db()) as conn,conn:conn.execute('UPDATE world_house_presence SET position=?,moved=? WHERE user_id=?',(json.dumps(stair['path'][0]),time.time()-30,user['id']))
 result=move(client,token,user['id'],sequence=1,revision=1,trail=stair['path'][1:]).json()
 assert not result['corrected'] and result['position']['level']==1
 target=next(p for p in g.nodes.values() if p['level']==2)
 failed=move(client,token,user['id'],sequence=2,revision=1,trail=[target]).json()
 assert failed['corrected'] and failed['position']['level']==1
 assert command(client,token,'heartbeat').json()['room']=='home:'+user['id']

def test_house_movement_stops_after_leaving_and_respects_guest_permissions(client):
 alice=account(client);token,_=join(client);save(client)
 with TestClient(cloud.app) as other:
  bob=account(other);btoken,_=join(other)
  assert move(other,btoken,alice['id']).status_code==403
  make_friends(client,alice,other,bob)
  assert command(other,btoken,'enter',room='home:'+alice['id']).status_code==200
  assert move(other,btoken,alice['id']).status_code==200
  settings(client,access='private')
  assert move(other,btoken,alice['id']).status_code==403
 command(client,token,'enter',room='city',neighborhood=0)
 assert move(client,token,alice['id']).status_code==403

def test_editing_same_house_relocates_avatar_when_its_floor_is_removed(client):
 user=account(client);token,_=join(client);save(client)
 move(client,token,user['id']);g=h.Graph(design());top=next(p for p in g.nodes.values() if p['level']==2)
 with closing(auth.db()) as conn,conn:conn.execute('UPDATE world_house_presence SET position=? WHERE user_id=?',(json.dumps(top),user['id']))
 assert save(client,revision=1,value=design('blank')).status_code==200
 result=move(client,token,user['id']).json();assert result['corrected'] and result['position']['level']==0
