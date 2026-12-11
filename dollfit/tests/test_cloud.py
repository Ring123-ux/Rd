import base64
import io
import json
import os
from pathlib import Path
import secrets
import tempfile

os.environ['APP_SECRET'] = secrets.token_hex(32)
os.environ['INVITE_CODE'] = secrets.token_hex(16)
os.environ['ADMIN_USERNAME'] = 'owner'
os.environ['ADMIN_PASSWORD'] = 'OwnerTest8'
os.environ['DATA_DIR'] = tempfile.mkdtemp(prefix='dollfit-cloud-tests-')
os.environ['DATA_EPHEMERAL'] = 'true'
os.environ.pop('RENDER', None)
os.environ.pop('APP_URL', None)

import pytest
from fastapi.testclient import TestClient
from PIL import Image, ImageDraw
from runtime import cloud_app as cloud, auth, wardrobe_jobs as jobs, tripo_seller_api as seller


@pytest.fixture
def client():
    with TestClient(cloud.app) as connection:
        # Cases share the disposable database; login throttling is per test, not suite history.
        with auth.db() as conn:
            conn.execute('DELETE FROM attempts')
        yield connection


def send(client, path, body, request_id=None):
    state = client.get('/api/bootstrap').json()
    return client.post('/api/' + path, json=body,
                       headers={'X-DollFit-Token': state['token'], 'Idempotency-Key': request_id or secrets.token_hex(16)})


def account(client):
    name = 'user_' + secrets.token_hex(5)
    response = send(client, 'auth/register', {'username': name, 'password': 'DollTest88', 'invite_code': os.environ['INVITE_CODE']})
    assert response.status_code == 200, response.text
    return response.json()['user']


def picture(side=False):
    image = Image.new('RGB', (200, 300), 'white')
    draw = ImageDraw.Draw(image)
    draw.ellipse((75, 10, 125, 60), fill='tan')
    draw.rectangle((85 if side else 65, 60, 115 if side else 135, 175), fill='tan')
    draw.rectangle((75, 175, 95, 290), fill='tan')
    draw.rectangle((108, 175, 128, 290), fill='tan')
    buffer = io.BytesIO()
    image.save(buffer, 'PNG')
    return 'data:image/png;base64,' + base64.b64encode(buffer.getvalue()).decode()


def test_native_cloud_gateway_login_without_cookie_forwarding(client):
    marker = {'X-DollFit-Client': 'wechat'}
    initial = client.get('/api/bootstrap', headers=marker)
    guest = initial.headers['x-dollfit-guest']
    client.cookies.clear()
    registration = client.post('/api/auth/register', json={
        'username': 'native_' + secrets.token_hex(4), 'password': 'NativeTest', 'invite_code': os.environ['INVITE_CODE'],
    }, headers={**marker, 'X-DollFit-Guest': guest, 'X-DollFit-Token': initial.json()['token']})
    assert registration.status_code == 200, registration.text
    session = registration.headers['x-dollfit-session']
    assert session and session not in registration.text
    client.cookies.clear()
    headers = {**marker, 'X-DollFit-Session': session}
    state = client.get('/api/bootstrap', headers=headers).json()
    assert state['user']['id'] == registration.json()['user']['id']
    assert client.post('/api/auth/logout', json={}, headers=headers).status_code == 403
    result = client.post('/api/auth/logout', json={}, headers={**headers, 'X-DollFit-Token': state['token']})
    assert result.status_code == 200 and result.headers['x-dollfit-session'] == ''
    assert client.get('/api/bootstrap', headers=headers).json()['user'] is None


def test_native_upload_reassembles_only_complete_owned_payload_for_the_original_route(client):
    account(client)
    state = client.get('/api/bootstrap').json()
    upload_id = secrets.token_hex(16)
    headers = {'X-DollFit-Token': state['token'], 'X-DollFit-Target': '/api/profile', 'Content-Type': 'application/octet-stream'}
    payload = {'name': 'Cloud upload doll', 'height_cm': 17, 'gender': 'female', 'views': {'front': picture(), 'left': picture(True)}}
    raw = b' ' * (1024 * 1024) + json.dumps(payload).encode()
    assert client.post('/api/mobile-upload/' + upload_id + '/0', content=raw[:1024 * 1024], headers={}).status_code == 403
    assert client.post('/api/mobile-upload/' + upload_id + '/0', content=raw[:1024 * 1024], headers=headers).status_code == 200
    final_headers = {'X-DollFit-Token': state['token'], 'X-DollFit-Upload': upload_id}
    body = {'mobile_upload': upload_id, 'bytes': len(raw)}
    assert client.post('/api/profile', json=body, headers=final_headers).status_code == 400
    assert client.post('/api/mobile-upload/' + upload_id + '/1', content=raw[1024 * 1024:], headers=headers).status_code == 200
    assert client.post('/api/design', json=body, headers=final_headers).status_code == 400
    with TestClient(cloud.app) as other:
        account(other)
        other_token = other.get('/api/bootstrap').json()['token']
        assert other.post('/api/profile', json=body, headers={**final_headers, 'X-DollFit-Token': other_token}).status_code == 400
    saved = client.post('/api/profile', json=body, headers=final_headers)
    assert saved.status_code == 200 and saved.json()['name'] == payload['name']
    assert client.post('/api/profile', json=body, headers=final_headers).status_code == 400


