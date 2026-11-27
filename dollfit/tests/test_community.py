from concurrent.futures import ThreadPoolExecutor
from contextlib import ExitStack, closing

import pytest
from fastapi.testclient import TestClient

from test_cloud import account, auth, client, cloud, picture, send
from runtime import community


@pytest.fixture(autouse=True)
def isolated_auth_attempts():
    # These scenarios create several independent accounts on the same loopback address.
    auth.init()
    with closing(auth.db()) as conn, conn:
        conn.execute('DELETE FROM attempts')
    yield
    with closing(auth.db()) as conn, conn:
        conn.execute('DELETE FROM attempts')


def friend(first, second, first_user, second_user):
    assert send(first, 'social/friend', {'peer_id': second_user['id'], 'action': 'request'}).status_code == 200
    assert send(second, 'social/friend', {'peer_id': first_user['id'], 'action': 'accept'}).status_code == 200


def test_feed_avatar_private_chat_and_moderation(client):
    assert client.get('/api/social/feed').status_code == 401
    alice = account(client)
    assert client.get('/api/bootstrap').json()['features']['social_groups'] is True
    with TestClient(cloud.app) as bob_client, TestClient(cloud.app) as stranger:
        bob = account(bob_client)
        account(stranger)
        assert send(client, 'social/member-settings', {'nickname': '棉花糖', 'avatar': picture()}).status_code == 200
        member = bob_client.get('/api/social/member/' + alice['id']).json()
        assert member['user']['display_name'] == '棉花糖'
        avatar = bob_client.get(member['user']['avatar'])
        assert avatar.status_code == 200 and avatar.headers['content-type'] == 'image/jpeg'
        assert bob_client.get(member['user']['avatar'], headers={'If-None-Match': avatar.headers['etag']}).status_code == 304

        payload = {'text': '分享今天的娃衣', 'photos': [picture()]}
        post = send(client, 'social/post', payload, 'post_request_01').json()['id']
        assert send(client, 'social/post', payload, 'post_request_01').json()['id'] == post
        feed = bob_client.get('/api/social/feed').json()
        item = next(row for row in feed['posts'] if row['id'] == post)
        assert bob_client.get(item['photos'][0]).status_code == 200
        assert send(bob_client, 'social/like', {'post_id': post, 'liked': True}).json()['likes'] == 1
        assert send(bob_client, 'social/comment', {'post_id': post, 'text': '好看！'}).status_code == 200
        comment = client.get('/api/social/comments/' + str(post)).json()['comments'][0]['id']
        assert send(stranger, 'social/delete-comment', {'post_id': post, 'comment_id': comment}).status_code == 403
        assert send(client, 'social/delete-comment', {'post_id': post, 'comment_id': comment}).status_code == 200

        request = {'peer_id': bob['id'], 'text': '', 'photo': picture()}
        sent = send(client, 'social/send', request, 'image_request_01').json()
        assert send(client, 'social/send', request, 'image_request_01').json() == sent
        history = bob_client.get('/api/social/messages/' + alice['id']).json()['messages']
        message = next(item for item in history if item['id'] == sent['id'])
        assert bob_client.get(message['photo']).status_code == 200
        assert stranger.get(message['photo']).status_code == 404
        assert bob_client.get('/api/social/conversations').json()['conversations'][0]['unread'] == 1
        assert send(bob_client, 'social/read', {'peer_id': alice['id'], 'message_id': sent['id']}).status_code == 200
        assert bob_client.get('/api/social/conversations').json()['conversations'][0]['unread'] == 0
        assert send(bob_client, 'social/block', {'peer_id': alice['id'], 'blocked': True}).status_code == 200
        assert send(client, 'social/send', request).status_code == 403
        assert bob_client.get(message['photo']).status_code == 403
        assert bob_client.get(member['user']['avatar'], headers={'If-None-Match': avatar.headers['etag']}).status_code == 404


