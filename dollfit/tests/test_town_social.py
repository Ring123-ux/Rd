import secrets

from fastapi.testclient import TestClient

from test_cloud import account, client, cloud, picture, profile, send
from test_community import isolated_auth_attempts
from test_studio import publish_doll, read as read_studio, write as write_studio
from test_world import join, command


def test_friend_request_connects_the_post_to_one_shared_chat(client, isolated_auth_attempts):
    author = account(client)
    post = send(client,'social/post',{'text':'暖木新衣','photos':[picture()]}).json()['id']
    with TestClient(cloud.app) as visitor:
        friend = account(visitor)
        payload = {'peer_id':author['id'],'action':'request','post_id':post,'greeting':'想认识同娃体的朋友'}
        assert send(visitor,'social/friend',payload).status_code == 200
        assert send(visitor,'social/friend',{**payload,'greeting':'重复提交'}).status_code == 200
        requests = client.get('/api/social/contacts').json()['requests']
        req = next(row for row in requests if row['id']==friend['id'])
        assert req['greeting']==payload['greeting'] and req['card']['id']==post
        for _ in range(2):
            assert send(client,'social/friend',{'peer_id':friend['id'],'action':'accept'}).status_code == 200
        chat = visitor.get('/api/social/messages/'+author['id']).json()['messages']
        assert len(chat)==1 and chat[0]['card']['id']==post
        assert send(client,'social/delete',{'post_id':post}).status_code==200
        refreshed = visitor.get(f"/api/social/messages/{author['id']}?after={chat[0]['id']}&cards={chat[0]['id']}").json()
        assert refreshed['cards'][str(chat[0]['id'])]=={'type':'post','unavailable':True}


def test_body_search_respects_owned_profiles_and_public_cards(client, isolated_auth_attempts):
    account(client)
    own = profile(client)
    publish_doll(client,own)
    with TestClient(cloud.app) as other:
        owner = account(other)
        matching = profile(other)
        public = publish_doll(other,matching)
        look = send(other,'social/post',{'text':'同体娃衣','photos':[picture()],
                    'look':{'doll_id':public['id'],'source':'real'}}).json()['id']
        match = read_studio(client,'body-matches?profile='+own['id'])
        assert public['id'] in [row['id'] for row in match['dolls']]
        assert look in [post['id'] for post in match['posts']]
        assert other.get('/api/social/studio/body-matches?profile='+own['id']).status_code==404
        write_studio(other,'doll-save',{'profile_id':matching['id'],'name':'草莓','brand':'自制',
                     'model':'17cm特体','body_version':'一代','visible':False})
        hidden = read_studio(client,'body-matches?model=１７ｃｍ特体')
        assert all(row['owner']['id']!=owner['id'] for row in hidden['dolls'])
        assert look not in [post['id'] for post in hidden['posts']]


def test_guest_note_survives_offline_host_and_retries(client, isolated_auth_attempts):
    owner = account(client)
    token,_ = join(client)
    assert send(client,'social/world/settings',{'title':'开放测试小家','access':'public','show_wardrobe':False,
               'allow_guestbook':True}).status_code == 200
    command(client,token,'leave')
    with TestClient(cloud.app) as visitor:
        guest=account(visitor)
        visit,_ = join(visitor)
        key=secrets.token_hex(16)
        payload={'owner_id':owner['id'],'client_id':visit,'text':'小猫真可爱'}
        assert send(visitor,'social/world/guestbook-write',payload,key).status_code==403
        assert visitor.get('/api/social/world/visit/'+owner['id']).status_code==403
        assert send(client,'social/friend',dict(peer_id=guest['id'],action='request')).is_success
        assert send(visitor,'social/friend',dict(peer_id=owner['id'],action='accept')).is_success
        assert visitor.get('/api/social/world/visit/'+owner['id']).status_code==200
        assert command(visitor,visit,'enter',room='home:'+owner['id']).status_code==200
        one=send(visitor,'social/world/guestbook-write',payload,key)
        two=send(visitor,'social/world/guestbook-write',payload,key)
        assert one.status_code==200 and one.json()==two.json()
        assert visitor.get('/api/social/world/guestbook').json()['notes']==[]
        assert send(visitor,'social/world/guestbook-read',one.json()).status_code==404
        box=client.get('/api/social/world/guestbook').json()
        assert box['unread']==1 and len(box['notes'])==1 and box['notes'][0]['text']==payload['text']
        assert send(client,'social/world/guestbook-read',one.json()).status_code==200
        assert client.get('/api/social/world/guestbook-unread').json()=={'unread':0}
