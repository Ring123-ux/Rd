from contextlib import closing
import secrets
import time

from fastapi.testclient import TestClient
from test_cloud import account, auth, client, cloud, picture, profile, send
from runtime import community_world as world


def join(connection, token=None):
    token = token or secrets.token_hex(16)
    response = send(connection, 'social/world/join', {'client_id': token})
    assert response.status_code == 200, response.text
    return token, response.json()


def command(connection, token, path, **body):
    return send(connection, 'social/world/' + path, {'client_id': token, **body})


def settings(connection, **values):
    return send(connection, 'social/world/settings', {
        'title': '春日小衣之家', 'welcome': '欢迎来玩', 'access': 'friends',
        'show_wardrobe': False, 'palette': 'sage', 'outfit': 'sky', 'hair': 'black', 'skin': 'cocoa', **values})


def make_friends(a, au, b, bu):
    assert send(a, 'social/friend', {'peer_id': bu['id'], 'action': 'request'}).status_code == 200
    assert send(b, 'social/friend', {'peer_id': au['id'], 'action': 'accept'}).status_code == 200


def test_guest_cannot_create_home_or_read_presence(client):
    assert client.get('/world.html').status_code == 200
    assert client.get('/world-map.js').status_code == 200
    assert client.get('/api/social/world/bootstrap').status_code == 401
    assert send(client, 'social/world/join', {'client_id': secrets.token_hex(16)}).status_code == 401
    account(client)
    assert client.get('/api/social/world/bootstrap').json()['enrolled'] is False
    assert client.post('/api/social/world/join', json={'client_id': secrets.token_hex(16)}).status_code == 403


def test_join_is_opt_in_and_does_not_reallocate_the_house(client):
    owner = account(client)
    token, first = join(client)
    assert first['home']['access'] == 'friends'
    assert first['home']['show_wardrobe'] is False
    assert first['room'] == 'home:' + owner['id']
    assert settings(client, title='一直住在这里').status_code == 200
    with closing(auth.db()) as conn:
        sequence = conn.execute("SELECT seq FROM sqlite_sequence WHERE name='world_homes'").fetchone()[0]
    _, second = join(client)
    assert second['home']['title'] == '一直住在这里'
    assert (second['home']['lot'], second['home']['neighborhood']) == (first['home']['lot'], first['home']['neighborhood'])
    with closing(auth.db()) as conn:
        assert conn.execute("SELECT seq FROM sqlite_sequence WHERE name='world_homes'").fetchone()[0] == sequence
    assert command(client, token, 'leave').status_code == 400


def test_house_and_wardrobe_permissions_are_independent(client):
    alice = account(client)
    at, _ = join(client)
    private = profile(client)
    with TestClient(cloud.app) as other:
        bob = account(other)
        bt, _ = join(other)
        assert command(other, bt, 'enter', room='home:' + alice['id']).status_code == 403
        make_friends(client, alice, other, bob)
        response = command(other, bt, 'enter', room='home:' + alice['id'])
        assert response.status_code == 200
        assert response.json()['visiting']['welcome'] == ''
        assert private['id'] not in response.text and 'measurements' not in response.text
        assert other.get('/api/social/world/wardrobe/' + alice['id']).status_code == 403
        assert settings(client, show_wardrobe=True).status_code == 200
        assert other.get('/api/social/world/wardrobe/' + alice['id']).status_code == 200
        assert settings(client, access='private', show_wardrobe=True).status_code == 200
        ejected = command(other, bt, 'heartbeat').json()
        assert ejected['ejected'] and ejected['room'] == 'city'
        assert other.get('/api/social/world/wardrobe/' + alice['id']).status_code == 403


