<img src="https://raw.githubusercontent.com/localappservice/smart-comfort-pro/main/custom_components/smart_comfort_pro/brand/icon.png" width="72" alt="Smart Comfort Pro">

# Smart Comfort Pro

**Automatic humidity and CO₂ control, room by room, inside Home Assistant.**

After a shower, the bathroom needs to dry out. During a long meeting, the study needs fresh air. Smart Comfort Pro lets you give each room a different target and decide which devices may help reach it.

[**Add to HACS**](https://my.home-assistant.io/redirect/hacs_repository/?owner=localappservice&repository=smart-comfort-pro&category=integration) · [Download 1.0.1](https://github.com/localappservice/smart-comfort-pro/releases/tag/v1.0.1) · [Guida in italiano](#italiano) · [Feedback](https://github.com/localappservice/smart-comfort-pro/issues)

**Version 1.0.1** · Free for personal use · English and Italian · Runs locally

> **Check compatibility first.** This release targets Home Assistant Core **2026.12.3** on **amd64** or **arm64**, with CPython **3.14** and musl. Check the Core image and architecture before updating. Other ABIs, glibc and 32-bit systems require a separate build.

## New in 1.0.1 · A map of your home

Open **Smart Comfort Pro → Map** as an administrator. The first layout uses your existing rooms. Choose **Edit map → Add room** for new rooms or create a custom tile with the readings you want. Drag a title to move a tile, resize it from the corner, then adjust the color, furniture icon and labels.

![Illustrated floor plan with six example rooms and simulated air readings](docs/screenshots/map.png)

*Illustration with simulated data. The room editor below shows an empty configuration.*

Use **All floors** to see the entire home or **List** for detailed readings and targets on a phone. Each floor supports up to 24 tiles, each tile up to eight readings. A dash means a reading is unavailable. The map shows readings and status only. Removing a tile leaves room settings and devices unchanged.

Choose **Save map** to share the layout across your administrator devices. Home Assistant stores the map locally. Exported JSON can contain room names and entity IDs. Keep exported maps private.

![Device selection in a new room, showing windows, shutters, fans, mechanical ventilation and dehumidifiers](https://raw.githubusercontent.com/localappservice/smart-comfort-pro/main/docs/screenshots/devices.jpg)

*The room editor in Italian. Each room uses the devices you select. The setup screens show an empty configuration.*

## What it does automatically

Smart Comfort Pro monitors indoor air quality through **relative humidity, absolute humidity and CO₂**. It compares available readings with each room’s targets. Once you enable control, it can operate assigned devices within your schedules, comfort limits and safety rules. Temperature helps determine whether to ventilate. The thermostat keeps control of its setpoint.

| Your goal | What the room needs | What you can assign |
| --- | --- | --- |
| Reduce relative humidity (%) | A humidity sensor | Extractor fan, mechanical ventilation, window or dehumidifier |
| Reduce absolute humidity (g/m³) | Temperature and humidity sensors | Ventilation, window or dehumidifier |
| Lower CO₂ (ppm) | A CO₂ sensor | Fan, mechanical ventilation or window that brings in fresh air |

**A bathroom with one sensor.** Link a humidity sensor and assign an extractor fan to relative humidity. Smart Comfort Pro can request extraction when humidity rises, even without a CO₂ sensor or motorized window.

**A study with rising CO₂.** Set a CO₂ target and a separate start threshold. Assign mechanical ventilation or a motorized window. The controller checks the configured conditions before acting. A dehumidifier cannot lower CO₂.

**A damp room on a rainy day.** When indoor and outdoor temperature and humidity are available, the controller compares the actual moisture content of the air. When outside air will not help, a configured dehumidifier can run if the windows are confirmed closed and the compressor timing permits it.

## Start with one room

1. **Name the room.** In the sidebar panel, open **Rooms → Add room**. You can save the name first and add hardware later.
2. **Connect your sensors.** Use entities already available in Home Assistant. An omitted optional sensor leaves the related calculation unavailable. The remaining supported goals can still work.
3. **Choose devices by goal.** Use automatic assignment or decide which goals each device serves. Set opening limits for individual windows and pair shutters and feedback sensors in the correct order.
4. **Choose when to run.** Use a seasonal schedule, a daily time window or always-on evaluation. Optionally require presence or absence. Set defaults for the home and override them in each room.
5. **Observe before activating.** Review readings, proposed actions and block reasons under **Diagnostics**. Verify the devices and safety inputs in person. Enable control only when the proposed actions match your installation.

<details>
<summary><strong>See the room and sensor setup screens</strong> · Stanza e sensori</summary>

![New room form with optional air exchange group and presence sensors](https://raw.githubusercontent.com/localappservice/smart-comfort-pro/main/docs/screenshots/room.jpg)

![Empty selectors for room temperature, thermostat, humidity and CO₂](https://raw.githubusercontent.com/localappservice/smart-comfort-pro/main/docs/screenshots/sensors.jpg)

</details>

## Install and update

Back up Home Assistant first. This is an independent community integration distributed through a **custom HACS repository**.

- **HACS** — [Open the repository in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=localappservice&repository=smart-comfort-pro&category=integration) or open **HACS → ⋮ → Custom repositories**. Paste `https://github.com/localappservice/smart-comfort-pro`, select **Integration** and choose **Add**. Find **Smart Comfort Pro** and download it.
- **Manual** — Get `smart-comfort-pro.zip` and `SHA256SUMS` from the same [release](https://github.com/localappservice/smart-comfort-pro/releases). Verify the ZIP digest. Extract it into your Home Assistant configuration directory. Check for `custom_components/smart_comfort_pro/manifest.json`. The separate `smart-comfort-pro-hacs.zip` is packaged for HACS.
- **After installation** — Restart Core. Open **Settings → Devices & services → Add integration → Smart Comfort Pro**. Administrators can open the sidebar panel. New installations start in monitoring mode with no devices connected.
- **Updates** — Check compatibility before updating Core or the integration. Switch to monitoring, check actual device positions and back up your settings. Restart Core after installation and review Diagnostics. Restore the matching component and settings from your backup if you need to roll back.

## What stays under your control

- **Local operation.** The engine runs inside Home Assistant. Room settings stay on your installation. Smart Comfort Pro requires no separate server, account, subscription or activation key. Your devices may have their own connectivity requirements.
- **Safety.** Keep independent rain, wind and physical protections active. Missing safety feedback can block affected movements. Manual windows need position feedback or confirmation. Rooms sharing a device may pause together.
- **Control modes.** New installations and upgrades from the previous controller version start in monitoring mode. Review Diagnostics and confirm that only one controller can operate each device. Monitoring sends no new device commands. After an ordinary restart the same version can resume previously enabled control if its checks pass. A paired trial requires a fresh supervised handover. Never disable independent safety interlocks.

- **Device support.** Match fan presets and real device feedback. Some fans report “on” with an “off” preset. Humidistats must support dehumidification. Check the tank sensor, minimum run time and compressor pause before use.
- **Scope.** Results depend on sensors, outdoor conditions and available equipment. The integration does not assess every pollutant or replace alarms and dedicated safety systems.

## Italiano

**Smart Comfort Pro controlla in autonomia l’umidità e la CO₂ stanza per stanza.** Scegli gli obiettivi e indica quali dispositivi possono intervenire. Il motore gira dentro Home Assistant. Puoi spegnere il computer usato per la configurazione.

Dopo la doccia, per esempio, puoi usare un sensore di umidità e un aspiratore collegati a Home Assistant per avviare l’estrazione in bagno. In uno studio con CO₂ elevata puoi affidare il ricambio alla VMC o a una finestra motorizzata. Se fuori l’aria contiene più acqua, il confronto dell’umidità assoluta aiuta a capire se aprire conviene. Con le finestre confermate chiuse, il sistema può usare un deumidificatore rispettando le pause del compressore.

### Novità della 1.0.1 · Cartina della casa

Apri **Smart Comfort Pro → Cartina** come amministratore. La disposizione iniziale usa le stanze già configurate. In **Modifica cartina → Aggiungi stanza** puoi inserire le stanze mancanti o creare riquadri liberi con altri sensori. Trascina il titolo per spostare un riquadro, usa l’angolo per ridimensionarlo e personalizza il colore, l’arredo e le etichette.

![Cartina illustrativa con sei stanze e dati simulati](docs/screenshots/map.png)

**Tutta la casa** mostra tutti i piani. **Elenco** mostra anche gli obiettivi e facilita la lettura sul telefono. Puoi usare fino a 24 riquadri per piano e otto indicatori per riquadro. Un trattino segnala una lettura assente. La cartina visualizza soltanto i dati. Rimuovere un riquadro lascia invariati i dispositivi e le impostazioni della stanza.

Con **Salva cartina** conservi la disposizione in Home Assistant per gli amministratori della casa. I file JSON esportati possono contenere nomi di stanze e identificativi delle entità. Conservali in privato.

### Installazione e prima prova

La versione 1.0.1 è gratuita per uso personale. Verifica di usare l’immagine ufficiale di Core **2026.12.3** su **amd64 / arm64** con Python **3.14** e musl. Fai un backup prima di installare o aggiornare.

1. [Aggiungi Smart Comfort Pro ad HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=localappservice&repository=smart-comfort-pro&category=integration). In alternativa apri **HACS → ⋮ → Repository personalizzati**, inserisci `https://github.com/localappservice/smart-comfort-pro`, seleziona **Integrazione** e scarica Smart Comfort Pro.
2. Riavvia Core. In **Impostazioni → Dispositivi e servizi → Aggiungi integrazione** cerca **Smart Comfort Pro**. Apri il pannello laterale come amministratore.
3. In **Stanze → Aggiungi stanza** basta il nome per iniziare. Collega i sensori disponibili. Per l’umidità assoluta servono temperatura e umidità. Il termostato conserva la gestione della temperatura.
4. In **Dispositivi** assegna finestre, tapparelle, ventole, VMC, igrostati e deumidificatori. Scegli quali obiettivi affidare a ciascuno e regola i limiti delle singole finestre.
5. In **Orari e ricambio** scegli una fascia oraria, il programma stagionale o il controllo sempre attivo. Puoi vincolarlo alla presenza o all’assenza di persone e personalizzare le impostazioni per ogni stanza.
6. In **Osservazione** controlla le proposte e i motivi delle pause in **Diagnostica**. Verifica i riscontri dei dispositivi, i profili della VMC e le protezioni meteo prima di attivare i comandi.

Le nuove installazioni e gli aggiornamenti dalla versione precedente partono in **Osservazione**. Controlla in Diagnostica che ogni dispositivo sia affidato a un solo sistema di controllo. L’osservazione lascia i dispositivi nella posizione attuale. Dopo un normale riavvio, la stessa versione può riprendere il controllo già abilitato se le verifiche lo consentono. Una prova abbinata richiede un nuovo passaggio supervisionato.

I campi dei sensori facoltativi possono restare vuoti. Se manca un riscontro di sicurezza necessario, la manovra interessata resta bloccata. Mantieni attive le protezioni indipendenti.

### Help shape the next release · Aiutaci a migliorare

Which fan, window or sensor did you try? [Share your experience](https://github.com/localappservice/smart-comfort-pro/issues) with the model, Core version and what happened. Remove private names, addresses, entity IDs and credentials before posting.

Se Smart Comfort Pro ti è utile, lascia una **★ Star** su GitHub. Per suggerire un miglioramento, raccontaci quale stanza vuoi gestire, con quali dispositivi e quale comportamento ti aspetti. Evita dati personali e schermate della tua casa.

[Personal-use license · Licenza per uso personale](https://github.com/localappservice/smart-comfort-pro/blob/main/LICENSE) · The interface and adapter are public. The engine is distributed as compiled modules. Its source remains private.