def test_native_upload_rejects_oversized_or_out_of_order_chunks(client):
    account(client)
    token = client.get('/api/bootstrap').json()['token']
    upload_id = secrets.token_hex(16)
    headers = {'X-DollFit-Token': token, 'X-DollFit-Target': '/api/profile'}
    assert client.post('/api/mobile-upload/' + upload_id + '/1', content=b'{}', headers=headers).status_code == 400
    assert client.post('/api/mobile-upload/' + upload_id + '/0', content=b'x' * (1024 * 1024 + 1), headers=headers).status_code == 413


def test_community_edition_blocks_ai_before_provider_calls_or_quota_reservation(client, monkeypatch):
    monkeypatch.setenv('DOLLFIT_AI_GENERATION', 'false')
    monkeypatch.setenv('DOLLFIT_MEASUREMENT', 'false')
    monkeypatch.setattr(cloud.tripo, 'preflight', lambda **kwargs: pytest.fail('No provider calls in the community edition'))
    monkeypatch.setattr(auth, 'reserve_many', lambda *args: pytest.fail('No AI quota reservations'))
    monkeypatch.setattr(cloud, 'queue', lambda *args: pytest.fail('No AI workers'))
    state = client.get('/api/bootstrap').json()
    assert not state['image_configured'] and not state['tripo_configured']
    assert not state['features']['ai_generation'] and not state['features']['ai_measurement']
    assert state['features']['social'] and not state['tripo_face_counts']
    for path in ('design', 'retry-design', 'tripo', 'tripo-recover', 'test-tripo', 'social/world/avatar-create', 'measure'):
        assert send(client, path, {}).status_code == 403
    account(client)
    for path in ('design', 'tripo', 'social/world/avatar-create', 'measure'):
        assert send(client, path, {}).status_code == 403
    saved = profile(client)
    assert saved['height_cm'] == 17
    result = send(client, 'profile', {'profile_id': saved['id'], 'height_cm': 17, 'gender': 'female',
                                    'manual_measurements_cm': {'chest': 10.5}, 'views': {}})
    assert result.status_code == 200 and result.json()['manual_measurements_cm']['chest'] == 10.5


def test_community_edition_does_not_restore_inference_assets(monkeypatch):
    from deployment import start
    import uvicorn
    monkeypatch.setenv('DOLLFIT_MEASUREMENT', 'false')
    monkeypatch.delenv('DOLLFIT_LOCAL_TEST', raising=False)
    monkeypatch.setattr(start, 'restore', lambda: pytest.fail('No inference weights in the community edition'))
    ran = []
    class Server:
        def __init__(self, config): pass
        def run(self): ran.append(True)
    monkeypatch.setattr(uvicorn, 'Server', Server)
    start.main()
    assert ran == [True]


def profile(client, four=False):
    views = {'front': picture(), 'left': picture(True)}
    if four:
        # Different view bytes are a mandatory user-input contract.
        for name, shade in [('back', 'brown'), ('right', 'orange')]:
            im = Image.new('RGB', (200, 300), shade)
            out = io.BytesIO(); im.save(out, 'PNG')
            views[name] = 'data:image/png;base64,' + base64.b64encode(out.getvalue()).decode()
    response = send(client, 'profile', {'name': 'Test doll', 'height_cm': 17, 'gender': 'female', 'views': views})
    assert response.status_code == 200, response.text
    return response.json()


def test_example_removed_and_public_images_revalidate(client):
    assert client.get('/api/example').status_code == 404
    assert client.get('/media/example/model.glb').status_code == 404
    assert 'show-example' not in client.get('/workbench.html').text
    image_url = '/assets/companion.svg'
    image = client.get(image_url)
    assert image.status_code == 200
    assert image.headers['cache-control'] == 'public, max-age=86400'
    cached = client.get(image_url, headers={'If-None-Match': image.headers['etag']})
    assert cached.status_code == 304 and not cached.content