def test_only_published_looks_appear_in_visiting_wardrobe(client):
    owner = account(client)
    join(client)
    private = profile(client)
    assert settings(client, access='public', show_wardrobe=True).status_code == 200
    post = send(client, 'social/post', {'text': '公开小裙子', 'photos': [picture()], 'look': {'source': 'real', 'style': '森系'}}).json()['id']
    send(client, 'social/post', {'text': '普通文字动态'})
    with TestClient(cloud.app) as other:
        bob = account(other)
        bt, _ = join(other)
        assert command(other, bt, 'enter', room='home:' + owner['id']).status_code == 403
        make_friends(client, owner, other, bob)
        assert command(other, bt, 'enter', room='home:' + owner['id']).status_code == 200
        response = other.get('/api/social/world/wardrobe/' + owner['id'])
        assert response.status_code == 200
        assert [p['id'] for p in response.json()['posts']] == [post]
        assert private['id'] not in response.text
        assert other.get(private['photos']['front']).status_code == 404
        assert other.get(response.json()['posts'][0]['photos'][0]).status_code == 200


def test_blocking_removes_presence_and_revokes_visits(client):
    alice = account(client)
    at, _ = join(client)
    settings(client, access='public', show_wardrobe=True)
    with TestClient(cloud.app) as other:
        bob = account(other)
        bt, _ = join(other)
        make_friends(client, alice, other, bob)
        command(other, bt, 'enter', room='home:' + alice['id'])
        assert bob['id'] in {p['user']['id'] for p in command(client, at, 'heartbeat').json()['players']}
        assert send(client, 'social/block', {'peer_id': bob['id'], 'blocked': True}).status_code == 200
        assert command(other, bt, 'heartbeat').json()['ejected']
        assert bob['id'] not in {p['user']['id'] for p in command(client, at, 'heartbeat').json()['players']}
        assert other.get('/api/social/world/wardrobe/' + alice['id']).status_code == 403


def cabinet_cell():
    cabinet=next(i for i in world.rooms.default()['items'] if i['type']=='wardrobe')
    return [cabinet['x'], cabinet['y']+1]


def test_authoritative_moves_reject_walls_teleports_and_invalid_coordinates(client):
    account(client)
    token, _ = join(client)
    response = command(client, token, 'move', steps=[[11, 13]])
    assert response.status_code == 200 and response.json()['y'] == 13
    for steps in ([cabinet_cell()], [[True, 12]], [[11.0, 12]], [[11, 10]], [[11,12]]*5):
        assert command(client, token, 'move', steps=steps).status_code == 400
    assert not world.walkable('home:x', *cabinet_cell())
    assert not world.walkable('city', 7, 7)
    assert not world.walkable('city', 37, 41)
    assert world.walkable('city', *world.town.DATA['spawn'])


def test_new_window_has_lease_old_window_cannot_move_or_leave(client):
    account(client)
    first, _ = join(client)
    second, _ = join(client)
    for action in ('heartbeat', 'leave', 'move'):
        assert command(client, first, action, steps=[[11,13]]).status_code == 400
    assert command(client, second, 'heartbeat').status_code == 200


def test_expired_presence_is_not_counted_as_online(client):
    alice = account(client)
    at, initial = join(client)
    command(client, at, 'enter', room='city', neighborhood=initial['neighborhood'])
    with TestClient(cloud.app) as other:
        bob = account(other)
        bt, _ = join(other)
        command(other, bt, 'enter', room='city', neighborhood=initial['neighborhood'])
        with closing(auth.db()) as conn, conn:
            conn.execute('UPDATE world_presence SET seen=? WHERE user_id=?', (time.time()-world.TTL-1, bob['id']))
        state = command(client, at, 'heartbeat').json()
        assert alice['id'] in {p['user']['id'] for p in state['players']}
        assert bob['id'] not in {p['user']['id'] for p in state['players']}
        assert any(h['owner']['id'] == bob['id'] for h in state['houses']) or initial['neighborhood'] != command(other, bt, 'heartbeat').json()['home']['neighborhood']


def test_settings_validate_types_and_survive_rejoining(client):
    account(client)
    token, _ = join(client)
    assert settings(client, access='everyone').status_code == 400
    assert settings(client, show_wardrobe='true').status_code == 400
    assert settings(client, palette='<script>').status_code == 400
    assert settings(client, title='x'*25).status_code == 400
    assert settings(client).status_code == 200
    _, state = join(client)
    assert state['home']['palette'] == 'sage' and state['home']['skin'] == 'cocoa'
    assert command(client, token, 'enter', room='city', neighborhood=99999).status_code == 400


