"""Deploy the full backend; users never need to type an environment-variable JSON object."""
import argparse
import json
import os
import re
from pathlib import Path
import secrets
import shutil
import string
import subprocess

REPO = Path(__file__).resolve().parents[1]
ENV = 'tiny-hornet-d4g7offy329a86791'
SERVICE = 'dollfit'


def outside(path):
    path = Path(path).resolve()
    if path.is_relative_to(REPO):
        raise ValueError('部署凭据和构建目录必须放在 Git 仓库外。')
    return path


def settings(online, directory):
    directory = outside(directory)
    directory.mkdir(parents=True, exist_ok=True)
    saved = directory / 'cloudbase.env'
    private = {}
    if saved.exists():
        for row in saved.read_text(encoding='utf-8').splitlines():
            key, sep, value = row.partition('=')
            if sep:
                private[key] = value
    result = dict(online)
    for key in ('APP_SECRET', 'ADMIN_PASSWORD'):
        if not result.get(key):
            result[key] = private.get(key) or os.environ.get(key, '')
    result['APP_SECRET'] = result['APP_SECRET'] or secrets.token_hex(32)
    result['ADMIN_PASSWORD'] = result['ADMIN_PASSWORD'] or ''.join(secrets.choice(string.ascii_letters + string.digits) for _ in range(10))
    if len(result['APP_SECRET']) < 32 or not 6 <= len(result['ADMIN_PASSWORD']) <= 10:
        raise ValueError('应用密钥或管理员密码格式无效；不会静默替换已有凭据。')
    for key in ('HEJU_API_KEY', 'TRIPO_API_KEY'):
        result.pop(key, None)
    result.update(PORT='8080', WORLD_TEST_MODE='false', INVITE_CODE='', DOLLFIT_AI_GENERATION='false', DOLLFIT_MEASUREMENT='false')
    # Persist once outside Git so rerunning never rotates application/session secrets.
    temporary = saved.with_suffix('.tmp')
    temporary.write_text(''.join(key + '=' + result[key] + '\n' for key in ('APP_SECRET', 'ADMIN_PASSWORD')), encoding='utf-8')
    temporary.replace(saved)
    return result


def stage(directory, build_dir=''):
    destination = outside(directory)
    if destination.exists():
        raise ValueError('构建目录已存在，请使用一个新的目录。')
    destination.mkdir(parents=True)
    relative_build = Path(build_dir or '.')
    if relative_build.is_absolute() or '..' in relative_build.parts:
        raise ValueError('云端构建目录无效。')
    content = destination / relative_build
    names = subprocess.check_output(['git', 'ls-files', '--cached', '--others', '--exclude-standard', '-z', 'dollfit'], cwd=REPO).decode().split('\0')
    for name in set(names):
        if not name:
            continue
        relative = Path(name).relative_to('dollfit')
        if relative.parts[0] in ('data', 'reports', 'logs', 'tests', 'models', 'bundled', '__pycache__', '.pytest_cache'):
            continue
        if relative.name.startswith('.env') or relative.name.endswith(('.dpapi', '.pyc', '.sqlite3')) or str(relative).replace('\\', '/') in ('models/bodym.onnx', 'examples/model.glb'):
            continue
        source = REPO / name
        if source.is_file():
            target = content / relative
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(source, target)
    return destination


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--cli', default='tcb')
    parser.add_argument('--private-dir', required=True, type=Path)
    parser.add_argument('--source', type=Path, help='Optional local staging directory; default deploys directly from GitHub.')
    parser.add_argument('--deploy', action='store_true')
    options = parser.parse_args()
    command = [options.cli, 'cloudrun', 'detail', '-e', ENV, '-s', SERVICE, '--json']
    detail = subprocess.run(command, capture_output=True, text=True, encoding='utf-8', check=True, timeout=90)
    data = json.loads(detail.stdout)['data']
    online = data.get('ServerConfig', {}).get('EnvParams') or '{}'
    values = settings(json.loads(online) if isinstance(online, str) else online, options.private_dir)
    values['APP_URL'] = data['BaseInfo']['DefaultDomainName'].rstrip('/')
    values.setdefault('DATA_DIR', '/tmp/dollfit-data')
    values.setdefault('DATA_EPHEMERAL', 'true')
    print('环境：' + ENV + '；服务：' + SERVICE + '；端口：8080。', flush=True)
    print('配置已自动合并，已有密钥不会替换；无需手填 JSON。', flush=True)
    if not options.deploy:
        print('仅准备配置；使用 --deploy 才会构建并发布。')
        return
    print('发布不含AI生成的社区服务；实例按平台规则计量用量。', flush=True)
    if options.source:
        source = stage(options.source, data.get('ServerConfig', {}).get('BuildDir') or '')
        command = [options.cli, '--yes', 'cloudrun', 'deploy', '-e', ENV, '-s', SERVICE, '--source', str(source), '--port', '8080',
                   '--min-num', '1', '--max-num', '1', '--open-access-types', 'MINIAPP,PUBLIC', '--env-params', json.dumps(values), '--force', '--wait', '--json']
    else:
        items = [{'Key': 'EnvParam', 'Value': json.dumps(values)}, {'Key': 'Port', 'IntValue': 8080},
                 {'Key': 'MinNum', 'IntValue': 1}, {'Key': 'MaxNum', 'IntValue': 1},
                 {'Key': 'CpuSpecs', 'FloatValue': 0.5}, {'Key': 'MemSpecs', 'FloatValue': 1},
                 {'Key': 'AccessTypes', 'ArrayValue': ['MINIAPP', 'PUBLIC']}, {'Key': 'HasDockerfile', 'BoolValue': True},
                 {'Key': 'Dockerfile', 'Value': 'Dockerfile'}, {'Key': 'BuildDir', 'Value': 'dollfit'}]
        body = {'EnvId': ENV, 'ServerName': SERVICE, 'Items': items, 'DeployInfo': {
            'DeployType': 'repository', 'ReleaseType': 'FULL',
            'RepoInfo': {'Source': 'github', 'Repo': 'Ring123-ux/Rd', 'Branch': 'wechat-cloudrun-20261211'}}}
        print('由腾讯云直接拉取GitHub；命令返回后仍需检查云端构建和运行状态。', flush=True)
        command = [options.cli, '--yes', 'api', 'tcbr', 'UpdateCloudRunServer', '--api-version', '2022-02-17',
                   '-e', ENV, '--body', json.dumps(body), '--json']
    sensitive = [str(value) for key, value in values.items() if any(term in key for term in ('KEY', 'SECRET', 'PASSWORD', 'TOKEN')) and value]
    with subprocess.Popen(command, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding='utf-8', errors='replace') as process:
        for line in process.stdout:
            for value in sensitive:
                line = line.replace(value, '[已隐藏]')
            line = re.sub(r'https?://[^\s"<>]+\?q-sign[^\s"<>]+', '[上传签名地址已隐藏]', line)
            print(line, end='', flush=True)
        code = process.wait()
    raise SystemExit(code)


if __name__ == '__main__':
    main()
