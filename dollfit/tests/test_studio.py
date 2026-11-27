from fastapi.testclient import TestClient
from test_cloud import account, client, cloud, picture, profile, send
from test_community import isolated_auth_attempts, friend


def write(client, path, body, key=None):
    response = send(client, 'social/studio/' + path, body, key)
    assert response.status_code == 200, response.text
    return response.json()


def read(client, path):
    response = client.get('/api/social/studio/' + path)
    assert response.status_code == 200, response.text
    return response.json()


def publish_doll(client, p):
    return write(client, 'doll-save', {'profile_id': p['id'], 'name': '草莓', 'brand': '自制', 'model': '17cm特体',
                                      'body_version': '一代', 'style': '森系', 'cover': picture(), 'visible': True})


def test_public_doll_visibility_follow_and_look_search(client):
    alice = account(client)
    p = profile(client)
    doll = publish_doll(client, p)
    assert 'manual_measurements_cm' not in doll and 'photos' not in doll
    post = send(client, 'social/post', {'text': '新衣服', 'photos': [picture()], 'look': {
        'doll_id': doll['id'], 'source': 'real', 'style': '森系', 'fit': '腰部略松', 'allow_reference': True}}).json()['id']
    with TestClient(cloud.app) as bob:
        account(bob)
        assert read(bob, 'doll/' + doll['id'])['profile_id'] is None
        write(bob, 'follow', {'kind': 'doll', 'target_id': doll['id'], 'followed': True})
        write(bob, 'save-look', {'post_id': post, 'saved': True})
        feed = bob.get('/api/social/feed?model=17cm&style=森系&saved=1&following=1').json()
        assert [item['id'] for item in feed['posts']] == [post]
        assert feed['posts'][0]['look']['saved'] is True
        assert read(bob, 'look/' + str(post))['saved'] is True
        assert read(client, 'doll-draft/' + p['id'])['id'] == doll['id']
        assert bob.get('/api/social/studio/doll-draft/' + p['id']).status_code == 404
        assert read(bob, 'reference/' + str(post))['references'][0].startswith('data:image/jpeg;base64,')
        assert send(bob, 'social/studio/doll-save', {'profile_id': p['id']}).status_code == 404
        cover = read(bob, 'doll/' + doll['id'])['cover']
        write(client, 'doll-save', {'profile_id': p['id'], 'name': '草莓', 'brand': '自制', 'model': '17cm特体', 'visible': False})
        assert bob.get('/api/social/studio/doll/' + doll['id']).status_code == 404
        assert bob.get(cover).status_code == 404
        assert send(client, 'social/delete', {'post_id': post}).status_code == 200
        assert bob.get('/api/social/studio/reference/' + str(post)).status_code == 404


def test_unshared_reference_and_foreign_portfolio_are_rejected(client):
    account(client)
    post = send(client, 'social/post', {'text': '尚未开放参考', 'photos': [picture()], 'look': {'source': 'ai'}}).json()['id']
    with TestClient(cloud.app) as other:
        account(other)
        assert other.get('/api/social/studio/reference/' + str(post)).status_code == 403
        assert send(other, 'social/studio/maker-save', {'style': '森系', 'availability': 'open', 'works': [post]}).status_code == 403


def test_tailoring_snapshot_quote_confirmation_and_delivery(client):
    alice = account(client)
    p = profile(client)
    send(client, 'profile', {'profile_id': p['id'], 'name': '尺寸娃娃', 'height_cm': 17, 'gender': 'female',
                             'notes': '六分体特殊体', 'manual_measurements_cm': {'chest': 9.75}})
    with TestClient(cloud.app) as maker, TestClient(cloud.app) as stranger:
        author = account(maker)
        account(stranger)
        write(maker, 'maker-save', {'style': '森系', 'bodies': '17cm特体', 'availability': 'open', 'works': []})
        payload = {'maker_id': author['id'], 'profile_id': p['id'], 'title': '森系小裙子',
                   'required_details': '保留蕾丝领', 'dressing': '背部开口', 'extra_sizes': {'head': 12}, 'photos': [picture()]}
        request = write(client, 'request-create', payload, 'tailoring_create_01')
        rid = request['id']
        assert write(client, 'request-create', payload, 'tailoring_create_01')['id'] == rid
        assert stranger.get('/api/social/studio/request/' + rid).status_code == 404
        assert stranger.get(request['photos'][0]).status_code == 404
        assert maker.get(request['photos'][0]).status_code == 200
        send(client, 'profile', {'profile_id': p['id'], 'height_cm': 17, 'gender': 'female',
                                 'manual_measurements_cm': {'chest': 11}})
        assert read(maker, 'request/' + rid)['snapshot']['measurements_cm']['chest'] == 9.75
        chat = maker.get('/api/social/messages/' + alice['id']).json()['messages']
        assert any(row['card'] == {'type': 'tailoring', 'id': rid} for row in chat)
        quote = {'id': rid, 'revision': request['revision'], 'price': '150 元', 'material': '棉布', 'schedule': '两周',
                 'confirmed_sizes': '胸围9.75cm，成衣加松量', 'terms': '含裙子与一次小修改'}
        request = write(maker, 'request-quote', quote)
        assert send(client, 'social/studio/request-confirm', {'id': rid, 'revision': 1}).status_code == 400
        request = write(client, 'request-confirm', {'id': rid, 'revision': request['revision']})
        assert request['quote']['price'] == '150 元'
        assert send(maker, 'social/studio/request-quote', {**quote, 'revision': request['revision']}).status_code == 403
        for stage in ('pattern', 'fabric', 'sewing', 'shipped'):
            request = write(maker, 'request-progress', {'id': rid, 'revision': request['revision'], 'status': stage,
                                                      'note': '制作反馈', 'photo': picture()})
        assert client.get(request['progress'][-1]['photo']).status_code == 200
        assert stranger.get(request['progress'][-1]['photo']).status_code == 404
        request = write(client, 'request-progress', {'id': rid, 'revision': request['revision'], 'status': 'completed'})
        request = write(client, 'review', {'id': rid, 'revision': request['revision'], 'fit': 5, 'craft': 4,
                                          'communication': 5, 'delivery': 5, 'text': '穿起来很合适'})
        assert request['review']['fit'] == 5
        assert read(client, 'maker/' + author['id'])['reviews'][0]['text'] == '穿起来很合适'


