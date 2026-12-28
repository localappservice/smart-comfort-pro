# Smart Comfort Pro · Home Assistant

**[Italiano](#italiano)** · **[English](#english)** &nbsp; | &nbsp; [Video IT](README.md#video-in-italiano) · [Video EN](README.md#video-tour) · [v1.0.8](https://github.com/localappservice/smart-comfort-pro/releases/tag/v1.0.8)

## Italiano

### Installazione e configurazione

Parti da una stanza e un solo sensore. In **Osservazione** puoi verificare letture e decisioni senza muovere finestre o avviare ventole. Puoi anche lasciare Pro in questa modalità.

[Installazione](#installa-pro) · [Prima stanza](#configura-la-prima-stanza) · [Orari e dispositivi](#orari-e-dispositivi) · [Cartina](#cartina) · [Attivazione](#prima-di-attivare-i-comandi) · [Problemi comuni](#problemi-comuni)

### Installa Pro

1. Accedi come amministratore. In **Impostazioni → Sistema → Riparazioni → ⋮ → Informazioni di sistema** controlla versione di Core e architettura. La **1.0.8** è preparata per l’immagine ufficiale Linux di **Home Assistant Core 2026.12.3** con CPython 3.14 e musl, su **amd64** o **arm64 / aarch64**. Per altre versioni verifica la compatibilità prima di installare. Questa versione non supporta sistemi a 32 bit o glibc.
2. Crea un backup in **Impostazioni → Sistema → Backup**. Controlla che il sensore che vuoi usare mostri un valore aggiornato in Home Assistant.
3. Scegli **un solo metodo** tra HACS e installazione manuale.

#### Con HACS

Se hai già HACS, [apri Smart Comfort Pro in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=localappservice&repository=smart-comfort-pro&category=integration). Se il collegamento non si apre, usa **HACS → ⋮ → Repository personalizzati**. Incolla l’indirizzo seguente, scegli **Integrazione** e premi **Aggiungi**.

```text
https://github.com/localappservice/smart-comfort-pro
```

Cerca **Smart Comfort Pro** in HACS, seleziona la versione compatibile e premi **Scarica**. Pro è un’integrazione indipendente distribuita tramite repository personalizzato. [Guida a HACS](https://www.hacs.xyz/docs/faq/custom_repositories/)

<details>
<summary><strong>Senza HACS · Installazione manuale</strong></summary>

1. Dalla [release 1.0.8](https://github.com/localappservice/smart-comfort-pro/releases/tag/v1.0.8) scarica **smart-comfort-pro.zip** e **SHA256SUMS**. Evita gli archivi *Source code* e lascia a HACS il pacchetto con suffisso *-hacs.zip*.
2. Nella cartella del download calcola il codice SHA-256 con `shasum -a 256 smart-comfort-pro.zip` su macOS, `sha256sum smart-comfort-pro.zip` su Linux o `Get-FileHash .\smart-comfort-pro.zip -Algorithm SHA256` in PowerShell. Confrontalo con la riga del file manuale in **SHA256SUMS**. Se è diverso, fermati e riscarica l’archivio.
3. Estrai lo ZIP. Copia la sola cartella **smart_comfort_pro** dentro **custom_components** nella cartella che contiene **configuration.yaml**. Crea **custom_components** se manca. Su Home Assistant OS verifica il percorso `/config/custom_components/smart_comfort_pro/manifest.json`. Mantieni intatte le altre integrazioni.

</details>

#### Dopo il download, per entrambi i metodi

1. Quando puoi interrompere brevemente le automazioni, apri **Impostazioni → Sistema** e dal menu di alimentazione scegli **Riavvia Home Assistant**. Attendi che Core sia di nuovo disponibile.
2. Vai in **Impostazioni → Dispositivi e servizi → Aggiungi integrazione**, cerca **Smart Comfort Pro** e conferma. Basta una sola installazione per tutte le stanze. Non serve modificare il file YAML.
3. Apri **Smart Comfort Pro** nella barra laterale. Il pannello è riservato agli amministratori. Alla prima installazione verifica che compaia **Osservazione**.

### Configura la prima stanza

Prova con uno studio e un sensore di CO₂. Le soglie di esempio servono solo a capire il funzionamento.

1. Apri **Stanze → Aggiungi stanza** e scrivi **Studio**. Solo il nome è obbligatorio. Su telefono usa il menu **Sezione** per cambiare gruppo di impostazioni.
2. Premi **Collega sensori**, apri il campo CO₂, cerca il sensore per nome o ID, selezionalo e premi **Fatto**. Lascia vuoti i campi dei sensori assenti.
3. In **Inverno** ed **Estate** controlla la **Soglia di avvio CO₂** e il valore **CO₂ obiettivo**. Per esempio, con avvio a **900 ppm** e obiettivo a **700 ppm**, a 1.100 ppm controlla in Diagnostica se Pro propone un ricambio o spiega perché attende. Il rientro sotto 900 ppm da solo non indica che l’obiettivo è raggiunto.
4. Premi **Salva stanza**. In **Stanze** confronta il valore con quello di Home Assistant. Con il solo sensore puoi già seguire la CO₂. Per aggiungere una VMC, riapri **Studio → Configura → Dispositivi**.

| Obiettivo | Sensori da collegare | Dispositivi utili |
| --- | --- | --- |
| CO₂ in ppm | CO₂ della stanza | VMC o finestra che porti aria esterna |
| Umidità relativa in % | Umidità della stanza | Aspiratore, VMC, finestra o deumidificatore |
| Umidità assoluta in g/m³ | Temperatura e umidità interne. Per il confronto aggiungi entrambe le letture esterne in **Esterno** | Ricambio se l’aria esterna è più secca o deumidificatore |

La temperatura limita il ricambio. Pro legge il setpoint del termostato senza modificarlo. Scegli i valori comuni in **Impostazioni**. **Configura** li personalizza per la singola stanza. **Usa valori casa** ripristina i valori ereditati della sezione.

### Orari e dispositivi

- **Ventole e VMC → Aggiungi**. Per la prima prova scegli una sola VMC che immette aria esterna. In **Obiettivi** seleziona **CO₂** se vuoi limitarla a quel parametro. **Automatico** assegna al dispositivo tutti gli obiettivi compatibili. Il controllo della casa si abilita separatamente. Per una VMC condivisa usa la stessa entità, gli stessi profili e gli stessi riscontri in ogni stanza servita.
- **Orari e ricambio → Quando controllare**. Scegli **Fascia oraria** per limitare il controllo all’intervallo indicato, **Orario stagionale** per consentire le eccezioni configurate oppure **Sempre acceso** per valutare gli obiettivi giorno e notte. Imposta inizio e fine nella stessa giornata, ad esempio 08:00–23:59. Sempre acceso non tiene le ventole perennemente in funzione.
- **Filtro di presenza**. Per ventilare solo quando sei fuori, collega la presenza in **Generale** e scegli **Solo in assenza**. Se configuri sensori di presenza nella stanza, Pro usa quelli per la stanza. Il filtro vale anche con **Sempre acceso**.
- **Finestre e tapparelle**. Distingui finestre manuali e motorizzate. Verifica contatti, posizione di riposo e limiti di ogni motore. Se usi il ricambio protetto, abbina le tapparelle nello stesso ordine delle finestre. Controlla pioggia, vento e protezioni indipendenti prima di abilitare i motori. Per una finestra manuale senza contatto, conferma lo stato solo dopo averlo verificato di persona.
- **Igrostati e deumidificatori**. Per deumidificare solo fuori orario, assegna un apparecchio idoneo, scegli **Orario stagionale** e verifica gli orari. In **Igrostato** abilita **Igrostato Smart Comfort**, **Consenti la deumidificazione fuori orario** e **Igrostato solo fuori orario**. Con **Sempre acceso** non esiste un intervallo fuori orario. Rispetta i tempi del compressore e il blocco per serbatoio pieno.

Conferma con **Salva stanza** per le modifiche locali o **Salva** per quelle della casa.

<details>
<summary>Vedi le schermate di stanze e dispositivi con dati simulati</summary>

![Stanze con misure e obiettivi di esempio](docs/screenshots/rooms-en.png)

![Scelta di finestre, VMC, igrostati e protezioni](docs/screenshots/devices-en.png)

</details>

### Cartina

Apri **Cartina → Modifica cartina**. Da **Gestisci piani** crea o scegli il piano. Premi **Aggiungi stanza** e seleziona una stanza già salvata. Trascina il titolo per spostare il riquadro, usa l’angolo per ridimensionarlo e scegli colori e indicatori. Premi **Salva cartina**. Su telefono puoi scegliere **Elenco**. La disposizione non cambia i comandi.

### Prima di attivare i comandi

1. In **Diagnostica → Aggiorna** controlla l’ora dell’ultimo controllo, le letture, la stagione, l’azione proposta e gli eventuali blocchi. Verifica anche cosa succede quando gli obiettivi sono raggiunti.
2. Controlla di persona gli abbinamenti e le posizioni reali. Ogni dispositivo deve avere un solo sistema di controllo. Lascia attive le protezioni indipendenti. Se compare un conflitto o manca un riscontro, risolvi prima la causa.
3. Se vuoi passare all’automatico, seleziona **Diagnostica → Attiva controllo** e conferma. **L’attivazione riguarda tutte le stanze e può avviare subito i dispositivi assegnati.** Segui sul posto il primo ciclo fino all’arresto e verifica i riscontri.

| Comando | Effetto |
| --- | --- |
| **Riposo** | Sospende il ricambio e richiede le chiusure previste. Verifica la posizione effettiva. Può terminare automaticamente. |
| **Passa in osservazione** | Interrompe i nuovi comandi e consente le modifiche. I dispositivi restano nella posizione attuale. |
| **Riprendi** | Esce dal riposo. Pro può intervenire quando orari, richieste e protezioni lo consentono. |

### Problemi comuni

| Cosa vedi | Cosa verificare |
| --- | --- |
| Pro non compare dopo il download | Riavvio di Core completato, compatibilità, percorso del file manifest e registri in **Impostazioni → Sistema → Registri**. Aggiungi l’integrazione dopo il download. |
| Pannello assente o campi bloccati | Accedi come amministratore e ricarica la pagina. Per modificare stanze e impostazioni passa in osservazione e attendi eventuali riscontri. |
| Valore mancante o nessun obiettivo | Controlla entità e unità in Home Assistant. Con la sola temperatura manca un obiettivo di umidità o CO₂. |
| Nessun comando o controllo bloccato | Controlla modalità, orari, presenza, obiettivi assegnati e riscontri. Se viene rilevato Smart Comfort originale, verifica che il suo controllo sia spento e l’osservazione confermata. Correggi la causa e usa **Diagnostica → Ricontrolla i blocchi**. Le protezioni restano attive. |

**Aggiornamenti.** Se il controllo è attivo, seleziona **Riposo**, verifica le chiusure e passa in osservazione. Conserva un backup e il pacchetto precedente. Verifica la compatibilità, aggiorna con il metodo scelto e riavvia Core. Ricontrolla modalità, stanze e diagnostica prima di riattivare i comandi.

[Segnala un problema](https://github.com/localappservice/smart-comfort-pro/issues) indicando le versioni di Pro e Core, l’architettura e cosa ti aspettavi. Rimuovi dati personali, credenziali, identificativi e planimetrie reali dalle segnalazioni pubbliche.

---

## English

### Installation and setup

Start with one room and one sensor. In **Monitoring**, you can check readings and proposed actions without moving windows or starting fans. You can keep using Pro in this mode.

[Installation](#install-pro) · [First room](#set-up-your-first-room) · [Schedules and devices](#schedules-and-devices) · [Map](#map) · [Activation](#before-enabling-control) · [Troubleshooting](#troubleshooting)

### Install Pro

1. Sign in as an administrator. Go to **Settings → System → Repairs → ⋮ → System information** to check your Core version and architecture. **Pro 1.0.8** targets the official Linux image of **Home Assistant Core 2026.12.3** with CPython 3.14 and musl on **amd64** or **arm64 / aarch64**. Check compatibility before installing on any other Core release. This build has no modules for 32-bit systems or glibc.
2. Create a backup under **Settings → System → Backups**. Check that the sensor you plan to use has a current reading in Home Assistant.
3. Choose **one installation method** below.

#### With HACS

If HACS is installed, [open Smart Comfort Pro in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=localappservice&repository=smart-comfort-pro&category=integration). If the link does not open, go to **HACS → ⋮ → Custom repositories**. Paste the following address, choose **Integration** and select **Add**.

```text
https://github.com/localappservice/smart-comfort-pro
```

Find **Smart Comfort Pro** in HACS, choose the compatible release and select **Download**. Pro is an independent integration distributed through a custom repository. [HACS documentation](https://www.hacs.xyz/docs/faq/custom_repositories/)

<details>
<summary><strong>Without HACS · Manual installation</strong></summary>

1. Download **smart-comfort-pro.zip** and **SHA256SUMS** from [release 1.0.8](https://github.com/localappservice/smart-comfort-pro/releases/tag/v1.0.8). Skip the *Source code* archives. The *-hacs.zip* package is for HACS.
2. In your downloads folder, run `shasum -a 256 smart-comfort-pro.zip` on macOS, `sha256sum smart-comfort-pro.zip` on Linux or `Get-FileHash .\smart-comfort-pro.zip -Algorithm SHA256` in PowerShell. Compare the result with the manual ZIP entry in **SHA256SUMS**. If the values differ, stop and download a fresh copy.
3. Extract the archive. Copy only the **smart_comfort_pro** folder into **custom_components** next to **configuration.yaml**. Create **custom_components** if needed. On Home Assistant OS, check that `/config/custom_components/smart_comfort_pro/manifest.json` exists. Leave other integrations in place.

</details>

#### After downloading, for either method

1. When a brief interruption to your automations is acceptable, go to **Settings → System** and choose **Restart Home Assistant** from the power menu. Wait for Core to return.
2. Go to **Settings → Devices & services → Add integration**. Search for **Smart Comfort Pro** and confirm. One entry covers all rooms. No YAML changes are needed.
3. Open **Smart Comfort Pro** in the sidebar as an administrator. On a fresh install, check that the panel shows **Monitoring**.

### Set up your first room

Try a home office with a CO₂ sensor. The thresholds below are examples only.

1. Open **Rooms → Add room** and enter **Office**. Only the name is required. On a phone, use **Section** to switch between settings groups.
2. Choose **Link sensors**, open the CO₂ field, search by name or entity ID, select the sensor and press **Done**. Leave unavailable sensors blank.
3. Check **CO₂ start threshold** and **CO₂ target** under **Winter** and **Summer**. For example, set the start threshold to **900 ppm** and the target to **700 ppm**. At 1,100 ppm, look in Diagnostics for a proposed action or a reason to wait. Dropping below 900 ppm alone does not mean the target has been reached.
4. Choose **Save room**. In **Rooms**, compare the CO₂ reading with Home Assistant. You can already track CO₂ with just the sensor. To add ventilation, return to **Office → Configure → Devices**.

| Goal | Sensors to link | Suitable devices |
| --- | --- | --- |
| CO₂ in ppm | Room CO₂ | Mechanical ventilation or a window that brings in outdoor air |
| Relative humidity in % | Room humidity | Extractor fan, ventilation unit, window or dehumidifier |
| Absolute humidity in g/m³ | Indoor temperature and humidity. For comparison, add both outdoor readings under **Outdoor** | Ventilation when outside air is drier, or a dehumidifier |

Temperature limits ventilation. Pro reads the thermostat setpoint without changing it. Set shared values in **Settings**. Use **Configure** to override them for one room. **Use home settings** restores inherited values for the section.

### Schedules and devices

- **Fans and ventilation → Add**. For the first test, choose a single unit that brings in outdoor air. Under **Goals**, select **CO₂** to limit the device to this reading. **Automatic** assigns all compatible goals to the device. Home control is enabled separately. For a shared unit, use the same entity, presets and feedback sensors in each room it serves.
- **Schedule and air exchange → Control schedule**. Choose **Time window** to restrict operation to the selected hours, **Seasonal schedule** to allow configured exceptions or **Always on** to evaluate targets day and night. Set start and end on the same day, for example 08:00–23:59. Always on does not keep the fan running continuously.
- **Occupancy filter**. To ventilate only while you are away, link occupancy sensors under **General** and choose **Only when vacant**. A room with its own occupancy sensors uses those instead. The filter also applies to **Always on**.
- **Windows and shutters**. Choose manual or motorized operation. Check contacts, resting positions and opening limits for each motor. For protected ventilation, pair shutters in the same order as the windows. Verify rain and wind inputs and independent safeguards before enabling motors. For a manual window without a contact, check its position in person before confirming it in the panel.
- **Hygrostats and dehumidifiers**. To dry only outside scheduled hours, assign a suitable device, choose **Seasonal schedule** and check the start and end times. Under **Hygrostat**, enable **Smart Comfort hygrostat**, **Allow drying outside control hours** and **Dry only outside control hours**. **Always on** leaves no time outside the schedule. Respect compressor timers and the tank-full lockout.

Select **Save room** for room changes or **Save** for home settings.

<details>
<summary>View the room and device screens with simulated readings</summary>

![Room cards with example readings and targets](docs/screenshots/rooms-en.png)

![Window, fan, dehumidifier and safeguard settings](docs/screenshots/devices-en.png)

</details>

### Map

Open **Map → Edit map**. In **Manage floors**, add or choose a floor. Select **Add room** and pick a room you have already saved. Drag its title to move the tile, resize from the corner, then choose its colors and readings. Select **Save map**. Try **List** on a phone. Tile layout does not affect control decisions.

### Before enabling control

1. Open **Diagnostics → Refresh**. Check the last evaluation time, readings, season, proposed action and any blocks. Review what happens when targets are met, too.
2. Verify the device assignments and actual positions in person. Use one controller per device. Keep independent safeguards active. Resolve any conflict or missing feedback before proceeding.
3. When you are ready for automatic operation, select **Diagnostics → Enable control** and confirm. **This applies to all rooms and can operate assigned devices immediately.** Stay nearby throughout the first cycle and check the reported states when it ends.

| Command | Effect |
| --- | --- |
| **Rest** | Pauses air exchange and requests configured closures. Verify actual positions. Rest can end automatically. |
| **Switch to monitoring** | Stops new commands and allows editing. Devices remain in their current positions. |
| **Resume** | Ends rest. Pro can act when demand, schedules and safeguards allow. |

### Troubleshooting

| Symptom | What to check |
| --- | --- |
| Pro is missing after download | Check that Core restarted, the build is compatible and the manifest is in the correct folder. See **Settings → System → Logs**. Add the integration after downloading it. |
| Missing sidebar panel or read-only fields | Sign in as an administrator and reload the page. Switch to monitoring and wait for pending feedback before editing rooms or settings. |
| Missing readings or no targets | Check the entity and its units in Home Assistant. Temperature alone does not provide a humidity or CO₂ target. |
| No commands or control blocked | Check mode, schedule, occupancy, device goals and feedback. If the original Smart Comfort is detected, check that its control is off and monitoring is confirmed. Fix the cause, then use **Diagnostics → Recheck blocks**. Safeguards remain active. |

**Updates.** If control is active, select **Rest**, verify closures and switch to monitoring. Keep a backup and the previous package. Check compatibility, update using the same installation method and restart Core. Recheck the mode, rooms and diagnostics before enabling commands again.

[Report an issue](https://github.com/localappservice/smart-comfort-pro/issues) with the Pro and Core versions, architecture and expected behavior. Remove personal data, credentials, identifiers and real floor plans from public reports.

[Italiano](#italiano) · [English](#english) · [Smart Comfort Pro](README.md)