def test_static_never_exposes_backend_secrets_or_database(client):
    assert client.get('/').status_code == 200
    workbench = client.get('/workbench.html?entry=studio')
    assert workbench.status_code == 200
    assert workbench.headers['x-frame-options'] == 'SAMEORIGIN'
    assert client.get('/api/bootstrap').headers['x-frame-options'] == 'DENY'
    for path in ['/runtime/auth.py', '/.env.example', '/requirements.txt', '/models/model_metadata.json', '/data/accounts.sqlite3']:
        assert client.get(path).status_code == 404


def test_invite_is_required_and_secret_values_never_echo(client):
    response = send(client, 'auth/register', {'username': 'nobody', 'password': 'a-long-password', 'invite_code': 'bad'})
    assert response.status_code == 400
    assert os.environ['INVITE_CODE'] not in response.text


def test_csrf_and_cross_origin_are_blocked(client):
    assert client.post('/api/profile', json={}).status_code == 403
    state = client.get('/api/bootstrap').json()
    assert client.post('/api/profile', json={}, headers={'X-DollFit-Token': state['token'], 'Origin': 'https://attacker.invalid'}).status_code == 403


def test_login_logout_and_session_revocation(client):
    user = account(client)
    token = client.cookies.get('dollfit_session')
    assert client.get('/api/bootstrap').json()['user']['id'] == user['id']
    assert send(client, 'auth/logout', {}).status_code == 200
    assert auth.user(token) is None
    assert client.get('/api/bootstrap').json()['user'] is None


def test_wrong_login_never_grants_session(client):
    assert send(client, 'auth/login', {'username': 'missing-user', 'password': 'incorrect'}).status_code == 400
    assert client.get('/api/bootstrap').json()['user'] is None


@pytest.mark.parametrize('password,accepted', [('abc123', True), ('abc1234567', True), ('abc12', False), ('abc12345678', False)])
def test_public_registration_password_bounds(client, password, accepted):
    name = 'bounds_' + secrets.token_hex(5)
    response = send(client, 'auth/register', {'username': name, 'password': password, 'invite_code': os.environ['INVITE_CODE']})
    assert response.status_code == (200 if accepted else 400)
    if accepted:
        assert send(client, 'auth/logout', {}).status_code == 200
        assert send(client, 'auth/login', {'username': name, 'password': password}).status_code == 200
    else:
        assert '6至10' in response.json()['error']


def test_no_invite_setting_allows_username_password_registration(client, monkeypatch):
    monkeypatch.delenv('INVITE_CODE', raising=False)
    assert client.get('/api/bootstrap').json()['invitation_required'] is False
    response = send(client, 'auth/register', {'username': 'open_' + secrets.token_hex(5), 'password': 'simple88'})
    assert response.status_code == 200
    assert client.get('/api/bootstrap').json()['user']['id'] == response.json()['user']['id']


def test_existing_long_password_still_logs_in(client):
    name = 'legacy_' + secrets.token_hex(5)
    password = 'a-previously-valid-long-password'
    with auth.db() as conn:
        conn.execute('INSERT INTO users VALUES(?,?,?,0)', (secrets.token_hex(16), name, auth.password_hash(password)))
    assert send(client, 'auth/login', {'username': name, 'password': password}).status_code == 200


def test_admin_accepts_new_short_password_and_preserves_legacy_password(tmp_path, monkeypatch):
    monkeypatch.setattr(auth, 'DB', tmp_path / 'admin.sqlite3')
    monkeypatch.setenv('ADMIN_PASSWORD', 'abc123')
    auth.init()
    user = auth.login('owner', 'abc123')
    assert user['admin'] is True
    legacy = 'a-previous-admin-password'
    with auth.db() as conn:
        conn.execute('UPDATE users SET password=? WHERE id=?', (auth.password_hash(legacy), user['id']))
    monkeypatch.setenv('ADMIN_PASSWORD', legacy)
    auth.init()
    assert auth.login('owner', legacy)['id'] == user['id']
    token = auth.new_session(user)
    monkeypatch.setenv('ADMIN_PASSWORD', 'abcdefghij')
    auth.init()
    assert auth.login('owner', 'abcdefghij')['admin'] is True
    assert auth.user(token) is None
    monkeypatch.setenv('ADMIN_PASSWORD', 'abcdefghijk')
    with pytest.raises(RuntimeError, match='6至10'):
        auth.init()


