"""HA lifecycle, private storage and constrained service boundary for Smart Comfort Pro."""
from __future__ import annotations

import asyncio
from datetime import datetime, timedelta, time
from copy import deepcopy
import logging

from homeassistant.core import callback
from homeassistant.helpers.event import async_track_state_change_event, async_track_time_interval
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from . import planner, settings

_LOG = logging.getLogger(__name__)
_ORIGINAL = "smart_climate_comfort"
_WRONG_DRYER = "È stato selezionato un umidificatore al posto di un deumidificatore"


def _wrong_dryer(eid, states):
    """Both kinds share the humidifier domain. Reject only an explicit mismatch."""
    return (eid.startswith("humidifier.") and
            planner.attr(states, eid, "device_class") == "humidifier")


def _dryer_conflict(config, states):
    return any(_wrong_dryer(eid, states) for room in config["rooms"]
               for eid in room["dehumidifiers"])


def _fan_assignment(rooms, eid, step):
    """Shared devices must agree on mode, exact profiles and paired feedback."""
    assignment = None
    for room in rooms:
        if eid not in room["fans"]:
            continue
        feedback = room.get("fan_feedback") or room["fans"]
        if len(feedback) != len(room["fans"]):
            raise ValueError("Riscontri dei ventilatori non validi")
        source = feedback[room["fans"].index(eid)]
        mode = room.get("fan_mode", "power")
        presets = tuple(room.get("fan_" + key, key) for key in ("low", "high", "off"))
        supply = None
        if mode == "preset_power":
            switches = room.get("fan_power_switches") or []
            if len(switches) != len(room["fans"]) or source == eid:
                raise ValueError("Alimentazione o riscontro mancante")
            supply = switches[room["fans"].index(eid)]
            if not supply.startswith("switch.") or supply == source:
                raise ValueError("Alimentazione non valida")
        current = (mode, presets if mode in ("preset", "preset_power") else (), source, supply)
        if assignment is not None and assignment != current:
            raise ValueError("Configurazioni discordanti per lo stesso ventilatore")
        if step.get("feedback", eid) != source:
            raise ValueError("Riscontro estraneo al ventilatore")
        assignment = current
    if assignment is None:
        raise ValueError("Ventilatore non configurato")
    return assignment


