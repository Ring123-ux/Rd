"""Release capabilities: the native community edition has no AI creation endpoints."""
import os


def generation_enabled():
    return os.environ.get('DOLLFIT_AI_GENERATION', 'true').lower() == 'true'


def measurement_enabled():
    return os.environ.get('DOLLFIT_MEASUREMENT', 'false').lower() == 'true'


def creation_path(path):
    return path in ('design', 'retry-design', 'tripo', 'tripo-recover', 'test-tripo', 'settings/test-tripo', 'social/world/avatar-create')


def community_enabled():
    return os.environ.get("DOLLFIT_COMMUNITY", "true").lower() == "true"


def town_service(path):
    """The web edition only exposes contacts, private chat, town and tailoring."""
    section, _, rest = path.partition("/")
    action = rest.partition("/")[0]
    if section == "studio":
        return action in ("maker", "makers", "maker-save", "requests", "request", "progress-photo", "review") or action.startswith("request-")
    if section == "world":
        return not action.startswith(("guestbook", "housing", "wardrobe")) and action != "settings"
    return section in ("contacts", "people", "friend", "block", "member", "member-media",
                       "conversations", "messages", "message-photo", "read", "send", "library")
