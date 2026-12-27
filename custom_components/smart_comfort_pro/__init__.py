"""Local Smart Comfort Pro integration and administrative panel."""
from __future__ import annotations

from pathlib import Path

from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.components.websocket_api import messages as ws_messages
from homeassistant.const import Platform
from homeassistant.exceptions import ConfigEntryError

# Match the schema library of this Core release, even if both are installed.
if hasattr(ws_messages, "probatio") or "probatio" in type(
    ws_messages.BASE_COMMAND_MESSAGE_SCHEMA
).__module__:
    import probatio as vol
else:
    import voluptuous as vol

from .bridge import Bridge

DOMAIN = "smart_comfort_pro"
TITLE = "Smart Comfort Pro"
PANEL = "smart-comfort-pro"
SCRIPT = "/smart_comfort_pro_static/panel.js"
# Each release gets a distinct module URL, even with reproducible ZIP timestamps.
PANEL_VERSION = "0.9.3"
PLATFORMS = [Platform.SENSOR]
ROOM_ACTIONS = frozenset({"window_open", "window_closed"})
ACTIONS = ROOM_ACTIONS | {"enable", "disable", "sleep", "resume", "reset"}


async def async_setup(hass, config):
    """Register process-wide routes once. Never expose the component directory."""
    component = hass.data.setdefault(DOMAIN, {})
    if not component.get("registered"):
        script = Path(__file__).parent / "frontend" / "panel.js"
        await hass.http.async_register_static_paths(
            [StaticPathConfig(SCRIPT, str(script), False)]
        )
        for command in (_get, _save, _action):
            websocket_api.async_register_command(hass, command)
        component["registered"] = True
    return True


async def async_setup_entry(hass, entry):
    """Start only our entry. Do not remove any pre-existing panel on collision."""
    component = hass.data[DOMAIN]
    if "bridge" in component:
        raise ConfigEntryError("Smart Comfort Pro is already running")
    bridge = Bridge(hass, entry)
    await panel_custom.async_register_panel(
        hass=hass,
        webcomponent_name="smart-comfort-pro-panel",
        frontend_url_path=PANEL,
        sidebar_title=TITLE,
        sidebar_icon="mdi:home-thermometer-outline",
        module_url=f"{SCRIPT}?v={PANEL_VERSION}",
        embed_iframe=False,
        require_admin=True,
    )
    try:
        await bridge.start()
        component["bridge"] = bridge
        component["entry_id"] = entry.entry_id
        await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    except BaseException:
        await _stop(hass, bridge)
        raise
    return True


async def async_unload_entry(hass, entry):
    """Keep process-wide handlers available for a later reload."""
    component = hass.data[DOMAIN]
    if component.get("entry_id") != entry.entry_id:
        return False
    if not await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        return False
    await _stop(hass, component["bridge"])
    return True


async def _stop(hass, bridge):
    component = hass.data[DOMAIN]
    component.pop("bridge", None)
    component.pop("entry_id", None)
    try:
        frontend.async_remove_panel(hass, PANEL)
    finally:
        await bridge.stop()


async def _dispatch(hass, connection, msg, verb):
    """Accept only the complete message for a single administrative command."""
    bridge = hass.data[DOMAIN].get("bridge")
    if bridge is None:
        connection.send_error(msg["id"], "not_loaded", "Smart Comfort Pro is offline")
        return
    if verb != "get":
        revision = msg.get("revision")
        if type(revision) is not int or revision < 0:
            connection.send_error(msg["id"], "invalid_format", "Invalid revision")
            return
        if verb == "save" and not isinstance(msg.get("config"), dict):
            connection.send_error(msg["id"], "invalid_format", "Invalid configuration")
            return
        if verb == "action":
            action = msg.get("action")
            if not isinstance(action, str) or action not in ACTIONS:
                connection.send_error(msg["id"], "invalid_format", "Invalid action")
                return
            if action in ROOM_ACTIONS:
                room_id = msg.get("room_id")
                if not isinstance(room_id, str) or not room_id.strip():
                    connection.send_error(msg["id"], "invalid_format", "Invalid room")
                    return
    try:
        snapshot = await bridge.request(verb, msg)
    except ValueError as err:
        connection.send_error(msg["id"], "invalid_request", str(err))
        return
    connection.send_result(msg["id"], snapshot)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/get"})
@websocket_api.require_admin
@websocket_api.async_response
async def _get(hass, connection, msg):
    await _dispatch(hass, connection, msg, "get")


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/save",
        vol.Required("revision"): int,
        vol.Required("config"): dict,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def _save(hass, connection, msg):
    await _dispatch(hass, connection, msg, "save")


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/action",
        vol.Required("revision"): int,
        vol.Required("action"): str,
        vol.Optional("room_id"): str,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def _action(hass, connection, msg):
    await _dispatch(hass, connection, msg, "action")
