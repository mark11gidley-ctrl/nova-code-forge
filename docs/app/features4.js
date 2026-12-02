// Nova Code Forge 5.0: to-do board, notes, clipboard history, typing practice, flashcards, compare-with-solution,
// JSON tree / CSV table viewers, run selection, run on save, Git file history, clock, sounds, tips, resizable sidebar, 19 settings.
(() => {
  /* ======================= settings ======================= */
  const NEW = [
    ['sidebarWidth', 'Sidebar width (px)', 'number', null, 270, 'Appearance'],
    ['explorerIcons', 'File icons in the Explorer and tabs', 'bool', null, true, 'Appearance'],
    ['statusClock', 'Clock in the status bar', 'bool', null, false, 'Appearance'],
    ['clock24', 'Clock uses 24-hour time', 'bool', null, true, 'Appearance'],
    ['tipsOnWelcome', 'Tip of the day on the welcome screen', 'bool', null, true, 'Appearance'],
    ['autoRevealActiveFile', 'Reveal the active file in the Explorer', 'bool', null, true, 'Files & saving'],
    ['runOnSave', 'Run JS/Python files automatically on save (watch mode)', 'bool', null, false, 'Run & terminal'],
    ['clipboardHistorySize', 'Clipboard history size (0 = off)', 'number', null, 25, 'Files & saving'],
    ['jsonTreeExpandDepth', 'JSON tree: levels expanded by default', 'number', null, 2, 'HTTP & data'],
    ['csvDelimiter', 'CSV viewer delimiter', 'select', ['auto', 'comma', 'semicolon', 'tab'], 'auto', 'HTTP & data'],
    ['gitFileHistoryCount', 'Git file history: commits to show', 'number', null, 30, 'HTTP & data'],
    ['markdownPreviewDark', 'Dark Markdown preview', 'bool', null, false, 'Run & terminal'],
    ['lessonFontSize', 'Lesson text size (px)', 'number', null, 13, 'Learning'],
    ['showCompareSolution', 'Show “Compare with solution” after a lesson is complete', 'bool', null, true, 'Learning'],
    ['soundEffects', 'Sound when a lesson is complete', 'bool', null, false, 'Learning'],
    ['flashcardsPerSession', 'Flashcards per review session', 'number', null, 10, 'Learning'],
    ['typingTestLines', 'Typing practice: lines per round', 'number', null, 6, 'Learning'],
    ['todoInStatus', 'Show open to-dos in the status bar', 'bool', null, true, 'Learning'],
    ['notesFontSize', 'Notes font size (px)', 'number', null, 13, 'Learning'],
  ];
  for (const [k, label, type, opts, def, cat] of NEW) { SETTINGS.push([k, label, type, opts]); DEF[k] = def; SETTING_CAT[k] = cat; }
  CFG = { ...DEF, ...CFG };
  document.head.insertAdjacentHTML('beforeend', `<style>
    #sideResizer { position:fixed; top:0; bottom:22px; width:5px; cursor:ew-resize; z-index:5; } #sideResizer:hover { background:var(--acc); opacity:.5; }
    body.noicons .ico { display:none; } #lesson { font-size:var(--lessonfs, 13px); } #notesArea { font-size:var(--notesfs, 13px); }
    .todo { display:flex; align-items:center; gap:6px; padding:3px 12px; } .todo.done span { text-decoration:line-through; color:var(--dim); } .todo span { flex:1; word-break:break-word; } .todo button { padding:0 6px; font-size:11px; opacity:.6; } .todo:hover button { opacity:1; }
    .jt { font:12px Consolas, monospace; } .jt details { margin-left:14px; } .jt summary { padding:1px 0; } .jt .leaf { margin-left:28px; padding:1px 0; } .jt .k { color:var(--acc); } .jt .s { color:var(--ok); } .jt .n { color:var(--warn); }
    .fc-card { border:1px solid var(--line); border-radius:8px; padding:18px; margin:10px 0; min-height:120px; } .fc-ans { margin-top:12px; padding-top:12px; border-top:1px dashed var(--line); }
    #typeTarget { font:15px/1.7 Consolas, monospace; white-space:pre-wrap; background:var(--bg); border:1px solid var(--line); padding:10px; border-radius:6px; max-height:40vh; overflow:auto; }
    #typeTarget .ok { color:var(--ok); } #typeTarget .bad { background:var(--bad); color:#fff; } #typeTarget .cur { border-left:2px solid var(--acc); }
  </style>`);
  const modal = (html, wide) => { $('#modal').style.display = 'flex'; const box = $('#modalBox'); box.className = 'box' + (wide ? ' wide' : ''); box.innerHTML = html + '<div class="row" style="padding:12px 0 0"><button id="btnModalClose">Close (Esc)</button></div>'; box.scrollTop = 0; return box; };
  const closeModal = () => ($('#modal').style.display = 'none');
  const wsKey = () => S.rootPath || 'scratch';
  const insertText = text => { const e = ed(); if (!e.getModel()) return toast('Open a file first.'); e.executeEdits('forge', e.getSelections().map(range => ({ range, text, forceMoveMarkers: true }))); e.focus(); };
  const diffText = (a, b, title, lang = 'plaintext') => {
    closeModal(); $('#diff').style.display = 'grid'; $('#diffTitle').textContent = title;
    diffEditor ||= monaco.editor.createDiffEditor($('#diffEd'), { automaticLayout: true, renderSideBySide: true });
    const prev = diffEditor.getModel();
    diffEditor.setModel({ original: monaco.editor.createModel(a, lang), modified: monaco.editor.createModel(b, lang) });
    prev?.original.dispose(); prev?.modified.dispose();
  };
  const prevApply = applySettings;
  window.applySettings = () => {
    prevApply();
    document.documentElement.style.setProperty('--sidew', Math.max(160, Math.min(700, +CFG.sidebarWidth || 270)) + 'px');
    document.documentElement.style.setProperty('--lessonfs', (+CFG.lessonFontSize || 13) + 'px');
    document.documentElement.style.setProperty('--notesfs', (+CFG.notesFontSize || 13) + 'px');
    document.body.classList.toggle('noicons', !CFG.explorerIcons);
    updateClock(); updateTodoStatus(); placeResizer();
  };

  /* ======================= resizable sidebar ======================= */
  document.body.insertAdjacentHTML('beforeend', '<div id="sideResizer" title="Drag to resize the sidebar"></div>');
  function placeResizer() {
    const r = $('#sideResizer'), side = $('#side'), hidden = getComputedStyle(side).display === 'none' || side.offsetWidth === 0;
    r.style.display = hidden ? 'none' : 'block';
    if (!hidden) { const b = side.getBoundingClientRect(); r.style.left = (CFG.sidebarRight ? b.left - 2 : b.right - 2) + 'px'; }
  }
  addEventListener('resize', placeResizer);
  new MutationObserver(placeResizer).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  $('#sideResizer').addEventListener('pointerdown', e => {
    e.preventDefault();
    const move = ev => { const b = $('#side').getBoundingClientRect(); const w = CFG.sidebarRight ? b.right - ev.clientX : ev.clientX - b.left; document.documentElement.style.setProperty('--sidew', Math.max(160, Math.min(700, w)) + 'px'); placeResizer(); eds.forEach(x => x.layout()); };
    const up = () => { removeEventListener('pointermove', move); CFG.sidebarWidth = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sidew')) || 270; store.set('fc.settings', CFG); };
    addEventListener('pointermove', move); addEventListener('pointerup', up, { once: true });
  });

  /* ======================= to-do board & notes views ======================= */
  const addView = (id, icon, title, after) => {
    const b = document.createElement('button'); Object.assign(b, { title, textContent: icon }); b.setAttribute('aria-label', title); b.dataset.view = id;
    document.querySelector(`#activity button[data-view="${after}"]`).after(b);
    const p = document.createElement('section'); p.className = 'pane'; p.id = 'pane-' + id; $('#side').append(p);
  };
  addView('todo', '✅', 'To-do list', 'learn');
  addView('notes', '📝', 'Notes', 'todo');
  const todos = () => store.get('fc.todos.' + wsKey(), []);
  const saveTodos = t => { store.set('fc.todos.' + wsKey(), t); renderTodos(); updateTodoStatus(); };
  let todoFilter = 'all';
  function renderTodos() {
    const pane = $('#pane-todo'); if (!pane.classList.contains('on')) return;
    const all = todos(), list = all.map((t, i) => [t, i]).filter(([t]) => todoFilter === 'all' || (todoFilter === 'done') === t.done);
    pane.innerHTML = `<h2><span>To-do — ${esc(S.rootName || 'Scratch')}</span><span>${all.filter(t => !t.done).length} open</span></h2>
      <div class="row"><input id="todoIn" placeholder="Add a task, press Enter"></div>
      <div class="row">${['all', 'active', 'done'].map(f => `<button data-tfilter="${f}" class="${f === todoFilter ? 'primary' : ''}">${f}</button>`).join('')}<button id="todoClear" title="Remove completed tasks">Clear done</button></div>` +
      (list.map(([t, i]) => `<div class="todo ${t.done ? 'done' : ''}"><input type="checkbox" data-tdone="${i}" ${t.done ? 'checked' : ''} aria-label="Done"><span>${esc(t.text)}</span><button data-tup="${i}" title="Move up">↑</button><button data-tdel="${i}" title="Delete">✕</button></div>`).join('') || '<div class="muted">Nothing here. Tasks are saved per folder.</div>');
  }
  function updateTodoStatus() {
    let el = $('#stTodo');
    if (!el) { $('#stXp')?.insertAdjacentHTML('beforebegin', '<span id="stTodo" title="To-do list" style="cursor:pointer"></span>'); el = $('#stTodo'); if (!el) return; el.onclick = () => setView('todo'); }
    const n = todos().filter(t => !t.done).length;
    el.textContent = CFG.todoInStatus && n ? `☑ ${n}` : '';
  }
  function renderNotes() {
    const pane = $('#pane-notes'); if (!pane.classList.contains('on')) return;
    pane.innerHTML = `<h2><span>Notes — ${esc(S.rootName || 'Scratch')}</span><button id="notesOpen" title="Open as a Markdown file">Open as file</button></h2>
      <div class="row"><textarea id="notesArea" rows="24" spellcheck="true" placeholder="Ideas, reminders, things to look up… saved automatically per folder. Markdown works when you open it as a file.">${esc(store.get('fc.notes.' + wsKey(), ''))}</textarea></div>`;
  }

  /* ======================= clipboard history ======================= */
  const clips = () => store.get('fc.clips', []);
  document.addEventListener('copy', () => setTimeout(() => {
    const n = +CFG.clipboardHistorySize || 0; if (!n) return;
    let text = '';
    const e = eds.find(x => x.hasTextFocus());
    if (e?.getModel()) { const sel = e.getSelection(); text = sel.isEmpty() ? (CFG.emptySelectionClipboard ? e.getModel().getLineContent(sel.startLineNumber) + '\n' : '') : e.getModel().getValueInRange(sel); }
    else text = String(getSelection() || '');
    if (!text.trim()) return;
    store.set('fc.clips', [text, ...clips().filter(c => c !== text)].slice(0, n));
  }, 0), true);
  const clipHistory = () => modal('<h2 style="margin-top:0">📋 Clipboard history</h2><p class="info">Click an entry to insert it at the cursor.</p>' +
    (clips().map((c, i) => `<div class="card" data-clip="${i}"><pre style="margin:0;max-height:90px;overflow:hidden">${esc(c.slice(0, 600))}</pre></div>`).join('') || '<p class="muted">Copy something in the editor and it appears here.</p>') +
    (clips().length ? '<div class="row" style="padding-top:8px"><button id="clipClear">Clear history</button></div>' : ''), true);

  /* ======================= typing practice ======================= */
  let typing = null;
  function typingTest() {
    const pool = LESSONS.filter(l => l.solution && l.solution.split('\n').length >= 3);
    const L = pool[Math.floor(Math.random() * pool.length)];
    const target = L.solution.split('\n').filter(l => l.trim()).slice(0, +CFG.typingTestLines || 6).map(l => l.replace(/\s+$/, '')).join('\n');
    typing = { target, start: 0, lang: L.lang || 'javascript' };
    modal(`<h2 style="margin-top:0">⌨️ Typing practice <span class="info" style="font-size:13px">— ${esc(L.title)} (${L.lang === 'python' ? 'Python' : 'JavaScript'})</span></h2>
      <p class="info">Type the code exactly (Tab inserts 2 spaces, Enter is a new line). The timer starts on your first key. Best: ${store.get('fc.typingBest', 0)} WPM.</p>
      <div id="typeTarget"></div><textarea id="typeIn" rows="7" spellcheck="false" style="font:15px/1.7 Consolas, monospace;margin-top:8px" aria-label="Type here"></textarea>
      <div class="row" style="padding:6px 0"><b id="typeStats">0 WPM · 100% accuracy</b><button id="typeAgain">New snippet</button></div>`, true);
    drawTyping(''); $('#typeIn').focus();
  }
  function drawTyping(v) {
    const t = typing.target;
    let html = '', errors = 0;
    for (let i = 0; i < t.length; i++) {
      const ch = esc(t[i]);
      if (i < v.length) { const ok = v[i] === t[i]; errors += !ok; html += `<span class="${ok ? 'ok' : 'bad'}">${t[i] === '\n' && !ok ? '↵\n' : ch}</span>`; }
      else html += i === v.length ? `<span class="cur">${ch}</span>` : ch;
    }
    $('#typeTarget').innerHTML = html;
    const mins = typing.start ? (Date.now() - typing.start) / 60000 : 0, wpm = mins > 0 ? Math.round((v.length - errors) / 5 / mins) : 0, acc = v.length ? Math.round(100 * (v.length - errors) / v.length) : 100;
    $('#typeStats').textContent = `${Math.max(0, wpm)} WPM · ${acc}% accuracy · ${v.length}/${t.length}`;
    if (v.length >= t.length) {
      $('#typeIn').disabled = true;
      if (acc >= 90 && wpm > store.get('fc.typingBest', 0)) { store.set('fc.typingBest', wpm); toast(`🏁 New best: ${wpm} WPM!`); } else toast(`🏁 Done: ${wpm} WPM, ${acc}% accuracy`);
    }
  }

  /* ======================= flashcards (spaced repetition from quiz questions) ======================= */
  const cards = () => LESSONS.filter(l => l.quiz).flatMap(l => l.quiz.map((q, i) => ({ id: l.id + '#' + i, deck: l.title.replace(/^Quiz: /, ''), ...q })));
  let fc = null;
  function startFlashcards() {
    const st = store.get('fc.cards', {}), now = Date.now(), all = cards();
    const due = all.filter(c => (st[c.id]?.due || 0) <= now).sort((a, b) => (st[a.id]?.due || 0) - (st[b.id]?.due || 0));
    if (!due.length) return toast('🎉 No flashcards due — come back later!');
    fc = { queue: due.slice(0, +CFG.flashcardsPerSession || 10), done: 0, total: Math.min(due.length, +CFG.flashcardsPerSession || 10) };
    showCard();
  }
  function showCard() {
    const c = fc.queue[0];
    if (!c) { closeModal(); return toast(`Flashcards done: ${fc.total} reviewed ✔`); }
    modal(`<h2 style="margin-top:0">🃏 Flashcards <span class="info" style="font-size:13px">${fc.done + 1}/${fc.total} · ${esc(c.deck)}</span></h2>
      <div class="fc-card"><div>${c.q}</div><div class="fc-ans" hidden><b>${c.options[c.answer]}</b><p class="info">${c.why}</p></div></div>
      <div class="row" id="fcBtns"><button class="primary" id="fcShow">Show answer (Space)</button></div>`);
  }
  function gradeCard(g) { // simple SM-2 style scheduling
    const st = store.get('fc.cards', {}), c = fc.queue.shift(), s = st[c.id] || { interval: 0, ease: 2.5 };
    if (g === 'again') { s.interval = 0; s.ease = Math.max(1.3, s.ease - 0.2); fc.queue.push(c); }
    else { s.interval = s.interval ? Math.round(s.interval * (g === 'easy' ? s.ease * 1.3 : s.ease)) : (g === 'easy' ? 4 : 1); if (g === 'easy') s.ease += 0.15; fc.done++; }
    s.due = Date.now() + s.interval * 86400000;
    st[c.id] = s; store.set('fc.cards', st); showCard();
  }

  /* ======================= lessons: compare with solution, sounds ======================= */
  const prevOpenLesson = openLesson;
  window.openLesson = id => {
    prevOpenLesson(id);
    const L = S.lesson; if (!L || L.guide) return;
    $('#lReset')?.insertAdjacentHTML('afterend', '<button id="lCompare" title="See your code next to the reference solution">Compare</button>');
  };
  const chime = () => {
    if (!CFG.soundEffects) return;
    try { const a = new AudioContext(); [523.25, 659.25, 783.99].forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = f; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(0.12, a.currentTime + i * 0.12); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + i * 0.12 + 0.3); o.start(a.currentTime + i * 0.12); o.stop(a.currentTime + i * 0.12 + 0.32); }); } catch {}
  };
  const prevMark = markDone;
  window.markDone = L => { const fresh = !S.done.has(L.id); prevMark(L); if (fresh) chime(); };

  /* ======================= JSON tree, CSV table, Markdown TOC, sort JSON ======================= */
  const sourceText = () => { const e = ed(), m = e.getModel(); if (!m) return null; const s = e.getSelection(); return s && !s.isEmpty() ? m.getValueInRange(s) : m.getValue(); };
  function jsonTree() {
    const t = sourceText(); if (t === null) return toast('Open a JSON file first.');
    let v; try { v = JSON.parse(t); } catch (err) { return toast('Not valid JSON: ' + err.message); }
    const depth = +CFG.jsonTreeExpandDepth || 0;
    const node = (k, x, d) => {
      const key = k === null ? '' : `<span class="k">${esc(k)}</span>: `;
      if (x && typeof x === 'object') {
        const entries = Array.isArray(x) ? x.map((y, i) => [i, y]) : Object.entries(x);
        return `<details ${d < depth ? 'open' : ''}><summary>${key}${Array.isArray(x) ? `[${x.length}]` : `{${entries.length}}`}</summary>${entries.slice(0, 2000).map(([a, b]) => node(a, b, d + 1)).join('')}</details>`;
      }
      return `<div class="leaf">${key}<span class="${typeof x === 'string' ? 's' : 'n'}">${esc(JSON.stringify(x))}</span></div>`;
    };
    modal(`<h2 style="margin-top:0">🌳 JSON tree</h2><div class="jt">${node(null, v, 0)}</div>`, true);
  }
  function parseCsv(text, delim) {
    const rows = [[]]; let f = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"' && text[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; }
      else if (c === '"') q = true; else if (c === delim) { rows.at(-1).push(f); f = ''; }
      else if (c === '\n') { rows.at(-1).push(f.replace(/\r$/, '')); f = ''; rows.push([]); } else f += c;
    }
    rows.at(-1).push(f);
    return rows.filter(r => r.some(x => x !== ''));
  }
  function csvTable() {
    const t = sourceText(); if (t === null) return toast('Open a CSV file first.');
    const first = t.split('\n')[0] || '';
    const delim = { comma: ',', semicolon: ';', tab: '\t' }[CFG.csvDelimiter] || [',', ';', '\t'].sort((a, b) => first.split(b).length - first.split(a).length)[0];
    const rows = parseCsv(t, delim); if (!rows.length) return toast('No rows found.');
    const [head, ...body] = rows;
    modal(`<h2 style="margin-top:0">📑 CSV table <span class="info" style="font-size:13px">${body.length} rows × ${head.length} columns</span></h2><div style="overflow:auto;max-height:65vh"><table class="grid"><tr><th>#</th>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${body.slice(0, 5000).map((r, i) => `<tr><td class="info">${i + 1}</td>${head.map((_, j) => `<td title="${esc(r[j] ?? '')}">${esc(r[j] ?? '')}</td>`).join('')}</tr>`).join('')}</table></div>`, true);
  }
  function insertToc() {
    const m = ed().getModel(); if (!m) return;
    const heads = m.getLinesContent().map(l => l.match(/^(#{2,6})\s+(.+)/)).filter(Boolean);
    if (!heads.length) return toast('No ## headings found.');
    const slug = s => s.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
    insertText('## Contents\n\n' + heads.map(h => '  '.repeat(h[1].length - 2) + `- [${h[2].trim()}](#${slug(h[2])})`).join('\n') + '\n');
  }
  function sortJsonKeys() {
    const m = ed().getModel(); if (!m) return;
    let v; try { v = JSON.parse(m.getValue()); } catch (err) { return toast('Not valid JSON: ' + err.message); }
    const sortK = x => (Array.isArray(x) ? x.map(sortK) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map(k => [k, sortK(x[k])])) : x);
    m.pushEditOperations([], [{ range: m.getFullModelRange(), text: JSON.stringify(sortK(v), null, +CFG.tabSize || 2) + '\n' }], () => null);
  }

  /* ======================= run selection, run on save ======================= */
  async function runSelection() {
    const e = ed(), m = e.getModel(); if (!m) return;
    const sel = e.getSelection(), code = sel.isEmpty() ? m.getLineContent(sel.startLineNumber) : m.getValueInRange(sel), lang = m.getLanguageId();
    if (lang === 'javascript') {
      showPanel('out'); out('▶ Running selection', 'info');
      const r = await runJS(code, [], l => out(l.s, l.k));
      return out(r.error ? '✖ ' + r.error : '✔ done', r.error ? 'error' : 'info');
    }
    if (lang === 'python') {
      if (!IS_DESK) return toast('Running Python needs the desktop app.');
      const lines = code.split('\n'), pad = Math.min(...lines.filter(l => l.trim()).map(l => l.match(/^\s*/)[0].length));
      const file = await D.temp('selection.py', lines.map(l => l.slice(pad)).join('\n'));
      return termRun({ exe: RUNNERS.py[0], args: [...RUNNERS.py[1], file] }, 'python selection');
    }
    toast('Run Selection supports JavaScript and Python.');
  }
  const prevSave = save;
  window.save = async (path = S.active, opts) => {
    await prevSave(path, opts);
    if (CFG.runOnSave && path === S.active && !isDirty(path) && ['js', 'mjs', 'py'].includes(extOf(path)) && S.files.get(path)?.src !== 'lesson' && !T.proc) run();
  };

  /* ======================= Git file history ======================= */
  async function gitFileHistory() {
    const p = S.active;
    if (!IS_DESK || !S.rootPath || S.files.get(p)?.src !== 'fs') return toast('Open a file inside a Git folder first.');
    const r = await git(['log', '--follow', '-n', String(+CFG.gitFileHistoryCount || 30), '--format=%H%x1f%an%x1f%ar%x1f%s', '--', p]);
    if (r.code) return toast(r.stderr.split('\n')[0] || 'Not a Git repository.');
    const rows = r.stdout.trim().split('\n').filter(Boolean).map(l => l.split('\x1f'));
    modal(`<h2 style="margin-top:0">🕓 Git history — ${esc(p)}</h2>` + (rows.map(([h, a, when, s]) => `<div class="card" data-ghist="${h}"><b>${esc(s)}</b><small>${esc(a)} · ${esc(when)} · ${h.slice(0, 7)}</small></div>`).join('') || '<p class="muted">No commits touch this file yet.</p>'), true);
  }
  async function gitShowVersion(hash) {
    const p = S.active, r = await git(['show', `${hash}:${p}`]);
    if (r.code) return toast('This file had a different name in that commit.');
    diffText(r.stdout, ed().getModel().getValue(), `${p} — ${hash.slice(0, 7)} ↔ now`, ed().getModel().getLanguageId());
  }

  /* ======================= clock, tips, reveal active file, Markdown preview theme ======================= */
  $('#btnTheme').insertAdjacentHTML('beforebegin', '<span id="stClock"></span>');
  function updateClock() { const el = $('#stClock'); if (!el) return; el.textContent = CFG.statusClock ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: !CFG.clock24 }) : ''; }
  setInterval(updateClock, 15000);
  const TIPS = ['Press F1 to search every command.', 'Ctrl+P jumps to any file by name — try typing just a few letters.', 'Alt+Click adds extra cursors; Ctrl+D selects the next match.', 'F9 sets a breakpoint, F6 starts the debugger.', 'Ctrl+Alt+H shows every saved version of the file (local history).',
    'Type ul>li*3 then Tab in an HTML file (Emmet).', 'Shift+Alt+F formats with Prettier.', 'Ctrl+Shift+Enter runs just the selected code.', 'Ctrl+Shift+V pastes from your clipboard history.', 'The 🃏 flashcards bring back quiz questions right before you forget them.',
    'Double-click a tab to pin it.', 'Ctrl+Alt+B bookmarks a line; Ctrl+Alt+J jumps between bookmarks.', 'The 🌐 HTTP client can call any API without CORS problems.', 'Open a .db file to browse it with the SQLite viewer.', 'Errors get a 💡 plain-English explanation in the Output and Terminal.'];
  const prevWelcome = renderWelcome;
  window.renderWelcome = () => {
    prevWelcome();
    if (!CFG.tipsOnWelcome || $('#welcome').style.display === 'none') return;
    const day = Math.floor(Date.now() / 86400000);
    $('#welcome h1')?.insertAdjacentHTML('afterend', `<p style="border-left:3px solid var(--acc);padding:4px 10px">💡 <b>Tip:</b> ${TIPS[day % TIPS.length]}</p>`);
  };
  const prevOpen = window.openFile;
  window.openFile = async (path, line) => {
    await prevOpen(path, line);
    if (!CFG.autoRevealActiveFile || !S.files.has(path) || S.files.get(path).src === 'lesson') return;
    let changed = false;
    for (let d = parentOf(path); d; d = parentOf(d)) if (!S.openDirs.has(d)) { S.openDirs.add(d); changed = true; }
    if (changed) renderTree();
    document.querySelector(`#tree .file[data-path="${CSS.escape(path)}"]`)?.scrollIntoView({ block: 'nearest' });
  };
  const prevRun = run;
  window.run = async () => {
    await prevRun();
    const fr = $('#preview');
    if (CFG.markdownPreviewDark && ['md', 'markdown'].includes(extOf(S.active || '')) && fr.srcdoc) fr.srcdoc = fr.srcdoc.replace('</style>', 'body{background:#1e1e1e;color:#ddd}pre{background:#2d2d2d}a{color:#4fc1ff}td,th{border-color:#555}</style>');
  };

  /* ======================= events ======================= */
  document.addEventListener('click', e => {
    const t = e.target, id = t.id;
    if (t.dataset.tfilter) { todoFilter = t.dataset.tfilter; return renderTodos(); }
    if (t.dataset.tdone) { const a = todos(); a[+t.dataset.tdone].done = t.checked; return saveTodos(a); }
    if (t.dataset.tdel) { const a = todos(); a.splice(+t.dataset.tdel, 1); return saveTodos(a); }
    if (t.dataset.tup) { const a = todos(), i = +t.dataset.tup; if (i) [a[i - 1], a[i]] = [a[i], a[i - 1]]; return saveTodos(a); }
    if (id === 'todoClear') return saveTodos(todos().filter(x => !x.done));
    if (id === 'notesOpen') { const n = 'notes.md'; if (!S.files.has(n)) { const sc = store.get('fc.scratch', DEFAULT_SCRATCH); if (S.rootPath) return D.write(abs(n), store.get('fc.notes.' + wsKey(), '')).then(() => { S.files.set(n, { src: 'fs' }); refreshTree(); window.openFile(n); }); sc[n] = store.get('fc.notes.' + wsKey(), ''); store.set('fc.scratch', sc); S.files.set(n, { src: 'scratch' }); renderTree(); } return window.openFile(n); }
    const cl = t.closest('[data-clip]'); if (cl) { closeModal(); return insertText(clips()[+cl.dataset.clip]); }
    if (id === 'clipClear') { store.set('fc.clips', []); return closeModal(); }
    if (id === 'typeAgain') return typingTest();
    if (id === 'fcShow') { $('.fc-ans').hidden = false; $('#fcBtns').innerHTML = '<button id="fcAgain">Again (1)</button><button class="primary" id="fcGood">Good (2)</button><button id="fcEasy">Easy (3)</button>'; return; }
    if (id === 'fcAgain' || id === 'fcGood' || id === 'fcEasy') return gradeCard(id.slice(2).toLowerCase());
    if (id === 'lCompare') { const L = S.lesson, m = S.files.get(lessonPath(L))?.model; if (m) diffText(L.solution, m.getValue(), `Reference solution ↔ your code — ${L.title}`, L.lang === 'python' ? 'python' : 'javascript'); return; }
    const gh = t.closest('[data-ghist]'); if (gh) return gitShowVersion(gh.dataset.ghist);
  });
  document.addEventListener('keydown', e => {
    if (e.target.id === 'todoIn' && e.key === 'Enter' && e.target.value.trim()) { saveTodos([...todos(), { text: e.target.value.trim(), done: false }]); $('#todoIn')?.focus(); }
    if (e.target.id === 'typeIn' && e.key === 'Tab') { e.preventDefault(); const i = e.target, p = i.selectionStart; i.value = i.value.slice(0, p) + '  ' + i.value.slice(i.selectionEnd); i.selectionStart = i.selectionEnd = p + 2; i.dispatchEvent(new Event('input', { bubbles: true })); }
    if (fc && $('#modal').style.display === 'flex' && $('.fc-card') && !e.target.matches('input, textarea')) {
      if (e.key === ' ' && $('#fcShow')) { e.preventDefault(); $('#fcShow').click(); }
      else if ($('#fcGood') && ['1', '2', '3'].includes(e.key)) gradeCard(['again', 'good', 'easy'][+e.key - 1]);
    }
  }, true);
  document.addEventListener('input', e => {
    if (e.target.id === 'notesArea') store.set('fc.notes.' + wsKey(), e.target.value);
    if (e.target.id === 'typeIn' && typing) { if (!typing.start) typing.start = Date.now(); drawTyping(e.target.value); }
  });
  const prevSetView = setView;
  window.setView = v => { prevSetView(v); if (v === 'todo') renderTodos(); if (v === 'notes') renderNotes(); placeResizer(); };
  const prevLoadScratch = loadScratch, prevOpenFolder = openFolder;
  window.loadScratch = () => { prevLoadScratch(); updateTodoStatus(); renderTodos(); renderNotes(); };
  window.openFolder = async p => { const ok = await prevOpenFolder(p); updateTodoStatus(); renderTodos(); renderNotes(); return ok; };

  /* ======================= commands ======================= */
  const add = (name, key, fn) => { COMMANDS.push([name, key, fn]); if (key) { keymap.set(key, fn); KEYS.push([name, key]); } };
  add('To-do List', 'Ctrl+Alt+T', () => setView('todo'));
  add('Notes', 'Ctrl+Alt+Shift+N', () => setView('notes'));
  add('Paste from Clipboard History…', 'Ctrl+Shift+V', clipHistory);
  add('Typing Practice', '', typingTest);
  add('Learn: Review Flashcards', 'Ctrl+Alt+F', startFlashcards);
  add('Run Selection / Current Line', 'Ctrl+Shift+Enter', runSelection);
  add('Toggle Run on Save (watch mode)', '', () => { setCfg('runOnSave', !CFG.runOnSave); toast('Run on save: ' + (CFG.runOnSave ? 'on' : 'off')); });
  add('View JSON as Tree', '', jsonTree);
  add('View CSV as Table', '', csvTable);
  add('Markdown: Insert Table of Contents', '', insertToc);
  add('JSON: Sort Keys', '', sortJsonKeys);
  add('Git: File History', 'Ctrl+Alt+G', gitFileHistory);
  add('Toggle Line Numbers', '', () => setCfg('lineNumbers', CFG.lineNumbers === 'off' ? 'on' : 'off'));
  add('Toggle Render Whitespace', '', () => setCfg('renderWhitespace', CFG.renderWhitespace === 'all' ? 'selection' : 'all'));
  add('Toggle Sticky Scroll', '', () => setCfg('stickyScroll', !CFG.stickyScroll));
  add('Toggle Status Bar Clock', '', () => setCfg('statusClock', !CFG.statusClock));
  add('Reveal Active File in Explorer', '', () => { setView('explorer'); if (S.active) window.openFile(S.active); });
  // Ctrl+Alt+T was "Next Color Theme": keep that on the palette, give the key to the to-do list
  const themeCmd = COMMANDS.find(c => c[0] === 'Next Color Theme'); if (themeCmd) themeCmd[1] = '';
  const ki = KEYS.findIndex(k => k[0] === 'Next Color Theme'); if (ki >= 0) KEYS.splice(ki, 1);

  const prevReady = window.onForgeReady;
  window.onForgeReady = () => { prevReady?.(); applySettings(); renderSettings(); renderWelcome(); updateTodoStatus(); };
})();
