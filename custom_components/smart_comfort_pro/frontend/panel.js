/* Smart Comfort Pro · Home Assistant panel. Local assets only. */
(() => {
  "use strict";
  const tag = "smart-comfort-pro-panel";
  if (customElements.get(tag)) return;
  const CSS = `:host{display:block;height:100%;overflow:auto;--paper:var(--card-background-color,#fff);--page:var(--primary-background-color,#f3f6f7);--ink:var(--primary-text-color,#182e38);--muted:var(--secondary-text-color,#546875);--line:var(--divider-color,#dce5e8);--accent:#00766f;--accent-bg:#e5f5f1;--warm:#91520c;--warm-bg:#fff2da;--red:#af372e;--red-bg:#ffebe8;--soft:color-mix(in srgb,var(--ink) 4%,var(--paper));--shadow:0 3px 8px #11283806;background:var(--page);color:var(--ink);font:400 15px/1.48 var(--primary-font-family,system-ui,-apple-system,sans-serif);text-align:left;color-scheme:light dark;-webkit-tap-highlight-color:transparent}
:host([dark]){--accent:#77e1cc;--accent-bg:#123e39;--warm:#ffcc84;--warm-bg:#483419;--red:#ffb5ad;--red-bg:#492624;color-scheme:dark}
:host(:not([dark])){color-scheme:light}
*{box-sizing:border-box;min-width:0}button,input,select{font:inherit;color:inherit}button,a,input,select{touch-action:manipulation}button,a.button{display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;background:var(--paper);border:1px solid var(--line);border-radius:11px;padding:10px 15px;min-height:43px;line-height:1.35;font-size:14px;font-weight:600;transition:background .15s,box-shadow .15s;text-decoration:none}
button:disabled,fieldset:disabled{opacity:.55;cursor:default}button:hover:enabled,a.button:hover{box-shadow:0 0 0 2px var(--accent-bg);border-color:var(--accent)}
button:focus-visible,input:focus-visible,select:focus-visible,a:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
button.primary,a.primary{background:#00766f;color:white;border-color:#00766f}button.plain{border-color:transparent;background:transparent}button.danger{color:var(--red)}button.critical{background:#a9362e;border-color:#a9362e;color:white}
button.tight{padding:7px;min-width:42px}
h1,h2,h3,p{margin:0}h1,h2,h3,strong{line-height:1.25;font-weight:650}h1{font-size:20px;letter-spacing:-.6px}h2{font-size:25px;letter-spacing:-.75px}h3{font-size:18px;letter-spacing:-.4px}small,.hint{color:var(--muted);font-size:13px;font-weight:400}small{display:block}button span,.wrap,h3,small,.hint,p{overflow-wrap:anywhere}
ha-icon{--mdc-icon-size:21px;width:21px;height:21px}ha-icon,.glyph,.mark{display:inline-flex;align-items:center;justify-content:center;flex:none}.glyph{font-size:20px;min-width:18px;line-height:1}
.wrap{max-width:1180px;margin:auto;padding:0 32px}.shell{background:var(--paper);border-bottom:1px solid var(--line)}.brand,.bar,.actions,.line,.row,.tabset{display:flex;align-items:center;gap:12px}.brand{min-height:72px}.bar{justify-content:space-between}.bar>.actions,.actions{gap:9px;flex-wrap:wrap}.bar>.actions{justify-content:flex-end}
.mark{border-radius:13px;width:42px;height:42px;background:var(--accent-bg);color:var(--accent)}.mark.logo{background:#00766f;color:white;width:37px;height:37px;border-radius:12px}.row{flex-wrap:wrap}.grow{flex:1}
.tabset{gap:25px;overflow-x:auto;scrollbar-width:thin}.tabset button{flex:none;padding:11px 1px 14px;min-height:46px;color:var(--muted);border:0;border-bottom:3px solid transparent;border-radius:0;background:transparent}.tabset button[aria-current=true],.tabset button:hover:enabled{color:var(--accent);border-bottom-color:currentColor;box-shadow:none}.tabset button:focus-visible{outline-offset:-3px}
main.wrap{padding-top:27px;padding-bottom:max(40px,env(safe-area-inset-bottom))}.sub{margin-top:5px;color:var(--muted);font-size:14px}.section{margin-top:22px}
.card,.notice{padding:20px;background:var(--paper);border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow)}.notice{margin:0 0 17px;border-radius:13px;font-size:14px;padding:13px 15px;line-height:1.5}.notice:empty{display:none}.good{color:var(--accent);background:var(--accent-bg)}.alert{color:var(--warm);background:var(--warm-bg)}.fault{color:var(--red);background:var(--red-bg)}.neutral{color:var(--muted);background:var(--soft)}.badge{display:inline-flex;gap:6px;align-items:center;border-radius:10px;padding:5px 9px;font-size:12px;font-weight:650;line-height:1.3}.badge:before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor;flex:none}
.rooms{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(345px,100%),1fr));gap:16px;margin-top:18px}.room{display:flex;flex-direction:column;gap:17px}.room .line{flex:1}.room .heading{display:flex;gap:9px;align-items:flex-start;justify-content:space-between}.room .heading .badge{max-width:48%}
.metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;flex:1}.metric{border-radius:12px;padding:11px 10px;display:flex;flex-direction:column;gap:4px}.metric label{font-size:12px;font-weight:550;line-height:1.3}.metric strong{font-size:22px;font-variant-numeric:tabular-nums;letter-spacing:-.65px}.metric em{font-size:11px;font-style:normal;font-weight:550;letter-spacing:0}.metric small{font-size:12px;color:inherit}.room-foot{display:flex;align-items:center;justify-content:space-between;padding-top:12px;gap:12px;border-top:1px solid var(--line)}.room-foot .hint{font-size:13px}.room-foot button{color:var(--accent);flex:none}.empty{text-align:center;padding:40px 18px}.empty .mark{margin-bottom:14px}.empty p{max-width:450px;margin:9px auto 19px;color:var(--muted)}
.card h3+p,.card p+p{margin-top:8px}.config{display:grid;grid-template-columns:minmax(190px,255px) 1fr;gap:20px;align-items:start}.sections{display:flex;flex-direction:column;gap:4px;padding:8px;border-radius:16px;background:var(--paper);border:1px solid var(--line)}.sections button{justify-content:flex-start;text-align:left;background:transparent;border-color:transparent}.sections button[aria-current=true]{background:var(--accent-bg);color:var(--accent)}.sections .done{margin-left:auto}.section-select{display:none}.form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 22px;align-items:start}.field,.field label{display:block}.field .title{display:block;line-height:1.4;margin-bottom:7px;font-size:14px;font-weight:550}
.field .value{position:relative}.value .unit{position:absolute;right:13px;top:50%;transform:translateY(-50%);pointer-events:none;color:var(--muted);font-size:13px}.value:has(.unit) input{padding-right:60px}input:not([type=checkbox]):not([type=radio]),select,button.pick{width:100%;border:1px solid var(--line);background:var(--paper);min-height:46px;border-radius:10px;padding:10px 12px;font-size:16px}button.pick{justify-content:space-between;text-align:left;font-size:14px;font-weight:450;gap:9px}button.pick span{flex:1}button.pick small{font-size:12px}.wide{grid-column:1/-1}.field small{margin-top:4px}.toggle{display:flex!important;align-items:center;gap:15px;justify-content:space-between;cursor:pointer;min-height:46px}.toggle .title{margin:0}.toggle input{appearance:none;flex:none;position:relative;width:44px;height:26px;margin:0;background:var(--muted);border-radius:20px;cursor:pointer}.toggle input:after{content:'';position:absolute;top:4px;left:4px;width:18px;height:18px;background:white;border-radius:50%;transition:transform .15s}.toggle input:checked{background:#00766f}.toggle input:checked:after{transform:translateX(18px)}
.actions.bottom{justify-content:flex-end;margin-top:23px;border-top:1px solid var(--line);padding-top:16px}.actions.bottom .danger{margin-right:auto}.field .bad{color:var(--red)}.field.invalid input,.field.invalid .pick,.field.invalid select{border-color:var(--red)}
.log{display:grid;grid-template-columns:1fr 1fr;gap:14px}.log article p{margin:8px 0}.log dl{margin:15px 0 0;display:grid;grid-template-columns:auto 1fr;gap:8px 20px;font-size:14px}.log dt{color:var(--muted)}.log dd{margin:0;text-align:right}.log .wide p{max-width:720px}
dialog{background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:18px;box-shadow:0 16px 70px #001c3333;width:min(520px,calc(100vw - 24px));max-height:88vh;max-height:88dvh;overflow:auto;padding:0}dialog::backdrop{background:#04192566}.dialog-body{padding:20px}.dialog-body>.bar{margin-bottom:14px}.dialog-body p{margin-top:8px}.options{max-height:45vh;overflow:auto;overscroll-behavior:contain;margin-top:10px}.option{display:flex;align-items:center;gap:12px;cursor:pointer;border-bottom:1px solid var(--line);padding:11px 3px;font-size:14px;overflow-wrap:anywhere}.option input{width:19px;height:19px;flex:none;accent-color:#00766f}.option:hover{background:var(--soft)}.option small{font-size:12px}.option span{flex:1}.option small.offline{color:var(--warm)}.option:last-child{border-bottom:0}
[hidden]{display:none!important}.loading{padding:40px 0;text-align:center}.info{max-width:740px}.info p{margin:10px 0 20px}.compact{font-size:14px}.support{margin-top:20px}.mobile-menu{display:none}
@media(min-width:1040px){.rooms:has(>.room:nth-child(3):last-child){grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:850px){.wrap{padding-left:20px;padding-right:20px}.config{grid-template-columns:1fr;gap:12px}.sections{display:none}.section-select{display:block}.mobile-menu{display:inline-flex}.log{grid-template-columns:1fr}.tabset{gap:20px}}
@media(max-width:620px){.wrap{padding-left:14px;padding-right:14px}.brand{min-height:60px;gap:8px}main.wrap{padding-top:18px}.card{padding:16px;border-radius:15px}h1{font-size:18px}h2{font-size:21px}h3{font-size:17px}.mark.logo{display:none}.bar{gap:9px;flex-wrap:wrap}.bar>.actions{justify-content:flex-start}.tabset{gap:18px}.tabset button{font-size:14px;padding-bottom:11px}.tabset button ha-icon,.tabset button .glyph{display:none}.actions.bottom{gap:6px}.actions.bottom .danger{margin-right:0}.form-grid{grid-template-columns:1fr;gap:16px}.metric{padding:10px 8px}.metric strong{font-size:20px}.room .heading .badge{max-width:45%;font-size:11px}.line{gap:9px}.room .mark{width:35px;height:35px}.badge{font-size:11px}.section{margin-top:16px}.hint{font-size:12px}.intro{flex-direction:column;align-items:stretch}.intro .actions{justify-content:flex-start}.intro button{flex-grow:1}.room-foot{gap:8px}.room-foot button{font-size:13px}.room-foot .hint{font-size:12px}.brand .badge{margin-left:auto}.card .actions.bottom button{padding:10px 11px}.dialog-body{padding:16px}.top .badge{max-width:43%}.top{flex-wrap:nowrap}}
@media(max-width:370px){.wrap{padding:0 10px}.card{padding:13px}.mark:not(.logo){display:none}.metric strong{font-size:18px}.metric small{font-size:11px}.metric{padding:9px 5px}.metric label{font-size:11px}.actions.bottom button{font-size:13px}.line{gap:6px}.brand h1{font-size:16px}.badge{font-size:10px}.tabset{gap:13px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
:host([narrow]) .mobile-menu{display:inline-flex}
.inherit-line .inherit,.source{font-size:12px;padding:4px 0;margin-top:3px;min-height:0;color:var(--accent)}
.ordered{padding:7px 0;gap:4px;overflow-wrap:anywhere;border-bottom:1px solid var(--line);font-size:14px}
.ordered button.tight{padding:4px;min-height:36px;min-width:36px}
input:disabled,select:disabled{opacity:.72;background:var(--soft)}
input[type=radio]{flex:none;width:18px!important;min-height:18px!important}

.metrics{grid-template-columns:repeat(auto-fit,minmax(min(88px,100%),1fr))}
.device-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(248px,100%),1fr));gap:12px}
.device-card{display:flex;flex-direction:column;align-items:flex-start;gap:12px;border:1px solid var(--line);border-radius:14px;padding:15px}
.device-card .line{align-items:flex-start;width:100%}.device-card .mark{width:36px;height:36px;border-radius:11px}
.device-card .actions{margin-top:auto;flex-wrap:wrap;gap:6px}.device-card button{min-height:37px;font-size:13px;padding:7px 10px}
.device-card .linked{font-size:13px;overflow-wrap:anywhere;line-height:1.55}.device-card strong{display:block;margin-bottom:4px}
.device-card .shared,.shared{color:var(--accent);font-weight:550}
.goal-list{display:flex;gap:7px;flex-wrap:wrap;margin-top:8px}.goal-list .badge{padding:7px 10px}
.device-note{margin-top:16px;padding:14px;background:var(--soft);border-radius:13px;font-size:14px}
.device-note .actions{margin-top:10px;flex-wrap:wrap}.device-note button{min-height:37px;padding:7px 11px}
.device-note strong{display:block;margin-bottom:4px}
.device-goals{width:100%;margin:12px 0 0;padding:12px;border:1px solid var(--line);border-radius:12px;background:var(--soft)}
.device-goals legend{padding:0 6px;font-size:13px;font-weight:650;overflow-wrap:anywhere}
.device-goals .goal-choice{display:flex;align-items:center;gap:8px;cursor:pointer;min-height:36px;font-size:14px;padding:4px 0}
.goal-choice input[type=checkbox]{width:19px;height:19px;flex:none;margin:0;accent-color:var(--accent)}
.device-goals .goal-choice small{display:block;color:var(--warm);margin:0;font-size:12px}
.device-goals button{min-height:34px;padding:6px 0;color:var(--accent);font-size:13px}
.device-card .device-goals{margin-top:5px}.device-goals .badge{margin-bottom:5px}.device-card .linked{width:100%}
.room .metrics{flex:none}.manual{border-top:1px solid var(--line);padding-top:10px}.manual button{padding:8px 11px;flex:1}.manual .row{margin:7px 0}.report-name{margin:16px 0 7px}.rooms{align-items:start}

.limits{padding:16px;border:1px solid var(--line);border-radius:14px;background:var(--soft)}.limits h3{margin-bottom:5px;font-size:16px}.limits fieldset{margin:17px 0 0;padding:0;border:none}.limits legend{padding:0;font-size:14px;font-weight:600;overflow-wrap:anywhere}.limits .limit-fields{margin-top:11px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}.limits .value{display:block}.limits .value .unit{right:11px}.limits input[type=number]{padding-right:30px}.limits .inherit{font-size:13px;color:var(--accent);padding:4px 0;min-height:34px}.limits .inherit:disabled{color:var(--muted)}
`;
  const esc = text => String(text ?? "").replace(/[&<>"']/g, c =>
    ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const clone = obj => JSON.parse(JSON.stringify(obj));
  const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const given = v => v !== null && v !== undefined && v !== "";
  const normalize = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const validNumber = v => typeof v === "number" && Number.isFinite(v);
  const symbols = { "weather-windy":"≈", menu:"☰", "home-outline":"⌂", "tune-variant":"≡", "shield-check-outline":"✓",
    "information-outline":"ⓘ", plus:"+", "chevron-right":"›", "chevron-left":"‹", "pencil-outline":"✎",
    "weather-night":"☾", play:"▷", close:"×", "arrow-down":"↓", "arrow-up":"↑", refresh:"↻",
    "power-standby":"⏻", "bed-outline":"☾", "sofa-outline":"⌂", shower:"♨", "home-flood":"≈", "fan":"✣", "lightbulb-outline":"◉" };
  function icon(key) {
    return customElements.get("ha-icon")
      ? `<ha-icon icon="mdi:${key}" aria-hidden="true"></ha-icon>`
      : `<span class="glyph" aria-hidden="true">${symbols[key] || "◇"}</span>`;
  }
  function roomIcon(name) {
    const n = normalize(name);
    if (/camera|cameretta|bedroom|notte/.test(n)) return "bed-outline";
    if (/bagno|bathroom/.test(n)) return "shower";
    if (/sala|salotto|soggiorno|living/.test(n)) return "sofa-outline";
    return "home-outline";
  }
  const translations = {
    monitoring_only:["Solo monitoraggio","Monitoring only"], no_sensors:["Collega un sensore per iniziare","Link a sensor to get started"],
    no_actuator:["Nessun dispositivo di controllo collegato","No control device linked"],
    relative_humidity:["Umidità relativa","Relative humidity"], ventilation_requested:["Richiesta di ricambio","Ventilation requested"],
    thermal_data_missing:["Dati insufficienti per il limite termico","Insufficient data for the temperature limit"],
    room_conflict:["Un altro controllo della stanza è attivo o non disponibile","Another room controller is active or unavailable"],
    preset_unavailable:["Modalità del ventilatore non disponibile","Fan preset unavailable"],
    device_incompatible:["Tipo di dispositivo incompatibile","Incompatible device type"],
    room_sleep_unavailable:["Riposo della stanza non disponibile","Room rest status unavailable"],
    co2_wait:["In attesa della soglia di avvio CO₂","Waiting for the CO₂ start threshold"],
    no_air_path:["Nessun dispositivo per il ricambio","No ventilation device"],
    inactive:["Obiettivo non attivo","Inactive target"],
    observe_only:["Solo osservazione","Monitoring only"], monitoring:["Solo osservazione","Monitoring only"],
    observation:["Solo osservazione","Monitoring only"], active:["Controllo attivo","Control active"],
    disabled:["Controllo disattivato","Control off"], disabled_room:["Stanza disattivata","Room disabled"],
    waiting_startup:["Avvio in corso","Starting up"], waiting_zones:["In attesa delle stanze","Waiting for rooms"],
    sleep:["Riposo","Rest"], paused:["In pausa","Paused"], room_rest:["Riposo stanze","Room rest"],
    presence_unknown:["Presenza incerta. Controlla i sensori della stanza o della casa.","Occupancy unknown. Check the room or home sensors."],
    presence_required:["Nessuna presenza rilevata. Il filtro richiede almeno una persona.","Nobody detected. The filter requires someone to be present."],
    absence_required:["Presenza rilevata. Il controllo richiede l’assenza di tutti.","Someone is present. Control requires everyone to be away."],
    group_paused:["Un’altra stanza del gruppo è in pausa.","Another room in this group is paused."],
    control_schedule:["Fuori dalla fascia di controllo impostata","Outside the selected time window"],
    vmc_cooldown:["VMC in attesa del tempo minimo di 2 minuti tra comandi","Ventilation is waiting for the two-minute minimum between commands"],
    deadline:["Fine fascia oraria","End of schedule"], outside_schedule:["Fuori orario","Outside schedule"],
    hold:["In attesa","On hold"], normal:["Ciclo normale","Normal cycle"], peak:["Ricambio ottimale","Best exchange time"],
    recovery:["Recupero serale","Evening recovery"], emergency:["Emergenza","Emergency"],
    fault:["Controllo sospeso","Control suspended"], blocked:["Blocco attivo","Blocked"], manual:["Controllo manuale","Manual control"],
    idle:["In attesa","Idle"], waiting_data:["Servono dati","Waiting for data"], unavailable:["Dato assente","Unavailable"],
    not_configured:["Non configurato","Not linked"], reached:["Raggiunto","Reached"], above:["Da ridurre","Above target"],
    rest:["A riposo","At rest"], ventilate:["Ricambio d’aria","Ventilation"], open_window:["Apertura finestra","Open window"],
    close_window:["Chiusura finestra","Close window"], confirm_window:["Conferma apertura","Confirm opening"],
    dehumidify:["Deumidificazione","Dehumidification"], dehumidification:["Deumidificazione","Dehumidification"],
    emergency_or_unknown:["Emergenza o protezioni senza riscontro","Emergency or unknown safety state"],
    daily_deadline:["Chiusura di fine fascia","End-of-schedule closure"], window_unknown:["Posizione finestra sconosciuta","Window position unknown"],
    sensory_data_missing:["Dati dei sensori incompleti","Missing sensor readings"], manual_confirmation_required:["Finestra manuale da verificare","Check manual window"],
    session_duration_unknown:["Durata apertura da verificare","Check opening duration"], thermal_limit:["Limite termico","Temperature limit"],
    rain_co2_only:["Pioggia, solo ricambio per CO₂","Rain, CO₂ ventilation only"], wait_optimal_temperature:["In attesa della temperatura favorevole","Waiting for favourable temperature"],
    target_reached:["Obiettivo raggiunto","Target reached"], duration_limit:["Durata massima raggiunta","Time limit reached"],
    minimum_pause:["Pausa minima","Minimum pause"], manual_rain:["Pioggia e finestra manuale","Rain and manual window"],
    opening_cap:["Limite di apertura","Opening limit"], co2:["CO₂ sopra soglia","High CO₂"], north_wall:["Richiesta da un’altra stanza","Another room needs air"],
    absolute_humidity:["Umidità assoluta","Absolute humidity"], summer_cooling:["Raffrescamento estivo","Summer cooling"],
    waiting_feedback:["In attesa di riscontro","Awaiting feedback"], equipment_unknown:["Riscontro dispositivi incompleto","Incomplete device feedback"],
    weather_unknown:["Meteo da verificare","Check weather"], sensor_grace:["Tolleranza sensore offline","Offline sensor grace"],
    humidity_no_advantage:["L’aria esterna non ridurrebbe l’umidità","Outdoor air would not lower humidity"],
    vmc_selector_unavailable:["Selettore VMC non disponibile","Ventilation selector unavailable"],
    vmc_guard_unavailable:["Protezione VMC senza riscontro","Ventilation safeguard unavailable"],
    vmc_sequence_running:["Cambio modalità VMC in corso","Ventilation mode change in progress"],
    vmc_relay_unavailable:["Relè VMC non disponibile","Ventilation relay unavailable"],
    vmc_manual_priority:["Priorità al comando manuale della VMC","Manual ventilation takes priority"],
    vmc_conflict:["Richieste VMC in conflitto","Conflicting ventilation requests"],
    vmc_emergency:["VMC in arresto di emergenza","Emergency ventilation stop"],
    winter:["Inverno","Winter"], summer:["Estate","Summer"],
    legacy_conflict:["È presente un altro Smart Comfort. Il controllo automatico di Pro è bloccato per evitare comandi concorrenti.","Another Smart Comfort is installed. Pro control is blocked to prevent conflicting commands."], waiting_shutters:["In attesa delle tapparelle","Waiting for shutters"],
    shutter_not_safe:["Tapparella non completamente aperta","Shutter not fully open"], minimum_on:["Tempo minimo di accensione","Minimum runtime"],
    minimum_off:["Pausa compressore","Compressor cooldown"], rain_unknown:["Pioggia da verificare","Rain status unknown"],
    season_unknown:["Stagione non disponibile","Season unavailable"], manual_priority:["Priorità manuale","Manual override"],
    ventilation_pending:["Ricambio in attesa","Ventilation pending"], fresh_air_priority:["Priorità al ricambio","Ventilation first"],
    confirm_dehumidifier_off:["In attesa dello spegnimento del deumidificatore","Waiting for dehumidifier to stop"],
    humidity_target_reached:["Umidità raggiunta","Humidity target met"], tank_full:["Serbatoio da svuotare","Tank full"]
  };
  class ComfortPanel extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:"open"});
      this.page="rooms"; this.data=null; this.editor=null; this.busy=false; this.request=0;
      this.dialogState=null; this.error=""; this.notice="";
      this.shadowRoot.addEventListener("click", e => {
        const node=e.target.closest?.("button[data-action]");
        if(node && !node.disabled) this.click(node.dataset.action,node.dataset);
      });
      this.shadowRoot.addEventListener("input", e => this.input(e.target));
      this.shadowRoot.addEventListener("change", e => this.change(e.target));
      this.shadowRoot.addEventListener("submit", e => e.preventDefault());
    }
    get hass() {return this._hass;}
    set hass(value) {
      const first=!this._hass || this._hass.connection !== value?.connection || this._hass.user?.id!==value?.user?.id;
      const languageChanged=this._hass?.language!==value?.language;
      this._hass=value;
      this.toggleAttribute("dark",!!value?.themes?.darkMode);
      if(!value || !this.isConnected) return;
      if(first) {this.busy=false;this.data=null;this.editor=null;this.dialogState=null;this.page="rooms";this.error="";this.notice="";this.render();this.refresh();}
      else if(languageChanged && !this.dialogState) this.render();
    }
    set narrow(value){this.toggleAttribute("narrow",!!value);}
    set panel(v){this._panel=v;}
    connectedCallback() {
      this.render();
      if(this.hass) this.refresh();
      clearInterval(this.interval);
      this.interval=setInterval(()=> {
        if(this.hass && !this.editor && !this.dialogState && !this.busy && !document.hidden) this.refresh(true);
      },15000);
    }
    disconnectedCallback(){clearInterval(this.interval); this.request++; this.busy=false; this.dialogState=null;}
    get english(){return /^en\b/i.test(this.hass?.language||"it");}
    tr(it,en){return this.english && en ? en : it;}
    fieldText(f,part){return this.tr(f[part],f[part+"_en"]) || "";}
    msg(code) {
      if(!code) return "";
      if(typeof code==="object") return this.msg(code.message||code.reason||code.status||code.entity_id||"");
      if(has(translations,code)) return this.tr(...translations[code]);
      return /^[a-z0-9_]+$/.test(String(code))?String(code).replace(/_/g," ").replace(/^./,s=>s.toUpperCase()):String(code);
    }
    number(v,d=1){return validNumber(v) ? v.toLocaleString(this.english?"en-GB":"it-IT",{maximumFractionDigits:d}) : "—";}
    button(action,label,{kind="",key=null,ico="",disabled=false,onlyIcon=false,extra=""}={}) {
      return `<button type="button" class="${kind}" data-action="${action}"${key!==null?` data-key="${esc(key)}"`:""}${disabled || this.busy ? " disabled":""}${onlyIcon?` title="${esc(label)}" aria-label="${esc(label)}"`:""} ${extra}>${ico?icon(ico):""}${onlyIcon?"":esc(label)}</button>`;
    }
    async refresh(silent=false) {
      if(this.busy || this.editor || this.dialogState || !this.hass) return;
      const seq=++this.request;
      try {
        const out=await this.hass.callWS({type:"smart_comfort_pro/get"});
        if(seq!==this.request || !this.isConnected || this.editor || this.dialogState) return;
        this.data=out;
        if(!silent || this.connectionError) this.error="";
        this.connectionError=false;
      } catch(e) {
        if(seq!==this.request || !this.isConnected || this.editor || this.dialogState) return;
        this.error=this.tr("Dati non aggiornati. ","Data is out of date. ")+(e?.message||this.tr("Connessione non disponibile.","Connection unavailable."));
        this.connectionError=true;
      }
      this.render();
    }
    async submit(payload,success) {
      if(this.busy || this.connectionError) return;
      const seq=++this.request;
      this.busy=true;this.error="";this.notice="";this.dialogState=null;this.render();
      try {
        const out=await this.hass.callWS({type:"smart_comfort_pro/"+(payload.config?"save":"action"),revision:this.editor?.revision??this.data.revision,...payload});
        if(seq!==this.request || !this.isConnected) return;
        if(!out?.config || !out?.schema) throw Error(this.tr("Risposta incompleta. Ricarica per verificare.","Incomplete reply. Reload to check."));
        this.data=out; this.editor=null; this.notice=success;
        if(this.page==="settings") this.page="rooms";
      } catch(e) {
        if(seq!==this.request || !this.isConnected) return;
        this.error=e?.message||this.tr("Operazione non riuscita. Riprova.","Could not complete the request. Try again.");
      } finally {
        if(seq===this.request) {this.busy=false;this.render(); this.scrollTop=0;}
      }
    }
    render() {
      const t=this.tr.bind(this), b=this.button.bind(this), d=this.data;
      const previous=this.shadowRoot.activeElement?.dataset;
      const tabs=[["rooms",t("Stanze","Rooms"),"home-outline"],["settings",t("Impostazioni","Settings"),"tune-variant"],["status",t("Diagnostica","Diagnostics"),"shield-check-outline"],["info",t("Info","About"),"information-outline"]];
      const locked=d&&["blocked","emergency","fault"].includes(d.status);
      const mode=d ? (locked?this.msg(d.status):d.sleep ? t("Riposo","Rest") : d.enabled ? t("Controllo attivo","Control on") : t("Osservazione","Monitoring")):"";
      const top=`<header class="shell"><div class="wrap"><div class="bar top"><div class="brand">
        ${this.hass?.scPreview?"":b("menu",t("Menu","Menu"),{kind:"plain tight mobile-menu",onlyIcon:true,ico:"menu"})}
        <span class="mark logo">${icon("weather-windy")}</span><h1>Smart Comfort Pro</h1></div>
        ${mode?`<span class="badge ${locked?"fault":d.sleep?"neutral":d.enabled?"good":"neutral"}">${mode}</span>`:""}</div>
        ${d?`<nav class="tabset" aria-label="Smart Comfort Pro">${tabs.map(([key,label,ico])=>b("tab",label,{key,ico,extra:`aria-current="${key===this.page}"`})).join("")}</nav>`:""}</div></header>`;
      const preview=this.hass?.scPreview ? `<aside class="notice alert">${t("Anteprima con dati simulati. Nessun comando alla casa. Le modifiche si azzerano ricaricando la pagina.","Simulated data. No commands are sent to the home. Reloading resets all changes.")}</aside>`:"";
      const errors=this.error ? `<div class="notice fault" role="alert">${esc(this.error)} ${this.editor?b("reload",t("Scarta e ricarica","Discard and reload")):b("refresh",t("Riprova","Retry"))}</div>`:"";
      const feedback=this.notice?`<div role="status" class="notice good bar">${esc(this.notice)}${b("dismiss",t("Chiudi","Dismiss"),{ico:"close",onlyIcon:true,kind:"plain tight"})}</div>`:"";
      const body=!d?(this.error?"":`<div class="loading" role="status">${t("Caricamento delle stanze…","Loading rooms…")}</div>`)
        :this.editor ? this.form() : this.page==="info"?this.info():this.page==="status"?this.diagnostics():this.overview();
      this.shadowRoot.innerHTML=`<style>${CSS}</style>${top}<main class="wrap">${preview}${errors}${feedback}${this.busy?`<p class="notice neutral" role="status">${t("Operazione in corso…","Processing…")}</p>`:""}${body}</main><dialog aria-labelledby="dialog-title"></dialog>`;
      if(previous?.action) {
        const button=Array.from(this.shadowRoot.querySelectorAll("button[data-action]")).find(n=>n.dataset.action===previous.action && n.dataset.key===previous.key);
        if(button)button.focus({preventScroll:true});
      } else if(previous?.field && ["control_mode","presence_mode"].includes(previous.field)) {
        this.shadowRoot.getElementById("field-"+previous.field)?.focus({preventScroll:true});
      }
    }
    blockers(blocks) {
      if(!Array.isArray(blocks)||!blocks.length) return "";
      return `<aside class="notice alert"><strong>${this.tr("Verifiche richieste","Checks needed")}</strong>${blocks.map(m=>`<p>${esc(this.msg(m))}</p>`).join("")}</aside>`;
    }
    overview() {
      const t=this.tr.bind(this), b=this.button.bind(this), d=this.data, rooms=d.config.rooms;
      const count=rooms.length, tracked=rooms.map(room=>this.roomResult(d.rooms?.[room.id])).filter(r=>r.active);
      const done=tracked.filter(r=>r.success).length;
      const sub=!tracked.length?t("Collega i sensori disponibili per definire gli obiettivi.","Link the available sensors to define targets.")
        :t(`Stanze in obiettivo · ${done} su ${tracked.length}${count>tracked.length?" · "+(count-tracked.length)+" senza obiettivi":""}`,
           `Rooms on target · ${done} of ${tracked.length}${count>tracked.length?" · "+(count-tracked.length)+" without goals":""}`);
      const actions=`<div class="actions">
        ${count && d.enabled?b(d.sleep?"resume":"sleep",d.sleep?t("Riprendi","Resume"):t("Riposo","Rest"),{ico:d.sleep?"play":"weather-night",disabled:this.connectionError}):""}
        ${count?b("new",t("Aggiungi stanza","Add room"),{ico:"plus",kind:"primary",disabled:d.enabled||this.connectionError}):""}</div>`;
      return `<div class="bar intro"><div><h2>${t("Le tue stanze","Your rooms")}</h2><p class="sub">${sub}</p></div>${actions}</div>
        <div class="section">${this.blockers(d.blocks)}</div>
        ${count?`<section class="rooms">${rooms.map(r=>this.room(r,d.rooms?.[r.id]||{})).join("")}</section>`
        :`<div class="card empty"><span class="mark">${icon("home-outline")}</span><h3>${t("Aggiungi la prima stanza","Add your first room")}</h3>
          <p>${t("Basta il nome della stanza. Aggiungi i sensori e i dispositivi che hai già.","Start with a room name. Add the sensors and devices you already have.")}</p>
          ${b("new",t("Aggiungi stanza","Add room"),{ico:"plus",kind:"primary",disabled:d.enabled||this.connectionError})}</div>`}
        <section class="card section bar intro"><div class="grow"><h3>${t("Controllo automatico","Automatic control")}</h3>
        <p class="sub">${d.enabled?t("Passa in osservazione per modificare le stanze e le impostazioni.","Switch to monitoring to edit rooms and settings."):t("In osservazione puoi verificare le decisioni senza inviare comandi.","Review proposed actions without sending commands in monitoring mode.")}</p></div>
        ${this.control()}</section>`;
    }
    control() {
      const d=this.data,t=this.tr.bind(this);
      return this.button(d.enabled?"disable":"enable",d.enabled?t("Passa in osservazione","Switch to monitoring"):t("Attiva controllo","Enable control"),{ico:"power-standby",disabled:this.connectionError||(!d.enabled&&(!d.config.rooms.length||d.blocks?.includes("legacy_conflict")))});
    }
    roomResult(r={}) {
      const metrics=[r.humidity,r.absolute,r.co2].filter(v=>v && !["not_configured","disabled","ignored","inactive"].includes(v.status));
      const reached=metrics.filter(v=>v.status==="reached").length;
      const lost=!metrics.length || metrics.some(v=>!["reached","above"].includes(v.status));
      const blocked=r.blocks?.length || ["emergency","fault","blocked"].includes(r.state);
      const success=!lost && reached===metrics.length;
      return {success,reached,active:metrics.length,tone:blocked?"fault":success?"good":lost?"neutral":"alert",
        label:blocked?this.tr("Blocco","Blocked"):!metrics.length?this.tr("Senza obiettivi","No targets"):lost?this.tr("Dati incompleti","Missing data")
        :success?this.tr("In obiettivo","On target"):this.tr(`${reached}/${metrics.length} raggiunti`,`${reached}/${metrics.length} met`)};
    }
    metric(label, metric, unit, decimals) {
      if(!metric || ["not_configured","disabled","ignored","inactive"].includes(metric.status))return "";
      const t=this.tr.bind(this), m=metric, known=validNumber(m.value);
      const tone=m.status==="reached"?"good":m.status==="above"?"alert":"neutral";
      const tooltip=m.status?this.msg(m.status):t("In attesa dei dati","Waiting for data");
      const target=m.status==="not_configured"?t("Non collegato","Not linked"):["disabled","ignored","inactive"].includes(m.status)?t("Solo lettura","Read only"):validNumber(m.target)?`≤ ${this.number(m.target,decimals)} ${unit}`:tooltip;
      return `<div class="metric ${tone}" title="${esc(tooltip)}"><label>${label}</label>
      <strong>${known?this.number(m.value,decimals):"—"}${known?` <em>${unit}</em>`:""}</strong>
      <small>${esc(target)}</small></div>`;
    }
    room(room,r) {
      const t=this.tr.bind(this), b=this.button.bind(this), summary=this.roomResult(r);
      const temperature=[validNumber(r.temperature)?this.number(r.temperature)+" °C":room.temperature_sensor?t("Sonda non disponibile","Probe unavailable"):"",
                         validNumber(r.setpoint)?t("Set","Set")+" "+this.number(r.setpoint)+"°":""].filter(Boolean).join(" · ");
      const reason=this.msg(this.english && r.reason_code ? r.reason_code : r.reason || r.reason_code);
      const detail=r.blocks?.length ? r.blocks.map(m=>this.msg(m)).join(" · ") : reason;
      return `<article class="card room">
        <div class="heading"><div class="line"><span class="mark">${icon(roomIcon(room.name))}</span>
          <div><h3>${esc(room.name)}</h3>${temperature?`<small>${esc(temperature)}</small>`:""}</div></div>
          <span class="badge ${summary.tone}">${esc(summary.label)}</span></div>
        ${summary.active?`<div class="metrics">${this.metric(t("Umidità rel.","Rel. humidity"),r.humidity,"%",1)}
          ${this.metric(t("Umidità ass.","Absolute"),r.absolute,"g/m³",2)}
          ${this.metric("CO₂",r.co2,"ppm",0)}</div>`:`<small>${t("Collega una sonda di umidità o CO₂ per seguire un obiettivo.","Link a humidity or CO₂ sensor to track a goal.")}</small>`}
        <div class="room-foot"><div class="grow"><strong class="compact">${esc(this.msg(r.state)||t("In attesa di dati","Waiting for data"))}</strong>
          ${detail?`<small class="hint">${esc(detail)}</small>`:""}</div>
          ${b("edit",t("Configura","Configure"),{key:room.id,kind:"plain tight",ico:"pencil-outline",extra:`aria-label="${esc(t("Configura ","Configure ")+room.name)}"`})}
        </div>
        ${room.window_type==="manual_unmonitored"?`<div class="manual">
          <small>${t("Finestra manuale","Manual window")} · ${r.window_active===true?t("aperta","open"):r.window_active===false?t("chiusa","closed"):t("da verificare","unconfirmed")}</small>
          <div class="row">${b("window_open",t("È aperta","It is open"),{key:room.id,disabled:this.connectionError})}${b("window_closed",t("È chiusa","It is closed"),{key:room.id,disabled:this.connectionError})}</div>
          <small>${t("Conferma facoltativa, senza motore.","Optional confirmation. No motor control.")}</small>
        </div>`:""}</article>`;
    }
    diagnostics() {
      const d=this.data,t=this.tr.bind(this),b=this.button.bind(this);
      const stamp=new Date(d.updated);
      const stampLabel=Number.isFinite(stamp.getTime()) ? stamp.toLocaleString(this.english?"en-GB":"it-IT") : "—";
      const row=(k,v)=>`<dt>${esc(k)}</dt><dd>${esc(v||"—")}</dd>`;
      const list=d.config.rooms.map(room=>{
        const m=d.rooms?.[room.id]||{};
        const value=(n,unit)=>validNumber(n)?this.number(n)+" "+unit:"—";
        return `<article class="card"><h3>${esc(room.name)}</h3><p>${esc(this.msg(m.state))} · ${esc(this.msg((this.english?m.reason_code:null)||m.reason||m.reason_code))}</p>
          ${this.blockers(m.blocks)}
          ${m.opening_notice?`<p class="notice alert">${t("Apertura automatica sospesa","Automatic opening suspended")} · ${esc(this.msg(m.opening_notice))}. ${t("Gli altri dispositivi possono rispondere ai sensori disponibili.","Other devices can respond to the available sensors.")}</p>`:""}
          <dl>${row(t("Stagione","Season"),this.msg(m.season))}${row(t("Fase","Phase"),this.msg(m.phase))}${row(t("Cicli completati","Cycles completed"),this.number(m.cycles,0))}${Object.keys(m.positions||{}).length>1?Object.entries(m.positions).map(([id,position])=>row(t("Apertura · ","Opening · ")+this.entityName(id),value(position,"%"))).join(""):row(t("Apertura proposta","Proposed opening"),value(m.position,"%"))}${row(t("Durata","Duration"),value(m.duration,"min"))}${row(t("Pausa","Pause"),value(m.pause,"min"))}
          ${row(t("Temperatura","Temperature"),value(m.temperature,"°C"))}${row(t("Setpoint in lettura","Read-only setpoint"),value(m.setpoint,"°C"))}${row(t("Margine termico","Temperature margin"),value(m.margin,"°C"))}</dl></article>`
      }).join("");
      const report=d.report?.rooms?`<article class="card wide"><h3>${t("Riepilogo di fine giornata","Daily summary")} · ${esc(d.report.date)}</h3>
        ${Object.values(d.report.rooms).map(m=>{const s=this.roomResult(m);return `<p class="report-name"><strong>${esc(m.name)}</strong> · ${s.active? t(`${s.reached}/${s.active} obiettivi raggiunti`,`${s.reached}/${s.active} targets met`):t("Senza obiettivi","No targets")}</p><div class="metrics">${this.metric(t("Umidità rel.","RH"),m.humidity,"%",1)}${this.metric(t("Umidità ass.","Absolute"),m.absolute,"g/m³",2)}${this.metric("CO₂",m.co2,"ppm",0)}</div>`}).join("")}</article>`:"";
      return `<div class="bar intro"><div><h2>${t("Diagnostica","Diagnostics")}</h2><p class="sub">${t("Ultimo controllo","Last check")} · ${esc(stampLabel)}</p></div>${b("refresh",t("Aggiorna","Refresh"),{ico:"refresh"})}</div>
        <div class="section">${this.blockers(d.blocks)}</div><section class="log"><article class="card wide"><h3>${esc(this.msg(d.status)||"—")}</h3>
        <p>${t("La temperatura è un vincolo. Gli obiettivi sono umidità relativa, umidità assoluta e CO₂. Il termostato viene letto senza modificarne il setpoint.","Temperature constrains decisions. Goals are relative humidity, absolute humidity and CO₂. The thermostat setpoint is read only.")}</p>
        <div class="row">${this.control()}${b("reset",t("Ricontrolla i blocchi","Recheck blocks"),{disabled:this.connectionError})}
        ${d.enabled?b(d.sleep?"resume":"sleep",d.sleep?t("Riprendi","Resume"):t("Riposo","Rest"),{disabled:this.connectionError}):""}</div></article>${list}${report}</section>`;
    }
    info() {
      const t=this.tr.bind(this);
      return `<section class="card info"><h2>Smart Comfort Pro</h2>
      <p>${t("Configura i sensori di ogni stanza e controlla le decisioni nella scheda Diagnostica prima di attivare i comandi automatici. Puoi usare gli obiettivi generali o personalizzarli stanza per stanza.","Link each room’s sensors and check decisions in Diagnostics before enabling automatic control. Use general targets or tailor each room.")}</p>
      <h3>${t("Obiettivi per stanza","Room targets")}</h3>
      <p>${t("Solo il nome è obbligatorio. Un sensore di CO₂ permette di seguire la qualità dell’aria. Un sensore di umidità misura l’umidità relativa. Aggiungi la temperatura interna per calcolare anche l’umidità assoluta. Il termostato viene letto per il limite termico.","Only the name is required. A CO₂ sensor tracks air quality. A humidity sensor measures relative humidity. Add indoor temperature to calculate absolute humidity. A linked thermostat provides a read-only temperature limit.")}</p>
      <h3>${t("Dispositivi della stanza","Room devices")}</h3>
      <p>${t("In Configura → Dispositivi scegli ventole, VMC, finestre o deumidificatori. Per un apparecchio condiviso usa la stessa entità e gli stessi riscontri in ogni stanza servita. Un sensore di sicurezza collegato che smette di rispondere rimane una protezione da verificare.","In Configure → Devices choose fans, ventilation, windows or dehumidifiers. Use the same entity and feedback for a shared device in each room it serves. If a linked safety sensor stops reporting, its protection still applies.")}</p>
      <h3>${t("Orari e presenza","Schedule and occupancy")}</h3>
      <p>${t("In Orari e ricambio scegli quando può intervenire Pro. Per esempio, per arieggiare solo quando sei fuori, scegli Sempre acceso e Solo in assenza. Collega i sensori di presenza in Generale o usa quelli della singola stanza. Il riposo e le protezioni hanno sempre la precedenza.","In Schedule and air exchange, choose when Pro can act. For example, to ventilate only when everyone is away, choose Always on and Only when vacant. Link home sensors under General or use the room’s own sensors. Rest mode and safeguards always take priority.")}</p>
      <h3>${t("Osservazione","Observation")}</h3>
      <p>${t("In osservazione puoi correggere le impostazioni e verificare i suggerimenti senza inviare comandi. I dispositivi già in funzione restano nella loro posizione.","In observation mode you can edit settings and check recommendations without sending commands. Existing device positions remain unchanged.")}</p>
      </section>`;
    }
    startEditor(scope,id) {
      this.request++;
      const config=clone(this.data.config);
      const fields=this.data.schema[scope];
      const isNew=scope==="room"&&!id;
      if(isNew) {
        const uid=Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(16).padStart(2,"0")).join("");
        id="room_"+uid;
        config.rooms.push({id,...Object.fromEntries(fields.filter(f=>!f.inherit && f.key!=="id").map(f=>[f.key,clone(f.default)]))});
      }
      const target=scope==="global"?config.global:config.rooms.find(r=>r.id===id);
      if(!target) return;
      this.notice=""; this.error="";
      this.editor={config,revision:this.data.revision,fields,scope,target,id,isNew,group:fields[0].group,dirty:false};
      this.page=scope==="global"?"settings":"rooms";
      this.scrollTop=0;this.render();
    }
    get readonly(){return this.busy||this.data.enabled||this.connectionError;}
    groups() {
      const byName=new Map();
      for(const field of this.editor.fields) if(!byName.has(field.group)) byName.set(field.group,this.fieldText(field,"group"));
      if(this.editor.scope==="room"){
        byName.set("Dispositivi",this.tr("Dispositivi","Devices"));
        const order=["Stanza","Sensori","Dispositivi","Finestre","Aperture","Ventilazione","Deumidificazione","Igrostato","Inverno","Estate","Orari e ricambio","Esterno","Protezioni","Avvisi"];
        return [...new Set([...order,...byName.keys()])].filter(k=>byName.has(k)).map(k=>[k,byName.get(k)]);
      }
      return Array.from(byName);
    }
    sharedWith(id) {
      const e=this.editor;
      if(!id || e?.scope!=="room")return "";
      const names=e.config.rooms.filter(r=>r.id!==e.id && (r.fans?.includes(id)||r.dehumidifiers?.includes(id)||r.vmc_selector===id)).map(r=>r.name);
      return names.length?this.tr("Condiviso con ","Shared with ")+names.join(", "):"";
    }
    deviceGoals(id,key) {
      if(!["covers","fans","vmc_selector","dehumidifiers"].includes(key)||!id)return "";
      const t=this.tr.bind(this), b=this.button.bind(this), r=this.editor.target;
      const chosen=r.device_goals?.[id]||[], auto=!chosen.length;
      const humidity=t("Collega il sensore di umidità","Link a humidity sensor");
      const goals=[
        ["humidity",t("Umidità relativa","Relative humidity"),r.humidity_sensor?"":humidity],
        ["absolute",t("Umidità assoluta","Absolute humidity"),
          !r.humidity_sensor&&!r.temperature_sensor?t("Servono umidità e temperatura","Needs humidity and temperature"):
          !r.humidity_sensor?humidity:!r.temperature_sensor?t("Collega la temperatura interna","Link indoor temperature"):""]
      ];
      if(key!=="dehumidifiers")goals.push(["co2","CO₂",r.co2_sensor?"":t("Collega il sensore di CO₂","Link a CO₂ sensor")]);
      const name=this.entityName(id);
      return `<fieldset class="device-goals"><legend>${esc(t("Obiettivi di ","Goals for ")+name)}</legend>
        <span class="badge ${auto?"neutral":"good"}">${auto?t("Automatico","Automatic"):t("Selezione manuale","Custom selection")}</span>
        <small>${auto?t("Concorre a tutti gli obiettivi compatibili. Seleziona quelli a cui vuoi limitarlo.","Uses all compatible goals. Select goals to limit this device."):
          t("Solo gli obiettivi selezionati. Le protezioni restano attive.","Only selected goals. Safeguards remain active.")}</small>
        ${goals.map(([code,label,hint])=>{
          const checked=chosen.includes(code);
          return `<label class="goal-choice"><input type="checkbox" data-goal="${code}" data-device="${esc(id)}" ${checked?"checked":""}
            ${this.readonly||checked&&chosen.length===1?"disabled":""}>
            <span>${label}${hint?`<small>${hint}</small>`:""}</span></label>`;
        }).join("")}
        ${auto||this.readonly?"":b("reset-goals",t("Ripristina automatico","Restore automatic"),{kind:"plain",key:id,extra:`aria-label="${esc(t("Ripristina automatico per ","Restore automatic for ")+name)}"`})}
      </fieldset>`;
    }
    setGoals(id,values) {
      if(this.readonly || this.editor?.scope!=="room")return;
      const goals={...(this.editor.target.device_goals||{})};
      if(values.length)goals[id]=values;
      else delete goals[id];
      this.dirty("device_goals",Object.keys(goals).length?goals:undefined);
      this.render();
    }
    trimGoals(room) {
      if(!room.device_goals)return;
      const ids=new Set([...(room.covers||[]),...(room.fans||[]),...(room.dehumidifiers||[]),room.vmc_selector]);
      for(const id of Object.keys(room.device_goals))if(!ids.has(id))delete room.device_goals[id];
      if(!Object.keys(room.device_goals).length)delete room.device_goals;
    }
    goalGuide() {
      const t=this.tr.bind(this), b=this.button.bind(this), e=this.editor, r=e.target;
      const goals=[];
      if(r.humidity_sensor)goals.push(t("Umidità relativa","Relative humidity"));
      if(r.humidity_sensor&&r.temperature_sensor)goals.push(t("Umidità assoluta","Absolute humidity"));
      if(r.co2_sensor)goals.push("CO₂");
      const note=!goals.length?t("Aggiungi umidità o CO₂ quando vuoi. Puoi già salvare la stanza.","Add humidity or CO₂ at any time. You can save the room now."):
          r.humidity_sensor&&!r.temperature_sensor?t("Con la temperatura interna puoi calcolare anche l’umidità assoluta.","Indoor temperature also enables absolute humidity."):
          t("Le soglie si personalizzano nelle sezioni Inverno ed Estate.","Customize thresholds under Winter and Summer.");
      return `<aside class="device-note"><strong>${t("Obiettivi disponibili","Available goals")}</strong><small>${note}</small>
        ${goals.length?`<div class="goal-list">${goals.map(name=>`<span class="badge good">${name}</span>`).join("")}</div>`:""}
        <div class="actions">${e.group==="Stanza"?b("group",t("Collega sensori","Link sensors"),{key:"Sensori"}):""}
         ${b("group",t("Dispositivi della stanza","Room devices"),{key:"Dispositivi",ico:"chevron-right"})}</div></aside>`;
    }
    devices() {
      const t=this.tr.bind(this),b=this.button.bind(this),e=this.editor,r=e.target;
      const types=[
        ["Finestre","window-open-variant",t("Finestre e tapparelle","Windows and shutters"),t("Contatti, motori e limiti di apertura","Contacts, motors and opening limits"),["covers","shutters","contacts"],""],
        ["Ventilazione","fan",t("Ventole e VMC","Fans and ventilation"),t("Interruttori, ventilatori o profili di velocità","Switches, fans or speed presets"),["fans"],"fans"],
        ["Ventilazione","tune-variant",t("Selettore VMC","Ventilation selector"),t("Minimo, massimo ed estrazione","Low, high and extract modes"),["vmc_selector"],"vmc_selector"],
        ["Deumidificazione","air-humidifier-off",t("Igrostati e deumidificatori","Hygrostats and dehumidifiers"),t("Solo dispositivi per togliere umidità","Only devices that remove moisture"),["dehumidifiers"],"dehumidifiers"],
        ["Igrostato","water-percent",t("Regolazione umidità","Humidity control"),t("Isteresi, tempi del compressore e notte","Hysteresis, compressor timers and night mode"),[],""],
        ["Stanza","bed-outline",t("Presenza e riposo","Occupancy and rest"),t("Sensori della stanza e modalità riposo","Room occupancy and rest sensors"),["room_presence_sensors","room_sleep_sensor"],""],
        ["Protezioni","shield-check-outline",t("Protezioni della stanza","Room safeguards"),t("Pioggia, vento e controlli incompatibili","Rain, wind and conflicting controllers"),["room_rain_lock_sensor","room_conflict_entities"],""],
        ["Sensori","thermometer",t("Sensori e termostato","Sensors and thermostat"),t("Temperatura, umidità e CO₂","Temperature, humidity and CO₂"),["temperature_sensor","thermostat","humidity_sensor","co2_sensor"],""]
      ];
      return `<p class="sub">${t("Collega i dispositivi presenti in questa stanza. Puoi scegliere la stessa VMC o lo stesso deumidificatore anche in altre stanze.","Link the devices in this room. You can share ventilation and dehumidifiers with other rooms.")}</p>
        <div class="device-list section">${types.map(([group,ico,label,hint,keys,pick])=>{
          const ids=keys.flatMap(key=>r[key]||[]), manual=group==="Finestre"&&r.window_type==="manual_unmonitored";
          const setup=b("group",t("Impostazioni","Settings"),{key:group,kind:"plain",extra:`aria-label="${esc(t("Impostazioni ","Settings for ")+label)}"`});
          const add=!pick||this.readonly?"":b("device-pick",ids.length?t("Modifica","Edit"):t("Aggiungi","Add"),{key:pick,ico:ids.length?"pencil-outline":"plus",extra:`aria-label="${esc((ids.length?t("Modifica ","Edit "):t("Aggiungi ","Add "))+label)}"`});
          const current=ids.map(id=>{
            const shared=this.sharedWith(id);
            const key=keys.find(k=>Array.isArray(r[k])?r[k].includes(id):r[k]===id);
            return `<div class="linked">${esc(this.entityName(id))}${shared?`<small class="shared">${esc(shared)}</small>`:""}${this.deviceGoals(id,key)}</div>`;
          }).join("");
          return `<article class="device-card"><div class="line"><span class="mark">${icon(ico)}</span><div class="grow"><strong>${label}</strong><small>${hint}</small></div></div>
          ${manual?`<small>${t("Manuale senza contatto · conferma a mano","Manual window · confirm manually")}</small>`:current}
          ${group==="Igrostato"?`<small>${(r.hygrostat??e.config.global.hygrostat)?t("Regolazione abilitata","Regulation enabled"):t("Regolazione disabilitata","Regulation disabled")}</small>`:""}
          <div class="actions">${add}${setup}</div></article>`;
        }).join("")}</div>`;
    }
    form() {
      const e=this.editor, t=this.tr.bind(this), b=this.button.bind(this), groups=this.groups(), i=groups.findIndex(([k])=>k===e.group), room=e.scope==="room";
      const title=room?e.isNew?t("Aggiungi stanza","Add room"):e.target.name||t("Modifica stanza","Edit room"):t("Impostazioni della casa","Home settings");
      const desc=room?e.isNew?t("Solo il nome è obbligatorio. Scegli i sensori e i dispositivi che hai nella stanza.","Only the name is required. Choose the sensors and devices available in this room."):t("Le stanze ereditano gli obiettivi generali. Personalizzali solo se necessario.","Rooms use home targets unless you override them."):t("I valori generali si applicano alle stanze senza personalizzazioni.","Home settings apply to rooms without individual overrides.");
      const fields=e.fields.filter(f=>f.group===e.group && f.key!=="id" && this.visible(f));
      // Place both control choices together, followed by the two time inputs.
      if(e.group==="Orari e ricambio"){
        const order=["control_mode","presence_mode","start_hour","end_hour"];
        const rank=f=>order.includes(f.key)?order.indexOf(f.key):order.length;
        fields.sort((a,b)=>rank(a)-rank(b));
      }
      const prev=groups[i-1],next=groups[i+1];
      const controls=`<div class="actions bottom">${room&&!e.isNew&&!this.readonly?b("delete",t("Elimina stanza","Delete room"),{kind:"danger plain"}):""}
         ${prev?b("group",t("Indietro","Back"),{ico:"chevron-left",key:prev[0]}):""}
         ${next?b("group",t("Avanti","Next"),{key:next[0],kind:e.isNew && i<2?"primary":""}):""}
         ${this.readonly?"":b("save",room?t("Salva stanza","Save room"):t("Salva","Save"),{kind:e.isNew && i<2?"":"primary",disabled:!e.isNew&&!e.dirty})}</div>`;
      return `<div class="bar intro"><div><h2>${esc(title)}</h2><p class="sub">${desc}</p></div>
        ${b("cancel",e.dirty?t("Annulla","Cancel"):t("Torna alle stanze","Back to rooms"),{ico:"chevron-left"})}</div>
        ${this.data.enabled?`<div class="section notice alert bar"><span>${t("Le impostazioni sono in sola lettura finché il controllo è attivo.","Settings are read-only while control is active.")}</span>${this.control()}</div>`:""}
        <div class="config section"><nav class="sections" aria-label="${t("Sezioni","Sections")}">${groups.map(([k,label])=>b("group",label,{key:k,extra:`aria-current="${k===e.group}"`})).join("")}</nav>
        <div class="section-select"><select id="group-picker" aria-label="${t("Sezione","Section")}">${groups.map(([k,label])=>`<option value="${esc(k)}" ${k===e.group?"selected":""}>${esc(label)}</option>`).join("")}</select></div>
        <form class="card" novalidate><div class="bar"><h3>${esc(groups[i][1])}</h3>
        ${room && fields.some(f=>f.inherit)&&!this.readonly?b("inherit-all",t("Usa valori casa","Use home settings"),{kind:"plain",disabled:!fields.some(f=>f.inherit&&given(e.target[f.key]))}):""}</div>
        ${e.group==="Dispositivi"?this.devices():`<div class="form-grid section">${fields.map(f=>this.field(f)+(f.key==="covers"?this.windowLimits():"")).join("")}</div>`}
        ${room&&["Stanza","Sensori"].includes(e.group)?this.goalGuide():""}
        ${["Stanza","Generale"].includes(e.group)&&e.fields.some(f=>f.key==="control_mode")?`<div class="actions section">${b("group",t("Orari e presenza","Schedule and occupancy"),{key:"Orari e ricambio",ico:"chevron-right"})}</div>`:""}${controls}</form></div>`;
    }
    scheduleHint(key,value){
      const t=this.tr.bind(this), e=this.editor, room=e.scope==="room";
      if(key==="control_mode"){
        const text=value==="always"?
          t("Pro valuta gli obiettivi giorno e notte. Gli orari restano riferimenti per le temperature, il riposo e il riepilogo giornaliero.","Pro checks targets day and night. The times still guide temperatures, rest mode and the daily summary."):
          value==="schedule"?
          t("La fascia vale anche in estate e per la deumidificazione. Pro riserva gli ultimi 4 minuti alle chiusure di sicurezza e porta il selettore VMC al minimo.","The time window also applies in summer and to dehumidification. Pro reserves the last 4 minutes for safe closure and sets the ventilation selector to low."):
          t("Pro segue gli orari con le eccezioni configurate in Estate e Igrostato.","Pro follows the schedule with the exceptions set under Summer and Hygrostat.");
        return `<small>${text} ${t("Riposo e protezioni hanno priorità.","Rest mode and safeguards take priority.")}</small>`;
      }
      if(value==="ignore")return `<small>${t("Il controllo segue l’orario scelto. Puoi limitarlo ai momenti in cui ci sono persone o quando sono tutte assenti.","Control follows your schedule. You can limit it to times when someone is present or everyone is away.")}</small>`;
      const local=room&&e.target.room_presence_sensors?.length>0;
      const home=e.config.global.presence_sensors?.length>0;
      const source=local?t("Il filtro usa i sensori della stanza.","The filter uses this room’s sensors."):
        home&&room?t("Il filtro usa i sensori della casa.","The filter uses the home sensors."):
        home?t("I sensori di stanza hanno la precedenza su quelli della casa.","Room sensors take priority over home sensors."):
        room?t("Collega almeno un sensore nella stanza o nella casa.","Link at least one room or home sensor."):
        t("Collega i sensori della casa o configurali nelle singole stanze.","Link home sensors or set them up in each room.");
      return `<small>${source} ${t("Il filtro vale anche con Sempre acceso. Se la presenza è incerta, il gruppo resta in pausa.","The filter applies even with Always on. When occupancy is unknown, the group stays paused.")}</small>
        ${this.button("group",room?t("Sensori della stanza","Room occupancy sensors"):t("Sensori della casa","Home occupancy sensors"),{key:room?"Stanza":"Generale",kind:"plain source",ico:"chevron-right"})}`;
    }
    windowLimits(){
      const e=this.editor, room=e.target,t=this.tr.bind(this), b=this.button.bind(this);
      if(room.window_type!=="motorized" || !room.covers?.length) return "";
      const base=key=>room[key]??e.config.global[key];
      const limits=room.window_limits||{};
      return `<section class="limits wide"><h3>${t("Limiti per finestra","Window limits")}</h3>
        <small>${t("Lascia entrambi i campi vuoti per seguire la stanza. Se ne compili uno solo, al salvataggio l’altro prende il valore attuale della stanza.","Leave both fields blank to follow room limits. If you enter one limit, saving copies the room’s current value for the other.")} ${t("Riposo","Rest")} ${this.number(base("rest_position"),0)}%.</small>
        ${room.covers.map((id,i)=>`<fieldset>
          <legend>${i+1}. ${esc(this.entityName(id))}</legend>
          ${this.entityName(id)!==id?`<small>${esc(id)}</small>`:""}
          <div class="limit-fields">${["min_position","max_position"].map(k=>`<label class="field">
           <span class="title">${k==="min_position"?t("Minima","Minimum"):t("Massima","Maximum")}</span>
           <span class="value"><input type="number" inputmode="numeric" min="0" max="100" step="1" data-cover="${esc(id)}" data-limit="${k}" placeholder="${esc(base(k))}" value="${esc(limits[id]?.[k])}" ${this.readonly?"disabled":""}><span class="unit">%</span></span>
           <small>${t("Stanza","Room")} · ${this.number(base(k),0)}%</small></label>`).join("")}</div>
          ${this.readonly?"":b("reset-window",t("Usa limiti stanza","Use room limits"),{key:id,kind:"plain inherit",disabled:!limits[id]})}
        </fieldset>`).join("")}
      </section>`;
    }
    limitInput(node) {
      const room=this.editor.target, id=node.dataset.cover, k=node.dataset.limit;
      if(!room.covers?.includes(id)||!["min_position","max_position"].includes(k))return;
      const limits=clone(room.window_limits||{});
      const pair=limits[id]||{};
      if(node.value===""&&!node.validity?.badInput) delete pair[k];
      else pair[k]=node.valueAsNumber;
      if(Object.keys(pair).length)limits[id]=pair;else delete limits[id];
      this.dirty("window_limits",Object.keys(limits).length?limits:undefined);
      const reset=node.closest("fieldset")?.querySelector('[data-action="reset-window"]');
      if(reset)reset.disabled=!limits[id];
    }
    trimLimits(room) {
      if(!room.window_limits) return;
      for(const id of Object.keys(room.window_limits)) if(!room.covers?.includes(id) || !Object.keys(room.window_limits[id]||{}).length)delete room.window_limits[id];
      if(!Object.keys(room.window_limits).length)delete room.window_limits;
    }
    visible(f) {
      const x=this.editor.target;
      if(f.key==="protected_rain") return x.window_type==="motorized";
      if(["covers","shutters"].includes(f.key)) return x.window_type==="motorized" || x[f.key]?.length;
      if(f.key==="contacts") return ["manual_contact","motorized"].includes(x.window_type)||x.contacts?.length;
      if(["vmc_low","vmc_high","vmc_extract","vmc_spike"].includes(f.key))return !!x.vmc_selector;
      if(["vmc_guards","vmc_relays"].includes(f.key))return !!x.vmc_selector||x[f.key]?.length;
      if(["fan_low","fan_high","fan_off"].includes(f.key))return x.fan_mode==="preset";
      if(f.key==="fan_mode")return !!x.fans?.length||x.fan_mode==="preset";
      if(f.key==="fan_feedback")return !!x.fans?.length||x.fan_feedback?.length;
      if(f.key==="dehum_feedback")return !!x.dehumidifiers?.length||x.dehum_feedback?.length;
      if(this.editor.scope==="room" && ["Inverno","Estate"].includes(f.group)){
        if(f.key.includes("_co2_"))return !!x.co2_sensor;
        if(f.key.includes("_absolute_"))return !!x.temperature_sensor&&!!x.humidity_sensor;
        if(f.key.endsWith("_humidity_target")||f.key==="summer_relative_goal")return !!x.humidity_sensor;
      }
      return true;
    }
    entityName(id) {return this.hass?.states?.[id]?.attributes?.friendly_name || id;}
    field(f) {
      const e=this.editor, key=f.key, t=this.tr.bind(this),b=this.button.bind(this);
      const inherited=f.inherit&&!given(e.target[key]);
      const value=inherited?e.config.global[key]:(e.target[key]??f.default);
      const id="field-"+key,hint=this.fieldText(f,"hint");
      const always=(e.target.control_mode??e.config.global.control_mode)==="always";
      const title=always&&key==="start_hour"?t("Inizio giorno","Day starts"):
        always&&key==="end_hour"?t("Inizio notte","Night starts"):this.fieldText(f,"label");
      const data=`id="${esc(id)}" data-field="${esc(key)}" ${this.readonly||f.disabled?"disabled":""} ${f.required?"required":""}`;
      const label=`<span class="title">${esc(title)}${f.required?" *":""}</span>`;
      let control="", wide=false;
      if(f.type==="boolean") {
        wide=true;
        control=`<label class="toggle">${label}<input type="checkbox" role="switch" ${data} ${value?"checked":""}></label>`;
      } else if(["entity","entities"].includes(f.type)) {
        const multi=f.type==="entities";
        const selected=multi?(value||[]):(value?[value]:[]);
        const name=!selected.length?t("Seleziona entità","Select entity"):multi?t(`${selected.length} selezionate`,`${selected.length} selected`):this.entityName(value);
        wide=multi;
        control=`<label for="${esc(id)}">${label}</label><button type="button" class="pick" data-action="pick" data-key="${esc(key)}" ${data}><span>${esc(name)}${!multi&&value&&value!==name?`<small>${esc(value)}</small>`:""}</span>${icon("chevron-right")}</button>`;
        if(multi) control+=selected.map((v,j)=>`<div class="line ordered"><span class="grow">${j+1}. ${esc(this.entityName(v))}${v!==this.entityName(v)?`<small>${esc(v)}</small>`:""}</span>
          ${!this.readonly?[["up","arrow-up",t("Sposta su","Move up"),j===0],["down","arrow-down",t("Sposta giù","Move down"),j===selected.length-1],["remove","close",t("Rimuovi","Remove"),false]].map(([action,ico,label,disabled])=>b(action,label+" "+this.entityName(v),{key,ico,kind:"plain tight",onlyIcon:true,disabled,extra:`data-index="${j}"`})).join(""):""}</div>`).join("");
        if(["covers","fans","vmc_selector","dehumidifiers"].includes(key)){
          wide=true;
          for(const device of selected){
            const shared=this.sharedWith(device);
            if(shared)control+=`<small class="shared">${esc(this.entityName(device))} · ${esc(shared)}</small>`;
            control+=this.deviceGoals(device,key);
          }
        }
      } else {
        const attr=["min","max","step","maxLength"].filter(prop=>given(f[prop])).map(prop=>prop+'="'+esc(f[prop])+'"').join(" ");
        let input;
        if(f.type==="select") input=`<select ${data}>${f.options.map(o=>`<option value="${esc(o.value)}" ${o.value===value?"selected":""}>${esc(this.fieldText(o,"label"))}</option>`).join("")}</select>`;
        else input=`<input type="${["number","time"].includes(f.type)?f.type:"text"}" ${data} ${attr} value="${esc(f.type==="time"?String(value||"").slice(0,5):value)}">`;
        control=`<label for="${esc(id)}">${label}</label><div class="value">${input}${f.unit?`<span class="unit">${esc(f.unit)}</span>`:""}</div>`;
      }
      const source=f.inherit?inherited?`<small class="source">${t("Come la casa","Home setting")}</small>`:
        this.readonly?`<small>${t("Personalizzato","Override")}</small>`:
        b("inherit",t("Ripristina valore casa","Reset to home setting"),{key,kind:"inherit plain"}):"";
      const help=["control_mode","presence_mode"].includes(key)?this.scheduleHint(key,value):hint?`<small>${esc(hint)}</small>`:"";
      return `<div class="field ${wide?"wide":""}">${control}<div class="inherit-line">${source}</div>${help}</div>`;
    }
    dirty(key,val) {
      if(!this.editor || this.readonly) return;
      const e=this.editor;
      if(val===undefined) delete e.target[key]; else e.target[key]=val;
      if(key==="covers")this.trimLimits(e.target);
      if(["fans","covers","dehumidifiers","vmc_selector"].includes(key))this.trimGoals(e.target);
      if(key==="fans"&&!val?.length)e.target.fan_mode="power";
      if(key==="window_type" && val!=="motorized") e.target.protected_rain=false;
      e.dirty=true;
      const save=this.shadowRoot.querySelector('[data-action="save"]'); if(save)save.disabled=false;
      const cancel=this.shadowRoot.querySelector('[data-action="cancel"]'); if(cancel)cancel.textContent=this.tr("Annulla","Cancel");
      const reset=this.shadowRoot.querySelector('[data-action="inherit-all"]'); if(reset)reset.disabled=false;
    }
    input(node) {
      if(node.id==="search"){this.filter(node.value);return;}
      if(this.editor&&!this.readonly&&node.dataset.limit)return this.limitInput(node);
      if(!this.editor||this.readonly||!node.dataset.field||node.tagName!=="INPUT"||node.type==="checkbox") return;
      const key=node.dataset.field;
      const f=this.editor.fields.find(f=>f.key===key);
      if(!f) return;
      const value=node.type==="number"?(node.value===""?null:node.valueAsNumber):node.value;
      this.dirty(key,value);
      if(f.inherit) node.closest(".field").querySelector(".inherit-line").innerHTML=this.button("inherit",this.tr("Ripristina valore casa","Reset to home setting"),{key,kind:"inherit plain"});
    }
    change(node) {
      if(node.id==="group-picker"){this.goGroup(node.value);return;}
      if(this.dialogState?.kind==="pick" && node.dataset.entity) {
        const d=this.dialogState,key=node.dataset.entity;
        if(d.field.type==="entity") d.selected=node.checked?[key]:[];
        else d.selected=node.checked?[...d.selected,key]:d.selected.filter(x=>x!==key);
        const count=this.shadowRoot.getElementById("selected-count");
        if(count) count.textContent=this.tr(`${d.selected.length} selezionate`,`${d.selected.length} selected`);
        return;
      }
      if(!this.editor||this.readonly)return;
      if(node.dataset.goal&&node.dataset.device) {
        const {device,goal}=node.dataset;
        const chosen=new Set(this.editor.target.device_goals?.[device]||[]);
        if(node.checked)chosen.add(goal);else chosen.delete(goal);
        if(chosen.size)this.setGoals(device,[...chosen]);
        else node.checked=true;
        const match=[...this.shadowRoot.querySelectorAll("input[data-goal]")].find(x=>x.dataset.device===device&&x.dataset.goal===goal);
        if(match&&!match.disabled)match.focus({preventScroll:true});
        return;
      }
      if(!node.dataset.field)return;
      if(node.type==="checkbox"||node.tagName==="SELECT") {
        this.dirty(node.dataset.field,node.type==="checkbox"?node.checked:node.value);
        this.render();
      }
    }
    goGroup(group) {
      if(!this.editor) return;
      this.editor.group=group;this.error="";this.render();this.scrollTop=0;
    }
    async save() {
      const e=this.editor,t=this.tr.bind(this);
      if(!e||this.readonly) return;
      const cfg=clone(e.config),room=cfg.rooms.find(r=>r.id===e.id);
      if(room)room.name=(room.name||"").trim();
      const target=room||cfg.global;
      const fail=(f,msg)=>{
        e.group=f.group;this.error=msg;this.render();this.scrollTop=0;
        const el=this.shadowRoot.getElementById("field-"+f.key);
        if(el){el.setAttribute("aria-invalid","true");el.closest(".field").classList.add("invalid");el.focus({preventScroll:true});}
      };
      for(const f of e.fields) {
        const v=target[f.key];
        if(room&&f.inherit&&(v===null||v==="")){delete target[f.key];continue;}
        if(room&&f.type==="text"&&!f.required&&!v?.trim()&&f.default)target[f.key]=f.default;
        if(f.required&&!given(v)) return fail(f,t("Campo obbligatorio","Required field")+" · "+this.fieldText(f,"label"));
        if(f.type==="number" && (!f.inherit || has(target,f.key)) && (!validNumber(v)||v<f.min||v>f.max||Math.abs((v-f.min)/f.step-Math.round((v-f.min)/f.step))>1e-6))
          return fail(f,this.fieldText(f,"label")+" · "+t(`Da ${f.min} a ${f.max}, passo ${f.step}.`,`Range ${f.min} to ${f.max}, step ${f.step}.`));
        if(f.type==="time" && (!f.inherit||has(target,f.key)) && !v) return fail(f,t("Indica un orario valido.","Enter a valid time."));
      }
      const field=k=>e.fields.find(f=>f.key===k);
      if(room) {
        this.trimGoals(room);
        if(room.fan_mode==="preset" && room.fans?.some(id=>!id.startsWith("fan.")))return fail(field("fan_mode"),t("Le modalità predefinite richiedono entità fan. Per gli interruttori scegli accensione e spegnimento.","Presets require fan entities. For switches, select on and off."));
        if(room.window_type==="motorized"&&!room.covers?.length)return fail(field("covers"),t("Associa almeno una finestra motorizzata.","Link at least one motorized window."));
        if(room.protected_rain&&!room.shutters?.length)return fail(field("shutters"),t("Per il ricambio protetto abbina una tapparella a ogni finestra.","Sheltered ventilation needs a shutter for each window."));
        if(room.window_type==="manual_contact"&&!room.contacts?.length)return fail(field("contacts"),t("Associa un contatto finestra.","Link a window contact."));
        if(room.window_type!=="motorized"&&(room.covers?.length||room.shutters?.length))return fail(field("window_type"),t("Rimuovi finestre motorizzate e tapparelle prima di salvare in modalità manuale.","Remove assigned windows and shutters before saving manual mode."));
        if(["none","manual_unmonitored"].includes(room.window_type)&&room.contacts?.length)return fail(field("contacts"),t("Rimuovi i contatti oppure cambia tipo di finestra.","Remove contacts or change the window type."));
        for(const [a,s] of [["covers","shutters"],["fans","fan_feedback"],["dehumidifiers","dehum_feedback"]]) if(room[s]?.length && room[a]?.length!==room[s].length) return fail(field(s),t("Abbina un elemento per ogni dispositivo, nello stesso ordine.","Match one item per device, in the same order."));
      }
      for(const r of room?[room]:cfg.rooms) {
        this.trimLimits(r);
        const value=k=>r[k]??cfg.global[k];
        for(const [id,pair] of Object.entries(r.window_limits||{})){
          if(!has(pair,"min_position"))pair.min_position=value("min_position");
          if(!has(pair,"max_position"))pair.max_position=value("max_position");
          const min=pair.min_position,max=pair.max_position;
          const rest=value("rest_position");
          if(!Number.isInteger(min)||!Number.isInteger(max)||min<0||max>100||min<rest||min>max) return fail(field(room?"covers":"min_position"),
            r.name+" · "+this.entityName(id)+" · "+t(`Indica percentuali intere con ${rest}% ≤ minima ≤ massima ≤ 100%.`,`Use whole percentages with ${rest}% ≤ minimum ≤ maximum ≤ 100%.`));
        }
      }
      await this.submit({config:cfg},room?t("Stanza salvata.","Room saved."):t("Impostazioni salvate.","Settings saved."));
    }
    showDialog(content,opts) {
      this.request++;
      const dialog=this.shadowRoot.querySelector("dialog");
      this.dialogState=opts;
      dialog.innerHTML=`<div class="dialog-body">${content}</div>`;
      dialog.oncancel=()=>{this.dialogState=null;};
      dialog.showModal();
    }
    closeDialog() {
      const dialog=this.shadowRoot.querySelector("dialog");
      if(dialog.open)dialog.close();
      this.dialogState=null;
    }
    confirm(title,message,label,callback,danger=false) {
      const b=this.button.bind(this),t=this.tr.bind(this);
      this.showDialog(`<h3 id="dialog-title">${esc(title)}</h3><p>${esc(message)}</p>
        <div class="actions bottom">${b("close",t("Annulla","Cancel"))}${b("confirm",label,{kind:danger?"critical":"primary"})}</div>`,{kind:"confirm",callback});
    }
    picker(key) {
      if(!this.editor || this.readonly)return;
      const e=this.editor, f=e.fields.find(f=>f.key===key), t=this.tr.bind(this), b=this.button.bind(this);
      if(!f || f.disabled)return;
      const raw=e.target[key]??(f.inherit?e.config.global[key]:"");
      const selected=f.type==="entities"?[...(raw||[])]:raw?[raw]:[];
      const title=this.fieldText(f,"label");
      const entries=[...new Set([...selected,...Object.keys(this.hass.states||{}).filter(id=>{
        if(!f.domains?.includes(id.split(".")[0]))return false;
        return !(key==="dehumidifiers"&&id.startsWith("humidifier.")&&this.hass.states[id]?.attributes?.device_class==="humidifier");
      })])];
      const options=entries.map(id=>({id,name:this.entityName(id),lookup:normalize(id+" "+this.entityName(id))}))
        .sort((a,b)=>(Number(selected.includes(b.id))-Number(selected.includes(a.id)))||a.name.localeCompare(b.name));
      this.showDialog(`<div class="bar"><h3 id="dialog-title">${esc(title)}</h3>${b("close",t("Annulla","Cancel"),{ico:"close",kind:"plain tight",onlyIcon:true})}</div>
        <input id="search" type="search" autocomplete="off" placeholder="${t("Cerca nome o ID entità","Search by name or entity ID")}" aria-label="${t("Cerca entità","Find entity")}" autofocus>
        <div class="options" id="options"></div><small id="selected-count" aria-live="polite">${t(`${selected.length} selezionate`,`${selected.length} selected`)}</small>
        <div class="actions bottom">${!f.required?b("clear",f.inherit?t("Usa valore casa","Use home setting"):t("Scollega","Unlink"),{kind:"plain danger"}):""}${b("close",t("Annulla","Cancel"))}${b("apply",t("Fatto","Done"),{kind:"primary"})}</div>`,
        {kind:"pick",field:f,selected,options});
      this.filter("");
    }
    filter(needle) {
      const d=this.dialogState;
      if(d?.kind!=="pick") return;
      const t=this.tr.bind(this),multi=d.field.type==="entities";
      const matched=d.options.filter(r=>normalize(needle).split(/\s+/).every(token=>r.lookup.includes(token)));
      this.shadowRoot.getElementById("options").innerHTML=matched.slice(0,200).map(r=>{
        const state=this.hass.states?.[r.id]?.state;
        const lost=!given(state)||["unavailable","unknown"].includes(state);
        return `<label class="option"><input type="${multi?"checkbox":"radio"}" name="entities" data-entity="${esc(r.id)}" ${d.selected.includes(r.id)?"checked":""}>
          <span>${esc(r.name)}<small class="${lost?"offline":""}">${esc(r.id)}${lost?" · "+t("Non disponibile","Unavailable"):""}</small></span></label>`;
      }).join("") + (matched.length>200?`<p>${t("Affina la ricerca per vedere altri risultati.","Narrow the search to see other results.")}</p>`:matched.length?"":`<p>${t("Nessuna entità compatibile.","No matching entity.")}</p>`);
    }
    navigate(page) {
      const change=()=>{
        this.editor=null;this.notice="";if(!this.connectionError)this.error="";
        this.page=page;
        if(page==="settings") this.startEditor("global");
        else {this.scrollTop=0;this.render();this.refresh(true);}
      };
      if(this.editor?.dirty) this.askDiscard(change);else change();
    }
    askDiscard(callback) {
      this.confirm(this.tr("Scartare le modifiche?","Discard changes?"),this.tr("I dati non salvati andranno persi.","Unsaved changes will be lost."),this.tr("Scarta","Discard"),callback,true);
    }
    click(action,{key,index}) {
      const t=this.tr.bind(this),e=this.editor,d=this.data;
      if(this.busy)return;
      if(action==="menu") {
        this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:true,composed:true}));return;
      }
      if(action==="refresh")return this.refresh();
      if(action==="dismiss"){this.notice="";this.render();return;}
      if(action==="close"){this.closeDialog();return;}
      if(action==="confirm") {const cb=this.dialogState?.callback;this.closeDialog();if(cb)return cb();return;}
      if(!d)return;
      if(action==="reload")return this.askDiscard(()=>{this.editor=null; this.page="rooms";this.error=""; this.render();this.refresh();});
      if(action==="tab"){if(key===this.page&&(!e||key==="settings"))return;return this.navigate(key);}
      if(action==="cancel")return this.navigate("rooms");
      if(action==="new"&&!this.readonly)return this.startEditor("room");
      if(action==="edit")return this.startEditor("room",key);
      if(action==="group")return this.goGroup(key);
      if(action==="device-pick"&&e?.scope==="room"&&!this.readonly) {
        const f=e.fields.find(f=>f.key===key);
        if(!f)return;
        this.goGroup(f.group);
        return this.picker(key);
      }
      if(action==="pick")return this.picker(key);
      if(action==="save")return this.save();
      if(action==="enable" && d.blocks?.includes("legacy_conflict"))return;
      if(["window_open","window_closed"].includes(action)) {
        const room=d.config.rooms.find(r=>r.id===key);
        if(room?.window_type!=="manual_unmonitored" || this.connectionError)return;
        const open=action==="window_open";
        const title=room.name+" · "+(open?t("La finestra è aperta?","Is the window open?"):t("La finestra è chiusa?","Is the window closed?"));
        return this.confirm(title,t("Conferma solo dopo aver verificato la finestra. Pro registra la posizione in memoria e non aziona la finestra.","Confirm only after checking the window. Pro records this position in memory without moving the window."),t("Conferma","Confirm"),()=>this.submit({action,room_id:key},t("Posizione confermata.","Position confirmed.")));
      }
      if(["enable","disable","reset","sleep","resume"].includes(action)) {
        const messages={
          enable:[t("Attivare il controllo automatico?","Enable automatic control?"),t("Smart Comfort Pro potrà comandare i dispositivi assegnati. Verifica gli abbinamenti e assicurati che nessun altro sistema li controlli. Le protezioni restano attive.","Smart Comfort Pro will be able to operate linked devices. Check the assignments and make sure no other controller is using them. Safeguards remain active."),t("Attiva controllo","Enable control")],
          disable:[t("Passare in osservazione?","Switch to monitoring?"),t("I nuovi comandi si fermeranno. I dispositivi rimarranno nelle posizioni attuali.","New commands will stop. Devices will stay in their current positions."),t("Passa in osservazione","Switch to monitoring")],
          reset:[t("Ricontrollare i blocchi?","Recheck blocks?"),t("Le condizioni di sicurezza verranno verificate di nuovo. Nessuna protezione verrà disattivata.","Safety conditions will be checked again. No safeguard will be disabled."),t("Ricontrolla","Recheck")],
          sleep:[t("Attivare il riposo?","Start rest mode?"),t("Il ricambio si fermerà e il sistema gestirà le chiusure previste, rispettando le protezioni.","Ventilation will stop and the system will request closures in line with its safeguards."),t("Riposo","Rest")],
          resume:[t("Riprendere il controllo?","Resume control?"),t("Le stanze potranno richiedere nuovi comandi quando le condizioni lo consentono.","Rooms can request new actions when conditions permit."),t("Riprendi","Resume")]
        };
        return this.confirm(...messages[action],()=>this.submit({action},t("Richiesta elaborata.","Request processed.")),action==="enable");
      }
      if(this.readonly||!e)return;
      if(action==="delete")return this.confirm(t("Eliminare la stanza?","Delete room?"),t(`Rimuoverai “${e.target.name}” da Smart Comfort Pro. Le entità di Home Assistant resteranno disponibili.`,`Remove “${e.target.name}” from Smart Comfort Pro? The Home Assistant entities will remain available.`),t("Elimina","Delete"),()=>{
        const cfg=clone(this.data.config); cfg.rooms=cfg.rooms.filter(r=>r.id!==e.id);
        return this.submit({config:cfg},t("Stanza eliminata.","Room deleted."));
      },true);
      if(["apply","clear"].includes(action)) {
        const p=this.dialogState;
        if(p?.kind!=="pick")return;
        const val=p.field.type==="entities"?(action==="clear"?[]:p.selected):action==="clear"?"":(p.selected[0]||"");
        this.closeDialog();
        this.dirty(p.field.key,(!val&&p.field.inherit)?undefined:val);this.render();return;
      }
      if(action==="reset-goals")return this.setGoals(key,[]);
      if(action==="reset-window"){
        const limits=clone(e.target.window_limits||{});delete limits[key];
        this.dirty("window_limits",Object.keys(limits).length?limits:undefined);this.render();return;
      }
      if(action==="inherit-all"){
        e.fields.filter(f=>f.group===e.group&&f.inherit&&!f.disabled).forEach(f=>this.dirty(f.key,undefined));this.render();return;
      }
      if(action==="inherit"){this.dirty(key,undefined);this.render();return;}
      if(["up","down","remove"].includes(action)){
        const arr=[...e.target[key]],i=Number(index);
        if(action==="remove")arr.splice(i,1);
        else {const j=action==="up"?i-1:i+1;if(j<0||j>=arr.length)return;[arr[i],arr[j]]=[arr[j],arr[i]];}
        this.dirty(key,arr);this.render();
      }
    }
  }
  customElements.define(tag,ComfortPanel);
})();

