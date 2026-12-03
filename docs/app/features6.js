// Nova Code Forge 7.0: cross-platform Python detection, web playground, code snapshots, learning games, coding-time tracker,
// lesson finder, quick cheat sheet, custom theme maker, word of the day, 12 settings.
(() => {
  /* ======================= settings ======================= */
  const NEW = [
    ['pythonAutoDetect', 'Detect the Python command automatically (py -3 / python3)', 'bool', null, true, 'Run & terminal'],
    ['codeTimeTracking', 'Track time spent coding (stays on this computer)', 'bool', null, true, 'Learning'],
    ['codeTimeInStatus', 'Show today’s coding time in the status bar', 'bool', null, true, 'Learning'],
    ['codeTimeIdleMinutes', 'Coding time: minutes of no typing before the clock pauses', 'number', null, 2, 'Learning'],
    ['playgroundAutoRun', 'Web playground: update the preview while typing', 'bool', null, true, 'Run & terminal'],
    ['playgroundDelay', 'Web playground: delay before updating (ms)', 'number', null, 400, 'Run & terminal'],
    ['snapshotPadding', 'Code snapshot: padding (px)', 'number', null, 32, 'Appearance'],
    ['snapshotWindow', 'Code snapshot: draw a window frame', 'bool', null, true, 'Appearance'],
    ['snapshotBackground', 'Code snapshot: background', 'select', ['ember', 'ocean', 'forest', 'mono', 'transparent'], 'ember', 'Appearance'],
    ['customTheme', 'Use my custom UI colours (F1 → Theme Maker)', 'bool', null, false, 'Appearance'],
    ['wordOfTheDay', 'Coding word of the day on the welcome screen', 'bool', null, true, 'Learning'],
    ['gameRounds', 'Learning games: rounds per game', 'number', null, 10, 'Learning'],
  ];
  for (const [k, label, type, opts, def, cat] of NEW) { SETTINGS.push([k, label, type, opts]); DEF[k] = def; SETTING_CAT[k] = cat; }
  CFG = { ...DEF, ...CFG };
  document.head.insertAdjacentHTML('beforeend', `<style id="customThemeCss"></style><style>
    .pg { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:8px; } .pg textarea { width:100%; height:180px; font:12px/1.5 Consolas, Menlo, monospace; }
    #pgFrame { width:100%; height:300px; border:1px solid var(--line); border-radius:6px; background:#fff; }
    .snapwrap { overflow:auto; max-height:60vh; border:1px dashed var(--line); border-radius:6px; padding:8px; }
    .game-q { font:28px/1.3 Consolas, Menlo, monospace; text-align:center; padding:18px; border:1px solid var(--line); border-radius:8px; margin:10px 0; white-space:pre-wrap; }
    .game-opts { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px; } .game-opts button { min-height:44px; font-size:15px; }
    .ctbars { display:flex; align-items:flex-end; gap:6px; height:160px; border-bottom:1px solid var(--line); } .ctbars div { flex:1; background:var(--acc); border-radius:3px 3px 0 0; min-height:2px; position:relative; } .ctbars span { position:absolute; bottom:-18px; left:0; right:0; text-align:center; font-size:10px; color:var(--dim); }
    .tm-row { display:grid; grid-template-columns:160px 60px 1fr; gap:8px; align-items:center; margin:4px 0; }
    .wotd { border-left:3px solid var(--acc); padding:4px 10px; margin:10px 0; }
  </style>`);
  const today = () => new Date().toLocaleDateString('en-CA');
  const modal = (html, wide) => { $('#modal').style.display = 'flex'; const box = $('#modalBox'); box.className = 'box' + (wide ? ' wide' : ''); box.innerHTML = html + '<div class="row" style="padding:12px 0 0"><button id="btnModalClose">Close (Esc)</button></div>'; box.scrollTop = 0; return box; };
  const closeModal = () => ($('#modal').style.display = 'none');
  const openInEditor = (text, ext) => {
    let n = 1; while (S.files.has(`Untitled-${n}.${ext}`)) n++;
    const p = `Untitled-${n}.${ext}`, sc = store.get('fc.scratch', DEFAULT_SCRATCH); sc[p] = text; store.set('fc.scratch', sc);
    S.files.set(p, { src: 'scratch' }); renderTree(); closeModal(); window.openFile(p);
  };
  const fmtMin = m => (m >= 60 ? `${Math.floor(m / 60)}h ${Math.round(m % 60)}m` : `${Math.round(m)}m`);

  /* ======================= cross-platform python ======================= */
  let SYS = { platform: window.desktop?.platform || 'web', python: null };
  async function detectPython() {
    if (!IS_DESK || !D.sysInfo) return;
    try { SYS = await D.sysInfo(); } catch { return; }
    DEF.pythonCommand = [SYS.python[0], ...SYS.python[1]].join(' ');
    // only replace the old Windows default; a command the user typed is kept
    if (CFG.pythonAutoDetect && (CFG.pythonCommand === 'py -3' || !CFG.pythonCommand) && CFG.pythonCommand !== DEF.pythonCommand) { CFG.pythonCommand = DEF.pythonCommand; store.set('fc.settings', CFG); applySettings(); }
  }

  /* ======================= web playground ======================= */
  const PG_DEFAULT = { html: '<h1>Hello, playground!</h1>\n<button id="b">Click me</button>\n<p id="out"></p>', css: 'body { font-family: system-ui; padding: 20px; }\nh1 { color: #ff5a14; }\nbutton { font-size: 16px; padding: 8px 14px; }', js: 'let n = 0;\ndocument.getElementById("b").onclick = () => {\n  n++;\n  document.getElementById("out").textContent = `Clicked ${n} time${n === 1 ? "" : "s"}`;\n  console.log("click", n);\n};' };
  function playground() {
    const pg = { ...PG_DEFAULT, ...store.get('fc.playground', {}) };
    modal(`<h2 style="margin-top:0">🧪 Web playground <span class="info" style="font-size:13px">HTML · CSS · JavaScript, live</span></h2>
      <div class="pg"><div><label class="tl">HTML</label><textarea id="pgH" spellcheck="false"></textarea></div><div><label class="tl">CSS</label><textarea id="pgC" spellcheck="false"></textarea></div><div><label class="tl">JavaScript</label><textarea id="pgJ" spellcheck="false"></textarea></div></div>
      <div class="row" style="padding:6px 0"><button class="primary" id="pgRun">▶ Run</button><button id="pgReset">Reset example</button><button id="pgExport">Open as files</button><span class="info" id="pgLog"></span></div>
      <iframe id="pgFrame" sandbox="allow-scripts allow-modals" title="Playground preview"></iframe>`, true);
    $('#pgH').value = pg.html; $('#pgC').value = pg.css; $('#pgJ').value = pg.js;
    const doc = () => `<!doctype html><html><head><meta charset="utf-8"><style>${$('#pgC').value}</style></head><body>${$('#pgH').value}<script>
      const _l = console.log; console.log = (...a) => { parent.postMessage({ pgLog: a.map(String).join(' ') }, '*'); _l(...a); };
      onerror = (m, s, l) => parent.postMessage({ pgLog: '✖ ' + m + ' (line ' + l + ')' }, '*');
    <\/script><script>${$('#pgJ').value.replace(/<\/script/gi, '<\\/script')}<\/script></body></html>`;
    const runPg = () => { $('#pgLog').textContent = ''; $('#pgFrame').srcdoc = doc(); store.set('fc.playground', { html: $('#pgH').value, css: $('#pgC').value, js: $('#pgJ').value }); };
    let t; ['pgH', 'pgC', 'pgJ'].forEach(id => ($('#' + id).oninput = () => { if (CFG.playgroundAutoRun) { clearTimeout(t); t = setTimeout(runPg, Math.max(100, +CFG.playgroundDelay || 400)); } }));
    $('#pgRun').onclick = runPg;
    $('#pgReset').onclick = () => { $('#pgH').value = PG_DEFAULT.html; $('#pgC').value = PG_DEFAULT.css; $('#pgJ').value = PG_DEFAULT.js; runPg(); };
    $('#pgExport').onclick = () => openInEditor(`<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>Playground</title>\n<style>\n${$('#pgC').value}\n</style>\n</head>\n<body>\n${$('#pgH').value}\n<script>\n${$('#pgJ').value}\n<\/script>\n</body>\n</html>\n`, 'html');
    runPg();
  }
  addEventListener('message', e => { if (e.data && typeof e.data.pgLog === 'string' && $('#pgLog')) $('#pgLog').textContent = e.data.pgLog.slice(0, 200); });

  /* ======================= code snapshot ======================= */
  const BGS = { ember: 'linear-gradient(135deg,#ff5a14,#ffb627)', ocean: 'linear-gradient(135deg,#0ea5e9,#6366f1)', forest: 'linear-gradient(135deg,#16a34a,#84cc16)', mono: '#2b2b2b', transparent: 'transparent' };
  async function snapshot() {
    const e = ed(), m = e.getModel(); if (!m) return toast('Open a file and select some code first.');
    const sel = e.getSelection(), text = (sel.isEmpty() ? m.getValue() : m.getValueInRange(sel)).replace(/\t/g, '  ').split('\n').slice(0, 80).join('\n');
    const html = await monaco.editor.colorize(text, m.getLanguageId(), { tabSize: 2 });
    const pad = Math.max(0, Math.min(120, +CFG.snapshotPadding || 32)), title = (S.active || 'code').split('/').pop();
    modal(`<h2 style="margin-top:0">📸 Code snapshot</h2><div class="snapwrap"><div id="snapNode" style="display:inline-block;padding:${pad}px;background:${BGS[CFG.snapshotBackground] || BGS.ember}">
      <div style="background:#1e1e1e;border-radius:10px;box-shadow:0 20px 50px #0007;overflow:hidden;min-width:320px">
        ${CFG.snapshotWindow ? `<div style="display:flex;gap:7px;align-items:center;padding:10px 14px;background:#2a2a2a;font:12px system-ui;color:#aaa"><i style="width:11px;height:11px;border-radius:50%;background:#ff5f57"></i><i style="width:11px;height:11px;border-radius:50%;background:#febc2e"></i><i style="width:11px;height:11px;border-radius:50%;background:#28c840"></i><span style="margin-left:8px">${esc(title)}</span></div>` : ''}
        <div id="snapCode" style="padding:16px 20px;font:14px/1.55 Consolas,Menlo,'Courier New',monospace;color:#d4d4d4;white-space:pre">${html}</div></div></div></div>
      <div class="row" style="padding-top:8px"><button class="primary" id="snapCopy">Copy image</button><button id="snapSave">Save PNG…</button><span class="info">Change the background and padding in Settings → Appearance.</span></div>`, true);
    // inline the theme colours so the picture renders outside the page
    $('#snapCode').querySelectorAll('span').forEach(s => { const c = getComputedStyle(s); s.style.color = c.color; s.style.fontStyle = c.fontStyle; s.style.fontWeight = c.fontWeight; });
    $('#snapCopy').onclick = () => snapPng().then(b => navigator.clipboard.write([new ClipboardItem({ 'image/png': b })])).then(() => toast('📋 Image copied'), err => toast('Could not copy: ' + err.message));
    $('#snapSave').onclick = () => snapPng().then(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = title.replace(/\.\w+$/, '') + '-snapshot.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); });
  }
  function snapPng() {
    const node = $('#snapNode'), w = node.offsetWidth, h = node.offsetHeight, scale = 2;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * scale}" height="${h * scale}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="transform:scale(${scale});transform-origin:0 0">${new XMLSerializer().serializeToString(node)}</div></foreignObject></svg>`;
    return new Promise((res, rej) => {
      const img = new Image();
      img.onload = () => { const c = document.createElement('canvas'); c.width = w * scale; c.height = h * scale; c.getContext('2d').drawImage(img, 0, 0); c.toBlob(b => (b ? res(b) : rej(new Error('render failed'))), 'image/png'); };
      img.onerror = () => rej(new Error('render failed'));
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }

  /* ======================= learning games ======================= */
  const BIGO = [
    ['for (let i = 0; i < n; i++) total += a[i];', 'O(n)'], ['return a[0];', 'O(1)'], ['for (const x of a) for (const y of a) if (x + y === t) return true;', 'O(n²)'],
    ['let lo = 0, hi = n - 1;\nwhile (lo <= hi) { const m = (lo + hi) >> 1; /* … */ }', 'O(log n)'], ['a.sort((x, y) => x - y);', 'O(n log n)'], ['const s = new Set(a);\nreturn s.has(x);', 'O(n)'],
    ['function f(n) { return n < 2 ? n : f(n - 1) + f(n - 2); }', 'O(2ⁿ)'], ['for (let i = 1; i < n; i *= 2) count++;', 'O(log n)'], ['for (let i = 0; i < n; i++)\n  for (let j = 0; j < 10; j++) work();', 'O(n)'],
    ['map.get(key)', 'O(1)'], ['for (let i = 0; i < n; i++)\n  for (let j = i; j < n; j++) work();', 'O(n²)'], ['const copy = [...a];', 'O(n)'],
    ['function merge(a) { /* split in half, sort halves, merge */ }', 'O(n log n)'], ['a.push(x);', 'O(1)'], ['a.includes(x)', 'O(n)'], ['for (const x of a)\n  for (const y of a)\n    for (const z of a) work();', 'O(n³)'],
  ];
  const OPTS = ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(n³)', 'O(2ⁿ)'];
  function game(kind) {
    const rounds = Math.max(3, Math.min(50, +CFG.gameRounds || 10)); let r = 0, score = 0, t0 = Date.now();
    const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
    const next = () => {
      if (r >= rounds) {
        const best = store.get('fc.gameBest', {}), secs = Math.round((Date.now() - t0) / 1000), prev = best[kind];
        if (!prev || score > prev.score || (score === prev.score && secs < prev.secs)) { best[kind] = { score, secs }; store.set('fc.gameBest', best); }
        return modal(`<h2 style="margin-top:0">🏁 ${score}/${rounds} in ${secs}s</h2><p>${score === rounds ? 'Perfect! 🎉' : score >= rounds * 0.7 ? 'Nice work.' : 'Keep practising — it gets fast quickly.'}</p><p class="info">Best: ${best[kind].score}/${rounds} in ${best[kind].secs}s</p><div class="row"><button class="primary" data-game="${esc(kind)}">Play again</button></div>`);
      }
      r++;
      let q, ans, opts;
      if (kind === 'binary') {
        const n = 1 + Math.floor(Math.random() * (r < 4 ? 15 : r < 8 ? 63 : 255)), toDec = Math.random() < 0.5;
        q = toDec ? `${n.toString(2)}₂ = ? (decimal)` : `${n} = ? (binary)`; ans = toDec ? String(n) : n.toString(2);
        const wrong = new Set(); while (wrong.size < 3) { const w = Math.max(0, n + Math.floor(Math.random() * 9) - 4); if (w !== n) wrong.add(toDec ? String(w) : w.toString(2)); }
        opts = shuffle([ans, ...wrong]);
      } else {
        const [code, a] = BIGO[Math.floor(Math.random() * BIGO.length)]; q = code; ans = a;
        opts = shuffle([a, ...shuffle(OPTS.filter(o => o !== a)).slice(0, 3)]);
      }
      modal(`<h2 style="margin-top:0">${kind === 'binary' ? '🔢 Binary blitz' : '⏱️ Spot the Big-O'} <span class="info" style="font-size:13px">round ${r}/${rounds} · score ${score}</span></h2><div class="game-q" style="${kind === 'bigo' ? 'font-size:15px;text-align:left' : ''}">${esc(q)}</div><div class="game-opts">${opts.map(o => `<button data-gans="${esc(o)}">${esc(o)}</button>`).join('')}</div><p id="gameFb" class="info"></p>`);
      $('#modalBox').querySelectorAll('[data-gans]').forEach(b => (b.onclick = () => {
        const ok = b.dataset.gans === ans; if (ok) score++;
        $('#modalBox').querySelectorAll('[data-gans]').forEach(x => { x.disabled = true; if (x.dataset.gans === ans) x.classList.add('primary'); });
        $('#gameFb').textContent = ok ? '✔ Correct!' : `✖ It was ${ans}`;
        setTimeout(next, ok ? 500 : 1300);
      }));
    };
    next();
  }

  /* ======================= coding time tracker ======================= */
  let lastType = 0, lastTick = Date.now();
  document.addEventListener('keydown', e => { if (eds.some(x => x.hasTextFocus())) lastType = Date.now(); }, true);
  setInterval(() => {
    const now = Date.now(), idle = (+CFG.codeTimeIdleMinutes || 2) * 6e4;
    if (CFG.codeTimeTracking && now - lastType < idle && document.hasFocus()) { const ct = store.get('fc.codetime', {}); ct[today()] = (ct[today()] || 0) + (now - lastTick) / 6e4; store.set('fc.codetime', ct); }
    lastTick = now; codeTimeStatus();
  }, 30000);
  function codeTimeStatus() {
    let el = $('#stCode');
    if (!el) { $('#stXp')?.insertAdjacentHTML('beforebegin', '<span id="stCode" title="Coding time today (click for history)" style="cursor:pointer"></span>'); el = $('#stCode'); if (!el) return; el.onclick = codeTimeReport; }
    const m = store.get('fc.codetime', {})[today()] || 0;
    el.textContent = CFG.codeTimeTracking && CFG.codeTimeInStatus && m >= 1 ? `⌨ ${fmtMin(m)}` : '';
  }
  function codeTimeReport() {
    const ct = store.get('fc.codetime', {}), days = [];
    for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = d.toLocaleDateString('en-CA'); days.push([k, ct[k] || 0]); }
    const max = Math.max(30, ...days.map(d => d[1])), total = Object.values(ct).reduce((a, b) => a + b, 0), week = days.slice(7).reduce((a, d) => a + d[1], 0);
    modal(`<h2 style="margin-top:0">⌨ Coding time</h2><p>Today <b>${fmtMin(ct[today()] || 0)}</b> · last 7 days <b>${fmtMin(week)}</b> · all time <b>${fmtMin(total)}</b></p>
      <div class="ctbars">${days.map(([k, m]) => `<div style="height:${(100 * m / max).toFixed(1)}%" title="${k}: ${fmtMin(m)}"><span>${k.slice(8)}</span></div>`).join('')}</div>
      <p class="info" style="margin-top:26px">Counted while you type in the editor; pauses after ${+CFG.codeTimeIdleMinutes || 2} idle minutes. Stored only on this computer.</p>`, true);
  }

  /* ======================= lesson finder & cheat sheet ======================= */
  function lessonFinder() {
    modal('<h2 style="margin-top:0">🔎 Find a lesson</h2><input id="lfQ" placeholder="Search 1,700+ lessons by title, track or topic…" style="width:100%"><div id="lfList"></div>', true);
    const draw = () => {
      const q = $('#lfQ').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const hits = LESSONS.filter(l => q.every(w => (l.title + ' ' + l.track + ' ' + l.id).toLowerCase().includes(w))).slice(0, 60);
      $('#lfList').innerHTML = hits.map(l => `<div class="card" data-golesson="${l.id}">${S.done.has(l.id) ? '✔ ' : ''}<b>${esc(l.title)}</b><small>${esc(l.track)}</small></div>`).join('') || '<p class="muted">No lessons match.</p>';
    };
    $('#lfQ').oninput = draw; draw(); $('#lfQ').focus();
  }
  const CHEATS = { javascript: 'js-cheat', typescript: 'ts-cheat', python: 'py-cheat', sql: 'sql', css: 'css-layout', scss: 'css-layout', html: 'dom', markdown: 'markdown', shell: 'bash', powershell: 'terminal', csharp: 'csharp', java: 'java', go: 'go', rust: 'rust', c: 'c-lang', json: 'json-yaml', yaml: 'json-yaml' };
  function cheatSheet() {
    const lang = ed().getModel()?.getLanguageId(), id = CHEATS[lang];
    const g = GUIDES.find(x => x.id === id);
    if (!g) return toast(`No cheat sheet for ${lang || 'this file'} yet — F1 → Open Guides to browse all ${GUIDES.length}.`);
    modal(`<div class="guide"><h2 style="margin-top:0">${esc(g.title)}</h2>${g.html}</div>`, true);
  }

  /* ======================= theme maker ======================= */
  const TM_KEYS = [['--bg', 'Background', '#1b1b1f'], ['--side', 'Sidebar', '#232329'], ['--fg', 'Text', '#e6e6e6'], ['--dim', 'Dim text', '#9a9aa5'], ['--acc', 'Accent', '#ff5a14'], ['--line', 'Borders', '#33333a'], ['--ok', 'Success', '#3fb950'], ['--bad', 'Error', '#f85149']];
  function applyCustomTheme() {
    const t = store.get('fc.customTheme', null);
    $('#customThemeCss').textContent = CFG.customTheme && t ? `:root, body, body[data-theme] { ${Object.entries(t).map(([k, v]) => `${k}: ${v} !important;`).join(' ')} }` : '';
  }
  function themeMaker() {
    const cs = getComputedStyle(document.body), cur = store.get('fc.customTheme', null) || Object.fromEntries(TM_KEYS.map(([k, , d]) => { const v = cs.getPropertyValue(k).trim(); return [k, /^#[0-9a-f]{6}$/i.test(v) ? v : d]; }));
    modal(`<h2 style="margin-top:0">🎨 Theme maker</h2><p class="info">Pick colours for the app UI. Changes preview live; Save keeps them (Settings → “Use my custom UI colours”). The editor colours follow your colour theme.</p>` +
      TM_KEYS.map(([k, label]) => `<div class="tm-row"><span>${label}</span><input type="color" data-tm="${k}" value="${cur[k]}"><code>${k}</code></div>`).join('') +
      '<div class="row" style="padding-top:8px"><button class="primary" id="tmSave">Save & use</button><button id="tmOff">Turn off</button><button id="tmExport">Export as JSON</button></div>', true);
    const read = () => Object.fromEntries([...document.querySelectorAll('[data-tm]')].map(i => [i.dataset.tm, i.value]));
    document.querySelectorAll('[data-tm]').forEach(i => (i.oninput = () => { $('#customThemeCss').textContent = `:root, body, body[data-theme] { ${Object.entries(read()).map(([k, v]) => `${k}: ${v} !important;`).join(' ')} }`; }));
    $('#tmSave').onclick = () => { store.set('fc.customTheme', read()); setCfg('customTheme', true); applyCustomTheme(); toast('🎨 Custom theme saved'); };
    $('#tmOff').onclick = () => { setCfg('customTheme', false); applyCustomTheme(); toast('Custom theme off'); };
    $('#tmExport').onclick = () => openInEditor(JSON.stringify(read(), null, 2), 'json');
  }

  /* ======================= welcome: word of the day ======================= */
  const prevWelcome = renderWelcome;
  window.renderWelcome = (...a) => {
    const r = prevWelcome(...a);
    const w = $('#welcome'); if (!w || !CFG.wordOfTheDay || w.querySelector('.wotd')) return r;
    const day = Math.floor(Date.now() / 864e5), [term, def] = GLOSSARY[day % GLOSSARY.length];
    w.querySelector('.cols')?.insertAdjacentHTML('beforebegin', `<div class="wotd"><b>📖 Word of the day: ${esc(term)}</b> — ${esc(def)}</div>`);
    return r;
  };

  /* ======================= wiring ======================= */
  document.addEventListener('click', e => { const g = e.target.closest('[data-game]'); if (g) game(g.dataset.game); });
  const prevApply = applySettings;
  window.applySettings = () => { prevApply(); applyCustomTheme(); codeTimeStatus(); };
  const add = (name, key, fn) => { COMMANDS.push([name, key, fn]); if (key) { keymap.set(key, fn); KEYS.push([name, key]); } };
  add('Web Playground (HTML/CSS/JS)', 'Ctrl+Alt+U', playground);
  add('Code Snapshot (image of selection)', 'Ctrl+Alt+I', snapshot);
  add('Learn: Game — Binary Blitz', '', () => game('binary'));
  add('Learn: Game — Spot the Big-O', '', () => game('bigo'));
  add('Learn: Find a Lesson…', 'Ctrl+Alt+Q', lessonFinder);
  add('Cheat Sheet for Current Language', 'Ctrl+Alt+A', cheatSheet);
  add('Coding Time Report', '', codeTimeReport);
  add('Preferences: Theme Maker', '', themeMaker);
  add('Preferences: Toggle Custom Theme', '', () => { setCfg('customTheme', !CFG.customTheme); applyCustomTheme(); });
  add('Show System Info', '', async () => { const i = IS_DESK && D.sysInfo ? await D.sysInfo() : SYS; toast(`Nova Code Forge ${i.version || ''} · ${i.platform} ${i.arch || ''} · Python: ${i.python ? [i.python[0], ...i.python[1]].join(' ') : 'n/a'} → using “${CFG.pythonCommand}”`, 9000); });

  const prevReady = window.onForgeReady;
  window.onForgeReady = () => { prevReady?.(); detectPython(); applySettings(); renderSettings(); };
})();
