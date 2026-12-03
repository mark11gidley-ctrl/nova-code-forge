/* ===================== Accounts (Nova Code Forge 19.3) =====================
   Local learner profiles (own progress, XP, streaks, lesson code) + optional sync to a server YOU run (scripts/sync-server.mjs).
   Profile data = the learning keys in localStorage; switching saves the live keys into the old profile's blob, loads the new one and reloads. */
(() => {
  const REG = 'nf.profiles', ACT = 'nf.active', CLOUD = 'nf.cloud';
  const LEARN = /^fc\.(done|lastLesson|reviews|activity|codetime|times|attempts|achievements|lesson\.|lnotes|lhard|certs|cards|typingBest|gameBest|stars|openTracks|lvFilter|solveLog|exam|weekGoal|journal|myLevel)/;
  const AVATARS = ['🧑‍💻', '🦊', '🐼', '🦉', '🐉', '🤖', '🧙', '🥷', '🚀', '🌙'];
  const ls = localStorage, rd = (k, d) => { try { return JSON.parse(ls.getItem(k)) ?? d; } catch { return d; } };
  const escA = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const learnKeys = () => Object.keys(ls).filter(k => LEARN.test(k));
  const snapshot = () => Object.fromEntries(learnKeys().map(k => [k, ls.getItem(k)]));
  const uid = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');
  const hashPin = async pin => { const salt = uid(); return { salt, hash: await sha(salt + ':' + pin) }; };
  const checkPin = async (p, pin) => !p.pin || (await sha(p.pin.salt + ':' + pin)) === p.pin.hash;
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
    ls.setItem(ACT, id); sessionStorage.removeItem('nf.unlocked'); location.reload();
  }
  async function trySwitch(id) {
    const p = reg.profiles.find(x => x.id === id);
    if (p.pin) { const pin = prompt(`PIN for ${p.name}:`); if (pin === null) return; if (!(await checkPin(p, pin))) return msg('Wrong PIN.'); sessionStorage.setItem('nf.unlockNext', id); }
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
    if (a === 'rename') { const n = prompt('New name:', p.name); if (n && n.trim()) { p.name = n.trim().slice(0, 24); save(); panel(); renderLessons(); } return; }
    if (a === 'pin') { if (p.pin) { const old = prompt('Current PIN (leave the new one empty to clear):'); if (old === null || !(await checkPin(p, old))) return msg('Wrong PIN.'); }
      const n = prompt('New PIN (4+ characters, empty = no PIN):'); if (n === null) return; if (n && n.length < 4) return msg('PIN must be at least 4 characters.'); p.pin = n ? await hashPin(n) : null; save(); return panel(); }
    if (a === 'del') { if (!confirm(`Delete profile “${p.name}” and all its progress? This cannot be undone.`)) return; if (p.pin) { const pin = prompt('PIN:'); if (pin === null || !(await checkPin(p, pin))) return msg('Wrong PIN.'); } reg.profiles = reg.profiles.filter(x => x !== p); ls.removeItem('nf.p.' + p.id); save(); return panel(); }
    if (a === 'export') { if (p.pin) { const pin = prompt('PIN:'); if (pin === null || !(await checkPin(p, pin))) return msg('Wrong PIN.'); } return download(`nova-profile-${p.name.replace(/\W+/g, '_')}.json`, pack(p)); }
    if (a === 'import') { const f = document.createElement('input'); f.type = 'file'; f.accept = '.json'; f.onchange = async () => { try { const j = JSON.parse(await f.files[0].text()); if (j.format !== 'nova-profile' || typeof j.data !== 'object') throw new Error('Not a Nova profile file.');
        const np = { id: uid(), name: String(j.name || 'Imported').slice(0, 24), avatar: AVATARS.includes(j.avatar) ? j.avatar : AVATARS[0], pin: null, created: Date.now(), updated: j.updated || Date.now() }; reg.profiles.push(np); save(); ls.setItem('nf.p.' + np.id, JSON.stringify(clean(j.data))); panel(); msg(`Imported “${np.name}”.`); } catch (err) { msg('Import failed: ' + err.message); } }; return f.click(); }
    if (a === 'push' || a === 'pull') { ls.setItem(CLOUD, JSON.stringify({ url: $('#acUrl').value.trim(), token: $('#acTok').value })); return a === 'push' ? push() : pull(); }
  });

  /* ---------- lock screen + lesson-list chip ---------- */
  const lockNow = () => {
    const p = active(); if (!p?.pin) return;
    if (sessionStorage.getItem('nf.unlockNext') === p.id) { sessionStorage.removeItem('nf.unlockNext'); sessionStorage.setItem('nf.unlocked', p.id); }
    if (sessionStorage.getItem('nf.unlocked') === p.id) return;
    modal(`<h2 style="margin-top:0">🔒 ${escA(p.avatar)} ${escA(p.name)}</h2><p class="info">Enter the PIN for this profile.</p><div class="row"><input id="acLockPin" type="password" placeholder="PIN" autofocus> <button class="primary" id="acUnlock">Unlock</button></div><div id="acMsg" class="info"></div>`);
    $('#modalBox .row:last-child')?.remove();
  };
  document.addEventListener('click', async e => { if (e.target.id !== 'acUnlock') return; const p = active(); if (await checkPin(p, $('#acLockPin').value)) { sessionStorage.setItem('nf.unlocked', p.id); $('#modal').style.display = 'none'; } else msg('Wrong PIN.'); });
  document.addEventListener('keydown', e => { if (e.target.id === 'acLockPin' && e.key === 'Enter') $('#acUnlock').click(); });
  const prevRender = window.renderLessons;
  window.renderLessons = () => { prevRender(); const p = active(); $('#lessonList')?.insertAdjacentHTML('afterbegin', `<div class="row"><button id="acctBtn" title="Profiles &amp; sync">${escA(p.avatar)} ${escA(p.name)} ▾</button></div>`); };
  const add = (n, f) => COMMANDS.push([n, '', f]);
  add('Account: Profiles & Sync…', panel); add('Account: Push Progress to My Server', push); add('Account: Pull Progress from My Server', pull);
  const prevReady = window.onForgeReady; window.onForgeReady = () => { prevReady?.(); lockNow(); };
  window.NovaAccounts = { active, panel, push, pull };
})();