def test_group_activity_votes_and_membership(client):
    alice = account(client)
    with TestClient(cloud.app) as other, TestClient(cloud.app) as stranger:
        bob = account(other); account(stranger)
        friend(client, other, alice, bob)
        group = send(client, 'social/group-create', {'title': '讨论群', 'member_ids': [bob['id']]}).json()
        event = write(client, 'event-create', {'title': '选一个配色', 'kind': 'poll', 'group_id': group['id'],
                                              'deadline': '2035-01-01', 'options': ['粉白', '奶油绿']}, 'studio_event_01')
        assert stranger.get('/api/social/studio/event/' + event['id']).status_code == 404
        assert read(stranger, 'events')['events'] == []
        entry = write(other, 'event-submit', {'id': event['id'], 'text': '我的配色小样', 'photo': picture()}, 'event_entry_retry')
        repeated = write(other, 'event-submit', {'id': event['id'], 'text': '我的配色小样', 'photo': picture()}, 'event_entry_retry')
        assert len(repeated['entries']) == 1
        assert client.get(entry['entries'][0]['photo']).status_code == 200
        assert stranger.get(entry['entries'][0]['photo']).status_code == 404
        write(other, 'vote', {'id': event['id'], 'choice': 0})
        changed = write(other, 'vote', {'id': event['id'], 'choice': 1})
        assert [row['votes'] for row in changed['choices']] == [0, 1]
        assert write(other, 'rsvp', {'id': event['id'], 'going': True})['participants'] == 1
        write(client, 'event-close', {'id': event['id']})
        assert send(other, 'social/studio/vote', {'id': event['id'], 'choice': 0}).status_code == 400
        send(other, 'social/group-leave', {'group_id': group['id']})
        assert other.get('/api/social/studio/event/' + event['id']).status_code == 404
        assert other.get(entry['entries'][0]['photo']).status_code == 404


def test_saved_design_sharing_copies_images_and_does_not_expose_private_job(client):
    import base64
    import io
    from PIL import Image
    from runtime import wardrobe_jobs as jobs

    account(client)
    p = profile(client, four=True)
    views = {'front': picture(), 'left': picture(True)}
    for view, color in (('back', 'red'), ('right', 'blue')):
        output = io.BytesIO()
        Image.new('RGB', (120, 180), color).save(output, 'PNG')
        views[view] = 'data:image/png;base64,' + base64.b64encode(output.getvalue()).decode()
    job = send(client, 'import-design', {'profile_id': p['id'], 'views': views}).json()
    post = send(client, 'social/post', {'job_id': job['id'], 'look': {'source': 'real', 'allow_reference': True}}).json()['id']
    with TestClient(cloud.app) as other:
        author = account(other)
        assert send(other, 'social/post', {'job_id': job['id']}).status_code == 404
        shared = read(other, 'look/' + str(post))
        assert shared['look']['source'] == 'ai'
        assert len(shared['photos']) == 3
        original = other.get(shared['photos'][0])
        assert original.headers['Content-Type'].startswith('image/png')
        assert read(other, 'reference/' + str(post))['references'][0].startswith('data:image/png;base64,')
        write(other, 'maker-save', {'style': '森系', 'availability': 'open', 'works': []})
        brief = write(client, 'request-create', {'profile_id': p['id'], 'maker_id': author['id'],
                                                'title': '按这套制作', 'job_id': job['id']}, 'private_design_brief')
        assert len(brief['photos']) == 4
        Image.new('RGB', (120, 180), 'green').save(jobs.job_path(job['id']) / 'front_dressed.png')
        assert other.get(shared['photos'][0]).content == original.content
        assert other.get(brief['photos'][0]).content == original.content
