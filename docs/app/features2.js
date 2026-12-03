// Nova Code Forge 3.0: 75 settings with search, 10 themes, custom keybindings, local history, bookmarks, Git extras + blame,
// Prettier & Emmet, live reload, Markdown live preview, tab menus, drag & drop, explorer filter, focus timer,
// XP / levels / streaks / achievements / daily challenge, lesson notes and auto-hints.
(() => {
  const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local time
  const modelPath = m => [...S.files].find(([, f]) => f.model === m)?.[0];

  /* ======================= settings ======================= */
  const X = [ // [key, label, type, options, default, category]
    ['fontWeight', 'Font weight', 'select', ['normal', '300', '500', '600', 'bold'], 'normal', 'Appearance'],
    ['lineHeight', 'Line height (0 = auto)', 'number', null, 0, 'Appearance'],
    ['letterSpacing', 'Letter spacing (px)', 'number', null, 0, 'Appearance'],
    ['uiFontSize', 'Interface font size', 'number', null, 13, 'Appearance'],
    ['compactTabs', 'Compact tabs', 'bool', null, false, 'Appearance'],
    ['sidebarRight', 'Sidebar on the right', 'bool', null, false, 'Appearance'],
    ['statusBar', 'Show status bar', 'bool', null, true, 'Appearance'],
    ['activityBar', 'Show activity bar', 'bool', null, true, 'Appearance'],
    ['reducedMotion', 'Reduce motion (no smooth scrolling, animations or confetti)', 'bool', null, false, 'Appearance'],
    ['cursorStyle', 'Cursor style', 'select', ['line', 'block', 'underline', 'line-thin', 'block-outline', 'underline-thin'], 'line', 'Editor'],
    ['cursorBlinking', 'Cursor blinking', 'select', ['blink', 'smooth', 'phase', 'expand', 'solid'], 'blink', 'Editor'],
    ['renderLineHighlight', 'Highlight current line', 'select', ['line', 'all', 'gutter', 'none'], 'line', 'Editor'],
    ['rulers', 'Rulers (columns, comma separated, e.g. 80,120)', 'text', null, '', 'Editor'],
    ['folding', 'Code folding', 'bool', null, true, 'Editor'],
    ['showFoldingControls', 'Show folding arrows', 'select', ['mouseover', 'always', 'never'], 'mouseover', 'Editor'],
    ['scrollBeyondLastLine', 'Scroll beyond last line', 'bool', null, true, 'Editor'],
    ['smoothScrolling', 'Smooth scrolling', 'bool', null, true, 'Editor'],
    ['mouseWheelZoom', 'Ctrl + mouse wheel zooms', 'bool', null, true, 'Editor'],
    ['multiCursorModifier', 'Multi-cursor modifier', 'select', ['alt', 'ctrlCmd'], 'alt', 'Editor'],
    ['matchBrackets', 'Highlight matching brackets', 'select', ['always', 'near', 'never'], 'always', 'Editor'],
    ['cursorSurroundingLines', 'Lines kept visible around the cursor', 'number', null, 0, 'Editor'],
    ['minimapSide', 'Minimap side', 'select', ['right', 'left'], 'right', 'Editor'],
    ['minimapRenderCharacters', 'Minimap shows characters', 'bool', null, true, 'Editor'],
    ['minimapScale', 'Minimap scale', 'select', ['1', '2', '3'], '1', 'Editor'],
    ['indentGuides', 'Indentation guides', 'bool', null, true, 'Editor'],
    ['dragAndDrop', 'Drag and drop text', 'bool', null, true, 'Editor'],
    ['links', 'Clickable links', 'bool', null, true, 'Editor'],
    ['colorDecorators', 'Color swatches in CSS', 'bool', null, true, 'Editor'],
    ['occurrencesHighlight', 'Highlight other uses of a symbol', 'bool', null, true, 'Editor'],
    ['selectionHighlight', 'Highlight matches of the selection', 'bool', null, true, 'Editor'],
    ['renderControlCharacters', 'Show control characters', 'bool', null, false, 'Editor'],
    ['emptySelectionClipboard', 'Copy the whole line when nothing is selected', 'bool', null, true, 'Editor'],
    ['copyWithSyntaxHighlighting', 'Copy with syntax colors', 'bool', null, true, 'Editor'],
    ['quickSuggestions', 'Suggestions while typing', 'bool', null, true, 'IntelliSense'],
    ['suggestOnTriggerCharacters', 'Suggest after "." and similar', 'bool', null, true, 'IntelliSense'],
    ['acceptSuggestionOnEnter', 'Accept suggestion with Enter', 'select', ['on', 'smart', 'off'], 'on', 'IntelliSense'],
    ['tabCompletion', 'Tab completion', 'select', ['off', 'on', 'onlySnippets'], 'off', 'IntelliSense'],
    ['parameterHints', 'Parameter hints', 'bool', null, true, 'IntelliSense'],
    ['wordBasedSuggestions', 'Suggest words from the file', 'bool', null, true, 'IntelliSense'],
    ['hover', 'Hover information', 'bool', null, true, 'IntelliSense'],
    ['autoClosingBrackets', 'Auto-close brackets', 'select', ['languageDefined', 'always', 'beforeWhitespace', 'never'], 'languageDefined', 'IntelliSense'],
    ['autoClosingQuotes', 'Auto-close quotes', 'select', ['languageDefined', 'always', 'beforeWhitespace', 'never'], 'languageDefined', 'IntelliSense'],
    ['autoIndent', 'Auto indent', 'select', ['advanced', 'full', 'brackets', 'keep', 'none'], 'advanced', 'IntelliSense'],
    ['formatOnPaste', 'Format on paste', 'bool', null, false, 'IntelliSense'],
    ['formatOnType', 'Format on type', 'bool', null, false, 'IntelliSense'],
    ['emmet', 'Emmet abbreviations in HTML/CSS (e.g. ul>li*3 then Tab)', 'bool', null, true, 'IntelliSense'],
    ['autoSaveDelay', 'Auto-save delay (ms)', 'number', null, 1000, 'Files & saving'],
    ['autoSaveOnFocusLoss', 'Save all when the window loses focus', 'bool', null, false, 'Files & saving'],
    ['prettierOnFormat', 'Use Prettier to format JS/TS/CSS/HTML/Markdown/JSON/YAML', 'bool', null, true, 'Files & saving'],
    ['prettierPrintWidth', 'Prettier line width', 'number', null, 80, 'Files & saving'],
    ['prettierSingleQuote', 'Prettier: single quotes', 'bool', null, false, 'Files & saving'],
    ['prettierSemi', 'Prettier: semicolons', 'bool', null, true, 'Files & saving'],
    ['trimTrailingWhitespace', 'Trim trailing whitespace on save', 'bool', null, false, 'Files & saving'],
    ['insertFinalNewline', 'Insert final newline on save', 'bool', null, false, 'Files & saving'],
    ['localHistory', 'Keep local history of saved files', 'bool', null, true, 'Files & saving'],
    ['historyMax', 'Local history versions per file', 'number', null, 30, 'Files & saving'],
    ['pythonCommand', 'Python command', 'text', null, 'py -3', 'Run & terminal'],
    ['nodeCommand', 'Node.js command', 'text', null, 'node', 'Run & terminal'],
    ['clearTerminalOnRun', 'Clear terminal before each run', 'bool', null, false, 'Run & terminal'],
    ['terminalFontSize', 'Terminal font size', 'number', null, 12, 'Run & terminal'],
    ['panelHeight', 'Bottom panel height (px)', 'number', null, 260, 'Run & terminal'],
    ['previewLiveReload', 'Live reload the HTML preview on save', 'bool', null, true, 'Run & terminal'],
    ['markdownLivePreview', 'Live Markdown preview while typing', 'bool', null, true, 'Run & terminal'],
    ['gitBlame', 'Show Git blame for the current line', 'bool', null, true, 'Run & terminal'],
    ['dailyGoal', 'Daily lesson goal', 'number', null, 3, 'Learning'],
    ['showXp', 'Show XP and level in the status bar', 'bool', null, true, 'Learning'],
    ['hintAfterFails', 'Show the hint automatically after N failed checks (0 = never)', 'number', null, 3, 'Learning'],
    ['celebrate', 'Confetti when a lesson is complete', 'bool', null, true, 'Learning'],
    ['pomodoroMinutes', 'Focus timer length (minutes)', 'number', null, 25, 'Learning'],
  ];
  const CAT = { theme: 'Appearance', fontSize: 'Appearance', fontFamily: 'Appearance', fontLigatures: 'Appearance', tabSize: 'Editor', wordWrap: 'Editor', minimap: 'Editor', lineNumbers: 'Editor',
    stickyScroll: 'Editor', renderWhitespace: 'Editor', bracketGuides: 'Editor', smoothCaret: 'Editor', autoSave: 'Files & saving', formatOnSave: 'Files & saving', restoreSession: 'Files & saving' };
  for (const [k, label, type, opts, def, cat] of X) { SETTINGS.push([k, label, type, opts]); DEF[k] = def; CAT[k] = cat; }
  CFG = { ...DEF, ...CFG };
  const CATS = ['Appearance', 'Editor', 'IntelliSense', 'Files & saving', 'Run & terminal', 'Learning'];
  window.SETTING_CAT = CAT; window.SETTING_CATS = CATS; // features3 adds categories

  /* ---- 6 more color themes ---- */
  const T6 = {
    midnight: ['vs-dark', '#0b0f19', '#10162a', '#0a0e17', '#141b31', '#243049', '#c8d3f5', '#7a88b8', '#82aaff', '#3d59a1', { keyword: 'c099ff', string: 'c3e88d', number: 'ff966c', comment: '636da6', type: '65bcff' }],
    'solar-dark': ['vs-dark', '#002b36', '#073642', '#00212b', '#073642', '#0b4a5a', '#93a1a1', '#657b83', '#268bd2', '#1f6fa8', { keyword: '859900', string: '2aa198', number: 'd33682', comment: '586e75', type: 'b58900' }],
    'solar-light': ['vs', '#fdf6e3', '#eee8d5', '#e4ddc8', '#eee8d5', '#d6cdb5', '#586e75', '#93a1a1', '#268bd2', '#268bd2', { keyword: '859900', string: '2aa198', number: 'd33682', comment: '93a1a1', type: 'b58900' }],
    forest: ['vs-dark', '#1b2420', '#202b26', '#161d1a', '#24302a', '#33443b', '#d3e0d6', '#8aa394', '#7fcf8f', '#3f7d4f', { keyword: 'e0a458', string: 'a8d672', number: 'f0c674', comment: '6b8577', type: '7fcf8f' }],
    candy: ['vs', '#fff5fb', '#ffe6f3', '#ffd9ec', '#ffeef7', '#f5c2dc', '#4a2340', '#9b6a8c', '#e0479e', '#e0479e', { keyword: 'd6336c', string: '2f9e44', number: '7048e8', comment: 'b08aa5', type: '1971c2' }],
    ocean: ['vs-dark', '#0f1c2e', '#13233a', '#0c1726', '#172a45', '#23406a', '#d6e4f5', '#7f9cc0', '#4fc1ff', '#1565c0', { keyword: 'c792ea', string: '7fdbca', number: 'f78c6c', comment: '5f7e97', type: '82aaff' }],
  };
  let css = '';
  for (const [name, [base, bg, side, bar, tab, line, fg, dim, acc, status]] of Object.entries(T6)) {
    THEMES[name] = name;
    css += `body[data-theme=${name}]{--bg:${bg};--side:${side};--bar:${bar};--tab:${tab};--line:${line};--fg:${fg};--dim:${dim};--acc:${acc};--status:${status};${base === 'vs' ? '--ok:#1a7f37;--bad:#c50f1f;--warn:#9a6700;' : ''}}`;
  }
  SETTINGS.find(s => s[0] === 'theme')[3] = Object.keys(THEMES);
  document.head.insertAdjacentHTML('beforeend', `<style>${css}
    body.sidebar-right #app { grid-template-columns: 1fr var(--sidew, 270px) 48px; } body.sidebar-right #main { order: 1; } body.sidebar-right #side { order: 2; border-right: 0; border-left: 1px solid var(--line); } body.sidebar-right #activity { order: 3; } body.sidebar-right #status { order: 4; }
    body.sidebar-right.nosidebar #app { grid-template-columns: 1fr 0 48px; }
    body.nostatus #app { grid-template-rows: 1fr 0; } body.nostatus #status { display: none; }
    body.noactivity #app { grid-template-columns: 0 var(--sidew, 270px) 1fr; } body.noactivity #activity { display: none; }
    body.noactivity.sidebar-right #app { grid-template-columns: 1fr var(--sidew, 270px) 0; }
    body.compact #main { grid-template-rows: 26px 1fr auto; } body.compact .tab { padding: 0 6px; font-size: 12px; }
    body.reduced *, body.reduced *::before { transition: none !important; animation: none !important; }
    #termOut, #termIn, #termIn input { font-size: var(--termfs, 12px) !important; }
    .set-cat { font-size: 11px; text-transform: uppercase; color: var(--acc); margin: 14px 12px 2px; letter-spacing: .06em; }
    .bm-glyph { background: #3794ff; width: 6px !important; margin-left: 6px; border-radius: 2px; }
    .stats { margin: 0 12px 8px; padding: 8px; border: 1px solid var(--line); border-radius: 6px; font-size: 12px; line-height: 1.7; }
    .stats b { color: var(--acc); } .ach { display: flex; gap: 10px; padding: 6px 0; border-bottom: 1px solid var(--line); } .ach.locked { opacity: .45; filter: grayscale(1); }
    .gitbtns { display: inline-flex; gap: 2px; } .gitbtns button { padding: 0 5px; font-size: 11px; line-height: 16px; }
    #treeFilter { margin: 0 12px 6px; width: calc(100% - 24px); }
    .tab.dragover { box-shadow: inset 2px 0 0 var(--acc); }
    #confetti { position: fixed; inset: 0; pointer-events: none; z-index: 50; }
  </style>`);

  function applyExtras() {
    const reduced = !!CFG.reducedMotion;
    const o = { cursorStyle: CFG.cursorStyle, cursorBlinking: CFG.cursorBlinking, lineHeight: +CFG.lineHeight || 0, letterSpacing: +CFG.letterSpacing || 0, fontWeight: CFG.fontWeight,
      renderLineHighlight: CFG.renderLineHighlight, rulers: String(CFG.rulers || '').split(',').map(Number).filter(n => n > 0),
      autoClosingBrackets: CFG.autoClosingBrackets, autoClosingQuotes: CFG.autoClosingQuotes, autoIndent: CFG.autoIndent, formatOnPaste: !!CFG.formatOnPaste, formatOnType: !!CFG.formatOnType,
      folding: !!CFG.folding, showFoldingControls: CFG.showFoldingControls, scrollBeyondLastLine: !!CFG.scrollBeyondLastLine, smoothScrolling: !!CFG.smoothScrolling && !reduced,
      mouseWheelZoom: !!CFG.mouseWheelZoom, multiCursorModifier: CFG.multiCursorModifier, matchBrackets: CFG.matchBrackets, cursorSurroundingLines: +CFG.cursorSurroundingLines || 0,
      minimap: { enabled: !!CFG.minimap, side: CFG.minimapSide, renderCharacters: !!CFG.minimapRenderCharacters, scale: +CFG.minimapScale || 1 },
      guides: { bracketPairs: !!CFG.bracketGuides, indentation: !!CFG.indentGuides }, dragAndDrop: !!CFG.dragAndDrop, links: !!CFG.links, colorDecorators: !!CFG.colorDecorators,
      occurrencesHighlight: CFG.occurrencesHighlight ? 'singleFile' : 'off', selectionHighlight: !!CFG.selectionHighlight, renderControlCharacters: !!CFG.renderControlCharacters,
      emptySelectionClipboard: !!CFG.emptySelectionClipboard, copyWithSyntaxHighlighting: !!CFG.copyWithSyntaxHighlighting,
      quickSuggestions: !!CFG.quickSuggestions, suggestOnTriggerCharacters: !!CFG.suggestOnTriggerCharacters, acceptSuggestionOnEnter: CFG.acceptSuggestionOnEnter, tabCompletion: CFG.tabCompletion,
      parameterHints: { enabled: !!CFG.parameterHints }, wordBasedSuggestions: CFG.wordBasedSuggestions ? 'currentDocument' : 'off', hover: { enabled: !!CFG.hover },
      cursorSmoothCaretAnimation: CFG.smoothCaret && !reduced ? 'on' : 'off' };
    eds.forEach(e => e.updateOptions(o));
    const b = document.body.classList;
    b.toggle('sidebar-right', !!CFG.sidebarRight); b.toggle('nostatus', !CFG.statusBar); b.toggle('noactivity', !CFG.activityBar);
    b.toggle('compact', !!CFG.compactTabs); b.toggle('reduced', reduced);
    document.body.style.fontSize = (+CFG.uiFontSize || 13) + 'px';
    document.documentElement.style.setProperty('--termfs', (+CFG.terminalFontSize || 12) + 'px');
    if (applyExtras.panelH !== CFG.panelHeight) { applyExtras.panelH = CFG.panelHeight; document.documentElement.style.setProperty('--panelh', Math.max(90, +CFG.panelHeight || 260) + 'px'); }
    const [pyExe, ...pyArgs] = String(CFG.pythonCommand || 'py -3').trim().split(/\s+/);
    RUNNERS.py = [pyExe, [...pyArgs, '-u']];
    for (const k of ['js', 'mjs', 'cjs']) RUNNERS[k] = [String(CFG.nodeCommand || 'node').trim(), []];
    setEmmet(!!CFG.emmet);
    updateXpStatus();
    setTimeout(() => eds.forEach(e => e.layout()), 0);
  }
  const origApply = applySettings;
  window.applySettings = () => { origApply(); if (window.monaco) applyExtras(); };

  window.renderSettings = () => {
    const q = ($('#setQ')?.value || '').toLowerCase(), focus = document.activeElement?.id === 'setQ';
    const row = ([k, label, type, opts]) => `<div class="set">` + (type === 'bool'
      ? `<label class="chk"><input type="checkbox" data-set="${k}" ${CFG[k] ? 'checked' : ''}> ${esc(label)}</label>`
      : `<label for="set-${k}">${esc(label)}</label>` + (type === 'select'
        ? `<select id="set-${k}" data-set="${k}">${opts.map(o => `<option ${String(o) === String(CFG[k]) ? 'selected' : ''}>${o}</option>`).join('')}</select>`
        : `<input id="set-${k}" type="${type}" data-set="${k}" value="${esc(CFG[k])}">`)) + `</div>`;
    let html = `<div class="row"><input id="setQ" placeholder="Search ${SETTINGS.length} settings…" value="${esc(q)}"></div>`;
    for (const cat of CATS) {
      const items = SETTINGS.filter(s => (CAT[s[0]] || 'Editor') === cat && (!q || (s[1] + ' ' + s[0]).toLowerCase().includes(q)));
      if (items.length) html += `<div class="set-cat">${cat}</div>` + items.map(row).join('');
    }
    html += `<div class="row" style="padding-top:10px"><button id="btnKeybind">Customize keyboard shortcuts…</button><button id="btnExportSet">Export settings</button><button id="btnImportSet">Import settings…</button></div>`;
    $('#settingsForm').innerHTML = html;
    if (focus) { const i = $('#setQ'); i.focus(); i.setSelectionRange(q.length, q.length); }
  };
  document.addEventListener('input', e => { if (e.target.id === 'setQ') renderSettings(); if (e.target.id === 'treeFilter') renderTree(); if (e.target.id === 'lNotes' && S.lesson) store.set('fc.note.' + S.lesson.id, e.target.value); });

  /* ---- keybindings & settings import/export ---- */
  const customKeys = () => store.get('fc.keys', {});
  function applyKeybindings() {
    for (const [name, key] of Object.entries(customKeys())) {
      const c = COMMANDS.find(x => x[0] === name); if (!c || !key) continue;
      if (c[1] && keymap.get(c[1]) === c[2]) keymap.delete(c[1]);
      c[1] = key; keymap.set(key, c[2]);
      const k = KEYS.find(x => x[0] === name); k ? (k[1] = key) : KEYS.push([name, key]);
    }
  }
  function editKeybindings() {
    const list = COMMANDS.map(c => `${c[0]}${c[1] ? '  —  ' + c[1] : ''}`).join('\n');
    openModal(`<h2 style="margin-top:0">Keyboard shortcuts</h2><p class="info">Map command names to keys as JSON, e.g. <code>{"Run Task…": "Ctrl+Alt+R"}</code>. Modifier order: Ctrl+Alt+Shift+Key. Changes apply after Save (a restart restores anything you remove).</p>
      <textarea id="keysJson" rows="8" style="width:100%">${esc(JSON.stringify(customKeys(), null, 2))}</textarea><div class="row" style="padding:6px 0"><button class="primary" id="keysSave">Save</button></div>
      <label class="tl">All commands (current keys)</label><pre style="max-height:40vh;overflow:auto">${esc(list)}</pre>`, true);
  }
  function exportSettings() { api.openInEditor(JSON.stringify({ settings: CFG, keybindings: customKeys() }, null, 2), 'json'); }
  function importSettings() { openModal(`<h2 style="margin-top:0">Import settings</h2><p class="info">Paste JSON exported from Nova Code Forge.</p><textarea id="importJson" rows="12" style="width:100%"></textarea><div class="row" style="padding:6px 0"><button class="primary" id="importGo">Import</button></div>`); }
  const api = { openInEditor: (text, ext) => { let n = 1; while (S.files.has(`Untitled-${n}.${ext}`)) n++; const p = `Untitled-${n}.${ext}`, sc = store.get('fc.scratch', DEFAULT_SCRATCH); sc[p] = text; store.set('fc.scratch', sc); S.files.set(p, { src: 'scratch' }); renderTree(); $('#modal').style.display = 'none'; window.openFile(p); } };
  function openModal(html, wide) { $('#modal').style.display = 'flex'; const box = $('#modalBox'); box.className = 'box' + (wide ? ' wide' : ''); box.innerHTML = html + '<div class="row" style="padding:12px 0 0"><button id="btnModalClose">Close (Esc)</button></div>'; box.scrollTop = 0; return box; }

  /* ======================= Prettier & Emmet ======================= */
  const PARSERS = { javascript: 'babel', typescript: 'typescript', css: 'css', scss: 'scss', less: 'less', html: 'html', markdown: 'markdown', json: 'json', yaml: 'yaml' };
  async function prettierFormat(model) {
    const parser = PARSERS[model.getLanguageId()];
    if (!parser || !window.prettier || !window.prettierPlugins) return false;
    try {
      const src = model.getValue();
      const out = await prettier.format(src, { parser, plugins: Object.values(prettierPlugins), printWidth: +CFG.prettierPrintWidth || 80, tabWidth: +CFG.tabSize || 2, singleQuote: !!CFG.prettierSingleQuote, semi: CFG.prettierSemi !== false });
      if (out !== src) {
        const e = eds.find(x => x.getModel() === model), pos = e?.getPosition();
        model.pushEditOperations([], [{ range: model.getFullModelRange(), text: out }], () => null);
        if (pos) e.setPosition(model.validatePosition(pos));
      }
    } catch (err) { toast('Prettier: ' + String(err.message).split('\n')[0]); }
    return true;
  }
  async function formatDocument() {
    const m = ed().getModel(); if (!m) return;
    if (CFG.prettierOnFormat && await prettierFormat(m)) return;
    ed().getAction('editor.action.formatDocument')?.run();
  }
  let emmetOff = null;
  function setEmmet(on) {
    if (!window.emmetMonaco || !window.monaco) return;
    if (on && !emmetOff) { const a = emmetMonaco.emmetHTML(monaco), b = emmetMonaco.emmetCSS(monaco); emmetOff = () => { a?.(); b?.(); }; }
    if (!on && emmetOff) { emmetOff(); emmetOff = null; }
  }

  /* ======================= saving: whitespace, Prettier, local history, live reload ======================= */
  const origSave = save;
  window.save = async (path = S.active, opts) => {
    const f = S.files.get(path);
    if (!f?.model || f.src === 'lesson') return origSave(path, opts);
    const m = f.model, edits = [];
    if (CFG.trimTrailingWhitespace) for (let i = 1; i <= m.getLineCount(); i++) {
      const t = m.getLineContent(i), n = t.replace(/[ \t]+$/, '').length;
      if (n < t.length) edits.push({ range: new monaco.Range(i, n + 1, i, t.length + 1), text: '' });
    }
    if (CFG.insertFinalNewline && m.getValueLength() && !m.getValue().endsWith('\n')) { const L = m.getLineCount(); edits.push({ range: new monaco.Range(L, m.getLineMaxColumn(L), L, m.getLineMaxColumn(L)), text: m.getEOL() }); }
    if (edits.length) m.pushEditOperations([], edits, () => null);
    if (CFG.formatOnSave && CFG.prettierOnFormat && PARSERS[m.getLanguageId()]) {
      await prettierFormat(m);
      const keep = CFG.formatOnSave; CFG.formatOnSave = false;
      try { await origSave(path, opts); } finally { CFG.formatOnSave = keep; }
    } else await origSave(path, opts);
    if (isDirty(path)) return;
    if (IS_DESK && f.src === 'fs' && CFG.localHistory) D.histSave(abs(path), m.getValue(), +CFG.historyMax || 30).catch(() => {});
    const fr = $('#preview');
    if (CFG.previewLiveReload && fr.getAttribute('src')?.startsWith('forge://ws/') && S.panel === 'preview') fr.src = fr.getAttribute('src').replace(/\?t=\d+$/, '') + '?t=' + Date.now();
  };
  async function showHistory() {
    const path = S.active;
    if (!IS_DESK || S.files.get(path)?.src !== 'fs') return toast('Local history is kept for files in an opened folder (desktop app).');
    const list = await D.histList(abs(path));
    openModal(`<h2 style="margin-top:0">Local history — ${esc(path)}</h2>` + (list.length ? '<p class="info">Click a version to compare it with the current file.</p>' + list.map(ts => `<div class="card" data-hist="${ts}"><b>${new Date(ts).toLocaleString()}</b><small>${timeAgo(ts)}</small></div>`).join('') : '<p class="muted">No saved versions yet. Every save adds one.</p>'), true);
  }
  async function compareHistory(ts) {
    const path = S.active, f = S.files.get(path), old = await D.histRead(abs(path), ts);
    $('#modal').style.display = 'none'; $('#diff').style.display = 'grid';
    $('#diffTitle').innerHTML = `${esc(path)} — ${new Date(ts).toLocaleString()} ↔ now <button id="histRestore" data-ts="${ts}" class="primary" style="margin-left:12px">Restore this version</button>`;
    diffEditor ||= monaco.editor.createDiffEditor($('#diffEd'), { automaticLayout: true, renderSideBySide: true });
    const prev = diffEditor.getModel();
    diffEditor.setModel({ original: monaco.editor.createModel(old, f.model.getLanguageId()), modified: monaco.editor.createModel(f.model.getValue(), f.model.getLanguageId()) });
    prev?.original.dispose(); prev?.modified.dispose();
  }
  async function restoreHistory(ts) {
    const f = S.files.get(S.active), old = await D.histRead(abs(S.active), ts);
    f.model.pushEditOperations([], [{ range: f.model.getFullModelRange(), text: old }], () => null); // undoable with Ctrl+Z
    $('#diff').style.display = 'none'; toast('Restored — press Ctrl+S to save, or Ctrl+Z to undo.');
  }
  const timeAgo = ts => { const s = (Date.now() - ts) / 1000; return s < 60 ? 'just now' : s < 3600 ? Math.floor(s / 60) + ' min ago' : s < 86400 ? Math.floor(s / 3600) + ' h ago' : Math.floor(s / 86400) + ' days ago'; };

  /* ======================= run: Markdown live preview, clear terminal ======================= */
  const origRun = run;
  window.run = async () => {
    const ext = extOf(S.active || '');
    if (ext === 'md' || ext === 'markdown') S.mdPreview = S.active;
    else if (CFG.clearTerminalOnRun && ext !== 'html' && ext !== 'htm') $('#termOut').replaceChildren();
    return origRun();
  };
  let mdTimer;
  const watchModel = m => m.onDidChangeContent(() => {
    if (!CFG.markdownLivePreview || S.panel !== 'preview' || !S.mdPreview || S.active !== S.mdPreview || modelPath(m) !== S.mdPreview) return;
    clearTimeout(mdTimer); mdTimer = setTimeout(() => origRun(), 300);
  });

  /* ======================= bookmarks ======================= */
  const bmKey = p => (S.rootPath || 'scratch') + '|' + p;
  const bmAll = () => store.get('fc.bookmarks', {});
  function renderBookmarks(path) {
    const f = S.files.get(path); if (!f?.model) return;
    f.bmIds = f.model.deltaDecorations(f.bmIds || [], (bmAll()[bmKey(path)] || []).map(l => ({ range: new monaco.Range(l, 1, l, 1), options: { linesDecorationsClassName: 'bm-glyph', overviewRuler: { color: '#3794ff', position: 1 } } })));
  }
  function syncBookmarks(path) {
    const f = S.files.get(path); if (!f?.model || !f.bmIds) return;
    const all = bmAll(), lines = [...new Set(f.bmIds.map(id => f.model.getDecorationRange(id)?.startLineNumber).filter(Boolean))];
    lines.length ? (all[bmKey(path)] = lines) : delete all[bmKey(path)]; store.set('fc.bookmarks', all);
  }
  function toggleBookmark() {
    const path = S.active, line = ed().getPosition()?.lineNumber; if (!path || !line) return;
    syncBookmarks(path);
    const all = bmAll(), s = new Set(all[bmKey(path)] || []);
    s.has(line) ? s.delete(line) : s.add(line);
    s.size ? (all[bmKey(path)] = [...s].sort((a, b) => a - b)) : delete all[bmKey(path)];
    store.set('fc.bookmarks', all); renderBookmarks(path);
  }
  function bookmarkList() { if (S.active) syncBookmarks(S.active); const pre = (S.rootPath || 'scratch') + '|'; return Object.entries(bmAll()).filter(([k]) => k.startsWith(pre)).flatMap(([k, ls]) => ls.map(l => [k.slice(pre.length), l])).filter(([p]) => S.files.has(p)); }
  function nextBookmark() {
    const list = bookmarkList(); if (!list.length) return toast('No bookmarks — Ctrl+Alt+B adds one.');
    const cur = [S.active, ed().getPosition()?.lineNumber || 0], i = list.findIndex(([p, l]) => p > cur[0] || (p === cur[0] && l > cur[1]));
    const [p, l] = list[i < 0 ? 0 : i]; window.openFile(p, l);
  }
  const listBookmarks = () => openModal('<h2 style="margin-top:0">Bookmarks</h2>' + (bookmarkList().map(([p, l]) => `<div class="card" data-bm="${esc(p)}" data-line="${l}"><b>${esc(p)}:${l}</b><small>${esc((S.files.get(p)?.model?.getLineContent(l) || '').trim().slice(0, 100))}</small></div>`).join('') || '<p class="muted">No bookmarks yet. Ctrl+Alt+B toggles one on the current line.</p>'));

  /* ======================= Git extras ======================= */
  const origRefreshGit = refreshGit;
  let gitGen = 0;
  window.refreshGit = async () => {
    const gen = ++gitGen; // overlapping refreshes: only the newest one decorates the view
    await origRefreshGit();
    if (gen !== gitGen || !IS_DESK || !S.rootPath || !$('#gitMsg')) return;
    const [st, br] = await Promise.all([git(['status', '--porcelain=v1', '-uall']), git(['branch', '--format=%(refname:short)'])]);
    if (gen !== gitGen || $('#gitBranch')) return;
    const xy = new Map(st.stdout.split('\n').filter(Boolean).map(l => [l.slice(3).split(' -> ').pop().replace(/^"|"$/g, ''), l.slice(0, 2)]));
    document.querySelectorAll('#gitBody [data-gitdiff]').forEach(row => {
      const code = xy.get(row.dataset.gitdiff) || '  ', staged = code[0] !== ' ' && code[0] !== '?', unstaged = code[1] !== ' ';
      row.querySelector('.st').insertAdjacentHTML('beforebegin', `<span class="gitbtns">${unstaged ? `<button data-gstage="${esc(row.dataset.gitdiff)}" title="Stage">+</button>` : ''}${staged ? `<button data-gunstage="${esc(row.dataset.gitdiff)}" title="Unstage">−</button>` : ''}<button data-gdiscard="${esc(row.dataset.gitdiff)}" data-st="${row.dataset.st}" title="Discard changes">↺</button></span>${staged ? '<span title="staged" style="color:var(--ok)">●</span>' : ''}`);
    });
    const cur = $('#stBranch').textContent.slice(2).split(' ')[0], branches = br.stdout.split('\n').filter(Boolean);
    $('#gitBody').insertAdjacentHTML('afterbegin', `<div class="row"><select id="gitBranch" title="Switch branch">${(branches.length ? branches : [cur]).map(b => `<option ${b === cur ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select><button data-gx="branch">+ Branch</button><button data-gx="fetch">Fetch</button><button data-gx="stash">Stash</button><button data-gx="pop">Pop</button></div>`);
    $('#gitBody .row:nth-of-type(3)')?.insertAdjacentHTML('beforeend', '<button data-gx="commitStaged" title="Commit only staged files">Commit staged</button>');
  };
  async function gitX(kind, arg) {
    showPanel('out');
    const say = async (args, label) => { const r = await git(args); out('$ git ' + (label || args.join(' ')), 'info'); if (r.stdout.trim()) out(r.stdout.trim()); if (r.stderr.trim()) out(r.stderr.trim(), r.code ? 'error' : 'info'); if (!r.code) toast('git ' + args[0] + ' ✔'); return r.code; };
    if (kind === 'stage') await say(['add', '--', arg]);
    if (kind === 'unstage') await say(['restore', '--staged', '--', arg]);
    if (kind === 'discard') {
      const st = arg[1];
      if (!confirm(st === 'U' ? `Move the new file "${arg[0]}" to the Recycle Bin?` : `Discard all changes to "${arg[0]}"? This cannot be undone (local history may still have it).`)) return;
      if (st === 'U') { await D.trash(abs(arg[0])); S.files.delete(arg[0]); }
      else { await say(['restore', '--source=HEAD', '--staged', '--worktree', '--', arg[0]]); const f = S.files.get(arg[0]); if (f?.model && !isDirty(arg[0])) { f.model.setValue(await D.read(abs(arg[0]))); f.savedVersion = f.model.getAlternativeVersionId(); } }
      refreshTree();
    }
    if (kind === 'switch') await say(['switch', arg]);
    if (kind === 'branch') { const name = await askText('New branch name:'); if (name) await say(['switch', '-c', name.trim().replace(/\s+/g, '-')]); }
    if (kind === 'fetch') await say(['fetch', '--all', '--prune']);
    if (kind === 'stash') { await saveAll(); await say(['stash', 'push', '-u', '-m', 'Nova Code Forge stash ' + new Date().toLocaleString()]); }
    if (kind === 'pop') await say(['stash', 'pop']);
    if (kind === 'commitStaged') { const msg = $('#gitMsg')?.value.trim(); if (!msg) return toast('Type a commit message first.'); await say(['commit', '-m', msg], `commit -m "${msg}"`); }
    if (['switch', 'stash', 'pop', 'discard'].includes(kind)) { for (const p of [...S.open]) { const f = S.files.get(p); if (f?.src === 'fs' && f.model && !isDirty(p)) { try { const t = await D.read(abs(p)); if (t !== f.model.getValue()) { f.model.setValue(t); f.savedVersion = f.model.getAlternativeVersionId(); } } catch { closeTab(p, true); } } } refreshTree(); }
    refreshGit();
  }
  let blameTimer;
  function blameSoon() {
    clearTimeout(blameTimer); $('#stBlame').textContent = '';
    if (!CFG.gitBlame || !IS_DESK || !S.rootPath || !$('#stBranch').textContent || S.files.get(S.active)?.src !== 'fs' || isDirty(S.active)) return;
    blameTimer = setTimeout(async () => {
      const line = ed().getPosition()?.lineNumber, path = S.active; if (!line) return;
      const r = await git(['blame', '-L', `${line},${line}`, '--porcelain', '--', path]);
      if (r.code || path !== S.active) return;
      const get = k => (r.stdout.match(new RegExp('^' + k + ' (.*)$', 'm')) || [])[1] || '';
      const who = get('author'), when = +get('author-time') * 1000;
      $('#stBlame').textContent = who === 'Not Committed Yet' ? '' : `👤 ${who}, ${timeAgo(when)} · ${get('summary').slice(0, 50)}`;
    }, 600);
  }

  /* ======================= tabs: context menu, middle-click, drag to reorder ======================= */
  const origRenderTabs = renderTabs;
  window.renderTabs = () => { origRenderTabs(); document.querySelectorAll('#tabs .tab').forEach(t => (t.draggable = true)); };
  $('#tabs').addEventListener('contextmenu', e => {
    const t = e.target.closest('.tab'); if (!t) return; e.preventDefault();
    const p = t.dataset.path, i = S.open.indexOf(p), absP = S.files.get(p)?.src === 'fs' ? abs(p) : p;
    showCtx(e.clientX, e.clientY, [
      ['Close', () => closeTab(p)], ['Close Others', () => S.open.filter(x => x !== p).forEach(x => closeTab(x))],
      ['Close to the Right', () => S.open.slice(i + 1).forEach(x => closeTab(x))], ['Close Saved', () => S.open.filter(x => !isDirty(x)).forEach(x => closeTab(x))], ['Close All', () => closeAll()], null,
      ['Copy Path', () => navigator.clipboard.writeText(absP).then(() => toast('Path copied'))], ['Copy Relative Path', () => navigator.clipboard.writeText(p).then(() => toast('Path copied'))],
      ...(S.files.get(p)?.src === 'fs' ? [['Reveal in File Explorer', () => D.reveal(absP)], ['Local History…', () => window.openFile(p).then(showHistory)]] : []),
      ['Open to the Side', () => { if (!document.body.classList.contains('split')) toggleSplit(); focusEditor(1); window.openFile(p); }],
    ]);
  });
  $('#tabs').addEventListener('auxclick', e => { const t = e.target.closest('.tab'); if (t && e.button === 1) { e.preventDefault(); closeTab(t.dataset.path); } });
  $('#tabs').addEventListener('dblclick', e => { if (e.target.id === 'tabs') newFile(''); });
  $('#tabs').addEventListener('dragstart', e => { const t = e.target.closest('.tab'); if (t) e.dataTransfer.setData('text/forge-tab', t.dataset.path); });
  $('#tabs').addEventListener('dragover', e => { const t = e.target.closest('.tab'); if (t && e.dataTransfer.types.includes('text/forge-tab')) { e.preventDefault(); document.querySelectorAll('.tab.dragover').forEach(x => x.classList.remove('dragover')); t.classList.add('dragover'); } });
  $('#tabs').addEventListener('drop', e => {
    const from = e.dataTransfer.getData('text/forge-tab'), t = e.target.closest('.tab'); if (!from || !t) return;
    e.preventDefault(); e.stopPropagation();
    S.open = S.open.filter(p => p !== from); S.open.splice(S.open.indexOf(t.dataset.path), 0, from); renderTabs();
  });

  /* ======================= drag files/folders in from Windows ======================= */
  document.addEventListener('dragover', e => { if (e.dataTransfer.types.includes('Files')) e.preventDefault(); });
  document.addEventListener('drop', async e => {
    if (!e.dataTransfer.files.length || !IS_DESK) return;
    e.preventDefault();
    for (const file of e.dataTransfer.files) {
      const p = D.pathForFile(file); if (!p) continue;
      if (await D.resolveDir('', p)) { await openFolder(p); return; } // a folder was dropped
      const root = S.rootPath && p.replace(/\\/g, '/').toLowerCase().startsWith(S.rootPath.replace(/\\/g, '/').toLowerCase() + '/') ? p.replace(/\\/g, '/').slice(S.rootPath.length + 1) : null;
      if (root && S.files.has(root)) { window.openFile(root); continue; }
      const dir = p.replace(/[\\/][^\\/]+$/, '');
      if (confirm(`Open the folder "${dir}" to edit ${file.name}?`) && await openFolder(dir)) window.openFile(file.name);
      return;
    }
  });

  /* ======================= explorer: filter + collapse all ======================= */
  $('#pane-explorer .row').insertAdjacentHTML('afterend', '<input id="treeFilter" placeholder="Filter files…">');
  $('#btnScratch').insertAdjacentHTML('beforebegin', '<button id="btnCollapse" title="Collapse all folders">⊟</button>');
  const origRenderTree = renderTree;
  window.renderTree = () => {
    origRenderTree();
    const q = ($('#treeFilter')?.value || '').toLowerCase(); if (!q) return;
    document.querySelectorAll('#tree .file').forEach(f => (f.style.display = f.dataset.path.toLowerCase().includes(q) ? '' : 'none'));
    [...document.querySelectorAll('#tree details')].reverse().forEach(d => { const any = [...d.querySelectorAll('.file')].some(f => f.style.display !== 'none'); d.style.display = any ? '' : 'none'; d.open = any; });
  };

  /* ======================= recent files, word count, focus timer ======================= */
  const origOpen = window.openFile;
  window.openFile = async (path, line) => {
    await origOpen(path, line);
    const f = S.files.get(path); if (!f?.model) return;
    if (!f.watched) { f.watched = true; watchModel(f.model); }
    renderBookmarks(path);
    if (f.src !== 'lesson') { const key = (S.rootPath || 'scratch') + '|' + path; store.set('fc.recentFiles', [key, ...store.get('fc.recentFiles', []).filter(k => k !== key)].slice(0, 30)); }
  };
  const origClose = window.closeTab;
  window.closeTab = (path, force) => { syncBookmarks(path); origClose(path, force); };
  function recentFiles() {
    const pre = (S.rootPath || 'scratch') + '|';
    const list = store.get('fc.recentFiles', []).filter(k => k.startsWith(pre)).map(k => k.slice(pre.length)).filter(p => S.files.has(p));
    openModal('<h2 style="margin-top:0">Recent files</h2>' + (list.map(p => `<div class="card" data-recentfile="${esc(p)}">${icon(p)} <b>${esc(p.split('/').pop())}</b><small>${esc(p)}</small></div>`).join('') || '<p class="muted">Nothing yet.</p>'));
  }
  $('#stIndent').insertAdjacentHTML('beforebegin', '<span id="stWords"></span>');
  $('#stBranch').insertAdjacentHTML('afterend', '<span id="stBlame"></span>');
  $('#btnTheme').insertAdjacentHTML('beforebegin', '<span id="stXp" data-act2="ach" title="Achievements"></span><span id="stTimer" data-act2="timer" title="Focus timer (click to start/stop)">⏱</span>');
  const origStatus = updateStatus;
  window.updateStatus = () => {
    origStatus();
    const m = ed()?.getModel(), ext = extOf(S.active || '');
    if (m && ['md', 'markdown', 'txt'].includes(ext)) { const sel = ed().getSelection(), t = sel && !sel.isEmpty() ? m.getValueInRange(sel) : m.getValue(); $('#stWords').textContent = (t.match(/\S+/g) || []).length + ' words'; }
    else $('#stWords').textContent = '';
    blameSoon();
  };
  let timer = null;
  function toggleTimer() {
    if (timer) { clearInterval(timer.id); timer = null; $('#stTimer').textContent = '⏱'; return toast('Focus timer stopped'); }
    const end = Date.now() + (+CFG.pomodoroMinutes || 25) * 60000;
    timer = { id: setInterval(() => {
      const left = Math.max(0, end - Date.now()), m = Math.floor(left / 60000), s = Math.floor(left / 1000) % 60;
      $('#stTimer').textContent = `⏱ ${m}:${String(s).padStart(2, '0')}`;
      if (!left) { clearInterval(timer.id); timer = null; $('#stTimer').textContent = '⏱'; toast('⏰ Focus session done — take a 5 minute break!', 8000); try { new Notification('Nova Code Forge', { body: 'Focus session done — take a break!' }); } catch {} }
    }, 1000) };
    toast(`Focus timer: ${+CFG.pomodoroMinutes || 25} minutes`);
  }

  /* ======================= learning: XP, levels, streaks, achievements, daily challenge ======================= */
  const lessonXp = L => (L.guide ? 5 : L.track.includes('Practice') ? 10 : 15);
  const activity = () => store.get('fc.activity', {});
  function stats() {
    const done = LESSONS.filter(l => S.done.has(l.id)), xp = done.reduce((s, l) => s + lessonXp(l), 0);
    const level = Math.floor(Math.sqrt(xp / 25)) + 1, act = activity();
    let streak = 0; const d = new Date();
    if (!act[today()]) d.setDate(d.getDate() - 1);
    while (act[d.toLocaleDateString('en-CA')]) { streak++; d.setDate(d.getDate() - 1); }
    return { done: done.length, xp, level, next: 25 * level * level, streak, today: act[today()] || 0 };
  }
  const trackDone = t => LESSONS.filter(l => l.track === t).every(l => S.done.has(l.id));
  const snake = s => s.replace(/[A-Z]/g, c => '_' + c.toLowerCase());
  const ACH = [
    ['first', '🌱', 'First Steps', 'Complete your first lesson', s => s.done >= 1],
    ['ten', '🔟', 'Getting Going', 'Complete 10 lessons', s => s.done >= 10],
    ['fifty', '🎖️', 'Half Century', 'Complete 50 lessons', s => s.done >= 50],
    ['hundred', '💯', 'Centurion', 'Complete 100 lessons', s => s.done >= 100],
    ['250', '🚀', 'Lift-off', 'Complete 250 lessons', s => s.done >= 250],
    ['500', '🏔️', 'Summit', 'Complete 500 lessons', s => s.done >= 500],
    ['all', '👑', 'Forge Master', 'Complete every lesson', s => s.done >= LESSONS.length],
    ['foundations', '🧱', 'Solid Foundations', 'Finish the Foundations track', () => trackDone('Foundations')],
    ['core', '⚙️', 'Core Skills', 'Finish the Core skills track', () => trackDone('Core skills')],
    ['python', '🐍', 'Pythonista', 'Finish the Python track', () => trackDone('Python')],
    ['sql', '🗃️', 'Query Crafter', 'Finish the SQL track', () => trackDone('SQL')],
    ['modern', '✨', 'Modern Times', 'Finish Modern JavaScript', () => trackDone('Modern JavaScript')],
    ['bilingual', '🌐', 'Bilingual', 'Solve the same practice problem in JavaScript and Python', () => LESSONS.some(l => l.id.startsWith('jsp-') && S.done.has(l.id) && S.done.has('pyp-' + snake(l.id.slice(4))))],
    ['dp', '🧠', 'Big Brain', 'Finish a Dynamic Programming track', () => trackDone('JS Practice · Dynamic Programming') || trackDone('Python Practice · Dynamic Programming')],
    ['streak3', '🔥', 'On Fire', 'Learn 3 days in a row', s => s.streak >= 3],
    ['streak7', '⚡', 'Week Warrior', 'Learn 7 days in a row', s => s.streak >= 7],
    ['streak30', '🌋', 'Unstoppable', 'Learn 30 days in a row', s => s.streak >= 30],
    ['goal', '🎯', 'Goal Getter', 'Hit your daily lesson goal', s => s.today >= (+CFG.dailyGoal || 3)],
    ['xp1000', '⭐', 'Star Student', 'Earn 1,000 XP', s => s.xp >= 1000],
    ['xp5000', '🌟', 'Superstar', 'Earn 5,000 XP', s => s.xp >= 5000],
  ];
  function checkAchievements(silent) {
    const s = stats(), got = new Set(store.get('fc.achievements', []));
    for (const [id, ic, name] of ACH) if (!got.has(id) && ACH.find(a => a[0] === id)[4](s)) { got.add(id); if (!silent) toast(`🏆 Achievement unlocked: ${ic} ${name}`, 6000); }
    store.set('fc.achievements', [...got]);
  }
  function showAchievements() {
    const s = stats(), got = new Set(store.get('fc.achievements', []));
    openModal(`<h2 style="margin-top:0">🏆 Achievements (${got.size}/${ACH.length})</h2><p>⭐ Level <b>${s.level}</b> · ${s.xp} XP (next level at ${s.next}) · 🔥 ${s.streak}-day streak · today ${s.today}/${+CFG.dailyGoal || 3}</p>` +
      ACH.map(([id, ic, name, desc]) => `<div class="ach ${got.has(id) ? '' : 'locked'}"><span style="font-size:24px">${ic}</span><div><b>${esc(name)}</b><br><span class="info">${esc(desc)}</span></div></div>`).join(''), true);
  }
  function updateXpStatus() { const el = $('#stXp'); if (!el) return; if (!CFG.showXp) { el.textContent = ''; return; } const s = stats(); el.textContent = `⭐ Lv ${s.level} · ${s.xp} XP${s.streak ? ' · 🔥' + s.streak : ''}`; }
  function confetti() {
    if (!CFG.celebrate || CFG.reducedMotion) return;
    const c = document.createElement('canvas'); c.id = 'confetti'; c.width = innerWidth; c.height = innerHeight; document.body.append(c);
    const g = c.getContext('2d'), cols = ['#ff2a6d', '#05d9e8', '#fcee0a', '#00ff9f', '#d1f7ff', '#ff9e00'];
    const P = Array.from({ length: 140 }, () => ({ x: innerWidth / 2, y: innerHeight / 3, vx: (Math.random() - 0.5) * 14, vy: Math.random() * -12 - 2, s: 4 + Math.random() * 5, c: cols[Math.floor(Math.random() * cols.length)], r: Math.random() * 6 }));
    let n = 0;
    (function frame() {
      g.clearRect(0, 0, c.width, c.height);
      for (const p of P) { p.x += p.vx; p.y += p.vy; p.vy += 0.35; p.r += 0.2; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6); g.restore(); }
      if (++n < 90) requestAnimationFrame(frame); else c.remove();
    })();
  }
  const origMarkDone = markDone;
  window.markDone = L => {
    const fresh = !S.done.has(L.id);
    origMarkDone(L);
    if (!fresh) return;
    const act = activity(); act[today()] = (act[today()] || 0) + 1; store.set('fc.activity', act);
    const s = stats();
    if (s.today === (+CFG.dailyGoal || 3)) toast('🎯 Daily goal reached! Great work.', 5000);
    confetti(); checkAchievements(); updateXpStatus();
  };
  const fails = {};
  const origCheck = checkLesson;
  window.checkLesson = async () => {
    await origCheck();
    const L = S.lesson; if (!L || S.done.has(L.id)) return;
    if ($('#lResults .fail')) { fails[L.id] = (fails[L.id] || 0) + 1; const n = +CFG.hintAfterFails || 0; if (n && fails[L.id] >= n && !$('#lHintText').textContent) { $('#lHint')?.click(); toast('💡 Stuck? Here’s a hint.'); } }
  };
  const origOpenLesson = openLesson;
  window.openLesson = id => {
    origOpenLesson(id);
    $('#lesson').insertAdjacentHTML('beforeend', `<label class="tl" for="lNotes">📝 My notes for this lesson</label><textarea id="lNotes" rows="3" placeholder="What did you learn? What tripped you up?">${esc(store.get('fc.note.' + id, ''))}</textarea>`);
  };
  const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  function dailyChallenge() {
    const pool = LESSONS.filter(l => !l.guide && l.track.includes('Practice'));
    const L = pool[hash(today()) % pool.length];
    setView('learn'); openLesson(L.id); toast(`🎯 Today’s challenge: ${L.title}${S.done.has(L.id) ? ' (already solved — try it again!)' : ''}`);
  }
  function randomProblem() {
    const pool = LESSONS.filter(l => !l.guide && !S.done.has(l.id)); if (!pool.length) return toast('Nothing left — you did everything! 👑');
    const L = pool[Math.floor(Math.random() * pool.length)]; setView('learn'); openLesson(L.id);
  }
  function reviewLesson() {
    const pool = LESSONS.filter(l => !l.guide && S.done.has(l.id)); if (!pool.length) return toast('Finish some lessons first, then review them here.');
    const L = pool[Math.floor(Math.random() * pool.length)]; setView('learn'); openLesson(L.id); toast('🔁 Review: can you still explain how your solution works?');
  }
  const origRenderLessons = renderLessons;
  window.renderLessons = () => {
    origRenderLessons();
    const s = stats(), goal = +CFG.dailyGoal || 3;
    $('#lessonList').insertAdjacentHTML('afterbegin', `<div class="stats">⭐ Level <b>${s.level}</b> · <b>${s.xp}</b> XP <span class="info">(next at ${s.next})</span><br>🔥 Streak <b>${s.streak}</b> day${s.streak === 1 ? '' : 's'} · 🎯 Today <b>${s.today}/${goal}</b> ${s.today >= goal ? '✅' : ''}</div>
      <div class="row"><button id="lDaily">🎯 Daily challenge</button><button id="lRandom">🎲 Random</button><button id="lReview">🔁 Review</button><button id="lAch">🏆</button></div>`);
  };

  /* ======================= clicks & commands ======================= */
  document.addEventListener('click', async e => {
    const t = e.target, id = t.id;
    const acts = { btnKeybind: editKeybindings, btnExportSet: exportSettings, btnImportSet: importSettings, btnCollapse: () => { S.openDirs.clear(); store.set('fc.openDirs', []); renderTree(); },
      lDaily: dailyChallenge, lRandom: randomProblem, lReview: reviewLesson, lAch: showAchievements };
    if (acts[id]) return acts[id]();
    if (id === 'keysSave') { try { const v = JSON.parse($('#keysJson').value || '{}'); store.set('fc.keys', v); applyKeybindings(); $('#modal').style.display = 'none'; toast('Shortcuts saved'); } catch (err) { toast('Invalid JSON: ' + err.message); } return; }
    if (id === 'importGo') { try { const v = JSON.parse($('#importJson').value); if (v.settings) { CFG = { ...DEF, ...v.settings }; store.set('fc.settings', CFG); applySettings(); renderSettings(); } if (v.keybindings) { store.set('fc.keys', v.keybindings); applyKeybindings(); } $('#modal').style.display = 'none'; toast('Settings imported'); } catch (err) { toast('Invalid JSON: ' + err.message); } return; }
    if (id === 'histRestore') return restoreHistory(+t.dataset.ts);
    const h = t.closest('[data-hist]'); if (h) return compareHistory(+h.dataset.hist);
    const bm = t.closest('[data-bm]'); if (bm) { $('#modal').style.display = 'none'; return window.openFile(bm.dataset.bm, +bm.dataset.line); }
    const rf = t.closest('[data-recentfile]'); if (rf) { $('#modal').style.display = 'none'; return window.openFile(rf.dataset.recentfile); }
    if (t.dataset.gstage) return gitX('stage', t.dataset.gstage);
    if (t.dataset.gunstage) return gitX('unstage', t.dataset.gunstage);
    if (t.dataset.gdiscard) return gitX('discard', [t.dataset.gdiscard, t.dataset.st]);
    if (t.dataset.gx) return gitX(t.dataset.gx);
    const a2 = t.closest('[data-act2]'); if (a2) return a2.dataset.act2 === 'timer' ? toggleTimer() : showAchievements();
  }, true);
  document.addEventListener('change', e => { if (e.target.id === 'gitBranch') gitX('switch', e.target.value); });
  addEventListener('blur', () => { if (CFG.autoSaveOnFocusLoss) saveAll(); });

  const add = (name, key, fn) => { COMMANDS.push([name, key, fn]); if (key) { keymap.set(key, fn); KEYS.push([name, key]); } };
  add('Format Document', 'Alt+Shift+F', formatDocument);
  add('Format Document with Prettier', '', () => ed().getModel() && prettierFormat(ed().getModel()).then(ok => ok || toast('Prettier does not support this file type.')));
  add('Toggle Word Wrap', 'Alt+Z', () => setCfg('wordWrap', CFG.wordWrap === 'on' ? 'off' : 'on'));
  add('Toggle Minimap', '', () => setCfg('minimap', !CFG.minimap));
  add('Toggle Bookmark', 'Ctrl+Alt+B', toggleBookmark);
  add('Next Bookmark', 'Ctrl+Alt+J', nextBookmark);
  add('List Bookmarks', 'Ctrl+Alt+L', listBookmarks);
  add('Open Recent File…', 'Ctrl+E', recentFiles);
  add('Local History: Show File History', 'Ctrl+Alt+H', showHistory);
  add('Trim Trailing Whitespace', '', () => { const m = ed().getModel(); if (!m) return; const keep = CFG.trimTrailingWhitespace; CFG.trimTrailingWhitespace = true; const edits = []; for (let i = 1; i <= m.getLineCount(); i++) { const t = m.getLineContent(i), n = t.replace(/[ \t]+$/, '').length; if (n < t.length) edits.push({ range: new monaco.Range(i, n + 1, i, t.length + 1), text: '' }); } m.pushEditOperations([], edits, () => null); CFG.trimTrailingWhitespace = keep; });
  add('Change Language Mode…', '', async () => { const m = ed().getModel(); if (!m) return; const id = await askText('Language id (e.g. javascript, python, html, markdown, plaintext):', m.getLanguageId()); if (id) monaco.editor.setModelLanguage(m, id.trim()); });
  add('Change End of Line Sequence (LF/CRLF)', '', () => { const m = ed().getModel(); if (!m) return; const crlf = m.getEOL() === '\r\n'; m.pushEOL(crlf ? 0 : 1); toast('Line endings: ' + (crlf ? 'LF' : 'CRLF')); });
  add('Focus Timer: Start/Stop', 'Ctrl+Alt+P', toggleTimer);
  add('Git: Create Branch…', '', () => gitX('branch'));
  add('Git: Fetch', '', () => gitX('fetch'));
  add('Git: Stash Changes', '', () => gitX('stash'));
  add('Git: Pop Stash', '', () => gitX('pop'));
  add('Learn: Daily Challenge', '', dailyChallenge);
  add('Learn: Random Unsolved Problem', '', randomProblem);
  add('Learn: Review a Solved Lesson', '', reviewLesson);
  add('Learn: Achievements', '', showAchievements);
  add('Preferences: Customize Keyboard Shortcuts', '', editKeybindings);
  add('Preferences: Export Settings', '', exportSettings);
  add('Preferences: Import Settings', '', importSettings);
  add('Preferences: Next Color Theme', '', cycleTheme);
  add('View: Toggle Status Bar', '', () => setCfg('statusBar', !CFG.statusBar));
  add('View: Toggle Activity Bar', '', () => setCfg('activityBar', !CFG.activityBar));
  add('View: Move Sidebar Left/Right', '', () => setCfg('sidebarRight', !CFG.sidebarRight));
  add('Collapse Folders in Explorer', '', () => { S.openDirs.clear(); store.set('fc.openDirs', []); renderTree(); });
  for (const name of Object.keys(THEMES)) add('Color Theme: ' + name, '', () => setCfg('theme', name));
  applyKeybindings();

  /* ======================= after Monaco is ready ======================= */
  const prevReady = window.onForgeReady;
  window.onForgeReady = () => {
    for (const [name, [base, bg, , , , line, fg, dim, acc, , rules]] of Object.entries(T6)) monaco.editor.defineTheme(name, { base, inherit: true,
      rules: [{ token: 'comment', foreground: rules.comment, fontStyle: 'italic' }, { token: 'keyword', foreground: rules.keyword }, { token: 'string', foreground: rules.string }, { token: 'number', foreground: rules.number }, { token: 'type', foreground: rules.type }],
      colors: { 'editor.background': bg, 'editor.foreground': fg, 'editorLineNumber.foreground': dim, 'editorLineNumber.activeForeground': acc, 'editorCursor.foreground': acc, 'editor.lineHighlightBackground': line + '55', 'editor.selectionBackground': acc + '44' } });
    monaco.editor.getModels().forEach(m => { const p = modelPath(m); if (p) { S.files.get(p).watched = true; watchModel(m); } });
    prevReady?.();
    applySettings(); renderSettings(); checkAchievements(true); updateXpStatus();
  };
})();
