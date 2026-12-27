;(() => {
'use strict';
const mapCSS=":host{--text:#122e37;--muted:#60717b;--stroke:#dbe4e6;--bg:#fff;--soft:#f3f7f8;--green:#006f63;--base:#f3f7f6;--hover:#e6f4f0;--accent:#007d6c;--red:#af3746;--amber:#b45c0e;--gap:8px;display:block;color:var(--text);font:400 14px/1.42 -apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,Arial,sans-serif;letter-spacing:normal;container:scp / inline-size;color-scheme:light}\n:host([dark]){--text:#ecf5f4;--muted:#a1b6bb;--stroke:#374a52;--bg:#19282e;--base:#101e24;--soft:#20363c;--green:#67d8c6;--hover:#1b4848;--accent:#007863;--red:#ff9395;--amber:#ffbd69;color-scheme:dark}\n*{box-sizing:border-box}button,input,select{font:inherit;color:inherit}button{border:1px solid var(--stroke);border-radius:10px;padding:9px 13px;min-height:38px;display:inline-flex;align-items:center;justify-content:center;gap:7px;cursor:pointer;background:var(--bg);font-weight:600;line-height:1.26;white-space:nowrap;transition:background .12s,border-color .12s}button:disabled{opacity:.42;cursor:default}button:hover:enabled{background:var(--soft);border-color:var(--green)}button.primary{color:#fff;background:var(--accent);border:1px solid var(--accent);box-shadow:0 2px 4px #0e4b4512;padding:11px 17px}button.primary:hover:enabled{background:#005e54;color:#fff}\nbutton.soft,button.soft:hover:enabled{color:var(--green);background:var(--hover);border-color:transparent}.flat{background:transparent;border-color:transparent;color:var(--muted);padding:8px}.flat:hover:enabled{border-color:transparent;background:var(--soft);color:var(--green)}.danger{color:var(--red)}button.icon-only{padding:7px;min-width:36px}.wide{width:100%;margin-top:8px}.flat.wide{font-size:13px}.tools,.line,.headline,.bar,.titleline,.levels,.floor-name,.legend,footer,.bottom{display:flex;align-items:center;gap:10px;flex-wrap:wrap}\nsvg{display:block;flex-shrink:0}button:focus-visible,input:focus-visible,select:focus-visible,.tile:focus-visible,.custom:focus-within{outline:3px solid #24a98c;outline-offset:2px}\nh2,h3,h4,p{margin:0}h2{font-size:clamp(23px,3cqw,31px);letter-spacing:-.043em;font-weight:700;line-height:1.2}h3{font-size:18px;font-weight:650;letter-spacing:-.02em}h4{font-size:14px}.frame{padding:26px 0 34px}.headline,.bar,.line,footer{justify-content:space-between}.headline{margin-bottom:23px}.headline .sub{color:var(--muted);margin-top:6px;font-size:14px}.titleline{gap:14px}em{font-style:normal;padding:0 3px}.tools{gap:6px}.bar{margin-bottom:13px}.levels{gap:4px;max-width:100%}.levels button{max-width:220px}.levels span,.floor-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.floor-name{font-weight:650;color:var(--text);font-size:17px}.floor-name svg{color:var(--green)}\n.viewpick,.levels:has(button){border-radius:11px;padding:3px;background:var(--soft);border:1px solid var(--stroke);display:inline-flex}.levels button,.viewpick button{font-size:13px;min-height:32px;padding:7px 12px;border-radius:8px}.viewpick .current,.levels .current,.viewpick .current:hover:enabled,.levels .current:hover:enabled{background:var(--bg);box-shadow:0 1px 5px #152b3c18;color:var(--green);border-color:var(--stroke)}.viewpick svg{width:16px;height:16px}\n.tag{display:inline-flex;align-items:center;gap:6px;color:var(--muted);font-size:12px;line-height:1.4;font-weight:550;white-space:nowrap}.tag i{display:inline-block;width:7px;height:7px;border-radius:100%;background:currentColor;flex:none}.tag.good,.good{color:var(--green)}.tag.alert{color:var(--amber)}.tag.fault,.fault{color:var(--red)}.tag.free i{background:transparent;border:1px solid var(--muted)}#connection .tag{background:color-mix(in srgb,currentColor 8%,var(--bg));border-radius:30px;padding:5px 10px}\n.workspace{display:grid;grid-template-columns:minmax(0,1fr);align-items:start;gap:16px}.edit .workspace{grid-template-columns:minmax(0,1fr) 316px}.level>h3{display:flex;align-items:center;gap:8px;margin:15px 0 9px}.level+.level{margin-top:20px}.scroll{border:1px solid var(--stroke);border-radius:18px;overflow:auto;background-color:var(--bg);padding:10px;box-shadow:0 2px 6px #082a3610}.board{display:grid;grid-template-columns:repeat(24,minmax(0,1fr));grid-template-rows:repeat(var(--rows),28px);gap:var(--gap);position:relative;min-width:810px}.board.editable{min-width:740px;background:radial-gradient(circle,color-mix(in srgb,var(--muted) 32%,transparent) 1px,transparent 1.2px);background-size:calc((100% + var(--gap))/24) 36px;background-position:-4px -4px}.board.list{min-width:0;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));grid-template-rows:none;grid-auto-rows:auto;gap:10px}.list .tile{grid-area:auto!important;min-height:170px}\n.tile{border:1px solid color-mix(in srgb,var(--color) 32%,var(--bg));border-radius:11px;isolation:isolate;position:relative;background:color-mix(in srgb,var(--color) 8%,var(--bg));overflow:hidden;padding:15px 16px;cursor:pointer;min-width:0;transition:border-color .15s,background-color .15s;container:tile / size}\n:host([dark]) .tile{background:color-mix(in srgb,var(--color) 14%,var(--bg));border-color:color-mix(in srgb,var(--color) 50%,var(--bg))}\n.list .tile{container-type:inline-size}\n.tile:hover{border-color:var(--color);background:color-mix(in srgb,var(--color) 11%,var(--bg))}\n.tile.selected{border-color:var(--green);outline:2px solid var(--green);outline-offset:1px}\n.tile.dragged{opacity:.93;z-index:5;box-shadow:0 5px 15px #1c344c28;outline:2px solid var(--green)}.tile.collision{background:color-mix(in srgb,var(--red) 15%,var(--bg));outline-color:var(--red)}\n.tile-top{display:flex;align-items:center;gap:11px;position:relative;margin-bottom:14px;min-width:0}\n.editable .tile-top{touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}\n.tile-top>svg{margin-left:auto;color:var(--muted);opacity:.68}\n.symbol{width:37px;height:37px;display:grid;place-items:center;flex:none;background:color-mix(in srgb,var(--color) 13%,var(--bg));color:color-mix(in srgb,var(--color) 80%,var(--text));border-radius:11px}\n:host([dark]) .symbol{color:color-mix(in srgb,var(--color) 52%,white)}\n.tile-heading{min-width:0;flex:1}\n.tile-heading strong{display:block;font-size:18px;font-weight:650;letter-spacing:-.025em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.27}\n.tile-heading .tag{display:flex;gap:5px;margin-top:3px;line-height:15px;font-size:12px}\n.drawing{position:absolute;width:37%;max-width:215px;height:66%;bottom:6%;right:3.5%;display:grid;place-items:center;z-index:-1;pointer-events:none;color:var(--color);opacity:.47}\n:host([dark]) .drawing{color:color-mix(in srgb,var(--color),white 38%);opacity:.6}\n.drawing svg{max-width:100%;max-height:100%}\n.readings{display:grid;gap:0;position:relative;width:59%;min-width:176px;max-width:275px}\n.reading{min-width:0;display:grid;align-items:center;grid-template-columns:16px minmax(0,1fr) auto;column-gap:7px;min-height:26px;font-size:13px;line-height:1.28;color:color-mix(in srgb,var(--muted) 65%,var(--text));font-weight:480}\n.reading svg{color:color-mix(in srgb,var(--color,var(--green)) 72%,var(--text))}.cap{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.reading b{font-size:14px;text-align:right;font-weight:620;letter-spacing:-.017em;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:120px;font-variant-numeric:tabular-nums}.reading small{font-size:12px;color:var(--muted);font-weight:500;letter-spacing:0}.reading.missing b,.emptyhint{color:var(--muted);font-size:13px}.readings .reading+.reading{border-top:1px solid color-mix(in srgb,var(--color) 11%,transparent)}\n.resizer{position:absolute;bottom:0;right:0;display:flex;align-items:end;justify-content:end;width:32px;height:32px;padding:4px;cursor:nwse-resize;touch-action:none;user-select:none;color:var(--green)}\n.extra{position:absolute;right:10px;bottom:9px;background:var(--bg);color:var(--muted);font-weight:600;font-size:12px;padding:2px 6px;border-radius:7px}.editable .extra{right:25px;bottom:8px}\nfooter{padding:13px 3px;color:var(--muted);font-size:12px}footer>span{display:flex;align-items:center;gap:5px}.legend{gap:15px}\n@container tile (min-width:375px){.readings{width:54%}.drawing{width:40%}.tile-heading strong{font-size:19px}}\n@container tile (max-width:315px){.reading,.reading b{font-size:13px}.reading small{font-size:11px}.readings{min-width:min(164px,100%);width:65%}.drawing{width:30%;right:2%}.tile-heading strong{font-size:16px}.tile-top{gap:8px}}\n@container tile (max-width:255px){.drawing{display:none}.readings{width:100%;min-width:0}.tile-top{margin-bottom:8px}.symbol{width:31px;height:31px;border-radius:9px}.reading b{max-width:100px}.tile-heading .tag{font-size:11px}}\n@container tile (max-height:140px){.drawing{display:none}.readings{width:100%;max-width:unset}.tile-top{margin-bottom:6px}.reading{min-height:23px}.tile-heading strong{font-size:15px}}\naside,dialog{background:var(--bg);border:1px solid var(--stroke);border-radius:16px;padding:17px;box-shadow:0 2px 6px #082a3608;color:var(--text);min-width:0;overscroll-behavior:contain}\naside{position:sticky;top:8px;max-height:min(810px,calc(100dvh - 45px));overflow:auto;scrollbar-width:thin}p,.caption,.field,.sizes label{font-size:13px;color:var(--muted);line-height:1.45}p{margin:8px 0 15px}.field,.caption,.sizes label{display:block;font-weight:580;margin:12px 0 6px}\naside .line{flex-wrap:nowrap;gap:4px}.line button{font-size:13px}.caption{margin-bottom:8px}.field input,.field select,.sizes input,.row input,.search{appearance:auto;display:block;min-width:0;width:100%;border:1px solid var(--stroke);border-radius:8px;background:var(--bg);color:var(--text);padding:8px 9px;min-height:37px;font-size:14px;font-weight:450;margin-top:4px}\n.sizes{display:grid;grid-template-columns:1.45fr 1.2fr 1fr 1fr;gap:6px}.sizes label{font-size:12px;min-width:0}.sizes input{padding:6px}.line h4{white-space:nowrap}.swatches,.choices{display:flex;align-items:center;justify-content:space-between;gap:6px}\n.swatches button,.custom{background:var(--swatch);color:white;position:relative;width:27px;height:27px;padding:0;border-radius:50%;border:0;min-height:auto;cursor:pointer;overflow:hidden}.swatches button:hover:enabled{background-color:var(--swatch);outline:1px solid var(--text);outline-offset:2px}.swatches button[aria-pressed=true]{outline:2px solid var(--swatch);outline-offset:2px}.custom{background:conic-gradient(purple,blue,teal,yellow,red,purple)}.custom input{opacity:0;cursor:pointer;height:100%;width:100%}\n.choices{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}.choices .icon-only{min-width:0}.row,.roomlist button,.search{display:flex;align-items:center;gap:6px}.row input{margin:0;font-size:13px;padding:6px;min-height:33px}.row input::placeholder{opacity:1;color:var(--muted)}.row .icon-only{min-width:25px;min-height:32px;padding:2px}.row>svg{color:var(--green)}.rows,.roomlist{display:grid;gap:6px}\nhr{border:none;border-top:1px solid var(--stroke);margin:14px 0 10px}.roomlist{margin:12px 0}.roomlist button{justify-content:start;padding:10px;gap:9px;text-align:left;white-space:normal;max-width:100%;min-width:0}.roomlist button span{flex:1;min-width:0;overflow-wrap:anywhere}.roomlist button small{display:block;font-weight:400;color:var(--muted);margin-top:2px}.roomlist button b{font-size:12px;font-weight:550;max-width:70px;overflow-wrap:anywhere}.roomlist button>svg{color:var(--green)}.roomlist button[aria-pressed=true]{background:var(--hover);border-color:var(--green)}\n.search{margin-top:16px}.search input{border:none;outline:0;flex:1;min-width:0;background:transparent}.search:focus-within{border-color:var(--green)}\n.empty{border:1px dashed var(--stroke);background:var(--bg);border-radius:16px;display:flex;align-items:center;flex-direction:column;text-align:center;padding:47px 16px}.empty>svg{color:var(--green);margin-bottom:14px}\ndialog{width:min(440px,calc(100vw - 28px));max-height:86dvh;box-shadow:0 25px 90px #0b1c3730;padding:22px;overscroll-behavior:contain}\ndialog::backdrop{background:#0b243d55;backdrop-filter:blur(3px)}dialog .line{margin-bottom:14px;flex-wrap:nowrap}dialog h3{overflow-wrap:anywhere}.bottom{justify-content:flex-end;margin-top:18px}.bottom:empty{margin-top:0}\n.detailData .reading{border-top:1px solid var(--stroke);padding:10px 0;font-size:14px}.detailData b,.detailData .cap{white-space:normal;overflow-wrap:anywhere}.detailData .target{grid-column:2/4;font-size:12px;color:var(--muted);margin-top:3px}.detailData .target.good{color:var(--green)}\n.error{border:1px solid var(--stroke);padding:12px;border-radius:10px;color:var(--red);margin:10px 0}.error button{margin-left:10px}#toast:not([hidden]){position:fixed;bottom:24px;z-index:10;left:50%;transform:translateX(-50%);border-radius:10px;color:white;background:#123d38;padding:12px 18px;font-weight:500;box-shadow:0 5px 19px #05272026}#toast.bad{background:#913640}\n@container scp (max-width:1060px){.edit .workspace{grid-template-columns:minmax(0,1fr) 290px}.edit aside{padding:13px}.editable .tile{padding:12px}.edit .board{min-width:704px}}\n@container scp (max-width:920px){.edit .workspace{grid-template-columns:minmax(0,1fr)}aside{position:relative;top:0;max-height:none}.edit .board{min-width:770px}.edit .canvas .scroll{max-height:60dvh}.tile{padding:12px}.sizes{grid-template-columns:repeat(4,1fr)}.swatches{justify-content:start;gap:13px}.headline,.bar{gap:12px}.edit .bar{flex-wrap:wrap}.tools{flex-wrap:wrap}}\n@container scp (max-width:640px){.frame{padding:15px 0}.titleline{gap:8px}.headline{margin-bottom:17px}.headline .sub{font-size:13px}.headline button.primary{font-size:13px;padding:10px 12px}.levels{max-width:100%;flex-wrap:nowrap;overflow:auto}.bar .tools{flex-wrap:wrap;justify-content:start}.tools .flat{padding:6px}.levels button,.viewpick button{font-size:12px;padding:7px 10px}.scroll{padding:7px;border-radius:12px}.board.list{gap:8px;grid-template-columns:1fr}.tile:not(.editable .tile){padding:15px}.tag{font-size:11px}aside{padding:14px}.swatches{justify-content:space-between;gap:4px}input,select,.field input,.field select,.sizes input,.row input{font-size:16px}.roomlist button{padding:9px}.headline .tools{width:100%;justify-content:space-between}.headline .tools button:only-child{width:100%}.edit .tools button{font-size:13px}.edit .tools button.primary{padding:9px 10px}.edit .headline .tools{gap:2px}.edit .tools .icon-only{min-width:30px}.levels:has(button){width:100%}.edit .levels button{flex:1}.legend{gap:9px}#toast:not([hidden]){width:max-content;max-width:88vw}}\n@media (prefers-reduced-motion:reduce){*{transition:none!important}}\n.reading.over b,.reading.over small{color:var(--amber)}\n.list .reading:has(.target){padding:4px 0}\n.list .target{grid-column:2/4;font-size:12px;color:var(--muted);margin:2px 0 1px}\n.list .target.good{color:var(--green)}\n@container tile (max-height:185px){.readings .reading{min-height:24px}.tile-top{margin-bottom:9px}}\n@container tile (max-width:215px){.tile-heading .tag{display:block;overflow:hidden;text-overflow:ellipsis}.tile-heading .tag i{margin-right:4px}.tile-top>svg{display:none}.reading b{max-width:78px}}\n@container scp (max-width:390px){.edit .tools button:has(span){padding-inline:6px}.edit .tools button{font-size:12px}.edit .tools{gap:4px}.edit .headline .tools button{min-width:28px}.levels button{max-width:160px}.wide{white-space:normal}}\n";
// Display-only layout and readings. No Home Assistant calls or DOM access.
const MapModel = (() => {
  "use strict";
  const COLORS = Object.freeze(["teal", "blue", "amber", "rose", "violet", "slate"]);
  const ICONS = Object.freeze(["bed", "sofa", "bath", "kitchen", "office", "home", "garage", "leaf", "box", "fan"]);
  const DOMAINS = Object.freeze(["sensor", "binary_sensor", "cover", "fan", "climate", "humidifier", "switch",
    "input_boolean", "input_number", "input_select", "weather", "light", "number", "select", "air_quality"]);
  const metrics = new Set(["metric.temperature", "metric.humidity", "metric.co2", "metric.absolute"]);
  const unsafe = /[<>\x00-\x1f\x7f-\x9f\ud800-\udfff\u202a-\u202e\u2066-\u2069]|(?:javascript|vbscript|data)\s*:/iu;
  const text = (s, limit = 64, required = false) => typeof s === "string" && s.length <= limit * 2 &&
    [...s].length <= limit && (s.trim().length > 0 || (!required && s === "")) && !unsafe.test(s);
  function entity(s) {
    if (typeof s !== "string" || s.length > 255) return false;
    const dot = s.indexOf(".");
    return dot > 0 && DOMAINS.includes(s.slice(0, dot)) && /^[a-z0-9]+(?:_[a-z0-9]+)*$/.test(s.slice(dot + 1));
  }

  // Local layout keys need uniqueness only, including when previewing a file offline.
  let serial = 0;
  function uid() {
    if (typeof globalThis.crypto?.randomUUID === "function") return globalThis.crypto.randomUUID().replace(/-/g, "");
    return "r" + Date.now().toString(36) + (++serial).toString(36) + Math.random().toString(36).slice(2, 10);
  }

  function bounds(r) {
    return !!r && [r.x, r.y, r.w, r.h].every(Number.isInteger) && r.x >= 0 && r.y >= 0 &&
      r.w >= 6 && r.h >= 4 && r.x + r.w <= 24 && r.y + r.h <= 24;
  }
  function fits(tiles, rect, exceptId = "") {
    if (!Array.isArray(tiles) || !bounds(rect)) return false;
    for (const tile of tiles) {
      if (exceptId && tile?.id === exceptId) continue;
      if (!bounds(tile) || (rect.x < tile.x + tile.w && tile.x < rect.x + rect.w &&
                           rect.y < tile.y + tile.h && tile.y < rect.y + rect.h)) return false;
    }
    return true;
  }
  function place(tiles, w = 8, h = 6) {
    if (!Array.isArray(tiles) || !bounds({x: 0, y: 0, w, h})) return null;
    for (let y = 0; y <= 24 - h; y++) {
      for (let x = 0; x <= 24 - w; x++) {
        const rect = {x, y, w, h};
        if (fits(tiles, rect)) return rect;
      }
    }
    return null;
  }

  function shape(obj, keys) {
    return !!obj && typeof obj === "object" && !Array.isArray(obj) && Object.keys(obj).length === keys.length &&
      keys.every(k => Object.prototype.hasOwnProperty.call(obj, k));
  }
  function list(value, limit) {
    return Array.isArray(value) && value.length <= limit && Object.keys(value).length === value.length;
  }
  function identify(record, ids) {
    if (typeof record.id !== "string" || !/^[a-zA-Z0-9_-]{1,64}$/.test(record.id) ||
        ids.has(record.id) || !text(record.name, 64, true)) return false;
    ids.add(record.id);
    return true;
  }
  function check(layout) {
    if (!shape(layout, ["version", "floors"]) || layout.version !== 1 ||
        !list(layout.floors, 12) || !layout.floors.length) return false;
    const floorIds = new Set(), tileIds = new Set();
    for (const floor of layout.floors) {
      if (!shape(floor, ["id", "name", "tiles"]) || !identify(floor, floorIds) || !list(floor.tiles, 24)) return false;
      const used = [];
      for (const tile of floor.tiles) {
        if (!shape(tile, ["id", "name", "room", "x", "y", "w", "h", "color", "icon", "sensors"]) ||
            !identify(tile, tileIds) || !text(tile.room, 96) || !ICONS.includes(tile.icon) ||
            !(COLORS.includes(tile.color) || (typeof tile.color === "string" && /^#[a-fA-F0-9]{6}$/.test(tile.color))) ||
            !fits(used, tile) || !list(tile.sensors, 8)) return false;
        used.push(tile);
        const seen = new Set();
        for (const input of tile.sensors) {
          if (!shape(input, ["entity", "label"]) || !text(input.label) || seen.has(input.entity) ||
              !(entity(input.entity) || (tile.room && metrics.has(input.entity)))) return false;
          seen.add(input.entity);
        }
      }
    }
    return true;
  }

  // A metric follows the room even if its underlying physical sensor changes.
  function picks(room) {
    if (!room || typeof room !== "object") return [];
    const result = [], used = new Set();
    const add = id => {
      if (result.length >= 8 || used.has(id)) return;
      used.add(id);
      result.push({entity: id, label: ""});
    };
    const linked = text(room.id, 96, true);
    for (const [source, metric] of [["temperature_sensor", "temperature"], ["humidity_sensor", "humidity"],
                                    ["co2_sensor", "co2"]]) {
      const id = room[source];
      if (!entity(id)) continue;
      add(linked ? "metric." + metric : id);
      used.add(id);
    }
    if (linked && entity(room.temperature_sensor) && entity(room.humidity_sensor)) add("metric.absolute");
    for (const key of ["covers", "contacts", "fan_feedback", "vmc_selector", "dehum_feedback",
                        "dehumidifiers", "fans", "shutters", "thermostat", "tank_sensor", "room_presence_sensors"]) {
      const refs = room[key];
      for (const id of Array.isArray(refs) ? refs : [refs]) if (entity(id)) add(id);
    }
    return result;
  }

  function empty() {
    return {version: 1, floors: [{id: uid(), name: "Piano terra", tiles: []}]};
  }
  function guessIcon(name) {
    const rules = [
      [/camera|cameretta|bedroom|stanza da letto/i, "bed"], [/sala|salotto|soggiorno|living/i, "sofa"],
      [/bagno|bath|doccia|wc\b/i, "bath"], [/cucina|kitchen/i, "kitchen"],
      [/studio|ufficio|office/i, "office"], [/garage|autorimessa/i, "garage"],
      [/giardino|terrazzo|garden|balcone/i, "leaf"], [/ripostiglio|deposito|storage|cantina/i, "box"],
      [/tecnic|ventilaz|vmc/i, "fan"]
    ];
    return rules.find(([pattern]) => pattern.test(name))?.[1] || "home";
  }
  function fromRooms(rooms) {
    const map = empty();
    if (!Array.isArray(rooms)) return map;
    for (const [i, source] of rooms.slice(0, 96).entries()) {
      if (i && i % 8 === 0) map.floors.push({id: uid(), name: "Piano " + (i / 8), tiles: []});
      const room = source || {};
      const rawName = typeof room.name === "string" ? [...room.name.trim()].slice(0, 64).join("") : "";
      const name = text(rawName, 64, true) ? rawName : "Stanza " + (i + 1);
      const floor = map.floors[map.floors.length - 1];
      floor.tiles.push({
        id: uid(), name, room: text(room.id, 96, true) ? room.id : "",
        x: (i % 2) * 12, y: Math.floor((i % 8) / 2) * 6, w: 12, h: 6,
        color: COLORS[i % COLORS.length], icon: guessIcon(name), sensors: picks(room)
      });
    }
    return map;
  }

  function classify(id, cls, unit) {
    const [domain, key = ""] = id.split(".");
    const u = unit.toLowerCase().replace(/\s/g, "");
    if (domain === "metric") return metrics.has(id) ? ({temperature: "temp", humidity: "rh", absolute: "abs", co2: "co2"})[key] : "other";
    if (domain === "cover") return "cover";
    if (domain === "fan") return "fan";
    if (domain === "binary_sensor" && (["window", "door", "opening", "garage_door"].includes(cls) ||
          /(^|_)(finestra|window|velux)(_|$)/.test(key))) return "window";
    if (["switch", "input_boolean", "light"].includes(domain)) return "power";
    if (cls === "carbon_dioxide" || /(^|_)(co2|carbon_dioxide)(_|$)/.test(key)) return "co2";
    if (cls === "absolute_humidity" || /^g\/m(?:³|3|\^3)$/.test(u) ||
        /absolute_humidity|umidita_assoluta/.test(key)) return "abs";
    if (cls === "humidity" || /(^|_)(umidita|humidity|rh)(_|$)/.test(key)) return "rh";
    if (cls === "temperature" || /^°[cf]$/.test(u) || /(^|_)(temp|temperatura|temperature)(_|$)/.test(key)) return "temp";
    if (["power", "power_factor", "energy"].includes(cls) || ["w", "kw"].includes(u)) return "power";
    if (/(^|_)(fan|nova|vmc|ventola)(_|$)/.test(key)) return "fan";
    return "other";
  }
  function reading(state, lang = "it") {
    const it = /^it(?:$|[-_])/i.test(lang);
    const attrs = state?.attributes || {};
    const unit = String(attrs.unit_of_measurement ?? "").trim();
    const kind = classify(String(state?.entity_id ?? ""), attrs.device_class, unit);
    const raw = String(state?.state ?? "").trim();
    const key = raw.toLowerCase();
    if (!raw || ["unknown", "unavailable", "none", "null", "nan", "n/a", "infinity", "-infinity"].includes(key))
      return {value: "—", unit: "", kind, missing: true};
    const show = (value, units = unit) => ({value, unit: units, kind, missing: false});
    const number = s => it ? s.replace(".", ",") : s.replace(",", ".");
    if (kind === "cover" && ["closed", "open"].includes(key)) {
      const p = attrs.current_position;
      if (Number.isFinite(p) && p >= 0 && p <= 100) return show(number(String(p)), "%");
    }
    if (/^[-+]?\d+(?:[.,]\d+)?$/.test(raw)) return show(number(raw));
    if (kind === "window" && (key === "off" || key === "on"))
      return show(key === "on" ? (it ? "Aperta" : "Open") : (it ? "Chiusa" : "Closed"), "");
    if (kind === "fan") {
      if (key === "on" && Number.isFinite(attrs.percentage) && attrs.percentage >= 0 && attrs.percentage <= 100)
        return show(number(String(attrs.percentage)), "%");
      if (["off/stopped", "stopped", "off"].includes(key)) return show(it ? "Ferma" : "Stopped", "");
      if (["low/low", "low"].includes(key)) return show(it ? "Bassa" : "Low", "");
      if (["high/high", "high"].includes(key)) return show(it ? "Alta" : "High", "");
    }
    const statuses = {
      open: ["Aperta", "Open"], closed: ["Chiusa", "Closed"], opening: ["In apertura", "Opening"],
      closing: ["In chiusura", "Closing"], on: ["Acceso", "On"], off: ["Spento", "Off"],
      auto: ["Auto", "Auto"], cool: ["Raffrescamento", "Cooling"], heat: ["Riscaldamento", "Heating"]
    };
    return show(Object.prototype.hasOwnProperty.call(statuses, key) ? statuses[key][it ? 0 : 1] : raw);
  }
  return Object.freeze({COLORS, ICONS, DOMAINS, uid, check, fits, place, empty, fromRooms, picks, reading});
})();

const shapes = {
  map:'M3 3h18v18H3z M12 3v8H3 M12 11h9 M9 11v10 M15 15h6',
  bed:'M3 18V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v11M2 19v-5q0-2 2-2h16q2 0 2 2v5H2M6 12V9h5v3m2 0V9h5v3M4 19v2m16-2v2',
  sofa:'M5 11V7q0-3 3-3h8q3 0 3 3v4M5 18q-3 0-3-3v-4a2 2 0 0 1 4 0v3h12v-3a2 2 0 0 1 4 0v4q0 3-3 3H5M5 18v2m14-2v2M12 5v8',
  bath:'M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-2ZM2 12h20M6 12V5a2 2 0 0 1 4 0M9 6h2M7 19l-1 2m11-2 1 2',
  kitchen:'M4 3v5q0 3 3 3t3-3V3M7 3v18M18 14h-4V9q0-4 4-6v18',
  office:'M4 4h16q1 0 1 1v10q0 1-1 1H4q-1 0-1-1V5q0-1 1-1M8 20h8M12 16v4',
  home:'M3 10 12 3l9 7v10H3zM9 20v-7h6v7',garage:'M2 10 12 3l10 7M4 10v11m16-11v11M7 19v-5h10v5M7 16h10M7 20h10',
  leaf:'M20 3C10 6 3 5 4 14a7 7 0 0 0 9 6c7-2 8-8 7-17M3 21 15 10',
  box:'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10M8 5l9 4v4',
  fan:'M13.5 10c6-11-8-10-4-1l1 2m3 2c11 6 10-8 1-4m-4 5c-6 11 8 10 4 1m-4-4c-11-6-10 8-1 4M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  temp:'M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0M12 9v9m-1-1h2',
  rh:'M12 3C9 8 5 11 5 15a7 7 0 1 0 14 0c0-4-4-7-7-12M9 15q0 2 2 3',
  abs:'M3 8q2-3 5 0t6 0 6 0M3 13q2-3 5 0t6 0 6 0M3 18q2-3 5 0t6 0 6 0',
  co2:'M2 8h9a3 3 0 1 0-3-3M2 12h16a3 3 0 1 0-3-3M4 16h9a3 3 0 1 1-3 3',
  cover:'M3 4h18v16H3zM3 8h18M3 12h18m-9 0v8',window:'M4 3h16v18H4zM12 3v18M4 12h16',
  power:'M12 2v9m-4-6a9 9 0 1 0 8 0',other:'M3 12h5l3-7 3 14 3-7h4',
  edit:'M4 16 16.5 3.5a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L8 20l-5 1zM14 6l4 4',
  check:'m4 12 5 5L20 6',plus:'M12 4v16M4 12h16',minus:'M4 12h16',x:'M5 5l14 14m0-14L5 19',
  undo:'M9 5 3 11l6 6M3 11h11a6 6 0 0 1 6 6v2',redo:'M15 5l6 6-6 6m6-6H10a6 6 0 0 0-6 6v2',
  trash:'M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15M10 10v7m4-7v7',
  up:'m5 15 7-7 7 7',down:'m5 9 7 7 7-7',right:'m9 5 7 7-7 7',left:'m15 5-7 7 7 7',
  save:'M4 4h13l3 3v13H4zM8 4v6h7V4M8 20v-6h8v6',
  move:'M12 2v20M2 12h20M9 5l3-3 3 3M5 15l-3-3 3-3m14 6 3-3-3-3m-4 10-3 3-3-3',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list:'M4 5h1m4 0h11M4 12h1m4 0h11M4 19h1m4 0h11',
  layers:'m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5',search:'M18 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M16 16l5 5',
  expand:'M4 10V4h6m4 0h6v6m0 4v6h-6M4 14v6h6',refresh:'M20 10a8 8 0 1 0-1 7M20 5v6h-6',
  download:'M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6',upload:'M12 15V3m-5 5 5-5 5 5M4 15v6h16v-6',
  info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-8v.1',warn:'M12 3 2 20h20zM12 9v4m0 3v.1',
  resize:'M5 19 19 5m-8 14 8-8m-2 8 2-2',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2'
};
const ico=(k,n=18)=>'<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(shapes[k]||shapes.other)+'"/></svg>';

// Decorative floor-plan symbols. Only static drawing instructions reach the SVG.
const planFurniture = (icon) => {
  const tint = n => n ? ' fill="currentColor" fill-opacity="'+n+'"' : '';
  const path = (d,n=0) => '<path d="'+d+'"'+tint(n)+'/>';
  const rect = (x,y,w,h,r=0,n=0) =>
    '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"'+tint(n)+'/>';
  const circle = (x,y,r,n=0) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'"'+tint(n)+'/>';
  const group = (t,s) => '<g transform="'+t+'">'+s+'</g>';
  const at = (x,y,a,s) => group('translate('+x+' '+y+') rotate('+a+')',s);
  const repeat = (count,fn) => Array.from({length:count},(_,i)=>fn(i)).join('');
  const fine = s => '<g stroke-width="1.15">'+s+'</g>';
  const plant = (x,y,scale=1) => group('translate('+x+' '+y+') scale('+scale+')',
    fine(circle(0,0,9,.07)) + repeat(6,i=>at(0,0,i*60,
      path(i%2 ? 'M0 -1Q-9 -8 0 -16Q9 -8 0 -1Z' : 'M0 -1Q-8 -7 0 -13Q8 -7 0 -1Z',i%2 ? .13 : .06))) +
    circle(0,0,1.9,.15));
  const chair = (x,y,a) => at(x,y,a, path('M-9 -5V5Q-9 10 0 10Q9 10 9 5V-5',.06) +
    path('M-10 -6Q0 -10 10 -6V-2Q0 -5 -10 -2Z',.13));
  const books = (x,y,a) => at(x,y,a,rect(-8,-5,16,10,1,.08)+fine(path('M-5 -5V5M-2 -2H4')));
  const crate = (x,y,w,h,a) => at(x,y,a, rect(0,0,w,h,1.4,.06)+rect(w/2-3,0,6,h,0,.1)+
    fine(path('M3 4H'+(w/2-6)+'M3 7H'+(w/2-7))));
  function draw() {
    switch (icon) {
      case 'bed':
        return fine(path('M34 59H22V117H122V59H110M26 64V113H118V64',.05)) +
          [5,116].map(x=>rect(x,16,23,23,2,.07)+circle(x+11.5,27.5,6.6,.08)+
            fine(circle(x+11.5,27.5,2.4,.15))).join('') +
          rect(32,5,80,7,2,.14)+rect(34,12,76,96,4,.06)+
          [39,74].map(x=>at(x,17,0,path('M3 0Q15 1.8 28 0Q32 -1 31 3Q30 8 31 15Q32 19 28 18Q15 16 3 18Q-1 19 0 15Q1 8 0 3Q-1 -1 3 0Z',.09)+
            fine(path('M1 1L4 4M30 17L27 14')))).join('')+
          path('M34 42Q63 44 91 40Q100 39 110 43V53Q96 49 81 51Q60 55 34 52Z',.08)+
          path('M34 80H110V97H34Z',.11)+fine(path('M34 84H110M34 93H110M41 54L39 66M104 52L101 58M45 107L48 102'));
      case 'sofa':
        return fine(path('M43 14H115V73M42 18H111V73',.05)+
            repeat(17,i=>path('M115 '+(17+3.3*i)+'h4')))+
          path('M9 10H38Q42 10 42 14V73H109Q113 73 113 77V105Q113 109 109 109H9Q5 109 5 105V14Q5 10 9 10Z',.07)+
          path('M13 18V97Q13 101 17 101H105M5 18H42M105 73V109M13 45H42M13 73H42V101M73 73V101')+
          path('M5 18H13V97Q13 101 17 101H105V109H9Q5 109 5 105Z',.09)+
          at(27,30,-12,rect(-8,-8,16,16,3,.11))+at(91,87,11,rect(-8,-8,16,16,3,.11))+
          rect(52,30,49,29,14.5,.1)+books(83,45,-8)+circle(65,44,4,.12)+
          plant(126,91,.94);
      case 'bath':
        return rect(6,7,87,44,5,.06)+rect(11,12,76,34,14,.06)+circle(23,29,2.5)+
          path('M6 27H15V31H6M56 8V50M67 8V50')+fine(path('M59 13V45M63 13V45'))+
          rect(101,7,36,53,2,.07)+rect(106,14,21,39,9,.06)+
          path('M137 31H123V35H137')+circle(114,33,2)+
          rect(7,73,11,32,3,.11)+path('M18 77L35 76A13 13 0 0 1 35 102L18 101Z',.06)+
          path('M24 89Q24 81 35 81A8 8 0 0 1 35 97Q24 97 24 89Z')+
          fine(rect(58,66,33,46,3,.07)+repeat(7,i=>path('M63 '+(71+6*i)+'h23')))+plant(119,88,1.13);
      case 'kitchen':
        return path('M6 6H138V37H37V111H6Z',.06)+path('M6 6L37 37M6 67H37M6 76H37M81 6V37')+
          rect(39,12,34,19,4,.09)+path('M53 7V18H58V7')+
          fine(circle(55,24,2.3)+repeat(5,i=>path('M'+(22+i*3)+' 14V28')))+
          rect(87,10,45,23,2,.07)+[97,122].map(x=>circle(x,21.5,7.2,.09)+fine(circle(x,21.5,3.8))).join('')+
          circle(109,16,2)+circle(109,26,2)+rect(52,52,84,29,3,.1)+
          fine(path('M56 76H132M32 46V58M32 86V100'))+circle(119,64,7,.07)+
          fine(circle(116,62,2)+circle(122,63,2)+circle(118,67,2))+
          [66,94,122].map(x=>chair(x,96,180)).join('');
      case 'office':
        return rect(7,7,93,42,3,.07)+rect(33,14,41,7,1.7,.15)+
          path('M47 21V25H60V21')+rect(36,32,35,11,2,.08)+
          fine(path('M40 36H67M44 39H63'))+rect(78,31,7,11,3.5,.12)+books(22,28,-8)+
          rect(36,55,36,31,9,.07)+rect(31,60,5,20,2,.12)+rect(72,60,5,20,2,.12)+
          path('M37 84Q54 91 71 84L73 91Q54 99 35 91Z',.13)+
          fine(path('M44 54L40 50M64 54L68 50M54 94V101M33 78L28 82M75 78L80 82'))+
          rect(110,7,27,73,2,.08)+path('M110 33H137M110 54H137')+
          fine(path('M115 11H136V17H115ZM115 17H136V22H115ZM116 24L135 27L135 31L116 28ZM115 59H136V66H115ZM115 66H136V71H115Z'))+
          plant(120,100,.94);
      case 'garage':
        return fine(path('M33 7H26V114H34M110 7H118V114H110M8 116H136M8 111H20M124 111H136'))+
          path('M45 24Q45 13 54 10Q72 5 90 10Q99 13 99 24L100 95Q100 107 92 109Q72 113 52 109Q44 107 44 95Z',.06)+
          path('M50 34Q72 25 94 34L89 48Q72 43 55 48ZM55 83Q72 87 89 83L94 97Q72 101 50 97Z',.14)+
          path('M49 42L54 53V79L49 89ZM95 42L90 53V79L95 89Z',.12)+
          path('M45 42L39 45V49L45 48M99 42L105 45V49L99 48M49 64H54M90 64H95')+
          fine(path('M50 19L60 15V11M94 19L84 15V11M52 29L54 22M92 29L90 22M46 102L58 105V109M98 102L86 105V109M63 105H81'))+
          rect(6,7,13,51,1.5,.1)+path('M6 24H19M6 41H19')+rect(125,69,13,32,2,.08)+fine(path('M128 74V96M132 74V96'));
      case 'leaf':
        return path('M7 8H137V113M7 13H132V113')+fine(repeat(10,i=>path('M'+(12+13*i)+' 8V13'))+
          repeat(8,i=>path('M132 '+(19+12*i)+'H137')))+
          rect(7,21,34,90,3,.06)+plant(24,38,.89)+plant(24,66,.78)+plant(24,94,.93)+
          circle(86,62,24,.08)+fine(circle(86,62,20))+circle(78,57,4,.1)+
          fine(path('M74 56Q69 57 74 59'))+books(92,69,19)+
          chair(69,32,-30)+chair(103,92,150)+plant(116,28,.76);
      case 'box':
        return rect(6,7,132,27,2,.06)+rect(109,34,29,80,2,.06)+
          path('M40 7V34M74 7V34M108 7V34M109 60H138M109 87H138')+
          rect(10,11,26,19,1,.09)+rect(44,11,26,19,1,.09)+rect(78,11,26,19,1,.09)+
          fine(path('M19 18H27V22H19ZM53 18H61V22H53ZM87 18H95V22H87Z'))+
          rect(113,39,21,17,1,.08)+rect(113,65,21,17,1,.08)+
          fine(path('M121 45V50M121 71V76M112 92H135M112 99H135M112 106H135'))+
          crate(10,43,41,29,0)+crate(10,77,41,33,0)+crate(65,53,32,35,12);
      case 'fan':
        return path('M38 40V26Q38 7 57 7H127V27H63Q58 27 58 32V40Z',.07)+
          path('M71 7V27M77 7V27M112 7V27M118 7V27M42 39H54')+
          rect(12,40,73,73,6,.06)+circle(48.5,76.5,30.5,.05)+circle(48.5,76.5,6,.1)+
          repeat(5,i=>at(48.5,76.5,i*72,path('M-3 -5C-18 -9 -12 -24 -2 -25Q6 -25 9 -21C1 -17 -2 -12 2 -6Z',.13)))+
          fine([19,78].map(x=>circle(x,47,1.4)+circle(x,106,1.4)).join(''))+
          rect(99,41,36,71,3,.08)+rect(105,48,24,14,1.5,.1)+
          path('M85 68H99M85 86H99')+circle(109,73,3)+circle(124,73,3)+
          fine(repeat(5,i=>path('M106 '+(86+i*4)+'H128')));
      case 'home':
      default:
        return rect(26,30,92,62,10,.06)+fine(rect(30,34,84,54,7))+
          chair(48,18,0)+chair(93,18,0)+chair(48,104,180)+chair(93,104,180)+
          chair(14,61,-90)+chair(130,61,90)+
          [44,100].map(x=>[46,76].map(y=>circle(x,y,9,.07)+fine(circle(x,y,5.5))).join('')).join('')+
          fine(path('M57 39V53M87 39V53M57 69V83M87 69V83'))+plant(72,61,.96);
    }
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 144 122" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+ draw() +'</svg>';
};

const M=MapModel, copy=x=>JSON.parse(JSON.stringify(x));
const esc=x=>String(x??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const byId=(a,id)=>a.find(x=>x.id===id);
const palette={teal:"#078376",blue:"#3979b8",amber:"#b4671f",rose:"#bd526c",violet:"#7755b8",slate:"#506582"};
const paint=t=>palette[t.color]||t.color;
const metrics=["temperature","humidity","co2","absolute"];
const names={temperature:["Temperatura","Temperature"],humidity:["Umidità","Humidity"],absolute:["Umidità assoluta","Absolute humidity"],co2:["CO₂","CO₂"]};
const units={temperature:"°C",humidity:"%",co2:"ppm",absolute:"g/m³"};
const roomIcons={bed:["Camera","Bedroom"],sofa:["Salotto","Living room"],bath:["Bagno","Bathroom"],kitchen:["Cucina","Kitchen"],office:["Studio","Office"],home:["Sala da pranzo","Dining room"],garage:["Garage","Garage"],leaf:["Terrazzo","Terrace"],box:["Ripostiglio","Storage"],fan:["Ventilazione","Ventilation"]};
const labelColor={teal:["Verde","Teal"],blue:["Blu","Blue"],amber:["Ambra","Amber"],rose:["Rosa","Rose"],violet:["Viola","Violet"],slate:["Ardesia","Slate"]};
const block=(tag,html,attr="")=>"<"+tag+" "+attr+">"+html+"</"+tag+">";
const attr=(key,value)=>` ${key}="${esc(value)}"`;
const clicker=(key,title,icon="",style="",data="",off=false)=>`<button type="button" class="${style}" data-cmd="${key}" ${data} ${off?"disabled":""} title="${esc(title)}" aria-label="${esc(title)}">${icon?ico(icon):""}${style.includes("icon-only")?"":"<span>"+esc(title)+"</span>"}</button>`;
const tag="scp-cartina-101";
class Cartina extends HTMLElement {
  constructor(){
    super();this.attachShadow({mode:"open"});
    this.isEN=false;this.editing=false;this.ready=false;this.mode=window.innerWidth<760?"list":"map";this.layer="*";
    this.history=[];this.future=[];this.chosen="";this.saving=false;this.token=0;this.notice="";
    this.root=this.shadowRoot;this.t=(it,en)=>this.isEN?en:it;this.query=sel=>this.root.querySelector(sel);
    for(const ev of ["input","change","click","keydown","pointerdown","pointermove","pointerup","pointercancel","lostpointercapture","submit"]){
      this.root.addEventListener(ev,e=>{
        e.stopPropagation();
        if(ev==="submit")return e.preventDefault();
        if(this.saving)return;
        if(ev==="click"){
          const b=e.target.closest("[data-cmd]"); if(b && !b.disabled && !this.drag)this.handle(b.dataset.cmd,b.dataset,b);
        } else if(ev==="change")this.change(e.target);
        else if(ev==="input")this.input(e.target);
        else if(ev==="keydown")this.keys(e);
        else if(ev==="pointerdown")this.startDrag(e);
        else if(ev==="pointermove")this.moving(e);
        else this.finishDrag(e,ev!=="pointerup");
      });
    }
    this.leave=e=>{if(this.dirty){e.preventDefault();e.returnValue="";}};
  }
  connectedCallback(){window.addEventListener("beforeunload",this.leave)}
  disconnectedCallback(){window.removeEventListener("beforeunload",this.leave);clearTimeout(this.watch);clearTimeout(this.noticeTimer);this.token++;this.drag=null}
  get dirty(){return this.editing&&JSON.stringify(this.plan)!==JSON.stringify(this.saved)}
  get rooms(){return this.panel?.data?.config?.rooms||[]}
  get floor(){return byId(this.plan.floors,this.layer)||this.plan.floors[0]}
  get tile(){return byId(this.floor.tiles,this.chosen)}
  get ha(){return this.panel?._hass||this.panel?.hass}
  get offline(){return Boolean(this.panel?.connectionError||this.ha?.connected===false)}
  get lang(){return this.isEN?"en":"it"}
  get states(){return this.ha?.states||{}}
  get summary(){return this.panel.data?.rooms||{}}
  async sync(panel){
    this.panel=panel;this.isEN=panel.tr?panel.tr("it","en")==="en":!!panel.english;
    this.toggleAttribute("dark",!!this.ha?.themes?.darkMode);
    if(!this.hasStarted){this.hasStarted=true;await this.load();return}
    if(this.ready)this.refreshReadings();
  }
  async load(){
    const n=++this.token;this.loadFailed=false;this.ready=false;this.dialogState="";this.render();
    try{
      const data=await this.ha.callWS({type:"smart_comfort_pro/map_get"});
      if(n!==this.token)return;
      if(!Number.isSafeInteger(data.revision)||data.revision<0||(data.layout!==null&&!M.check(data.layout)))throw Error();
      this.rev=data.revision;
      this.saved=data.layout||M.fromRooms(this.rooms);
      if(!this.rev && this.isEN)this.saved.floors.forEach((f,i)=>f.name=i?"Floor "+i:"Ground floor");
      if(!M.check(this.saved))throw Error();
      this.ready=true;this.layer="*";this.reset();
    }catch{if(n===this.token){this.loadFailed=true;this.render()}}
  }
  reset(){
    this.plan=copy(this.saved);this.editing=false;this.chosen="";this.sub="";
    this.history=[];this.future=[];this.conflict=false;this.error="";this.dialogState=null;
    this.repair();this.render();
  }
  repair(){
    if(!byId(this.plan.floors,this.layer)&&this.layer!=="*")this.layer=this.plan.floors[0].id;
    if(this.editing&&this.layer==="*")this.layer=this.plan.floors[0].id;
    if(!this.tile)this.chosen="";
  }
  async save(){
    const t=this.t;
    if(!this.editing||this.offline||this.conflict||this.saving)return;
    if(!M.check(this.plan))return this.flash(t("Controlla i nomi e le posizioni dei riquadri.","Check the names and positions of your tiles."),true);
    this.saving=true;this.error="";this.render();
    const snapshot=copy(this.plan), n=this.token;
    try{
      const out=await this.ha.callWS({type:"smart_comfort_pro/map_save",revision:this.rev,layout:snapshot});
      if(n!==this.token)return;
      if(out?.revision!==this.rev+1||!M.check(out.layout))throw Error();
      this.rev=out.revision;this.saved=copy(out.layout);this.saving=false;this.layer="*";this.reset();
      this.flash(t("Cartina salvata","Map saved"));
    }catch(e){
      if(n!==this.token)return;
      this.saving=false;this.conflict=e?.code==="map_conflict";
      this.error=this.conflict?t("La cartina è stata modificata altrove. Esporta la bozza prima di ricaricare.","The map has changed elsewhere. Export your draft before reloading."):t("Salvataggio non riuscito. La bozza è ancora qui.","Save failed. Your draft is still here.");
      this.render();
    }
  }
  mutate(fn,after,partial=false){
    if(!this.editing||this.saving)return false;
    const prev={plan:copy(this.plan),chosen:this.chosen,layer:this.layer};
    fn();
    if(!M.check(this.plan)){
      Object.assign(this,prev);if(!partial)this.render();this.flash(this.t("Verifica nomi, misure e spazi liberi.","Check names, sizes and free space."),true);return false;
    }
    if(JSON.stringify(prev.plan)!==JSON.stringify(this.plan)){this.history.push(prev);if(this.history.length>40)this.history.shift();this.future=[]}
    this.error=this.conflict?this.error:"";after?.();this.repair();
    if(partial)this.patchEditor();else this.render();
    return true;
  }
  // A blur may run between pointerdown and click. Keep the next button mounted.
  patchEditor(){
    const undo=this.query('[data-cmd="undo"]'),redo=this.query('[data-cmd="redo"]');
    if(undo)undo.disabled=!this.history.length;
    if(redo)redo.disabled=!this.future.length;
    for(const f of this.plan.floors){
      const nav=this.query('[data-cmd="floor"][data-key="'+f.id+'"]');
      if(nav){nav.querySelector("span").textContent=f.name;nav.title=f.name;nav.setAttribute("aria-label",f.name)}
    }
    const r=this.tile;
    if(!r)return;
    const node=this.query('[data-tile="'+r.id+'"]');
    if(!node)return;
    node.style.cssText=this.geometry(r);node.setAttribute("aria-label",r.name);
    const grid=node.closest(".board"),bottom=Math.max(...this.floor.tiles.map(x=>x.y+x.h));
    grid.style.setProperty("--rows",String(Math.max(12,Math.min(24,bottom+5))));
    if(this.drag&&this.drag.tile.id===r.id)this.drag.tile=r;
    if(!this.drag)node.innerHTML=node._mapContent=this.tileInner(r);
  }
  travel(from,to){
    if(!from.length)return;
    to.push({plan:copy(this.plan),chosen:this.chosen,layer:this.layer});
    Object.assign(this,from.pop());this.sub="";this.repair();this.render();
  }
  flash(message,bad=false){
    this.notice=message;let el=this.query("#toast");if(!el)return;
    el.textContent=message;el.hidden=false;el.classList.toggle("bad",bad);
    clearTimeout(this.noticeTimer);this.noticeTimer=setTimeout(()=>{this.notice="";el.hidden=true;},3000);
  }
  status(tile){
    const t=this.t,room=byId(this.rooms,tile.room),r=room&&this.summary[room.id];
    if(!tile.room)return {tone:"free",text:t("Riquadro libero","Free tile")};
    if(!room)return {tone:"neutral",text:t("Stanza scollegata","Room unlinked")};
    if(!r||this.offline)return {tone:"neutral",text:t("Dati non disponibili","No data")};
    const known=this.panel.roomResult?.(r);
    if(known&&["fault","neutral","good","alert"].includes(known.tone))return {tone:known.tone,text:known.label};
    const values=[r.humidity,r.co2,r.absolute].filter(x=>x&&!["not_configured","inactive","disabled","ignored"].includes(x.status));
    const met=values.filter(x=>x.status==="reached").length;
    if(r.blocks?.length||["fault","blocked","emergency"].includes(r.state))return {tone:"fault",text:t("Blocco","Blocked")};
    if(!values.length||values.some(x=>!["above","reached"].includes(x.status)))return {tone:"neutral",text:t("Dati incompleti","Incomplete data")};
    return met===values.length?{tone:"good",text:t("In obiettivo","On target")}:{tone:"alert",text:met+"/"+values.length+t(" raggiunti"," met")};
  }
  getReading(tile,s){
    const id=s.entity,logical=id.startsWith("metric."),k=id.split(".")[1];
    const linked=tile.room&&byId(this.rooms,tile.room);
    const r=linked?this.summary[tile.room]:null;
    let input=this.states[id],target=null,goal="";
    if(logical){
      const metric=r?.[k];
      const value=k==="temperature"?metric:metric?.value;
      if(k!=="temperature"&&Number.isFinite(metric?.target)&&!["not_configured","inactive","ignored","disabled"].includes(metric.status)){
        target=metric.target;goal=metric.status;
      }
      input={entity_id:id,state:Number.isFinite(value)?Number(value.toFixed(k==="co2"?0:k==="absolute"?2:1)):"unknown",attributes:{unit_of_measurement:units[k]}};
    }
    const label=s.label||(logical?this.t(...names[k]):input?.attributes?.friendly_name||id);
    const item=M.reading(this.offline?{entity_id:id,state:"unavailable"}:input||{entity_id:id,state:"unavailable"},this.lang);
    return {...item,label,target,goal,logical};
  }
  readingHTML(tile,s,detail=false){
    const r=this.getReading(tile,s),t=this.t;
    const full=esc(r.label+" · "+r.value+" "+r.unit+(r.target===null?"":" · "+t("Obiettivo","Goal")+" "+r.target.toLocaleString(this.lang)+" "+units[s.entity.split(".")[1]]));
    const target=detail&&r.target!==null?`<span class="target ${r.goal==="reached"?"good":""}">${t("Obiettivo","Goal")} ${esc(r.target.toLocaleString(this.lang))} ${esc(units[s.entity.split(".")[1]])}</span>`:"";
    return `<div class="reading ${r.missing?"missing":r.goal==="above"?"over":""}" title="${full}">${ico(r.kind,16)}<span class="cap">${esc(r.label)}</span><b>${esc(r.value)}${r.unit?` <small>${esc(r.unit)}</small>`:""}</b>${target}</div>`;
  }
  tileInner(tile,list=false){
    const t=this.t,editing=this.editing,a=this.status(tile);
    const compact=!list&&tile.h<6;
    const visible=list?tile.sensors.length:Math.max(1,Math.min(tile.sensors.length,Math.floor(((tile.h*36)-84)/25)));
    const extras=tile.sensors.length-visible;
    return `<div class="drawing">${planFurniture(tile.icon)}</div>
      <div class="tile-top" ${editing?'data-drag="move"':""}>
      <span class="symbol">${ico(tile.icon,20)}</span><div class="tile-heading"><strong>${esc(tile.name)}</strong>
      <span class="tag ${a.tone}"><i></i>${esc(a.text)}</span></div>
      ${editing?ico("move",17):ico("right",16)}</div>
      <div class="readings ${compact?"compact":""}">${tile.sensors.slice(0,visible).map(s=>this.readingHTML(tile,s,list)).join("")||`<div class="emptyhint">${t("Scegli gli indicatori","Choose readings")}</div>`}</div>
      ${extras>0?`<div class="extra">+${extras}</div>`:""}
      ${editing?`<span class="resizer" data-drag="size" title="${t("Ridimensiona","Resize")}">${ico("resize",17)}</span>`:""}`;
  }
  geometry(t){return `grid-area:${t.y+1} / ${t.x+1} / span ${t.h} / span ${t.w};--color:${paint(t)}`}
  board(floor){
    const t=this.t,list=!this.editing&&this.mode==="list";
    const bottom=Math.max(0,...floor.tiles.map(r=>r.y+r.h));
    const n=this.editing?Math.max(12,Math.min(24,bottom+5)):bottom;
    const full=this.plan.floors.length>1&&this.layer==="*";
    return `<section class="level">${full?`<h3>${ico("layers",18)}${esc(floor.name)}</h3>`:""}
      ${!floor.tiles.length?`<div class="empty">${ico("map",44)}<h3>${t("Componi la tua cartina","Design your map")}</h3>
      <p>${t("Scegli le stanze di Pro oppure crea riquadri con i sensori di Home Assistant.","Use rooms from Pro or add panels with Home Assistant sensors.")}</p>
      ${clicker("add",t("Aggiungi stanza","Add room"),"plus","primary",attr("data-floor",floor.id))}</div>`:
      `<div class="scroll"><div class="board ${list?"list":""} ${this.editing?"editable":""}" style="--rows:${n}" data-board="${floor.id}">${floor.tiles.map(r=>`<div class="tile ${r.id===this.chosen&&this.editing?"selected":""}" tabindex="0" role="button" aria-label="${esc(r.name)}" data-tile="${r.id}" data-cmd="pick" style="${this.geometry(r)}">${this.tileInner(r,list)}</div>`).join("")}</div></div>`}</section>`
  }
  refreshReadings(){
    if(!this.ready||this.drag||this.saving)return;
    const badge=this.query("#connection");
    const update=(el,html)=>{if(el&&el._mapContent!==html)el.innerHTML=el._mapContent=html};
    update(badge,this.connectionHTML());
    const save=this.query('[data-cmd="save"]');
    if(save)save.disabled=this.offline||this.conflict||this.saving;
    const shown=this.layer==="*"?this.plan.floors:[this.floor];
    update(this.query(".legend"),this.legendHTML(shown.flatMap(f=>f.tiles)));
    for(const r of this.plan.floors.flatMap(f=>f.tiles)){
      const el=this.query('[data-tile="'+r.id+'"]');
      if(el)update(el,this.tileInner(r,this.mode==="list"&&!this.editing));
    }
    if(this.dialogState==="detail"&&this.tile){
      update(this.query("#detail"),this.detailContent());
    }
    // Keep search result buttons stable during taps, including on touch screens.
    if(this.sub==="search"&&this.tile){
      for(const row of this.root.querySelectorAll('#found button[data-key]')){
        const x=this.getReading(this.tile,{entity:row.dataset.key});
        row.querySelector("b").textContent=x.value+" "+x.unit;
      }
    }
  }
  connectionHTML(){
    const t=this.t;
    if(this.offline)return `<span class="fault tag"><i></i>${t("Dati non aggiornati","Data out of date")}</span>`;
    const d=this.panel.data;
    const state=d.status==="emergency"?t("Emergenza","Emergency"):d.status==="fault"?t("Errore","Fault"):d.status==="blocked"?t("Controllo bloccato","Control blocked"):!d.enabled?t("Osservazione","Monitoring"):d.sleep?t("Riposo","Rest"):t("Controllo attivo","Control on");
    return `<span class="tag ${["blocked","emergency","fault"].includes(d.status)?"fault":!d.enabled||d.sleep?"neutral":"good"}"><i></i>${state}</span>`;
  }
  legendHTML(tiles){
    const t=this.t;
    const tags=[["good",t("In obiettivo","On target")],["alert",t("Fuori obiettivo","Off target")],["fault",t("Blocco","Blocked")],["neutral",t("Da verificare","Check status")]];
    const waitOnly=tiles.filter(tile=>this.status(tile).tone==="neutral")
      .every(tile=>!this.offline && byId(this.rooms,tile.room) && this.panel.compressorWait?.(this.summary[tile.room]));
    if(waitOnly) tags.find(([tone])=>tone==="neutral")[1]=t("Tempi di protezione","Protection timers");
    const tones=new Set(tiles.map(r=>this.status(r).tone));
    return tags.filter(([tone])=>tones.has(tone)).map(([tone,name])=>`<span class="tag ${tone}"><i></i>${name}</span>`).join("");
  }


  render(){
    const t=this.t,b=clicker,e=this.editing;
    const offsets=new Map([...this.root.querySelectorAll("[data-board]")].map(el=>[el.dataset.board,[el.parentNode.scrollLeft,el.parentNode.scrollTop]]));
    const oldSide=this.query("aside"),keep=oldSide?.dataset.ref===this.chosen+"-"+this.sub?oldSide.scrollTop:0;
    const busy=this.saving;
    const out=html=>{this.root.innerHTML="<style>"+mapCSS+"</style>"+html};
    if(!this.ready){
      out(`<div class="empty">${this.loadFailed?t("La cartina non è disponibile. Verifica di essere amministratore e riprova.","Map unavailable. Check your admin access and retry."):t("Caricamento cartina…","Loading map…")} ${this.loadFailed?b("reload",t("Riprova","Retry"),"refresh"):""}</div>`);return;
    }
    const floors=this.plan.floors,shown=this.layer==="*"?floors:[this.floor],tiles=shown.flatMap(f=>f.tiles);
    const total=tiles.reduce((v,t)=>v+t.sensors.length,0);
    const nav=(id,name)=>b("floor",name,id==="*"?"layers":"","flat"+(this.layer===id?" current":""),attr("data-key",id)+attr("aria-pressed",this.layer===id));
    const actions=e?`${b("undo",t("Annulla modifica","Undo"),"undo","icon-only","",!this.history.length)}${b("redo",t("Ripeti modifica","Redo"),"redo","icon-only","",!this.future.length)}${b("cancel",t("Annulla","Cancel"),"","flat")}${b("save",busy?t("Salvataggio…","Saving…"):t("Salva cartina","Save map"),"check","primary","",this.offline||this.conflict||busy)}`:`${b("edit",t("Modifica cartina","Edit map"),"edit","primary")}`;
    const toolbar=`<div class="tools">${e?`${b("levels",t("Gestisci piani","Manage floors"),"layers","flat")}${b("add",t("Aggiungi stanza","Add room"),"plus","soft")}`:`<div class="viewpick">${["map","list"].map((m,i)=>b(m,i?t("Elenco","List"):t("Pianta","Map"),m,"flat"+(this.mode===m?" current":""),attr("aria-pressed",this.mode===m))).join("")}</div>`}</div>`;
    out(`<div class="frame ${e?"edit":""}" ${busy?'inert':""}>
      <div class="headline"><div><div class="titleline"><h2>${e?t("Modifica cartina","Edit map"):t("Cartina della casa","Home map")}</h2><span id="connection">${this.connectionHTML()}</span></div>
        <div class="sub">${e?t("Trascina un riquadro dal titolo. Usa l’angolo per ridimensionarlo.","Drag the title to move a tile. Use the corner to resize it."):`${tiles.length} ${tiles.length===1?t("riquadro","tile"):t("riquadri","tiles")} <em>·</em> ${total} ${total===1?t("indicatore","reading"):t("indicatori","readings")}`}</div></div><div class="tools">${actions}</div></div>
      ${this.error?`<div class="error" role="alert">${esc(this.error)}${b("reload",t("Ricarica","Reload"),"refresh")}</div>`:""}
      <div class="bar"><div class="levels">${floors.length===1&&!e?`<div class="floor-name">${ico("layers")}${esc(this.floor.name)}</div>`:(e?"":nav("*",t("Tutta la casa","All floors")))+floors.map(f=>nav(f.id,f.name)).join("")}</div>${toolbar}</div>
      <div class="workspace"><div class="canvas">${shown.map(f=>this.board(f)).join("")}
      <footer><div class="legend">${this.legendHTML(tiles)}</div>
      ${e?`<div class="tools">${b("export",t("Esporta","Export"),"download","flat")}${b("import",t("Importa","Import"),"upload","flat")}<input type="file" id="source" accept=".json,application/json" hidden></div>`:`<span>${ico("info",15)}${t("Seleziona una stanza per i dettagli","Select a room for details")}</span>`}</footer>
      </div>${e?this.inspector():""}</div></div><div id="toast" role="status" hidden></div>${this.dialogState?this.modal():""}`);
    this.root.querySelectorAll("[data-board]").forEach(el=>{
      const [x,y]=offsets.get(el.dataset.board)||[0,0];
      el.parentNode.scrollLeft=x;el.parentNode.scrollTop=y;
    });
    if(this.query("aside"))this.query("aside").scrollTop=keep;
    if(this.dialogState){
      const dialog=this.query("dialog");
      dialog.showModal();
      dialog.oncancel=ev=>{ev.preventDefault();this.closeModal()};
    }
    if(this.sub==="search"&&this.query("#sensor-search"))this.searchResults("");
  }
  inspector(){
    const r=this.tile,t=this.t,b=clicker;
    const option=(v,text,selected)=>`<option value="${esc(v)}" ${v===selected?"selected":""}>${esc(text)}</option>`;
    const inputs=(code,text,value)=>`<label class="field">${text}<input data-field="${code}" maxlength="64" value="${esc(value)}"></label>`;
    let s="";
    if(!r){
      s=`<h3>${t("Le tue stanze","Your rooms")}</h3><p>${t("Inserisci una stanza di Smart Comfort Pro con i suoi dati e obiettivi.","Add a Smart Comfort Pro room with its readings and goals.")}</p>${this.roomChoices()}`;
    }else if(this.sub==="search"){
      s=`<div class="line">${b("back",t("Indietro","Back"),"left","flat")}<b>${r.sensors.length}/8</b></div><h3>${t("Aggiungi indicatori","Add readings")}</h3>
        <label class="search">${ico("search")}<input id="sensor-search" autocomplete="off" placeholder="${t("Cerca nome o entità","Find name or entity")}" aria-label="${t("Cerca sensore","Find sensor")}"></label><div id="found"></div>`;
    }else{
      const linked=byId(this.rooms,r.room);
      const sizes=[["w",t("Larghezza","Width"),6,24],["h",t("Altezza","Height"),4,24],["x","X",0,23],["y","Y",0,23]];
      s=`<div class="line"><h3>${t("Riquadro","Tile")}</h3>${b("close-side",t("Chiudi","Close"),"x","flat icon-only")}</div>
        <label class="field">${t("Stanza di Pro","Pro room")}<select data-field="room">
          ${option("",t("Nessuna · riquadro libero","None · custom tile"),r.room)}
          ${r.room&&!linked?option(r.room,t("Stanza scollegata","Room unlinked"),r.room):""}${this.rooms.map(room=>option(room.id,room.name,r.room)).join("")}</select></label>
        ${inputs("name",t("Titolo sulla cartina","Map title"),r.name)}
        <div class="caption">${t("Colore","Color")}</div>
        <div class="swatches">${M.COLORS.map(c=>`<button data-cmd="color" ${attr("data-key",c)} style="--swatch:${palette[c]}" aria-label="${t(...labelColor[c])}" title="${t(...labelColor[c])}" aria-pressed="${c===r.color}">${c===r.color?ico("check",16):""}</button>`).join("")}
        <label class="custom" title="${t("Colore personalizzato","Custom color")}"><input type="color" data-field="custom" aria-label="${t("Colore personalizzato","Custom color")}" value="${paint(r)}"></label></div>
        <div class="caption">${t("Icona e arredo","Icon and furniture")}</div>
        <div class="choices">${M.ICONS.map(k=>b("icon",t(...roomIcons[k]),k,"icon-only"+(r.icon===k?" soft":""),attr("data-key",k)+attr("aria-pressed",k===r.icon))).join("")}</div>
        <div class="sizes">${sizes.map(([k,l,min,max])=>`<label>${l}<input type="number" step="1" min="${min}" max="${max}" data-field="${k}" value="${r[k]}"></label>`).join("")}</div>
        ${this.plan.floors.length>1?`<label class="field">${t("Sposta al piano","Move to floor")}<select data-field="target">${this.plan.floors.map(f=>option(f.id,f.name,this.layer)).join("")}</select></label>`:""}
        <hr><div class="line"><h4>${t("Indicatori","Readings")} · ${r.sensors.length}/8</h4>${b("search",t("Aggiungi","Add"),"plus","flat","",r.sensors.length>=8)}</div>
        <div class="rows">${r.sensors.map((s,i)=>{
          const a=this.getReading(r,s),d=attr("data-i",i);
          return `<div class="row">${ico(a.kind,16)}<input data-field="label" ${d} aria-label="${t("Nome indicatore","Reading label")} ${i+1}" maxlength="64" value="${esc(s.label)}" placeholder="${esc(a.label)}" title="${esc(s.entity)}">
          ${b("up",t("Sposta sopra","Move up"),"up","flat icon-only",d,i===0)}${b("down",t("Sposta sotto","Move down"),"down","flat icon-only",d,i===r.sensors.length-1)}${b("remove",t("Rimuovi indicatore","Remove reading"),"x","flat icon-only",d)}</div>`
        }).join("")}</div>
        ${linked?b("picks",t("Ripristina indicatori della stanza","Reset room readings"),"refresh","flat wide"):""}
        <hr>${b("delete",t("Rimuovi dalla cartina","Remove from map"),"trash","flat danger wide")}`;
    }
    return `<aside data-ref="${esc(this.chosen+"-"+this.sub)}">${s}</aside>`;
  }
  roomChoices(){
    const t=this.t,b=clicker;
    const linked=new Set(this.plan.floors.flatMap(f=>f.tiles).map(x=>x.room));
    return `<div class="roomlist">${this.rooms.map((r,i)=>{
      const present=linked.has(r.id);
      return `<button data-cmd="new-room" data-i="${i}">${ico(M.fromRooms([r]).floors[0].tiles[0].icon)}<span>${esc(r.name)}<small>${present?t("Già presente · crea un’altra vista","Already shown · add another view"):M.picks(r).length+t(" indicatori"," readings")}</small></span>${ico("plus")}</button>`
    }).join("")||`<p>${t("Configura le stanze nella scheda Stanze di Pro.","Configure your rooms in the Rooms tab of Pro.")}</p>`}</div>
    ${b("all",t("Aggiungi le stanze mancanti","Add all missing rooms"),"grid","soft wide","",!this.rooms.some(r=>!linked.has(r.id)))}
    ${b("blank",t("Riquadro libero","Custom tile"),"plus","wide")}`;
  }
  searchResults(text){
    const t=this.t,tile=this.tile,el=this.query("#found");if(!tile||!el)return;
    const room=byId(this.rooms,tile.room),known=new Set(room?Object.values(room).flat().filter(v=>typeof v==="string"):[]);
    const query=text.trim().toLowerCase(),used=new Set(tile.sensors.map(r=>r.entity));
    const logical=room?metrics.map(k=>"metric."+k):[];
    const ids=Object.keys(this.states).filter(k=>M.DOMAINS.includes(k.split(".")[0])&&/^[a-z_]+\.[a-z0-9]+(?:_[a-z0-9]+)*$/.test(k)&&k.length<=255);
    const groups=[[t("Misure di Pro","Pro readings"),logical],[t("Nella stanza","In this room"),ids.filter(k=>known.has(k))],["Home Assistant",ids.filter(k=>!known.has(k))]];
    let count=0,capped=false;
    el.innerHTML=groups.map(([group,members])=>{
      let list="";
      for(const id of members){
        if(count>=65){capped=true;break}
        if(!id.startsWith("metric.")&&query&&!(id+" "+(this.states[id]?.attributes?.friendly_name||"")).toLowerCase().includes(query))continue;
        const x=this.getReading(tile,{entity:id});
        if(query&&!(id+" "+x.label).toLowerCase().includes(query))continue;
        const active=used.has(id);
        list+=`<button data-cmd="toggle" ${attr("data-key",id)} aria-pressed="${active}" ${!active&&used.size>=8?"disabled":""}>${ico(x.kind,16)}<span>${esc(x.label)}<small>${esc(id)}</small></span><b>${esc(x.value)} ${esc(x.unit)}</b>${ico(active?"check":"plus",15)}</button>`;count++;
      }
      return list?`<div class="caption">${group}</div><div class="roomlist">${list}</div>`:"";
    }).join("")+(capped?`<p>${t("Affina la ricerca per altri sensori.","Refine your search to see other sensors.")}</p>`:count?"":`<p>${t("Nessun sensore trovato","No matching sensors")}</p>`);
  }
  detailContent(){
    const t=this.t,r=this.tile,summary=this.summary[r.room],state=this.status(r);
    const wait=this.panel.compressorText?.(summary);
    const problems=summary?.blocks?.map(x=>this.panel.msg?this.panel.msg(x):x).filter(Boolean);
    return `<div class="line"><span class="tag ${state.tone}"><i></i>${esc(state.text)}</span>${r.room?esc(byId(this.rooms,r.room)?.name||""):""}</div>
    ${wait?`<p>${esc(wait)}</p>`:problems?.length?`<p class="error">${esc(problems.join(" · "))}</p>`:""}
    <div class="detailData">${r.sensors.map(s=>this.readingHTML(r,s,true)).join("")||t("Nessun indicatore","No readings")}</div>`;
  }
  modal(){
    const t=this.t,b=clicker,kind=this.dialogState;
    let heading="",content="",bottom="";
    if(kind==="add"){heading=t("Aggiungi stanza","Add room");content=this.roomChoices()}
    if(kind==="detail"){
      heading=this.tile?.name||"";content=`<div id="detail">${this.detailContent()}</div>`;
      bottom=b("edit-one",t("Personalizza riquadro","Customize tile"),"edit","soft");
    }
    if(kind==="levels"){
      heading=t("Gestisci piani","Manage floors");
      content=`<div class="rows">${this.plan.floors.map((f,i)=>{
        const id=attr("data-key",f.id);
        return `<div class="row levelrow">${ico("layers")}<input type="text" data-field="level" ${id} value="${esc(f.name)}" aria-label="${t("Nome piano","Floor name")} ${i+1}" maxlength="64">
        ${b("level-up",t("Sposta sopra","Move up"),"up","flat icon-only",id,!i)}${b("level-down",t("Sposta sotto","Move down"),"down","flat icon-only",id,i===this.plan.floors.length-1)}${b("del-level",t("Elimina piano","Remove floor"),"trash","flat icon-only",id,this.plan.floors.length===1)}</div>`
      }).join("")}</div>`;
      bottom=b("new-level",t("Aggiungi piano","Add floor"),"plus","soft","",this.plan.floors.length>=12)+b("close",t("Fine","Done"),"check","primary");
    }
    if(kind==="confirm"){
      heading=this.question.title;content=`<p>${esc(this.question.text)}</p>`;
      bottom=b("close",t("Annulla","Cancel"),"","flat")+b("confirmed",this.question.yes,"","primary");
    }
    return `<dialog aria-labelledby="modal-heading"><div class="line"><h3 id="modal-heading">${esc(heading)}</h3>${b("close",t("Chiudi","Close"),"x","flat icon-only")}</div>${content}<div class="bottom">${bottom}</div></dialog>`
  }
  ask(title,text,yes,fn){this.question={title,text,yes,fn};this.dialogState="confirm";this.render()}
  closeModal(){this.dialogState="";if(!this.editing){this.chosen="";this.layer=this.priorLayer||this.layer;this.priorLayer=""}this.render()}


  edit(id){
    this.editing=true;this.dialogState="";this.priorLayer="";this.layer=id||this.floor.id;this.chosen="";this.sub="";
  }
  handle(action,d={},button){
    if(!this.ready){if(action==="reload")return this.load();return}
    const t=this.t,r=this.tile,i=Number(d.i),p=this.floor,floors=this.plan.floors;
    const find=key=>byId(floors,key);
    if(!this.editing&&!["floor","list","map","pick","edit","edit-one","close","reload","add","confirmed"].includes(action))return;
    switch(action){
      case "reload":
        if(this.dirty)return this.ask(t("Ricaricare la cartina?","Reload map?"),t("Perderai le modifiche locali non salvate.","Unsaved changes will be lost."),t("Ricarica","Reload"),()=>this.load());
        return this.load();
      case "list":case "map":this.mode=action;break;
      case "pick":{
        const f=floors.find(x=>byId(x.tiles,d.tile));if(!f)return;
        if(!this.editing){this.dialogState="detail";this.priorLayer=this.layer}
        this.layer=f.id;this.chosen=d.tile;this.sub="";this.render();if(this.editing)this.focusInspector();return;
      }
      case "floor":this.layer=d.key;this.chosen="";this.sub="";break;
      case "edit":this.edit();break;
      case "edit-one":this.edit(p.id);this.chosen=r.id;this.render();this.focusInspector();return;
      case "close":return this.closeModal();
      case "close-side":this.chosen="";this.sub="";break;
      case "cancel":
        if(this.dirty)return this.ask(t("Scartare le modifiche?","Discard changes?"),t("Le stanze di Pro restano invariate.","Your rooms in Pro will stay unchanged."),t("Scarta","Discard"),()=>this.reset());
        return this.reset();
      case "save":return this.save();
      case "confirmed":this.dialogState="";return this.question.fn();
      case "undo":return this.travel(this.history,this.future);
      case "redo":return this.travel(this.future,this.history);
      case "levels":this.dialogState="levels";break;
      case "new-level":{
        if(floors.length>=12)return;
        const id=M.uid();return this.mutate(()=>floors.push({id,name:t("Piano ","Floor ")+floors.length,tiles:[]}),()=>{this.layer=id;this.chosen="";this.sub=""});
      }
      case "del-level":
        if(floors.length===1)return;
        return this.ask(t("Rimuovere il piano?","Remove floor?"),t("Scompariranno solo i suoi riquadri. Le stanze di Pro restano configurate.","Only tiles will disappear. Rooms in Pro will stay configured."),t("Rimuovi","Remove"),()=>this.mutate(()=>floors.splice(floors.indexOf(find(d.key)),1)));
      case "level-up":case "level-down":{
        const n=floors.indexOf(find(d.key));return this.swap(floors,n,action==="level-up"?-1:1);
      }
      case "add":
        if(!this.editing)this.edit(d.floor);
        this.dialogState="add";break;
      case "all":{
        const used=new Set(floors.flatMap(f=>f.tiles).map(x=>x.room));
        const add=this.rooms.filter(x=>!used.has(x.id));
        if(!add.length)return;
        this.dialogState="";
        let count=0;
        this.mutate(()=>{
          let dest=p;
          for(const room of add){
            let space=M.place(dest.tiles,12,6)||M.place(dest.tiles,8,6)||M.place(dest.tiles,6,4);
            if(!space||dest.tiles.length>=24){
              if(floors.length>=12)break;
              dest={name:t("Piano ","Floor ")+floors.length,id:M.uid(),tiles:[]};
              floors.push(dest);space=M.place([],12,6);
            }
            dest.tiles.push({...this.newTile(room),...space});count++;
          }
        },()=>{this.chosen="";this.sub=""});
        return this.flash(count+t(" stanze inserite"," rooms added")+(count<add.length?t(" · Spazio esaurito"," · Map full"):""));
      }
      case "blank":case "new-room":{
        const space=M.place(p.tiles,8,7)||M.place(p.tiles,8,6)||M.place(p.tiles,6,4);
        if(!space||p.tiles.length>=24){this.dialogState="";this.render();return this.flash(t("Piano pieno. Crea un altro piano o riduci i riquadri.","Floor full. Add a floor or shrink the tiles."),true)}
        const tile={...this.newTile(action==="blank"?null:this.rooms[i]),...space};
        this.dialogState="";
        this.mutate(()=>p.tiles.push(tile),()=>{this.chosen=tile.id;this.sub=""});
        this.query('[data-tile="'+tile.id+'"]')?.scrollIntoView({block:"nearest",inline:"nearest"});this.focusInspector();return;
      }
      case "icon":case "color":return this.mutate(()=>r[action]=d.key);
      case "delete":return this.ask(t("Rimuovere il riquadro?","Remove this tile?"),t("La stanza e i dispositivi rimangono in Pro.","The room and its devices stay in Pro."),t("Rimuovi","Remove"),()=>this.mutate(()=>p.tiles.splice(p.tiles.indexOf(r),1)));
      case "up":case "down":return this.swap(r.sensors,i,action==="up"?-1:1);
      case "remove":return this.mutate(()=>r.sensors.splice(i,1));
      case "picks":return this.ask(t("Ripristinare gli indicatori?","Reset readings?"),t("Verranno sostituiti solo gli indicatori di questo riquadro.","Only the readings of this tile will be replaced."),t("Ripristina","Reset"),()=>this.mutate(()=>r.sensors=M.picks(byId(this.rooms,r.room))));
      case "back":this.sub="";break;
      case "search":this.sub="search";this.render();this.query("aside").scrollTop=0;this.query("#sensor-search").focus();return;
      case "toggle":{
        const val=this.query("#sensor-search").value,scroll=this.query("aside").scrollTop;
        const pos=r.sensors.findIndex(x=>x.entity===d.key);
        if(pos<0&&r.sensors.length>=8)return;
        this.mutate(()=>{if(pos<0)r.sensors.push({entity:d.key,label:""});else r.sensors.splice(pos,1)});
        this.query("#sensor-search").value=val;this.searchResults(val);this.query("aside").scrollTop=scroll;return;
      }
      case "export":{
        const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(this.plan,null,2)],{type:"application/json"}));
        a.download="smart-comfort-cartina.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);return;
      }
      case "import":this.query("#source").click();return;
      default:return;
    }
    this.render();
  }
  newTile(room){
    const t=this.t;
    const tile=room?M.fromRooms([room]).floors[0].tiles[0]:{id:M.uid(),room:"",name:t("Nuovo riquadro","New tile"),sensors:[],icon:"home"};
    return {...tile,color:M.COLORS[this.floor.tiles.length%M.COLORS.length]};
  }
  focusInspector(){if(this.clientWidth<920)this.query("aside")?.scrollIntoView({block:"nearest"})}
  swap(items,i,dir){
    if(i<0||i+dir<0||i+dir>=items.length)return;
    this.mutate(()=>{[items[i],items[i+dir]]=[items[i+dir],items[i]]});
  }
  input(el){if(el.id==="sensor-search")this.searchResults(el.value)}
  async change(el){
    const t=this.t,r=this.tile,field=el.dataset.field,v=el.value.trim();
    if(!this.editing)return;
    if(el.id==="source"){
      const file=el.files?.[0];el.value="";if(!file)return;
      try{
        if(file.size>2e6)throw Error();
        const layout=JSON.parse(await file.text());if(!M.check(layout))throw Error();
        if(!this.editing||this.saving||!this.isConnected)return;
        this.ask(t("Importare questa cartina?","Import this map?"),layout.floors.length+t(" piani. La bozza sarà sostituita. Salva per confermare."," floors. This will replace your draft. Save to confirm."),t("Importa","Import"),()=>this.mutate(()=>{this.plan=layout;this.chosen="";this.layer=this.plan.floors[0].id}));
      }catch{this.flash(t("File non valido. La cartina è invariata.","Invalid file. Map unchanged."),true)}
      return;
    }
    const assign=(obj,key,value)=>{
      const prior=obj[key],ok=this.mutate(()=>obj[key]=value,null,true);
      el.value=ok?value:prior;return ok;
    };
    if(field==="level")return assign(byId(this.plan.floors,el.dataset.key),"name",v);
    if(!r)return;
    if(field==="label")return assign(r.sensors[Number(el.dataset.i)],"label",v);
    if(field==="custom")return this.mutate(()=>r.color=v);
    if(field==="name")return assign(r,"name",v);
    if(field==="room"){
      if(r.room===v)return;
      const linked=byId(this.rooms,v);
      const replace=()=>this.mutate(()=>{const sample=this.newTile(linked);r.room=v;r.sensors=sample.sensors;if(linked){r.icon=sample.icon;r.name=sample.name}});
      if(!r.sensors.length)return replace();
      return this.ask(t("Cambiare la stanza associata?","Change linked room?"),t("Gli indicatori del riquadro saranno sostituiti. Le impostazioni di Pro non cambiano.","This replaces the readings on the tile, keeping Pro settings unchanged."),t("Cambia","Change"),replace);
    }
    if(field==="target"){
      const f=byId(this.plan.floors,v),p=this.floor;
      if(f===p||!f)return;
      const space=M.place(f.tiles,r.w,r.h);
      if(!space||f.tiles.length>=24){el.value=p.id;return this.flash(t("Spazio insufficiente sul piano selezionato.","Not enough free space on the selected floor."),true)}
      return this.mutate(()=>{p.tiles.splice(p.tiles.indexOf(r),1);f.tiles.push({...r,...space});this.layer=f.id});
    }
    if(["x","y","w","h"].includes(field)){
      const rect={...r,[field]:el.valueAsNumber};
      if(!this.canFit(rect)){el.value=r[field];return this.occupied()}
      assign(r,field,rect[field]);
    }
  }
  occupied(){this.flash(this.t("Posizione occupata o fuori dalla griglia.","Position occupied or outside the grid."),true)}
  canFit(rect){return M.fits(this.floor.tiles,rect,rect.id)}
  keys(e){
    if(e.key==="Enter"&&e.target.matches("input")&&e.target.id!=="sensor-search"){e.preventDefault();e.target.blur();return}
    if(e.target.matches("input,select,textarea")||this.dialogState)return;
    if(this.editing&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="z"){e.preventDefault();return this.handle(e.shiftKey?"redo":"undo",{})}
    const node=e.target.closest("[data-tile]");if(!node)return;
    if(e.key==="Enter"||e.key===" "){e.preventDefault();return this.handle("pick",node.dataset)}
    if(!this.editing)return;
    const step={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(!step)return;
    e.preventDefault();const r=byId(this.floor.tiles,node.dataset.tile),rect={...r};
    rect[e.shiftKey?"w":"x"]+=step[0];rect[e.shiftKey?"h":"y"]+=step[1];
    if(!this.canFit(rect))return this.occupied();
    this.mutate(()=>Object.assign(r,rect),()=>this.chosen=r.id);
    this.query('[data-tile="'+r.id+'"]').focus({preventScroll:true});
  }
  startDrag(e){
    const grip=e.target.closest("[data-drag]");if(!this.editing||!grip||e.button!==0||this.drag)return;
    const el=grip.closest("[data-tile]"),grid=el.closest(".board"),tile=byId(this.floor.tiles,el.dataset.tile);
    const css=getComputedStyle(grid),column=parseFloat(css.gridTemplateColumns)+parseFloat(css.columnGap),row=parseFloat(css.gridTemplateRows)+parseFloat(css.rowGap);
    if(!(column>0&&row>0))return;
    this.drag={el,tile,grid,mode:grip.dataset.drag,x:e.clientX,y:e.clientY,column,row,id:e.pointerId};
    el.setPointerCapture(e.pointerId);
  }
  moving(e){
    const a=this.drag;if(!a||e.pointerId!==a.id)return;
    const dx=Math.round((e.clientX-a.x)/a.column),dy=Math.round((e.clientY-a.y)/a.row);
    if(!dx&&!dy&&!a.rect)return;
    const rect={...a.tile};
    if(a.mode==="size"){rect.w=Math.max(6,Math.min(24-rect.x,rect.w+dx));rect.h=Math.max(4,Math.min(24-rect.y,rect.h+dy))}
    else{rect.x=Math.max(0,Math.min(24-rect.w,rect.x+dx));rect.y=Math.max(0,Math.min(24-rect.h,rect.y+dy))}
    a.rect=rect;a.el.classList.add("dragged");a.el.classList.toggle("collision",!this.canFit(rect));
    a.grid.style.setProperty("--rows","24");a.el.style.cssText=this.geometry(rect);
  }
  finishDrag(e,cancel){
    const a=this.drag;if(!a||e.pointerId!==a.id)return;
    this.drag=null;
    if(!a.rect)return;
    if(cancel||!this.canFit(a.rect)){this.render();if(!cancel)this.occupied();return}
    this.mutate(()=>Object.assign(a.tile,a.rect),()=>{this.chosen=a.tile.id;this.sub=""});
  }
}
if(!customElements.get(tag))customElements.define(tag,Cartina);


})();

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
    gust_measured:["Sensore principale","Primary sensor"],
    gust_alternate:["Fonte alternativa","Backup source"],
    gust_missing:["Dato mancante","Reading missing"],
    gust_unassigned:["Sensore non configurato","No sensor configured"],
    gust_supplemental:["Raffiche sconosciute, verifica con allarme indipendente","Gusts unknown, independent alarm check"],
    summerstate_disabled:["Disattivato","Disabled"],
    summerstate_standby:["In attesa","Standby"],
    summerstate_blocked:["Bloccato","Blocked"],
    summerstate_wait_off:["Attesa spegnimento","Waiting for shutdown"],
    summerstate_ventilating:["Ricambio proposto","Ventilation proposed"],
    summerstate_wait_closed:["Attesa chiusura","Waiting for closure"],
    summerstate_cooling:["Raffrescamento richiesto","Cooling requested"],
    summerstate_ready:["Pronto","Ready"],
    summerwhy_disabled:["Coordinamento disattivato nelle impostazioni","Coordination disabled in settings"],
    summerwhy_not_summer:["Stagione diversa dall’estate","Outside the summer season"],
    summerwhy_no_zones:["Seleziona almeno una stanza con finestre motorizzate","Select at least one room with motorized windows"],
    summerwhy_inactive:["Modalità o consenso estivo disattivato","Summer mode or permission is off"],
    summerwhy_conditions_unknown:["Segnali estivi incompleti","Missing summer signals"],
    summerwhy_manual_priority:["Priorità manuale attiva o da verificare","Manual override active or unconfirmed"],
    summerwhy_vacation:["Modalità vacanza attiva","Vacation mode is on"],
    summerwhy_rest:["Riposo o pausa della stanza","Room resting or paused"],
    summerwhy_safety:["Verifica protezioni e blocchi delle stanze","Check room safeguards and interlocks"],
    summerwhy_climate_unconfirmed:["Stato o impostazioni del climatizzatore da verificare","Check air conditioner status and settings"],
    summerwhy_wait_climate_off:["È necessario confermare lo spegnimento dei climatizzatori","Waiting for both air conditioners to report off"],
    summerwhy_ventilation:["Priorità al ricambio d’aria","Ventilation takes priority"],
    summerwhy_no_consent:["Manca il consenso al raffrescamento","Cooling permission missing"],
    summerwhy_floor_active:["Impianto a pavimento attivo","Floor system active"],
    summerwhy_windows_open:["Finestre o contatti ancora da verificare","Waiting for windows and contacts to confirm closure"],
    summerwhy_cooldown:["Intervallo minimo tra comandi","Minimum time between commands"],
    summerwhy_cool_request:["Richiesta di raffrescamento per le zone configurate","Cooling requested for configured zones"],
    summerwhy_at_target:["Temperature impostate confermate","Temperature settings confirmed"],
    monitoring_only:["Solo monitoraggio","Monitoring only"], no_sensors:["Collega un sensore per iniziare","Link a sensor to get started"],
    no_actuator:["Nessun dispositivo di controllo collegato","No control device linked"],
    relative_humidity:["Umidità relativa","Relative humidity"], ventilation_requested:["Richiesta di ricambio","Ventilation requested"],
    thermal_data_missing:["Dati insufficienti per il limite termico","Insufficient data for the temperature limit"],
    room_conflict:["Un altro controllo della stanza è attivo o non disponibile","Another room controller is active or unavailable"],
    preset_unavailable:["Profilo del ventilatore non confermato. Verifica alimentazione e riscontro.","Fan preset unconfirmed. Check power and feedback."],
    fan_recovery:["Riscontro del ventilatore in ritardo. Dopo tre tentativi verifica l’unità e usa Ricontrolla i blocchi.","Fan feedback is overdue. After three attempts, check the unit and use Recheck blocks."],
    tank_idle:["In attesa del prossimo ciclo","Waiting for the next cycle"],
    tank_monitoring:["Misura in corso per un’ora","Measuring performance over one hour"],
    tank_normal:["Obiettivo raggiunto o umidità in calo","Target met or humidity falling"],
    tank_low_yield:["Resa ridotta. Verifica il serbatoio e il flusso d’aria. Il livello dell’acqua resta da confermare.","Low performance. Check the tank and airflow. The water level is unconfirmed."],
    tank_sensor_unavailable:["Verifica i sensori e il riscontro del deumidificatore.","Check sensors and dehumidifier feedback."],
    tank_manual_full:["Serbatoio segnalato pieno","Tank reported full"],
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
      if(this.isConnected && this.page==="map" && !this._mapTimer){
        this._mapTimer=setTimeout(()=>{
          this._mapTimer=null;
          const map=this.shadowRoot.querySelector("scp-cartina-101");
          if(this.isConnected && map && this.data && map._accessId===this._hass?.user?.id)
              map.sync(this);
        },800);
      }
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
    disconnectedCallback(){clearTimeout(this._mapTimer);this._mapTimer=null;clearInterval(this.interval); this.request++; this.busy=false; this.dialogState=null;}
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
      const scpMap=this.shadowRoot.querySelector("scp-cartina-101");
      if(scpMap && this.page==="map" && this.data && !this.dialogState && !this.editor &&
         scpMap._accessId===this._hass?.user?.id && scpMap._renderLang===this._hass?.language) {
        scpMap.sync(this);
        const badge=this.shadowRoot.querySelector(".brand .badge, header .badge");
        if(badge){
          const d=this.data, blocked=["blocked","emergency","fault"].includes(d.status);
          const offline=this.connectionError||this._hass?.connected===false;
          badge.textContent=offline?this.tr("Dati non aggiornati","Data out of date"):
              blocked?this.msg(d.status):!d.enabled?this.tr("Osservazione","Monitoring"):
              d.sleep?this.tr("Riposo","Rest"):this.tr("Controllo attivo","Control on");
          badge.className="badge "+(offline||blocked?"fault":d.sleep||!d.enabled?"neutral":"good");
        }
        return;
      }
      const t=this.tr.bind(this), b=this.button.bind(this), d=this.data;
      const previous=this.shadowRoot.activeElement?.dataset;
      const tabs=[["rooms",t("Stanze","Rooms"),"home-outline"],["map",t("Cartina","Map"),"floor-plan"],["settings",t("Impostazioni","Settings"),"tune-variant"],["status",t("Diagnostica","Diagnostics"),"shield-check-outline"],["info",t("Info","About"),"information-outline"]];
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
        :this.editor ? this.form() : this.page==="map"?'<scp-cartina-101></scp-cartina-101>':this.page==="info"?this.info():this.page==="status"?this.diagnostics():this.overview();
      this.shadowRoot.innerHTML=`<style>${CSS}</style>${top}<main class="wrap">${preview}${errors}${feedback}${this.busy?`<p class="notice neutral" role="status">${t("Operazione in corso…","Processing…")}</p>`:""}${body}</main><dialog aria-labelledby="dialog-title"></dialog>`;
      const scpNewMap=this.shadowRoot.querySelector("scp-cartina-101");
      if(scpNewMap){
        scpNewMap._accessId=this._hass?.user?.id;
        scpNewMap._renderLang=this._hass?.language;
        scpNewMap.sync(this);
      }
      if(previous?.action) {
        const button=Array.from(this.shadowRoot.querySelectorAll("button[data-action]")).find(n=>n.dataset.action===previous.action && n.dataset.key===previous.key);
        if(button)button.focus({preventScroll:true});
      } else if(previous?.field && ["control_mode","presence_mode"].includes(previous.field)) {
        this.shadowRoot.getElementById("field-"+previous.field)?.focus({preventScroll:true});
      }
    }
    handoffNotice() {
      const d=this.data;
      if(!d?.config?.global?.handoff_switch||d.legacy_observing!==true||d.blocks?.includes("legacy_conflict"))return "";
      return `<aside class="notice">${this.tr("Smart Comfort originale è in sola osservazione. Il suo interruttore di controllo è spento.",
        "Original Smart Comfort is monitoring only. Its control switch is off.")}</aside>`;
    }
    blockers(blocks) {
      if(!Array.isArray(blocks)||!blocks.length) return "";
      const describe=m=>m==="legacy_conflict"&&this.data?.config?.global?.handoff_switch?
        this.tr("Conflitto con Smart Comfort originale. Pro resta in osservazione. L’interruttore dell’originale deve essere spento e la sua modalità di osservazione deve risultare confermata.",
                "Conflict with the original Smart Comfort. Pro stays in observation mode. The original controller’s switch must be off and its observation mode must be confirmed."):this.msg(m);
      return `<aside class="notice alert"><strong>${this.tr("Verifiche richieste","Checks needed")}</strong>${blocks.map(m=>`<p>${esc(describe(m))}</p>`).join("")}</aside>`;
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
        <div class="section">${this.blockers(d.blocks)}${d.enabled ? "" : this.handoffNotice()}</div>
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
    compressorWait(r) {
      // Only a single, recognised duration limit may use the waiting treatment.
      const d=this.data;
      if(!d || this.connectionError || this.hass?.connected===false || d.blocks?.length ||
         ["fault","blocked","emergency"].includes(d.status) ||
         ["fault","blocked","emergency"].includes(r?.state) || r?.blocks?.length ||
         !Array.isArray(r?.waits) || r.waits.length!==1) return "";
      const code=r.waits[0];
      return code==="minimum_off" || code==="minimum_on" ? code : "";
    }
    compressorText(r) {
      const code=this.compressorWait(r);
      if(!code) return "";
      const base=this.msg(code), n=r.wait_minutes;
      return this.data.enabled && !this.data.sleep && Number.isInteger(n) && n>0
        ? base+this.tr(" · circa "," · about ")+n+" min" : base;
    }
    roomNotice(r) {
      const code=this.compressorWait(r);
      if(!code) return this.blockers(r?.blocks);
      const off=code==="minimum_off";
      const note=off?this.tr("La pausa protegge il compressore. Al termine Pro verifica di nuovo se serve deumidificare.",
        "The pause protects the compressor. Pro checks humidity demand again when the pause ends."):
        this.tr("Il deumidificatore sta completando il ciclo minimo. Le protezioni restano attive.",
        "The dehumidifier is completing its minimum run time. Safety checks remain active.");
      return `<aside class="notice"><strong>${esc(this.compressorText(r))}</strong><p>${note}</p></aside>`;
    }
    feedbackNotices(room) {
      if(!Array.isArray(room?.feedback_notices)) return "";
      const t=this.tr.bind(this);
      const value=(v,kind)=>{
        if(validNumber(v)) return this.number(v,2)+(kind==="cover"?" %":kind==="ac_cool"?" °C":"");
        if(typeof v==="boolean") return v?t("acceso","on"):t("spento","off");
        return typeof v==="string" && v.trim()?v:t("non disponibile","unavailable");
      };
      const lines=room.feedback_notices.filter(n=>typeof n?.entity==="string" && n.entity).map(n=>
        `<div><strong>${esc(this.entityName(n.entity))}</strong><br>${t("Richiesto","Requested")} ${esc(value(n.requested,n.kind))} · ${t("Rilevato","Reported")} ${esc(value(n.observed,n.kind))}</div>`);
      if(!lines.length) return "";
      return `<aside class="notice alert" style="overflow-wrap:anywhere">
        ${t("Conferma mancante","Missing confirmation")}
        ${lines.join("")}
        <small>${t("Gli altri dispositivi possono proseguire se le protezioni lo consentono.","Other devices can continue when safety checks allow.")}</small>
      </aside>`;
    }
    roomResult(r={}) {
      const metrics=[r.humidity,r.absolute,r.co2].filter(v=>v && !["not_configured","disabled","ignored","inactive"].includes(v.status));
      const reached=metrics.filter(v=>v.status==="reached").length;
      const lost=!metrics.length || metrics.some(v=>!["reached","above"].includes(v.status));
      const blocked=r.blocks?.length || ["emergency","fault","blocked"].includes(r.state);
      const success=!lost && reached===metrics.length;
      const timer=this.compressorWait(r);
      if(timer) return {success,reached,active:metrics.length,tone:"neutral",
        label:timer==="minimum_off"?this.tr("In attesa","Waiting"):this.tr("Ciclo minimo","Minimum run")};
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
      const detail=this.compressorText(r) || (r.blocks?.length ? r.blocks.map(m=>this.msg(m)).join(" · ") : reason);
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
        ${this.feedbackNotices(r)}
        ${r.tank_diagnostic==="low_yield"?`<p class="notice alert">${esc(this.msg("tank_low_yield"))}</p>`:""}
        ${room.window_type==="manual_unmonitored"?`<div class="manual">
          <small>${t("Finestra manuale","Manual window")} · ${r.window_active===true?t("aperta","open"):r.window_active===false?t("chiusa","closed"):t("da verificare","unconfirmed")}</small>
          <div class="row">${b("window_open",t("È aperta","It is open"),{key:room.id,disabled:this.connectionError})}${b("window_closed",t("È chiusa","It is closed"),{key:room.id,disabled:this.connectionError})}</div>
          <small>${t("Conferma facoltativa, senza motore.","Optional confirmation. No motor control.")}</small>
        </div>`:""}</article>`;
    }
    systemDetails(row) {
      const d=this.data,t=this.tr.bind(this),w=d.weather_status,s=d.summer;
      const yesNo=value=>value===true?t("Sì","Yes"):value===false?t("No","No"):t("Da verificare","Unconfirmed");
      const cards=[];
      if(w){
        const gust=validNumber(w.gust_kmh)?this.number(w.gust_kmh)+" km/h":"—";
        cards.push(`<article class="card"><h3>${t("Protezioni meteo","Weather safeguards")}</h3>
          <dl>${row(t("Pericolo meteo","Weather hazard"),yesNo(w.danger))}
          ${row(t("Raffiche","Wind gusts"),gust)}
          ${row(t("Fonte del dato","Reading source"),w.gust_source?this.msg("gust_"+w.gust_source):"—")}</dl></article>`);
      }
      if(s){
        cards.push(`<article class="card"><h3>${t("Coordinamento estivo","Summer coordination")}</h3>
          <dl>${row(t("Stato","Status"),this.msg("summerstate_"+s.status))}
          ${row(t("Motivo","Reason"),this.msg("summerwhy_"+s.reason))}
          ${row(t("Ricambio vantaggioso","Beneficial air exchange"),yesNo(s.natural))}</dl></article>`);
      }
      if(validNumber(d.retired_regulators)){
        cards.push(`<article class="card wide"><h3>${t("Igrostati","Hygrostats")}</h3>
          <dl>${row(t("Igrostati generici disabilitati e non caricati","Disabled and unloaded generic hygrostats"),this.number(d.retired_regulators,0))}</dl>
          <small>${t("Il conteggio include solo gli igrostati in conflitto di cui Home Assistant conferma la disattivazione.","Only conflicting hygrostats confirmed disabled by Home Assistant are counted.")}</small></article>`);
      }
      return cards.join("");
    }
    diagnostics() {
      const d=this.data,t=this.tr.bind(this),b=this.button.bind(this);
      const stamp=new Date(d.updated);
      const stampLabel=Number.isFinite(stamp.getTime()) ? stamp.toLocaleString(this.english?"en-GB":"it-IT") : "—";
      const row=(k,v)=>`<dt>${esc(k)}</dt><dd>${esc(v||"—")}</dd>`;
      const list=this.handoffNotice()+this.systemDetails(row)+d.config.rooms.map(room=>{
        const m=d.rooms?.[room.id]||{};
        const value=(n,unit)=>validNumber(n)?this.number(n)+" "+unit:"—";
        return `<article class="card"><h3>${esc(room.name)}</h3><p>${esc(this.msg(m.state))} · ${esc(this.msg((this.english?m.reason_code:null)||m.reason||m.reason_code))}</p>
          ${this.roomNotice(m)}
          ${this.feedbackNotices(m)}
          ${m.summer_status?`<p>${t("Coordinamento estivo","Summer coordination")} · ${esc(this.msg("summerstate_"+m.summer_status))}</p>`:""}
          ${room.vmc_profile==="paired"?`<p>${t("VMC condivisa","Shared ventilation")} · ${room.vmc_spike?t("Stanza di riferimento per l’estrazione","Reference room for extraction"):t("Seconda stanza","Second room")}</p>`:""}
          ${room.dehumidifiers?.length?`<p>${t("Igrostato Pro","Pro hygrostat")} · ${(room.hygrostat??d.config.global.hygrostat)?t("Abilitato","Enabled"):t("Disabilitato","Disabled")}</p>`:""}
          ${m.tank_diagnostic?`<p class="${["low_yield","sensor_unavailable","manual_full"].includes(m.tank_diagnostic)?"notice alert":"sub"}"><strong>${t("Resa del deumidificatore","Dehumidifier performance")}</strong> · ${esc(this.msg("tank_"+m.tank_diagnostic))}</p>`:""}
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
        ${d.enabled?b(d.sleep?"resume":"sleep",d.sleep?t("Riprendi","Resume"):t("Riposo","Rest"),{disabled:this.connectionError}):""}</div>${!this.readonly&&d.blocks?.includes("legacy_conflict")?`<details><summary>${t("Importa abbinamenti per l’osservazione","Import observation mappings")}</summary><label>${t("File JSON locale di Smart Comfort Pro","Local Smart Comfort Pro JSON file")}<input type="file" id="observe-import" accept=".json,application/json"></label></details>`:""}</article>${list}${report}</section>`;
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
      if(f.key==="velux_flap")return x.window_type==="motorized"&&!!x.protected_rain;
      if(f.key==="velux_dry_minutes")return this.veluxActive(x);
      if(["covers","shutters"].includes(f.key)) return x.window_type==="motorized" || x[f.key]?.length;
      if(f.key==="contacts") return ["manual_contact","motorized"].includes(x.window_type)||x.contacts?.length;
      if(f.key==="vmc_profile")return !!x.vmc_selector||x.vmc_profile==="paired";
      if(f.key==="vmc_sequences")return x.vmc_profile==="paired"||!!x.vmc_sequences?.length;
      if(["vmc_low","vmc_high","vmc_extract","vmc_spike"].includes(f.key))return !!x.vmc_selector;
      if(f.key==="vmc_reselect")return !!(x.vmc_selector||x.vmc_reselect);
      if(["vmc_guards","vmc_relays"].includes(f.key))return !!x.vmc_selector||x[f.key]?.length;
      const preset=["preset","preset_power"].includes(x.fan_mode);
      if(["fan_low","fan_high","fan_off"].includes(f.key))return preset;
      if(f.key==="fan_mode")return !!x.fans?.length||preset;
      if(f.key==="fan_power_switches")return x.fan_mode==="preset_power"||!!x.fan_power_switches?.length;
      if(f.key==="dehum_role")return !!x.dehumidifiers?.length||["primary","auxiliary"].includes(x.dehum_role);
      if(f.key==="dehum_yield_sensor")return !!(x.dehumidifiers?.length||x.dehum_yield_sensor||x.dehum_yield_humidity_sensor);
      if(f.key==="dehum_yield_humidity_sensor")return !!(x.dehum_yield_sensor||x.dehum_role==="auxiliary"||x.dehum_yield_humidity_sensor);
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
    veluxActive(room) {
      return room?.window_type==="motorized"&&room.protected_rain===true&&room.velux_flap===true;
    }
    field(f) {
      const e=this.editor, key=f.key, t=this.tr.bind(this),b=this.button.bind(this);
      if(key==="rain_position" && !this.veluxActive(e.target))f={...f,max:15,
        hint:"Con pioggia il ricambio protetto è limitato al 15%.",
        hint_en:"Sheltered ventilation in rain is limited to 15%."};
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
      let help=["control_mode","presence_mode"].includes(key)?this.scheduleHint(key,value):hint?`<small>${esc(hint)}</small>`:"";
      if(key==="fan_feedback"&&e.target.fan_mode==="preset_power"){
        const name=id=>id?esc(this.entityName(id)):t("Da collegare","Not linked");
        help=`<small>${t("Collega un riscontro indipendente per ogni ventilatore. Controlla gli abbinamenti prima di salvare.","Link independent feedback for each fan. Check the assignments before saving.")}</small>`+
          (e.target.fans||[]).map((fan,i)=>`<div class="ordered"><strong>${i+1}. ${name(fan)}</strong>
            <small>${t("Alimentazione","Power")} · ${name(e.target.fan_power_switches?.[i])}</small>
            <small>${t("Riscontro","Feedback")} · ${name(value?.[i])}</small></div>`).join("");
      }
      if(key==="vmc_reselect"&&value) help+=`<small>${e.target.vmc_profile==="paired"?
        t("Metti per primo il relè di marcia. Se resta spento dopo 6 ore senza cambi né sequenze, Pro può richiedere l’automazione abbinata alla modalità attuale. Le sue condizioni restano attive.","List the run relay first. If it is off after six hours without changes or sequences, Pro can request the automation paired with the current mode. Its conditions still apply."):
        t("Metti per primo il relè di marcia. Se è spento e sono passate 6 ore senza cambi, Pro può richiedere di nuovo la modalità selezionata. Il riavvio dipende dal dispositivo.","List the run relay first. If it is off after six hours without changes, Pro can request the selected mode again. Restart depends on the device.")}</small>`;
      if(key==="vmc_profile"&&value==="paired"){
        const pair=e.config.rooms.filter(r=>r.vmc_profile==="paired"&&r.vmc_selector===e.target.vmc_selector);
        const ready=pair.length===2&&pair.filter(r=>r.vmc_spike).length===1;
        help+=`<small>${t("Abbina due stanze allo stesso selettore. Attiva l’estrazione per aumento rapido in una sola stanza.","Pair two rooms with the same selector. Enable rapid-rise extraction in exactly one room.")}</small>
          <small class="${ready?"":"bad"}">${ready?t("Stanza di riferimento","Reference room")+" · "+esc(pair.find(r=>r.vmc_spike).name):t("Abbinamento incompleto. La VMC resta al minimo se le protezioni lo consentono.","Incomplete pairing. Ventilation stays on low when safeguards allow.")}</small>`;
      }
      if(key==="vmc_sequences"&&e.target.vmc_profile==="paired"){
        const labels=[t("Minimo","Low"),t("Massimo","High"),t("Estrazione","Extract")];
        help+=labels.map((label,i)=>`<small>${label} · ${value?.[i]?esc(this.entityName(value[i])):t("Da collegare","Not linked")}</small>`).join("");
      }
      if(key==="hygrostat") help+=`<small>${t("Regola i deumidificatori abbinati rispettando le pause del compressore e il blocco del serbatoio. Gli igrostati esterni che possono comandare lo stesso apparecchio vanno indicati tra i controlli incompatibili.","Controls linked dehumidifiers while respecting compressor delays and tank lockout. List external hygrostats that can control the same device under conflicting controllers.")}</small>`;
      if(key==="summer_coordination"){
        const links=e.fields.filter(f=>f.group==="Estate"&&f.type==="entity"&&f.key.startsWith("summer_"));
        const count=links.filter(f=>e.target[f.key]).length;
        help+=`<small>${t("Collegamenti estivi","Summer connections")} · ${count}/${links.length}. ${t("Nella sezione Estate di ogni stanza scegli quali finestre coordinare.","Select the windows to coordinate under Summer in each room.")}</small>`;
      }
      if(key==="summer_zone"&&value&&!e.config.global.summer_coordination)help+=`<small>${t("Il coordinamento estivo della casa è disattivato.","Summer coordination is disabled for this home.")}</small>`;
      if(key==="gust_policy"&&value==="supplemental")help+=`<small>${t("Il vento medio non sostituisce le raffiche. Un sensore non disponibile o con unità errate continua a bloccare le aperture.","Average wind speed cannot replace a gust reading. An unavailable sensor or invalid units still block openings.")}</small>`;
      if(key==="dehum_yield_sensor"&&(value||e.target.dehum_role==="auxiliary")) help+=`<small>${t("Dopo un’ora di funzionamento, Pro segnala una resa ridotta se l’umidità rimane sopra l’obiettivo e cala meno di 0,3 g/m³. L’avviso non arresta il dispositivo.","After an hour of operation, Pro warns if humidity is above target and has dropped by less than 0.3 g/m³. The warning does not stop the device.")}</small>`;
      return `<div class="field ${wide?"wide":""}">${control}<div class="inherit-line">${source}</div>${help}</div>`;
    }
    dirty(key,val) {
      if(!this.editor || this.readonly) return;
      const e=this.editor;
      // Keep each motor with its own power supply and feedback on reorder or removal.
      if(key==="fans"&&Array.isArray(val)&&e.target.fan_mode==="preset_power"){
        const prior=e.target.fans||[];
        for(const paired of ["fan_power_switches","fan_feedback"]){
          const links=e.target[paired]||[], retained=[];
          for(const fan of val){
            const index=prior.indexOf(fan);
            if(index<0||!links[index])break;
            retained.push(links[index]);
          }
          e.target[paired]=retained;
        }
      }
      const pairingChanged=["covers","shutters"].includes(key)&&JSON.stringify(e.target[key])!==JSON.stringify(val);
      const hadFlap=this.veluxActive(e.target);
      if(val===undefined) delete e.target[key]; else e.target[key]=val;
      if(key==="covers")this.trimLimits(e.target);
      if(["fans","covers","dehumidifiers","vmc_selector"].includes(key))this.trimGoals(e.target);
      if(key==="fans"&&!val?.length)e.target.fan_mode="power";
      if(key==="window_type" && val!=="motorized") e.target.protected_rain=false;
      // Changing the hardware invalidates the operator's previous compatibility check.
      if(hadFlap&&pairingChanged)e.target.protected_rain=false;
      if(hadFlap&&!this.veluxActive(e.target)){
        e.target.velux_flap=false;
        e.target.velux_dry_minutes=e.fields.find(f=>f.key==="velux_dry_minutes")?.default??120;
        if(e.target.rain_position>15)delete e.target.rain_position;
      }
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
    async importObservation(file) {
      const t=this.tr.bind(this), d=this.data;
      if (!file || this.readonly || !d.blocks?.includes("legacy_conflict")) return;
      try {
        if (file.size>65536) throw Error();
        const spec=JSON.parse(await file.text()), config=clone(d.config), names=[];
        if(spec.format!=="scp-observation-1" || !Array.isArray(spec.rooms) || !spec.rooms.length)throw Error();
        if (spec.coordination) {
          if(spec.base_revision!==d.revision || !d.config.rooms.length)throw Error();
          const fields=["summer_coordination","summer_ac_day","summer_ac_night","summer_mode_sensor",
            "summer_enabled_sensor","summer_vacation_sensor","summer_cooling_consent","summer_floor_off",
            "summer_air_benefit","summer_saving_flag","summer_manual_lock","weather_alarm","weather_descriptions",
            "gust_fallback_sensor","gust_policy","handoff_switch","presence_sensors"];
          for (const [k,v] of Object.entries(spec.require_house||{}))
            if(!has(config.global,k)||JSON.stringify(config.global[k])!==JSON.stringify(v))throw Error();
          for(const [k,v] of Object.entries(spec.coordination)){
            if(!fields.includes(k))throw Error();
            config.global[k]=v;
          }
        }
        if(spec.sleep_mirror){
          if(config.global.sleep_mirror && config.global.sleep_mirror!==spec.sleep_mirror) throw Error();
          config.global.sleep_mirror=spec.sleep_mirror;
        }
        const keys=["fan_mode","fan_feedback","fan_power_switches","fan_off","fan_low","fan_high","dehum_role","dehum_yield_sensor","dehum_yield_humidity_sensor","vmc_reselect","vmc_profile","vmc_sequences","vmc_spike","summer_zone"];
        for(const row of spec.rooms){
          const room=config.rooms.find(r=>r.name===row.name);
          if(!room || !row.set || names.includes(row.name))throw Error();
          for(const [key,value] of Object.entries(row.expect||{})){
            if(!has(room,key)||JSON.stringify(room[key])!==JSON.stringify(value))throw Error();
          }
          for(const [key,value] of Object.entries(row.set)){
            if(!keys.includes(key))throw Error();
            room[key]=value;
          }
          if(row.conflict)room.room_conflict_entities=[...new Set([...(room.room_conflict_entities||[]),row.conflict])];
          names.push(room.name);
        }
        if(spec.auxiliary){
          const a=spec.auxiliary,main=config.rooms.find(r=>r.name===a.primary&&r.dehum_role==="primary");
          const reference=config.rooms.find(r=>r.name===a.reference);
          if(!main||!reference?.thermostat||!main.dehumidifiers?.length||config.rooms.some(r=>r.name===a.name||r.id===a.id))throw Error();
          config.rooms.push({id:a.id,name:a.name,air_group:main.air_group,window_type:"none",
            temperature_sensor:a.temperature_sensor,humidity_sensor:a.humidity_sensor,thermostat:reference.thermostat,
            dehumidifiers:main.dehumidifiers,dehum_feedback:main.dehum_feedback,dehum_role:"auxiliary",
            tank_sensor:main.tank_sensor,room_conflict_entities:main.room_conflict_entities,
            dehum_yield_sensor:a.dehum_yield_sensor,dehum_yield_humidity_sensor:a.dehum_yield_humidity_sensor});
          names.push(a.name);
        }
        if(this.readonly||this.data.revision!==d.revision)throw Error();
        this.confirm(t("Importare gli abbinamenti in Pro?","Import mappings into Pro?"),
          (spec.coordination?t("Abbinamenti meteo, raffrescamento estivo e VMC. ","Weather, summer cooling and ventilation mappings. "):"")+
          (spec.coordination?.handoff_switch?t("Pro leggerà le presenze e l’interruttore dell’originale senza azionarlo. ","Pro will read occupancy and the original controller’s switch without operating it. "):"")+
          t("Solo osservazione. Stanze interessate","Observation only. Rooms affected")+" · "+names.join(", "),
          t("Salva in Pro","Save in Pro"),()=>{
            if(this.readonly||this.data.revision!==d.revision||!this.data.blocks?.includes("legacy_conflict"))return this.refresh();
            return this.submit({config},t("Abbinamenti salvati in osservazione.","Mappings saved in observation mode."));
          },false);
      } catch {
        this.error=t("Il file non corrisponde alla configurazione attuale. Nessuna modifica.","File does not match the current configuration. No changes made.");
        this.render();
      }
    }
    change(node) {
      if(node.id==="observe-import"){const file=node.files?.[0];node.value="";return this.importObservation(file);}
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
        if(["preset","preset_power"].includes(room.fan_mode) && room.fans?.some(id=>!id.startsWith("fan.")))return fail(field("fan_mode"),t("Le modalità predefinite richiedono entità fan. Per gli interruttori scegli accensione e spegnimento.","Presets require fan entities. For switches, select on and off."));
        if(room.fan_mode==="preset_power"){
          if(!room.fans?.length)return fail(field("fans"),t("Scegli un ventilatore.","Choose a fan."));
          if(room.fan_power_switches?.length!==room.fans.length)return fail(field("fan_power_switches"),t("Abbina un interruttore di alimentazione a ciascun ventilatore.","Pair one power switch with each fan."));
          if(room.fan_feedback?.length!==room.fans.length||room.fan_feedback.some(id=>room.fans.includes(id)||room.fan_power_switches.includes(id)))return fail(field("fan_feedback"),t("Abbina un riscontro indipendente a ciascun ventilatore.","Pair independent feedback with each fan."));
        }else if(room.fan_power_switches?.length)return fail(field("fan_power_switches"),t("Rimuovi le alimentazioni o scegli il profilo con alimentazione separata.","Remove power switches or choose the separate power profile."));
        if(room.vmc_reselect&&(!room.vmc_selector||!room.vmc_guards?.length||!room.vmc_relays?.length))return fail(field("vmc_reselect"),t("Per la riselezione collega il selettore, i consensi e il relè di marcia.","To reselect a mode, link the selector, permissives and run relay."));
        if(["primary","auxiliary"].includes(room.dehum_role)){
          if(!room.dehumidifiers?.length)return fail(field("dehumidifiers"),t("Collega il deumidificatore condiviso.","Link the shared dehumidifier."));
          if(!room.temperature_sensor||!room.humidity_sensor)return fail(field(!room.temperature_sensor?"temperature_sensor":"humidity_sensor"),t("Per questo ruolo servono temperatura e umidità della stanza.","This role requires room temperature and humidity."));
          if(room.dehum_role==="auxiliary"&&!room.thermostat)return fail(field("thermostat"),t("Per la stanza ausiliaria collega un termostato o un setpoint.","Link a thermostat or setpoint for the auxiliary room."));
        }
        if(room.dehum_yield_sensor&&room.dehum_yield_sensor===room.dehum_yield_humidity_sensor)return fail(field("dehum_yield_humidity_sensor"),t("Scegli sensori distinti per umidità assoluta e relativa.","Use separate sensors for absolute and relative humidity."));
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
        if(this.veluxActive(r)){
          if(value("rest_position")!==7)return fail(field("rest_position"),r.name+" · "+t("Per lo sportello VELUX imposta il riposo al 7%.","Set the VELUX flap resting position to 7%."));
          if(value("rain_position")<7)return fail(field("rain_position"),r.name+" · "+t("Per lo sportello VELUX scegli un limite pioggia di almeno il 7%.","The VELUX flap requires a rain limit of at least 7%."));
        }else if(value("rain_position")>15)return fail(field("rain_position"),r.name+" · "+t("Il limite pioggia massimo è 15%.","The maximum rain limit is 15%."));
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
      const dashboard=this.shadowRoot.querySelector("scp-cartina-101");
      if(dashboard && dashboard.saving)return;
      if(dashboard?.dirty && this.page!==page && !window.confirm(this.tr(
        "Uscire senza salvare le modifiche alla cartina?",
        "Leave without saving your map changes?")))return;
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

