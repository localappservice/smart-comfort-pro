"""Local Smart Comfort Pro integration and administrative panel."""
from __future__ import annotations

from pathlib import Path

from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.components.websocket_api import messages as ws_messages
from homeassistant.const import Platform
from homeassistant.exceptions import ConfigEntryError
from homeassistant.helpers.storage import Store as _ScpmapStore

# Match the schema library of this Core release, even if both are installed.
if hasattr(ws_messages, "probatio") or "probatio" in type(
    ws_messages.BASE_COMMAND_MESSAGE_SCHEMA
).__module__:
    import probatio as vol
else:
    import voluptuous as vol

from .bridge import Bridge
from . import native

DOMAIN = "smart_comfort_pro"
TITLE = "Smart Comfort Pro"
PANEL = "smart-comfort-pro"
SCRIPT = "/smart_comfort_pro_static/panel.js"
# Each release gets a distinct module URL, even with reproducible ZIP timestamps.
PANEL_VERSION = "1.0.7"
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
        scpmap_register(hass)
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
        await hass.async_add_executor_job(native.read_ids)
        await bridge.start()
        component["bridge"] = bridge
        component["entry_id"] = entry.entry_id
        await hass.config_entries.async_forward_entry_setups(entry, _platforms(bridge))
    except BaseException:
        await _stop(hass, bridge)
        raise
    return True


def _platforms(bridge):
    return PLATFORMS


async def async_unload_entry(hass, entry):
    """Keep process-wide handlers available for a later reload."""
    component = hass.data[DOMAIN]
    if component.get("entry_id") != entry.entry_id:
        return False
    if not await hass.config_entries.async_unload_platforms(entry, _platforms(component['bridge'])):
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

# Smart Comfort Pro 1.0.7 — independent, admin-only floor plan storage.
# This block is also valid when appended to the integration's __init__.py.
import asyncio as _scpmap_asyncio
import re as _scpmap_re
from copy import deepcopy as _scpmap_copy

_SCPMAP_KEY = "smart_comfort_pro_floorplan"
_SCPMAP_GET = "smart_comfort_pro/map_get"
_SCPMAP_SAVE = "smart_comfort_pro/map_save"
_SCPMAP_REV_LIMIT = (1 << 53) - 1
_SCPMAP_ID = _scpmap_re.compile(r"[a-zA-Z0-9_-]{1,64}")
_SCPMAP_ENTITY = _scpmap_re.compile(
    r"(?:sensor|binary_sensor|cover|fan|climate|humidifier|switch|input_boolean|"
    r"input_number|input_select|weather|light|number|select|air_quality)"
    r"\.[a-z0-9]+(?:_[a-z0-9]+)*"
)
_SCPMAP_UNSAFE = _scpmap_re.compile(
    r"[<>\x00-\x1f\x7f-\x9f\ud800-\udfff\u202a-\u202e\u2066-\u2069]"
    r"|(?:javascript|vbscript|data)\s*:", _scpmap_re.IGNORECASE,
)
_SCPMAP_COLORS = ("teal", "blue", "amber", "rose", "violet", "slate")
_SCPMAP_HEX_COLOR = _scpmap_re.compile(r"#[A-Fa-f0-9]{6}")
_SCPMAP_METRICS = ("metric.temperature", "metric.co2", "metric.humidity", "metric.absolute")
_SCPMAP_ICONS = ("bed", "sofa", "bath", "kitchen", "office", "home", "garage", "leaf", "box", "fan")


def _scpmap_require(ok, message):
    if not ok:
        raise ValueError(message)


def _scpmap_shape(obj, fields):
    _scpmap_require(type(obj) is dict and obj.keys() == fields,
                    "La cartina contiene campi mancanti o non previsti.")


def _scpmap_text(value, *, limit=64, required=False):
    _scpmap_require(type(value) is str and len(value) <= limit
                    and ((not required and not value) or value.strip()) and not _SCPMAP_UNSAFE.search(value),
                    "Verifica lunghezza e caratteri di nomi, etichette e stanze.")


def _scpmap_identity(obj, ids):
    key = obj["id"]
    _scpmap_require(type(key) is str and _SCPMAP_ID.fullmatch(key) and key not in ids,
                    "Identificativo ripetuto o non valido nella cartina.")
    ids.add(key)
    _scpmap_text(obj["name"], required=True)


