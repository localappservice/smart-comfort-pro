<p align="center">
  <img src="custom_components/smart_comfort_pro/brand/icon.png" width="72" alt="Smart Comfort Pro">
</p>
<h1 align="center">Smart Comfort Pro</h1>
<p align="center"><strong>Room-by-room air quality control for Home Assistant</strong><br>
CO₂ &nbsp;·&nbsp; Relative humidity &nbsp;·&nbsp; Absolute humidity</p>
<p align="center">
  <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=localappservice&amp;repository=smart-comfort-pro&amp;category=integration"><strong>Open in HACS</strong></a> &nbsp;·&nbsp;
  <a href="#install">Install</a> &nbsp;·&nbsp;
  <a href="https://github.com/localappservice/smart-comfort-pro/releases/latest">Latest release</a> &nbsp;·&nbsp;
  <a href="#field-tests">Share feedback</a> &nbsp;·&nbsp;
  <a href="#italiano"><strong>Guida in italiano</strong></a>
</p>

<p align="center">
  <a href="INSTALL.md#english"><strong>Installation &amp; setup guide</strong></a> &nbsp;·&nbsp;
  <a href="INSTALL.md#italiano"><strong>Guida all’installazione e alla configurazione</strong></a>
</p>

## Video tour

**English · 60 seconds** &nbsp;·&nbsp; [Guarda in italiano](#video-in-italiano)

https://github.com/user-attachments/assets/601a4cac-1d20-45ea-87e4-b22b5821a945

*In this simulation, the skylight opens and the fan speeds up. Watch CO₂ and humidity fall, then see why ventilation stops while the loft stays within the 20–23 °C range.*

**Would opening a window actually dry the bathroom?** At 10 °C and 90% relative humidity, outside air holds about **8.5 g/m³** of water. At 22 °C and 60%, the bathroom holds about **11.6 g/m³**. In these conditions fresh air can help, even though the outdoor percentage is higher.

Smart Comfort Pro compares the readings available in each room with your targets. It can use indoor and outdoor temperature and humidity to assess drying potential. A separate CO₂ target can call for fresh air even when the room is dry. Start in **Monitoring** to see what the integration would do before it sends any commands.

**Local operation** · English and Italian · Free for personal, non-commercial use · No subscription or separate server

![Home map with six simulated rooms. The kitchen, office and bathroom are above one or more targets.](docs/screenshots/map-en.png)

*All screenshots use simulated readings and illustrative thresholds.*  
*Le schermate mostrano dati simulati. Le soglie servono solo a illustrare il funzionamento.*

## One home, different goals

| Room | What you want to know | What Smart Comfort Pro can do |
| --- | --- | --- |
| Bathroom | Did the shower push relative humidity (%) above target? | Request extraction from the assigned fan. A CO₂ sensor is optional. |
| Home office | Has CO₂ (ppm) risen during a meeting? | Request fresh air through mechanical ventilation or a motorized window when conditions allow. |
| Laundry room | Will outdoor air reduce absolute humidity (g/m³)? | Compare moisture indoors and out. Use an assigned dehumidifier when its conditions and timers allow. |

Use the entities you already have. A room can start with one sensor. Choose which goals each device serves, set time windows or **Always on**, and optionally filter by presence. A shared ventilation unit can serve multiple rooms. The thermostat keeps control of its setpoint.

<details>
<summary><strong>See the room dashboard and device editor</strong> · Obiettivi e dispositivi</summary>

### Read the reason behind a decision

The office is above its CO₂ target. The bathroom is above both humidity targets. The cards show which action each room needs and why.

![Room cards showing actual readings, thresholds, proposed ventilation and the reason for each action](docs/screenshots/rooms-en.png)

### Choose devices for each room

Assign windows, shutters, fans, ventilation modes or dehumidifiers. Check opening limits, occupancy and safeguards before enabling control.

![Device configuration with windows, fans, humidity controls, occupancy and room safeguards](docs/screenshots/devices-en.png)

</details>

## Compatibility

| Environment | Public builds |
| --- | --- |
| Home Assistant Core **2026.12.3** · **amd64** | Official Linux image, CPython 3.14 and musl |
| Home Assistant Core **2026.12.3** · **arm64 / aarch64** | Same runtime. Includes compatible 64-bit installations on Home Assistant Green and Raspberry Pi. |
| Other Core releases | Check the [release notes](https://github.com/localappservice/smart-comfort-pro/releases/latest) before updating. A matching Python version alone is insufficient. |
| 32-bit, glibc or another Python ABI | No matching binary in this release |

The engine runs inside Home Assistant. The runtime inside the **Core image** determines compatibility. Check your Core version and architecture in **Settings → System → Repairs → ⋮ → System information**.

## Install

[Step-by-step guide](INSTALL.md#english) · [Set up a first room](INSTALL.md#set-up-your-first-room) · [Troubleshooting](INSTALL.md#troubleshooting)

Back up Home Assistant first. Choose **one** installation method.

1. With HACS installed, [open Smart Comfort Pro in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=localappservice&repository=smart-comfort-pro&category=integration). Alternatively, open **HACS → ⋮ → Custom repositories**, paste the URL below, select **Integration** and choose **Add**.

   ```text
   https://github.com/localappservice/smart-comfort-pro
   ```

2. Find **Smart Comfort Pro** in HACS, choose **Download**, then restart Home Assistant Core.
3. Go to **Settings → Devices & services → Add integration** and search for **Smart Comfort Pro**. Open the sidebar panel as an administrator.

<details>
<summary><strong>Manual installation without HACS</strong></summary>

Download `smart-comfort-pro.zip` and `SHA256SUMS` from the [same release](https://github.com/localappservice/smart-comfort-pro/releases/latest). Compare the output of `shasum -a 256 smart-comfort-pro.zip` with its entry in `SHA256SUMS`. Extract the ZIP into the Home Assistant configuration directory. Check for `custom_components/smart_comfort_pro/manifest.json`. Restart Core and complete step 3.

The archive ending in `-hacs.zip` uses the layout HACS expects. GitHub’s automatic **Source code** downloads are repository snapshots.

</details>

### Try one room in Monitoring

1. Open **Rooms → Add room**. Name it, select a sensor, set a target and save.
2. Assign a compatible device to that goal. Review **Diagnostics** for the proposed action and any reason it must wait.
3. Open **Map → Edit map**. Arrange tiles by floor, change colors and readings, then save. Use **List** on a phone.
4. Verify device feedback, schedules, rain and wind inputs and independent safety protections in person. Use only one controller per device. Choose **Enable control** only after you have checked its decisions.

### Update safely

Put the system at rest, confirm physical positions and switch to monitoring. Back up the configuration and the installed version. Check compatibility, then update through HACS or replace the component folder using the manual package. Restart Core, review your rooms and Diagnostics, then re-enable control when ready. Switching to monitoring alone does not close windows.

## Field tests

**Help test Smart Comfort Pro in the first 100 homes.** Try one room for a day in Monitoring. Tell us which sensor and device you paired, what the panel suggested and what you expected. A successful setup is useful feedback too. Beta testers can also suggest cases for future releases.

[**Share a field test**](https://github.com/localappservice/smart-comfort-pro/issues/new?title=%5BField%20test%5D%20&body=Core%20and%20Pro%20versions%2C%20architecture%20and%20install%20method%0A%0AWhat%20did%20you%20connect%20in%20one%20room%3F%0A%0AWhat%20did%20Monitoring%20suggest%3F%20Did%20it%20match%20your%20expectations%3F%0A%0AWhat%20was%20hard%20to%20set%20up%3F%0A%0APlease%20omit%20personal%20information%2C%20entity%20IDs%2C%20raw%20logs%20and%20credentials.) · [Report a bug](https://github.com/localappservice/smart-comfort-pro/issues/new?title=%5BBug%5D%20&body=Core%20and%20Pro%20versions%20and%20architecture%0A%0ASteps%20to%20reproduce%20safely%20in%20Monitoring%0A%0AExpected%20result%0A%0AActual%20result%20and%20redacted%20diagnostic%20message%0A%0APlease%20omit%20personal%20information%2C%20entity%20IDs%2C%20raw%20logs%20and%20credentials.) · [Suggest an improvement](https://github.com/localappservice/smart-comfort-pro/issues/new?title=%5BIdea%5D%20&body=Which%20room%20or%20device%20would%20benefit%3F%0A%0AWhat%20would%20you%20like%20to%20achieve%3F%0A%0AWhat%20would%20make%20this%20easier%3F%0A%0APlease%20omit%20personal%20information%2C%20entity%20IDs%2C%20raw%20logs%20and%20credentials.) · [Browse issues](https://github.com/localappservice/smart-comfort-pro/issues)

Please include the Core and Pro versions and CPU architecture. GitHub issues are public. Omit names, addresses, entity IDs, credentials, map exports and unedited logs.

## Italiano

### Video in italiano

**Italiano · 60 secondi** &nbsp;·&nbsp; [Watch in English](#video-tour)

https://github.com/user-attachments/assets/82e1d285-99e6-4263-9634-2e28c6e38dd1

*Nella simulazione il lucernario si apre e la ventola accelera. Segui il calo di CO₂ e umidità e scopri dalla diagnostica perché il ricambio si ferma. La temperatura in mansarda resta tra 20 e 23 °C.*

**Aprire la finestra aiuta davvero ad asciugare il bagno?** Fuori, a 10 °C e con il 90% di umidità relativa, l’aria contiene circa **8,5 g/m³** di acqua. In bagno, a 22 °C e con il 60%, ne contiene circa **11,6 g/m³**. In questo caso il ricambio può aiutare anche se fuori la percentuale è più alta.

Smart Comfort Pro gestisce la qualità dell’aria stanza per stanza, direttamente in Home Assistant. In **Osservazione** puoi controllare le decisioni proposte senza inviare comandi. L’uso personale e non commerciale è gratuito. Non occorrono abbonamenti o server aggiuntivi.

| Obiettivo | Sensori utili | Dispositivi che puoi associare |
| --- | --- | --- |
| Umidità relativa (%) | Umidità della stanza | Aspiratore, VMC, finestra o deumidificatore |
| Umidità assoluta (g/m³) | Temperatura e umidità interne e, per il confronto, esterne | Ricambio d’aria o deumidificatore |
| CO₂ (ppm) | Sensore di CO₂ | VMC o finestra che porti aria esterna |

Ogni stanza usa i sensori disponibili. Puoi scegliere gli obiettivi di ciascun dispositivo, condividere la ventilazione tra più stanze, impostare gli orari o **Sempre acceso** e aggiungere un filtro di presenza. Il termostato conserva il controllo della temperatura impostata.

### Compatibilità e installazione

[Guida passo passo](INSTALL.md#italiano) · [Configura la prima stanza](INSTALL.md#configura-la-prima-stanza) · [Problemi comuni](INSTALL.md#problemi-comuni)

I pacchetti sono destinati all’immagine ufficiale di **Home Assistant Core 2026.12.3** per **amd64** e **arm64**, con CPython 3.14 e musl. Per Green e Raspberry Pi verifica che il sistema sia a 64 bit e che l’ambiente corrisponda. Altre versioni di Core richiedono una verifica. I sistemi a 32 bit e glibc non sono supportati.

1. Crea un backup e [apri il repository in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=localappservice&repository=smart-comfort-pro&category=integration). In alternativa, vai su **HACS → ⋮ → Repository personalizzati**, incolla `https://github.com/localappservice/smart-comfort-pro`, seleziona **Integrazione** e aggiungilo.
2. Cerca **Smart Comfort Pro**, scaricalo e riavvia Core. Vai su **Impostazioni → Dispositivi e servizi → Aggiungi integrazione** e scegli **Smart Comfort Pro**.
3. Come amministratore, apri il pannello laterale. In **Stanze → Aggiungi stanza** scegli il sensore, l’obiettivo e il dispositivo. Controlla in **Diagnostica** cosa farebbe il sistema e perché.
4. In **Cartina → Modifica cartina** disponi le stanze sui piani, scegli dimensioni, colori e letture, poi salva. Sul telefono puoi usare **Elenco**.
5. Prima di scegliere **Attiva controllo**, verifica di persona i riscontri dei dispositivi, gli orari, i sensori di pioggia e vento e le protezioni indipendenti. Affida ciascun dispositivo a un solo sistema di controllo.

**Senza HACS** scarica `smart-comfort-pro.zip` e `SHA256SUMS` dalla [stessa versione](https://github.com/localappservice/smart-comfort-pro/releases/latest). Confronta il risultato di `shasum -a 256 smart-comfort-pro.zip` con il valore pubblicato. Estrai l’archivio nella cartella di configurazione di Home Assistant e verifica che ci sia `custom_components/smart_comfort_pro/manifest.json`. Riavvia Core e aggiungi l’integrazione.

**Per aggiornare** metti l’impianto a riposo, controlla le posizioni reali e passa in osservazione. L’osservazione da sola non chiude le finestre. Salva un backup, verifica la compatibilità e aggiorna da HACS o sostituisci la cartella del componente con quella del pacchetto manuale. Riavvia Core e controlla stanze e diagnostica prima di riattivare i comandi.

### Prove sul campo e beta tester

Prova una stanza per un giorno in osservazione. Raccontaci cosa hai collegato e se la decisione proposta era quella che ti aspettavi. Se vuoi provare le prossime versioni, indica anche il caso che vorresti verificare. Puoi scrivere in italiano.

[**Racconta la tua prova**](https://github.com/localappservice/smart-comfort-pro/issues/new?title=%5BField%20test%5D%20&body=Core%20and%20Pro%20versions%2C%20architecture%20and%20install%20method%0A%0AWhat%20did%20you%20connect%20in%20one%20room%3F%0A%0AWhat%20did%20Monitoring%20suggest%3F%20Did%20it%20match%20your%20expectations%3F%0A%0AWhat%20was%20hard%20to%20set%20up%3F%0A%0APlease%20omit%20personal%20information%2C%20entity%20IDs%2C%20raw%20logs%20and%20credentials.) · [Segnala un problema](https://github.com/localappservice/smart-comfort-pro/issues/new?title=%5BBug%5D%20&body=Core%20and%20Pro%20versions%20and%20architecture%0A%0ASteps%20to%20reproduce%20safely%20in%20Monitoring%0A%0AExpected%20result%0A%0AActual%20result%20and%20redacted%20diagnostic%20message%0A%0APlease%20omit%20personal%20information%2C%20entity%20IDs%2C%20raw%20logs%20and%20credentials.) · [Proponi una miglioria](https://github.com/localappservice/smart-comfort-pro/issues/new?title=%5BIdea%5D%20&body=Which%20room%20or%20device%20would%20benefit%3F%0A%0AWhat%20would%20you%20like%20to%20achieve%3F%0A%0AWhat%20would%20make%20this%20easier%3F%0A%0APlease%20omit%20personal%20information%2C%20entity%20IDs%2C%20raw%20logs%20and%20credentials.)

Indica versioni di Pro e Core e architettura. Le segnalazioni sono pubbliche. Evita dati personali, identificativi delle entità, credenziali, cartine reali e registri completi.

---

**[License / Licenza](LICENSE)** · Independent custom integration distributed through a custom HACS repository. No official endorsement by Home Assistant or HACS. The interface and adapter are visible. The engine is distributed as compiled modules and its source remains private.

Integrazione indipendente disponibile tramite repository personalizzato HACS, senza approvazione ufficiale di Home Assistant o HACS. Interfaccia e adattatore sono visibili. Il motore è distribuito in moduli compilati e i sorgenti restano privati.
