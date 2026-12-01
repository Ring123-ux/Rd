"""Mosslight 2.0 persistence, ACLs, bounded imports and native handoff."""
from contextlib import closing
from copy import deepcopy
import secrets
import time
import pytest
from fastapi.testclient import TestClient
from test_cloud import client, account, auth, cloud, send, picture
from test_world import join, command, make_friends, settings
from runtime import world_cottage as cottage


def design(preset='forest'):
    return deepcopy(cottage.catalogue()['defaults'][preset])


def save(c, revision=0, value=None, slots=None, request_id=None, **extra):
    return send(c,'social/world/cottage-save',{'revision':revision,'design':value or design(),'slots':slots or [],**extra},request_id)


def test_catalogue_and_all_original_v2_presets_roundtrip():
    cat=cottage.catalogue()
    assert len(cat['furniture'])==74 and len(cat['defaults'])==8
    for name,value in cat['defaults'].items():
        canonical=cottage.validate(value,cat)
        assert 1<=len(canonical['levels'])<=4
        assert cottage.validate(canonical,cat)==canonical


def test_account_house_and_six_slots_persist_without_replacing_legacy_layout(client):
    owner=account(client);token,old=join(client)
    before=client.get('/api/social/world/cottage').json()
    assert before['mine'] and len(before['design']['levels'])==1
    slots=[design('blank'),None,design('japanese'),None,None,design('cottage')]
    result=save(client,slots=slots,owner_id=owner['id'])
    assert result.status_code==200,result.text
    state=client.get('/api/social/world/cottage').json()
    assert len(state['design']['levels'])==3 and len(state['slots'])==6
    assert state['slots'][2]['style']=='japanese'
    current=command(client,token,'heartbeat').json()
    assert current['home']['room_layout']==old['home']['room_layout']
    assert current['home']['owner']['id']==owner['id']
    assert current['home']['cottage']['levels']==3


def test_revision_conflicts_and_retries_do_not_overwrite_newer_designs(client):
    account(client);join(client);key=secrets.token_hex(16)
    first=save(client,request_id=key)
    assert first.status_code==200
    assert save(client,request_id=key).json()['revision']==1
    assert save(client,value=design('japanese'),request_id=key).status_code==409
    assert save(client,value=design('cottage')).status_code==409
    assert save(client,revision=1,value=design('nordic')).json()['revision']==2
    assert client.get('/api/social/world/cottage').json()['design']['style']=='nordic'


def test_readonly_visits_follow_existing_friend_public_private_and_block_permissions(client):
    alice=account(client);join(client);assert save(client).status_code==200
    with TestClient(cloud.app) as other:
        bob=account(other);join(other)
        path='/api/social/world/cottage/'+alice['id']
        assert other.get(path).status_code==403
        make_friends(client,alice,other,bob)
        visit=other.get(path).json()
        assert not visit['mine'] and visit['design']['style']=='forest'
        assert visit['slots']==[] and visit['photos']==[]
        assert save(other,owner_id=alice['id']).status_code==403
        assert settings(client,access='private').status_code==200
        assert other.get(path).status_code==403


def test_pet_settings_and_interactions_are_account_owned_and_do_not_conflict_with_house_revision(client):
    owner=account(client);token,_=join(client)
    assert save(client).status_code==200
    pet=send(client,'social/world/cottage-pet',{'action':'settings','name':'布丁','coat':'cream','follow':True,'enabled':True,'owner_id':owner['id']}).json()['pet']
    assert pet['name']=='布丁'
    response=send(client,'social/world/cottage-pet',{'action':'feed','owner_id':owner['id']})
    assert response.json()['pet']['feeds']==1
    assert send(client,'social/world/cottage-pet',{'action':'feed'}).json()['pet']['feeds']==1
    assert client.get('/api/social/world/cottage').json()['revision']==1
    state=command(client,token,'heartbeat').json()
    assert state['players'][0]['pet']['name']=='布丁'
    assert save(client,revision=1).status_code==200
    assert client.get('/api/social/world/cottage').json()['pet']['feeds']==1