def command(config, step, states=None):
    """Build only scalar, explicitly assigned targets. WS clients never supply a step."""
    if (not isinstance(step, dict) or type(step.get("entity")) is not str
            or type(step.get("kind")) is not str or "value" not in step):
        raise ValueError("Dispositivo non valido")
    states = states or {}
    eid = step["entity"]
    d = eid.split(".", 1)[0]
    v = step["value"]
    kind = step["kind"]
    rooms = config["rooms"]
    payload = {"entity_id": eid}
    if kind == "cover" and d == "cover" and type(v) is int and 0 <= v <= 100:
        if v == 0 and eid in config["global"]["awnings"]:
            return d, "close_cover", payload
        for r in rooms:
            if eid in r["covers"]:
                cfg = settings.effective(config, r)
                limits = cfg["window_limits"].get(eid, cfg)
                if v > limits["max_position"]:
                    break
            elif eid not in r["shutters"] or v not in (0,100):
                continue
            if v == 0:
                return d, "close_cover", payload
            return d, "set_cover_position", dict(payload,position=v)
    if kind == "power" and type(v) is bool and d in ("humidifier", "switch"):
        if _wrong_dryer(eid, states):
            raise ValueError(_WRONG_DRYER)
        if any(eid in r["dehumidifiers"] for r in rooms):
            return d, "turn_on" if v else "turn_off", payload
    if kind in ("fan", "fan_preset") and d in ("fan", "switch"):
        mode, presets, _, _ = _fan_assignment(rooms, eid, step)
        if kind == "fan" and mode == "power" and type(v) is bool:
            return d, "turn_on" if v else "turn_off", payload
        if (kind == "fan_preset" and mode in ("preset", "preset_power") and d == "fan"
                and type(v) is str and v.strip() and v in presets):
            advertised = planner.attr(states, eid, "preset_modes")
            if advertised is not None and (
                not isinstance(advertised, (list, tuple)) or v not in advertised
            ):
                raise ValueError("Profilo non disponibile sul ventilatore")
            return "fan", "set_preset_mode", dict(payload, preset_mode=v)
    g = config["global"]
    if kind == "vmc_sequence" and d in ("input_select", "select") and type(v) is str:
        # A selector is never interpreted as an arbitrary automation ID.
        paired = [r for r in rooms if r["vmc_selector"] == eid]
        if len(paired) != 2 or planner.state(states, eid) != v:
            raise ValueError("Selettore condiviso VMC non confermato")
        sequence = None
        for room in paired:
            modes = (room["vmc_low"], room["vmc_high"], room["vmc_extract"])
            actions = room.get("vmc_sequences", [])
            guards, relays = room["vmc_guards"], room["vmc_relays"]
            if (room.get("vmc_profile") != "paired" or not room["vmc_reselect"] or
                    v not in modes or len(set(actions)) != 3 or len(actions) != 3 or
                    not all(a.startswith("automation.") and a in guards for a in actions) or
                    not relays or step.get("feedback") != relays[0] or
                    planner.binary(states, relays[0]) is not False or
                    any(planner.binary(states, x) is None for x in relays) or
                    any(planner.binary(states, a) is not True or planner.attr(states, a, "current")
                        for a in guards)):
                raise ValueError("Consensi VMC non confermati")
            target = actions[modes.index(v)]
            if sequence and sequence != target:
                raise ValueError("Sequenze VMC discordanti")
            sequence = target
        if planner.weather(states, g) is not False or planner.binary(states, g["emergency_sensor"]) is not False:
            raise ValueError("Blocco meteo VMC")
        return "automation", "trigger", {"entity_id": sequence, "skip_condition": False}
    if kind in ("ac_off", "ac_cool", "summer_flag"):
        if (not g.get("summer_coordination") or step.get("feedback", eid) != eid or
                planner.weather(states, g) is not False or
                planner.binary(states, g["emergency_sensor"]) is not False or
                any(planner.binary(states, g[k]) is not True
                    for k in ("summer_mode_sensor", "summer_enabled_sensor")) or
                planner.SummerControl._vacation(states, g["summer_vacation_sensor"]) is not False):
            raise ValueError("Consensi estivi non confermati")
        if (kind == "summer_flag" and d == "input_boolean" and eid == g["summer_saving_flag"]
                and type(v) is bool and planner.binary(states, eid) is not None):
            return d, "turn_on" if v else "turn_off", payload
        if (d != "climate" or eid not in (g["summer_ac_day"], g["summer_ac_night"]) or
                any(eid == r["thermostat"] for r in rooms)):
            raise ValueError("Destinazione estiva non valida")
        if kind == "ac_off" and v is False and planner.state(states, eid) not in (None, "heat"):
            return "climate", "turn_off", payload
        target = g["summer_day"] if eid == g["summer_ac_day"] else g["summer_night"]
        zones = [r for r in rooms if r.get("summer_zone")]
        modes = planner.attr(states, eid, "hvac_modes")
        if (kind == "ac_cool" and type(v) in (float, int) and v == target and 18 <= v <= 32 and
                isinstance(modes, (list, tuple)) and "cool" in modes and
                planner.attr(states, eid, "temperature_unit") in (None, "°C", "C") and
                planner.state(states, eid) not in (None, "heat") and
                all(planner.binary(states, g[k]) is True for k in ("summer_cooling_consent", "summer_floor_off"))
                and any(r["covers"] for r in zones)
                and all(planner.binary(states, e) is False for r in zones for e in r["contacts"])
                and all(planner.motor(states, e) is not None and
                        planner.motor(states, e) <= min(7, settings.effective(config, r)["rest_position"])
                        for r in zones for e in r["covers"])):
            return "climate", "set_temperature", dict(payload, hvac_mode="cool", temperature=v)
        raise ValueError("Richiesta di raffrescamento non confermata")
    if kind=="select" and d in ("input_select","select"):
        for r in rooms:
            if eid == r["vmc_selector"] and v in (r["vmc_low"],r["vmc_high"],r["vmc_extract"]):
                return d, "select_option", dict(payload,option=v)
    raise ValueError("Comando estraneo alla configurazione Pro")