def test_reports_are_idempotent_and_admin_only(client):
    account(client)
    join(client)
    with TestClient(cloud.app) as other:
        peer = account(other)
        body = {'peer_id': peer['id'], 'reason': '需要管理员核对的打扰行为'}
        rid = secrets.token_hex(16)
        first = send(client, 'social/world/report', body, rid)
        assert first.status_code == 200
        assert send(client, 'social/world/report', body, rid).json()['id'] == first.json()['id']
        assert other.get('/api/social/world/reports').status_code == 404
        assert send(other, 'social/world/report-resolve', {'id': first.json()['id']}).status_code == 400
        with closing(auth.db()) as conn, conn:
            conn.execute('UPDATE users SET admin=1 WHERE id=?', (peer['id'],))
        rows = other.get('/api/social/world/reports').json()['reports']
        assert any(r['id'] == first.json()['id'] for r in rows)
        assert send(other, 'social/world/report-resolve', {'id': first.json()['id']}).status_code == 200
        assert all(r['id'] != first.json()['id'] for r in other.get('/api/social/world/reports').json()['reports'])


def sync(connection, token, state, sequence, target):
    return command(connection, token, 'sync', room=state['room'], neighborhood=state['neighborhood'],
                   sequence=sequence, target=target, direction='up')


def test_local_motion_sync_is_idempotent_and_rejects_late_sequences(client):
    owner = account(client)
    token, state = join(client)
    first = sync(client, token, state, 1, [11, 13])
    assert first.status_code == 200 and first.json()['motion_ack'] == 1
    assert first.json()['y'] == 13 and not first.json()['motion_corrected']
    duplicate = sync(client, token, state, 1, [11, 12]).json()
    assert duplicate['y'] == 13
    with closing(auth.db()) as conn, conn:
        conn.execute('UPDATE world_presence SET moved=? WHERE user_id=?', (time.time()-1, owner['id']))
    newer = sync(client, token, state, 3, [11, 12]).json()
    assert newer['y'] == 12
    older = sync(client, token, state, 2, [11, 13]).json()
    assert older['y'] == 12 and older['motion_ack'] == 3


def test_offline_return_reconciles_latest_position_but_not_walls_or_fast_teleports(client):
    owner = account(client)
    token, state = join(client)
    assert sync(client, token, state, 1, [18, 5]).json()['motion_corrected']
    with closing(auth.db()) as conn, conn:
        conn.execute('UPDATE world_presence SET moved=? WHERE user_id=?', (time.time()-10, owner['id']))
    returned = sync(client, token, state, 2, [18, 5]).json()
    assert (returned['x'], returned['y']) == (18, 5) and not returned['motion_corrected']
    wall = sync(client, token, state, 3, cabinet_cell()).json()
    assert wall['motion_corrected'] and (wall['x'], wall['y']) == (18, 5)
    changed_room = command(client, token, 'sync', room='city', neighborhood=0, sequence=4, target=[21, 32]).json()
    assert changed_room['motion_corrected'] and changed_room['room'] == state['room']


def test_reconnecting_sync_rechecks_house_permissions(client):
    alice = account(client)
    join(client)
    settings(client, access='public', show_wardrobe=True)
    with TestClient(cloud.app) as other:
        bob = account(other)
        bt, _ = join(other)
        make_friends(client, alice, other, bob)
        state = command(other, bt, 'enter', room='home:'+alice['id']).json()
        settings(client, access='private')
        reconnect = sync(other, bt, state, 1, [11, 13]).json()
        assert reconnect['ejected'] and reconnect['room'] == 'city'
        assert other.get('/api/social/world/wardrobe/'+alice['id']).status_code == 403


def test_slow_reply_does_not_discard_walking_time_already_accumulated(client):
    owner = account(client)
    token, state = join(client)
    with closing(auth.db()) as conn, conn:
        conn.execute('UPDATE world_presence SET moved=? WHERE user_id=?', (time.time()-4, owner['id']))
    assert not sync(client, token, state, 1, [11,13]).json()['motion_corrected']
    # The next latest target includes time spent walking while the first reply was delayed.
    latest = sync(client, token, state, 2, [18,5]).json()
    assert not latest['motion_corrected'] and (latest['x'],latest['y']) == (18,5)