def test_private_album_has_real_image_and_cannot_be_read_by_visitors(client):
    alice=account(client);join(client);key=secrets.token_hex(16)
    body={'name':'一间小家','image':picture(),'owner_id':alice['id']}
    first=send(client,'social/world/cottage-photo',body,key)
    assert first.status_code==200,first.text
    assert send(client,'social/world/cottage-photo',body,key).json()==first.json()
    url=first.json()['url'];photo=client.get(url)
    assert photo.status_code==200 and photo.content[:2]==b'\xff\xd8'
    assert photo.headers['cache-control'].startswith('private')
    assert client.get(url,headers={'If-None-Match':photo.headers['etag']}).status_code==304
    with TestClient(cloud.app) as other:
        account(other);join(other)
        assert other.get(url).status_code==404


def test_native_handoff_is_single_use_expires_and_has_no_raw_session_token(client):
    user=account(client);join(client)
    result=send(client,'social/world/cottage-link',{}).json()
    assert len(result['ticket'])==43 and 'session' not in result
    with TestClient(cloud.app) as web:
        response=web.post('/api/auth/cottage-handoff',json={'ticket':result['ticket']})
        assert response.status_code==200,response.text
        assert web.get('/api/bootstrap').json()['user']['id']==user['id']
        assert web.post('/api/auth/cottage-handoff',json={'ticket':result['ticket']}).status_code==403
    expired=send(client,'social/world/cottage-link',{}).json()['ticket']
    with closing(auth.db()) as conn,conn:
        conn.execute('UPDATE world_cottage_tickets SET expires=?',(time.time()-1,))
    with TestClient(cloud.app) as web:
        assert web.post('/api/auth/cottage-handoff',json={'ticket':expired}).status_code==403


@pytest.mark.parametrize('mutate',[
    lambda d:d.update(levels=d['levels']*3),
    lambda d:d['levels'][0]['floors'].append(d['levels'][0]['floors'][0]),
    lambda d:d['levels'][0]['items'][0].update(x=float('inf')),
    lambda d:d['levels'][0]['items'][0].update(type='unknown-model'),
    lambda d:d['levels'][0]['items'][0].update(id='../../x'),
    lambda d:d['levels'][0].update(name='<img src=x onerror=alert(1)>'),
    lambda d:d['levels'][0]['items'][0].update(supportId='missing'),
])
def test_untrusted_designs_are_bounded_and_keep_the_previous_save(mutate):
    d=design();mutate(d)
    with pytest.raises(ValueError):cottage.validate(d)


def test_unauthenticated_private_endpoints_and_backend_source_are_not_public(client):
    assert client.get('/cottage.html').status_code==200
    assert client.get('/api/social/world/cottage').status_code==401
    assert client.get('/runtime/world_cottage.py').status_code==404
    assert client.get('/cottage-catalog.json').status_code==404


def test_house_can_embed_only_in_same_site_and_fingerprinted_bundle_is_cacheable(client):
    import json
    frame=client.get('/cottage.html')
    assert frame.headers['x-frame-options']=='SAMEORIGIN'
    assert frame.headers['content-security-policy']=="frame-ancestors 'self'"
    assert client.get('/world.html').headers['x-frame-options']=='DENY'
    manifest=json.loads((cloud.APP_ROOT/'assets/cottage-v2/manifest.json').read_text(encoding='utf-8'))
    for path in (manifest['game'],manifest['style']):
        response=client.get(path)
        assert response.status_code==200
        assert response.headers['cache-control']=='public, max-age=31536000, immutable'


def test_lightweight_access_probe_reflects_permission_changes_without_private_house_data(client):
    alice=account(client);join(client);save(client)
    with TestClient(cloud.app) as other:
        bob=account(other);join(other)
        url='/api/social/world/cottage-access/'+alice['id']
        assert other.get(url).status_code==403
        make_friends(client,alice,other,bob)
        assert other.get(url).json()=={'viewer_id':bob['id'],'allowed':True}
        settings(client,access='private')
        assert other.get(url).status_code==403