class Bridge:
    def __init__(self, hass, entry):
        self.hass = hass
        self.store = Store(hass, 1, "smart_comfort_pro." + entry.entry_id, private=True)
        self.lock = asyncio.Lock()
        self.listeners = set()
        self.cancel = self.cancel_states = self.job = None
        self.stopped = True
        self.enabled = False
        self.sleep_since = None
        self.transferred_rest = None
        self.pending = self.fault = None
        self.power_sent = None
        self.urgent_until = {}
        self.revision = 0
        self.config = settings.defaults()
        self.planner = planner.Planner()
        self.snapshot = {}
        self.saved = None
        self.alerts = {}
        self.ids = set()

    def subscribe(self, listener):
        self.listeners.add(listener)
        return lambda: self.listeners.discard(listener)

    def _observer(self):
        """Recognize the native controller only. A generic OFF switch is never authority."""
        eid = self.config["global"].get("handoff_switch")
        if not eid:
            return None
        try:
            from homeassistant.helpers import entity_registry as er
            from homeassistant.config_entries import ConfigEntryState
            reg = er.async_get(self.hass)
            entry = reg.async_get(eid)
            switch = self.hass.states.get(eid)
            entries = self.hass.config_entries.async_entries(_ORIGINAL)
            old = self.hass.data.get(_ORIGINAL + "_runtime")
            if (not entry or entry.platform != _ORIGINAL or entry.disabled_by is not None
                    or not entry.config_entry_id or entry.unique_id != entry.config_entry_id + "_native_control"
                    or not switch or switch.state != "off" or switch.attributes.get("restored")
                    or switch.attributes.get("requested") is not False
                    or switch.attributes.get("active") is not False
                    or switch.attributes.get("status") != "observe_only"
                    or not entries or not any(e.entry_id == entry.config_entry_id for e in entries)
                    or any(e.disabled_by is not None or e.state is not ConfigEntryState.LOADED for e in entries)
                    or not old or old.hass is not self.hass or old.enabled is not False
                    or old.settings is not self.hass.data.get(_ORIGINAL + "_native_settings")
                    or old.settings.control_requested is not False or old.status != "observe_only"
                    or old.fault is not None or old.pending is not None or old.conflicts() != []
                    or len(old.coords()) != 5):
                return None
            return old
        except Exception:
            # Unsupported or partially unloaded original. Never guess control ownership.
            return None

    def _legacy(self):
        if self.config["global"].get("handoff_switch"):
            return self._observer() is None
        return bool(self.hass.config_entries.async_entries(_ORIGINAL) or
                    _ORIGINAL in self.hass.config.components or _ORIGINAL in self.hass.data
                    or _ORIGINAL + "_runtime" in self.hass.data)

    def _take_rest(self):
        """Adopt one specific, verified rest request without clearing any HA input."""
        old = self._observer()
        g = self.config["global"]
        if not old or old.settings.emergency is not False or old.missing_feedback():
            raise ValueError("Verifica il controllo originale, le emergenze e i riscontri")
        data = self._read()
        if (self.snapshot["weather_status"]["danger"] is not False or self.snapshot["action_pending"]
                or self.planner.latched or any(r["blocks"] for r in self.snapshot["rooms"].values())
                or any(planner.motor(data, e) != 0 for r in self.config["rooms"] for e in r["covers"] + r["shutters"])
                or any(planner.binary(data, e) is not False for r in self.config["rooms"] for e in r["contacts"])
                or any(r["vmc_selector"] and planner.state(data, r["vmc_selector"]) != r["vmc_low"]
                       for r in self.config["rooms"])
                or any(planner.feedback(data, e) is not False for r in self.config["rooms"]
                       for e in (r["fan_feedback"] or r["fans"]) + (r["dehum_feedback"] or r["dehumidifiers"]))):
            raise ValueError("Attendi il riposo di tutti i dispositivi e verifica ogni stanza")
        mirror = g.get("sleep_mirror")
        if not mirror or not self.snapshot["sleep"] or not old.settings.sleep or planner.binary(data, mirror) is not True:
            raise ValueError("Il passaggio di prova richiede il riposo originale confermato")
        from homeassistant.helpers import entity_registry as er
        reg = er.async_get(self.hass)
        item = reg.async_get(mirror)
        owner = reg.async_get(g["handoff_switch"]).config_entry_id
        if (not item or item.platform != _ORIGINAL or item.config_entry_id != owner
                or item.unique_id != owner + "_native_sleep" or item.disabled_by is not None
                or planner.attr(data, mirror, "restored") or
                (g["presence_sensors"] and planner.occupancy(data, g["presence_sensors"]) is not True)):
            raise ValueError("Controlla il riposo originale e la presenza in casa")
        now = dt_util.now()
        day = old.settings.daily_cycle
        if day.get("active") or day.get("day") != now.date().isoformat() or type(day.get("count")) is not int:
            raise ValueError("Verifica il contatore dei ricambi dell’originale")
        for r in self.config["rooms"]:
            if r["covers"]:
                rid = r["id"]
                self.planner.cycles[rid] = max(self.planner.cycles.get(rid, 0), day["count"])
        self.sleep_since = now.timestamp()
        self.transferred_rest = (mirror, data[mirror]["changed"], old.settings.sleep_since)

    def _planning_config(self, data):
        # The old observer cannot expire its own paused flag. Consume exactly the
        # transferred request. A new rest edge, unavailable signal or independent
        # rest input still takes precedence. Do not write to the original.
        old = self._observer()
        if not old:
            return self.config
        house = dict(self.config["global"])
        # Preserve any existing full-tank lock and the original hygrostat veto.
        house["tank_full"] = house["tank_full"] or old.settings.tank_full is not False
        if self.enabled and self.transferred_rest:
            mirror, stamp, original_since = self.transferred_rest
            if (old.settings.sleep and old.settings.sleep_since == original_since
                    and house.get("sleep_mirror") == mirror
                    and planner.binary(data, mirror) is True and data[mirror].get("changed") == stamp):
                house["sleep_mirror"] = ""
        rooms = self.config["rooms"]
        if old.settings.hygrostat is not True:
            house["hygrostat"] = False
            rooms = [dict(room, hygrostat=False) for room in rooms]
        return {"global": house, "rooms": rooms}

    async def _send(self, domain, service, payload):
        """Serialize paired writes with the original's own enable/disable operation."""
        async def dispatch():
            if not self._may_send():
                raise RuntimeError("Controllo non esclusivo")
            await self.hass.services.async_call(domain, service, payload, blocking=True)
        if not self.config["global"].get("handoff_switch"):
            return await dispatch()
        old = self._observer()
        if old is None:
            raise RuntimeError("Controllo originale non confermato")
        async with old.lock:
            if self._observer() is not old:
                raise RuntimeError("Controllo originale cambiato")
            await dispatch()

    def _payload(self):
        return dict(config=self.config, revision=self.revision, memory=self.planner.persist(),
                    sleep_since=self.sleep_since, fault=self.fault, enabled=self.enabled, controller_version="1.0.1")

    async def _persist(self):
        current = self._payload()
        if current != self.saved:
            try:
                await self.store.async_save(current)
            except Exception:
                self.enabled = False
                self.fault = "Salvataggio non riuscito"
                raise
            self.saved = deepcopy(current)

    async def start(self):
        previous = await self.store.async_load() or {}
        self.config = settings.validate(previous.get("config",self.config))
        self.revision = previous.get("revision",0)
        self.planner = planner.Planner(previous.get("memory"))
        self.sleep_since = previous.get("sleep_since")
        self.fault = previous.get("fault")
        # Paired trials require a fresh, supervised handoff after a reload.
        self.enabled = bool(previous.get("enabled") is True and previous.get("controller_version") == "1.0.1"
                            and not self.config["global"].get("handoff_switch")
                            and not self._legacy() and not self.fault)
        self.stopped = False
        self._subscribe_states()
        await self._refresh(False)
        self.cancel = async_track_time_interval(self.hass, self._schedule, timedelta(seconds=10))

    async def stop(self):
        self.stopped = True
        for unsub in (self.cancel,self.cancel_states):
            if unsub:
                unsub()
        self.cancel = self.cancel_states = None
        async with self.lock:
            self.listeners.clear()

    def _subscribe_states(self):
        if self.cancel_states:
            self.cancel_states()
        self.ids = settings.entity_ids(self.config)
        self.cancel_states = (async_track_state_change_event(self.hass, list(self.ids), self._schedule)
                              if self.ids else None)

    @callback
    def _schedule(self, _event=None):
        if self.stopped:
            return
        if not self.job or self.job.done():
            self.job = self.hass.async_create_task(self._tick())

    async def _tick(self):
        async with self.lock:
            if self.stopped:
                return
            try:
                await self._refresh(True)
            except Exception as exc:
                self.enabled = False
                self.fault = "Controllo sospeso. Verifica i riscontri dei dispositivi"
                _LOG.error("Smart Comfort Pro stopped (%s)", type(exc).__name__)
                self.snapshot.update(status="fault",enabled=False,blocks=[self.fault])
                await self._persist()

    def _retired_regulator(self, eid):
        """Only unloaded and explicitly disabled generic hydrostats cease to compete."""
        if not eid.startswith("humidifier.") or not any(
                eid in r.get("room_conflict_entities", ()) for r in self.config["rooms"]):
            return False
        if any(eid in r.get("dehumidifiers", ()) or eid in r.get("dehum_feedback", ())
               for r in self.config["rooms"]):
            return False
        try:
            from homeassistant.helpers import entity_registry as er
            from homeassistant.config_entries import ConfigEntryState
            item = er.async_get(self.hass).async_get(eid)
            entry = (self.hass.config_entries.async_get_entry(item.config_entry_id)
                     if item and item.config_entry_id else None)
            return bool(entry and entry.domain == "generic_hygrostat"
                        and entry.disabled_by is not None
                        and entry.state is ConfigEntryState.NOT_LOADED)
        except (AttributeError, ImportError, LookupError, RuntimeError):
            return False

    def _read(self, ids=None):
        data = {}
        if ids is None:
            ids = self.ids
        for eid in ids:
            s = self.hass.states.get(eid)
            if (s is None or s.state in ("unknown", "unavailable")) and self._retired_regulator(eid):
                data[eid] = dict(state="off", attributes={"confirmed_disabled": True}, user=False)
                continue
            if s is None:
                continue
            attrs = dict(s.attributes)
            if eid.startswith("climate."):
                attrs.setdefault("temperature_unit", self.hass.config.units.temperature_unit)
            data[eid] = dict(state=s.state,attributes=attrs,changed=s.last_changed.timestamp(),
                             user=bool(s.context.user_id))
        return data

    def _forecast(self, data, now):
        weather = self.config["global"]["weather_entity"]
        rows = planner.attr(data, weather,"forecast")
        if not isinstance(rows,(list,tuple)):
            return []
        result = []
        for record in rows:
            if not isinstance(record,dict):
                continue
            try:
                stamp = datetime.fromisoformat(str(record["datetime"]).replace("Z","+00:00"))
                if not stamp.tzinfo:
                    continue
                value = planner.num(record["temperature"])
                if value is not None and planner.attr(data,weather,"temperature_unit")=="°F":
                    value = (value-32)/1.8
                if value is not None and -50 <= value <= 65:
                    result.append((stamp.astimezone(now.tzinfo),value))
            except (KeyError,ValueError,TypeError):
                continue
        return result

    def _rest(self, states, now):
        if not self.sleep_since:
            return False
        g = self.config["global"]
        start = datetime.combine(now.date(),time.fromisoformat(g["start_hour"]),tzinfo=now.tzinfo)
        vacant = g["presence_sensors"] and all(planner.state(states,e) in ("off","not_home")
                                                for e in g["presence_sensors"])
        if self.enabled and (vacant or self.sleep_since < start.timestamp() <= now.timestamp()):
            self.sleep_since = None
        return bool(self.sleep_since)

    def _pending(self, states, now, step):
        if not self.pending:
            return False
        sent, deadline = self.pending
        if planner.matches(sent,states,self.config):
            self.pending = None
            return False
        if step and step["priority"] <= 1 and sent["priority"] > 1:
            self.pending = None
            return False
        if now.timestamp() >= deadline:
            if self.planner.fan_timeout(self.config, sent, now):
                self.pending = None
                return True
            self.fault = "Riscontro scaduto. Verifica i dispositivi prima di riprendere"
            self.enabled = False
            self.pending = None
            return False
        return True

    def _may_send(self):
        return (self.enabled and not self.stopped and self.hass.is_running
                and not self.fault and not self._legacy())

    async def _power_if_ready(self):
        if not self.pending or not self._may_send() or self.planner.latched:
            return
        sent, deadline = self.pending
        if sent is self.power_sent or sent["kind"] != "fan_preset":
            return
        mode, presets, _, supply = _fan_assignment(self.config["rooms"], sent["entity"], sent)
        if mode != "preset_power" or sent["value"] not in presets[:2]:
            return
        now = dt_util.now()
        data = self._read()
        if (now.timestamp() >= deadline or _dryer_conflict(self.config, data)
                or not planner.fan_power_allowed(self._planning_config(data), data, now,
                        self._rest(data, now), sent, self.planner) or not self._may_send()):
            return
        self.power_sent = sent
        await asyncio.wait_for(self._send("switch", "turn_on", {"entity_id": supply}), 15)

    async def _emergency_dispatch(self, steps, now):
        """One unreachable endpoint must not prevent other emergency reductions."""
        active = {(s["entity"], s["kind"], s["value"]) for s in steps}
        self.urgent_until = {k: v for k,v in self.urgent_until.items()
                             if k in active and v > now.timestamp()}
        async def send(item):
            eid, kind, value = item["entity"], item["kind"], item["value"]
            key = (eid, kind, value)
            if key in self.urgent_until or not self._may_send() or not self.planner.latched:
                return
            try:
                current, states = dt_util.now(), self._read()
                if _dryer_conflict(self.config, states):
                    return
                permitted = ((kind == "cover" and value == 0) or
                             (kind in ("power","fan") and value is False))
                if kind == "fan_preset":
                    permitted = value == _fan_assignment(self.config["rooms"],eid,item)[1][2]
                if kind == "cover" and value == 100:
                    permitted = any(eid in r["shutters"] for r in self.config["rooms"])
                if not permitted:
                    return
                # Check the latest vetoes, confirmed closures and shutter delay again.
                check = deepcopy(self.planner).evaluate(self._planning_config(states), states, current,
                        self._rest(states, current), self._forecast(states, current))
                if item not in check["emergency_steps"] or not self._may_send():
                    return
                domain, service, payload = command(self.config, item, states)
                self.urgent_until[key] = current.timestamp()+self.config["global"]["feedback_timeout"]
                await asyncio.wait_for(self._send(domain, service, payload), 15)
            except Exception as exc:
                _LOG.warning("Smart Comfort Pro emergency command failed (%s)", type(exc).__name__)
        await asyncio.gather(*(send(item) for item in steps))

    async def _refresh(self, execute, reset=False):
        now = dt_util.now()
        data = self._read()
        observer = self._observer()
        previous_alarm = observer is not None and observer.settings.emergency is not False
        if previous_alarm:
            self.planner.latched = True
        result = self.planner.evaluate(self._planning_config(data),data,now,self._rest(data,now),
                                       self._forecast(data,now),reset=reset and not previous_alarm)
        result["retired_regulators"] = sum(
            1 for eid in data if eid.startswith("humidifier.") and
            data[eid].get("attributes", {}).get("confirmed_disabled") is True
        )
        candidate = result.pop("step")
        urgent = result.pop("emergency_steps", [])
        blocks = result["blocks"]
        if _dryer_conflict(self.config, data):
            self.enabled = False
            blocks.append(_WRONG_DRYER)
        if self._legacy() or "legacy_conflict" in blocks:
            self.enabled = False
            self.pending = None
            if "legacy_conflict" not in blocks:
                blocks.append("legacy_conflict")
        if self.planner.latched:
            self.pending = None
            candidate = None
        if not self.planner.latched or not self.enabled or not urgent:
            self.urgent_until.clear()
        waiting = self._pending(data,now,candidate)
        if self.fault:
            blocks.append(self.fault)
        if self.enabled and not self.hass.is_running:
            blocks.append("waiting_startup")
        if execute and self._may_send():
            if self.planner.latched:
                if urgent:
                    await self._emergency_dispatch(urgent, now)
            elif not blocks:
                if not waiting and candidate:
                    domain, service, payload = command(self.config, candidate, data)
                    if candidate["kind"] == "vmc_sequence":
                        self.planner.day_air.reselect_until[candidate["entity"]] = now.timestamp()+21600
                    self.pending = (candidate,now.timestamp()+self.config["global"]["feedback_timeout"])
                    try:
                        await asyncio.wait_for(self._send(domain,service,payload),15)
                        self.planner.summer.selected(candidate, now)
                    except Exception:
                        if not self.planner.fan_timeout(self.config, candidate, dt_util.now()):
                            raise
                        self.pending = None
                    waiting = bool(self.pending)
                if self.pending:
                    try:
                        await self._power_if_ready()
                    except (TimeoutError, asyncio.TimeoutError):
                        if not self.planner.fan_timeout(self.config, self.pending[0], dt_util.now()):
                            raise
                        self.pending = None
                if self._may_send():
                    self._notify_local(result)
        if self._legacy() and self.enabled:
            self.enabled = False
            self.pending = None
            if "legacy_conflict" not in blocks:
                blocks.append("legacy_conflict")
        status = ("fault" if self.fault else "emergency" if self.planner.latched else "blocked" if blocks
                  else "observe_only" if not self.enabled else "waiting_feedback" if waiting
                  else "sleep" if result["sleep"] else "active")
        if not self.enabled:
            self.transferred_rest = None
        self.snapshot = dict(result, config=self.config, enabled=self.enabled, revision=self.revision,
                             legacy_observing=self._observer() is not None,
                             action_pending=bool(candidate or urgent or self.pending),
                             status=status, updated=now.isoformat(), schema=settings.schema())
        await self._persist()
        for listener in tuple(self.listeners):
            listener()

    def _notify_local(self, result):
        # Local events only. An owner may subscribe with their own notification automation.
        for r in self.config["rooms"]:
            rid = r["id"]
            obs = result["rooms"][rid]
            event = "tank_full" if "tank_full" in obs["blocks"] else (
                obs["state"] if r["window_type"]!="motorized" and obs["state"] in
                ("open_window","close_window","confirm_window") else None)
            if event and event!=self.alerts.get(rid) and r["notify_targets"]:
                self.hass.bus.async_fire("smart_comfort_pro_alert",
                    dict(room_id=rid, reason=event, targets=r["notify_targets"]))
            if obs.get("low_yield_warning") and r["notify_targets"]:
                self.hass.bus.async_fire("smart_comfort_pro_alert",
                    dict(room_id=rid, reason="low_yield", targets=r["notify_targets"]))
            self.alerts[rid] = event

    async def _save_config(self, config):
        """Under the request lock, replace subscriptions only after a successful save."""
        ids = settings.entity_ids(config)
        dryers = {eid for room in config["rooms"] for eid in room["dehumidifiers"]}
        if _dryer_conflict(config, self._read(dryers)):
            raise ValueError(_WRONG_DRYER)
        memory = self.planner.persist()
        memory["report"] = {}
        candidate = planner.Planner(memory)
        previous = (self.config, self.planner, self.ids, self.snapshot, self.revision)
        last_saved = self.saved
        self.config, self.planner, self.ids = config, candidate, ids
        self.revision += 1
        try:
            await self._refresh(False)
        finally:
            # The revision always changes. _persist replaces self.saved only
            # after storage succeeds, before callbacks are notified.
            if self.saved is last_saved:
                self.config, self.planner, self.ids, self.snapshot, self.revision = previous
                if self.fault:
                    self.snapshot = dict(self.snapshot, status="fault", enabled=False,
                                         blocks=[self.fault])
            else:
                self.alerts.clear()
                self._subscribe_states()

    async def request(self, verb, msg):
        async with self.lock:
            if self.stopped:
                raise ValueError("Smart Comfort Pro non disponibile")
            if verb == "get":
                return self.snapshot
            if type(msg.get("revision")) is not int or msg["revision"]!=self.revision:
                raise ValueError("La configurazione è cambiata. Ricarica il pannello")
            reset = False
            if verb == "save":
                if self.enabled or self.pending:
                    raise ValueError("Passa in osservazione e attendi il riscontro prima di modificare")
                await self._save_config(settings.validate(msg["config"]))
                return self.snapshot
            elif verb == "action":
                action = msg.get("action")
                if action == "enable":
                    if self._legacy():
                        raise ValueError("Smart Comfort originale presente. Pro rimane in osservazione")
                    await self._refresh(False)
                    if (not self.config["rooms"] or not self.hass.is_running or self.snapshot["blocks"]
                            or self.fault or self.pending or self._legacy()):
                        raise ValueError("Controlla le stanze e i blocchi in Diagnostica")
                    # The planner enforces each room and shared group's own interlocks.
                    # One unfinished independent room must not disable every other room.
                    if not any(not r["blocks"] for r in self.snapshot["rooms"].values()):
                        raise ValueError("Verifica prima i riscontri delle stanze in Diagnostica")
                    if self.config["global"].get("handoff_switch"):
                        if self.enabled:
                            raise ValueError("Controllo già attivo")
                        self._take_rest()
                    self.enabled = True
                elif action == "disable":
                    self.enabled = False
                elif action == "reset":
                    if self.pending:
                        raise ValueError("Attendi il riscontro prima di ricontrollare")
                    reset = True
                    self.fault = None
                elif action in ("sleep","resume"):
                    self.sleep_since = dt_util.now().timestamp() if action=="sleep" else None
                elif action in ("window_open","window_closed"):
                    rid = msg.get("room_id")
                    if not any(r["id"]==rid and r["window_type"]=="manual_unmonitored" for r in self.config["rooms"]):
                        raise ValueError("Stanza senza finestra manuale da confermare")
                    self.planner.manual[rid] = action=="window_open"
                    if self.planner.manual[rid]:
                        for season in ("winter","summer"):
                            session = self.planner.sessions.get((rid,season))
                            if session and session.active is None:
                                session.active = False
                else:
                    raise ValueError("Azione non disponibile")
            else:
                raise ValueError("Richiesta non valida")
            self.revision += 1
            await self._refresh(False,reset=reset)
            if self.enabled:
                self._schedule()
            return self.snapshot
