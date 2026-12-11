"""Release capabilities: the native community edition has no AI creation endpoints."""
import os


def generation_enabled():
    return os.environ.get('DOLLFIT_AI_GENERATION', 'true').lower() == 'true'


def measurement_enabled():
    return os.environ.get('DOLLFIT_MEASUREMENT', 'true').lower() == 'true'


def creation_path(path):
    return path in ('design', 'retry-design', 'tripo', 'tripo-recover', 'test-tripo', 'settings/test-tripo', 'social/world/avatar-create')