def _scpmap_validate(layout):
    """Accept inert display data only. Broken or unavailable references can be repaired later."""
    _scpmap_shape(layout, {"version", "floors"})
    _scpmap_require(type(layout["version"]) is int and layout["version"] == 1,
                    "Versione della cartina non supportata.")
    floors = layout["floors"]
    _scpmap_require(type(floors) is list and 1 <= len(floors) <= 12,
                    "La cartina deve avere da 1 a 12 piani.")
    floor_ids, tile_ids = set(), set()
    for floor in floors:
        _scpmap_shape(floor, {"id", "name", "tiles"})
        _scpmap_identity(floor, floor_ids)
        tiles = floor["tiles"]
        _scpmap_require(type(tiles) is list and len(tiles) <= 24,
                        "Ogni piano può contenere al massimo 24 riquadri.")
        occupied = set()
        for tile in tiles:
            _scpmap_shape(tile, {"id", "name", "room", "x", "y", "w", "h", "color", "icon", "sensors"})
            _scpmap_identity(tile, tile_ids)
            _scpmap_text(tile["room"], limit=96)
            color = tile["color"]
            _scpmap_require(type(color) is str and (color in _SCPMAP_COLORS or _SCPMAP_HEX_COLOR.fullmatch(color))
                            and tile["icon"] in _SCPMAP_ICONS,
                            "Scegli un colore e un’icona disponibili.")
            x, y, w, h = (tile[k] for k in ("x", "y", "w", "h"))
            _scpmap_require(all(type(n) is int for n in (x, y, w, h))
                            and x >= 0 and y >= 0 and w >= 6 and h >= 4
                            and x + w <= 24 and y + h <= 24,
                            "Mantieni il riquadro di almeno 6 × 4 celle nella griglia 24 × 24.")
            cells = {(i, j) for i in range(x, x + w) for j in range(y, y + h)}
            _scpmap_require(occupied.isdisjoint(cells), "I riquadri non possono sovrapporsi.")
            occupied.update(cells)
            sensors = tile["sensors"]
            _scpmap_require(type(sensors) is list and len(sensors) <= 8,
                            "Ogni riquadro può mostrare al massimo 8 indicatori.")
            entities = set()
            for item in sensors:
                _scpmap_shape(item, {"entity", "label"})
                entity = item["entity"]
                _scpmap_require(type(entity) is str and len(entity) <= 255
                                and (_SCPMAP_ENTITY.fullmatch(entity) or (tile["room"] and entity in _SCPMAP_METRICS))
                                and entity not in entities,
                                "Entità non valida, ripetuta o non ammessa nella cartina.")
                entities.add(entity)
                _scpmap_text(item["label"])


def _scpmap_revision(value):
    return type(value) is int and 0 <= value <= _SCPMAP_REV_LIMIT


def scpmap_register(hass):
    """Register once during async_setup. Only edit the private map, never the controller."""
    _scpmap_vol = globals().get("vol")
    if _scpmap_vol is None:
        import voluptuous as _scpmap_vol
    _scpmap_ws = websocket_api

    if hass.data.get(_SCPMAP_KEY) is not None:
        return
    lock = _scpmap_asyncio.Lock()
    store = None

    async def read():
        nonlocal store
        if store is None:
            store = _ScpmapStore(hass, 1, _SCPMAP_KEY, private=True)
        record = await store.async_load()
        if record is None:
            return {"revision": 0, "layout": None}
        _scpmap_shape(record, {"revision", "layout"})
        _scpmap_require(_scpmap_revision(record["revision"]) and record["revision"] > 0,
                        "Revisione non valida.")
        _scpmap_validate(record["layout"])
        return record

    async def handle(connection, msg, saving):
        if getattr(getattr(connection, "user", None), "is_admin", False) is not True:
            connection.send_error(msg["id"], "unauthorized", "Serve un account amministratore.")
            return
        try:
            if saving:
                _scpmap_shape(msg, {"id", "type", "revision", "layout"})
                _scpmap_require(_scpmap_revision(msg["revision"]), "Revisione non valida.")
                _scpmap_validate(msg["layout"])
                draft = _scpmap_copy(msg["layout"])
            else:
                _scpmap_shape(msg, {"id", "type"})
        except ValueError as exc:
            connection.send_error(msg["id"], "map_invalid", str(exc))
            return

        try:
            async with lock:
                record = await read()
                if saving:
                    if msg["revision"] != record["revision"]:
                        connection.send_error(msg["id"], "map_conflict",
                                              "La cartina è cambiata. Ricaricala prima di salvare.")
                        return
                    if record["revision"] >= _SCPMAP_REV_LIMIT:
                        raise ValueError("Revision limit")
                    updated = {"revision": record["revision"] + 1, "layout": draft}
                    await store.async_save(updated)
                    # Verify the write before reporting a new revision to any client.
                    record = await read()
                    if record != updated:
                        raise OSError("Unconfirmed map write")
                outgoing = _scpmap_copy(record)
        except Exception:
            # Do not expose paths, room names or entity IDs to error logs or clients.
            connection.send_error(msg["id"], "map_storage",
                                  "Impossibile verificare la cartina salvata. Ricaricala e riprova.")
            return
        connection.send_result(msg["id"], outgoing)

    @_scpmap_ws.websocket_command({_scpmap_vol.Required("type"): _SCPMAP_GET})
    @_scpmap_ws.require_admin
    @_scpmap_ws.async_response
    async def scpmap_get(hass, connection, msg):
        await handle(connection, msg, False)

    @_scpmap_ws.websocket_command({
        _scpmap_vol.Required("type"): _SCPMAP_SAVE,
        _scpmap_vol.Required("revision"): int,
        _scpmap_vol.Required("layout"): dict,
    })
    @_scpmap_ws.require_admin
    @_scpmap_ws.async_response
    async def scpmap_save(hass, connection, msg):
        await handle(connection, msg, True)

    _scpmap_ws.async_register_command(hass, scpmap_get)
    _scpmap_ws.async_register_command(hass, scpmap_save)
    hass.data[_SCPMAP_KEY] = lock
