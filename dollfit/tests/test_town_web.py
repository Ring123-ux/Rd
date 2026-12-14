"""Website build. These checks exercise the same release settings as Docker."""
from fastapi.testclient import TestClient

from test_cloud import account, client, cloud, send, picture


def test_closet_is_private_and_retries_add_one_copy(client, monkeypatch):
    monkeypatch.setenv("DOLLFIT_COMMUNITY", "false")
    assert client.get('/api/closet').status_code == 401
    account(client)
    assert send(client, 'closet', {'name':'裙子','photo':'x'}).status_code == 400
    body = {'name':'花瓣裙','photo':picture()}
    key = "one-retry-20261213"
    created = send(client, 'closet', body, key)
    assert created.status_code == 200
    assert send(client, 'closet', body, key).json() == created.json()
    photo = '/api/closet/' + created.json()['id']
    assert client.get('/api/closet').json()['items'] == [{'name':'花瓣裙','photo':photo}]
    assert client.get(photo).headers['content-type'] == 'image/webp'
    with TestClient(cloud.app) as other:
        account(other)
        assert other.get('/api/closet').json()['items'] == []
        assert other.get(photo).status_code == 404


def test_web_only_offers_mutual_friend_chat(client, monkeypatch):
    monkeypatch.setenv("DOLLFIT_COMMUNITY", "false")
    alice = account(client)
    assert not client.get('/api/bootstrap').json()['features']['social_groups']
    for path in ('feed', 'groups', 'world/guestbook', 'studio/events', 'studio/dolls'):
        assert client.get('/api/social/'+path).status_code == 404
    for path in ('post','group-create','world/guestbook-write','world/settings'):
        assert send(client, 'social/'+path, {}).status_code == 404
    assert client.get('/community.html').url.path == '/index.html'
    assert client.get('/workbench.html').url.path == '/closet.html'
    with TestClient(cloud.app) as other:
        bob = account(other)
        text = {'peer_id':bob['id'],'text':'你好 🐰'}
        assert send(client, 'social/send', text).status_code == 403
        assert send(client, 'social/friend', {'peer_id':bob['id'],'action':'request'}).is_success
        assert other.get('/api/social/people?name='+alice['name']).json()['user']['relationship']=='incoming'
        assert send(other, 'social/friend', {'peer_id':alice['id'],'action':'accept'}).is_success
        assert send(client, 'social/send', text).is_success
        assert other.get('/api/social/conversations').json()['conversations'][0]['unread']==1
        rows=other.get('/api/social/messages/'+alice['id']).json()['messages']
        assert rows[-1]['text']==text['text']
        assert send(other, 'social/read', {'peer_id':alice['id'],'message_id':rows[-1]['id']}).is_success
        assert other.get('/api/social/conversations').json()['conversations'][0]['unread']==0


def test_cottage_web_entry_uses_open_floor(client):
    user = account(client)
    opts = {'client_id': 'b'*32, 'entry': 'floor'}
    initial = send(client, 'social/world/join', opts).json()
    assert initial['room'] == 'home:' + user['id']
    assert (initial['x'], initial['y']) == (17, 11)
    assert send(client, 'social/world/enter', dict(opts,room='city')).status_code == 200
    back = send(client, 'social/world/enter', dict(opts,room=initial['room'])).json()
    assert (back['x'], back['y']) == (17, 11)
