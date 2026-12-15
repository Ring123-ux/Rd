import io
import secrets
from concurrent.futures import ThreadPoolExecutor
from fastapi.testclient import TestClient
from PIL import Image,ImageDraw
from test_cloud import account,client,cloud,auth,profile,send
from test_world import join,command,settings,make_friends
from runtime import world_room as room,world_avatar as avatar

def test_nickname_entry_persists_and_never_takes_over_existing_name(client):
    old=account(client)
    send(client,'auth/logout',{})
    a=send(client,'auth/play',{'nickname':old['name']})
    assert a.status_code==200,a.text
    first=a.json()['user']
    assert first['id']!=old['id'] and not first['admin']
    b=client.get('/api/bootstrap').json()
    assert b['user']['id']==first['id'] and b['user']['display_name']==old['name']
    assert not client.get('/api/social/world/bootstrap').json()['enrolled']
    assert send(client,'auth/play',{'nickname':'另一名字'}).json()['user']['id']==first['id']
    with TestClient(cloud.app) as other:
        second=send(other,'auth/play',{'nickname':old['name']}).json()['user']
        assert second['id'] not in (first['id'],old['id'])

def test_nickname_validates_csrf_and_test_switch(client,monkeypatch):
    assert client.post('/api/auth/play',json={'nickname':'棉花糖'}).status_code==403
    for name in ('','   ','a'*25,'bad\nname'):
        assert send(client,'auth/play',{'nickname':name}).status_code==400
    monkeypatch.setenv('WORLD_TEST_MODE','false')
    assert client.get('/api/bootstrap').json()['test_entry'] is False
    assert send(client,'auth/play',{'nickname':'棉花糖'}).status_code==403

def test_layout_revision_collisions_and_owner_permissions(client):
    a=account(client);token,state=join(client)
    value=state['visiting']['room_layout']
    assert value==room.validate(room.default(),[(11,14)])
    value['wall']='sage';value['floor']='walnut'
    response=command(client,token,'room-save',layout=value,revision=0)
    assert response.status_code==200,response.text
    assert response.json()['layout_revision']==1
    assert command(client,token,'room-save',layout=value,revision=0).status_code==400
    loaded=command(client,token,'heartbeat').json()['visiting']
    assert loaded['room_layout']==value
    bad={**value,'items':[dict(i) for i in value['items']]}
    bad['items'][0].update(x=11,y=14)
    assert command(client,token,'room-save',layout=bad,revision=1).status_code==400
    settings(client,access='friends')
    with TestClient(cloud.app) as other:
        guest=account(other);ot,_=join(other)
        make_friends(client,a,other,guest)
        assert command(other,ot,'enter',room='home:'+a['id']).is_success
        assert command(other,ot,'room-save',layout=value,revision=1).status_code==403

def test_layout_rugs_can_overlap_but_solid_furniture_and_doors_cannot():
    value=room.default()
    value['items'].append(dict(id='rug2',type='rug',x=3,y=3,rotation=0,tone='rose'))
    assert room.validate(value)
    value['items'].append(dict(id='bad',type='plant',x=3,y=3,rotation=0,tone='rose'))
    import pytest
    with pytest.raises(ValueError):room.validate(value)
    with pytest.raises(ValueError):room.validate({'items':[],'floor':'not-a-floor','wall':'cream'})

def test_layers_allow_tabletop_items_but_reject_stacked_objects_and_blocked_doors():
    import pytest
    layout = room.default()
    lamp = next(i for i in layout['items'] if i['type']=='tablelamp')
    assert room.validate(layout) == layout
    for item in (dict(lamp,id='second'),dict(lamp,id='in-bed',x=2,y=4),
                 dict(lamp,type='plant',x=18,y=18,id='door')):
        with pytest.raises(ValueError):
            room.validate(dict(layout,items=layout['items']+[item]))

def test_existing_home_can_save_furniture_on_the_expanded_floor(client):
    account(client)
    token = secrets.token_hex(16)
    state = command(client,token,'join',edition='village',entry='floor').json()
    assert send(client,'social/world/life',dict(action='buy',item='plant',shop='furniture-shop')).is_success
    old = state['visiting']['room_layout']
    plant = dict(id='new-corner', type='plant', x=room.WIDTH-2, y=room.HEIGHT-2,
                 rotation=0, tone='sage')
    assert plant['x'] >= 23 and plant['y'] >= 17
    updated = {**old, 'items': [*old['items'], plant]}
    response = command(client, token, 'room-save', layout=updated, revision=0)
    assert response.status_code == 200, response.text
    assert response.json()['room_layout'] == updated
    occupied_door = {**plant, 'x': room.ENTRY[0]}
    assert command(client, token, 'room-save', revision=1,
                   layout={**old, 'items': [*old['items'], occupied_door]}).status_code == 400

