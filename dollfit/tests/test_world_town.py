from collections import deque
from contextlib import closing
from pathlib import Path
import json
import shutil
import subprocess
import pytest
from test_cloud import client, account, auth
from test_world import join, command
from runtime import community_world as world, world_town as town

def reachable(start, forbidden=()):
    queue, seen = deque([tuple(start)]), {tuple(start)}
    while queue:
        x,y=queue.popleft()
        for p in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
            if p not in seen and p not in forbidden and town.walkable(*p):
                seen.add(p);queue.append(p)
    return seen

def test_town_is_exactly_five_times_larger_and_every_place_and_door_is_connected():
    assert town.WIDTH*town.HEIGHT == 44*36*5
    connected=reachable(town.DATA['spawn'])
    assert len(connected)==len(town.CELLS)
    for p in town.DATA['places']:assert tuple(p['target']) in connected,p['id']
    for x,y in world.LOTS+[r[:2] for r in world.SHOPS]:assert (x+2,y+4) in connected

def test_river_requires_the_three_bridges_and_the_pier_has_a_land_entrance():
    assert not town.walkable(40,48) and town.water(40,48)
    removed=set()
    for bridge in town.DATA['bridges']:
        x,y,w,h=bridge['rect'];target=(x+w//2,y+h//2)
        assert town.walkable(*target)
        removed.update((a,b) for a in range(x,x+w) for b in range(y,y+h))
        if bridge['id']!='pier':
            assert world.route_distance('city',(x+w//2,y-1),(x+w//2,y+h)) is not None
    assert (12,63) not in reachable(town.DATA['spawn'],removed)
    assert (105,60) in town.CELLS

def test_server_and_both_clients_agree_on_every_city_cell():
    if not shutil.which('node'):pytest.skip('Node is needed for browser/native geometry parity')
    root=Path(__file__).resolve().parents[1]
    raw=subprocess.check_output(['node','-e',"const t=require(process.argv[1]);process.stdout.write(JSON.stringify(Array.from(t.cells)))",str(root/'world-terrain.js')])
    cells=json.loads(raw)
    assert len(cells)==town.WIDTH*town.HEIGHT
    for y in range(town.HEIGHT):
        for x in range(town.WIDTH):assert bool(cells[y*town.WIDTH+x])==town.walkable(x,y),(x,y)

def test_legacy_player_on_new_obstacle_is_relocated_without_changing_their_home(client):
    owner=account(client);token,original=join(client)
    command(client,token,'enter',room='city')
    with closing(auth.db()) as conn,conn:
        conn.execute('UPDATE world_presence SET x=7,y=7 WHERE user_id=?',(owner['id'],))
    response=command(client,token,'heartbeat')
    assert response.status_code==200
    state=response.json()
    assert [state['x'],state['y']]==town.DATA['spawn'] and state['motion_corrected']
    assert state['home']['lot']==original['home']['lot']
    assert state['map_size']=={'width':110,'height':72}

def test_server_rejects_a_sync_target_in_the_river(client):
    account(client);token,_=join(client);state=command(client,token,'enter',room='city').json()
    response=command(client,token,'sync',sequence=1,room='city',neighborhood=state['neighborhood'],target=[40,48],direction='down')
    assert response.status_code==200 and response.json()['motion_corrected']
    assert town.walkable(response.json()['x'],response.json()['y'])
