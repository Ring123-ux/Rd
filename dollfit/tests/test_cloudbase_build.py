"""Container inputs exclude data and generated credentials; preparation preserves secrets."""
import json
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]


def test_cloudbase_secret_preparation_is_private_and_repeatable(tmp_path):
    output = tmp_path / 'environment.json'
    cmd = [sys.executable, '-X', 'utf8', str(ROOT / 'tools/prepare-cloudbase-env.py'), '--output', str(output)]
    first = subprocess.run(cmd, capture_output=True, text=True, encoding='utf-8', check=True)
    values = json.loads(output.read_text(encoding='utf-8'))
    assert set(values) == {'APP_SECRET', 'ADMIN_PASSWORD'}
    assert len(values['APP_SECRET']) >= 32 and 6 <= len(values['ADMIN_PASSWORD']) <= 10
    assert all(secret not in first.stdout for secret in values.values())
    original = output.read_bytes()
    subprocess.run(cmd, capture_output=True, check=True)
    assert output.read_bytes() == original
    rejected = subprocess.run(cmd[:-1] + [str(ROOT / 'should-never-contain-credentials.json')], capture_output=True)
    assert rejected.returncode != 0
    assert not (ROOT / 'should-never-contain-credentials.json').exists()


def test_container_excludes_local_data_and_verifies_model_assets():
    dockerfile = (ROOT / 'dollfit/Dockerfile').read_text(encoding='utf-8')
    ignored = (ROOT / 'dollfit/.dockerignore').read_text(encoding='utf-8').splitlines()
    assert {'data', 'reports', '.env', '.env.*', '**/*.dpapi', '**/*.sqlite*'} <= set(ignored)
    assert 'python -m deployment.assets restore' in dockerfile
    assert 'DATA_EPHEMERAL=true' in dockerfile
    assert 'PORT=8080' in dockerfile and 'EXPOSE 8080' in dockerfile
    assert 'CMD ["python", "-m", "deployment.start"]' in dockerfile