def sheet():
    image=Image.new('RGB',(1024,1536),'white');d=ImageDraw.Draw(image)
    for x,y in [(0,0),(512,0),(0,768),(512,768)]:
        d.ellipse((x+190,y+100,x+320,y+230),fill='#bdac9c')
        d.rectangle((x+185,y+225,x+325,y+640),fill='#d092a2')
    out=io.BytesIO();image.save(out,'PNG');return out.getvalue()

def test_avatar_one_call_review_privacy_activation_and_idempotency(client,monkeypatch):
    owner=account(client);token,_=join(client);p=profile(client,four=True)
    monkeypatch.setattr(avatar,'load_key',lambda:'local-mock-key')
    queued=[]
    monkeypatch.setattr(cloud,'queue',lambda key,fn:queued.append((key,fn)))
    request=secrets.token_hex(16)
    result=send(client,'social/world/avatar-create',{'profile_id':p['id']},request)
    assert result.status_code==200,result.text
    jid=result.json()['id'];assert result.json()['status']=='queued'
    assert send(client,'social/world/avatar-create',{'profile_id':p['id']},request).json()['id']==jid
    calls=[]
    def edit(paths,prompt,quality,size):
        calls.append(paths);assert len(paths)==4 and quality=='high' and size=='1024x1536'
        assert 'TOP RIGHT' in prompt and 'two arms and two legs' in prompt
        return sheet(),{'mock':True}
    monkeypatch.setattr(avatar,'edit_images',edit)
    avatar.run(jid);avatar.run(jid)
    assert len(calls)==1
    job=client.get('/api/social/world/avatar/'+jid).json()
    assert job['status']=='review',job
    media=job['images']['front']
    assert client.get(media).status_code==200
    assert send(client,'social/world/avatar-use',{'job_id':jid}).status_code==400
    with TestClient(cloud.app) as other:
        peer=account(other);join(other)
        assert other.get(media).status_code==404
        assert other.get('/api/social/world/avatar/'+jid).status_code==404
        assert send(other,'social/world/avatar-use',{'job_id':jid,'confirmed':True}).status_code==404
        assert send(client,'social/world/avatar-use',{'job_id':jid,'confirmed':True}).status_code==200
        assert other.get(media).status_code==200
        assert other.get('/api/social/world/avatar-media/'+owner['id']+'/'+jid+'/source_front').status_code==404
        send(client,'social/block',{'peer_id':peer['id'],'blocked':True})
        assert other.get(media).status_code==403
    assert send(client,'social/world/avatar-use',{'job_id':''}).status_code==200

def test_concurrent_avatar_submissions_reserve_one_job(client,monkeypatch):
    owner=account(client);p=profile(client,four=True)
    monkeypatch.setattr(avatar,'load_key',lambda:'mock')
    key=secrets.token_hex(16)
    with ThreadPoolExecutor(max_workers=2) as executor:
        result=list(executor.map(lambda _:avatar.create(owner,{'profile_id':p['id']},key),range(2)))
    assert result[0]['id']==result[1]['id']
    avatar.recover()
    assert avatar.read(result[0]['id'],owner)['status']=='failed'

def test_eight_room_angles_save_and_reload(client):
    import pytest
    account(client)
    token, state = join(client)
    layout = state["visiting"]["room_layout"]
    revision = state["visiting"]["layout_revision"]
    sofa = next(i for i in layout["items"] if i["type"]=="sofa")
    for rotation in (4, 1, 5, 2, 6, 3, 7, 0):
        sofa["rotation"] = rotation
        response = command(client, token, "room-save", layout=layout, revision=revision)
        assert response.status_code == 200, response.text
        revision = response.json()["layout_revision"]
        assert command(client, token, "heartbeat").json()["visiting"]["room_layout"] == layout
    for invalid in (-1, 8, True, 2.5):
        sofa["rotation"] = invalid
        with pytest.raises(ValueError):
            room.validate(layout)


def test_unchanged_starter_migrates_but_decorated_rooms_keep_their_positions():
    import json
    old = room.default(room.PREVIOUS_STARTER)
    assert room.load({"layout": json.dumps(old)}) == room.default()
    old["items"][0]["rotation"] = 1
    assert room.load({"layout": json.dumps(old)}) == old
