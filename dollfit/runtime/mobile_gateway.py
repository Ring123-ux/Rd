"""Native CloudRun credentials and bounded uploads; business permissions stay unchanged."""
import hashlib
from http.cookies import SimpleCookie
import json
import re
import threading
import time
from .wardrobe_settings import ROOT

LOCK = threading.RLock()
UPLOADS = ROOT / 'mobile-uploads'
CHUNK = 1024 * 1024
LIMIT = 32 * CHUNK
TTL = 1800


def credentials(request):
    if request.headers.get('x-dollfit-client') != 'wechat':
        return
    cookie = request.headers.get('cookie', '')
    values = []
    for header, name in [('x-dollfit-session', 'dollfit_session'), ('x-dollfit-guest', 'dollfit_guest')]:
        value = request.headers.get(header, '')
        if value and re.fullmatch(r'[A-Za-z0-9_.-]{1,200}', value):
            values.append(name + '=' + value)
    if values:
        headers = [(key, value) for key, value in request.scope['headers'] if key != b'cookie']
        headers.append((b'cookie', (cookie + ('; ' if cookie else '') + '; '.join(values)).encode('ascii')))
        request.scope['headers'] = headers
        request.__dict__.pop('_headers', None)


def response_credentials(request, response):
    if request.headers.get('x-dollfit-client') != 'wechat':
        return
    for header in response.headers.getlist('set-cookie'):
        parsed = SimpleCookie()
        parsed.load(header)
        for name, target in [('dollfit_session', 'X-DollFit-Session'), ('dollfit_guest', 'X-DollFit-Guest')]:
            if name in parsed:
                response.headers[target] = parsed[name].value
                response.headers['Cache-Control'] = 'no-store'


def paths(session, upload_id):
    if not re.fullmatch(r'[a-f0-9]{32}', upload_id):
        raise ValueError('上传编号无效。')
    owner = UPLOADS / hashlib.sha256(session.encode()).hexdigest()
    owner.mkdir(parents=True, exist_ok=True)
    return owner / (upload_id + '.part'), owner / (upload_id + '.json')


def put(session, upload_id, index, data, target):
    if not re.fullmatch(r'/api/[a-zA-Z0-9_/-]+', target) or target.startswith('/api/auth/'):
        raise ValueError('上传目标无效。')
    if not 0 <= index < 32 or not 0 < len(data) <= CHUNK:
        raise ValueError('上传分段无效。')
    part, meta = paths(session, upload_id)
    with LOCK:
        now = time.time()
        for old in part.parent.glob('*.json'):
            if now - old.stat().st_mtime > TTL:
                old.with_suffix('.part').unlink(missing_ok=True)
                old.unlink(missing_ok=True)
        state = json.loads(meta.read_text()) if meta.exists() else {'next': 0, 'bytes': 0, 'target': target}
        if index != state['next'] or state['target'] != target:
            raise ValueError('上传顺序已变化，请重新选取照片。')
        if not meta.exists() and len(list(part.parent.glob('*.json'))) >= 3:
            raise ValueError('待完成的上传较多，请稍后重试。')
        if state['bytes'] + len(data) > LIMIT:
            raise ValueError('单次上传不能超过32MB。')
        with part.open('wb' if index == 0 else 'ab') as stream:
            stream.write(data)
        state.update(next=index + 1, bytes=state['bytes'] + len(data))
        temporary = meta.with_suffix('.tmp')
        temporary.write_text(json.dumps(state), encoding='utf-8')
        temporary.replace(meta)
    return {'uploaded': state['bytes']}


def consume(request, session, body):
    upload_id = request.headers.get('x-dollfit-upload')
    if not upload_id:
        return body
    if not session or body.get('mobile_upload') != upload_id or type(body.get('bytes')) is not int:
        raise ValueError('上传凭证无效，请重新上传。')
    part, meta = paths(session, upload_id)
    with LOCK:
        if not meta.is_file() or not part.is_file() or time.time() - meta.stat().st_mtime > TTL:
            raise ValueError('上传已过期，请重新上传。')
        state = json.loads(meta.read_text())
        if state['target'] != request.url.path or not 0 < body['bytes'] == state['bytes'] == part.stat().st_size <= LIMIT:
            raise ValueError('照片尚未上传完整，请重新上传。')
        result = json.loads(part.read_bytes())
        if not isinstance(result, dict):
            raise ValueError('上传内容无效。')
        part.unlink()
        meta.unlink()
    return result