def test_group_membership_invites_history_and_owner_transfer(client):
    alice = account(client)
    with ExitStack() as stack:
        others = [stack.enter_context(TestClient(cloud.app)) for _ in range(3)]
        bob_client, carol_client, stranger = others
        bob, carol, outsider = [account(connection) for connection in others]
        friend(client, bob_client, alice, bob)
        friend(bob_client, carol_client, bob, carol)
        payload = {'title': '娃衣下午茶', 'member_ids': [bob['id']]}
        group = send(client, 'social/group-create', payload, 'create_group_01').json()
        gid = group['id']
        assert send(client, 'social/group-create', payload, 'create_group_01').json()['id'] == gid
        assert stranger.get('/api/social/group/' + gid).status_code == 404
        assert send(stranger, 'social/group-send', {'group_id': gid, 'text': '闯入'}).status_code == 404
        assert send(client, 'social/group-invite', {'group_id': gid, 'member_ids': [outsider['id']]}).status_code == 403

        body = {'group_id': gid, 'text': '第一条群消息', 'photo': picture()}
        first = send(client, 'social/group-send', body, 'group_image_01').json()['id']
        assert send(client, 'social/group-send', body, 'group_image_01').json()['id'] == first
        assert bob_client.get('/api/social/groups').json()['groups'][0]['unread'] == 1
        assert send(bob_client, 'social/group-invite', {'group_id': gid, 'member_ids': [carol['id']]}).status_code == 200
        assert carol_client.get('/api/social/group-messages/' + gid).json()['messages'] == []
        photo = '/api/social/group-photo/' + gid + '/' + str(first)
        assert bob_client.get(photo).status_code == 200
        assert carol_client.get(photo).status_code == 404
        assert stranger.get(photo).status_code == 404
        second = send(bob_client, 'social/group-send', {'group_id': gid, 'text': '欢迎 😊'}).json()['id']
        assert [row['id'] for row in carol_client.get('/api/social/group-messages/' + gid).json()['messages']] == [second]
        assert send(carol_client, 'social/group-read', {'group_id': gid, 'message_id': second}).status_code == 200
        assert carol_client.get('/api/social/groups').json()['groups'][0]['unread'] == 0
        assert send(bob_client, 'social/group-settings', {'group_id': gid, 'title': '改名'}).status_code == 403
        assert send(client, 'social/group-settings', {'group_id': gid, 'title': '娃友小群'}).status_code == 200
        assert send(client, 'social/group-leave', {'group_id': gid}).status_code == 200
        assert client.get('/api/social/group-messages/' + gid).status_code == 404
        assert client.get(photo).status_code == 404
        assert bob_client.get('/api/social/group/' + gid).json()['owner_id'] == bob['id']
        assert send(bob_client, 'social/group-invite', {'group_id': gid, 'member_ids': [alice['id']]}).status_code == 200
        assert client.get('/api/social/group-messages/' + gid).json()['messages'] == []
        assert client.get(photo).status_code == 404


def test_group_concurrent_retries_and_cursor_pagination(client):
    alice = account(client)
    with TestClient(cloud.app) as other:
        bob = account(other)
        friend(client, other, alice, bob)
        gid = send(client, 'social/group-create', {'title': '翻页测试', 'member_ids': [bob['id']]}).json()['id']
        body = {'group_id': gid, 'text': '并发重试'}
        with ThreadPoolExecutor(max_workers=4) as workers:
            ids = list(workers.map(lambda _: community.write('group-send', body, alice, 'retry_group_01')['id'], range(4)))
        assert len(set(ids)) == 1
        for index in range(45):
            community.write('group-send', {'group_id': gid, 'text': str(index)}, alice, 'pagination_' + str(index))
        latest = other.get('/api/social/group-messages/' + gid).json()
        assert len(latest['messages']) == 40 and latest['more'] is True
        earlier = other.get('/api/social/group-messages/' + gid + '?before=' + str(latest['messages'][0]['id'])).json()
        assert len(earlier['messages']) == 6 and earlier['more'] is False
        incremental = other.get('/api/social/group-messages/' + gid + '?after=' + str(ids[0])).json()
        assert len(incremental['messages']) == 40 and incremental['more'] is True


def test_existing_community_schema_migrates_without_losing_text(tmp_path, monkeypatch):
    monkeypatch.setattr(auth, 'DB', tmp_path / 'legacy.sqlite3')
    auth.init()
    community.init()
    with closing(auth.db()) as conn, conn:
        conn.execute('ALTER TABLE community_messages DROP COLUMN photo')
        owner = conn.execute('SELECT id FROM users LIMIT 1').fetchone()[0]
        other = 'f' * 32
        conn.execute('INSERT INTO users VALUES(?,?,?,0)', (other, 'legacy_member', 'unused'))
        first, second = sorted((owner, other))
        conn.execute('INSERT INTO community_messages(first_id,second_id,sender_id,text,created_at,request_id) VALUES(?,?,?,?,?,?)',
                     (first, second, owner, '原有消息', 1, 'legacy_message_01'))
        before = conn.execute('SELECT COUNT(*) FROM users').fetchone()[0]
    community.init()
    community.init()
    with closing(auth.db()) as conn:
        assert 'photo' in {row['name'] for row in conn.execute('PRAGMA table_info(community_messages)')}
        assert conn.execute('SELECT COUNT(*) FROM users').fetchone()[0] == before
        assert conn.execute('SELECT text FROM community_messages').fetchone()[0] == '原有消息'
