"""Start, update and back up the Windows WeChat test backend."""

import argparse
from contextlib import closing, contextmanager
from datetime import datetime
import hashlib
import json
import msvcrt
import os
from pathlib import Path
import secrets
import shutil
import socket
import sqlite3
import subprocess
import sys
from threading import Thread
import time
from urllib.error import URLError
from urllib.request import ProxyHandler, build_opener


REPO = Path(__file__).resolve().parents[1]
BACKEND = REPO / 'dollfit'
BRANCH = 'local-wechat-testing'
ORIGIN = 'origin'
BASE_URL = 'http://127.0.0.1:10000'
CONTROL = '.local-testing'
LOCAL_HTTP = build_opener(ProxyHandler({}))


def git(*args):
    return subprocess.run(
        ['git', '-c', f'safe.directory={REPO.as_posix()}', '-C', str(REPO), *args],
        check=True, stdout=subprocess.PIPE, text=True, encoding='utf-8',
    ).stdout.strip()


def get(path):
    try:
        with LOCAL_HTTP.open(BASE_URL + path, timeout=1.5) as response:
            return json.load(response)
    except (OSError, URLError, ValueError):
        return {}


def port_in_use():
    try:
        with socket.create_connection(('127.0.0.1', 10000), timeout=1):
            return True
    except OSError:
        return False


def wait_until(predicate, seconds):
    deadline = time.monotonic() + seconds
    while time.monotonic() < deadline:
        if predicate():
            return True
        time.sleep(0.25)
    return False


def timestamp():
    return datetime.now().astimezone().isoformat(timespec='seconds')


def verify_sqlite(path):
    with closing(sqlite3.connect(path.resolve().as_uri() + '?mode=ro', uri=True)) as db:
        if db.execute('PRAGMA integrity_check').fetchall() != [('ok',)]:
            raise RuntimeError(f'SQLite integrity check failed: {path}')


