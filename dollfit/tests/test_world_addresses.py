"""Verify residence ownership, consent, concurrency and upgrade behavior."""
from concurrent.futures import ThreadPoolExecutor
from contextlib import closing

from fastapi.testclient import TestClient

from test_world import account, auth, client, cloud, command, join, send
from runtime import community_world as world, world_addresses as addresses, world_town as town


def state(connection, neighborhood=None):
    response = connection.get('/api/social/world/housing', params={
        'neighborhood': neighborhood} if neighborhood is not None else {})
    assert response.status_code == 200, response.text
    return response.json()


def housing(connection, action, **body):
    return send(connection, 'social/world/housing-' + action, body)


def make_friends(alice, alice_id, bob, bob_id):
    assert send(alice, 'social/friend', {'peer_id': bob_id, 'action': 'request'}).status_code == 200
    assert send(bob, 'social/friend', {'peer_id': alice_id, 'action': 'accept'}).status_code == 200


def open_test_district(owner):
    """Keep a full earlier test neighborhood from consuming this test's vacancies."""
    with closing(auth.db()) as conn, conn:
        conn.execute('BEGIN IMMEDIATE')
        district = addresses.districts(conn)
        addresses.assign(conn,owner,district,0)
        return district


def test_invite_and_swap_keep_owner_decor_pet_and_door_policy(client):
    alice = account(client)
    token, entry = join(client)
    assert command(client,token,'settings',title='我的原家',welcome='你好',access='private',show_wardrobe=False).status_code == 200
    assert send(client,'social/world/cottage-pet',{'action':'settings','name':'椰椰','coat':'gray','follow':True}).status_code == 200
    layout = entry['home']['room_layout']
    layout['wall'] = 'rose'
    assert command(client,token,'room-save',layout=layout,revision=entry['home']['layout_revision']).status_code == 200
    open_test_district(alice['id'])
    with TestClient(cloud.app) as other:
        bob = account(other)
        first = state(client)['home']
        available = state(client)['vacancies']
        pending = housing(client,'invite',peer_id=bob['id'],lot=available[0])
        assert pending.status_code == 403, pending.text
        make_friends(client,alice['id'],other,bob['id'])
        offered = housing(client,'invite',peer_id=bob['id'],lot=available[0])
        assert offered.status_code == 200, offered.text
        invite_id = offered.json()['id']
        assert housing(client,'answer',id=invite_id,decision='accept').status_code == 403
        accepted = housing(other,'answer',id=invite_id,decision='accept')
        assert accepted.status_code == 200, accepted.text
        second = accepted.json()['home']
        assert second == {'neighborhood':first['neighborhood'],'lot':available[0]}
        swap = housing(client,'swap',peer_id=bob['id'])
        assert swap.status_code == 200, swap.text
        transaction = swap.json()['id']
        assert housing(other,'answer',id=transaction,decision='accept').status_code == 200
        assert housing(other,'answer',id=transaction,decision='accept').status_code == 200
        assert state(other)['home'] == first and state(client)['home'] == second
        actual = command(client,token,'heartbeat').json()['home']
        assert actual['title'] == '我的原家' and actual['access'] == 'private'
        assert actual['room_layout']['wall'] == 'rose'
        assert client.get('/api/social/world/pet').json()['pet']['name'] == '椰椰'


def test_two_accounts_cannot_take_the_same_house_and_random_retry_is_stable(client):
    owner = account(client)
    join(client)
    with TestClient(cloud.app) as other:
        account(other)
        join(other)
        district = open_test_district(owner['id'])
        lot = state(client,district)['vacancies'][0]
        with ThreadPoolExecutor(max_workers=2) as workers:
            futures = [workers.submit(housing, connection, 'move', neighborhood=district, lot=lot)
                       for connection in (client,other)]
            responses = [future.result() for future in futures]
        assert sorted(response.status_code for response in responses) == [200,400]
        assert sum(state(connection)['home'] == {'neighborhood':district,'lot':lot} for connection in (client,other)) == 1
        first = send(client,'social/world/housing-move',{'neighborhood':district,'random':True},'random-retry-key')
        second = send(client,'social/world/housing-move',{'neighborhood':district,'random':True},'random-retry-key')
        assert first.status_code == second.status_code == 200
        assert first.json()['home'] == second.json()['home']


def test_old_addresses_are_migrated_once_and_all_doors_connect_to_main_paths(client):
    alice = account(client)
    with closing(auth.db()) as conn, conn:
        # Model a home from the fixed twelve-lot release and an already completed move.
        conn.execute('INSERT INTO world_homes(owner_id,title) VALUES(?,?)',(alice['id'],'迁移测试住宅'))
        row = conn.execute('SELECT id FROM world_homes WHERE owner_id=?',(alice['id'],)).fetchone()
        expected = divmod(row['id']-1, 12)
        query = 'SELECT owner_id FROM world_addresses WHERE neighborhood=? AND lot=?'
        previous = conn.execute(query,expected).fetchone()
        addresses.init(conn)
        actual = addresses.address(conn,alice['id'])
        if previous:
            assert conn.execute(query,expected).fetchone()[0] == previous[0]
            assert conn.execute(query,(actual['neighborhood'],actual['lot'])).fetchone()[0] == alice['id']
        else:
            assert actual == {'neighborhood':expected[0], 'lot':expected[1]}
        addresses.assign(conn,alice['id'],99,17)
        addresses.init(conn)
        assert addresses.address(conn,alice['id']) == {'neighborhood':99,'lot':17}
        conn.execute('DELETE FROM world_addresses WHERE owner_id=?',(alice['id'],))
        conn.execute('DELETE FROM world_homes WHERE owner_id=?',(alice['id'],))
    spawn = town.DATA['spawn']
    assert town.DATA['version'] == 3 and len(town.DATA['lots']) == 19
    for px,py in town.DATA['lots']:
        assert world.route_distance('city',spawn,(px,py)) is not None
    for point in town.DATA['places']:
        assert world.route_distance('city',spawn,point['target']) is not None, point