def test_profile_media_and_source_reuse_are_owner_scoped(client):
    account(client)
    p = profile(client)
    original = next(iter(p['photos'].values()))
    photo = client.get(original)
    assert photo.status_code == 200
    assert photo.headers['cache-control'] == 'private, no-cache, must-revalidate'
    assert photo.headers['vary'] == 'Cookie'
    cached_headers = {'If-None-Match': photo.headers['etag']}
    cached = client.get(original, headers=cached_headers)
    assert cached.status_code == 304 and not cached.content
    with TestClient(cloud.app) as second:
        account(second)
        assert second.get('/api/profile/' + p['id']).status_code == 404
        assert second.get(original, headers=cached_headers).status_code == 404
        assert send(second, 'profile', {'source_id': p['id'], 'height_cm': 17, 'gender': 'female', 'views': {}}).status_code == 404
        assert send(second, 'profile', {'profile_id': p['id'], 'height_cm': 17, 'gender': 'female', 'views': {}}).status_code == 404
        other = profile(second)
        assert other['project_id'] != p['project_id']


def test_manual_sizes_and_tailoring_download(client):
    account(client)
    p = profile(client)
    assert p['manual_measurements_cm'] == {}
    metadata = client.get('/api/bootstrap').json()['measurement_fields']
    assert len(metadata) == 13 and {'key': 'chest', 'name': '胸围'} in metadata
    profile_url = '/api/profile/' + p['id']
    tailoring_url = profile_url + '/tailoring'
    update = {'profile_id': p['id'], 'name': '定制娃娃', 'height_cm': 17, 'gender': 'female',
              'notes': '六分体特殊体，领口需要有开合。'}
    values = {'chest': 9.75, 'leg-length': 8.2}
    edited = send(client, 'profile', {**update, 'manual_measurements_cm': values})
    assert edited.status_code == 200, edited.text
    assert send(client, 'profile', update).json()['manual_measurements_cm'] == values
    record = client.get(profile_url).json()
    assert record['manual_measurements_cm'] == values
    assert record['measurement'] == {'status': 'idle'}

    response = client.get(tailoring_url)
    assert response.status_code == 200
    assert 'attachment' in response.headers['content-disposition']
    assert response.headers['cache-control'] == 'no-store'
    for text in ('定制娃娃', '身高：17 cm', '胸围  9.75 cm', '腿长  8.2 cm', update['notes']):
        assert text in response.text
    with TestClient(cloud.app) as second:
        assert second.get(tailoring_url).status_code == 401
        account(second)
        assert second.get(tailoring_url).status_code == 404

    for invalid in ({'chest': -1}, {'chest': True}, {'waist': '5'}, {'hip': 301}, {'neck': 4}, []):
        assert send(client, 'profile', {**update, 'manual_measurements_cm': invalid}).status_code == 400
    assert client.get(profile_url).json()['manual_measurements_cm'] == values
    assert send(client, 'profile', {**update, 'manual_measurements_cm': {}}).json()['manual_measurements_cm'] == {}


def test_required_angles_and_height_are_validated(client):
    account(client)
    assert send(client, 'profile', {'height_cm': 17, 'gender': 'female', 'views': {'front': picture()}}).status_code == 400
    assert send(client, 'profile', {'height_cm': -17, 'gender': 'female', 'views': {}}).status_code == 400


def test_cloud_settings_are_not_mutable_by_visitors(client):
    account(client)
    assert send(client, 'settings', {'tripo_key': 'must-not-save'}).status_code == 400
    assert send(client, 'test-tripo', {}).status_code == 403


def test_design_enforces_quality_and_idempotency(client, monkeypatch):
    account(client)
    p = profile(client)
    monkeypatch.setenv('HEJU_API_KEY', 'fake-test-key')
    monkeypatch.setattr(cloud, 'queue', lambda *args: True)
    rid = secrets.token_hex(16)
    body = {'profile_id': p['id'], 'prompt': '绿色开衫', 'auto_3d': False, 'preset': 'balanced', 'quality': 'low'}
    first = send(client, 'design', body, rid)
    assert first.status_code == 200, first.text
    second = send(client, 'design', body, rid)
    assert first.json()['id'] == second.json()['id']
    job = jobs.read_job(first.json()['id'])
    assert job['quality'] == 'low' and job['size'] == '1024x1536'
    assert first.json()['quality'] == 'low'
    assert send(client, 'design', {**body, 'quality': 'invalid'}).status_code == 400
    jobs.RUNNING.discard(job['id'])


def test_auto_3d_requires_four_real_angles(client, monkeypatch):
    account(client)
    p = profile(client)
    monkeypatch.setenv('HEJU_API_KEY', 'fake-test-key')
    response = send(client, 'design', {'profile_id': p['id'], 'prompt': '连衣裙', 'auto_3d': True})
    assert response.status_code == 400
    assert '四个角度' in response.json()['error']