class LocalService:
    def __init__(self, data):
        self.data = data.resolve()
        if self.data == Path(self.data.anchor) or self.data.is_relative_to(REPO):
            raise ValueError('Use a dedicated data directory outside the checkout.')
        self.control = self.data / CONTROL
        self.control.mkdir(parents=True, exist_ok=True)
        self.active = self.control / 'active.json'
        self.server_log = self.control / 'server.log'
        self.log_file = self.control / 'maintenance.log'

    def log(self, message):
        print(message, flush=True)
        with self.log_file.open('a', encoding='utf-8') as stream:
            print(timestamp(), message, file=stream)

    @contextmanager
    def exclusive(self):
        with (self.control / 'operation.lock').open('a+b') as lock:
            if not lock.tell():
                lock.write(b'\0')
                lock.flush()
            lock.seek(0)
            try:
                msvcrt.locking(lock.fileno(), msvcrt.LK_NBLCK, 1)
            except OSError as error:
                raise RuntimeError('Another start, stop, backup or update is running.') from error
            yield

    def worker_env(self, token):
        settings = self.control / 'settings.json'
        config = json.loads(settings.read_text(encoding='utf-8-sig')) if settings.is_file() else {}
        allowed = {'HEJU_API_KEY'}
        if not isinstance(config, dict) or set(config) - allowed or any(not isinstance(v, str) for v in config.values()):
            raise ValueError('settings.json may contain HEJU_API_KEY as a string.')
        key = self.control / 'app.secret'
        if not key.exists():
            key.write_text(secrets.token_hex(32), encoding='ascii')
        env = os.environ.copy()
        for name in ('RENDER', 'RENDER_EXTERNAL_URL', 'DATA_EPHEMERAL', 'ADMIN_PASSWORD', 'ADMIN_USERNAME',
                     'INVITE_CODE', 'HEJU_API_KEY', 'PYTHONPATH', 'PYTHONHOME'):
            env.pop(name, None)
        return {
            **env, **config, 'APP_SECRET': key.read_text(encoding='ascii').strip(),
            'APP_URL': BASE_URL, 'DOLLFIT_LOCAL_TEST': '1', 'DOLLFIT_BIND_HOST': '127.0.0.1',
            'DATA_DIR': str(self.data), 'PORT': '10000', 'WORLD_TEST_MODE': 'false',
            'DOLLFIT_LOCAL_INSTANCE': token, 'PYTHONUTF8': '1',
        }

    def dependency_key(self):
        fingerprint = hashlib.sha256()
        for name in ('requirements.txt', 'requirements-lock.txt'):
            fingerprint.update((BACKEND / name).read_bytes())
        return fingerprint.hexdigest()[:16]

    def python(self):
        key = self.dependency_key()
        baseline = self.control / 'baseline-requirements'
        if not baseline.exists():
            if sys.prefix == sys.base_prefix:
                raise RuntimeError('Run this script using the project Python 3.12 virtual environment.')
            baseline.write_text(key, encoding='ascii')
        if key == baseline.read_text(encoding='ascii').strip():
            return Path(sys.executable)
        venv = self.control / 'python' / key
        executable = venv / 'Scripts/python.exe'
        ready = venv / 'installed'
        if not ready.exists():
            self.log(f'Installing updated dependencies in {venv}')
            with self.server_log.open('ab') as log:
                subprocess.run([sys.executable, '-m', 'venv', str(venv)], check=True,
                               stdout=log, stderr=subprocess.STDOUT)
                subprocess.run([str(executable), '-m', 'pip', 'install', '--disable-pip-version-check',
                                '-r', str(BACKEND / 'requirements.txt')], check=True,
                               stdout=log, stderr=subprocess.STDOUT)
            ready.touch()
        return executable

    def start(self):
        if self.active.exists() or port_in_use():
            raise RuntimeError('Service state already exists or port 10000 is in use. Check status and server.log.')
        token = secrets.token_hex(12)
        python = self.python()
        env = self.worker_env(token)
        self.active.write_text(json.dumps({'instance': token, 'commit': git('rev-parse', 'HEAD')}),
                               encoding='ascii')
        process = None
        try:
            with self.server_log.open('ab') as log:
                process = subprocess.Popen(
                    [str(python), '-u', str(Path(__file__).resolve()), '_serve', '--data-dir', str(self.data)],
                    cwd=BACKEND, stdin=subprocess.DEVNULL, stdout=log, stderr=subprocess.STDOUT, env=env,
                    creationflags=subprocess.DETACHED_PROCESS | subprocess.CREATE_NEW_PROCESS_GROUP,
                )
            status = {}

            def ready():
                status.update(get('/healthz'))
                return (status.get('measurement_model') is True and status.get('local_instance') == token
                        and get('/api/bootstrap').get('invitation_required') is False)

            if not wait_until(lambda: ready() or process.poll() is not None, 45) or not ready():
                raise RuntimeError(f'Startup check failed. See {self.server_log}')
        except Exception:
            if process is not None and process.poll() is None:
                self.stop()
            elif self.active.exists():
                self.active.unlink()
            raise
        self.log(f'Started {git("rev-parse", "--short", "HEAD")} at {BASE_URL}; data: {self.data}')

    def stop(self):
        if not self.active.exists():
            if port_in_use():
                raise RuntimeError('Port 10000 belongs to another process. Stop it separately.')
            return
        token = json.loads(self.active.read_text(encoding='ascii'))['instance']
        (self.control / ('stop-' + token)).touch()
        if not wait_until(lambda: not self.active.exists() and not port_in_use(), 60):
            raise RuntimeError(f'Service shutdown could not be confirmed. Inspect {self.server_log}')
        self.log('Service stopped.')

    def serve(self):
        token = os.environ['DOLLFIT_LOCAL_INSTANCE']
        stop_file = self.control / ('stop-' + token)
        sys.path.insert(0, str(BACKEND))

        def watch(server):
            def shutdown():
                while not stop_file.exists():
                    time.sleep(0.2)
                server.should_exit = True

            Thread(target=shutdown, daemon=True).start()

        try:
            from deployment.start import main

            main(on_server=watch)
        finally:
            stop_file.unlink(missing_ok=True)
            state = json.loads(self.active.read_text(encoding='ascii')) if self.active.exists() else {}
            if state.get('instance') == token:
                self.active.unlink(missing_ok=True)

    def user_files(self):
        return (entry for entry in self.data.iterdir() if entry.name != CONTROL)

    def backup(self, commit, reason):
        root = self.control / 'backups'
        root.mkdir(exist_ok=True)
        target = root / (datetime.now().strftime('%Y%m%d-%H%M%S-') + secrets.token_hex(3))
        contents = target / 'data'
        contents.mkdir(parents=True)
        for entry in self.user_files():
            if entry.name.endswith(('.sqlite3-wal', '.sqlite3-shm', '.sqlite3-journal')):
                continue
            archive = contents / entry.name
            if entry.suffix == '.sqlite3':
                with closing(sqlite3.connect(entry.resolve().as_uri() + '?mode=ro', uri=True)) as source:
                    with closing(sqlite3.connect(archive)) as copy:
                        source.backup(copy)
                verify_sqlite(archive)
            elif entry.is_dir():
                shutil.copytree(entry, archive)
            else:
                shutil.copy2(entry, archive)
        (target / 'snapshot.json').write_text(json.dumps({
            'commit': commit, 'time': timestamp(), 'reason': reason,
        }), encoding='utf-8')
        self.log(f'Backup verified: {target}')
        return target

    def restore(self, snapshot):
        root = (self.control / 'backups').resolve()
        snapshot = snapshot.resolve()
        if snapshot.parent != root or not (snapshot / 'snapshot.json').is_file():
            raise ValueError('Choose a completed snapshot from this environment.')
        contents = snapshot / 'data'
        for db in contents.glob('*.sqlite3'):
            verify_sqlite(db)
        recovery = self.control / ('before-restore-' + secrets.token_hex(6))
        staged, previous = recovery / 'restored', recovery / 'previous'
        shutil.copytree(contents, staged)
        previous.mkdir()
        self.log(f'Recovering {snapshot.name}; previous data retained in {previous}')
        moved, installed = [], []
        try:
            for entry in list(self.user_files()):
                entry.rename(previous / entry.name)
                moved.append(entry)
            for entry in staged.iterdir():
                destination = self.data / entry.name
                entry.rename(destination)
                installed.append(destination)
        except OSError:
            for destination in reversed(installed):
                destination.rename(staged / destination.name)
            for entry in reversed(moved):
                (previous / entry.name).rename(entry)
            raise

    def update(self, skip_fetch):
        if git('branch', '--show-current') != BRANCH:
            raise RuntimeError(f'Updates must run from branch {BRANCH}.')
        if git('status', '--porcelain'):
            raise RuntimeError('Checkout has uncommitted changes. Commit or move them before updating.')
        if not skip_fetch:
            git('fetch', ORIGIN, f'+refs/heads/{BRANCH}:refs/remotes/{ORIGIN}/{BRANCH}')
        old = git('rev-parse', 'HEAD')
        new = git('rev-parse', f'refs/remotes/{ORIGIN}/{BRANCH}')
        if old == new:
            self.log(f'Already current: {old}')
            if not self.active.exists():
                self.start()
            else:
                instance = json.loads(self.active.read_text(encoding='ascii'))['instance']
                if get('/healthz').get('local_instance') != instance:
                    raise RuntimeError(f'The running revision cannot be verified. Inspect {self.server_log}')
            return
        git('merge-base', '--is-ancestor', old, new)
        self.log(f'Applying fast-forward {old} -> {new}')
        was_running = self.active.exists()
        self.stop()
        try:
            snapshot = self.backup(old, f'before updating to {new}')
        except Exception:
            if was_running:
                self.start()
            raise
        try:
            git('merge', '--ff-only', new)
            self.start()
        except Exception as original:
            self.log(f'Update failed: {original}')
            self.stop()
            git('reset', '--keep', old)
            self.restore(snapshot)
            self.start()
            self.log(f'Rolled back to {old}')
            raise RuntimeError('Update failed and the previous release was restored.') from original
        self.log(f'Update verified: {new}')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('action', choices=('start', 'stop', 'restart', 'status', 'update', 'backup', 'restore', '_serve'))
    parser.add_argument('--data-dir', default=os.environ.get('DOLLFIT_LOCAL_DATA_DIR', r'E:\娃衣小筑数据'), type=Path)
    parser.add_argument('--snapshot', type=Path)
    parser.add_argument('--after-fetch', action='store_true', help='Use the remote reference from a manual fetch.')
    options = parser.parse_args()
    service = LocalService(options.data_dir)
    if options.action == '_serve':
        service.serve()
    elif options.action == 'status':
        print(json.dumps({'health': get('/healthz'), 'data_dir': str(service.data),
                          'running_revision': service.active.read_text(encoding='ascii') if service.active.exists() else None},
                         ensure_ascii=False))
    else:
        with service.exclusive():
            if options.action == 'update':
                service.update(options.after_fetch)
            elif options.action in ('start', 'stop', 'restart'):
                if options.action in ('stop', 'restart'):
                    service.stop()
                if options.action in ('start', 'restart'):
                    service.start()
            elif options.action == 'backup':
                running = service.active.exists()
                service.stop()
                try:
                    service.backup(git('rev-parse', 'HEAD'), 'manual backup')
                finally:
                    if running:
                        service.start()
            elif options.action == 'restore':
                if not options.snapshot:
                    parser.error('restore requires --snapshot')
                if service.active.exists() or port_in_use():
                    raise RuntimeError('Stop the test backend before restoring data.')
                service.restore(options.snapshot)


if __name__ == '__main__':
    try:
        main()
    except (RuntimeError, ValueError, OSError, subprocess.CalledProcessError) as error:
        print(error, file=sys.stderr)
        raise SystemExit(1) from error
