"""Tests for website-only town features. Each case uses a disposable database."""
from types import SimpleNamespace
from fastapi.testclient import TestClient
from test_cloud import account, client, cloud, picture, send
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
    assert ok(client,'switch',item=base['active'])['active'] == base['active']


def test_pets_and_furniture_stock(client):
    account(client)
    opts = dict(client_id='a'*32, entry='floor', edition='village')
    initial = send(client,'social/world/join',opts).json()
    home = initial['home']
    assert home['room_layout']['items'] == []
    opts.update(revision=home['layout_revision'], layout=home['room_layout'])
    bed = dict(id='bed-1',type='bed',x=2,y=2,rotation=0,tone='cream')
    opts['layout']['items'].append(bed)
    assert not send(client,'social/world/room-save',opts).is_success
    ok(client,'buy',item='bed',shop='furniture-shop')
    placed=send(client,'social/world/room-save',opts)
    assert placed.is_success, placed.text
    opts.update(revision=placed.json()['layout_revision'])
    bed.update(x=8,rotation=1)
    assert send(client,'social/world/room-save',opts).is_success
    assert not action(client,'buy',item='golden',shop='florist').is_success
    dog=ok(client,'buy',item='golden',shop='clinic')
    assert dog['pets']['golden']=='follow'
    ok(client,'buy',item='lamb',shop='clinic')
    assert ok(client,'pet',item='lamb',mode='follow')['pets']==dict(lamb='follow',golden='home')
    assert ok(client,'stroke',item='lamb')['affection']['lamb']==1


def test_private_updates_and_designs(client,monkeypatch):
    monkeypatch.setenv('DOLLFIT_COMMUNITY','false')
    a=account(client)
    ok(client,'publish',scope='circle',body='朋友限定',photos=[picture()])
    feed='/api/'+PATH+'/feed?scope='
    private=client.get(feed+'circle').json()['items'][0]
    image=private['photos'][0]
    ok(client,'publish',scope='design',kind=2,tone=4,name='丁香背带裤')
    with TestClient(cloud.app) as other:
        b=account(other)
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