def test_quotas_are_atomic_and_duplicate_requests_do_not_spend_twice(monkeypatch):
    user = secrets.token_hex(16)
    monkeypatch.setenv('USER_DAILY_DESIGNS', '2')
    monkeypatch.setenv('USER_DAILY_3D', '0')
    with pytest.raises(ValueError):
        auth.reserve_many(user, [('design', 'test-atomic-1', 'resource-1'), ('3d', 'test-atomic-2', 'resource-1')])
    assert auth.receipt(user, 'design', 'test-atomic-1') is None
    auth.reserve(user, 'design', 'test-idempotent-1', 'resource-2')
    auth.reserve(user, 'design', 'test-idempotent-1', 'resource-2')
    auth.reserve(user, 'design', 'test-idempotent-2', 'resource-3')
    with pytest.raises(ValueError):
        auth.reserve(user, 'design', 'test-idempotent-3', 'resource-4')


@pytest.mark.parametrize('count', [None, 500000, 1000000, 1500000])
def test_seller_payload_has_correct_angles_and_selected_faces(monkeypatch,count):
    calls = []
    monkeypatch.setattr(seller, '_public_url', lambda x: x)
    monkeypatch.setattr(seller, 'request', lambda *args, **kwargs: calls.append((args, kwargs)) or {'creationsId': 'task-valid-12345'})
    options = {} if count is None else {'face_count': count}
    seller.create({v: 'https://example.com/' + v for v in cloud.VIEWS}, **options)
    body = calls[0][1]['json']
    assert body['faceCount'] == (count or 1500000)
    assert body['imageTagList'] == ['frontView', 'rearView', 'leftView', 'rightView']
    assert [url.rsplit('/', 1)[1] for url in body['imageList']] == ['front', 'back', 'left', 'right']


def test_normalizer_uses_textured_mesh_and_preserves_wait():
    waiting = seller.normalize_query({'status': 'wait', 'result': []})
    assert waiting['status'] == 'queued'
    ready = seller.normalize_query({'status': 'success', 'result': [{'urlResult': {'textureGlb': 'https://example.com/color.glb', 'geometryGlb': 'https://example.com/plain.glb'}}]})
    assert ready['output']['model_url'].endswith('color.glb')
    assert ready['progress'] == 100


def test_restart_never_repeats_uncertain_paid_image_posts(client, monkeypatch):
    user = account(client)
    p = profile(client)
    monkeypatch.setenv('HEJU_API_KEY', 'fake-test-key')
    monkeypatch.setattr(cloud, 'queue', lambda *args: True)
    response = send(client, 'design', {'profile_id': p['id'], 'prompt': '重启测试', 'auto_3d': False})
    jid = response.json()['id']
    jobs.RUNNING.discard(jid)
    cloud.startup()
    saved = jobs.read_job(jid)
    assert saved['status'] == 'failed'
    assert '未自动重复生图' in saved['errors']['front']


def test_api_secret_is_redacted_from_provider_failures(monkeypatch):
    secret = secrets.token_urlsafe(25)
    monkeypatch.setenv('TRIPO_API_KEY', secret)
    assert secret not in seller.error_text('authorization failed: ' + secret)


