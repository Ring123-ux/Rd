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


def test_home_is_visit_only_and_rejects_obsolete_transport_commands(client):
    alice = account(client)
    a, state = join(client)
    room = state['room']
    data = dict(room=room, revision=state['visiting']['layout_revision'], item_id='reference-table')
    original=state["visiting"]["room_layout"]
    for verb in ("lift","drop","cancel"):
        assert command(client,a,"furniture-"+verb,**data,x=15,y=10).status_code == 404
    assert all("carrying" not in p for p in state["players"])
    with TestClient(cloud.app) as other:
        bob = account(other)
        b, _ = join(other)
        assert settings(client,access='public').json()['access'] == 'friends'
        assert command(other,b,'enter',room=room).status_code == 403
        make_friends(client,alice,other,bob)
        visit = command(other,b,'enter',room=room).json()
        assert len({(p['x'],p['y']) for p in visit['players']}) == 2
        for verb in ("lift","drop","cancel"):
            assert command(other,b,"furniture-"+verb,**data,x=15,y=10).status_code == 404
        assert command(other,b,"room-save",layout=original,revision=data["revision"]).status_code == 403
        assert settings(client,access="private").status_code == 200
        assert command(other,b,"heartbeat").json()["ejected"]
        new_token,new=join(client)
        assert new["visiting"]["room_layout"]==original
        table=next(i for i in original["items"] if i["id"]==data["item_id"])
        table.update(x=15,y=10)
        assert command(client,new_token,"room-save",layout=original,revision=data["revision"]).status_code==400
