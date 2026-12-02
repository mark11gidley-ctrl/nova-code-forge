// Nova Code Forge 2.0 features: debugger (Node + Python), toolbox, guides, lesson browser, tasks, templates, image viewer.
// Loaded after the main script: shares its globals (S, T, D, eds, openFile, …) and wraps a few of them.
(() => {
  const norm = p => String(p).replace(/\\/g, '/').toLowerCase();
  const IMG = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp', 'ico', 'svg']);

  /* ---------------- UI shell: activity buttons, panes, styles ---------------- */
  const addView = (id, icon, title, afterView) => {
    const b = document.createElement('button');
    Object.assign(b, { title, ariaLabel: title, textContent: icon }); b.dataset.view = id;
    document.querySelector(`#activity button[data-view="${afterView}"]`).after(b);
    const p = document.createElement('section'); p.className = 'pane'; p.id = 'pane-' + id;
    $('#side').append(p);
    return p;
  };
  addView('debug', '🐞', 'Run and Debug (Ctrl+Shift+D)', 'git');
  addView('guides', '📚', 'Guides & cheat sheets', 'learn');
  addView('tools', '🧰', 'Developer tools', 'guides');
  document.head.insertAdjacentHTML('beforeend', `<style>
    .bp-glyph { background:#e51400; border-radius:50%; width:10px !important; height:10px !important; margin:4px 0 0 4px; }
    .bp-glyph.pending { background:#848484; }
    .dbg-line { background:rgba(255, 204, 0, .22); } .dbg-arrow::before { content:'➜'; color:#ffcc00; font-size:13px; padding-left:2px; }
    body.debugging #status { background:#cc6633; }
    .dbg-tools { display:flex; gap:4px; flex-wrap:wrap; padding:0 12px 8px; } .dbg-tools button { padding:2px 7px; }
    .dbg-status { padding:0 12px 6px; font-size:12px; color:var(--dim); }
    .var { font:12px Consolas, monospace; padding:1px 12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .var .n { color:var(--acc); } .var .t { color:var(--dim); font-size:11px; }
    details.var > summary { padding:0; } details.var > summary::before { content:'▸ '; } details.var[open] > summary::before { content:'▾ '; }
    .xlist .hit { display:flex; justify-content:space-between; gap:6px; } .xlist .hit button { padding:0 5px; font-size:11px; }
    .tl { display:block; font-size:12px; color:var(--dim); margin:6px 0 3px; }
    #modal .box.wide { width:min(980px, 94vw); }
    #modal .box textarea { font:12px Consolas, monospace; } #modal .box .hl { white-space:pre-wrap; font:12px Consolas, monospace; border:1px solid var(--line); padding:8px; border-radius:4px; min-height:40px; max-height:200px; overflow:auto; }
    #modal .box mark { background:#f5c518aa; color:inherit; }
    .card { padding:6px 12px; cursor:pointer; border-bottom:1px solid var(--line); } .card:hover { background:var(--tab); } .card small { color:var(--dim); display:block; }
    .guide h3 { margin:18px 0 6px; } .guide pre { white-space:pre-wrap; } .guide td { vertical-align:top; }
    #lessonFilter { margin:0 12px 6px; width:calc(100% - 24px); }
    .lesson-list details > summary.track { cursor:pointer; padding:4px 0; }
  </style>`);

  /* ---------------- hooks into the main script ---------------- */
  const origSetView = setView;
  window.setView = v => { origSetView(v); if (v === 'debug') renderDebug(); if (v === 'guides') renderGuides(); if (v === 'tools') renderTools(); };
  const origOpenFile = openFile;
  window.openFile = async (path, line) => {
    const f = S.files.get(path);
    if (f && f.src === 'fs' && IMG.has(extOf(path))) { // images open in the preview panel instead of as text
      const fr = $('#preview'); fr.removeAttribute('srcdoc'); fr.src = 'forge://ws/' + path.split('/').map(encodeURIComponent).join('/');
      return showPanel('preview');
    }
    await origOpenFile(path, line);
    if (S.files.get(path)?.model) renderBpDecos(path);
    if (S.files.get(path)?.src === 'lesson') store.set('fc.lastLesson', lessonOf(path)?.id);
  };
  const origCloseTab = closeTab;
  window.closeTab = (path, force) => { syncBp(path); origCloseTab(path, force); };

  /* ---------------- breakpoints ---------------- */
  const BP = new Map(); // path -> Set(line)
  function syncBp(path) { // decorations move when lines are edited: read their positions back
    const f = S.files.get(path);
    if (f?.model && f.bpIds) BP.set(path, new Set(f.bpIds.map(id => f.model.getDecorationRange(id)?.startLineNumber).filter(Boolean)));
  }
  const bpLines = path => { syncBp(path); return [...(BP.get(path) || [])].sort((a, b) => a - b); };
  function renderBpDecos(path) {
    const f = S.files.get(path); if (!f?.model) return;
    f.bpIds = f.model.deltaDecorations(f.bpIds || [], [...(BP.get(path) || [])].map(l => ({ range: new monaco.Range(l, 1, l, 1),
      options: { glyphMarginClassName: 'bp-glyph', glyphMarginHoverMessage: { value: 'Breakpoint (F9 to remove)' }, stickiness: monaco.editor.TrackedRangeStickiness.NeverGrowsWhenTypingAtEdges } })));
  }
  function toggleBp(path, line) {
    if (!path || !line) return;
    syncBp(path);
    const s = BP.get(path) || new Set();
    s.has(line) ? s.delete(line) : s.add(line);
    BP.set(path, s); renderBpDecos(path); renderDebug(); pushBreakpoints();
  }
  const allBps = () => [...S.files.keys()].flatMap(p => bpLines(p).map(l => [p, l]));

  /* ---------------- debug session ---------------- */
  let DBG = null;
  const watches = store.get('fc.watches', []);
  const dlog = [];
  window.procFilter = (id, kind, data) => {
    if (!DBG || id !== DBG.proc) return data;
    if (kind === 'exit') { setTimeout(endDebug, 0); return data; }
    if (kind !== 'err') return data;
    DBG.buf += data;
    const lines = DBG.buf.split('\n'); DBG.buf = lines.pop();
    const keep = [];
    for (const raw of lines) {
      const line = raw.replace(/\r$/, '');
      if (line.startsWith('\x1eDBG')) { try { onPyEvent(JSON.parse(line.slice(4))); } catch {} continue; }
      const ws = line.match(/Debugger listening on (ws:\/\/\S+)/);
      if (ws) { connectNode(ws[1]); continue; }
      if (/^(For help, see: https:\/\/nodejs\.org|Debugger attached\.|Waiting for the debugger to disconnect)/.test(line)) continue;
      keep.push(line);
    }
    return keep.length ? keep.join('\n') + '\n' : '';
  };

  async function startDebug() {
    if (!IS_DESK) return toast('The debugger needs the Nova Code Forge desktop app.');
    if (DBG) return toast('Already debugging — Shift+F5 stops it.');
    const rel = S.active; if (!rel) return toast('Open a .js or .py file to debug it.');
    const f = S.files.get(rel), ext = extOf(rel);
    const kind = ['js', 'mjs', 'cjs'].includes(ext) ? 'node' : ext === 'py' ? 'python' : null;
    if (!kind) return toast('The debugger supports JavaScript (.js) and Python (.py) files.');
    if (kind === 'node' && !S.hasNode) return toast('Install Node.js from nodejs.org to debug JavaScript.');
    if (T.proc) return toast('A program is still running — stop it first.');
    let file;
    if (f.src === 'fs') { if (isDirty(rel)) await save(rel); file = abs(rel); }
    else file = await D.temp(rel.split('/').pop(), f.model.getValue());
    DBG = { kind, file, rel, map: new Map([[norm(file), rel]]), pending: new Map(), nextId: 1, buf: '', scripts: {}, bpIds: [], started: false, paused: false, frame: 0 };
    const bps = collectBps();
    document.body.classList.add('debugging');
    setView('debug'); showPanel('term');
    const spec = kind === 'node' ? { exe: 'node', args: ['--inspect-brk=127.0.0.1:0', file] }
      : { exe: RUNNERS.py[0], args: [...RUNNERS.py[1], await D.pyDebuggerPath(), file], env: { FORGE_BPS: JSON.stringify(bps) } };
    termPrint(`🐞 Debugging ${rel} (${kind === 'node' ? 'Node.js' : 'Python'}) — ${Object.values(bps).flat().length} breakpoint(s)\n`, 'info');
    T.t0 = performance.now();
    T.proc = DBG.proc = await D.spawn(spec, S.rootPath || T.cwd || await D.home());
    updatePrompt(); renderDebug();
  }
  function collectBps() { // { absolutePath: [lines] } for files the debuggee can reach
    const out = {};
    for (const [p, l] of allBps()) {
      const a = p === DBG.rel ? DBG.file : S.files.get(p)?.src === 'fs' ? abs(p) : null;
      if (!a) continue;
      DBG.map.set(norm(a), p);
      (out[a] ||= []).push(l);
    }
    return out;
  }
  async function pushBreakpoints() {
    if (!DBG) return;
    const bps = collectBps();
    if (DBG.kind === 'python') { if (DBG.paused) D.procWrite(DBG.proc, JSON.stringify({ c: 'breaks', bps }) + '\n'); else toast('Python breakpoints apply the next time the program pauses.'); return; }
    if (!DBG.ws) return;
    for (const id of DBG.bpIds.splice(0)) cdp('Debugger.removeBreakpoint', { breakpointId: id }).catch(() => {});
    await setNodeBreakpoints(bps);
  }

  /* --- Node: Chrome DevTools Protocol over the inspector WebSocket --- */
  const cdp = (method, params = {}) => new Promise((resolve, reject) => {
    if (!DBG?.ws || DBG.ws.readyState !== 1) return reject(new Error('not connected'));
    const id = DBG.nextId++;
    DBG.pending.set(id, { resolve, reject });
    DBG.ws.send(JSON.stringify({ id, method, params }));
  });
  const urlRegex = a => '^file:///' + [...a.replace(/\\/g, '/')].map(c => (/[a-z]/i.test(c) ? `[${c.toLowerCase()}${c.toUpperCase()}]` : c === ' ' ? '(?: |%20)' : c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))).join('') + '$';
  const urlToPath = u => (u && u.startsWith('file:///') ? decodeURIComponent(u.slice(8)) : u || '');
  async function setNodeBreakpoints(bps) {
    for (const [a, lines] of Object.entries(bps)) for (const l of lines) {
      try { const r = await cdp('Debugger.setBreakpointByUrl', { lineNumber: l - 1, urlRegex: urlRegex(a) }); DBG.bpIds.push(r.breakpointId); } catch {}
    }
  }
  function connectNode(url) {
    const ws = DBG.ws = new WebSocket(url);
    ws.onmessage = e => {
      const m = JSON.parse(e.data);
      if (m.id) { const p = DBG?.pending.get(m.id); if (p) { DBG.pending.delete(m.id); m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result); } }
      else onNodeEvent(m.method, m.params);
    };
    ws.onopen = async () => {
      await cdp('Runtime.enable'); await cdp('Debugger.enable');
      await cdp('Debugger.setBlackboxPatterns', { patterns: ['^node:', '/node_modules/'] }).catch(() => {});
      await setNodeBreakpoints(collectBps());
      await cdp('Runtime.runIfWaitingForDebugger');
    };
    ws.onerror = () => termPrint('Could not connect to the Node debugger.\n', 'err');
  }
  const fmtRemote = v => !v ? 'undefined' : v.type === 'string' ? JSON.stringify(v.value) : v.type === 'undefined' ? 'undefined' : v.subtype === 'null' ? 'null'
    : (v.type === 'object' || v.type === 'function') ? (v.description || v.className || v.type) : String(v.value ?? v.unserializableValue ?? v.description);
  const nodeVars = async objectId => ((await cdp('Runtime.getProperties', { objectId, ownProperties: true })).result || [])
    .filter(p => p.value && p.name !== '__proto__').slice(0, 300)
    .map(p => ({ name: p.name, value: fmtRemote(p.value), type: p.value.subtype || p.value.type, ref: p.value.type === 'object' && p.value.subtype !== 'null' ? p.value.objectId : null }));
  async function nodeScopes(frame) {
    const out = [];
    for (const sc of frame.scopeChain.filter(s => s.type !== 'global').slice(0, 4)) out.push({ name: sc.type[0].toUpperCase() + sc.type.slice(1), vars: await nodeVars(sc.object.objectId) });
    return out;
  }
  async function onNodeEvent(method, p) {
    if (!DBG) return;
    if (method === 'Debugger.paused') {
      if (!DBG.started) { DBG.started = true; if (!p.hitBreakpoints?.length) return cdp('Debugger.resume'); }
      // newer Node leaves callFrame.url empty: resolve it from Debugger.scriptParsed; hide Node's own internals
      const urlOf = f => f.url || DBG.scripts[f.location.scriptId] || '';
      const frames = p.callFrames.filter((f, i) => i === 0 || urlOf(f).startsWith('file:'));
      DBG.frames = frames; DBG.frame = 0;
      const top = frames[0];
      paused({ reason: p.hitBreakpoints?.length ? 'breakpoint' : p.reason === 'exception' ? 'exception' : 'step', file: urlToPath(urlOf(top)), line: top.location.lineNumber + 1,
        stack: frames.map(f => ({ name: f.functionName || '(top level)', file: urlToPath(urlOf(f)), line: f.location.lineNumber + 1 })), scopes: await nodeScopes(top) });
    } else if (method === 'Debugger.scriptParsed') DBG.scripts[p.scriptId] = p.url;
    else if (method === 'Debugger.resumed') resumed();
    else if (method === 'Runtime.executionContextDestroyed') DBG.ws?.close();
    else if (method === 'Runtime.exceptionThrown') termPrint('✖ ' + (p.exceptionDetails.exception?.description || p.exceptionDetails.text) + '\n', 'err');
  }

  /* --- Python: pydbg.py speaks JSON lines --- */
  function onPyEvent(m) {
    if (m.ev === 'paused') { DBG.started = true; paused(m); }
    else if (m.ev === 'resumed') resumed();
    else if (m.ev === 'eval') { const p = DBG.pending.get(m.id); if (p) { DBG.pending.delete(m.id); p.resolve(m.error ? '✖ ' + m.error : m.value); } }
    else if (m.ev === 'exception') termPrint('✖ Uncaught ' + m.text + '\n', 'err');
  }

  /* --- shared paused / resumed / end --- */
  function relOf(file) {
    if (DBG.map.has(norm(file))) return DBG.map.get(norm(file));
    if (S.rootPath && norm(file).startsWith(norm(S.rootPath) + '/')) { const r = file.replace(/\\/g, '/').slice(S.rootPath.length + 1); if (S.files.has(r)) return r; }
    return null;
  }
  function markLine(rel, line) {
    clearMark();
    const f = S.files.get(rel); if (!f?.model) return;
    f.curIds = f.model.deltaDecorations(f.curIds || [], [{ range: new monaco.Range(line, 1, line, 1), options: { isWholeLine: true, className: 'dbg-line', glyphMarginClassName: 'dbg-arrow' } }]);
    DBG.markRel = rel;
  }
  function clearMark() { const f = DBG?.markRel && S.files.get(DBG.markRel); if (f?.model) f.curIds = f.model.deltaDecorations(f.curIds || [], []); }
  async function paused(info) {
    DBG.paused = true; DBG.info = info;
    const rel = relOf(info.file);
    if (rel) { await window.openFile(rel, info.line); markLine(rel, info.line); }
    else termPrint(`Paused in ${info.file}:${info.line} (not part of the open folder)\n`, 'info');
    renderDebug(); refreshWatches();
  }
  function resumed() { if (!DBG) return; DBG.paused = false; DBG.info = null; clearMark(); renderDebug(); }
  function endDebug() {
    if (!DBG) return;
    clearMark(); try { DBG.ws?.close(); } catch {}
    for (const p of DBG.pending.values()) p.resolve('(session ended)');
    DBG = null; document.body.classList.remove('debugging'); renderDebug();
  }
  function dbgCmd(c) {
    if (!DBG) return c === 'continue' ? startDebug() : null;
    if (c === 'stop') return D.kill(DBG.proc);
    if (DBG.kind === 'node') return cdp({ continue: 'Debugger.resume', next: 'Debugger.stepOver', step: 'Debugger.stepInto', out: 'Debugger.stepOut', pause: 'Debugger.pause' }[c]).catch(() => {});
    if (c === 'pause') return toast('Python can only pause at breakpoints.');
    if (DBG.paused) D.procWrite(DBG.proc, JSON.stringify({ c }) + '\n');
  }
  async function evaluate(expr) {
    if (!DBG) return '✖ Not debugging';
    if (DBG.kind === 'python') {
      if (!DBG.paused) return '✖ Python can evaluate only while paused';
      const id = DBG.nextId++;
      return new Promise(resolve => { DBG.pending.set(id, { resolve }); D.procWrite(DBG.proc, JSON.stringify({ c: 'eval', expr, id }) + '\n'); setTimeout(() => resolve('✖ timed out'), 5000); });
    }
    try {
      const r = DBG.paused ? await cdp('Debugger.evaluateOnCallFrame', { callFrameId: DBG.frames[DBG.frame].callFrameId, expression: expr })
        : await cdp('Runtime.evaluate', { expression: expr });
      return r.exceptionDetails ? '✖ ' + (r.result?.description || r.exceptionDetails.text).split('\n')[0] : fmtRemote(r.result);
    } catch (e) { return '✖ ' + e.message; }
  }
  async function refreshWatches() {
    if (!DBG?.paused) return;
    DBG.watchVals = await Promise.all(watches.map(evaluate));
    renderDebug();
  }

  /* --- Debug view --- */
  function varRows(vars) {
    return vars.map(v => v.ref
      ? `<details class="var" data-ref="${v.ref}"><summary><span class="n">${esc(v.name)}</span>: ${esc(v.value)}</summary><div class="kids">…</div></details>`
      : `<div class="var" title="${esc(v.value)}"><span class="n">${esc(v.name)}</span>: ${esc(v.value)} <span class="t">${esc(v.type || '')}</span></div>`).join('') || '<div class="muted">(none)</div>';
  }
  function renderDebug() {
    const pane = $('#pane-debug'); if (!pane.classList.contains('on') && !DBG) return;
    const info = DBG?.info;
    const status = !DBG ? 'Not debugging. Set breakpoints with F9 or by clicking left of a line number, then press F6.'
      : DBG.paused ? `⏸ Paused (${info.reason}) at ${relOf(info.file) || info.file}:${info.line}` : DBG.started ? '▶ Running…' : 'Starting…';
    const tb = (id, label, key, dis) => `<button id="${id}" title="${key}" ${dis ? 'disabled' : ''}>${label}</button>`;
    const bps = allBps();
    pane.innerHTML = `<h2>Run and Debug</h2>` +
      (!DBG ? `<div class="row"><button class="primary" id="dbgStart">▶ Start Debugging (F6)</button><button id="dbgRun">Run without debugging (F5)</button></div>`
        : `<div class="dbg-tools">${tb('dbgCont', '▶ Continue', 'F8', !DBG.paused)}${tb('dbgOver', '⤼ Over', 'F10', !DBG.paused)}${tb('dbgInto', '↓ Into', 'F11', !DBG.paused)}${tb('dbgOut', '↑ Out', 'Shift+F11', !DBG.paused)}${tb('dbgPause', '⏸', 'Pause', DBG.paused || DBG.kind === 'python')}${tb('dbgStop', '■ Stop', 'Shift+F5')}</div>`) +
      `<div class="dbg-status">${esc(status)}</div>` +
      (info ? info.scopes.map(s => `<div class="track"><span>${esc(s.name)}</span></div>${varRows(s.vars)}`).join('') : '') +
      `<div class="track"><span>Watch</span></div><div class="row"><input id="watchIn" placeholder="Add expression, Enter"></div><div class="xlist">${watches.map((w, i) => `<div class="hit"><span><span class="n" style="color:var(--acc)">${esc(w)}</span>: ${esc(DBG?.watchVals?.[i] ?? '—')}</span><button data-unwatch="${i}" title="Remove">✕</button></div>`).join('')}</div>` +
      (info ? `<div class="track"><span>Call stack</span></div><div class="xlist">${info.stack.map((f, i) => `<div class="hit" data-frame="${i}" title="${esc(f.file)}"><span>${i === (DBG.frame || 0) ? '➜ ' : ''}${esc(f.name)}</span><span class="info">${esc((relOf(f.file) || f.file).split(/[\\/]/).pop())}:${f.line}</span></div>`).join('')}</div>` : '') +
      `<div class="track"><span>Breakpoints</span><span>${bps.length}</span></div><div class="xlist">${bps.map(([p, l]) => `<div class="hit" data-bpgo="${esc(p)}" data-line="${l}"><span>🔴 ${esc(p.split('/').pop())}:${l}</span><button data-bpdel="${esc(p)}" data-l="${l}" title="Remove">✕</button></div>`).join('') || '<div class="muted">None yet</div>'}</div>` +
      (bps.length ? '<div class="row"><button id="bpClear">Remove all breakpoints</button></div>' : '') +
      `<div class="track"><span>Debug console</span></div><div class="row"><input id="dbgEval" placeholder="${DBG ? 'Evaluate expression, Enter' : 'Start debugging to evaluate'}"></div><div class="xlist" id="dbgLog">${dlog.slice(-30).map(([q, a]) => `<div class="var">› ${esc(q)}<br>&nbsp; ${esc(a)}</div>`).join('')}</div>`;
  }
  $('#side').addEventListener('click', async e => {
    const t = e.target, id = t.id;
    const map = { dbgStart: startDebug, dbgRun: () => run(), dbgCont: () => dbgCmd('continue'), dbgOver: () => dbgCmd('next'), dbgInto: () => dbgCmd('step'), dbgOut: () => dbgCmd('out'), dbgPause: () => dbgCmd('pause'), dbgStop: () => dbgCmd('stop'),
      bpClear: () => { for (const p of [...BP.keys()]) { BP.set(p, new Set()); renderBpDecos(p); } renderDebug(); pushBreakpoints(); } };
    if (map[id]) return map[id]();
    if (t.dataset.unwatch) { watches.splice(+t.dataset.unwatch, 1); store.set('fc.watches', watches); return refreshWatches().then(renderDebug); }
    if (t.dataset.bpdel) return toggleBp(t.dataset.bpdel, +t.dataset.l);
    const go = t.closest('[data-bpgo]'); if (go) return window.openFile(go.dataset.bpgo, +go.dataset.line);
    const fr = t.closest('[data-frame]');
    if (fr && DBG?.info) {
      const i = +fr.dataset.frame, f = DBG.info.stack[i], rel = relOf(f.file);
      if (rel) window.openFile(rel, f.line);
      if (DBG.kind === 'node' && DBG.frames?.[i]) { DBG.frame = i; DBG.info.scopes = await nodeScopes(DBG.frames[i]); }
      renderDebug();
    }
  });
  $('#side').addEventListener('toggle', async e => {
    const d = e.target; if (!d.dataset?.ref || !d.open || d.dataset.loaded || !DBG) return;
    d.dataset.loaded = 1;
    try { d.querySelector('.kids').innerHTML = `<div style="padding-left:14px">${varRows(await nodeVars(d.dataset.ref))}</div>`; } catch { d.querySelector('.kids').textContent = '(unavailable)'; }
  }, true);
  $('#side').addEventListener('keydown', async e => {
    if (e.key !== 'Enter') return;
    if (e.target.id === 'watchIn' && e.target.value.trim()) { watches.push(e.target.value.trim()); store.set('fc.watches', watches); await refreshWatches(); renderDebug(); $('#watchIn')?.focus(); }
    if (e.target.id === 'dbgEval' && e.target.value.trim()) { const q = e.target.value.trim(); dlog.push([q, await evaluate(q)]); renderDebug(); refreshWatches(); $('#dbgEval')?.focus(); }
  });

  /* ---------------- tools & guides ---------------- */
  const api = {
    toast, copy: t => navigator.clipboard.writeText(t).then(() => toast('Copied')),
    openInEditor: (text, ext = 'txt') => {
      let n = 1; while (S.files.has(`Untitled-${n}.${ext}`)) n++;
      const p = `Untitled-${n}.${ext}`, sc = store.get('fc.scratch', DEFAULT_SCRATCH); sc[p] = text; store.set('fc.scratch', sc);
      S.files.set(p, { src: 'scratch' }); renderTree(); $('#modal').style.display = 'none'; window.openFile(p);
    },
    diff: (a, b) => {
      $('#modal').style.display = 'none'; $('#diff').style.display = 'grid'; $('#diffTitle').textContent = 'Text diff — original ↔ changed';
      diffEditor ||= monaco.editor.createDiffEditor($('#diffEd'), { automaticLayout: true, renderSideBySide: true });
      const old = diffEditor.getModel();
      diffEditor.setModel({ original: monaco.editor.createModel(a, 'plaintext'), modified: monaco.editor.createModel(b, 'plaintext') });
      old?.original.dispose(); old?.modified.dispose();
    },
  };
  function openModal(html, wide) { $('#modal').style.display = 'flex'; const box = $('#modalBox'); box.className = 'box' + (wide ? ' wide' : ''); box.innerHTML = html + '<div class="row" style="padding:12px 0 0"><button id="btnModalClose">Close (Esc)</button></div>'; box.scrollTop = 0; return box; }
  function renderTools() {
    $('#pane-tools').innerHTML = `<h2>Developer tools <span>${FORGE_TOOLS.length}</span></h2>` + FORGE_TOOLS.map(t => `<div class="card" tabindex="0" data-tool="${t.id}">${t.icon} <b>${esc(t.name)}</b><small>${esc(t.desc)}</small></div>`).join('');
  }
  function openTool(id) {
    const t = FORGE_TOOLS.find(x => x.id === id);
    const box = openModal(`<h2 style="margin-top:0">${t.icon} ${esc(t.name)}</h2><p class="info">${esc(t.desc)}</p><div class="tool-root">${t.html}</div>`, true);
    try { t.init(box.querySelector('.tool-root'), api); } catch (err) { box.insertAdjacentHTML('beforeend', `<p class="error">${esc(err.message)}</p>`); }
  }
  function renderGuides(q = $('#guideQ')?.value || '') {
    const pane = $('#pane-guides'), focus = document.activeElement?.id === 'guideQ';
    const ql = q.toLowerCase(), list = GUIDES.filter(g => !ql || (g.title + ' ' + g.cat + ' ' + g.html.replace(/<[^>]+>/g, ' ')).toLowerCase().includes(ql));
    let cat = '', html = `<h2>Guides & cheat sheets <span>${GUIDES.length}</span></h2><div class="row"><input id="guideQ" placeholder="Search guides…" value="${esc(q)}"></div>`;
    for (const g of list) { if (g.cat !== cat) { cat = g.cat; html += `<div class="track"><span>${esc(cat)}</span></div>`; } html += `<div class="file" tabindex="0" data-guide="${g.id}">📄 ${esc(g.title)}</div>`; }
    pane.innerHTML = html + (list.length ? '' : '<div class="muted">No matches</div>');
    if (focus) { const i = $('#guideQ'); i.focus(); i.setSelectionRange(q.length, q.length); }
  }
  const openGuide = id => { const g = GUIDES.find(x => x.id === id); openModal(`<div class="guide"><h2 style="margin-top:0">${esc(g.title)}</h2>${g.html}</div>`, true); };
  document.addEventListener('click', e => {
    const tool = e.target.closest('[data-tool]'); if (tool) return openTool(tool.dataset.tool);
    const g = e.target.closest('[data-guide]'); if (g) return openGuide(g.dataset.guide);
    const tk = e.target.closest('[data-task]'); if (tk) { $('#modal').style.display = 'none'; return termSubmit(tk.dataset.task); }
    const tp = e.target.closest('[data-template]'); if (tp) return createTemplate(tp.dataset.template);
    if (e.target.id === 'lContinue') { const L = nextLesson(); if (L) { setView('learn'); openLesson(L.id); } }
  });
  document.addEventListener('input', e => { if (e.target.id === 'guideQ') renderGuides(e.target.value); if (e.target.id === 'lessonFilter') renderLessons(); });

  /* ---------------- lesson browser (500+ lessons): search + collapsible tracks ---------------- */
  const openTracks = new Set(store.get('fc.openTracks', ['Foundations']));
  const nextLesson = () => { const last = LESSONS.findIndex(l => l.id === store.get('fc.lastLesson', null)); return LESSONS.slice(Math.max(0, last)).find(l => !S.done.has(l.id)) || LESSONS.find(l => !S.done.has(l.id)); };
  window.renderLessons = () => {
    const q = ($('#lessonFilter')?.value || '').toLowerCase(), hadFocus = document.activeElement?.id === 'lessonFilter';
    const tracks = new Map();
    LESSONS.forEach((L, i) => { if (!tracks.has(L.track)) tracks.set(L.track, []); tracks.get(L.track).push([L, i]); });
    const nl = nextLesson();
    let html = `<input id="lessonFilter" placeholder="Search ${LESSONS.length} lessons…" value="${esc(q)}">` +
      (nl ? `<div class="row"><button class="primary" id="lContinue">▶ Continue: ${esc(nl.title)}</button></div>` : '<div class="muted">🏆 Every lesson complete!</div>');
    for (const [track, items] of tracks) {
      const shown = q ? items.filter(([L]) => (L.title + ' ' + L.track).toLowerCase().includes(q)) : items;
      if (!shown.length) continue;
      const done = items.filter(([L]) => S.done.has(L.id)).length;
      html += `<details ${q || openTracks.has(track) ? 'open' : ''} data-track="${esc(track)}"><summary class="track"><span>${esc(track)}</span><span>${done}/${items.length}</span></summary>` +
        shown.map(([L, i]) => `<div class="file" tabindex="0" data-lesson="${L.id}"><span>${i + 1}. ${esc(L.title)}</span><span>${L.lang === 'python' ? '<span class="tag">py</span> ' : ''}${L.guide ? '<span class="tag">guide</span> ' : ''}${S.done.has(L.id) ? '<span class="done">✔</span>' : ''}</span></div>`).join('') + '</details>';
    }
    html += `<div style="padding:8px 12px">${ROADMAP}</div><div class="row"><button id="lResetAll">Reset all progress</button></div>`;
    $('#lessonList').innerHTML = html;
    $('#progressText').textContent = `${S.done.size}/${LESSONS.length}`;
    $('#progressBar').style.width = (100 * S.done.size / LESSONS.length) + '%';
    if (hadFocus) { const i = $('#lessonFilter'); i.focus(); i.setSelectionRange(q.length, q.length); }
  };
  $('#lessonList').addEventListener('toggle', e => {
    const t = e.target.dataset?.track; if (!t || $('#lessonFilter')?.value) return;
    e.target.open ? openTracks.add(t) : openTracks.delete(t); store.set('fc.openTracks', [...openTracks]);
  }, true);

  /* ---------------- tasks, templates, TODOs ---------------- */
  async function runTask() {
    if (!IS_DESK || !S.rootPath) return toast('Open a folder in the desktop app to run tasks.');
    const tasks = [];
    if (S.files.has('package.json')) {
      try { for (const k of Object.keys(JSON.parse(await D.read(abs('package.json'))).scripts || {})) tasks.push([`npm run ${k}`, 'package.json script']); } catch { toast('package.json is not valid JSON'); }
      tasks.push(['npm install', 'install dependencies']);
    }
    if (S.files.has('requirements.txt')) tasks.push(['py -m pip install -r requirements.txt', 'install Python packages']);
    if ([...S.files.keys()].some(p => /(^|\/)test_.*\.py$|_test\.py$/.test(p))) tasks.push(['py -m pytest', 'run Python tests']);
    if ([...S.files.keys()].some(p => /\.test\.m?js$/.test(p))) tasks.push(['node --test', 'run JavaScript tests']);
    tasks.push(['git status', 'show Git status'], ['git log --oneline -n 15', 'recent commits']);
    openModal(`<h2 style="margin-top:0">Run task</h2>` + tasks.map(([cmd, why]) => `<div class="card" data-task="${esc(cmd)}"><b>${esc(cmd)}</b><small>${esc(why)}</small></div>`).join(''));
  }
  const TEMPLATES = {
    web: ['Web page (HTML + CSS + JS)', {
      'index.html': '<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>My App</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <main>\n    <h1>My App</h1>\n    <form id="form">\n      <label for="item">New item</label>\n      <input id="item" required>\n      <button>Add</button>\n    </form>\n    <ul id="list"></ul>\n  </main>\n  <script src="app.js"></script>\n</body>\n</html>\n',
      'style.css': '* { box-sizing: border-box; }\nbody { font-family: system-ui, sans-serif; margin: 0; background: #f5f5f7; color: #222; }\nmain { max-width: 560px; margin: 40px auto; padding: 24px; background: #fff; border-radius: 12px; box-shadow: 0 4px 20px #0001; }\nform { display: flex; gap: 8px; align-items: center; }\ninput { flex: 1; padding: 8px; }\nli { padding: 6px 0; cursor: pointer; }\nli.done { text-decoration: line-through; color: #999; }\n',
      'app.js': '// A tiny to-do list that remembers items in localStorage.\nconst form = document.querySelector("#form");\nconst input = document.querySelector("#item");\nconst list = document.querySelector("#list");\nconst items = JSON.parse(localStorage.getItem("items") || "[]");\n\nfunction render() {\n  list.replaceChildren(...items.map((it, i) => {\n    const li = document.createElement("li");\n    li.textContent = it.text;\n    li.classList.toggle("done", it.done);\n    li.onclick = () => { items[i].done = !items[i].done; save(); };\n    return li;\n  }));\n}\nfunction save() { localStorage.setItem("items", JSON.stringify(items)); render(); }\n\nform.addEventListener("submit", (e) => {\n  e.preventDefault();\n  items.push({ text: input.value.trim(), done: false });\n  input.value = "";\n  save();\n});\nrender();\n' }],
    python: ['Python script + tests', {
      'main.py': '"""A starter Python program. Run with F5, debug with F6."""\n\n\ndef word_count(text: str) -> dict[str, int]:\n    counts: dict[str, int] = {}\n    for word in text.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts\n\n\ndef main() -> None:\n    text = input("Type a sentence: ")\n    for word, n in sorted(word_count(text).items(), key=lambda kv: -kv[1]):\n        print(f"{word:>12} {n}")\n\n\nif __name__ == "__main__":\n    main()\n',
      'test_main.py': 'from main import word_count\n\n\ndef test_counts_words():\n    assert word_count("a b a") == {"a": 2, "b": 1}\n\n\ndef test_ignores_case():\n    assert word_count("Go go") == {"go": 2}\n',
      'requirements.txt': 'pytest\n' }],
    node: ['Node.js CLI + tests', {
      'package.json': '{\n  "name": "my-cli",\n  "version": "1.0.0",\n  "type": "module",\n  "scripts": {\n    "start": "node index.js",\n    "test": "node --test"\n  }\n}\n',
      'index.js': 'import { greet } from "./lib.js";\n\nconst name = process.argv[2] ?? "world";\nconsole.log(greet(name));\n',
      'lib.js': 'export function greet(name) {\n  return `Hello, ${name}!`;\n}\n',
      'lib.test.js': 'import { test } from "node:test";\nimport assert from "node:assert/strict";\nimport { greet } from "./lib.js";\n\ntest("greets by name", () => {\n  assert.equal(greet("Ada"), "Hello, Ada!");\n});\n' }],
    game: ['Canvas game (catch the squares)', {
      'game.html': '<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><title>Catch!</title>\n<style>body{margin:0;background:#0d0221;display:grid;place-items:center;height:100vh;color:#fff;font-family:system-ui}canvas{background:#1a0b3a;border-radius:8px}</style></head>\n<body>\n<canvas id="c" width="480" height="360"></canvas>\n<script>\nconst c = document.getElementById("c"), ctx = c.getContext("2d");\nconst player = { x: 220, w: 60 };\nlet drops = [], score = 0, lives = 3;\nconst keys = {};\naddEventListener("keydown", (e) => (keys[e.key] = true));\naddEventListener("keyup", (e) => (keys[e.key] = false));\n\nfunction step() {\n  if (keys.ArrowLeft) player.x = Math.max(0, player.x - 6);\n  if (keys.ArrowRight) player.x = Math.min(c.width - player.w, player.x + 6);\n  if (Math.random() < 0.03) drops.push({ x: Math.random() * (c.width - 16), y: -16, v: 2 + Math.random() * 3 });\n  for (const d of drops) d.y += d.v;\n  for (const d of drops) {\n    if (d.y > 330 && d.x + 16 > player.x && d.x < player.x + player.w) { d.hit = true; score++; }\n    else if (d.y > c.height) { d.hit = true; lives--; }\n  }\n  drops = drops.filter((d) => !d.hit);\n  ctx.clearRect(0, 0, c.width, c.height);\n  ctx.fillStyle = "#05d9e8"; ctx.fillRect(player.x, 340, player.w, 10);\n  ctx.fillStyle = "#ff2a6d"; for (const d of drops) ctx.fillRect(d.x, d.y, 16, 16);\n  ctx.fillStyle = "#fcee0a"; ctx.font = "16px system-ui"; ctx.fillText(`Score ${score}   Lives ${lives}`, 10, 22);\n  if (lives > 0) requestAnimationFrame(step); else ctx.fillText("Game over — reload to play again", 120, 180);\n}\nstep();\n<\/script>\n</body>\n</html>\n' }],
  };
  async function createTemplate(key) {
    const [name, files] = TEMPLATES[key];
    $('#modal').style.display = 'none';
    let made = 0;
    for (const [p, text] of Object.entries(files)) {
      if (S.files.has(p)) continue; // never overwrite existing work
      if (S.rootPath) await D.write(abs(p), text);
      else if (S.rootHandle) { const h = await S.rootHandle.getFileHandle(p, { create: true }); const w = await h.createWritable(); await w.write(text); await w.close(); S.files.set(p, { src: 'disk', handle: h }); }
      else { const sc = store.get('fc.scratch', DEFAULT_SCRATCH); sc[p] = text; store.set('fc.scratch', sc); S.files.set(p, { src: 'scratch' }); }
      if (S.rootPath) S.files.set(p, { src: 'fs' });
      made++;
    }
    await refreshTree();
    toast(`${name}: created ${made} file(s)${made < Object.keys(files).length ? ' (skipped existing files)' : ''}`);
    window.openFile(Object.keys(files).find(p => S.files.has(p)));
  }
  const newFromTemplate = () => openModal(`<h2 style="margin-top:0">New from template</h2><p class="info">Files are added to ${S.rootName ? 'the open folder' : 'the scratch workspace'}; existing files are never overwritten.</p>` +
    Object.entries(TEMPLATES).map(([k, [name, files]]) => `<div class="card" data-template="${k}"><b>${esc(name)}</b><small>${Object.keys(files).join(', ')}</small></div>`).join(''));
  function findTodos() { setView('search'); $('#q').value = '\\b(TODO|FIXME|HACK|XXX)\\b'; $('#qRegex').checked = true; $('#qCase').checked = true; search(); }

  /* ---------------- commands & keys ---------------- */
  const zen = COMMANDS.find(c => c[0] === 'Toggle Zen Mode'); keymap.delete('F11'); zen[1] = 'Ctrl+Alt+Z'; keymap.set('Ctrl+Alt+Z', zen[2]);
  const runCmd = COMMANDS.find(c => c[1] === 'F5'), runFn = runCmd[2];
  keymap.set('F5', () => (DBG?.paused ? dbgCmd('continue') : runFn()));
  const stopCmd = COMMANDS.find(c => c[1] === 'Shift+F5');
  keymap.set('Shift+F5', () => (DBG ? dbgCmd('stop') : stopCmd[2]()));
  const add = (name, key, fn) => { COMMANDS.push([name, key, fn]); if (key) { keymap.set(key, fn); KEYS.push([name, key]); } };
  add('Start Debugging', 'F6', startDebug);
  add('Debug: Continue', 'F8', () => dbgCmd('continue'));
  add('Debug: Step Over', 'F10', () => dbgCmd('next'));
  add('Debug: Step Into', 'F11', () => dbgCmd('step'));
  add('Debug: Step Out', 'Shift+F11', () => dbgCmd('out'));
  add('Toggle Breakpoint', 'F9', () => toggleBp(S.active, ed().getPosition()?.lineNumber));
  add('Run and Debug View', 'Ctrl+Shift+D', () => setView('debug'));
  add('Run Task…', 'Ctrl+Shift+B', runTask);
  add('New from Template…', 'Ctrl+Alt+N', newFromTemplate);
  add('Find TODO / FIXME Comments', '', findTodos);
  add('Open Guides', '', () => setView('guides'));
  add('Open Developer Tools Box', '', () => setView('tools'));
  add('Continue Learning (next lesson)', '', () => { const L = nextLesson(); if (L) { setView('learn'); openLesson(L.id); } });
  for (const t of FORGE_TOOLS) add('Tool: ' + t.name, '', () => openTool(t.id));
  for (const g of GUIDES) add('Guide: ' + g.title, '', () => openGuide(g.id));

  /* ---------------- after Monaco is ready ---------------- */
  window.onForgeReady = () => {
    for (const e of eds) {
      e.updateOptions({ glyphMargin: true });
      e.onMouseDown(ev => {
        const T2 = monaco.editor.MouseTargetType;
        if (ev.target.type !== T2.GUTTER_GLYPH_MARGIN && ev.target.type !== T2.GUTTER_LINE_DECORATIONS) return;
        const path = [...S.files].find(([, f]) => f.model && f.model === e.getModel())?.[0];
        toggleBp(path, ev.target.position?.lineNumber);
      });
    }
    renderLessons();
  };
})();