def test_full_design_to_3d_chain_uses_real_files_and_no_extra_paid_post(client, monkeypatch):
    account(client)
    p = profile(client, four=True)
    monkeypatch.setenv('HEJU_API_KEY', 'fake-test-key')
    monkeypatch.setenv('TRIPO_API_KEY', 'fake-3d-key')
    monkeypatch.setattr(cloud, 'queue', lambda *args: True)
    monkeypatch.setattr(cloud.tripo, 'preflight', lambda **kwargs: {'connected': True})
    image_calls, model_calls = [], []
    def edit(paths, prompt, quality, size):
        image_calls.append((paths, prompt, quality, size))
        return Path(paths[0]).read_bytes(), {'model': 'fake-image-model', 'provider': 'test'}
    monkeypatch.setattr(jobs, 'edit_images', edit)
    monkeypatch.setattr(cloud.tripo, 'upload', lambda path, provider: 'https://example.com/' + path.name)
    def create(tokens, quality, provider, *, face_count):
        model_calls.append((tokens, quality, provider, face_count))
        return 'task-test-123456789'
    monkeypatch.setattr(cloud.tripo, 'create', create)
    monkeypatch.setattr(cloud.tripo, 'query', lambda *args: {'status': 'success', 'progress': 100, 'face_count': 1500000,
                                                           'output': {'model_url': 'https://example.com/model.glb'}})
    monkeypatch.setattr(cloud.tripo, 'download', lambda url, dest: dest.write_bytes(b'fake-test-glb'))
    response = send(client, 'design', {'profile_id': p['id'], 'prompt': '灰绿开衫与粉色百褶裙',
                                       'quality': 'medium', 'outfit_name': '花园午后'})
    assert response.status_code == 200, response.text
    jid = response.json()['id']
    cloud.run_design(jid)
    result = client.get('/api/job/' + jid).json()
    assert result['status'] == 'succeeded' and len(result['images']) == 4
    assert result['name'] == '花园午后' and result['quality'] == 'medium'
    assert client.get(result['cover_url']).headers['content-type'] == 'image/jpeg'
    assert client.get('/api/profile/' + p['id']).json()['designs'][0]['id'] == jid
    assert not model_calls
    assert send(client, 'tripo', {'job_id': jid, 'face_count': 50000}).status_code == 400
    request = send(client, 'tripo', {'job_id': jid, 'face_count': 1000000})
    assert request.status_code == 200
    assert request.json()['requested_face_count'] == 1000000
    cloud.run_tripo(jid)
    result = client.get('/api/job/' + jid).json()
    assert result['tripo']['status'] == 'succeeded'
    assert result['tripo']['face_count'] == 1500000
    assert len(image_calls) == 4 and len(model_calls) == 1
    assert all(call[2:] == ('medium', '1024x1536') for call in image_calls)
    assert model_calls[0][1] == 'highest'
    assert model_calls[0][3] == 1000000
    assert '左侧面：鼻尖' in image_calls[1][1] and '右侧面：鼻尖' in image_calls[3][1]
    for index, view in enumerate(cloud.VIEWS):
        paths, prompt, _, _ = image_calls[index]
        assert paths[0].name == view + '.png'
        assert '禁止增加、删除或复制手' in prompt and '手穿过袖壁' in prompt
        if view != 'front':
            assert paths[-1].name == 'front_dressed.png'
    assert send(client, 'tripo', {'job_id': jid}).status_code == 200
    assert len(model_calls) == 1
    stored_model = client.get(result['tripo']['model_url'])
    assert stored_model.status_code == 200
    assert stored_model.headers['cache-control'] == 'private, no-cache, must-revalidate'
    assert int(stored_model.headers['x-file-size']) == len(stored_model.content)
    etag = {'If-None-Match': stored_model.headers['etag']}
    cached = client.get(result['tripo']['model_url'], headers=etag)
    assert cached.status_code == 304 and cached.content == b''
    assert client.get(result['tripo']['model_url'], headers={'Range': 'bytes=0-3'}).status_code == 206
    for artwork in (result['cover_url'], *result['images'].values()):
        stored_image = client.get(artwork)
        assert stored_image.status_code == 200
        cached_image = client.get(artwork, headers={'If-None-Match': stored_image.headers['etag']})
        assert cached_image.status_code == 304 and cached_image.content == b''
        assert cached_image.headers['vary'] == 'Cookie'
    with TestClient(cloud.app) as another:
        assert another.get(result['tripo']['model_url'], headers=etag).status_code == 401
        account(another)
        assert another.get('/api/job/' + jid).status_code == 404
        assert another.get(result['tripo']['model_url'], headers=etag).status_code == 404
        image_etag = client.get(result['cover_url']).headers['etag']
        assert another.get(result['cover_url'], headers={'If-None-Match': image_etag}).status_code == 404
    (jobs.job_path(jid) / 'tripo_model.glb').unlink()
    missing = client.get('/api/job/' + jid).json()['tripo']
    assert missing['status'] == 'needs_attention' and 'model_url' not in missing
    assert send(client, 'tripo', {'job_id': jid, 'face_count': 500000}).json()['requested_face_count'] == 1000000
    cloud.run_tripo(jid)
    assert len(model_calls) == 1
    assert client.get(result['tripo']['model_url'], headers=etag).status_code == 200


def test_real_measurement_subprocess_returns_all_13_and_scales_with_height(client):
    account(client)
    p = profile(client)
    cloud.measure(p['id'], client.get('/api/bootstrap').json()['user']['id'])
    measurement = client.get('/api/profile/' + p['id']).json()['measurement']
    assert measurement['status'] == 'succeeded', measurement
    assert len(measurement['rows']) == 13 and measurement['uses_weight'] is False
    assert measurement['runtime'] == 'onnx-fp32-cpu'
    assert measurement['measurements_cm']['shoulder-breadth'] < 17


def test_asset_restore_rejects_tampered_parts(tmp_path):
    from deployment.assets import restore
    import hashlib
    directory = tmp_path / 'bundled'; directory.mkdir()
    part = b'example part'
    (directory / 'test.part01').write_bytes(part)
    manifest = {'assets': [{'target': 'models/test.bin', 'bytes': len(part), 'sha256': hashlib.sha256(part).hexdigest(),
                           'parts': [{'file': 'test.part01', 'sha256': hashlib.sha256(part).hexdigest()}]}]}
    (directory / 'manifest.json').write_text(json.dumps(manifest))
    restore(tmp_path)
    assert (tmp_path / 'models/test.bin').read_bytes() == part
    (tmp_path / 'models/test.bin').unlink()
    (directory / 'test.part01').write_bytes(b'tampered')
    with pytest.raises(ValueError):
        restore(tmp_path)


