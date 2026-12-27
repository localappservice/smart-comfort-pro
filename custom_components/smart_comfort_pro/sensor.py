"""Expose aggregate health only. Room details stay inside the admin panel."""
from __future__ import annotations

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.const import EntityCategory
from homeassistant.helpers.device_registry import DeviceInfo

from . import DOMAIN, PANEL, TITLE


async def async_setup_entry(hass, entry, async_add_entities):
    """Create one stable diagnostic sensor per installation."""
    bridge = hass.data[DOMAIN]["bridge"]
    entities = [StatusSensor(bridge,entry.entry_id)]
    async_add_entities(entities)


class StatusSensor(SensorEntity):
    """Report the latest local status without polling or device commands."""

    _attr_has_entity_name = True
    _attr_translation_key = "status"
    _attr_device_class = SensorDeviceClass.ENUM
    _attr_options = [
        "observe_only", "active", "sleep", "blocked", "emergency",
        "waiting_feedback", "fault",
    ]
    _attr_should_poll = False
    _attr_icon = "mdi:home-thermometer-outline"
    _attr_entity_category = EntityCategory.DIAGNOSTIC

    def __init__(self, bridge, entry_id):
        self._bridge = bridge
        self._attr_unique_id = f"{entry_id}_status"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name=TITLE,
            configuration_url=f"homeassistant://{PANEL}",
        )

    async def async_added_to_hass(self):
        await super().async_added_to_hass()
        self.async_on_remove(self._bridge.subscribe(self.async_write_ha_state))

    @property
    def native_value(self):
        return self._bridge.snapshot.get("status")

    @property
    def extra_state_attributes(self):
        state = self._bridge.snapshot
        return {
            "room_count": len(state.get("rooms", {})),
            "block_count": len(state.get("blocks", [])),
            "control_enabled": bool(state.get("enabled")),
            "sleep": bool(state.get("sleep")),
            "legacy_observing": bool(state.get("legacy_observing")),
            "action_pending": bool(state.get("action_pending")),
            "unconfirmed_devices": len({n["entity"] for r in state.get("rooms", {}).values()
                                        for n in r.get("feedback_notices", ())}),
            "rooms_blocked": sum(bool(r.get("blocks")) for r in state.get("rooms", {}).values()),
        }
