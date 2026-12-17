"""Tests for website-only town features. Each case uses a disposable database."""
import json
from types import SimpleNamespace
from fastapi.testclient import TestClient
from test_cloud import account, auth, client, cloud, picture, send
from runtime import town_life as life

PATH = 'social/world/life'


def action(c, op, **kwargs):
    return send(c, PATH, dict(action=op, **kwargs))


def ok(c, op, **kwargs):
    res = action(c, op, **kwargs)
    assert res.status_code == 200, res.text
    return res.json()


def test_separate_plots_maturity_and_sale(client, monkeypatch):
    account(client)
    now = 12345678
    monkeypatch.setattr(life, 'time', SimpleNamespace(time=lambda: now))
    for i in range(6):
        item = list(life.FLOWERS)[i % 4]
        ok(client, 'buy', item='seed-'+item, shop='florist')
        state = ok(client, 'plant', item=item, index=i)
        now += 1
    assert len(state['plots']) == 6 and all(state['plots'])
    assert not action(client, 'plant', index=6, item='rose').is_success
    assert not action(client, 'plant', index=1, item='tulip').is_success
    assert not action(client, 'sell', item='rose').is_success
    now = 12345678 + 86399
    assert not action(client, 'harvest', index=0).is_success
    now += 1
    picked = ok(client, 'harvest', index=0)
    assert not action(client, 'harvest', index=1).is_success
    assert not action(client, 'harvest', index=0).is_success
    assert picked['bag']['rose'] == 1 and picked['plots'][0] is None
    sold = ok(client, 'sell', item='rose')
    assert sold['coins'] == state['coins'] + life.FLOWERS['rose'][2]
    assert sold['plots'][1:] == state['plots'][1:]


def test_doll_custom_price_and_default_switch(client):
    account(client)
    base = ok(client, 'doll', sex='未设置', kind='mint')
    assert base['v'] == 1
    assert not action(client, 'doll', sex='女', kind='tailored', photos={'left':picture()}).is_success
    body = dict(action='doll', sex='女', kind='tailored', photos={'front':picture()})
    custom = send(client, PATH, body, 'custom-once').json()
    assert custom['v'] == 0 and len(custom['dolls']) == 2
    assert send(client, PATH, body, 'custom-once').json()['dolls'] == custom['dolls']
    assert not send(client, PATH, body).is_success
    assert ok(client,'doll',id=custom['active'],sex='男',kind='tailored',name='树叶')['v'] == 0
    changed = ok(client, 'doll', id=custom['active'], kind='tailored', costume='mint')
    assert changed['v'] == 0 and 'costume' not in changed['dolls'][-1]
    assert ok(client,'switch',item=base['active'])['active'] == base['active']


def test_legacy_costumes_never_change_preset_identity(client):
    account(client)
    opts = dict(client_id='a'*32, entry='floor', edition='village')
    for kind in life.PRESETS:
        snapshot = ok(client, 'doll', kind=kind, costume='bjd-ink' if kind != 'bjd-ink' else 'sew-0-1')
        assert snapshot['v'] == 1 and 'costume' not in snapshot['dolls'][-1]
        current = send(client, 'social/world/join', opts).json()['players'][0]
        assert current['kind'] == kind and 'costume' not in current
    old = snapshot['dolls'][0]
    renamed = ok(client, 'doll', id=old['id'], kind=old['kind'], name='改名')
    assert renamed['dolls'][-1]['kind'] == old['kind']


def test_pets_and_furniture_stock(client):
    account(client)
    opts = dict(client_id='a'*32, entry='floor', edition='village')
    initial = send(client,'social/world/join',opts).json()
    home = initial['home']
    assert home['room_layout'] == life.rooms.default()
    assert client.get('/api/'+PATH).json()['bag']['bed'] == 1
    opts.update(revision=home['layout_revision'], layout=home['room_layout'])
    bed = dict(id='bed-1',type='bed',x=19,y=8,rotation=0,tone='cream')
    opts['layout']['items'].append(bed)
    assert not send(client,'social/world/room-save',opts).is_success
    ok(client,'buy',item='bed',shop='furniture-shop')
    placed=send(client,'social/world/room-save',opts)
    assert placed.is_success, placed.text
    opts.update(revision=placed.json()['layout_revision'])
    bed.update(x=21,y=14,rotation=1)
    assert send(client,'social/world/room-save',opts).is_success
    assert not action(client,'buy',item='golden',shop='florist').is_success
    dog=ok(client,'buy',item='golden',shop='clinic')
    assert dog['pets']['golden']=='follow'
    ok(client,'buy',item='lamb',shop='clinic')
    assert ok(client,'pet',item='lamb',mode='follow')['pets']==dict(lamb='follow',golden='home')
    assert ok(client,'stroke',item='lamb')['affection']['lamb']==1


