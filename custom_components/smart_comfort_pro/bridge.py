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
        current = (mode, presets if mode == "preset" else (), source)
        if assignment is not None and assignment != current:
            raise ValueError("Configurazioni discordanti per lo stesso ventilatore")
        if step.get("feedback", eid) != source:
            raise ValueError("Riscontro estraneo al ventilatore")
        assignment = current
    if assignment is None:
        raise ValueError("Ventilatore non configurato")
    return assignment[:2]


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
        mode, presets = _fan_assignment(rooms, eid, step)
        if kind == "fan" and mode == "power" and type(v) is bool:
            return d, "turn_on" if v else "turn_off", payload
        if (kind == "fan_preset" and mode == "preset" and d == "fan"
                and type(v) is str and v.strip() and v in presets):
            advertised = planner.attr(states, eid, "preset_modes")
            if advertised is not None and (
                not isinstance(advertised, (list, tuple)) or v not in advertised
            ):
                raise ValueError("Profilo non disponibile sul ventilatore")
            return "fan", "set_preset_mode", dict(payload, preset_mode=v)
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
        self.pending = self.fault = None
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

    def _legacy(self):
        return bool(self.hass.config_entries.async_entries(_ORIGINAL) or
                    _ORIGINAL in self.hass.config.components or _ORIGINAL in self.hass.data)

    def _payload(self):
        return dict(config=self.config, revision=self.revision, memory=self.planner.persist(),
                    sleep_since=self.sleep_since, fault=self.fault, enabled=self.enabled)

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
        self.enabled = bool(previous.get("enabled") is True and not self._legacy() and not self.fault)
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

    def _read(self, ids=None):
        data = {}
        if ids is None:
            ids = self.ids
        for eid in ids:
            s = self.hass.states.get(eid)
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
        if planner.matches(sent,states):
            self.pending = None
            return False
        if step and step["priority"] <= 1 and sent["priority"] > 1:
            self.pending = None
            return False
        if now.timestamp() >= deadline:
            self.fault = "Riscontro scaduto. Verifica i dispositivi prima di riprendere"
            self.enabled = False
            self.pending = None
            return False
        return True

    async def _refresh(self, execute, reset=False):
        now = dt_util.now()
        data = self._read()
        result = self.planner.evaluate(self.config,data,now,self._rest(data,now),
                                       self._forecast(data,now),reset=reset)
        candidate = result.pop("step")
        blocks = result["blocks"]
        if _dryer_conflict(self.config, data):
            self.enabled = False
            blocks.append(_WRONG_DRYER)
        if self._legacy() or "legacy_conflict" in blocks:
            self.enabled = False
            self.pending = None
            if "legacy_conflict" not in blocks:
                blocks.append("legacy_conflict")
        waiting = self._pending(data,now,candidate)
        if self.fault:
            blocks.append(self.fault)
        if self.enabled and not self.hass.is_running:
            blocks.append("waiting_startup")
        if execute and self.enabled and self.hass.is_running and not self.stopped and not self.fault and not waiting:
            # No await between latest state collection, final exclusivity check and dispatch.
            if candidate and not self._legacy() and (not blocks or
                    blocks == ["emergency_or_unknown"] and candidate["priority"] <= 1):
                domain, service, payload = command(self.config, candidate, data)
                self.pending = (candidate,now.timestamp()+self.config["global"]["feedback_timeout"])
                await asyncio.wait_for(self.hass.services.async_call(domain,service,payload,blocking=True),15)
                waiting = True
            if not blocks and not self._legacy():
                self._notify_local(result)
        status = ("fault" if self.fault else "emergency" if self.planner.latched else "blocked" if blocks
                  else "observe_only" if not self.enabled else "waiting_feedback" if waiting
                  else "sleep" if result["sleep"] else "active")
        self.snapshot = dict(result, config=self.config, enabled=self.enabled, revision=self.revision,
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
