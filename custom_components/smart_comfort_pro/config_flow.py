"""One local installation with a single room management panel."""
from __future__ import annotations

from homeassistant import config_entries

from . import DOMAIN, TITLE


class SmartComfortProConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Confirm installation before opening the panel."""

    VERSION = 1

    async def async_step_user(self, user_input=None):
        """Create one entry even if setup was opened in multiple tabs."""
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()
        if user_input is None:
            return self.async_show_form(step_id="user")
        return self.async_create_entry(title=TITLE, data={})