def test_restore_empty_start_once_around_purchases(client):
    uid = account(client)['id']
    opts = dict(client_id='b'*32, entry='floor', edition='village')
    send(client,'social/world/join',opts).raise_for_status()
    purchased = dict(id='room-bought', type='bed', x=2, y=3, rotation=0, tone='cream')
    with auth.db() as conn:
        state = life.load(conn, uid)
        state.pop('starter_v2')
        state.update(bag={'bed':1}, coins=123)
        life.save(conn, uid, state)
        conn.execute('UPDATE world_homes SET layout=? WHERE owner_id=?',
                     (json.dumps(dict(items=[purchased], wall='cream', floor='oak')),uid))
    for _ in range(2):
        home = send(client,'social/world/join',opts).json()['home']
        items = life.rooms.validate(home['room_layout'])['items']
        assert purchased in items and len(items)==1+len(life.rooms.default()['items'])
        state = client.get('/api/'+PATH).json()
        assert state['bag']['bed']==2 and state['coins']==123


def test_private_updates_and_designs(client,monkeypatch):
    monkeypatch.setenv('DOLLFIT_COMMUNITY','false')
    a=account(client)
    ok(client,'publish',scope='square',body='小镇见',photos=[picture()])
    ok(client,'publish',scope='circle',body='朋友限定',photos=[picture()])
    feed='/api/'+PATH+'/feed?scope='
    private=client.get(feed+'circle').json()['items'][0]
    image=private['photos'][0]
    ok(client,'publish',scope='design',kind=2,tone=4,name='丁香背带裤')
    with TestClient(cloud.app) as other:
        b=account(other)
        public=other.get(feed+'square').json()['items'][0]
        assert public['body']=='小镇见' and public['by']['id']==a['id']
        assert other.get(public['photos'][0]).headers['content-type']=='image/jpeg'
        ok(other,'publish',scope='square',body='你好')
        assert client.get(feed+'square').json()['items'][0]['by']['id']==b['id']
        assert other.get(feed+'design').json()['items'][0]['sketch']['name']=='丁香背带裤'
        assert other.get(feed+'circle').json()['items']==[]
        assert other.get(image).status_code==404
        assert not action(other,'like',post=private['id'],on=True).is_success
        assert send(client,'social/friend',dict(peer_id=b['id'],action='request')).is_success
        assert send(other,'social/friend',dict(peer_id=a['id'],action='accept')).is_success
        assert other.get(feed+'circle').json()['items'][0]['body']=='朋友限定'
        assert other.get(image).headers['content-type']=='image/jpeg'
        ok(other,'like',post=private['id'],on=True)
        ok(other,'comment',post=private['id'],body='好看')
        msg=client.get(feed+'circle').json()['items'][0]
        assert msg['likes']==1 and msg['replies'][0]['by']['id']==b['id']
        assert not action(other,'delete',post=msg['id']).is_success
        ok(client,'delete',post=msg['id'])
        assert other.get(image).status_code==404


def test_knit_companions(client):
    account(client)
    for item in ('cloud-kitten', 'snow-bluebird'):
        ok(client, 'buy', item=item, shop='clinic')
        assert ok(client, 'pet', item=item, mode='follow')['pets'][item] == 'follow'
        assert ok(client, 'stroke', item=item)['affection'][item] == 1