def test_recovery_rejects_another_designs_task(monkeypatch):
    uploaded = {v: 'https://example.com/own-' + v for v in cloud.VIEWS}
    monkeypatch.setattr(seller, 'request', lambda *args, **kwargs: {'status': 'wait', 'imageList': list(uploaded.values())})
    assert seller.verify_own_task('task-valid-123456', uploaded)['status'] == 'queued'
    monkeypatch.setattr(seller, 'request', lambda *args, **kwargs: {'status': 'success', 'imageList': ['https://example.com/someone-else']})
    with pytest.raises(ValueError, match='不一致'):
        seller.verify_own_task('task-other-123456', uploaded)


def imported_job(client):
    account(client)
    p=profile(client,four=True)
    from runtime.wardrobe_settings import ROOT
    source=cloud.wardrobe.PROJECTS/p['project_id']
    views={v:'data:image/png;base64,'+base64.b64encode((source/(v+'.png')).read_bytes()).decode() for v in cloud.VIEWS}
    response=send(client,'import-design',{'profile_id':p['id'],'views':views})
    assert response.status_code==200,response.text
    return p,response.json(),views


def test_import_completed_views_is_idempotent_and_does_not_call_generation(client,monkeypatch):
    monkeypatch.setattr(jobs,'edit_images',lambda *args:pytest.fail('Import must not regenerate clothes'))
    monkeypatch.setattr(cloud.tripo,'create',lambda *args:pytest.fail('Import must not automatically create 3D'))
    p,job,views=imported_job(client)
    assert job['status']=='succeeded' and len(job['images'])==4
    again=send(client,'import-design',{'profile_id':p['id'],'views':views})
    assert again.json()['id']==job['id']
    assert len(client.get('/api/profile/'+p['id']).json()['designs'])==1
    missing=send(client,'import-design',{'profile_id':p['id'],'views':{'front':views['front']}})
    assert missing.status_code==400


def test_editing_an_archive_keeps_its_clothes_and_invalidates_old_measurements(client):
    saved, outfit, _ = imported_job(client)
    record = cloud.read_profile(saved['id'], {'id': client.get('/api/bootstrap').json()['user']['id']})
    record['measurement'] = {'status': 'succeeded', 'rows': [{'name': '胸围', 'value': 9.8}]}
    cloud.write_profile(record)
    body = {'profile_id': saved['id'], 'height_cm': 17, 'gender': 'female', 'name': '新昵称', 'views': {}}
    renamed = send(client, 'profile', body)
    assert renamed.status_code == 200
    assert renamed.json()['id'] == saved['id']
    assert renamed.json()['measurement']['status'] == 'succeeded'
    updated = send(client, 'profile', {**body, 'height_cm': 18}).json()
    assert updated['measurement']['status'] == 'idle'
    assert updated['designs'][0]['id'] == outfit['id']
    assert updated['photos'] == saved['photos']
    assert len(client.get('/api/bootstrap').json()['profiles']) == 1


def test_signed_provider_link_scopes_exact_image_and_expiry(client,monkeypatch):
    from urllib.parse import urlsplit,parse_qs
    monkeypatch.setenv('APP_URL','https://dollfit.test')
    p,job,_=imported_job(client)
    url=cloud.tripo_inputs.create(job['id'],'front');parts=urlsplit(url)
    with TestClient(cloud.app) as vendor:
        response=vendor.get(parts.path+'?'+parts.query)
        assert response.status_code==200
        assert response.content==(jobs.job_path(job['id'])/'front_dressed.png').read_bytes()
        assert vendor.get(p['photos']['front']).status_code==401
        assert vendor.get(parts.path.replace('/front.png','/left.png')+'?'+parts.query).status_code==403
        assert vendor.get(parts.path+'?'+parts.query.replace('signature=','signature=0')).status_code==403
        expired=int(cloud.tripo_inputs.time.time())-1
        signature=cloud.tripo_inputs.signature(job['id'],'front',expired)
        assert vendor.get(parts.path,params={'expires':expired,'signature':signature}).status_code==403


