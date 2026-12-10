"""Exercise a running Windows test backend, including a real process restart."""

import argparse
import base64
from contextlib import closing
import hashlib
import io
from pathlib import Path
import secrets
import sqlite3
import subprocess
import sys

from PIL import Image, ImageDraw
import requests


URL = 'http://127.0.0.1:10000'
REPO = Path(__file__).resolve().parents[1]


class Client(requests.Session):
    def __init__(self):
        super().__init__()
        self.trust_env = False

    def read(self, path):
        response = self.get(URL + '/api/' + path, timeout=8)
        response.raise_for_status()
        return response.json()

    def write(self, path, data, expected=200):
        token = self.read('bootstrap')['token']
        response = self.post(URL + '/api/' + path, json=data, timeout=8,
                             headers={'X-DollFit-Token': token, 'Idempotency-Key': secrets.token_hex(16)})
        assert response.status_code == expected, (path, response.status_code, response.text[:250])
        return response.json()

    def image(self, path):
        assert path.startswith('/media/')
        response = self.get(URL + path, timeout=8)
        response.raise_for_status()
        assert response.headers['Content-Type'].startswith('image/')
        with Image.open(io.BytesIO(response.content)) as image:
            image.verify()
        return hashlib.sha256(response.content).hexdigest()


def sample_views():
    views = {}
    for name, color, width in [('front', 'tan', 70), ('left', '#b18355', 30),
                               ('back', 'peru', 64), ('right', 'orange', 34)]:
        image = Image.new('RGB', (200, 300), 'white')
        sketch = ImageDraw.Draw(image)
        sketch.ellipse((75, 10, 125, 60), fill=color)
        sketch.rectangle((100 - width // 2, 60, 100 + width // 2, 175), fill=color)
        sketch.rectangle((75, 175, 95, 290), fill=color)
        sketch.rectangle((108, 175, 128, 290), fill=color)
        with io.BytesIO() as buffer:
            image.save(buffer, 'PNG')
            views[name] = 'data:image/png;base64,' + base64.b64encode(buffer.getvalue()).decode('ascii')
    return views


def world(client, client_id, action, **data):
    return client.write('social/world/' + action, {'client_id': client_id, **data})


def login(client, credentials, owner):
    assert client.write('auth/login', credentials)['user']['id'] == owner
    assert client.read('bootstrap')['user']['id'] == owner


def main(data):
    once = secrets.token_hex(4)
    alice = {'username': 'local_a_' + once, 'password': '123456'}
    bob = {'username': 'local_b_' + once, 'password': '1234567890'}
    with Client() as a, Client() as b:
        health = a.get(URL + '/healthz', timeout=5).json()
        assert health['measurement_model'] is True and health['local_instance']
        info = a.read('bootstrap')
        assert info['invitation_required'] is False
        assert info['features']['town_map_version'] == 3
        assert isinstance(a.read('catalog/products')['products'], list)
        print('PASS: health/model, bootstrap v3 and catalog on loopback', flush=True)

        for bad_password in ('12345', '12345678901'):
            a.write('auth/register', {**alice, 'password': bad_password}, expected=400)
        alice_id = a.write('auth/register', alice)['user']['id']
        bob_id = b.write('auth/register', bob)['user']['id']
        a.write('auth/logout', {})
        login(a, alice, alice_id)
        print('PASS: local registration at 6 and 10 characters, rejected 5 and 11, fresh login', flush=True)

        view = sample_views()
        profile = a.write('profile', {'name': '本机测试娃娃', 'height_cm': 17, 'gender': 'female', 'views': view})
        pid = profile['id']
        path = profile['photos']['front']
        original_hash = a.image(path)
        assert b.get(URL + path, timeout=5).status_code == 404
        job = a.write('import-design', {'profile_id': pid, 'views': view})
        assert job['status'] == 'succeeded' and len(job['images']) == 4
        print('PASS: profile saved, authorized photo download, four test try-on images imported', flush=True)

        aid, bid = secrets.token_hex(16), secrets.token_hex(16)
        first = world(a, aid, 'join')
        world(b, bid, 'join')
        assert isinstance(a.read('social/feed')['posts'], list)
        a.write('social/friend', {'peer_id': bob_id, 'action': 'request'})
        b.write('social/friend', {'peer_id': alice_id, 'action': 'accept'})
        layout = first['visiting']['room_layout']
        occupied = {(item['x'], item['y']) for item in layout['items']}
        assert (23, 17) not in occupied
        layout['items'].append({'id': 'smoke-plant', 'type': 'plant', 'x': 23, 'y': 17,
                                'rotation': 0, 'tone': 'sage'})
        changed = world(a, aid, 'room-save', layout=layout, revision=first['visiting']['layout_revision'])
        assert changed['room_layout'] == layout
        assert world(b, bid, 'enter', room='home:' + alice_id)['visiting']['room_layout'] == layout
        assert world(a, aid, 'enter', room='home:' + bob_id)['room'] == 'home:' + bob_id
        print('PASS: two accounts entered town, became friends, visited both ways; visitor read saved furniture', flush=True)

    subprocess.run([sys.executable, str(REPO / 'tools/local-wechat.py'), 'restart', '--data-dir', str(data)],
                   cwd=REPO, check=True)
    with Client() as a, Client() as b:
        new_health = a.get(URL + '/healthz', timeout=5).json()
        assert new_health['local_instance'] != health['local_instance']
        login(a, alice, alice_id)
        login(b, bob, bob_id)
        loaded = a.read('profile/' + pid)
        assert loaded['id'] == pid and a.image(loaded['photos']['front']) == original_hash
        assert job['id'] in [item['id'] for item in loaded['designs']]
        saved_job = a.read('job/' + job['id'])
        for image in saved_job['images'].values():
            a.image(image)
        revisited = world(a, secrets.token_hex(16), 'join')
        assert revisited['visiting']['room_layout'] == layout
        assert world(b, secrets.token_hex(16), 'join')['home']['owner']['id'] == bob_id

    database = data / 'accounts.sqlite3'
    with closing(sqlite3.connect(database.resolve().as_uri() + '?mode=ro', uri=True)) as db:
        stored = db.execute('SELECT password FROM users WHERE id = ?', (alice_id,)).fetchone()[0]
        assert stored != alice['password'] and ':' in stored
    assert (data / 'profiles' / pid / 'profile.json').is_file()
    print(f'PASS: restarted process, fresh logins, matching photo, four downloaded wardrobe images, saved room, hashed account at {database}')
    print(f'Profile record written at {data / "profiles" / pid}')
    print('Image provider configured:', bool(info['image_configured']))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--data-dir', default=Path(r'E:\娃衣小筑数据'), type=Path)
    main(parser.parse_args().data_dir)
