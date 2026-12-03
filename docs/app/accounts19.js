/* ===================== Accounts (Nova Code Forge 19.3) =====================
   Local learner profiles (own progress, XP, streaks, lesson code) + optional sync to a server YOU run (scripts/sync-server.mjs).
   Profile data = the learning keys in localStorage; switching saves the live keys into the old profile's blob, loads the new one and reloads. */
(() => {
  const REG = 'nf.profiles', ACT = 'nf.active', CLOUD = 'nf.cloud', LOCKS = 'nf.lockout', AUD = 'nf.audit', AUTOLOCK = 'nf.autolock';
  const LEARN = /^fc\.(done|lastLesson|reviews|activity|codetime|times|attempts|achievements|lesson\.|lnotes|lhard|certs|cards|typingBest|gameBest|stars|openTracks|lvFilter|solveLog|exam|weekGoal|journal|myLevel)/;
  const AVATARS = ['🧑‍💻', '🦊', '🐼', '🦉', '🐉', '🤖', '🧙', '🥷', '🚀', '🌙'];
  const ls = localStorage, rd = (k, d) => { try { return JSON.parse(ls.getItem(k)) ?? d; } catch { return d; } };
  const escA = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const learnKeys = () => Object.keys(ls).filter(k => LEARN.test(k));
  const snapshot = () => Object.fromEntries(learnKeys().map(k => [k, ls.getItem(k)]));
  const uid = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');
  const hashPin = async pin => { const salt = uid(); return { salt, hash: await sha(salt + ':' + pin) }; };
  const audit = (ev, p) => { try { const a = rd(AUD, []); a.push({ t: Date.now(), ev, p: p?.name || '' }); ls.setItem(AUD, JSON.stringify(a.slice(-200))); } catch {} };
  let why = ''; const pinWhy = () => why || 'Wrong PIN.';
  /* 19.6: five wrong PINs lock that profile for 30 s, doubling each further miss (max 1 h) */
  const checkPin = async (p, pin) => {
    why = ''; if (!p.pin) return true;
    const L = rd(LOCKS, {}), s = L[p.id] || { f: 0, u: 0 };
    if (s.u > Date.now()) { why = `Too many wrong PINs. Try again in ${Math.ceil((s.u - Date.now()) / 1000)} s.`; return false; }
    if ((await sha(p.pin.salt + ':' + pin)) === p.pin.hash) { delete L[p.id]; ls.setItem(LOCKS, JSON.stringify(L)); audit('unlock', p); return true; }
    s.f++; audit('wrong-pin', p);
    if (s.f >= 5) { s.u = Date.now() + Math.min(3600, 30 * 2 ** (s.f - 5)) * 1000; why = `Too many wrong PINs. Locked for ${Math.round((s.u - Date.now()) / 1000)} s.`; }
    L[p.id] = s; ls.setItem(LOCKS, JSON.stringify(L)); return false;
  };
  const newRecovery = async () => { const c = Array.from(crypto.getRandomValues(new Uint8Array(12)), b => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('').replace(/(.{4})(?=.)/g, '$1-'); return { code: c, rec: await hashPin(c) }; };
  /* prompt() is not available in the desktop app, so ask with our own dialog; resolves to the text or null. Labels mentioning PIN / passphrase / code are masked. */
  window.askText = window.askText || ((label, def = '', opts = {}) => new Promise(res => {
    const o = document.createElement('div'), secret = opts.secret ?? /PIN|passphrase|recovery code|type it again/i.test(label);
    o.style.cssText = 'position:fixed;inset:0;z-index:100000;background:#000b;display:flex;align-items:center;justify-content:center';
    o.innerHTML = '<div class="box" role="dialog" aria-modal="true" style="max-width:440px;width:90%;padding:16px"><p class="askL" style="margin-top:0"></p><input class="askI" style="width:100%" autocomplete="off" spellcheck="false"><div class="row" style="padding-top:10px"><button class="primary askOk">OK</button><button class="askNo">Cancel</button></div></div>';
    const i = o.querySelector('.askI'); o.querySelector('.askL').textContent = label; i.type = secret ? 'password' : 'text'; i.value = def || '';
    const back = document.activeElement, done = v => { o.remove(); try { back?.focus?.(); } catch {} res(v); };
    o.querySelector('.askOk').onclick = () => done(i.value); o.querySelector('.askNo').onclick = () => done(null);
    o.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); done(i.value); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); done(null); } else if (e.key === 'Tab') { const f = [...o.querySelectorAll('input,button')]; const k = f.indexOf(document.activeElement); e.preventDefault(); f[(k + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); } }, true);
    document.body.append(o); i.focus(); i.select();
  }));
  let reg = rd(REG, null);
  if (!reg || !reg.profiles?.length) { reg = { profiles: [{ id: 'p1', name: 'Learner', avatar: AVATARS[0], pin: null, created: Date.now(), updated: Date.now() }] }; ls.setItem(REG, JSON.stringify(reg)); ls.setItem(ACT, 'p1'); }
  if (!reg.profiles.some(p => p.id === ls.getItem(ACT))) ls.setItem(ACT, reg.profiles[0].id);
  const save = () => ls.setItem(REG, JSON.stringify(reg));
  const active = () => reg.profiles.find(p => p.id === ls.getItem(ACT));
  const bag = id => rd('nf.p.' + id, {});
  const dataOf = id => id === ls.getItem(ACT) ? snapshot() : bag(id);
  const clean = data => Object.fromEntries(Object.entries(data || {}).filter(([k, v]) => LEARN.test(k) && typeof v === 'string' && v.length < 4e6));
  const modal = html => { $('#modal').style.display = 'flex'; const b = $('#modalBox'); b.className = 'box'; b.innerHTML = html + '<div class="row"><button id="acClose">Close</button></div>'; };
  const msg = t => { const e = $('#acMsg'); if (e) e.textContent = t; else toast(t); };

  function switchTo(id) {
    const cur = ls.getItem(ACT); if (id === cur) return;
    ls.setItem('nf.p.' + cur, JSON.stringify(snapshot()));
    learnKeys().forEach(k => ls.removeItem(k));
    for (const [k, v] of Object.entries(clean(bag(id)))) ls.setItem(k, v);
    audit('switch', reg.profiles.find(x => x.id === id)); ls.setItem(ACT, id); sessionStorage.removeItem('nf.unlocked'); location.reload();
  }
  async function trySwitch(id) {
    const p = reg.profiles.find(x => x.id === id);
    if (p.pin) { const pin = await askText(`PIN for ${p.name}:`); if (pin === null) return; if (!(await checkPin(p, pin))) return msg(pinWhy()); sessionStorage.setItem('nf.unlockNext', id); }
    switchTo(id);
  }
  function download(name, obj) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(obj)], { type: 'application/json' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
  const pack = p => ({ format: 'nova-profile', v: 1, name: p.name, avatar: p.avatar, created: p.created, updated: p.updated, data: dataOf(p.id) });

  /* ---------- cloud sync (your own server) ---------- */
  const cloud = () => rd(CLOUD, { url: '', token: '' });
  function endpoint(p) {
    const c = cloud(); let u; try { u = new URL(c.url); } catch { throw new Error('Set a server URL first.'); }
    if (u.protocol !== 'https:' && !['localhost', '127.0.0.1', '[::1]'].includes(u.hostname)) throw new Error('Use https:// (plain http only for localhost).');
    return { url: u.href.replace(/\/$/, '') + '/profiles/' + encodeURIComponent(p.id), headers: { Authorization: 'Bearer ' + c.token, 'Content-Type': 'application/json' } };
  }
  async function push() {
    const p = active(); try { p.updated = Date.now(); save(); const e = endpoint(p);
      const r = await fetch(e.url, { method: 'PUT', headers: e.headers, body: JSON.stringify(pack(p)) });
      msg(r.ok ? `⬆ Pushed “${p.name}” (${new Date().toLocaleTimeString()}).` : `Push failed: HTTP ${r.status}`);
    } catch (e) { msg('Push failed: ' + e.message); }
  }
  async function pull() {
    const p = active(); try { const e = endpoint(p); const r = await fetch(e.url, { headers: e.headers });
      if (r.status === 404) return msg('Nothing on the server for this profile yet — push first.');
      if (!r.ok) return msg('Pull failed: HTTP ' + r.status);
      const j = await r.json(); if (j.format !== 'nova-profile') return msg('Server returned an unknown format.');
      if (!confirm(`Replace “${p.name}” on this device with the server copy from ${new Date(j.updated || 0).toLocaleString()}?`)) return;
      learnKeys().forEach(k => ls.removeItem(k)); for (const [k, v] of Object.entries(clean(j.data))) ls.setItem(k, v);
      p.updated = j.updated || Date.now(); save(); location.reload();
    } catch (e) { msg('Pull failed: ' + e.message); }
  }

  /* ---------- UI ---------- */
  const afterPin = () => (window.NovaAfterPin ? window.NovaAfterPin() : panel());
  function panel() {
    const cur = ls.getItem(ACT), c = cloud();
    modal(`<h2 style="margin-top:0">👤 Profiles &amp; sync</h2>
      <p class="info">Each profile keeps its own lesson progress, XP, streaks, reviews and saved lesson code. Settings and your files stay shared. A PIN only keeps casual users out of your profile on this device — it is not encryption.</p>
      ${reg.profiles.map(p => `<div class="row" style="align-items:center"><span style="font-size:20px">${escA(p.avatar)}</span> <b>${escA(p.name)}</b>${p.pin ? ' 🔒' : ''}${p.id === cur ? ' <span class="tag">active</span>' : ''}
        ${p.id === cur ? '' : `<button data-ac="switch" data-id="${p.id}">Switch</button>`}<button data-ac="export" data-id="${p.id}">Export</button><button data-ac="pin" data-id="${p.id}">${p.pin ? 'Change/clear PIN' : 'Set PIN'}</button><button data-ac="rename" data-id="${p.id}">Rename</button>${p.id === cur ? '' : `<button data-ac="del" data-id="${p.id}">Delete</button>`}</div>`).join('')}
      <h3>New profile</h3><div class="row"><input id="acName" placeholder="Name" maxlength="24" style="width:140px"> <select id="acAv">${AVATARS.map(a => `<option>${a}</option>`).join('')}</select> <button class="primary" data-ac="new">Create &amp; switch</button> <button data-ac="import">Import file…</button></div>
      <h3>Sync to your own server</h3><p class="info">Optional. Run <code>node scripts/sync-server.mjs</code> (see its header) on a machine you control, then enter its URL and token. Progress is sent only to that address. The token is stored on this device.</p>
      <div class="row"><input id="acUrl" placeholder="https://sync.example.com" value="${escA(c.url)}" style="width:230px"> <input id="acTok" type="password" class="acTok" placeholder="token" value="${escA(c.token)}" style="width:130px"></div>
      <div class="row"><button data-ac="push">⬆ Push active profile</button><button data-ac="pull">⬇ Pull into active profile</button></div><div id="acMsg" class="info"></div>`);
  }
  document.addEventListener('click', async e => {
    if (e.target.id === 'acClose') return void ($('#modal').style.display = 'none');
    if (e.target.id === 'acctBtn') return panel();
    const b = e.target.closest('[data-ac]'); if (!b) return; const a = b.dataset.ac, p = reg.profiles.find(x => x.id === b.dataset.id);
    if (a === 'switch') return trySwitch(p.id);
    if (a === 'new') { const name = ($('#acName').value || '').trim() || 'Learner ' + (reg.profiles.length + 1); const np = { id: uid(), name, avatar: $('#acAv').value, pin: null, created: Date.now(), updated: Date.now() }; reg.profiles.push(np); save(); ls.setItem('nf.p.' + np.id, '{}'); return switchTo(np.id); }
    if (a === 'rename') { const n = await askText('New name:', p.name); if (n && n.trim()) { p.name = n.trim().slice(0, 24); save(); panel(); renderLessons(); } return; }
    if (a === 'pin') { if (p.pin) { const old = await askText('Current PIN (leave the new one empty to clear):'); if (old === null || !(await checkPin(p, old))) return msg(pinWhy()); }
      const n = await askText('New PIN (4+ characters, empty = no PIN):'); if (n === null) return; if (n && n.length < 4) return msg('PIN must be at least 4 characters.'); p.pin = n ? await hashPin(n) : null; p.rec = null; audit(n ? 'pin-set' : 'pin-cleared', p);
      if (n) { const r = await newRecovery(); p.rec = r.rec; save(); afterPin(); return alert(`Recovery code for ${p.name}:

${r.code}

Write it down. It is the only way to remove a forgotten PIN, and it is shown once.`); }
      save(); return afterPin(); }
    if (a === 'del') { if (!confirm(`Delete profile “${p.name}” and all its progress? This cannot be undone.`)) return; if (p.pin) { const pin = await askText('PIN:'); if (pin === null || !(await checkPin(p, pin))) return msg(pinWhy()); } audit('delete', p); reg.profiles = reg.profiles.filter(x => x !== p); ls.removeItem('nf.p.' + p.id); save(); return panel(); }
    if (a === 'export') { if (p.pin) { const pin = await askText('PIN:'); if (pin === null || !(await checkPin(p, pin))) return msg(pinWhy()); } audit('export', p); return download(`nova-profile-${p.name.replace(/\W+/g, '_')}.json`, pack(p)); }
    if (a === 'import') { const f = document.createElement('input'); f.type = 'file'; f.accept = '.json'; f.onchange = async () => { try { const j = JSON.parse(await f.files[0].text()); if (j.format !== 'nova-profile' || typeof j.data !== 'object') throw new Error('Not a Nova profile file.');
        const np = { id: uid(), name: String(j.name || 'Imported').slice(0, 24), avatar: AVATARS.includes(j.avatar) ? j.avatar : AVATARS[0], pin: null, created: Date.now(), updated: j.updated || Date.now() }; reg.profiles.push(np); save(); ls.setItem('nf.p.' + np.id, JSON.stringify(clean(j.data))); audit('import', np); panel(); msg(`Imported “${np.name}”.`); } catch (err) { msg('Import failed: ' + err.message); } }; return f.click(); }
    if (a === 'push' || a === 'pull') { ls.setItem(CLOUD, JSON.stringify({ url: $('#acUrl').value.trim(), token: $('#acTok').value })); return a === 'push' ? push() : pull(); }
  });

  /* ---------- lock screen + lesson-list chip ---------- */
  const lockNow = () => {
    const p = active(); if (!p?.pin) return;
    if (sessionStorage.getItem('nf.unlockNext') === p.id) { sessionStorage.removeItem('nf.unlockNext'); sessionStorage.setItem('nf.unlocked', p.id); }
    if (sessionStorage.getItem('nf.unlocked') === p.id) return;
    modal(`<h2 style="margin-top:0">🔒 ${escA(p.avatar)} ${escA(p.name)}</h2><p class="info">Enter the PIN for this profile.</p><div class="row"><input id="acLockPin" type="password" placeholder="PIN" autofocus> <button class="primary" id="acUnlock">Unlock</button> <button id="acForgot">Forgot PIN?</button></div><div id="acMsg" class="info"></div>`);
    $('#modalBox .row:last-child')?.remove();
  };
  document.addEventListener('click', async e => { if (e.target.id !== 'acUnlock') return; const p = active(); if (await checkPin(p, $('#acLockPin').value)) { sessionStorage.setItem('nf.unlocked', p.id); $('#modal').style.display = 'none'; } else msg(pinWhy()); });
  document.addEventListener('click', async e => {
    if (e.target.id !== 'acForgot') return; const p = active();
    if (!p.rec) return msg('This PIN has no recovery code (it was set before 19.6). Set a new PIN from another profile’s Account panel, or export and re-import.');
    const c = await askText('Recovery code:'); if (c === null) return;
    if ((await sha(p.rec.salt + ':' + c.trim().toUpperCase())) !== p.rec.hash) { audit('bad-recovery', p); return msg('That code is not right.'); }
    p.pin = null; p.rec = null; save(); audit('pin-recovered', p); sessionStorage.setItem('nf.unlocked', p.id); $('#modal').style.display = 'none'; toast('🔓 PIN removed. Set a new one from 👤 Profiles.', 6000);
  });
  /* the lock screen cannot be dismissed with Esc or a click outside */
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#acLockPin') && $('#modal').style.display !== 'none') { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  document.addEventListener('click', e => { if (e.target.id === 'modal' && $('#acLockPin')) e.stopImmediatePropagation(); }, true);
  /* auto-lock after N idle minutes (Account Center → Security) */
  let idleAt = Date.now(); ['keydown', 'pointerdown', 'mousemove'].forEach(ev => addEventListener(ev, () => { idleAt = Date.now(); }, { passive: true }));
  setInterval(() => { const m = +ls.getItem(AUTOLOCK) || 0, p = active(); if (m && p?.pin && Date.now() - idleAt > m * 60000 && sessionStorage.getItem('nf.unlocked') === p.id) { sessionStorage.removeItem('nf.unlocked'); audit('auto-lock', p); lockNow(); } }, 15000);
  document.addEventListener('keydown', e => { if (e.target.id === 'acLockPin' && e.key === 'Enter') $('#acUnlock').click(); });
  const prevRender = window.renderLessons;
  window.renderLessons = () => { prevRender(); const p = active(); $('#lessonList')?.insertAdjacentHTML('afterbegin', `<div class="row"><button id="acctBtn" title="Profiles &amp; sync">${escA(p.avatar)} ${escA(p.name)} ▾</button></div>`); };
  const add = (n, f) => COMMANDS.push([n, '', f]);
  add('Account: Profiles & Sync…', panel); add('Account: Push Progress to My Server', push); add('Account: Pull Progress from My Server', pull);
  const prevReady = window.onForgeReady; window.onForgeReady = () => { prevReady?.(); lockNow(); };
  window.NovaAccounts = { active, panel, push, pull, audit, profiles: () => reg.profiles, bag, dataOf, clean, learnKeys, snapshot, save, AVATARS, sha, hashPin, checkPin, pinWhy, newRecovery, switchTo, trySwitch, uid, LEARN };
})();
