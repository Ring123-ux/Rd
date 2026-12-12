from fastapi.testclient import TestClient
from test_cloud import account, client, cloud
from test_world import command, join, make_friends, settings
from runtime import community_world as world


def test_destinations_isolate_players_and_separate_arrivals(client):
    alice = account(client)
    a, _ = join(client)
    with TestClient(cloud.app) as other:
        bob = account(other)
        b, _ = join(other)
        assert len(world.town.PLACES) == 21
        for room in world.town.PLACES:
            state = command(client,a,'enter',room=room).json()
            assert state['room'] == room and state['visiting'] is None
            assert [p['user']['id'] for p in state['players']] == [alice['id']]
            state = command(other,b,'enter',room=room).json()
            assert {p['user']['id'] for p in state['players']} == {alice['id'],bob['id']}
            assert len({(p['x'],p['y']) for p in state['players']}) == 2
            assert all(world.walkable(room,p['x'],p['y']) for p in state['players'])
        assert command(client,a,'enter',room='place:unknown').status_code == 400
        assert command(client,a,'enter',room='place:park',neighborhood=400).status_code == 400
        assert command(client,a,'enter',room='home:'+bob['id']).status_code == 403


def test_carry_authority_and_persistence(client):
    alice = account(client)
    a, state = join(client)
    room = state['room']
    data = dict(room=room, revision=state['visiting']['layout_revision'], item_id='reference-table')
    assert command(client,a,'furniture-lift',**dict(data,item_id='default-1')).status_code == 400
    assert command(client,a,'furniture-drop',**data,x=15,y=10).status_code == 400
    with TestClient(cloud.app) as other:
        bob = account(other)
        b, _ = join(other)
        assert settings(client,access='public').json()['access'] == 'friends'
        assert command(other,b,'enter',room=room).status_code == 403
        make_friends(client,alice,other,bob)
        visit = command(other,b,'enter',room=room).json()
        assert len({(p['x'],p['y']) for p in visit['players']}) == 2
        result = command(other,b,'furniture-lift',**data)
        assert result.status_code == 200, result.text[:200]
        assert any(p['carrying']==data['item_id'] for p in command(client,a,'heartbeat').json()['players'])
        assert command(client,a,'furniture-lift',**data).status_code == 400
        assert command(other,b,'furniture-drop',**data,x=20,y=10).status_code == 400
        assert command(other,b,'furniture-drop',**data,x=11,y=14).status_code == 400
        result = command(other,b,'furniture-drop',**data,x=15,y=10)
        assert result.status_code == 200, result.text[:200]
        assert command(other,b,'furniture-lift',**data).status_code == 400
        data['revision'] += 1
        assert command(other,b,'furniture-lift',**data).status_code == 200
        assert command(other,b,'furniture-cancel',**data).status_code == 200
        assert command(other,b,'furniture-lift',**data).status_code == 200
        assert settings(client,access='private').status_code == 200
        assert command(other,b,'furniture-drop',**data,x=13,y=12).status_code == 403
        assert command(other,b,'heartbeat').json()['ejected']
        new_token, new = join(client)
        assert len(new['players']) == 1
        layout = new['visiting']['room_layout']
        item = next(i for i in layout['items'] if i['id']==data['item_id'])
        assert (item['x'],item['y'])==(15,10)
        item.update(x=13,y=12)
        assert command(client,new_token,'room-save',layout=layout,revision=data['revision']).status_code==400