def test_signed_handoff_uses_this_jobs_dressed_views_without_upload_post(client,monkeypatch):
    monkeypatch.setenv('APP_URL','https://dollfit.test')
    _,job,_=imported_job(client);jid=job['id'];calls=[]
    jobs.write_json(jobs.job_path(jid)/'tripo.json',{'status':'queued','provider':'seller','preset':'highest'})
    monkeypatch.setattr(cloud.tripo,'upload',lambda *args:pytest.fail('Signed source must not upload large files'))
    monkeypatch.setattr(cloud.tripo,'create',lambda tokens,preset,provider:calls.append((tokens,preset,provider)) or 'task-valid-123456')
    monkeypatch.setattr(cloud.tripo,'query',lambda *args:{'status':'success','progress':100,'face_count':1500000,'output':{'model_url':'https://example.com/model.glb'}})
    monkeypatch.setattr(cloud.tripo,'download',lambda url,dest:dest.write_bytes(b'test-glb'))
    cloud.run_tripo(jid)
    assert len(calls)==1 and calls[0][1]=='highest'
    assert set(calls[0][0])==set(cloud.VIEWS)
    for view,url in calls[0][0].items():
        assert '/tripo-input/'+jid+'/'+view+'.png?' in url
        assert '/original/' not in url
    state=jobs.read_json(jobs.job_path(jid)/'tripo.json')
    assert state['input_source']=='signed_links' and state['status']=='succeeded'


def test_file_upload_network_failures_retry_upload_only(tmp_path,monkeypatch):
    import requests
    file=tmp_path/'test.png';file.write_bytes(b'test-image');calls=[]
    def request(*args,**kwargs):
        calls.append(args)
        if len(calls)<3:raise seller.ProviderConnectionError('upload',requests.ConnectionError())
        return {'url':'https://example.com/input.png'}
    monkeypatch.setattr(seller,'request',request);monkeypatch.setattr(seller,'_public_url',lambda x:x);monkeypatch.setattr(seller.time,'sleep',lambda _:None)
    assert seller.upload(file)=='https://example.com/input.png'
    assert len(calls)==3 and all(x[:2]==('POST','/upload') for x in calls)


def test_paid_create_timeout_is_never_retried(monkeypatch):
    import requests
    calls=[]
    class Session:
        def __enter__(self):return self
        def __exit__(self,*args):pass
        def request(self,*args,**kwargs):
            calls.append((args,kwargs));raise requests.ReadTimeout()
    monkeypatch.setenv('TRIPO_API_KEY','fake-test-key')
    monkeypatch.setattr(seller.requests,'Session',Session)
    monkeypatch.setattr(seller,'_public_url',lambda x:x)
    with pytest.raises(seller.ProviderConnectionError) as error:seller.create({v:'https://example.com/'+v for v in cloud.VIEWS})
    assert error.value.stage=='submit' and len(calls)==1


def test_upload_failure_can_continue_without_an_existing_task_id(client,monkeypatch):
    import requests
    _,job,_=imported_job(client);jid=job['id']
    monkeypatch.setenv('TRIPO_IMAGE_SOURCE','upload')
    jobs.write_json(jobs.job_path(jid)/'tripo.json',{'status':'queued','provider':'seller','preset':'highest','quota_reserved':True})
    monkeypatch.setattr(cloud.tripo,'upload',lambda *args:(_ for _ in ()).throw(seller.ProviderConnectionError('upload',requests.ConnectionError())))
    cloud.run_tripo(jid)
    public=client.get('/api/job/'+jid).json()['tripo']
    assert public['stage']=='upload' and public['submission_uncertain'] is False
    monkeypatch.setattr(cloud.tripo,'preflight',lambda **kw:{'connected':True})
    monkeypatch.setattr(cloud,'queue',lambda *args:True)
    assert send(client,'tripo',{'job_id':jid}).status_code==200


def test_uncertain_submit_stays_protected_against_duplicate_generation(client,monkeypatch):
    import requests
    monkeypatch.setenv('APP_URL','https://dollfit.test')
    _,job,_=imported_job(client);jid=job['id'];calls=[]
    jobs.write_json(jobs.job_path(jid)/'tripo.json',{'status':'queued','provider':'seller','preset':'highest'})
    def create(*args):
        calls.append(args);raise seller.ProviderConnectionError('submit',requests.ReadTimeout())
    monkeypatch.setattr(cloud.tripo,'create',create)
    cloud.run_tripo(jid);cloud.run_tripo(jid)
    assert len(calls)==1
    assert client.get('/api/job/'+jid).json()['tripo']['submission_uncertain'] is True
    assert send(client,'tripo',{'job_id':jid}).status_code==400


def test_explicit_provider_rejection_is_not_presented_as_unknown_created_task(client,monkeypatch):
    monkeypatch.setenv('APP_URL','https://dollfit.test')
    _,job,_=imported_job(client);jid=job['id']
    jobs.write_json(jobs.job_path(jid)/'tripo.json',{'status':'queued','provider':'seller','preset':'highest'})
    monkeypatch.setattr(cloud.tripo,'create',lambda *args:(_ for _ in ()).throw(seller.ProviderRejected('额度不足')))
    cloud.run_tripo(jid)
    assert client.get('/api/job/'+jid).json()['tripo']['submission_uncertain'] is False
