"""Container inputs exclude data and generated credentials; preparation preserves secrets."""
import json
from pathlib import Path
import importlib.util
import os
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]


def test_cloudbase_secret_preparation_is_private_and_repeatable(tmp_path):
    spec = importlib.util.spec_from_file_location('deploy_cloudbase', ROOT / 'tools/deploy-cloudbase.py')
    tool = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(tool)
    values = tool.settings({'HEJU_API_KEY': 'existing-image-key', 'TRIPO_API_KEY': 'existing-model-key', 'CUSTOM_SETTING': 'preserved'}, tmp_path)
    assert len(values['APP_SECRET']) >= 32 and 6 <= len(values['ADMIN_PASSWORD']) <= 10
    again = tool.settings({}, tmp_path)
    assert all(again[key] == values[key] for key in ('APP_SECRET', 'ADMIN_PASSWORD'))
    assert not any(key in values for key in ('HEJU_API_KEY', 'TRIPO_API_KEY'))
    assert values['DOLLFIT_AI_GENERATION'] == 'false'
    assert values['CUSTOM_SETTING'] == 'preserved' and values['INVITE_CODE'] == ''
    assert (tmp_path / 'cloudbase.env').is_file() and not (tmp_path / 'environment.json').exists()
    import pytest
    with pytest.raises(ValueError):
        tool.settings({}, ROOT / 'private-deployment-credentials')


def test_container_excludes_local_data_and_verifies_model_assets():
    dockerfile = (ROOT / 'dollfit/Dockerfile').read_text(encoding='utf-8')
    ignored = (ROOT / 'dollfit/.dockerignore').read_text(encoding='utf-8').splitlines()
    assert {'data', 'reports', '.env', '.env.*', '**/*.dpapi', '**/*.sqlite*'} <= set(ignored)
    assert {'models', 'bundled'} <= set(ignored)
    assert 'DOLLFIT_AI_GENERATION=false' in dockerfile
    assert 'DOLLFIT_MEASUREMENT=false' in dockerfile
    assert 'requirements-community.txt' in dockerfile
    assert 'python -m deployment.assets restore' not in dockerfile
    assert 'DATA_EPHEMERAL=true' in dockerfile
    assert 'PORT=8080' in dockerfile and 'EXPOSE 8080' in dockerfile
    assert 'CMD ["python", "-m", "deployment.start"]' in dockerfile


def test_repository_root_and_backend_directory_build_the_same_application():
    nested = (ROOT / 'dollfit/Dockerfile').read_text(encoding='utf-8').strip()
    top = (ROOT / 'Dockerfile').read_text(encoding='utf-8').strip()
    expected = nested.replace('COPY requirements-community.txt ./', 'COPY dollfit/requirements-community.txt ./').replace('COPY . .', 'COPY dollfit/ .')
    assert top == expected
    ignored = (ROOT / '.dockerignore').read_text(encoding='utf-8').splitlines()
    assert {'!dollfit/**', 'dollfit/models', 'dollfit/bundled', 'dollfit/data', 'dollfit/.env', 'dollfit/tests'} <= set(ignored)


def test_community_backend_bootstraps_without_any_model_directory(tmp_path):
    source = tmp_path / 'app'
    shutil.copytree(ROOT / 'dollfit', source, ignore=shutil.ignore_patterns('models', 'bundled', 'data', 'reports', 'logs', 'tests', '__pycache__'))
    environment = {**os.environ, 'APP_SECRET': 'test-only-' + 'a' * 40, 'DOLLFIT_AI_GENERATION': 'false', 'DOLLFIT_MEASUREMENT': 'false',
                   'DATA_DIR': str(tmp_path / 'state'), 'ADMIN_PASSWORD': 'Test123456'}
    command = '''from fastapi.testclient import TestClient
from runtime.cloud_app import app
with TestClient(app) as client:
    state=client.get('/api/bootstrap').json()
    assert len(state['measurement_fields'])==13
    assert not state['features']['ai_generation']
    assert client.get('/healthz').json()['measurement_model'] is False
'''
    result = subprocess.run([sys.executable, '-X', 'utf8', '-c', command], cwd=source, env=environment, capture_output=True, text=True, encoding='utf-8', timeout=30)
    assert result.returncode == 0, result.stderr
