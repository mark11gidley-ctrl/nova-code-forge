// Nova Code Forge 4.0: HTTP client, SQLite browser, outline + current symbol, error explainer, concept quizzes,
// user snippets, pinned tabs, REPLs, file comparisons, presentation mode, code statistics, 36 more settings.
(() => {
  /* ======================= settings ======================= */
  const NEW = [
    ['wordWrapColumn', 'Word wrap column (for wordWrapColumn / bounded)', 'number', null, 80, 'Editor'],
    ['wrappingIndent', 'Wrapped line indent', 'select', ['same', 'indent', 'deepIndent', 'none'], 'same', 'Editor'],
    ['cursorWidth', 'Cursor width (line style, px)', 'number', null, 2, 'Editor'],
    ['roundedSelection', 'Rounded selection corners', 'bool', null, true, 'Editor'],
    ['mouseWheelScrollSensitivity', 'Mouse wheel scroll speed', 'number', null, 1, 'Editor'],
    ['fastScrollSensitivity', 'Alt + wheel fast scroll multiplier', 'number', null, 5, 'Editor'],
    ['stickyScrollMaxLines', 'Sticky scroll: max lines', 'number', null, 5, 'Editor'],
    ['unicodeHighlight', 'Highlight look-alike and invisible Unicode characters', 'bool', null, true, 'Editor'],
    ['bracketPairColorization', 'Rainbow bracket colors', 'bool', null, true, 'Editor'],
    ['highlightActiveIndentation', 'Highlight the active indent guide', 'bool', null, true, 'Editor'],
    ['renderFinalNewline', 'Show the final newline line number', 'select', ['on', 'dimmed', 'off'], 'on', 'Editor'],
    ['foldingStrategy', 'Folding strategy', 'select', ['auto', 'indentation'], 'auto', 'Editor'],
    ['showUnused', 'Fade unused code', 'bool', null, true, 'Editor'],
    ['showDeprecated', 'Strike through deprecated APIs', 'bool', null, true, 'Editor'],
    ['overviewRulerBorder', 'Border on the scrollbar overview', 'bool', null, true, 'Editor'],
    ['hideCursorInOverviewRuler', 'Hide cursor marker in the overview ruler', 'bool', null, false, 'Editor'],
    ['editorPaddingTop', 'Space above the first line (px)', 'number', null, 0, 'Editor'],
    ['scrollbarSize', 'Scrollbar size (px)', 'number', null, 14, 'Editor'],
    ['findSeed', 'Find: start with the selected text', 'select', ['always', 'selection', 'never'], 'always', 'Editor'],
    ['findInSelection', 'Find: search inside the selection', 'select', ['never', 'always', 'multiline'], 'never', 'Editor'],
    ['findLoop', 'Find: wrap around at the end', 'bool', null, true, 'Editor'],
    ['definitionPeek', 'Ctrl+click opens definitions in a peek window', 'bool', null, false, 'Editor'],
    ['autoSurround', 'Wrap selection when typing brackets/quotes', 'select', ['languageDefined', 'quotes', 'brackets', 'never'], 'languageDefined', 'IntelliSense'],
    ['autoClosingDelete', 'Delete auto-closed pairs together', 'select', ['auto', 'always', 'never'], 'auto', 'IntelliSense'],
    ['autoClosingOvertype', 'Type over auto-closed characters', 'select', ['auto', 'always', 'never'], 'auto', 'IntelliSense'],
    ['snippetSuggestions', 'Snippets in suggestions', 'select', ['inline', 'top', 'bottom', 'none'], 'inline', 'IntelliSense'],
    ['suggestSelection', 'Pre-select suggestion', 'select', ['first', 'recentlyUsed', 'recentlyUsedByPrefix'], 'first', 'IntelliSense'],
    ['suggestPreview', 'Preview the suggestion inline', 'bool', null, false, 'IntelliSense'],
    ['errorExplainer', 'Explain common error messages in plain English', 'bool', null, true, 'Run & terminal'],
    ['presentationFontSize', 'Presentation mode font size', 'number', null, 22, 'Appearance'],
    ['httpTimeout', 'HTTP client timeout (ms)', 'number', null, 30000, 'HTTP & data'],
    ['httpFollowRedirects', 'HTTP client follows redirects', 'bool', null, true, 'HTTP & data'],
    ['sqlRowLimit', 'SQLite browser row limit', 'number', null, 500, 'HTTP & data'],
    ['outlineSort', 'Outline order', 'select', ['position', 'name'], 'position', 'HTTP & data'],
    ['breadcrumbSymbol', 'Show the current function/class in the status bar', 'bool', null, true, 'HTTP & data'],
    ['quizShuffle', 'Shuffle quiz answers', 'bool', null, false, 'Learning'],
  ];
  for (const [k, label, type, opts, def, cat] of NEW) { SETTINGS.push([k, label, type, opts]); DEF[k] = def; SETTING_CAT[k] = cat; }
  SETTING_CATS.splice(SETTING_CATS.indexOf('Learning'), 0, 'HTTP & data');
  SETTINGS.find(s => s[0] === 'wordWrap')[3] = ['off', 'on', 'wordWrapColumn', 'bounded'];
  CFG = { ...DEF, ...CFG };
  const prevApply = applySettings;
  window.applySettings = () => {
    prevApply();
    if (!window.monaco) return;
    eds.forEach(e => e.updateOptions({ wordWrapColumn: +CFG.wordWrapColumn || 80, wrappingIndent: CFG.wrappingIndent, cursorWidth: +CFG.cursorWidth || 2, roundedSelection: !!CFG.roundedSelection,
      mouseWheelScrollSensitivity: +CFG.mouseWheelScrollSensitivity || 1, fastScrollSensitivity: +CFG.fastScrollSensitivity || 5,
      stickyScroll: { enabled: !!CFG.stickyScroll, maxLineCount: +CFG.stickyScrollMaxLines || 5 }, unicodeHighlight: { ambiguousCharacters: !!CFG.unicodeHighlight, invisibleCharacters: !!CFG.unicodeHighlight },
      bracketPairColorization: { enabled: !!CFG.bracketPairColorization }, guides: { bracketPairs: !!CFG.bracketGuides, indentation: !!CFG.indentGuides, highlightActiveIndentation: !!CFG.highlightActiveIndentation },
      renderFinalNewline: CFG.renderFinalNewline, foldingStrategy: CFG.foldingStrategy, showUnused: !!CFG.showUnused, showDeprecated: !!CFG.showDeprecated,
      overviewRulerBorder: !!CFG.overviewRulerBorder, hideCursorInOverviewRuler: !!CFG.hideCursorInOverviewRuler, padding: { top: +CFG.editorPaddingTop || 0 },
      scrollbar: { verticalScrollbarSize: +CFG.scrollbarSize || 14, horizontalScrollbarSize: +CFG.scrollbarSize || 14 },
      find: { seedSearchStringFromSelection: CFG.findSeed, autoFindInSelection: CFG.findInSelection, loop: !!CFG.findLoop }, definitionLinkOpensInPeek: !!CFG.definitionPeek,
      autoSurround: CFG.autoSurround, autoClosingDelete: CFG.autoClosingDelete, autoClosingOvertype: CFG.autoClosingOvertype,
      snippetSuggestions: CFG.snippetSuggestions, suggestSelection: CFG.suggestSelection, suggest: { preview: !!CFG.suggestPreview } }));
  };

  /* ======================= helpers ======================= */
  const modal = (html, wide) => { $('#modal').style.display = 'flex'; const box = $('#modalBox'); box.className = 'box' + (wide ? ' wide' : ''); box.innerHTML = html + '<div class="row" style="padding:12px 0 0"><button id="btnModalClose">Close (Esc)</button></div>'; box.scrollTop = 0; return box; };
  const closeModal = () => ($('#modal').style.display = 'none');
  const showDiffText = (a, b, title, lang = 'plaintext') => {
    closeModal(); $('#diff').style.display = 'grid'; $('#diffTitle').textContent = title;
    diffEditor ||= monaco.editor.createDiffEditor($('#diffEd'), { automaticLayout: true, renderSideBySide: true });
    const prev = diffEditor.getModel();
    diffEditor.setModel({ original: monaco.editor.createModel(a, lang), modified: monaco.editor.createModel(b, lang) });
    prev?.original.dispose(); prev?.modified.dispose();
  };
  const insertText = text => { const e = ed(); if (!e.getModel()) return; e.executeEdits('forge', e.getSelections().map(range => ({ range, text, forceMoveMarkers: true }))); e.focus(); };
  const addView = (id, icon, title, after) => {
    const b = document.createElement('button'); Object.assign(b, { title, textContent: icon }); b.setAttribute('aria-label', title); b.dataset.view = id;
    document.querySelector(`#activity button[data-view="${after}"]`).after(b);
    const p = document.createElement('section'); p.className = 'pane'; p.id = 'pane-' + id; $('#side').append(p);
  };
  addView('outline', '🧭', 'Outline (Ctrl+Shift+O for quick jump)', 'search');
  addView('http', '🌐', 'HTTP client', 'debug');
  document.head.insertAdjacentHTML('beforeend', `<style>
    .sym { padding:2px 8px; cursor:pointer; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-size:12.5px; } .sym:hover { background:var(--tab); } .sym .k { color:var(--acc); display:inline-block; width:16px; }
    .http-row { display:flex; gap:6px; padding:0 12px 6px; } .http-row select { width:auto; } #httpOut pre { max-height:45vh; overflow:auto; white-space:pre-wrap; word-break:break-all; margin:0 12px; font-size:12px; }
    .st2xx { color:var(--ok); } .st4xx, .st5xx { color:var(--bad); } .st3xx { color:var(--warn); }
    table.grid { border-collapse:collapse; font:12px Consolas, monospace; } table.grid th, table.grid td { border:1px solid var(--line); padding:3px 6px; text-align:left; max-width:320px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } table.grid th { background:var(--tab); position:sticky; top:0; }
    .qz { margin:10px 0; } .qz p { margin:4px 0; } .qz label.chk { color:var(--fg); padding:2px 0; } .qwhy { font-size:12px; margin:4px 0 0 4px; }
    .tab .pin { font-size:10px; }
    body.present #status, body.present #activity, body.present #side { display:none !important; }
  </style>`);

  /* ======================= concept quizzes ======================= */
  const prevOpenLesson = openLesson;
  window.openLesson = id => {
    prevOpenLesson(id);
    const L = S.lesson; if (!L?.quiz) return;
    const order = n => { const a = [...Array(n).keys()]; if (CFG.quizShuffle) for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    $('#lRead')?.closest('.row')?.replaceWith(Object.assign(document.createElement('div'), { id: 'quiz', innerHTML: L.quiz.map((q, i) =>
      `<div class="qz" data-q="${i}"><p><b>${i + 1}.</b> ${q.q}</p>${order(q.options.length).map(j => `<label class="chk"><input type="radio" name="q${i}" value="${j}"> ${q.options[j]}</label>`).join('')}<div class="qwhy"></div></div>`).join('') +
      '<div class="row" style="padding:8px 0"><button class="primary" id="quizCheck">Check answers</button></div>' }));
  };
  function checkQuiz() {
    const L = S.lesson; let right = 0, missing = 0;
    L.quiz.forEach((q, i) => {
      const pick = document.querySelector(`input[name="q${i}"]:checked`), box = document.querySelector(`.qz[data-q="${i}"] .qwhy`);
      if (!pick) { missing++; box.innerHTML = '<span class="warn">Pick an answer.</span>'; return; }
      const ok = +pick.value === q.answer; right += ok;
      box.innerHTML = ok ? `<span class="ok">✔ Correct.</span> ${q.why}` : `<span class="error">✖ Not quite.</span> Correct: <b>${q.options[q.answer]}</b> — ${q.why}`;
    });
    if (missing) return toast(`${missing} question(s) unanswered`);
    $('#lResults').innerHTML = `<p class="${right === L.quiz.length ? 'done' : 'error'}"><b>${right}/${L.quiz.length} correct</b>${right === L.quiz.length ? ' — quiz complete! 🎉' : ' — review the explanations and try again.'}</p>`;
    if (right === L.quiz.length) markDone(L);
  }

  /* ======================= error explainer ======================= */
  const EXPLAIN = [
    [/(?:ReferenceError: )?([\w$]+) is not defined/, m => `“${m[1]}” doesn’t exist yet — check the spelling and capitalization, or declare it (let/const, or define it in Python) before using it.`],
    [/Cannot read propert(?:y|ies) of (undefined|null)/, m => `You used “.something” on a value that is ${m[1]}. The variable is empty at that moment — log it just before that line.`],
    [/([\w$.]+) is not a function/, m => `“${m[1]}” isn’t a function — a misspelled method name, or the value isn’t the type you expect.`],
    [/Assignment to constant variable/, () => 'A const can’t be reassigned — use let if the value needs to change.'],
    [/Unexpected end of input|unexpected EOF|was never closed/, () => 'Something was opened and never closed: a {, (, [ or a quote. Code folding and bracket colours help find it.'],
    [/Unexpected token|Unexpected identifier|missing \) after argument list/, () => 'Syntax error: a bracket, quote, comma or operator is missing or extra near the reported spot.'],
    [/Maximum call stack size exceeded|RecursionError/, () => 'Infinite recursion: the function keeps calling itself. Check the base case is reachable.'],
    [/NameError: name '(\w+)' is not defined/, m => `Python doesn’t know “${m[1]}”: a typo, a missing import, or it’s defined later / inside another function.`],
    [/IndentationError|TabError|unexpected indent|expected an indented block/, () => 'Python indentation is off. Use 4 spaces consistently; the line after a “:” must be indented.'],
    [/SyntaxError: (?:invalid syntax|expected ':')/, () => 'Python syntax error: often a missing “:” after if/for/def/class, an unmatched bracket, or = instead of ==.'],
    [/can only concatenate str|unsupported operand type|must be str, not|can't multiply sequence/, () => 'You mixed text and numbers. Convert first: str(x) / int(s) (JavaScript: String(x) / Number(s)).'],
    [/ZeroDivisionError|division by zero/, () => 'Division by zero — check the divisor before dividing.'],
    [/IndexError: (?:list|string|tuple) index out of range/, () => 'That index is past the end. Valid indexes are 0 … len − 1.'],
    [/KeyError: (.+)/, m => `The key ${m[1]} isn’t in the dictionary. Use d.get(key, default) or check “key in d” first.`],
    [/AttributeError: '(\w+)' object has no attribute '(\w+)'/, m => `A ${m[1]} has no “${m[2]}”. Typo, or the value isn’t the type you think (print(type(x))).`],
    [/ModuleNotFoundError: No module named '([\w.]+)'/, m => `Install it in the terminal: py -m pip install ${m[1].split('.')[0]} (the package name can differ from the import name).`],
    [/Cannot find module '([^']+)'/, m => `Node can’t find “${m[1]}”. Run npm install, or fix the relative path (./file.js).`],
    [/ValueError: invalid literal for int\(\)/, () => 'int() got text that isn’t a whole number. Strip spaces and check the input first.'],
    [/UnboundLocalError/, () => 'Assigning to a name inside a function makes it local. Pass it in as a parameter and return the new value instead.'],
    [/TypeError: .*missing \d+ required positional argument/, () => 'You called a function with too few arguments — compare the call with the def line.'],
    [/TypeError: .*takes \d+ positional arguments? but \d+ (?:were|was) given/, () => 'Too many arguments. For methods, remember Python passes self automatically.'],
    [/Cannot use import statement outside a module/, () => 'Use a .mjs file, or add "type": "module" to package.json (or use require()).'],
    [/await is only valid in async functions/, () => 'await only works inside an async function (or at the top of an ES module).'],
    [/EADDRINUSE/, () => 'That port is already in use — stop the other server or choose another port.'],
    [/is not recognized as|not installed or not on PATH|command not found/, () => 'Program not found. Install it (e.g. python.org / nodejs.org), make sure it’s on PATH, then restart Nova Code Forge.'],
    [/ENOENT|No such file or directory|FileNotFoundError/, () => 'File or folder not found — check the path and the current folder (pwd).'],
    [/EACCES|EPERM|Permission denied|PermissionError/, () => 'No permission: the file may be open in another program, read-only, or need admin rights.'],
    [/Timed out after \d+s/, () => 'It ran too long — usually an infinite loop. Make sure each loop changes something its condition checks.'],
  ];
  const recent = new Map();
  function explain(text, print) {
    if (!CFG.errorExplainer || !text || text.length > 20000) return;
    for (const [re, fn] of EXPLAIN) {
      const m = text.match(re); if (!m) continue;
      const msg = '💡 ' + fn(m);
      if (Date.now() - (recent.get(msg) || 0) < 10000) return;
      recent.set(msg, Date.now()); print(msg); return;
    }
  }
  const prevOut = out;
  window.out = (text, cls = '') => { prevOut(text, cls); if (cls === 'error' || cls === 'err' || /Error|error:/.test(text)) explain(String(text), t => prevOut(t, 'info')); };
  const prevTerm = termPrint;
  window.termPrint = (text, cls = '') => { prevTerm(text, cls); if (cls === 'err' || /Error|not recognized|EADDRINUSE|ENOENT/.test(text)) explain(String(text), t => prevTerm(t + '\n', 'info')); };

  /* ======================= outline & current symbol ======================= */
  const JS = [[/^\s*(?:export\s+)?(?:default\s+)?(?:async\s+)?function\s*\*?\s*([\w$]+)/, 'ƒ'], [/^\s*(?:export\s+)?(?:default\s+)?class\s+([\w$]+)/, '◆'],
    [/^\s*(?:export\s+)?(?:const|let|var)\s+([\w$]+)\s*=\s*(?:async\s*)?(?:function\b|\([^)]*\)\s*=>|[\w$]+\s*=>)/, 'ƒ'],
    [/^\s+(?:static\s+)?(?:async\s+)?(?:get\s+|set\s+)?(?!(?:if|for|while|switch|catch|return|function)\b)([\w$#]+)\s*\([^)]*\)\s*\{/, '·']];
  const RULES = { javascript: JS, typescript: JS, python: [[/^\s*(?:async\s+)?def\s+(\w+)/, 'ƒ'], [/^\s*class\s+(\w+)/, '◆']],
    markdown: [[/^(#{1,6})\s+(.+)/, '#']], css: [[/^\s*([^{}@/\s][^{]*?)\s*\{/, '▸']], scss: [[/^\s*([^{}@/\s][^{]*?)\s*\{/, '▸']], less: [[/^\s*([^{}@/\s][^{]*?)\s*\{/, '▸']],
    html: [[/<(?:h[1-6]|section|nav|main|header|footer)\b[^>]*\bid="([^"]+)"/i, '#'], [/<(h[1-6])[^>]*>([^<]+)/i, 'H']] };
  function symbols(model) {
    const rules = RULES[model.getLanguageId()]; if (!rules) return [];
    const out = [], tab = +CFG.tabSize || 2;
    model.getLinesContent().forEach((line, i) => {
      for (const [re, k] of rules) {
        const m = line.match(re); if (!m) continue;
        const md = k === '#' && model.getLanguageId() === 'markdown', h = k === 'H';
        out.push({ name: (md || h ? m[2] : m[1]).trim(), kind: md ? '#' : h ? m[1].toUpperCase() : k, line: i + 1,
          depth: md ? m[1].length - 1 : h ? +m[1][1] - 1 : Math.floor(line.replace(/\t/g, ' '.repeat(tab)).search(/\S/) / tab) });
        break;
      }
    });
    return out;
  }
  let outTimer;
  function renderOutline() {
    const pane = $('#pane-outline'); if (!pane.classList.contains('on')) return;
    const m = ed()?.getModel(), q = ($('#outlineQ')?.value || '').toLowerCase(), focus = document.activeElement?.id === 'outlineQ';
    let list = m ? symbols(m) : [];
    if (CFG.outlineSort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (q) list = list.filter(s => s.name.toLowerCase().includes(q));
    pane.innerHTML = `<h2><span>Outline</span><span>${esc(S.active?.split('/').pop() || '')}</span></h2><div class="row"><input id="outlineQ" placeholder="Filter symbols…" value="${esc(q)}"></div>` +
      (list.map(s => `<div class="sym" data-symline="${s.line}" style="padding-left:${8 + (CFG.outlineSort === 'name' ? 0 : s.depth) * 12}px" title="line ${s.line}"><span class="k">${s.kind}</span>${esc(s.name)} <span class="info">${s.line}</span></div>`).join('') ||
        `<div class="muted">${m ? 'No symbols found. Outline supports JS/TS, Python, Markdown, CSS and HTML.' : 'Open a file to see its outline.'}</div>`);
    if (focus) { const i = $('#outlineQ'); i.focus(); i.setSelectionRange(q.length, q.length); }
  }
  const outlineSoon = () => { clearTimeout(outTimer); outTimer = setTimeout(renderOutline, 300); };
  const prevStatus = updateStatus;
  window.updateStatus = () => {
    prevStatus();
    const m = ed()?.getModel(), line = ed()?.getPosition()?.lineNumber;
    if (!CFG.breadcrumbSymbol || !m || !line) return;
    const cur = symbols(m).filter(s => s.line <= line && s.kind !== '#' || (s.kind === '#' && s.line <= line)).pop();
    if (cur) $('#stFile').textContent += ' › ' + cur.name;
  };

  /* ======================= HTTP client ======================= */
  const httpHist = () => store.get('fc.http', []);
  function renderHttp(fill) {
    const h = fill || httpHist()[0] || { method: 'GET', url: 'https://httpbin.org/get', headers: 'Accept: application/json', body: '' };
    $('#pane-http').innerHTML = `<h2>HTTP client</h2>
      <div class="http-row"><select id="httpMethod">${['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'].map(m => `<option ${m === h.method ? 'selected' : ''}>${m}</option>`).join('')}</select><input id="httpUrl" value="${esc(h.url)}" placeholder="https://…"></div>
      <div class="row"><label class="tl" style="margin:0">Headers (Key: Value per line)</label><textarea id="httpHeaders" rows="3" spellcheck="false">${esc(h.headers)}</textarea></div>
      <div class="row"><label class="tl" style="margin:0">Body</label><textarea id="httpBody" rows="5" spellcheck="false" placeholder='{"name": "Ada"}'>${esc(h.body)}</textarea></div>
      <div class="row"><button class="primary" id="httpSend">Send (Ctrl+Enter)</button><button id="httpCurl">Copy as curl</button><button id="httpFetch">Copy as fetch()</button></div>
      <div id="httpOut"></div>
      <div class="track"><span>History</span></div>${httpHist().map((x, i) => `<div class="hit" data-httph="${i}"><b>${esc(x.method)}</b> ${esc(x.url)}</div>`).join('') || '<div class="muted">Requests you send appear here.</div>'}
      <p class="muted">Requests are sent from your PC (no browser CORS limits). Don’t paste secrets you wouldn’t want saved in history.</p>`;
  }
  const httpForm = () => ({ method: $('#httpMethod').value, url: $('#httpUrl').value.trim(), headers: $('#httpHeaders').value, body: $('#httpBody').value });
  const parseHeaders = t => Object.fromEntries(t.split('\n').map(l => l.match(/^\s*([^:]+?)\s*:\s*(.*)$/)).filter(Boolean).map(m => [m[1], m[2]]));
  async function sendHttp() {
    if (!IS_DESK) return toast('The HTTP client needs the desktop app.');
    const f = httpForm(); if (!f.url) return toast('Enter a URL');
    $('#httpOut').innerHTML = '<div class="muted">Sending…</div>';
    store.set('fc.http', [f, ...httpHist().filter(x => !(x.method === f.method && x.url === f.url))].slice(0, 20));
    const r = await D.http({ method: f.method, url: f.url, headers: parseHeaders(f.headers), body: f.body, timeout: +CFG.httpTimeout || 30000, follow: !!CFG.httpFollowRedirects });
    if (r.error) { $('#httpOut').innerHTML = `<div class="muted error">✖ ${esc(r.error)} (${r.ms} ms)</div>`; explain(r.error, t => toast(t, 8000)); return; }
    let body = r.body; try { body = JSON.stringify(JSON.parse(r.body), null, 2); } catch {}
    window.__httpLast = body;
    $('#httpOut').innerHTML = `<div class="row"><b class="st${String(r.status)[0]}xx">${r.status} ${esc(r.statusText)}</b><span class="info">${r.ms} ms · ${(r.size / 1024).toFixed(1)} KB</span><button id="httpOpen">Open in editor</button></div>
      <details style="margin:0 12px"><summary>Headers (${Object.keys(r.headers).length})</summary><pre>${esc(Object.entries(r.headers).map(([k, v]) => k + ': ' + v).join('\n'))}</pre></details><pre>${esc(body.slice(0, 200000))}</pre>`;
  }
  const curlOf = f => `curl -X ${f.method} "${f.url}"` + Object.entries(parseHeaders(f.headers)).map(([k, v]) => ` -H "${k}: ${v.replace(/[\\"$`]/g, '\\$&')}"`).join('') + (f.body && !['GET', 'HEAD'].includes(f.method) ? ` --data '${f.body.replace(/'/g, "'\\''")}'` : '');
  const fetchOf = f => `const res = await fetch(${JSON.stringify(f.url)}, {\n  method: ${JSON.stringify(f.method)},\n  headers: ${JSON.stringify(parseHeaders(f.headers), null, 2).replace(/\n/g, '\n  ')},${f.body && !['GET', 'HEAD'].includes(f.method) ? `\n  body: ${JSON.stringify(f.body)},` : ''}\n});\nconst data = await res.json();`;

  /* ======================= SQLite browser ======================= */
  const DBX = new Set(['db', 'sqlite', 'sqlite3']);
  async function openSqlite(file) {
    if (!IS_DESK) return toast('The SQLite browser needs the desktop app.');
    file ||= await D.pickFile([{ name: 'SQLite databases', extensions: ['db', 'sqlite', 'sqlite3'] }]);
    if (!file) return;
    const t = await D.sql(file, "SELECT name, type FROM sqlite_master WHERE type IN ('table', 'view') AND name NOT LIKE 'sqlite_%' ORDER BY name", 1000);
    if (t.error) return toast('SQLite: ' + t.error);
    const first = t.rows[0]?.[0];
    const box = modal(`<h2 style="margin-top:0">🗃️ ${esc(file.split(/[\\/]/).pop())}</h2><div style="display:flex;gap:12px"><div style="min-width:160px"><div class="tl">Tables & views</div>${t.rows.map(([n, ty]) => `<div class="hit" data-sqltable="${esc(n)}">${ty === 'view' ? '👁️' : '📋'} ${esc(n)}</div>`).join('') || '<div class="muted">Empty database</div>'}</div>
      <div style="flex:1;min-width:0"><textarea id="sqlQ" rows="4" spellcheck="false" style="font-family:Consolas,monospace">${first ? esc(`SELECT * FROM "${first.replace(/"/g, '""')}" LIMIT 100;`) : ''}</textarea><div class="row" style="padding:6px 0"><button class="primary" id="sqlRun">Run (Ctrl+Enter)</button><span class="info" id="sqlInfo"></span></div><div id="sqlRes" style="overflow:auto;max-height:52vh"></div></div></div>`, true);
    box.dataset.file = file;
    if (first) runSql();
  }
  async function runSql() {
    const file = $('#modalBox').dataset.file, q = $('#sqlQ').value.trim(); if (!q) return;
    if (!/^\s*(select|with|pragma|explain)\b/i.test(q) && !confirm('This query can change the database. Run it?')) return;
    $('#sqlInfo').textContent = 'Running…';
    const t0 = performance.now(), r = await D.sql(file, q, +CFG.sqlRowLimit || 500);
    if (r.error) { $('#sqlInfo').textContent = ''; $('#sqlRes').innerHTML = `<p class="error">✖ ${esc(r.error)}</p>`; return; }
    $('#sqlInfo').textContent = `${r.rows.length} row(s)${r.rows.length >= (+CFG.sqlRowLimit || 500) ? ' (limit reached)' : ''} · ${Math.round(performance.now() - t0)} ms${r.cols.length ? '' : ` · ${r.changes} change(s)`}`;
    $('#sqlRes').innerHTML = r.cols.length ? `<table class="grid"><tr>${r.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${r.rows.map(row => `<tr>${row.map(v => `<td title="${esc(v ?? 'NULL')}">${v === null ? '<i class="info">NULL</i>' : esc(v)}</td>`).join('')}</tr>`).join('')}</table>` : '<p class="ok">✔ Done</p>';
  }

  /* ======================= snippets, pinned tabs, presentation ======================= */
  let snipDisposers = [];
  function registerUserSnippets() {
    snipDisposers.forEach(d => d.dispose()); snipDisposers = [];
    for (const [lang, map] of Object.entries(store.get('fc.snippets', {}))) {
      snipDisposers.push(monaco.languages.registerCompletionItemProvider(lang, { provideCompletionItems: (model, pos) => {
        const w = model.getWordUntilPosition(pos), range = { startLineNumber: pos.lineNumber, endLineNumber: pos.lineNumber, startColumn: w.startColumn, endColumn: w.endColumn };
        return { suggestions: Object.entries(map).map(([label, body]) => ({ label, kind: monaco.languages.CompletionItemKind.Snippet, insertText: String(body), insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: 'My snippet', documentation: String(body), range })) };
      } }));
    }
  }
  const editSnippets = () => modal(`<h2 style="margin-top:0">My snippets</h2><p class="info">JSON: language → { trigger: body }. Use <code>$1</code>, <code>$2</code> for tab stops, <code>\${1:default}</code> for placeholders and <code>$0</code> for the final cursor. Languages: javascript, python, html, css, markdown, typescript, json…</p>
    <textarea id="snipJson" rows="16" style="width:100%" spellcheck="false">${esc(JSON.stringify(store.get('fc.snippets', { javascript: { clog: 'console.log("$1:", $1);$0' }, python: { pr: 'print(f"{$1=}")$0' } }), null, 2))}</textarea><div class="row" style="padding:6px 0"><button class="primary" id="snipSave">Save snippets</button></div>`, true);
  S.pinned = new Set();
  const prevTabs = renderTabs;
  window.renderTabs = () => {
    S.open = [...S.open.filter(p => S.pinned.has(p)), ...S.open.filter(p => !S.pinned.has(p))];
    prevTabs();
    for (const p of S.pinned) document.querySelector(`#tabs .tab[data-path="${CSS.escape(p)}"]`)?.insertAdjacentHTML('afterbegin', '<span class="pin" title="Pinned (double-click to unpin)">📌</span>');
  };
  const togglePin = p => { if (!p) return; S.pinned.has(p) ? S.pinned.delete(p) : S.pinned.add(p); renderTabs(); };
  $('#tabs').addEventListener('dblclick', e => { const t = e.target.closest('.tab'); if (t) togglePin(t.dataset.path); });
  let presentFont = null;
  function togglePresentation() {
    const on = document.body.classList.toggle('present');
    if (on) { presentFont = CFG.fontSize; setCfg('fontSize', +CFG.presentationFontSize || 22); } else if (presentFont) setCfg('fontSize', presentFont);
    if (IS_DESK) D.fullscreen(on);
    setTimeout(() => eds.forEach(e => e.layout()), 50);
  }

  /* ======================= file tools ======================= */
  function pickFile(title, then) {
    const files = [...S.files].filter(([p, f]) => f.src !== 'lesson' && p !== S.active).map(([p]) => p);
    const box = modal(`<h2 style="margin-top:0">${esc(title)}</h2><input id="pickQ" placeholder="Filter…"><div id="pickList" style="max-height:55vh;overflow:auto"></div>`);
    const draw = () => { const q = $('#pickQ').value.toLowerCase(); $('#pickList').innerHTML = files.filter(p => p.toLowerCase().includes(q)).slice(0, 200).map(p => `<div class="hit" data-pick="${esc(p)}">${icon(p)} ${esc(p)}</div>`).join('') || '<div class="muted">No files</div>'; };
    $('#pickQ').oninput = draw; draw(); $('#pickQ').focus();
    box.onclick = e => { const h = e.target.closest('[data-pick]'); if (h) then(h.dataset.pick); };
  }
  const compareWith = () => { if (!S.active) return toast('Open a file first.'); pickFile('Compare active file with…', async p => showDiffText(await readText(p), ed().getModel().getValue(), `${p} ↔ ${S.active}`, ed().getModel().getLanguageId())); };
  async function duplicateFile() {
    const p = S.active; if (!p || S.files.get(p)?.src === 'lesson') return;
    const dot = p.lastIndexOf('.'), def = dot > p.lastIndexOf('/') ? p.slice(0, dot) + '-copy' + p.slice(dot) : p + '-copy';
    const name = await askText('Duplicate as:', def); if (!name || S.files.has(name)) return name && toast('That file already exists.');
    const text = ed().getModel().getValue();
    if (S.rootPath) { await D.write(abs(name), text); S.files.set(name, { src: 'fs' }); }
    else if (S.rootHandle) return toast('Duplicate needs the desktop app for disk folders.');
    else { const sc = store.get('fc.scratch', DEFAULT_SCRATCH); sc[name] = text; store.set('fc.scratch', sc); S.files.set(name, { src: 'scratch' }); }
    await refreshTree(); window.openFile(name);
  }
  async function codeStats() {
    const by = {}; let files = 0, lines = 0;
    toast('Counting lines…');
    for (const [p, f] of S.files) {
      if (f.src === 'lesson' || files >= 3000) continue;
      let t; try { t = await readText(p); } catch { continue; }
      if (t.length > 2e6 || t.includes('\0')) continue;
      const e = extOf(p) || '(none)', n = t ? t.split('\n').length : 0;
      by[e] ||= { files: 0, lines: 0, blank: 0 }; by[e].files++; by[e].lines += n; by[e].blank += (t.match(/^\s*$/gm) || []).length;
      files++; lines += n;
    }
    modal(`<h2 style="margin-top:0">📊 Code statistics — ${esc(S.rootName || 'Scratch')}</h2><p>${files} files · ${lines.toLocaleString()} lines</p><table class="grid"><tr><th>Type</th><th>Files</th><th>Lines</th><th>Non-blank</th></tr>` +
      Object.entries(by).sort((a, b) => b[1].lines - a[1].lines).map(([e, v]) => `<tr><td>${icon('x.' + e)} .${esc(e)}</td><td>${v.files}</td><td>${v.lines.toLocaleString()}</td><td>${(v.lines - v.blank).toLocaleString()}</td></tr>`).join('') + '</table>', true);
  }
  const whatsNew = () => modal(`<h2 style="margin-top:0">What’s new in Nova Code Forge</h2>
    <h3>26.0 — Learner Feedback</h3><ul><li>📮 Built from the first answers to the community form: more hands-on labs, more algorithm and data labs, more cheat sheets, an online-style code playground, and Java in the cheat sheets.</li><li>🧪 <b>15 new labs per language</b> in Algorithms and Data Labs (binary search, balanced brackets, merging, running totals, rotation, climbing stairs, palindromes, word counts, flattening, transposing, Pascal’s triangle, intervals, common prefix, de-duplication, binary conversion).</li><li>🧮 <b>SQL playground</b> in Developer Mode: paste CSV tables and run SELECT queries (WHERE, GROUP BY, aggregates, ORDER BY, LIMIT) on your own computer.</li><li>📖 <b>20 more cheat sheets</b> (82 total): algorithm patterns, sorting, graphs, dynamic programming, SQL joins and aggregates, Java, Rust, Go, TypeScript, C#, testing, PowerShell and more.</li></ul>
    <h3>25.0 — Systems and Algorithms</h3><ul><li>🛰 <b>33 new labs per language</b>: a <i>Systems and Security Labs</i> track (TCP states, DNS aliases, cache keys, hashing and checksums, raw HTTP and cookies, constant-time compare, password policy, JWT payloads, IPv6, CIDR overlap) and an <i>Algorithms and Data Labs</i> track (Dijkstra, BFS, union-find, cycles, coin change, knapsack, edit distance, expression parsing and more).</li><li>🧠 25 more quizzes (networking, containers, Kubernetes, CI/CD, observability, transactions, consensus, cryptography, privacy, accessibility, concurrency, Unicode, time zones, machine learning, language-model safety…) and 81 more glossary terms (681 total).</li><li>🔐 <b>Developer Mode grows:</b> <b>100 toolbox tools</b> (regex lab, JWT lab, HTTP mock builder, cron planner, DNS and SPF/DMARC helpers, HMAC, Dockerfile hints…), <b>62 cheat sheets</b>, <b>67 config generators</b>, plus a <b>repository health check</b>, a <b>release tracker</b> (public GitHub API only) and a share-as-Gist helper.</li><li>📚 Eight new guides and two learning paths.</li></ul>
    <h3>24.0 — Developer Toolkit</h3><ul><li>🧰 <b>55 new labs per language</b>: a new <i>Developer Toolkit Labs</i> track (conventional commits, release bumps, path normalising, Base64 by hand, query strings, debounce and throttle, CLI arguments, JSON paths, text tables, diff, fuzzy match) and 26 more <i>Cloud and DevOps Labs</i> (CIDR and subnets, firewall rules, Kubernetes quantities, autoscaling, image references, Terraform-style plans, SLA maths, backup retention, ARNs, Prometheus lines).</li><li>🧠 25 more quizzes (Terraform, Helm, service mesh, serverless, Kafka, NoSQL, SQL, advanced Git, regex, Bash, testing, design patterns, OWASP, cloud networking, FinOps and more) and 113 more glossary terms (600 total).</li><li>🔐 <b>Developer Mode grows:</b> the toolbox now has <b>77 tools</b> (UUIDs, passwords, TOTP codes, JWT builder, subnet calculator, cron explainer, time zones, unit converter, diff, hashes and checksums, curl→fetch and more), a searchable <b>Reference Library of 38 cheat sheets</b>, a <b>Snippet Vault</b> that syncs with your Gist, and <b>46 config generators</b> (Terraform, Kubernetes, GitHub Actions, GitLab CI, Caddy, Prometheus and more).</li><li>📚 Eleven new guides (Terraform, monitoring, Git workflows, safe migrations, secrets, load testing, release checklist, on call…) and two learning paths.</li></ul>
    <h3>23.0 — Cloud</h3><ul><li>☁️ <b>Cloud and DevOps Labs</b>: 51 lessons per language (cron, semver, .env, templates, CIDR, load balancing, consistent hashing, vector clocks, quorums, canary plans, SLO budgets, Apdex, histograms, rate limiters, circuit breaker, LRU cache, message queue, CORS, CSP, secret scanning, health checks, JSON logs and more).</li><li>🧠 25 cloud, DevOps and security quizzes (125 questions: cloud models, containers, Kubernetes, CI/CD, infrastructure as code, IAM, TLS, APIs, OAuth, databases, events, cost, reliability, SRE, Linux servers, data pipelines, MLOps, caching, HTTP versions and more) and 185 more glossary terms (487 total).</li><li>🔐 <b>Developer Mode</b> (password you choose, stored only as a salted hash): a toolbox of 40 tools (Base64, hashes, HMAC, JWT, JSON, YAML, CSV, regex, cron, CIDR, colours, cURL, diff, Dockerfile and Kubernetes lint, SQL formatter and more), config generators, saved API collections, GitHub console, status checker and DNS lookup. It is a local convenience lock, not strong security.</li><li>☁ <b>Gist sync</b> of your progress through your own GitHub account (no extra server), and <b>share links</b> for lessons and code.</li><li>📚 Eleven new guides (Docker, Kubernetes, CI pipelines, incident playbook, cloud security checklist, API design and more) and two new learning paths.</li></ul>
    <h3>22.0 — Grandmaster</h3><ul><li>🧮 <b>Algorithms II</b>: 30 lessons per language (KMP, Z-array, Rabin–Karp, segment tree, Kruskal, Floyd–Warshall, bitmask DP and more).</li><li>🔧 <b>Build It Yourself</b>: 18 per language (tokenizer, calculator, regex matcher, transactional store, undo/redo, tiny stack machine).</li><li>🎮 <b>Game Programming</b> +14 and 🛡️ <b>Web and Security Labs</b> 14 per language.</li><li>🧠 13 more engineering-concept quizzes (65 questions) and a glossary grown to 302 terms.</li><li>📝 <b>Full Mock Exam</b> (40 questions, 45 minutes), 🏅 <b>Milestones &amp; Certificate</b>, 🛠️ <b>Capstone Project Checklists</b>, five new guides and eight new learning paths.</li></ul>
    <h3>21.0 — Monarch</h3><ul><li>🧱 <b>Data Structures from Scratch</b>: 19 lessons per language. Build a stack, queue, linked list, deque, ring buffer, hash map, dynamic array, min-heap, priority queue, binary search tree, graph, union-find, counter, matrix, event emitter, Fenwick tree, memoize, debounce and throttle yourself, checked by tests.</li><li>💼 <b>Interview Patterns IV</b>: 17 more problems per language (maximum product, Floyd duplicate, next permutation, intervals, greedy scheduling, grid dynamic programming, subset sum, BFS word ladder, merging k lists).</li><li>🎮 <b>Game Programming II</b>: 14 more lessons per language (easing, frame-rate-independent camera, ballistics, tile-map sliding, steering, flocking, flow fields, dialogue state machines, save versioning, seeded combat, level curves, coyote time, input buffering).</li><li>🧠 <b>Engineering Concepts</b>: 12 short lessons with 60 questions (Git, testing, HTTP and REST, authentication, web performance, JavaScript and Python internals, TypeScript, containers and CI/CD, machine learning, clean code, system design).</li><li>📖 <b>Glossary</b> of 169 checked definitions with search, plus <b>Flashcards</b> with spaced review.</li><li>📝 <b>Exam Mode</b>, <b>Skill Check</b>, <b>Weak-Spot Review</b>, <b>Skill Profile</b>, <b>Daily Challenge</b> and a <b>12-week Study Planner</b>.</li><li>📚 Nine new guides (debugging, reading code, learning plan, URL-shortener design, game jams, Git, testing, code review, career roadmap) and four new learning paths.</li></ul>
    <h3>20.0 — Get hired</h3><ul><li>💼 <b>Interview Patterns</b>: 55 classic problems in JavaScript <i>and</i> Python (hash maps, two pointers, windows, stacks, trees, graphs, dynamic programming, backtracking, heaps, bit tricks, LRU cache, trie, rate limiter), each naming the pattern, its cost and the trap.</li><li>🎮 <b>Game Programming</b>: 25 lessons per language (delta time, lerp, collision, fixed timestep, state machines, object pools, seeded randomness, A*, spatial hash, ECS, netcode interpolation, line of sight).</li><li>🧠 <b>Hire-Ready Concepts</b> (14) and <b>Game Development Concepts</b> (10): interview method, complexity, systems, databases, behavioural interviews, portfolios, game loop, rendering, physics, networking, AI, performance, careers.</li><li>🏁 New learning paths (<b>Get Hired</b>, <b>Game Programmer</b>), a Hire-Ready Dashboard, a 45-minute Mock Interview timer, an Interview Pattern Chooser, a hiring checklist, a frame-budget calculator and a game-maths cheat sheet.</li><li>🌍 Spanish and Japanese titles for all of it.</li></ul>
    <h3>19.9.1 — Checked and polished</h3><ul><li>✅ All ~110 older quizzes re-read against the facts; one question that contradicted its own answer was fixed.</li><li>🌍 Spanish and Japanese for the new 19.9 menus, guides and tools.</li><li>🐍🗄️ New <b>Help: Python Cheat Sheet</b> and <b>Help: SQL Cheat Sheet</b>.</li><li>🐧 Linux .tar.gz now keeps its run permissions; a missing-file error in the app server is handled quietly.</li></ul>
    <h3>19.9 — Road to mastery</h3><ul><li>🎓 <b>Foundations Course</b>: 73 short lessons in teaching order, in JavaScript <i>and</i> Python. Each one explains the idea, shows a tiny example, warns about the classic mistake, gives one sentence to remember, then a task.</li><li>🧠 <b>Mastery Concepts</b>: 25 short, checked lessons (how code runs, references, floats, Unicode, data structures, debugging, testing, async, HTTP, problem solving, readable code, secure habits) that you pass by answering questions, not by typing code.</li><li>🔮 <b>Predict the Output</b>: 14 quizzes (102 snippets) whose right answers were produced by actually running the code.</li><li>🐞 <b>Debugging Drills II</b>: 17 new one-bug programs.</li><li>🏆 Two new learning paths, <b>Master JavaScript</b> and <b>Master Python</b>.</li></ul>
    <h3>19.8 — More to learn, more to use</h3><ul><li>📚 <b>40 new practice problems</b> in five tracks (Number Theory Plus, Grid Puzzles, Date &amp; Time Plus, Text Tricks, Stacks &amp; Queues Plus), each in JavaScript and Python.</li><li>🧩 <b>13 new plugins</b>: Sort &amp; Clean Lines, Case Converter, Live Text Stats, Encode &amp; Decode, Number Cruncher, Lorem Ipsum, Color Converter, Timestamp Tools, Wrap Selection, Break Reminder, Idea Jar, Line Mover, Markdown Tables.</li><li>🛠️ <b>Everyday tools</b> (F1 → “Tools:”): scratchpad, unit and number-base converters, regex tester, hash text, password generator, contrast checker, JSON formatter, countdown timer, and a searchable command cheat sheet.</li><li>🎯 <b>Study goals</b>: set a daily goal, see today’s progress, a weekly report, and export solved lessons to CSV.</li><li>⏭️ <b>Quality of life</b>: “Go to Next Unsolved Lesson” and random unsolved lessons; 6 new guides.</li><li>☁ Nova Cloud: a ready-made public server can be offered as the default so accounts work out of the box.</li></ul>
    <h3>19.7 — Nova Cloud</h3><ul><li>☁ <b>Real cloud accounts</b>: sign up or sign in (Account Center → ☁ Cloud), and your profiles follow you between devices. <b>Auto-sync</b> saves changes every 2 minutes and offers newer cloud progress when you start.</li><li>🔒 Optional <b>end-to-end encryption</b>: progress is encrypted with a passphrase before upload, so even the server cannot read it.</li><li>🖥️ The server is yours: <code>cloud/server.mjs</code> (one file, no dependencies) with Docker, Caddy (HTTPS), Render, Fly.io and systemd files. Passwords use scrypt, sessions are revocable, repeated wrong passwords lock the name, and changing your password signs out every other device.</li><li>🛠️ Also: dialogs replace the unsupported <code>prompt()</code> everywhere, and a Set-a-PIN button in Account Center → Security (19.6.1).</li></ul>
    <h3>19.6 — Account Center, safer accounts and a quality pass</h3><ul><li>🏅 <b>Account Center</b> (🏅 beside your profile, or F1 → “Account”): overview with a 26-week heat-map and study time, <b>24 extra badges</b>, a local <b>leaderboard</b> across profiles and an <b>activity log</b>.</li><li>🔐 <b>Safer PINs</b>: five wrong tries lock a profile (30 s, doubling), a one-time <b>recovery code</b>, <b>auto-lock</b> after idle minutes and a lock screen that Esc cannot skip.</li><li>💾 <b>Encrypted backups</b> (AES-256-GCM with your passphrase) of every profile, plus a <b>restore point</b> every day (last 5).</li><li>🩺 <b>Diagnostics</b>: error log, copyable report, storage manager and data-health check (F1 → “Diagnostics”).</li><li>♿ <b>Accessibility</b>: dialogs trap and return focus, icon buttons get names for screen readers, high-contrast mode, reduced-motion support and a skip link.</li><li>🧩 <b>9 more plugins</b> (65 in all): project TODO report, project stats, code metrics, duplicate finder, .env guard, streak saver, clipboard history, API tester, go-to-file — and new plugin APIs <code>workspace.list/open/exists</code>.</li></ul>
    <h3>19.5 — Spanish and Japanese, and 45 new plugins</h3><ul><li>🌐 <b>Español and 日本語</b>: the whole interface — menus, settings, commands, paths, tools, guide titles and lesson tracks — switches language instantly (F1 → “Language”, or the 🌐 button in the status bar). Monaco’s own menus follow after a restart. Lesson text stays in English.</li><li>🧩 <b>56 plugins in the gallery</b> (45 new): snippet packs, case cycler, TODO scanner, pomodoro, secret scanner, IOC extractor, URL defanger, flashcards, daily-goal nudge, JSON tools, unit converter, world clock, themes by time of day and more — with <b>search</b>, <b>category filters</b> and Spanish/Japanese names.</li><li>🔒 <b>Permissions</b>: plugins can declare what they need (files, terminal, network, clipboard) and the gallery shows it; undeclared access is blocked.</li><li>🛠️ <b>New plugin API</b>: settings forms, timers, right-click menu items, snippets, lesson events, language and theme access, clipboard and https fetch. See Guides → “Writing plugins”.</li><li>🛡️ Security hardening: every CodeQL and AI-scan finding on the web app fixed (escaping of user-controlled text in 20 places).</li></ul>
    <h3>19.4 — the Learning Hub and 21 new learning paths</h3><ul><li>🎓 <b>Learning hub</b> (button above the lesson list): <b>What next?</b> coach, 12-question <b>Find my level</b> check, <b>Level ladders</b> for JavaScript, Python, Lua and SQL, a language × level <b>grid</b>, <b>weekly goal &amp; recap</b> (copy as Markdown), <b>Level exam</b> (five unsolved lessons back to back), <b>Focus timer</b> (25/5) and a <b>Reflection journal</b>.</li><li>🪜 In every lesson: <b>Easier warm-up</b> and <b>Stretch</b> buttons jump one level down or up in the same language.</li><li>🗺️ <b>21 new learning paths</b> (30 in all): cybersecurity first steps, ethical hacker, web security tester, SOC analyst, forensics &amp; incident response, cryptography, secure coder, cloud security, bug bounty, privacy, mobile &amp; IoT, Python and Lua for security, Lua from zero, Lua game scripting, the SQL ladder, Beginner-to-Expert in JavaScript, Python and Lua, debugging and other languages.</li><li>📘 6 new study-skills guides: remembering (spacing), getting unstuck, when to level up, a weekly routine, the hub and a security path.</li><li>👤 Your hub data (weekly goal, journal, level) is saved per profile.</li></ul>
    <h3>19.3 — accounts, and the biggest cybersecurity lesson update yet</h3><ul><li>👤 <b>Accounts</b>: local learner profiles (own progress, XP, streaks and lesson code), optional PIN, avatar, export/import, and optional <b>sync to a server you run</b> (<code>scripts/sync-server.mjs</code>). F1 → “Account: Profiles &amp; Sync…”.</li><li>🛡️ <b>261 new lessons</b>: 80 JavaScript + 80 Python practice lessons in 10 new security tracks (Crypto Concepts, Log Forensics, Web Security, Forensics &amp; Malware Concepts, Risk &amp; Reporting incl. a CVSS 3.1 calculator, Recon &amp; Scope, Password &amp; Auth Defense, Network Protocol Parsing, Cloud &amp; Config Audit, Incident Triage), 40 Lua security lessons, 8 new courses (48 lessons: web testing lab, incident response, cryptography, secure coding, SOC, bug bounty, mobile &amp; IoT, privacy) and 13 quizzes.</li><li>📘 8 new guides, including CVSS step by step, log patterns, a hardening checklist and a rules-of-engagement checklist.</li></ul>
    <h3>19.2 — five difficulty levels, and 120 new lessons</h3><ul><li>🎚️ <b>Five levels</b> on every coding lesson: Beginner · Easy · Medium · Hard · Expert (all 2,400+ lessons levelled). New level and language filter chips and per-level progress at the top of the lesson list; “Pick a lesson by difficulty” now offers all five.</li><li>🆕 <b>120 new lessons</b>: six new problems for <b>JavaScript, Python, Lua and SQL</b> at <b>every</b> level (30 JS + 30 Python pairs, 30 Lua, 30 SQL on a new company database — from one-liners up to N-Queens, knapsack, regex matching, window functions and recursive queries).</li><li>📘 5 new guides: the levels explained, a ladder through all four languages, dynamic programming, graph search, SQL window functions.</li></ul>
    <h3>19.1 — real Lua, and a much bigger security library</h3><ul><li>🌙 <b>Lua is here</b>: write and run real Lua 5.3 inside the lessons (no install; built-in engine). <b>128 Lua practice problems</b> in 9 tracks (Basics, Tables, Functions &amp; Closures, Strings, Metatables &amp; OOP, Algorithms, Game Logic, Security, Utilities), a <b>16-lesson Lua course</b>, a <b>6-lesson Lua for Game Scripting</b> course, 8 Lua quizzes and 10 Lua guides (cheat sheets, patterns, LÖVE, Roblox Luau, Neovim).</li><li>🛡️ <b>5 more security courses</b> (30 lessons): Ethical Hacking Methodology, Cloud Security, Malware Analysis Concepts, Social Engineering Defence, Windows &amp; Active Directory Defence.</li><li>🧩 <b>30 new practice problems</b> (JavaScript and Python): Network Defense, Secure Input, CTF Warmups.</li><li>📝 8 new security quizzes and 10 new guides (OWASP Top 10, nmap for defenders, incident playbooks, hardening checklists, bug-bounty start, security headers, a 12-month roadmap).</li></ul>
    <h3>19.0 — the lessons &amp; cybersecurity release</h3><ul><li>🎓 <b>7 new courses (46 lessons):</b> Networking for Security, Linux for Security, Web Application Security, Secure Coding, Cryptography, Blue Team &amp; SOC, Forensics &amp; Incident Response, each with quiz questions.</li><li>🧩 <b>31 new practice problems</b> in 3 tracks: Cybersecurity II, Cryptography Practice, Log Forensics (JavaScript and Python).</li><li>📝 <b>10 new concept quizzes</b> and <b>10 new guides</b>: ports, Linux commands, Wireshark, CTFs, pentest report, MITRE ATT&amp;CK, glossary, OSINT, threat modelling, careers.</li><li>⚖️ All content is defensive and legal-practice only: your own systems, labs and CTFs.</li></ul>
    <h3>18.0 — a newer engine</h3><ul><li>⚙️ <b>Electron 33 → 45</b> (Chromium 156): the end-of-life engine is replaced by a supported one with current security fixes, and the editor is faster and uses newer web features.</li><li>🔒 The high-severity engine advisories reported by the security audit are cleared. Build tooling updated to electron-builder 26.</li><li>✅ Every feature, lesson and tool was re-tested on the new engine.</li></ul>
    <h3>17.0 — cybersecurity and ethical hacking</h3><ul><li>🛡️ <b>Course · Cybersecurity</b>: 10 read-and-quiz lessons — the law and mindset, the CIA triad, passwords and hashing, crypto, networks, OWASP web flaws, phishing, the ethical-hacking process, incident response and legal practice (CTFs, labs).</li><li>💻 <b>Cybersecurity practice track</b>: 17 problems in JavaScript and Python — decode hex/Base64/Caesar/XOR, rate passwords, escape HTML, stop path traversal and open redirects, find brute-force IPs in logs, CIDR checks, JWT alg, constant-time compare.</li><li>🧰 <b>5 tools</b>: password entropy, security-headers checker, subnet/CIDR calculator, CTF decoder, auth-log analyser.</li><li>📚 <b>8 guides</b> and <b>4 quizzes</b>. Everything is defensive or for legal practice.</li><li>🔒 <b>Security audit extended</b>: browser extension and renderer reviewed; see SECURITY.md.</li></ul>
    <h3>16.0 — the quality release</h3><ul><li>🎯 <b>Harder to cheat, better to learn</b>: the 10 SQL lessons that can be checked also run your query on a bigger database, so a hard-coded answer no longer passes.</li><li>✅ <b>More tests</b>: 19 thin lessons gained edge-case tests (empty input, ties, zero, negatives), all verified against the reference solutions.</li><li>📖 <b>Better quizzes</b>: 24 quiz intros now say what they cover, and 13 one-word explanations are real explanations.</li><li>🔬 <b>Checked for accuracy</b>: the JavaScript and Python reference solutions were compared on 1,918 mutated inputs and agree wherever the lesson defines the behaviour.</li><li>🔒 <b>Security audit</b>: IPC calls are accepted only from the editor itself, the window is sandboxed, programs/scripts cannot be launched through “open”, permissions are denied, and the Markdown tool renders in a locked-down frame. Full report: SECURITY.md.</li><li>🛠️ <b>Audit tools</b> for contributors: <code>scripts/audit_quality.mjs</code> and <code>scripts/diff_solutions.mjs</code>.</li></ul>
    <h3>15.0 — modern look and app planning</h3><ul><li>✨ <b>Modern interface</b>: rounded corners, glass dialogs, smooth animations, slim scrollbars, gradient accents. Toggle in Settings → Appearance or F1 → “View: Toggle Modern Interface”.</li><li>🎨 <b>5 new themes</b>: Aurora, Graphite, Sunset, Paper, Mint; plus accent colours and animation levels (full / subtle / off).</li><li>🎯 <b>Quality fix</b>: quiz answers were 79% in option 2 (easy to guess); all 436 questions are now shuffled evenly, with the right answer remapped. New <code>scripts/audit_quality.mjs</code> finds thin content.</li><li>🎯 <b>Quality fix</b>: quiz answers were 79% in option 2 (easy to guess); all 436 questions are now shuffled evenly, with the right answer remapped.</li><li>🏗️ <b>6 more tested starters</b> (18 total): tic-tac-toe with minimax, expression calculator, kanban board, text adventure, URL shortener, quiz app.</li><li>🧭 <b>App Blueprint</b>: answer 4 questions, get README, SPEC, DATA and TODO files.</li><li>🧩 <b>UI component gallery</b>: 12 live-previewed components to insert or open as pages.</li><li>🗄️ <b>Schema designer</b> (SQL + Python + JS) and 🎨 <b>design token generator</b> tools.</li></ul>
    <h3>14.0 — the app-building release</h3><ul><li>🏗️ <b>Build an app</b> (Ctrl+Alt+B): 12 starter apps that were all run and tested — installable PWA, component app with a state store, Node and Python APIs, command-line app, SQLite notes, browser extension, Electron desktop app, Markdown notes, static site generator, dashboard and Snake. Each has a README.</li><li>📁 <b>Add a project file</b>: .gitignore, LICENSE, .env.example, Dockerfile, GitHub Actions CI, README.</li><li>🩺 <b>Project health check</b> and 🚀 <b>Ship checklist</b>.</li><li>🛠️ <b>4 tools</b>: REST API planner (Express/Flask), Dockerfile builder, GitHub Actions builder, package.json builder.</li><li>📚 <b>8 app-building guides</b> and a <b>7-lesson App Building course</b>.</li></ul>
    <h3>13.0 — a quality-of-life release</h3><ul><li>🔎 <b>Go to lesson</b> (Ctrl+Alt+G): jump to any of 2,150+ lessons by typing part of its name.</li><li>📝 <b>Lesson notes</b> and 🚩 <b>flags</b> on every lesson, plus “Resume last lesson”.</li><li>🛠️ <b>6 new tools</b>: graph walk (BFS vs DFS), prime sieve, floating-point inspector, matrix calculator, GCD/modular arithmetic, permutations &amp; combinations.</li><li>📚 <b>48 new practice lessons</b> (compression, schedules, grids, text tools), <b>4 quizzes</b> and <b>4 guides</b> (graphs, number theory, floating point, your first week).</li></ul>
    <h3>12.0 — the survey release</h3><ul><li>🤖 <b>Smart Tutor</b>: failed checks are explained in plain words, “Ask the tutor” answers offline from the guides, and optional AI answers use your own API key.</li><li>📚 <b>9 new subject courses</b> (TypeScript, Java, C#, C/C++, Go, Rust, data science, Linux &amp; shell, HTML &amp; CSS) as read-then-quiz lessons.</li><li>🛠️ <b>6 project tutorials</b> and a <b>30-day interview plan</b> in the guides.</li><li>🎤 <b>Mock interview</b>: three problems, one clock, a score (F1 → “Mock interview”).</li><li>🌐 A <b>web/mobile version</b> you can install from the browser.</li></ul>
    <h3>11.0 — a learning-quality release</h3><ul><li>✅ <b>2,900 new edge-case checks</b> across 906 practice problems (only cases where the JavaScript and Python reference solutions agree), so a wrong answer can no longer slip through</li><li>🐛 <b>Debugging Drills</b>: 24 find-and-fix lessons (12 bugs × JavaScript and Python)</li><li>Under every coding lesson: difficulty and time estimate, 🧭 concepts used (a hint without the answer), 💬 explain the solution line by line, 🧪 try your own input, 🌐 solve it in the other language, and a “Next up” panel after you solve one</li><li>🎚️ pick a lesson by difficulty</li><li>4 visual learning tools (recursion tree, stack/queue playground, search race, truth table), 4 new quizzes on the fundamentals, and 6 learning guides (how to learn effectively, reading error messages, algorithm patterns…)</li></ul>
    <h3>10.0</h3><ul><li>2,047 lessons: 6 new practice tracks (Stacks III, Number Systems, Sorting III, Geometry II, Graph Basics III, Logic & Boolean) and 4 new quizzes</li><li>⌨️ Shortcut Trainer game, 📆 Weekly Report, 🎰 Lesson Roulette, 📖 Reading Mode</li><li>6 new tools (JWT builder, curl → fetch, Big-O plotter, JSON diff, .env converter, stopwatch & countdown) and 6 new guides (CORS, merge conflicts, CSS selectors, DOM events, Python classes, debugging checklist)</li><li>4 more example plugins in the gallery (11 total)</li></ul>
    <h3>9.0</h3><ul><li>🌐 <b>Chrome / Edge extension</b>: the editor and JavaScript lessons inside your browser (see Guides → “Nova Code Forge as a Chrome extension”)</li><li>1,945 lessons: 6 new practice tracks (Bit Tricks II, Text Formatting, Sets & Maps III, Pointers & Partitions, Recursion III, Everyday Code) and 4 new quizzes</li><li>📅 Today’s Plan, 🔎 Search Everything, 🕸️ Skill Map, 📚 Snippet Library (24 snippets), 📝 export study notes as Markdown</li><li>6 new tools (set operations, mini benchmark, colour-blindness simulator, tree visualizer, savings growth, percentages) and 7 new guides</li></ul>
    <h3>8.1</h3><ul><li>🧩 <b>Plugins</b>, like VS Code extensions: add commands, shortcuts, sidebar panels, status-bar items, tools, autocomplete and hovers. Manage them in the new 🧩 Plugins view; 7 example plugins in the gallery; full API in Guides → “Writing plugins”.</li></ul>
    <h3>8.0</h3><ul><li>1,849 lessons: 8 new practice tracks (Linked Lists, Queues & Deques, Greedy II, Backtracking II, Math IV, JSON & Objects, Calendars, Puzzles III) and 6 new quizzes including Spot-the-Bug drills</li><li>💬 Explain My Code (plain-English line-by-line), 🔁 spaced review of solved lessons, 📜 certificates, 🐛 Bug Spotter game, 🗓️ study planner</li><li>TODO/FIXME highlighting, Markdown word count and reading time</li><li>10 new tools (regex explainer, cron builder, image → data URI, SVG viewer, HMAC, text limits, clamp() generator, Git command finder, JSON → CSV, big-number calculator) and 10 new guides</li></ul>
    <h3>7.0.1</h3><ul><li>Forge Code is now <b>Nova Code Forge</b>. Your settings, lessons and progress came with you.</li></ul>
    <h3>7.0</h3><ul><li>Runs on Windows, macOS and Linux, with a proper Windows installer (Start menu, desktop shortcut, uninstaller)</li><li>1,715 lessons: 10 new practice tracks (Strings V, Arrays IV, Hash Maps II, Sliding Window II, Trees II, Grids & BFS, Combinatorics, Statistics, Word Games, Simulation II) and 8 new quizzes</li><li>🧪 Web playground (live HTML/CSS/JS), 📸 code snapshots, 🎮 learning games (Binary Blitz, Spot the Big-O), ⌨ coding-time tracker, 🔎 lesson finder, cheat sheet for the current language, 🎨 theme maker, word of the day</li><li>12 new tools (subnet calculator, time zones, dates, Roman numerals, palettes, CSS units, Markdown → HTML, password strength, random picker & dice, regex replace, number to words, JSON path) and 13 new guides (C#, Java, Go, Rust, C, Node.js, SQL joins, web security, Git workflows, Unicode, how the internet works, accessibility, cross-platform)</li></ul>
    <h3>6.0</h3><ul><li>1,507 lessons: 11 new practice tracks (Binary Search, Intervals, Prefix Sums, Number Theory, Finance & Money, Science & Units, Data Wrangling, Matrices II, Heaps, Parsing, Interview Classics II) and 12 new quizzes, including Predict-the-Output drills</li><li>🗺️ Learning paths, ⏱️ timed challenges, 📊 progress dashboard with activity heatmap, ⭐ starred lessons, 🔒 optional solution lock</li><li>🎓 Learning hovers explain keywords in plain English, 📖 88-term coding glossary, 🎬 sorting visualizer, 🧪 17 example programs</li><li>18 new tools (string escaper, chmod, HTTP status codes, JSON → types, CSS generator, regex library, ASCII table, Big-O, bits, test data, SQL formatter, contrast checker, .gitignore builder…) and 16 new guides</li><li>Text transforms (sort/dedupe/reverse lines, Base64/URL encode, case conversion), progress export/import, typewriter mode, 12 new settings</li></ul>
    <h3>5.0</h3><ul><li>1,265 lessons: 10 new practice tracks and 10 more concept quizzes</li><li>✅ To-do list, 📝 notes, 📋 clipboard history, ⌨️ typing practice, 🃏 spaced-repetition flashcards</li><li>Compare your lesson code with the solution, JSON tree and CSV table viewers, run selection (Ctrl+Shift+Enter), run on save, Git file history (Ctrl+Alt+G)</li><li>Resizable sidebar, status bar clock, tips, sounds and 19 more settings (139 total)</li></ul>
    <h3>4.0</h3><ul><li>1,000+ coding lessons (12 new practice tracks) and 15 concept quizzes</li><li>🌐 HTTP client, 🗃️ SQLite browser, 🧭 outline view + current symbol in the status bar</li><li>💡 Plain-English explanations for common error messages</li><li>My snippets, pinned tabs, REPLs, compare files / clipboard, presentation mode, code statistics</li><li>36 more settings (120 total)</li></ul>
    <h3>3.0</h3><ul><li>Prettier, Emmet, local history, bookmarks, Git staging/branches/blame, 10 themes, custom shortcuts, XP & achievements</li></ul>
    <h3>2.0</h3><ul><li>Debugger for JavaScript & Python, 20 tools, 20 guides, 500+ lessons</li></ul>
    <h3>1.0</h3><ul><li>Editor, terminal, Git, run any language, learn-to-code track</li></ul>`, true);

  /* ======================= events ======================= */
  document.addEventListener('click', async e => {
    const t = e.target, id = t.id;
    if (id === 'quizCheck') return checkQuiz();
    if (id === 'httpSend') return sendHttp();
    if (id === 'httpCurl') return navigator.clipboard.writeText(curlOf(httpForm())).then(() => toast('curl command copied'));
    if (id === 'httpFetch') return navigator.clipboard.writeText(fetchOf(httpForm())).then(() => toast('fetch() code copied'));
    if (id === 'httpOpen') return api.openInEditor(window.__httpLast || '', 'json');
    if (id === 'sqlRun') return runSql();
    if (id === 'snipSave') { try { store.set('fc.snippets', JSON.parse($('#snipJson').value || '{}')); registerUserSnippets(); closeModal(); toast('Snippets saved'); } catch (err) { toast('Invalid JSON: ' + err.message); } return; }
    const hh = t.closest('[data-httph]'); if (hh) return renderHttp(httpHist()[+hh.dataset.httph]);
    const st = t.closest('[data-sqltable]'); if (st) { $('#sqlQ').value = `SELECT * FROM "${st.dataset.sqltable.replace(/"/g, '""')}" LIMIT 100;`; return runSql(); }
    const sy = t.closest('[data-symline]'); if (sy) { const e2 = ed(), l = +sy.dataset.symline; e2.revealLineInCenter(l); e2.setPosition({ lineNumber: l, column: 1 }); e2.focus(); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.ctrlKey && e.target.id === 'sqlQ') { e.preventDefault(); runSql(); }
    if (e.key === 'Enter' && e.ctrlKey && /^http(Url|Body|Headers)$/.test(e.target.id)) { e.preventDefault(); sendHttp(); }
  }, true);
  document.addEventListener('input', e => { if (e.target.id === 'outlineQ') renderOutline(); });
  const api = { openInEditor: (text, ext) => { let n = 1; while (S.files.has(`Untitled-${n}.${ext}`)) n++; const p = `Untitled-${n}.${ext}`, sc = store.get('fc.scratch', DEFAULT_SCRATCH); sc[p] = text; store.set('fc.scratch', sc); S.files.set(p, { src: 'scratch' }); renderTree(); closeModal(); window.openFile(p); } };

  const prevSetView = setView;
  window.setView = v => { prevSetView(v); if (v === 'outline') renderOutline(); if (v === 'http' && !$('#httpUrl')) renderHttp(); };
  const prevOpen = window.openFile;
  window.openFile = async (path, line) => {
    const f = S.files.get(path);
    if (f?.src === 'fs' && DBX.has(extOf(path))) return openSqlite(abs(path)); // databases open in the SQLite browser
    await prevOpen(path, line);
    outlineSoon();
  };

  /* ======================= commands ======================= */
  const add = (name, key, fn) => { COMMANDS.push([name, key, fn]); if (key) { keymap.set(key, fn); KEYS.push([name, key]); } };
  add('Outline View', 'Ctrl+Alt+O', () => setView('outline'));
  add('HTTP Client', 'Ctrl+Alt+R', () => setView('http'));
  add('Open SQLite Database…', '', () => openSqlite());
  add('Start Python REPL', '', () => termRun({ exe: RUNNERS.py[0], args: [...RUNNERS.py[1], '-i', '-q'] }, 'python REPL (type exit() to quit)'));
  add('Start Node.js REPL', '', () => termRun({ exe: RUNNERS.js[0], args: ['-i'] }, 'node REPL (type .exit to quit)'));
  add('Snippets: Edit My Snippets', '', editSnippets);
  add('Pin / Unpin Tab', 'Ctrl+Alt+Shift+P', () => togglePin(S.active));
  add('Toggle Presentation Mode', 'Ctrl+Alt+M', togglePresentation);
  add('Compare Active File With…', '', compareWith);
  add('Compare Active File With Clipboard', '', async () => { if (!S.active) return; showDiffText(await navigator.clipboard.readText(), ed().getModel().getValue(), 'Clipboard ↔ ' + S.active, ed().getModel().getLanguageId()); });
  add('Duplicate File…', '', duplicateFile);
  add('Copy File Contents', '', () => ed().getModel() && navigator.clipboard.writeText(ed().getModel().getValue()).then(() => toast('Copied')));
  add('Copy as Markdown Code Block', '', () => { const m = ed().getModel(); if (!m) return; const sel = ed().getSelection(), t = sel && !sel.isEmpty() ? m.getValueInRange(sel) : m.getValue(); navigator.clipboard.writeText('```' + m.getLanguageId() + '\n' + t.replace(/\n$/, '') + '\n```\n').then(() => toast('Copied as Markdown')); });
  add('Insert Date / Time', '', () => insertText(new Date().toLocaleString()));
  add('Insert ISO Timestamp', '', () => insertText(new Date().toISOString()));
  add('Insert UUID', '', () => insertText(crypto.randomUUID()));
  add('Open in Default Browser', '', () => (S.files.get(S.active)?.src === 'fs' ? D.openPath(abs(S.active)) : toast('Save the file inside an opened folder first.')));
  add('Open Folder in File Explorer', '', () => (S.rootPath ? D.reveal(S.rootPath) : toast('No folder open.')));
  add('Code Statistics (lines per language)', '', codeStats);
  add('Reload Window', '', () => location.reload());
  add("What's New in Nova Code Forge", '', whatsNew);

  /* ======================= ready ======================= */
  const prevReady = window.onForgeReady;
  window.onForgeReady = () => {
    prevReady?.();
    registerUserSnippets();
    eds.forEach(e => { e.onDidChangeModelContent(outlineSoon); e.onDidChangeModel(outlineSoon); });
    applySettings(); renderSettings();
    if (store.get('fc.seenVersion', '') !== '26.0') { store.set('fc.seenVersion', '26.0'); setTimeout(() => toast('🧪 Nova Code Forge 26.0 Learner Feedback — 15 new labs per language, SQL playground, 20 more cheat sheets', 7000), 1500); }
  };
})();
