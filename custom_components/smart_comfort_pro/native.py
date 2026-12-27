"""The public distribution has no site-specific provisioning."""
from pathlib import Path


def read_ids():
    path = Path(__file__).with_name("native_ids.json")
    try:
        path.lstat()
    except FileNotFoundError:
        return None
    raise ValueError("This installation requires its original site-specific package")


def migrate(previous, ids, legacy_loaded):
    if ids is not None or previous.get("native_ids") is not None:
        raise ValueError("Restore the site-specific package before starting this installation")
    return previous


def check_config(config, ids):
    if ids is not None:
        raise ValueError("Unexpected site-specific settings")
