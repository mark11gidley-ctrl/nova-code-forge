/* ===================== Languages: Español and 日本語 (Nova Code Forge 19.5) =====================
   A runtime translation layer. The English text stays in the code; every text node, title, placeholder and aria-label in the app
   chrome (menus, buttons, settings, commands, guides' titles, learning paths, toasts) is looked up in a dictionary and swapped.
   Lesson text, code and your own files are never touched. Dictionaries are added by i18n-es*.js / i18n-ja*.js via I18N.add(). */
(() => {
  const LANGS = { en: 'English', es: 'Español', ja: '日本語' };
  const D = { es: new Map(), ja: new Map() }, P = { es: [], ja: [] };
  let lang = store.get('fc.lang', 'en'); if (!LANGS[lang]) lang = 'en';
  window.I18N = {
    LANGS, get lang() { return lang; },
    add(l, obj) { for (const k in obj) D[l].set(k, obj[k]); },
    rows(rs) { for (const [en, es, ja] of rs) { if (es) D.es.set(en, es); if (ja) D.ja.set(en, ja); } }, // [english, español, 日本語]
    pat(l, rows) { P[l].push(...rows); },
    /* t(text) -> translated text in the current language (or the text itself). Also accepts { es, ja } per-language objects. */
    t(s, per) { if (per && typeof per === 'object') return per[lang] ?? s; return tr(String(s)); },
    set: setLang, apply: () => walk(document.body),
  };
  const LEAD = /^([^\p{L}\p{N}("“'‘]*)(.*?)([\s…:.!?·]*)$/su; // strip leading emoji/symbols and trailing … : . ! ? (keeps parentheses)
  function lookup(l, key) {
    const m = D[l].get(key); if (m !== undefined) return m;
    for (const [re, to] of P[l]) { const r = re.exec(key); if (r) return typeof to === 'function' ? to(...r.slice(1)) : key.replace(re, to); }
    return undefined;
  }
  function tr(s) {
    if (lang === 'en' || !s) return s;
    const lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0], core = s.trim().replace(/\s+/g, ' ');
    if (!core) return s;
    let r = lookup(lang, core);
    if (r === undefined) { const k = /^(.+?) (\([^)]*\))$/.exec(core); if (k) { const x = lookup(lang, k[1]); if (x !== undefined) r = x + ' ' + k[2]; } } // "Search (Ctrl+F)"
    if (r === undefined) { // ignore leading/trailing emoji, bullets, ellipsis and colons
      const m = LEAD.exec(core);
      if (m && m[2] && (m[1] || m[3])) { const x = lookup(lang, m[2]); if (x !== undefined) r = m[1] + x + m[3]; }
    }
    return r === undefined ? s : lead + r + trail;
  }
  const SKIP = 'SCRIPT,STYLE,TEXTAREA,CODE,PRE,INPUT,.monaco-editor,#editor,.lesson-body,.no-i18n,[contenteditable="true"],.xterm,#termOut';
  const origText = new WeakMap(), setText = new WeakMap(), ATTRS = ['title', 'placeholder', 'aria-label'];
  const skipEl = el => !el || el.closest(SKIP);
  function doText(n) {
    const el = n.parentElement; if (skipEl(el)) return;
    const cur = n.nodeValue;
    if (setText.get(n) === cur) { if (lang === 'en') { n.nodeValue = origText.get(n); setText.delete(n); } return; } // our own write
    origText.set(n, cur);
    const out = tr(cur); if (out !== cur) { setText.set(n, out); n.nodeValue = out; } else setText.delete(n);
  }
  function retext(n) { // language changed: recompute from the original English
    const el = n.parentElement; if (skipEl(el)) return;
    const o = setText.has(n) ? origText.get(n) : n.nodeValue; origText.set(n, o);
    const out = tr(o); if (out !== o) { setText.set(n, out); n.nodeValue = out; } else { setText.delete(n); n.nodeValue = o; }
  }
  const KEY = { title: 'i18nTitle', placeholder: 'i18nPlaceholder', 'aria-label': 'i18nAria' };
  const SKIP_ATTR = '.monaco-editor,#editor,.no-i18n,.xterm';
  function attrs(el) { // keep the English original in data-i18n-*, so switching language always starts from English
    if (!el.dataset || el.closest(SKIP_ATTR)) return;
    for (const a of ATTRS) {
      const v = el.getAttribute(a); if (v == null) continue;
      const k = KEY[a]; let src = el.dataset[k];
      if (src === undefined || (v !== src && v !== tr(src))) src = v; // the app changed it: take the new English
      const out = tr(src);
      if (out !== src) el.dataset[k] = src; else delete el.dataset[k];
      if (out !== v) el.setAttribute(a, out);
    }
  }
  function walk(root, again) {
    if (!root) return;
    if (root.nodeType === 3) { again ? retext(root) : doText(root); return; }
    if (root.nodeType !== 1 || skipEl(root)) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n = w.currentNode; attrs(root);
    while ((n = w.nextNode())) { if (n.nodeType === 3) (again ? retext : doText)(n); else attrs(n); }
  }
  /* live observer */
  let queue = new Set(), scheduled = false;
  const flush = () => { scheduled = false; const q = queue; queue = new Set(); if (lang === 'en' && !changed) return; for (const n of q) if (n.isConnected) walk(n); };
  let changed = lang !== 'en';
  const mo = new MutationObserver(ms => {
    if (lang === 'en' && !changed) return;
    for (const m of ms) {
      if (m.type === 'childList') m.addedNodes.forEach(n => queue.add(n));
      else if (m.type === 'characterData') queue.add(m.target);
      else if (m.type === 'attributes') queue.add(m.target);
    }
    if (!scheduled) { scheduled = true; requestAnimationFrame(flush); }
  });
  mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });

  /* toasts and the browser's own dialogs */
  const prevToast = window.toast;
  window.toast = (msg, ms) => prevToast(tr(String(msg)), ms);
  const prevConfirm = window.confirm.bind(window); window.confirm = m => prevConfirm(tr(String(m)));

  function setLang(l, quiet) {
    if (!LANGS[l]) return;
    lang = l; store.set('fc.lang', l); changed = true; document.documentElement.lang = l;
    const root = document.body, w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n; attrs(root); while ((n = w.nextNode())) { if (n.nodeType === 3) retext(n); else attrs(n); }
    if (window.renderSettings) try { renderSettings(); } catch {}
    document.dispatchEvent(new CustomEvent('forge:lang', { detail: l }));
    if (!quiet) toast(l === 'en' ? 'Language: English' : l === 'es' ? 'Idioma: español. Los menús del editor se actualizan al reiniciar.' : '言語: 日本語。エディターのメニューは再起動後に切り替わります。', 5000);
  }
  /* picker, commands, status-bar button */
  const picker = () => {
    $('#modal').style.display = 'flex'; const b = $('#modalBox'); b.className = 'box';
    b.innerHTML = `<h2 style="margin-top:0">🌐 Language · Idioma · 言語</h2><p class="info">${esc(tr('Changes the menus, buttons, settings and commands. Lesson text and your code stay as they are.'))}</p>` +
      Object.entries(LANGS).map(([k, n]) => `<div class="row"><button ${k === lang ? 'class="primary"' : ''} data-lang="${k}" style="min-width:180px;font-size:15px">${esc(n)}${k === lang ? ' ✓' : ''}</button></div>`).join('') +
      '<div class="row"><button id="langClose">Close</button></div>';
  };
  document.addEventListener('click', e => {
    const t = e.target.closest?.('[data-lang]'); if (t) { setLang(t.dataset.lang); picker(); return; }
    if (e.target.id === 'langClose') $('#modal').style.display = 'none';
  });
  const add = (n, f) => COMMANDS.push([n, '', f]);
  add('Language: Choose Language / Idioma / 言語', picker); add('Language: English', () => setLang('en')); add('Language: Español', () => setLang('es')); add('Language: 日本語', () => setLang('ja'));
  const st = document.createElement('span'); st.id = 'stLangBtn'; st.textContent = '🌐'; st.title = 'Language · Idioma · 言語'; st.style.cursor = 'pointer'; st.onclick = picker; st.className = 'no-i18n';
  ($('#stXp') ? $('#stXp').before(st) : document.querySelector('#status')?.append(st));

  /* first launch: offer the system language once */
  const prevReady = window.onForgeReady;
  window.onForgeReady = () => {
    prevReady?.();
    if (lang !== 'en') { walk(document.body, true); document.documentElement.lang = lang; }
    const nav = (navigator.language || 'en').slice(0, 2);
    if (!store.get('fc.langAsked', false) && (nav === 'es' || nav === 'ja') && lang === 'en') {
      store.set('fc.langAsked', true);
      setTimeout(() => { if (confirm((nav === 'es' ? '¿Usar Nova Code Forge en español?\n\nAceptar = español · Cancelar = English' : 'Nova Code Forge を日本語で使いますか？\n\nOK = 日本語 · キャンセル = English'))) setLang(nav, true); }, 2500);
    } else store.set('fc.langAsked', true);
  };
  if (lang !== 'en') { document.documentElement.lang = lang; }
})();
