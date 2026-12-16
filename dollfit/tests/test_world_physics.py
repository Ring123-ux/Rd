"""Real endpoint checks for precise motion; legacy integer clients retain compatibility."""
from contextlib import closing
import pytest
from test_world import client, account, auth, join, command, send
from runtime import world_physics as physics, world_room


def test_floor_accessories_block_steps_but_still_stack_on_tables():
    for kind, spec in world_room.CATALOG.items():
        item = dict(id='probe', type=kind, x=6, y=6, rotation=0, tone='cream')
        layout = dict(wall='cream', floor='oak', items=[item])
        w, h = world_room.dimensions(item)
        solid = kind not in ('rug', 'wovenrug', 'painting', 'clock')
        assert world_room.blocked(layout, 6+w//2, 6+h//2) == solid, kind
        if spec.get('small'):
            world_room.validate(layout)
            with pytest.raises(ValueError):
                world_room.validate(layout, occupied=[(6, 6)])
            layout['items'].append(dict(item, id='support', type='table'))
            world_room.validate(layout)


def credit(user):
    with closing(auth.db()) as conn, conn:
        conn.execute('UPDATE world_presence SET moved=moved-30 WHERE user_id=?', (user['id'],))


def precise(c, token, sequence, origin, trail, room, **extra):
    neighborhood = c.get('/api/social/world/state',params={'client_id':token}).json()['neighborhood']
    return command(c, token, 'sync', motion_mode='continuous-v1', room=room, neighborhood=neighborhood,
                   sequence=sequence, origin=origin, trail=trail, target=trail[-1] if trail else origin, **extra)


def test_precise_position_survives_heartbeat_and_lost_ack_without_moving_twice(client):
    user = account(client)
    token, s = join(client)
    credit(user)
    first = precise(client, token, 1, [11, 14], [[11.23, 13.71]], s['room'])
    assert first.status_code == 200, first.text
    assert not first.json()['motion_corrected']
    assert first.json()['fx'] == 11.23 and first.json()['fy'] == 13.71
    assert first.json()['x'] == 11 and first.json()['y'] == 14
    # Simulates first response disappearing while the player keeps walking.
    second = precise(client, token, 2, [11, 14], [[11.46, 13.42]], s['room'])
    assert second.status_code == 200 and not second.json()['motion_corrected'], second.text
    result = command(client, token, 'heartbeat').json()
    assert (result['fx'], result['fy']) == (11.46, 13.42)
    assert result['players'][0]['fx'] == 11.46
    retry = precise(client, token, 2, [0, 0], [[20, 20]], s['room'])
    assert retry.json()['fx'] == 11.46
    # A scene transition clears precision instead of leaking the old room's feet.
    city = command(client, token, 'enter', room='city').json()
    from runtime import world_town as town
    x,y = town.DATA['spawn']
    assert (city['fx'], city['fy']) == (x,y)
    step = next((a,b) for a,b in ((x-1,y),(x+1,y),(x,y-1),(x,y+1)) if town.walkable(a,b))
    assert command(client, token, 'move', steps=[list(step)]).status_code == 200
    assert command(client, token, 'heartbeat').json()['fx'] == step[0]


def test_continuous_trace_rejects_walls_corner_cuts_wrong_origin_and_excess_speed(client):
    user = account(client)
    token, s = join(client)
    credit(user)
    room = s['room']
    # Valid endpoints, but a direct line crosses the desk.
    forbidden = precise(client, token, 1, [11, 14], [[16, 1]], room)
    assert forbidden.status_code == 200 and forbidden.json()['motion_corrected']
    wrong = precise(client, token, 2, [8, 14], [[8, 13.5]], room)
    assert wrong.status_code == 200 and wrong.json()['motion_corrected']
    with closing(auth.db()) as conn, conn:
        conn.execute('UPDATE world_presence SET moved=? WHERE user_id=?', (__import__('time').time(), user['id']))
    fast = precise(client, token, 3, [11, 14], [[14, 14]], room)
    assert fast.json()['motion_corrected'] and fast.json()['fx'] == 11
    # Geometric test for a diagonal whose endpoints are clear but feet clip a corner.
    open_cell = lambda x,y: (x,y) != (4,4)
    assert not physics.straight(open_cell, [3,4], [4,3])
    assert physics.straight(open_cell, [2,2], [3,3])


def test_rejoin_resets_precise_motion_and_nickname_changes_account_not_house(client):
    user = account(client)
    token, s = join(client)
    credit(user)
    assert precise(client, token, 1, [11,14], [[11.25,13.75]], s['room']).status_code == 200
    assert send(client, 'social/member-settings', {'nickname':'棉花糖', 'signature':'保留我的签名'}).status_code == 200
    assert send(client, 'social/member-settings', {'nickname':'奶油布丁'}).status_code == 200
    assert client.get('/api/bootstrap').json()['user']['display_name'] == '奶油布丁'
    member = client.get('/api/social/member/'+user['id']).json()
    assert member['user']['signature'] == '保留我的签名'
    token, again = join(client)
    assert (again['fx'], again['fy']) == (11,14)
    assert again['home']['title'] == s['home']['title']
    assert again['home']['owner']['display_name'] == '奶油布丁'
    assert again['players'][0]['user']['id'] == user['id']


@pytest.mark.parametrize('target', [[True,14], ['11',14], [1e200,14], [None,14]])
def test_precise_positions_reject_non_numeric_or_unbounded_values(client,target):
    account(client)
    token, s = join(client)
    response=command(client,token,'sync',motion_mode='continuous-v1',room=s['room'],neighborhood=0,
                     sequence=1,origin=[11,14],trail=[target],target=target)
    assert response.status_code == 400


def test_furniture_placement_cannot_overlap_fractional_feet(client):
    user = account(client)
    token, s = join(client)
    credit(user)
    response = precise(client,token,1,[11,14],[[11.30,14]],s['room'])
    assert not response.json()['motion_corrected']
    # Check the square footprint can occupy neighboring cells before its center does.
    assert physics.cells(11.34,14) == [(11,14),(12,14)]
    layout=s['home']['room_layout']
    layout['items'].append({'id':'foot-collision','type':'plant','x':11,'y':14,'rotation':0,'tone':'cream'})
    result=command(client,token,'room-save',revision=s['home']['layout_revision'],layout=layout)
    assert result.status_code == 400
