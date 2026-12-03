// Nova Code Forge 15.0: the modern interface — five new themes, rounded and softly animated controls, glass dialogs, slim scrollbars,
// view cross-fades, an accent picker and motion controls. Everything lives under body.modern, so “Modern interface” can be switched off.
(() => {
  const NEW = [
    ['modernUI', 'Modern interface (rounded corners, soft shadows, smooth motion)', 'bool', null, true, 'Appearance'],
    ['uiMotion', 'Interface animations', 'select', ['full', 'subtle', 'off'], 'full', 'Appearance'],
    ['uiRadius', 'Corner roundness (px)', 'number', null, 8, 'Appearance'],
    ['uiAccent', 'Accent colour override (e.g. #7c8cff, blank = theme default)', 'text', null, '', 'Appearance'],
    ['uiGlass', 'Frosted-glass dialogs and menus', 'bool', null, true, 'Appearance'],
  ];
  for (const [k, label, type, opts, def, cat] of NEW) { SETTINGS.push([k, label, type, opts]); DEF[k] = def; SETTING_CAT[k] = cat; }
  CFG = { ...DEF, ...CFG };

  /* ---- five new themes (same table shape as features2's T6) ---- */
  const T = {
    aurora: ['vs-dark', '#13141f', '#181a28', '#0f1019', '#1f2133', '#2c2f48', '#dcdff5', '#8b90b8', '#8b9cff', '#5b6cf0', { keyword: 'b794f6', string: '7ee0b0', number: 'ffb86b', comment: '6a7096', type: '7cc4ff' }],
    graphite: ['vs-dark', '#1a1b1e', '#212226', '#151618', '#292a2f', '#34363c', '#e3e4e8', '#8e9099', '#5eead4', '#2dd4bf', { keyword: 'f0abfc', string: 'a7f3d0', number: 'fcd34d', comment: '71727b', type: '7dd3fc' }],
    sunset: ['vs-dark', '#1f1520', '#271a28', '#180f19', '#321f33', '#4a2e4c', '#f5e6ef', '#b595ab', '#ff9e6d', '#e8663d', { keyword: 'ff7eb6', string: 'ffd479', number: 'ff9e6d', comment: '8e6a86', type: '9ad1ff' }],
    paper: ['vs', '#fbfaf7', '#f2f0ea', '#e8e5dc', '#ebe8df', '#d9d4c7', '#2b2a27', '#7b776c', '#2f6fed', '#2f6fed', { keyword: '8b3fd9', string: '1a8a4a', number: 'c2570c', comment: '9a9585', type: '0b6fb8' }],
    mint: ['vs', '#f4fbf8', '#e8f5ef', '#d9eee4', '#e1f1e9', '#bfdccd', '#1d3a2f', '#5f8576', '#0f9d6e', '#0f9d6e', { keyword: '0a7d5a', string: 'b45309', number: '7c3aed', comment: '8aa89b', type: '0369a1' }],
  };
  let css = '';
  for (const [name, [base, bg, side, bar, tab, line, fg, dim, acc, status]] of Object.entries(T)) {
    THEMES[name] = name;
    css += `body[data-theme=${name}]{--bg:${bg};--side:${side};--bar:${bar};--tab:${tab};--line:${line};--fg:${fg};--dim:${dim};--acc:${acc};--status:${status};${base === 'vs' ? '--ok:#1a7f37;--bad:#c50f1f;--warn:#9a6700;' : ''}}`;
  }
  SETTINGS.find(s => s[0] === 'theme')[3] = Object.keys(THEMES);
  for (const name of Object.keys(T)) COMMANDS.push(['Color Theme: ' + name, '', () => setCfg('theme', name)]);

  /* ---- the modern layer ---- */
  document.head.insertAdjacentHTML('beforeend', `<style id="modernCSS">${css}
  body.modern { --r:var(--radius, 8px); --ease:cubic-bezier(.2,.8,.2,1); --shadow:0 8px 30px #0005; font-feature-settings:"cv11","ss01"; -webkit-font-smoothing:antialiased; }
  body.modern *, body.modern *::before, body.modern *::after { scrollbar-width:thin; scrollbar-color:color-mix(in srgb, var(--dim) 40%, transparent) transparent; }
  body.modern ::-webkit-scrollbar { width:10px; height:10px; } body.modern ::-webkit-scrollbar-thumb { background:color-mix(in srgb, var(--dim) 35%, transparent); border-radius:10px; border:2px solid transparent; background-clip:content-box; }
  body.modern ::-webkit-scrollbar-thumb:hover { background:color-mix(in srgb, var(--dim) 60%, transparent); background-clip:content-box; } body.modern ::-webkit-scrollbar-track { background:transparent; } body.modern ::-webkit-scrollbar-corner { background:transparent; }
  body.modern ::selection { background:color-mix(in srgb, var(--acc) 35%, transparent); }
  body.modern button, body.modern select { border-radius:var(--r); padding:4px 11px; transition:background .14s var(--ease), border-color .14s var(--ease), transform .14s var(--ease), box-shadow .14s var(--ease), color .14s; }
  body.modern button:hover:not(:disabled) { background:color-mix(in srgb, var(--tab) 80%, var(--acc)); border-color:var(--acc); }
  body.modern button:active:not(:disabled) { transform:scale(.97); }
  body.modern button.primary { background:linear-gradient(135deg, var(--acc), color-mix(in srgb, var(--acc) 65%, #8b5cf6)); border-color:transparent; box-shadow:0 2px 10px color-mix(in srgb, var(--acc) 35%, transparent); }
  body.modern button.primary:hover:not(:disabled) { filter:brightness(1.1); box-shadow:0 4px 16px color-mix(in srgb, var(--acc) 45%, transparent); border-color:transparent; background:linear-gradient(135deg, var(--acc), color-mix(in srgb, var(--acc) 65%, #8b5cf6)); }
  body.modern input[type=text], body.modern input[type=number], body.modern input:not([type]), body.modern textarea, body.modern select { border-radius:var(--r); transition:border-color .14s, box-shadow .14s; }
  body.modern input:focus, body.modern textarea:focus, body.modern select:focus { outline:none; border-color:var(--acc); box-shadow:0 0 0 3px color-mix(in srgb, var(--acc) 25%, transparent); }
  body.modern :focus-visible { outline:2px solid color-mix(in srgb, var(--acc) 80%, transparent); outline-offset:2px; border-radius:var(--r); }
  body.modern pre { border-radius:var(--r); } body.modern kbd { border-radius:6px; box-shadow:0 1px 0 var(--line); }
  /* layout surfaces */
  body.modern #activity { background:var(--bar); padding:6px 0; gap:2px; align-items:center; }
  body.modern #activity button { width:36px; height:36px; border:0; border-radius:calc(var(--r) + 2px); font-size:18px; opacity:.6; transition:opacity .14s, background .14s, transform .14s var(--ease); }
  body.modern #activity button:hover { opacity:1; background:color-mix(in srgb, var(--acc) 14%, transparent); transform:translateY(-1px); }
  body.modern #activity button.on { opacity:1; background:color-mix(in srgb, var(--acc) 22%, transparent); box-shadow:inset 3px 0 0 var(--acc); }
  body.modern #side { border-right-color:color-mix(in srgb, var(--line) 60%, transparent); }
  body.modern #side h2 { letter-spacing:.1em; font-size:10.5px; margin-top:14px; }
  body.modern .file, body.modern summary { border-radius:6px; margin:0 6px; padding:3px 8px; transition:background .12s; }
  body.modern .file:hover, body.modern summary:hover { background:color-mix(in srgb, var(--acc) 12%, transparent); } body.modern .file.on { background:color-mix(in srgb, var(--acc) 22%, transparent); }
  body.modern .lesson-list .file { content-visibility:auto; contain-intrinsic-size:auto 26px; }
  body.modern #tabs { padding:5px 6px 0; gap:3px; background:var(--bar); }
  body.modern .tab { border:0; border-radius:var(--r) var(--r) 0 0; padding:0 12px; transition:background .14s, color .14s; position:relative; }
  body.modern .tab:hover { background:color-mix(in srgb, var(--acc) 10%, var(--tab)); }
  body.modern .tab.on { background:var(--bg); box-shadow:inset 0 2px 0 var(--acc); }
  body.modern #panel { border-top-color:color-mix(in srgb, var(--line) 60%, transparent); }
  body.modern #panel nav span { padding:5px 2px; transition:color .14s; } body.modern #panel nav span.on { border-bottom:2px solid var(--acc); }
  body.modern #resizer:hover { background:color-mix(in srgb, var(--acc) 70%, transparent); }
  body.modern #status { background:linear-gradient(90deg, var(--status), color-mix(in srgb, var(--status) 70%, var(--acc))); font-size:11.5px; }
  body.modern #status span, body.modern #status button { border-radius:5px; transition:background .12s; } body.modern #status span[data-act]:hover, body.modern #status button:hover { background:#ffffff26; }
  body.modern #welcome h1 { font-weight:600; letter-spacing:-.02em; background:linear-gradient(90deg, var(--fg), var(--acc)); -webkit-background-clip:text; background-clip:text; color:transparent; }
  body.modern #welcome a { padding:4px 8px; margin-left:-8px; border-radius:6px; transition:background .12s, transform .12s var(--ease); } body.modern #welcome a:hover { background:color-mix(in srgb, var(--acc) 12%, transparent); text-decoration:none; transform:translateX(3px); }
  /* dialogs, menus, toasts */
  body.modern #modal { align-items:center; padding-top:0; } body.modern.glass #modal { background:#0007; backdrop-filter:blur(6px) saturate(1.2); }
  body.modern #modal .box { border-radius:calc(var(--r) + 6px); box-shadow:var(--shadow); border-color:color-mix(in srgb, var(--line) 70%, transparent); padding:20px 22px; }
  body.modern.glass #modal .box { background:color-mix(in srgb, var(--side) 88%, transparent); backdrop-filter:blur(14px); }
  body.modern .overlay { border-radius:calc(var(--r) + 4px); box-shadow:var(--shadow); } body.modern.glass .overlay { background:color-mix(in srgb, var(--side) 90%, transparent); backdrop-filter:blur(12px); }
  body.modern #toast div { border-radius:calc(var(--r) + 2px); box-shadow:var(--shadow); border-left-width:4px; }
  body.modern .card { border-radius:calc(var(--r) + 2px); transition:transform .16s var(--ease), border-color .16s, box-shadow .16s, background .16s; }
  body.modern .card:hover { transform:translateY(-2px); box-shadow:0 6px 18px #0004; border-color:var(--acc); }
  body.modern .stats, body.modern .tag { border-radius:calc(var(--r) + 2px); }
  body.modern .result { padding:2px 6px; border-radius:6px; } body.modern .result.pass { background:color-mix(in srgb, var(--ok) 10%, transparent); } body.modern .result.fail { background:color-mix(in srgb, var(--bad) 10%, transparent); }
  body.modern #tutorBox { border-radius:calc(var(--r) + 2px); background:color-mix(in srgb, var(--acc) 7%, transparent); }
  body.modern .bar { height:6px; border-radius:6px; } body.modern .bar div { background:linear-gradient(90deg, var(--ok), color-mix(in srgb, var(--ok) 60%, var(--acc))); border-radius:6px; }
  body.modern .ed { border-radius:0; }
  /* motion */
  body.modern:not(.m-off) .pane.on, body.modern:not(.m-off) .pbody.on { animation:nfIn .22s var(--ease); }
  body.modern:not(.m-off) #modal .box { animation:nfPop .2s var(--ease); } body.modern:not(.m-off) #modal { animation:nfFade .15s ease-out; }
  body.modern:not(.m-off) .overlay { animation:nfPop .14s var(--ease); } body.modern:not(.m-off) #toast div { animation:nfSlide .26s var(--ease); }
  body.modern:not(.m-off) #lesson > * { animation:nfIn .25s var(--ease) both; }
  body.modern.m-subtle #modal .box, body.modern.m-subtle .overlay, body.modern.m-subtle #toast div, body.modern.m-subtle .pane.on, body.modern.m-subtle .pbody.on, body.modern.m-subtle #lesson > * { animation-duration:.01s !important; }
  body.modern.m-subtle .card:hover, body.modern.m-subtle #activity button:hover, body.modern.m-subtle #welcome a:hover { transform:none; }
  body.modern.m-off *, body.modern.m-off *::before, body.modern.m-off *::after { transition:none !important; animation:none !important; }
  @keyframes nfIn { from { opacity:0; transform:translateY(4px); } to { opacity:1; transform:none; } }
  @keyframes nfPop { from { opacity:0; transform:scale(.97) translateY(6px); } to { opacity:1; transform:none; } }
  @keyframes nfFade { from { opacity:0; } to { opacity:1; } }
  @keyframes nfSlide { from { opacity:0; transform:translateX(24px); } to { opacity:1; transform:none; } }
  @media (prefers-reduced-motion: reduce) { body.modern *, body.modern *::before, body.modern *::after { transition:none !important; animation:none !important; } }
  </style>`);

  function applyModern() {
    const b = document.body, on = CFG.modernUI !== false;
    b.classList.toggle('modern', on); b.classList.toggle('glass', on && !!CFG.uiGlass);
    b.classList.toggle('m-off', CFG.uiMotion === 'off'); b.classList.toggle('m-subtle', CFG.uiMotion === 'subtle');
    const r = Math.max(0, Math.min(20, +CFG.uiRadius || 0)); b.style.setProperty('--radius', r + 'px');
    const acc = String(CFG.uiAccent || '').trim();
    if (/^#[0-9a-f]{3,8}$/i.test(acc)) { b.style.setProperty('--acc', acc); b.style.setProperty('--status', acc); } else { b.style.removeProperty('--acc'); b.style.removeProperty('--status'); }
  }
  const prevApply = window.applySettings;
  window.applySettings = () => { prevApply(); applyModern(); };
  applyModern();

  const ACCENTS = ['', '#8b9cff', '#5eead4', '#ff9e6d', '#f472b6', '#a3e635', '#38bdf8'];
  COMMANDS.push(['View: Toggle Modern Interface', '', () => setCfg('modernUI', !CFG.modernUI)]);
  COMMANDS.push(['View: Next Accent Colour', '', () => { const i = ACCENTS.indexOf(CFG.uiAccent || ''); setCfg('uiAccent', ACCENTS[(i + 1) % ACCENTS.length]); }]);
  COMMANDS.push(['View: Cycle Animations (full / subtle / off)', '', () => { const m = ['full', 'subtle', 'off']; setCfg('uiMotion', m[(m.indexOf(CFG.uiMotion) + 1) % 3]); toast('Animations: ' + CFG.uiMotion); }]);

  const prevReady = window.onForgeReady;
  window.onForgeReady = () => {
    for (const [name, [base, bg, , , , line, fg, dim, acc, , rules]] of Object.entries(T)) monaco.editor.defineTheme(name, { base, inherit: true,
      rules: [{ token: 'comment', foreground: rules.comment, fontStyle: 'italic' }, { token: 'keyword', foreground: rules.keyword }, { token: 'string', foreground: rules.string }, { token: 'number', foreground: rules.number }, { token: 'type', foreground: rules.type }],
      colors: { 'editor.background': bg, 'editor.foreground': fg, 'editorLineNumber.foreground': dim, 'editorLineNumber.activeForeground': acc, 'editorCursor.foreground': acc, 'editor.lineHighlightBackground': line + '55', 'editor.selectionBackground': acc + '44' } });
    prevReady?.(); applySettings(); renderSettings?.();
    if (store.get('fc.uiTip15', false) === false && CFG.theme === 'dark') { store.set('fc.uiTip15', true); setTimeout(() => toast('✨ New look! Try the Aurora, Graphite, Sunset, Paper or Mint themes: F1 → “Color Theme”.', 7000), 4000); }
  };
  window.modernUI = { applyModern, themes: Object.keys(T) };
})();
