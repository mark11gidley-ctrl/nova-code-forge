/* ===================== Quality & accessibility (Nova Code Forge 19.6) =====================
   Error log + diagnostics report, storage manager, study-time tracking, accessible dialogs (focus trap, focus return),
   labels for icon-only buttons, high-contrast mode, reduced-motion support, skip link. */
(() => {
  const VERSION = '19.9.1', ls = localStorage, rd = (k, d) => { try { return JSON.parse(ls.getItem(k)) ?? d; } catch { return d; } };
  const T = (en, es, ja) => (window.I18N ? I18N.t(en, { es, ja }) : en);
  const day = () => new Date().toLocaleDateString('en-CA');

  /* ---------- error log (in memory, last 50) ---------- */
  const errors = []; let lastToast = 0;
  const note = (kind, msg, src) => { errors.push({ t: Date.now(), kind, msg: String(msg).slice(0, 300), src: String(src || '').slice(0, 120) }); if (errors.length > 50) errors.shift(); };
  addEventListener('error', e => { note('error', e.message, (e.filename || '').split('/').pop() + ':' + e.lineno); if (Date.now() - lastToast > 30000 && !/ResizeObserver/.test(e.message || '')) { lastToast = Date.now(); console.warn('Nova Code Forge error', e.message); } });
  addEventListener('unhandledrejection', e => note('promise', e.reason?.message || e.reason, ''));
  const origErr = console.error; console.error = (...a) => { try { note('console', a.map(x => x?.message || String(x)).join(' '), ''); } catch {} origErr.apply(console, a); };

  /* ---------- storage ---------- */
  const groups = [['Lesson code & progress', /^fc\.(lesson\.|done|attempts|times|solveLog|reviews)/], ['Profiles', /^nf\./], ['Settings', /^fc\.settings|^fc\.keybindings|^fc\.lang|^fc\.theme/], ['Snippets & notes', /^fc\.(snippets|notes|lnotes|journal)/], ['Plugins', /^fc\.plugin/], ['Other', /./]];
  function usage() {
    const out = groups.map(([n]) => ({ n, b: 0, k: 0 })); let total = 0;
    for (const k of Object.keys(ls)) { const b = (k.length + (ls.getItem(k) || '').length) * 2; total += b; const i = groups.findIndex(([, re]) => re.test(k)); out[i].b += b; out[i].k++; }
    return { out, total };
  }
  const kb = b => (b < 1024 * 1024 ? (b / 1024).toFixed(0) + ' KB' : (b / 1048576).toFixed(1) + ' MB');

  /* ---------- report ---------- */
  function report() {
    const u = usage();
    return [`Nova Code Forge ${VERSION}`, `Time: ${new Date().toISOString()}`, `Platform: ${navigator.userAgent}`, `Language: ${window.I18N ? I18N.lang : 'en'}  ·  Screen: ${innerWidth}×${innerHeight} @${devicePixelRatio}x`,
      `Lessons: ${LESSONS.length}  ·  Solved: ${S.done.size}  ·  Plugins loaded: ${window.forgePlugins ? window.forgePlugins.loaded.size : 0}  ·  Commands: ${COMMANDS.length}`,
      `Storage: ${kb(u.total)} (${u.out.map(g => g.n + ' ' + kb(g.b)).join(', ')})`, '', `Recent errors (${errors.length}):`, ...errors.slice(-20).map(e => `  ${new Date(e.t).toLocaleTimeString()} [${e.kind}] ${e.msg} ${e.src}`)].join('\n');
  }
  function diagnostics() {
    const u = usage(), q = ls.getItem('nf.autolock');
    $('#modal').style.display = 'flex'; const b = $('#modalBox'); b.className = 'box wide';
    b.innerHTML = `<h2 style="margin-top:0">🩺 ${T('Diagnostics', 'Diagnóstico', '診断')}</h2><p class="info">${T('Nothing here leaves your device unless you copy it. Paste the report into a bug report if something goes wrong.', 'Nada de esto sale de tu dispositivo a menos que lo copies. Pega el informe en un reporte de error si algo falla.', 'コピーしない限り、ここの内容は端末の外に出ません。問題が起きたら、このレポートをバグ報告に貼り付けてください。')}</p>
      <pre id="dgOut" style="white-space:pre-wrap;max-height:36vh;overflow:auto"></pre>
      <h3>${T('Storage', 'Almacenamiento', 'ストレージ')} — ${kb(u.total)}</h3>${u.out.map(g => `<div class="row"><span style="width:220px">${g.n}</span><div style="height:8px;border-radius:4px;background:var(--acc,#0f9);width:${Math.max(3, Math.round(240 * g.b / Math.max(1, u.total)))}px"></div><span class="info">${kb(g.b)} · ${g.k}</span></div>`).join('')}
      <div class="row" style="padding-top:10px"><button class="primary" id="dgCopy">📋 ${T('Copy report', 'Copiar informe', 'レポートをコピー')}</button><button id="dgSafe">${T('Reload without plugins (safe mode test)', 'Recargar sin plugins (prueba de modo seguro)', 'プラグインなしで再読み込み (セーフ モード確認)')}</button><button id="dgHealth">✅ ${T('Check data health', 'Comprobar datos', 'データの健全性チェック')}</button><button id="acClose">${T('Close', 'Cerrar', '閉じる')}</button></div><div id="dgMsg" class="info"></div>`;
    $('#dgOut').textContent = report();
  }
  /* data health: look for corrupted JSON in the keys the app depends on */
  function health() {
    const bad = []; for (const k of Object.keys(ls)) if (/^(fc\.|nf\.)/.test(k) && !/^fc\.(lang|theme|seenVersion|uiTip)/.test(k)) { const v = ls.getItem(k); if (v && /^[\[{]/.test(v)) { try { JSON.parse(v); } catch { bad.push(k); } } }
    const dup = S.done.size - [...S.done].filter(id => LESSONS.some(l => l.id === id)).length;
    return { bad, orphan: dup };
  }
  document.addEventListener('click', async e => {
    const t = e.target; if (!t.id) return;
    if (t.id === 'dgCopy') { try { await navigator.clipboard.writeText(report()); $('#dgMsg').textContent = '✅ ' + T('Copied.', 'Copiado.', 'コピーしました。'); } catch { $('#dgMsg').textContent = T('Select the text above and copy it manually.', 'Selecciona el texto de arriba y cópialo a mano.', '上のテキストを選択して手動でコピーしてください。'); } }
    if (t.id === 'dgSafe') { if (confirm('Plugins stay installed; they are just turned off until you switch them back on in Settings → Plugins. Continue?')) { try { const s = JSON.parse(ls.getItem('fc.settings') || '{}'); s.pluginsEnabled = false; ls.setItem('fc.settings', JSON.stringify(s)); } catch {} location.reload(); } }
    if (t.id === 'dgHealth') { const h = health(); $('#dgMsg').textContent = h.bad.length || h.orphan ? `⚠ ${h.bad.length ? 'Unreadable: ' + h.bad.join(', ') + '. ' : ''}${h.orphan ? h.orphan + ' solved id(s) no longer exist (harmless).' : ''}` : '✅ ' + T('All stored data is readable.', 'Todos los datos guardados son legibles.', '保存データはすべて読み取れます。'); }
  });

  /* ---------- study time (minutes with real activity, per day) ---------- */
  let lastInput = Date.now(); ['keydown', 'pointerdown', 'wheel'].forEach(ev => addEventListener(ev, () => { lastInput = Date.now(); }, { passive: true }));
  setInterval(() => {
    if (document.hidden || Date.now() - lastInput > 90000) return;
    const m = rd('fc.activityMin', {}); m[day()] = (m[day()] || 0) + 1; ls.setItem('fc.activityMin', JSON.stringify(m));
    const keys = Object.keys(m); if (keys.length > 400) { keys.sort().slice(0, keys.length - 400).forEach(k => delete m[k]); ls.setItem('fc.activityMin', JSON.stringify(m)); }
  }, 60000);

  /* ---------- accessibility ---------- */
  const css = document.createElement('style');
  css.textContent = `@media (prefers-reduced-motion: reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
body.hc196{filter:contrast(1.2)} body.hc196 *:focus-visible{outline:3px solid #ffbf00!important;outline-offset:1px!important} body.hc196 .info,body.hc196 .muted{opacity:1!important}
.skip196{position:fixed;left:8px;top:-60px;z-index:99999;padding:8px 12px;background:#000;color:#fff;border:2px solid #ffbf00;border-radius:6px;transition:top .15s}.skip196:focus{top:8px}`;
  document.head.append(css);
  const hc = () => document.body.classList.toggle('hc196', !!rd('fc.hc196', false));
  const skip = Object.assign(document.createElement('a'), { className: 'skip196', href: '#editor', textContent: 'Skip to editor' });
  skip.onclick = e => { e.preventDefault(); try { (window.eds?.[0] || window.ed?.())?.focus(); } catch { document.querySelector('#editor textarea')?.focus(); } };
  document.body.prepend(skip);
  /* icon-only buttons get an accessible name from their title */
  const label = root => root.querySelectorAll?.('button:not([aria-label]),[role=button]:not([aria-label])').forEach(b => { const txt = (b.textContent || '').trim(); if (!txt || /^[\p{Extended_Pictographic}\p{S}\s·…▾▸×+\-⟳⊟]+$/u.test(txt)) { const n = b.title || b.dataset.view || ''; if (n) b.setAttribute('aria-label', n); } });
  label(document); new MutationObserver(m => { for (const r of m) r.addedNodes.forEach(n => n.nodeType === 1 && label(n)); }).observe(document.body, { childList: true, subtree: true });
  /* dialogs: role, focus into the dialog, keep Tab inside, return focus on close */
  const modal = document.getElementById('modal'), box = document.getElementById('modalBox');
  if (modal && box) {
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); let back = null, wasOpen = false;
    const focusables = () => [...box.querySelectorAll('button,input,select,textarea,a[href],[tabindex]:not([tabindex="-1"])')].filter(x => !x.disabled && x.offsetParent !== null);
    new MutationObserver(() => {
      const open = modal.style.display !== 'none' && modal.style.display !== '';
      if (open && !wasOpen) { back = document.activeElement; setTimeout(() => { if (!box.contains(document.activeElement)) (box.querySelector('[autofocus],input,select') || focusables()[0] || box).focus?.(); const h = box.querySelector('h1,h2,h3'); if (h) box.setAttribute('aria-label', h.textContent.slice(0, 80)); }, 30); }
      if (!open && wasOpen) { try { back?.focus?.(); } catch {} back = null; }
      wasOpen = open;
    }).observe(modal, { attributes: true, attributeFilter: ['style'] });
    modal.addEventListener('keydown', e => { if (e.key !== 'Tab') return; const f = focusables(); if (!f.length) return; const first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } });
  }
  const add = (n, f) => COMMANDS.push([n, '', f]);
  add('Help: Diagnostics & Storage', diagnostics); add('Help: Copy Diagnostics Report', async () => { try { await navigator.clipboard.writeText(report()); toast('🩺 Diagnostics report copied', 3000); } catch { diagnostics(); } });
  add('Accessibility: Toggle High Contrast', () => { ls.setItem('fc.hc196', JSON.stringify(!rd('fc.hc196', false))); hc(); toast(rd('fc.hc196', false) ? 'High contrast on' : 'High contrast off', 2500); });
  const prevReady = window.onForgeReady; window.onForgeReady = () => { prevReady?.(); hc(); };
  window.NovaQuality = { report, errors, usage, health, diagnostics, VERSION };
})();
