// ========================================
// 敖尹环游世界 · BGM 音乐系统
// 日常修改只需要看最上面的配置区域
// ========================================

(() => {
  "use strict";

  const 初始音量 = 32;

  // 留空使用内置音乐
  // 例如：小屋: "assets/bgm/home.mp3"
  // 填写 "静音" 可以关闭对应场景的音乐

  const 配乐 = {
    小屋: "",
    收拾行李: "",
    河口湖: "",
    悉尼: "",
    旧金山: "",
    里约热内卢: "",
    南极半岛: "",
    巴黎: "",
    吉萨: "",
    找纪念品: "",
    信箱: "",
    读信: "",
    私信: "",
    家门口: "",
    重逢: "",
    团圆后: ""
  };

  // 每个地区的找物和信件也可以单独配置音乐

  const 分站 = {
    河口湖: { 找物: "", 来信: "" },
    悉尼: { 找物: "", 来信: "" },
    旧金山: { 找物: "", 来信: "" },
    里约热内卢: { 找物: "", 来信: "" },
    南极半岛: { 找物: "", 来信: "" },
    巴黎: { 找物: "", 来信: "" },
    吉萨: { 找物: "", 来信: "" }
  };

  // ========================================
  // 以下是音乐系统运行代码
  // 暂时不需要修改
  // ========================================

  const el = id => document.getElementById(id);

  const stage = el("stage");
  const modal = el("modal");
  const help = el("help");

  if (!stage || !modal || !help || el("aoMusic")) return;

  const ids = [
    "fuji", "sydney", "sf",
    "rio", "ice", "paris", "giza"
  ];

  const cities = Object.keys(分站);

  const names = Object.fromEntries(
    ids.map((id, i) => [id, cities[i]])
  );

  const tracks = {...配乐};
  const parent = {};

  cities.forEach(name => {
    for (const type of ["找物", "来信"]) {
      const key = name + " · " + type;
      tracks[key] = 分站[name][type];
      parent[key] = type === "找物"
        ? "找纪念品"
        : "读信";
    }
  });

  // 自动识别当前游戏场景

  function activeScene() {
    if (modal.open) {
      const card = modal.querySelector("[data-place]");

      if (card) {
        return names[card.dataset.place] + " · 来信";
      }

      if (el("gifts")) return "收拾行李";
      if (el("hug")) return "重逢";
      if (el("letters") || el("clear")) return "信箱";
      if (el("note")) return "私信";
    }

    const m = stage.dataset.mode;

    if (m === "door") return "家门口";

    if (m === "away" || m === "hunt") {
      const city = typeof here === "function"
        ? names[here()?.id]
        : "";

      return (city || "河口湖")
        + (m === "hunt" ? " · 找物" : "");
    }

    return typeof state !== "undefined" && state.reunited
      ? "团圆后"
      : "小屋";
  }

  // ========================================
  // 保存音乐设置
  // ========================================

  const storageKey = "ao-music-v1:" + location.pathname;

  let prefs = {};

  try {
    prefs = JSON.parse(
      localStorage.getItem(storageKey) || "{}"
    ) || {};
  } catch {}

  let enabled = prefs.on !== false;

  let volume = Math.min(
    100,
    Math.max(0, Number(prefs.volume ?? 初始音量) || 0)
  );

  function savePrefs() {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({on: enabled, volume})
      );
    } catch {}
  }

  const uploads = new Map();

  let db;
  let temporary = false;

  function restoreUploads() {
    try {
      const open = indexedDB.open(storageKey, 1);

      open.onupgradeneeded = () => {
        open.result.createObjectStore("songs");
      };

      open.onerror = () => {
        temporary = true;
        draw();
      };

      open.onsuccess = () => {
        db = open.result;

        const cursor = db
          .transaction("songs")
          .objectStore("songs")
          .openCursor();

        cursor.onsuccess = () => {
          const row = cursor.result;

          if (!row) {
            sync();
            return;
          }

          if (!uploads.has(row.key)) {
            uploads.set(row.key, row.value);
          }

          row.continue();
        };
      };
    } catch {
      temporary = true;
    }
  }

  function storeUpload(key, file) {
    uploads.set(key, file);

    try {
      const tx = db.transaction("songs", "readwrite");

      tx.onabort = () => {
        temporary = true;
        draw();
      };

      const songs = tx.objectStore("songs");

      if (file) {
        songs.put(file, key);
      } else {
        songs.delete(key);
      }
    } catch {
      temporary = true;
    }

    sync(true);
  }

  function resolve(key) {
    const src = uploads.get(key) || tracks[key];

    if (!src && parent[key]) {
      return resolve(parent[key]);
    }

    return {key, src};
  }

  // ========================================
  // 内置音乐盒旋律
  // 没有 MP3 文件也能播放音乐
  // ========================================

  const scores = {
    小屋: [
      76, 0,
      "0421 5042 3613 7521 4687 5231 2501 3000", 0
    ],

    收拾行李: [
      94, 2,
      "3458 6053 2135 4002 5638 7505 3212 1000", 1
    ],

    河口湖: [
      74, 2,
      "5302 1032 6035 2000 8568 5065 3202 1000", 2
    ],

    悉尼: [
      86, 5,
      "3513 6053 4236 5002 3568 9056 5323 1000", 0
    ],

    旧金山: [
      70, -2,
      "3035 2705 6023 4000 3052 1075 2325 3000", 3
    ],

    里约热内卢: [
      102, 0,
      "0356 8535 0426 5003 0568 9653 2025 1000", 1
    ],

    南极半岛: [
      61, 4,
      "8050 6030 4026 5000 8030 9020 5062 1000", 2
    ],

    巴黎: [
      81, -3,
      "3508 7065 6123 4025 3568 9765 4325 1000", 3
    ],

    吉萨: [
      69, 2,
      "6132 3065 4265 2000 6532 1075 4053 6000", 2
    ],

    找纪念品: [
      100, 3,
      "1035 8065 3235 2003 5056 8352 4032 1000", 1
    ],

    信箱: [
      78, 0,
      "5032 1085 6031 2000 3502 6035 4232 1000", 0
    ],

    读信: [
      64, 0,
      "3050 8075 6030 4020 3065 3012 2057 8000", 3
    ],

    私信: [
      65, -3,
      "6035 3010 2042 5000 8035 6020 5032 1000", 2
    ],

    家门口: [
      66, -2,
      "3030 3005 8020 6000 5050 5002 3057 8000", 3
    ],

    重逢: [
      75, 5,
      "5036 8075 6035 2000 5089 8065 3023 1000", 0
    ],

    团圆后: [
      73, 0,
      "3052 1035 6085 3020 3568 7053 2032 1000", 0
    ]
  };

  const rate = 22050;
  const sampleCache = new Map();
  const tunes = new Map();

  function tone(pitch) {
    if (sampleCache.has(pitch)) {
      return sampleCache.get(pitch);
    }

    const arr = new Float32Array(
      Math.floor(3.1 * rate)
    );

    const step =
      2 * Math.PI * 440 * 2 ** ((pitch - 69) / 12) / rate;

    for (let i = 0; i < arr.length; i++) {
      const t = i / rate;
      const a = step * i;

      const body =
        Math.sin(a)
        + 0.24 * Math.sin(2.002 * a)
        + 0.07 * Math.sin(3.01 * a);

      const bell =
        0.11 * Math.sin(4.006 * a) * Math.exp(-6 * t);

      arr[i] =
        (body + bell)
        * Math.min(1, t / 0.015)
        * Math.exp(-1.95 * t)
        * Math.min(1, (arr.length - i) / 360);
    }

    sampleCache.set(pitch, arr);

    return arr;
  }

  function musicBox(name) {
    if (tunes.has(name)) return tunes.get(name);

    const [bpm, key, melody, pattern] =
      scores[name] || scores.小屋;

    const progressions = [
      [0, 4, 5, 3, 0, 5, 3, 4],
      [0, 5, 1, 4, 2, 5, 3, 4],
      [5, 0, 3, 4, 5, 2, 3, 4],
      [0, 2, 5, 3, 0, 5, 1, 4]
    ];

    const scale = [0, 2, 4, 5, 7, 9, 11];

    const note = n =>
      60 + key
      + scale[(n + 21) % 7]
      + 12 * Math.floor(n / 7);

    const beat = rate * 60 / bpm;

    const out = new Float32Array(
      Math.round(beat * 32)
    );

    function add(time, degree, gain) {
      const data = tone(note(degree));

      let pos = Math.round(time * beat) % out.length;

      for (let i = 0; i < data.length; i++) {
        out[pos] += data[i] * gain;

        if (++pos === out.length) pos = 0;
      }
    }

    progressions[pattern].forEach((root, i) => {
      const bar = i * 4;

      add(bar, root - 7, 0.22);
      add(bar + 0.54, root - 3, 0.11);
      add(bar + 1.08, root - 5, 0.10);
      add(bar + 2, root - 3, 0.12);
      add(bar + 2.54, root, 0.085);
      add(bar + 3.04, root - 5, 0.07);
    });

    [...melody.replaceAll(" ", "")].forEach((num, i) => {
      if (num === "0") return;

      const start = i + (i % 2 ? 0.08 : 0);

      add(start, +num + 6, i % 4 === 0 ? 0.29 : 0.23);
      add(start + 0.62, +num + 6, 0.039);
    });

    const wav = new ArrayBuffer(44 + out.length * 2);
    const v = new DataView(wav);

    const put = (p, s) =>
      [...s].forEach((c, i) =>
        v.setUint8(p + i, c.charCodeAt(0))
      );

    const u16 = (p, n) => v.setUint16(p, n, true);
    const u32 = (p, n) => v.setUint32(p, n, true);

    put(0, "RIFF");
    u32(4, wav.byteLength - 8);
    put(8, "WAVEfmt ");
    u32(16, 16);
    u16(20, 1);
    u16(22, 1);
    u32(24, rate);
    u32(28, rate * 2);
    u16(32, 2);
    u16(34, 16);
    put(36, "data");
    u32(40, out.length * 2);

    out.forEach((n, i) =>
      v.setInt16(
        44 + i * 2,
        Math.tanh(n * 1.25) * 32760,
        true
      )
    );

    const blob = new Blob([wav], {
      type: "audio/wav"
    });

    if (tunes.size >= 4) {
      tunes.delete(tunes.keys().next().value);
    }

    tunes.set(name, blob);

    return blob;
  }

  // ========================================
  // 音乐设置面板样式
  // ========================================

  const style = document.createElement("style");

  style.textContent = `
    #aoTools {
      display:flex;
      align-items:center;
      justify-content:center;
      gap:10px;
      margin-left:10px;
    }

    #aoTools #help {
      margin:0;
    }

    #aoOpen, .aoQuick {
      color:#176e62;
      white-space:nowrap;
      background:#fffaf0;
      border:1px solid #d8ceac;
      border-radius:20px;
      font-size:13px;
      font-weight:700;
      padding:6px 10px;
    }

    .aoQuick {
      position:absolute;
      right:55px;
      top:15px;
      height:34px;
      width:34px;
      font-size:18px;
    }

    #modal:has(.aoQuick) h2 {
      margin-right:74px;
    }

    #aoMusic {
      width:min(410px,92vw);
      font-size:15px;
      text-align:left;
    }

    #aoMusic h2 {
      margin-bottom:16px;
    }

    #aoMusic .aoBar {
      display:flex;
      gap:10px;
      align-items:center;
      justify-content:space-between;
    }

    #aoMusic input[type=range] {
      min-width:40px;
      flex:1;
      accent-color:#197d72;
    }

    #aoMusic label {
      display:block;
      font-weight:bold;
      margin:20px 0 6px;
    }

    #aoMusic select {
      font:inherit;
      width:100%;
      background:#fff9ee;
      color:#493a32;
      border:1px solid #dbccae;
      padding:9px;
      border-radius:10px;
    }

    #aoMusic .aoBar button {
      padding:7px 12px;
      border-radius:16px;
      background:#f9ebd8;
      color:#745131;
      font-size:14px;
    }

    #aoMusic #aoToggle[aria-pressed=true] {
      background:#ddf1e8;
      color:#156c60;
    }

    #aoMusic #aoState {
      font-size:14px;
      line-height:1.6;
      margin:10px 0 6px;
      color:#196c60;
      overflow-wrap:anywhere;
    }

    #aoMusic #aoTips {
      font-size:12px;
      line-height:1.6;
      margin:12px 0;
      color:#736159;
    }

    #aoMusic .primary {
      margin:12px 0;
    }

    #aoMusic .aoRestore {
      margin:auto;
      text-decoration:underline;
      font-size:13px;
      color:#796154;
      padding:6px;
    }

    @media(max-width:790px) {
      #aoTools {
        margin-left:0;
      }
    }
  `;

  document.head.append(style);

  // ========================================
  // 创建音乐设置按钮
  // ========================================

  const tools = document.createElement("div");

  tools.id = "aoTools";

  help.before(tools);

  tools.innerHTML = `
    <button id="aoOpen" type="button">
      ♫ 配乐
    </button>
  `;

  tools.append(help);

  const box = document.createElement("dialog");

  box.id = "aoMusic";
  box.setAttribute("aria-labelledby", "aoTitle");

  box.innerHTML = `
    <button class="close"
      type="button"
      aria-label="关闭配乐设置">×</button>

    <h2 id="aoTitle">旅行配乐</h2>

    <div class="aoBar">
      <button id="aoToggle" type="button"></button>

      <input
        id="aoVolume"
        type="range"
        min="0"
        max="100"
        aria-label="音乐音量"
      >

      <output id="aoPercent" for="aoVolume"></output>
    </div>

    <label for="aoScene">选择场景试听</label>

    <select id="aoScene"></select>

    <div id="aoState" role="status"></div>

    <input
      id="aoFile"
      type="file"
      accept="audio/*,.mp3,.m4a,.wav,.ogg"
      hidden
    >

    <button
      type="button"
      class="primary"
      id="aoChoose">
      选择本地音乐
    </button>

    <button type="button" class="aoRestore">
      恢复默认
    </button>

    <p id="aoTips"></p>
  `;

  document.body.append(box);

  const picker = el("aoScene");
  const input = el("aoFile");
  const slider = el("aoVolume");

  function options(label, keys) {
    const group = document.createElement("optgroup");

    group.label = label;

    for (const key of keys) {
      group.append(new Option(key, key));
    }

    picker.append(group);
  }

  options("小屋与旅途", Object.keys(配乐));

  options(
    "分站 · 找物",
    cities.map(city => city + " · 找物")
  );

  options(
    "分站 · 来信",
    cities.map(city => city + " · 来信")
  );

  // ========================================
  // 音乐播放与自动切换
  // ========================================

  let activated = false;
  let problem = "";
  let playing = null;
  let fadeTimer = 0;

  const scene = () =>
    box.open ? picker.value : activeScene();

  function draw() {
    el("aoOpen").textContent =
      enabled && volume > 0
        ? "♫ 配乐"
        : "♫ 已静音";

    if (!box.open) return;

    const key = scene();
    const cfg = resolve(key);

    const origin = cfg.key !== key
      ? "沿用「" + cfg.key + "」 · "
      : "";

    const name = cfg.src instanceof File
      ? cfg.src.name
      : cfg.src || "内置音乐盒";

    el("aoState").textContent =
      problem || (origin + name);

    el("aoTips").textContent = temporary
      ? "浏览器未能保存所选文件，本次打开期间仍可用。"
      : "音乐保存在本机浏览器中。关闭面板会切回当前场景。";

    slider.value = volume;

    el("aoPercent").textContent = volume + "%";

    el("aoToggle").textContent =
      enabled ? "音乐开" : "音乐关";

    el("aoToggle").setAttribute(
      "aria-pressed",
      String(enabled)
    );
  }

  function level() {
    return enabled && !document.hidden
      ? volume / 100
      : 0;
  }

  function stop() {
    clearInterval(fadeTimer);

    if (!playing) return;

    const old = playing;

    playing = null;

    old.audio.onerror = null;
    old.audio.pause();
    old.audio.removeAttribute("src");
    old.audio.load();

    if (old.url) {
      URL.revokeObjectURL(old.url);
    }
  }

  function start(cfg, fallback = false) {
    stop();

    if (!fallback) problem = "";

    const data = fallback || !cfg.src
      ? musicBox(cfg.key)
      : cfg.src;

    const audio = new Audio();

    const url = data instanceof Blob
      ? URL.createObjectURL(data)
      : "";

    const item = {
      audio,
      url,
      key: cfg.key,
      src: cfg.src
    };

    playing = item;

    audio.loop = true;
    audio.volume = 0;

    function failed(e) {
      if (playing !== item || e?.name === "AbortError") {
        return;
      }

      if (e?.name === "NotAllowedError") {
        activated = false;
        problem = "请再点一下页面开启音乐。";
        stop();
        draw();
        return;
      }

      if (cfg.src && !fallback) {
        problem = "音乐无法播放，已换用内置曲。";
        start(cfg, true);
      } else {
        problem = "浏览器未能播放声音，请重新打开页面。";
        stop();
      }

      draw();
    }

    audio.onerror = failed;
    audio.src = url || data;

    audio.play().then(() => {
      if (playing !== item) return;

      let t = 0;

      fadeTimer = setInterval(() => {
        audio.volume = level() * Math.min(1, ++t / 10);

        if (t >= 10) clearInterval(fadeTimer);
      }, 24);
    }).catch(failed);
  }

  function sync(force = false) {
    const cfg = resolve(scene());

    if (
      force ||
      !playing ||
      playing.key !== cfg.key ||
      playing.src !== cfg.src
    ) {
      problem = "";

      stop();

      if (
        activated &&
        level() > 0 &&
        cfg.src !== "静音"
      ) {
        start(cfg);
      }

    } else if (level() === 0) {
      playing.audio.pause();

    } else if (playing.audio.paused && activated) {
      playing.audio.volume = level();

      playing.audio.play().catch(() => {
        activated = false;
        stop();
      });

    } else {
      playing.audio.volume = level();
    }

    draw();
  }

  function unlock() {
    if (activated) return;

    activated = true;

    sync();
  }

  function openSettings() {
    picker.value = activeScene();

    box.showModal();

    sync();
  }

  // ========================================
  // 按钮事件
  // ========================================

  el("aoOpen").onclick = openSettings;

  box.querySelector(".close").onclick = () => {
    box.close();
  };

  box.onclose = () => sync();

  el("aoToggle").onclick = () => {
    enabled = !enabled;

    if (enabled && !volume) volume = 32;

    savePrefs();
    sync();
  };

  slider.oninput = () => {
    volume = Number(slider.value);

    if (volume) enabled = true;

    savePrefs();
    sync();
  };

  picker.onchange = () => sync();

  el("aoChoose").onclick = () => input.click();

  input.onchange = () => {
    const file = input.files[0];

    if (!file) return;

    input.value = "";

    storeUpload(picker.value, file);
  };

  box.querySelector(".aoRestore").onclick = () => {
    storeUpload(picker.value, null);
  };

  function sceneChanged() {
    if (modal.open && !modal.querySelector(".aoQuick")) {
      if (box.open) box.close();

      const b = document.createElement("button");

      b.type = "button";
      b.className = "aoQuick";
      b.textContent = "♫";

      b.setAttribute("aria-label", "配乐设置");

      b.onclick = openSettings;

      modal.append(b);
    }

    sync();
  }

  // 自动监听页面变化

  const observer = new MutationObserver(sceneChanged);

  observer.observe(stage, {
    attributes: true,
    attributeFilter: ["data-mode"]
  });

  observer.observe(el("scene"), {
    childList: true
  });

  observer.observe(modal, {
    childList: true,
    attributes: true,
    attributeFilter: ["open"]
  });

  document.addEventListener("click", unlock, true);

  document.addEventListener("keydown", unlock, true);

  document.addEventListener(
    "visibilitychange",
    () => sync()
  );

  window.addEventListener("pagehide", stop);

  window.addEventListener("pageshow", () => sync());

  restoreUploads();

  sceneChanged();

})();