def test_knit_emotes(client):
    from test_world import command, join
    account(client)
    with TestClient(cloud.app) as other:
        account(other)
        token, _ = join(client)
        second, _ = join(other)
        here = command(client, token, 'enter', room='place:park').json()
        command(other, second, 'enter', room='place:park', neighborhood=here['neighborhood']).raise_for_status()
        packet = dict(sequence=1, room='place:park', neighborhood=here['neighborhood'],
                      target=[here['x'], here['y']], direction='down')
        assert command(client, token, 'sync', **packet, emote='wink').is_success
        def active():
            return [p['emote']['name'] for p in command(other, second, 'heartbeat').json()['players'] if 'emote' in p]
        assert active() == ['wink']
        packet['sequence'] += 1
        assert command(client, token, 'sync', **packet, emote='invalid').status_code == 400
        with auth.db() as conn:
            conn.execute('UPDATE world_presence SET emote_at=emote_at-6')
        assert not active()
        command(client, token, 'leave').raise_for_status()
        command(other, second, 'leave').raise_for_status()


def test_house_catalog_and_doll_without_sex(client):
    account(client)
    state = ok(client, 'doll', kind='mint')
    assert state['dolls'][0]['sex'] == '未设置'
    state = ok(client, 'doll', kind='blue', sex='男')
    state = ok(client, 'doll', id=state['active'], kind='blue', name='蓝蓝')
    assert state['dolls'][-1]['sex'] == '男'
    assert len([k for k in state['prices'] if k.startswith('edition')]) == 20
    item = dict(type='edition01', id='star', x=520, y=552, floor=1, angle=123)
    plan = dict(house=1, items=[item], revision=0)
    assert not action(client, 'house', **plan).is_success
    assert not action(client, 'house', house=1).is_success
    ok(client,'buy_house',shop='furniture-shop',house=1)
    assert ok(client, 'house', house=1)['house'] == 1
    owned = ok(client, 'buy', item=item['type'], shop='furniture-shop')
    assert owned['coins'] == 1000 - state['prices'][item['type']] - state['house_prices']['1']
    assert not action(client, 'house', house=2, items=[], revision=0).is_success
    for n in (2,3):
        ok(client,'buy_house',shop='furniture-shop',house=n)
    assert not action(client, 'house', house=1, items=[item,dict(item,id='extra')],revision=0).is_success
    assert ok(client, 'house', **plan)['plans']['1']['items'] == [item]
    assert not action(client, 'house', **plan).is_success
    assert not action(client, 'house', house=1, items=[dict(item,floor=2)], revision=1).is_success
    assert ok(client, 'house', house=2)['plans']['1']['items'] == [item]
    assert not action(client, 'house', house=3, items=[item], revision=0).is_success
    single = dict(item, floor=0, x=668, y=930)
    assert ok(client, 'house', house=3, items=[single], revision=0)['plans']['3']['items'] == [single]
    assert not action(client, 'house', house=21).is_success


def test_house_purchases_are_owned_once_and_use_server_prices(client):
    uid = account(client)['id']
    state = client.get('/api/'+PATH).json()
    assert state['house'] == 0 and state['owned_houses'] == [0]
    assert len(state['house_prices']) == 20
    for bad in (True, '1', 0, -1, 21):
        assert not action(client, 'buy_house', house=bad, shop='furniture-shop').is_success
    assert not action(client,'buy_house',house=18,shop='greenhouse').is_success
    body = dict(action='buy_house',shop='furniture-shop',house=18,price=0)
    for _ in range(2):
        owned = send(client,PATH,body,'same-purchase-18').json()
        assert owned['coins'] == 940 and owned['v'] == 1
        assert owned['owned_houses'] == [0,18] and owned['house'] == 0
    assert not send(client,PATH,body).is_success
    assert ok(client,'house',house=18)['coins'] == 940
    assert ok(client,'house',house=0)['owned_houses'] == [0,18]
    with auth.db() as conn:
        data = life.load(conn,uid)
        data['coins'] = 84
        life.save(conn,uid,data)
    assert not action(client,'buy_house',house=1,shop='furniture-shop').is_success
    state = client.get('/api/'+PATH).json()
    assert state['coins']==84 and state['owned_houses']==[0,18]


def test_pre_shop_homes_keep_their_layout_when_unlocked(client):
    uid = account(client)['id']
    with auth.db() as conn:
        state = life.load(conn,uid)
        state.pop('owned_houses')
        state.update(house=4, plans={'4':dict(revision=3,items=[])})
        life.save(conn,uid,state)
    state = client.get('/api/'+PATH).json()
    assert state['house']==0 and state['owned_houses']==[0]
    assert not action(client,'house',house=4).is_success
    ok(client,'buy_house',house=4,shop='furniture-shop')
    assert ok(client,'house',house=4)['plans']['4']['revision']==3
