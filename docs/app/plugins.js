// Nova Code Forge plugin system (8.1). Plugins live in <userData>/plugins/<id>/ with a plugin.json manifest and a main script.
// The script runs with one argument, `forge` (the plugin API). Everything a plugin registers is tracked so it can be
// disabled or reloaded without restarting. Plugins run with the app's full access — like VS Code extensions — so only
// install ones you trust.
(() => {
  const NEW = [
    ['pluginsEnabled', 'Load plugins (turn off for safe mode)', 'bool', null, true, 'Plugins'],
    ['pluginsShowErrors', 'Show a notification when a plugin fails to load', 'bool', null, true, 'Plugins'],
  ];
  for (const [k, label, type, opts, def, cat] of NEW) { SETTINGS.push([k, label, type, opts]); DEF[k] = def; SETTING_CAT[k] = cat; }
  CFG = { ...DEF, ...CFG };
  if (!SETTING_CATS.includes('Plugins')) SETTING_CATS.push('Plugins');
  document.head.insertAdjacentHTML('beforeend', `<style>
    .plug { border:1px solid var(--line); border-radius:8px; padding:8px 10px; margin:6px 10px; } .plug h4 { margin:0; display:flex; justify-content:space-between; gap:6px; } .plug.off { opacity:.6; } .plug .err { color:var(--bad); font-size:12px; white-space:pre-wrap; }
    .plug .row button { font-size:12px; padding:2px 8px; } .plug-panel { padding:0 12px 12px; }
  </style>`);
  const modal = (html, wide) => { $('#modal').style.display = 'flex'; const box = $('#modalBox'); box.className = 'box' + (wide ? ' wide' : ''); box.innerHTML = html + '<div class="row" style="padding:12px 0 0"><button id="btnModalClose">Close (Esc)</button></div>'; box.scrollTop = 0; return box; };
  const disabled = () => new Set(store.get('fc.plugins.disabled', []));
  const loaded = new Map(); // id -> { manifest, dir, cleanups: [], error }
  const listeners = { save: [], open: [], change: [] };
  let scanned = [];

  /* ---------------- the API given to each plugin ---------------- */
  function makeApi(manifest, dir, cleanups) {
    const id = manifest.id, own = fn => { cleanups.push(fn); return fn; };
    const safe = (fn, what) => (...a) => { try { return fn(...a); } catch (e) { console.error(`[plugin ${id}] ${what}:`, e); toast(`🧩 ${manifest.name || id}: ${e.message}`, 6000); } };
    const absIn = rel => { if (!S.rootPath) throw new Error('No folder is open'); const p = (S.rootPath + '/' + rel).replace(/\\/g, '/'); if (rel.includes('..')) throw new Error('Path must stay inside the open folder'); return p; };
    const panelIds = [];
    return Object.freeze({
      id, dir, version: manifest.version, appVersion: '8.1.0',
      commands: { register(title, fn, key) {
        const name = `${manifest.name || id}: ${title}`, run = safe(fn, title);
        COMMANDS.push([name, key || '', run]);
        if (key) { keymap.set(key, run); KEYS.push([name, key]); }
        own(() => { const i = COMMANDS.findIndex(c => c[2] === run); if (i >= 0) COMMANDS.splice(i, 1); if (key && keymap.get(key) === run) keymap.delete(key); const k = KEYS.findIndex(x => x[0] === name); if (k >= 0) KEYS.splice(k, 1); });
      }, run(title) { const c = COMMANDS.find(x => x[0] === title); if (!c) throw new Error('No command: ' + title); return c[2](); } },
      statusBar: { add(text, opts = {}) {
        const el = document.createElement('span'); el.textContent = text; el.title = opts.title || manifest.name || id; el.style.cursor = opts.onClick ? 'pointer' : '';
        if (opts.onClick) el.onclick = safe(opts.onClick, 'status click');
        ($('#stXp') ? $('#stXp').before(el) : document.querySelector('#status')?.append(el));
        own(() => el.remove());
        return { set: t => (el.textContent = t), remove: () => el.remove() };
      } },
      panel(title, icon, render) {
        const pid = 'plug-' + id.replace(/\W/g, '_') + '-' + panelIds.length; panelIds.push(pid);
        const b = document.createElement('button'); Object.assign(b, { title, textContent: icon || '🧩' }); b.setAttribute('aria-label', title); b.dataset.view = pid;
        document.querySelector('#activity button[data-view="plugins"]')?.before(b);
        const sec = document.createElement('section'); sec.className = 'pane'; sec.id = 'pane-' + pid; sec.innerHTML = `<h2><span>${esc(title)}</span></h2><div class="plug-panel"></div>`; $('#side').append(sec);
        const draw = safe(() => render(sec.querySelector('.plug-panel')), 'panel');
        PANEL_RENDER.set(pid, draw);
        own(() => { b.remove(); sec.remove(); PANEL_RENDER.delete(pid); });
        return { refresh: () => sec.classList.contains('on') && draw(), show: () => setView(pid) };
      },
      tools: { register(t) {
        if (!t || !t.id || !t.name || typeof t.init !== 'function') throw new Error('tools.register needs { id, name, init }');
        const tool = { icon: '🧩', desc: '', html: '', ...t, id: 'plugin-' + id + '-' + t.id };
        FORGE_TOOLS.push(tool);
        const cmd = ['Tool: ' + tool.name, '', () => { setView('tools'); setTimeout(() => document.querySelector(`#pane-tools [data-tool="${tool.id}"]`)?.click(), 0); }];
        COMMANDS.push(cmd);
        own(() => { const i = FORGE_TOOLS.indexOf(tool); if (i >= 0) FORGE_TOOLS.splice(i, 1); const j = COMMANDS.indexOf(cmd); if (j >= 0) COMMANDS.splice(j, 1); });
      } },
      editor: {
        getText: () => ed().getModel()?.getValue() ?? '',
        setText: t => { const m = ed().getModel(); if (m) m.pushEditOperations([], [{ range: m.getFullModelRange(), text: String(t) }], () => null); },
        getSelection: () => { const e = ed(), m = e.getModel(); return m ? m.getValueInRange(e.getSelection()) : ''; },
        insert: t => { const e = ed(); if (!e.getModel()) throw new Error('No file is open'); e.executeEdits('plugin:' + id, e.getSelections().map(range => ({ range, text: String(t), forceMoveMarkers: true }))); e.focus(); },
        language: () => ed().getModel()?.getLanguageId() || null,
        path: () => S.active || null,
        onDidSave: fn => { const f = safe(fn, 'onDidSave'); listeners.save.push(f); own(() => (listeners.save = listeners.save.filter(x => x !== f))); },
        onDidOpen: fn => { const f = safe(fn, 'onDidOpen'); listeners.open.push(f); own(() => (listeners.open = listeners.open.filter(x => x !== f))); },
        onDidChange: fn => { const f = safe(fn, 'onDidChange'); listeners.change.push(f); own(() => (listeners.change = listeners.change.filter(x => x !== f))); },
      },
      languages: {
        registerCompletions(lang, items) { own((d => () => d.dispose())(monaco.languages.registerCompletionItemProvider(lang, { provideCompletionItems(model, pos) {
          const w = model.getWordUntilPosition(pos), range = new monaco.Range(pos.lineNumber, w.startColumn, pos.lineNumber, w.endColumn);
          return { suggestions: (typeof items === 'function' ? items() : items).map(i => ({ label: i.label, insertText: i.insertText ?? i.label, detail: i.detail || manifest.name, documentation: i.documentation, kind: monaco.languages.CompletionItemKind.Snippet, insertTextRules: i.snippet ? monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet : undefined, range })) };
        } }))); },
        registerHover(lang, fn) { const f = safe(fn, 'hover'); own((d => () => d.dispose())(monaco.languages.registerHoverProvider(lang, { provideHover(model, pos) { const w = model.getWordAtPosition(pos); const text = w && f(w.word, model.getLineContent(pos.lineNumber)); return text ? { contents: [{ value: String(text) }] } : null; } }))); },
      },
      ui: {
        toast: (msg, ms) => toast(String(msg), ms),
        modal: (html, wide) => modal(String(html), wide),
        close: () => ($('#modal').style.display = 'none'),
        input: (label, value = '') => new Promise(res => {
          const box = modal(`<h3 style="margin-top:0">${esc(label)}</h3><input id="plugIn" style="width:100%" value="${esc(value)}"><div class="row" style="padding-top:8px"><button class="primary" id="plugOk">OK</button></div>`);
          const done = v => { $('#modal').style.display = 'none'; res(v); };
          box.querySelector('#plugOk').onclick = () => done(box.querySelector('#plugIn').value);
          box.querySelector('#plugIn').onkeydown = e => { if (e.key === 'Enter') done(e.target.value); };
          box.querySelector('#btnModalClose').addEventListener('click', () => res(null), { once: true });
          setTimeout(() => box.querySelector('#plugIn').focus(), 0);
        }),
      },
      storage: { get: (k, d) => store.get(`fc.plugin.${id}.${k}`, d), set: (k, v) => store.set(`fc.plugin.${id}.${k}`, v) },
      workspace: {
        root: () => S.rootPath || null,
        readFile: rel => D.read(absIn(rel)),
        writeFile: async (rel, text) => { await D.write(absIn(rel), String(text)); },
      },
      terminal: { run: line => termRun({ line: String(line) }) },
      monaco: window.monaco,
      onDeactivate: fn => own(safe(fn, 'onDeactivate')),
    });
  }
  const PANEL_RENDER = new Map();

  /* ---------------- loading ---------------- */
  function unload(id) { const p = loaded.get(id); if (!p) return; for (const fn of p.cleanups.reverse()) { try { fn(); } catch (e) { console.error(e); } } loaded.delete(id); }
  function activate(entry) {
    const m = entry.manifest, cleanups = [];
    try {
      if (!m || !m.id) throw new Error('plugin.json is missing an "id"');
      // eslint-disable-next-line no-new-func
      new Function('forge', `"use strict";\n${entry.code}\n//# sourceURL=plugin:${m.id}`)(makeApi(m, entry.dir, cleanups));
      loaded.set(m.id, { manifest: m, dir: entry.dir, cleanups });
    } catch (e) {
      cleanups.reverse().forEach(fn => { try { fn(); } catch {} });
      loaded.set(m?.id || entry.folder, { manifest: m || { id: entry.folder }, dir: entry.dir, cleanups: [], error: e.message });
      if (CFG.pluginsShowErrors) toast(`🧩 Plugin “${m?.name || entry.folder}” failed: ${e.message}`, 7000);
    }
  }
  async function loadAll() {
    if (!IS_DESK || !D.pluginsScan) return;
    for (const id of [...loaded.keys()]) unload(id);
    scanned = await D.pluginsScan();
    if (CFG.pluginsEnabled) for (const p of scanned) {
      if (p.error) { loaded.set(p.folder, { manifest: { id: p.folder, name: p.folder }, dir: p.dir, cleanups: [], error: p.error }); continue; }
      if (!disabled().has(p.manifest.id)) activate(p);
    }
    renderPlugins();
  }
  const reloadOne = async id => { unload(id); scanned = await D.pluginsScan(); const p = scanned.find(x => x.manifest?.id === id); if (p && !disabled().has(id)) activate(p); renderPlugins(); };

  /* ---------------- events from the editor ---------------- */
  const prevSave = window.save;
  window.save = async (path = S.active, opts) => { const r = await prevSave(path, opts); listeners.save.forEach(f => f(path)); return r; };
  const prevOpen = window.openFile;
  window.openFile = async (...a) => { const r = await prevOpen(...a); listeners.open.forEach(f => f(S.active)); hookChange(); return r; };
  const hookedChange = new WeakSet();
  const hookChange = () => eds.forEach(e => { if (hookedChange.has(e)) return; hookedChange.add(e); let t; e.onDidChangeModelContent(() => { clearTimeout(t); t = setTimeout(() => listeners.change.forEach(f => f(S.active)), 250); }); });

  /* ---------------- Plugins view ---------------- */
  const btn = document.createElement('button'); Object.assign(btn, { title: 'Plugins', textContent: '🧩' }); btn.setAttribute('aria-label', 'Plugins'); btn.dataset.view = 'plugins';
  document.querySelector('#activity button[data-view="notes"]')?.after(btn);
  const pane = document.createElement('section'); pane.className = 'pane'; pane.id = 'pane-plugins'; $('#side').append(pane);
  function renderPlugins() {
    if (!pane.classList.contains('on')) return;
    const off = disabled(), ids = new Set([...scanned.map(p => p.manifest?.id || p.folder)]);
    const rows = [...ids].map(id => {
      const s = scanned.find(p => (p.manifest?.id || p.folder) === id), l = loaded.get(id), m = s?.manifest || l?.manifest || { id }, isOff = off.has(id) || !CFG.pluginsEnabled;
      return `<div class="plug ${isOff ? 'off' : ''}"><h4><span>${esc(m.name || id)} <span class="info">${esc(m.version || '')}</span></span><span class="info">${l?.error || s?.error ? '⚠ error' : isOff ? 'off' : '● on'}</span></h4>
        <div class="info">${esc(m.description || '')}${m.author ? ' · by ' + esc(m.author) : ''}</div>${l?.error || s?.error ? `<div class="err">${esc(l?.error || s?.error)}</div>` : ''}
        <div class="row"><button data-ptog="${esc(id)}">${off.has(id) ? 'Enable' : 'Disable'}</button><button data-preload="${esc(id)}">Reload</button><button data-pedit="${esc(id)}">Edit</button><button data-prem="${esc(id)}">Remove</button></div></div>`;
    }).join('');
    pane.innerHTML = `<h2><span>Plugins</span><span>${ids.size}</span></h2>
      <div class="row" style="padding:0 10px"><button class="primary" id="plugGallery">Browse gallery</button><button id="plugNew">New plugin…</button><button id="plugInstall">Install from folder…</button><button id="plugReloadAll">Reload all</button><button id="plugFolder">Open plugins folder</button></div>
      ${CFG.pluginsEnabled ? '' : '<p class="info" style="padding:0 12px">⚠ Safe mode: plugins are turned off in Settings → Plugins.</p>'}
      ${rows || '<p class="muted" style="padding:0 12px">No plugins yet. Try the gallery, or make your own with “New plugin…” — see Guides → “Writing plugins”.</p>'}
      <p class="info" style="padding:0 12px">Plugins can do anything the app can (read files, run commands). Only install plugins you trust.</p>`;
  }
  async function newPlugin(preset) {
    const dir = await D.pluginsDir();
    const id = preset?.id || (await askId()); if (!id) return;
    const files = preset?.files || { 'plugin.json': JSON.stringify({ id, name: id.replace(/[-_.]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()), version: '0.1.0', description: 'My first Nova Code Forge plugin.', main: 'main.js' }, null, 2) + '\n', 'main.js': STARTER };
    for (const [name, text] of Object.entries(files)) await D.write(`${dir}/${id}/${name}`, text);
    await reloadOne(id); setView('plugins');
    toast(preset ? `🧩 Installed “${JSON.parse(files['plugin.json']).name}”.` : `🧩 Created plugin “${id}”. Press Edit to open its folder.`, 6000);
  }
  async function askId() {
    const v = await new Promise(res => {
      const box = modal(`<h3 style="margin-top:0">New plugin</h3><p class="info">An id: letters, digits, dashes (for example <code>my-first-plugin</code>).</p><input id="plugIdIn" style="width:100%" value="my-first-plugin"><div class="row" style="padding-top:8px"><button class="primary" id="plugIdOk">Create</button></div>`);
      box.querySelector('#plugIdOk').onclick = () => { $('#modal').style.display = 'none'; res(box.querySelector('#plugIdIn').value.trim()); };
    });
    if (!v) return null;
    if (!/^[a-z0-9][\w.-]{0,63}$/i.test(v)) { toast('Use letters, digits, . _ or - (start with a letter or digit).'); return null; }
    if (scanned.some(p => (p.manifest?.id || p.folder) === v)) { toast('A plugin with that id already exists.'); return null; }
    return v;
  }
  const STARTER = `// Your plugin. \`forge\` is the plugin API — see Guides → "Writing plugins".
forge.commands.register("Say hello", () => {
  forge.ui.toast("👋 Hello from " + forge.id + "!");
});

const item = forge.statusBar.add("🧩 0 chars", { title: "Characters in this file" });
forge.editor.onDidChange(() => item.set("🧩 " + forge.editor.getText().length + " chars"));
`;
  function gallery() {
    modal('<h2 style="margin-top:0">🧩 Plugin gallery</h2><p class="info">Example plugins you can install with one click — then press Edit to read how they work and change them.</p>' +
      PLUGIN_GALLERY.map((p, i) => { const m = JSON.parse(p.files['plugin.json']), have = scanned.some(s => s.manifest?.id === p.id); return `<div class="card"><b>${esc(m.name)}</b> <span class="info">${esc(m.version)}</span><small>${esc(m.description)}</small><div class="row" style="padding-top:6px"><button ${have ? '' : 'class="primary"'} data-pgal="${i}">${have ? 'Reinstall' : 'Install'}</button></div></div>`; }).join(''), true);
  }

  document.addEventListener('click', async e => {
    const t = e.target, id = t.id;
    try {
      if (id === 'plugGallery') return gallery();
      if (id === 'plugNew') return newPlugin();
      if (id === 'plugReloadAll') { await loadAll(); return toast('🧩 Plugins reloaded'); }
      if (id === 'plugFolder') return D.openPath(await D.pluginsDir());
      if (id === 'plugInstall') {
        const src = await D.pickFolder(); if (!src) return;
        if (!confirm('Install this plugin? Plugins can read and change your files and run commands — only install plugins you trust.')) return;
        const pid = await D.pluginsInstall(src); await reloadOne(pid); return toast(`🧩 Installed ${pid}`);
      }
      if (t.dataset.pgal !== undefined) { const p = PLUGIN_GALLERY[+t.dataset.pgal]; $('#modal').style.display = 'none'; return newPlugin(p); }
      if (t.dataset.ptog) { const s = disabled(), pid = t.dataset.ptog; s.has(pid) ? s.delete(pid) : s.add(pid); store.set('fc.plugins.disabled', [...s]); return reloadOne(pid); }
      if (t.dataset.preload) { await reloadOne(t.dataset.preload); return toast('🧩 Reloaded ' + t.dataset.preload); }
      if (t.dataset.pedit) { const s = scanned.find(p => (p.manifest?.id || p.folder) === t.dataset.pedit); if (s) await openFolder(s.dir); return; }
      if (t.dataset.prem) {
        const s = scanned.find(p => (p.manifest?.id || p.folder) === t.dataset.prem);
        if (!s || !confirm(`Remove the plugin “${t.dataset.prem}”? Its folder goes to the Recycle Bin.`)) return;
        unload(t.dataset.prem); await D.trash(s.dir); scanned = await D.pluginsScan(); return renderPlugins();
      }
    } catch (err) { toast('🧩 ' + err.message, 6000); }
  });
  const prevSetView = setView;
  window.setView = v => { prevSetView(v); if (v === 'plugins') { D.pluginsScan?.().then(r => { scanned = r; renderPlugins(); }); } if (PANEL_RENDER.has(v)) PANEL_RENDER.get(v)(); };

  const add = (name, key, fn) => { COMMANDS.push([name, key, fn]); if (key) { keymap.set(key, fn); KEYS.push([name, key]); } };
  add('Plugins: Show Plugins', '', () => setView('plugins'));
  add('Plugins: Browse Gallery', '', gallery);
  add('Plugins: New Plugin…', '', () => newPlugin());
  add('Plugins: Reload All', '', () => loadAll().then(() => toast('🧩 Plugins reloaded')));
  add('Plugins: Open Plugins Folder', '', async () => D.openPath(await D.pluginsDir()));
  window.forgePlugins = { loaded, loadAll, reloadOne }; // for debugging from DevTools

  const prevReady = window.onForgeReady;
  window.onForgeReady = () => { prevReady?.(); renderSettings(); hookChange(); loadAll(); };
})();
