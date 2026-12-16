import json
import secrets
from pathlib import Path
import pytest
from test_cloud import client, account, auth, send
from test_world import command
from runtime import world_room as room

def test_new_furniture_and_finishes_save_without_changing_old_footprints(client):
    account(client)
    token = secrets.token_hex(16)
    state = command(client,token,'join',edition='village',entry='floor').json()
    value = state['visiting']['room_layout']
    assert send(client,'social/world/life',dict(action='buy',item='piano',shop='furniture-shop')).is_success
    value['floor']='tile'
    value['items'].append(dict(id='my-piano',type='piano',x=17,y=12,rotation=0,tone='honey'))
    response=command(client,token,'room-save',layout=value,revision=0)
    assert response.status_code==200,response.text
    assert response.json()['room_layout']['items'][-1]['type']=='piano'
    assert room.dimensions(dict(type='wardrobe',rotation=0))==(5,3)
    assert len(room.CATALOG)==60
    assert len(room.COLLECTION)==20
    for key,base,_ in room.COLLECTION:
        assert room.dimensions(dict(type=key,rotation=0))==room.dimensions(dict(type=base,rotation=0))
    assert {'rose','iris','daisy','tulip'} <= room.CATALOG.keys()

def test_hanging_art_uses_real_walls_and_does_not_cover_windows(client):
    account(client)
    token = secrets.token_hex(16)
    state = command(client,token,'join',edition='village',entry='floor').json()
    value = state['visiting']['room_layout']
    assert send(client,'social/world/life',dict(action='buy',item='painting',shop='furniture-shop')).is_success
    art=dict(id='my-wall-art',type='painting',x=6,y=1,rotation=0,tone='cream')
    value['items'].append(art)
    assert command(client,token,'room-save',layout=value,revision=0).status_code==400
    art.update(x=13,y=1)
    assert command(client,token,'room-save',layout=value,revision=0).status_code==200

def test_public_baked_assets_use_versioned_revalidating_urls(client):
    root=Path(__file__).resolve().parents[1]
    meta=json.loads((root/'assets/mosslight/manifest.json').read_text(encoding='utf-8'))
    assert len(meta['frames'])==36 and len(meta['room_shells'])==24
    url=meta['atlases']['cream']
    assert '?v=' in url
    response=client.get(url)
    assert response.status_code==200 and response.content[:4]==b'RIFF'
    assert response.headers['content-type'].startswith('image/webp')
    assert client.get(url,headers={'If-None-Match':response.headers['etag']}).status_code==304

def test_test_fixture_does_not_disable_real_login_throttling(client):
    for _ in range(30):auth.rate_limit('mosslight-rate-check')
    with pytest.raises(ValueError,match='15'):auth.rate_limit('mosslight-rate-check')
