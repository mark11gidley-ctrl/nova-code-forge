/* ===================== Nova Cloud client (Nova Code Forge 19.7) =====================
   Sign up / sign in to a Nova Cloud server you run (see cloud/README.md), sync profiles automatically, optional end-to-end encryption.
   The session token is kept on this device; the server password is never stored. */
(() => {
  const A = window.NovaAccounts, C = window.NovaAccountCenter; if (!A || !C) return;
  const ls = localStorage, rd = (k, d) => { try { return JSON.parse(ls.getItem(k)) ?? d; } catch { return d; } };
  const T = (en, es, ja) => (window.I18N ? I18N.t(en, { es, ja }) : en);
  const KEY = 'nf.cloud2', OPT = 'nf.cloud2opt';
  const st = () => rd(KEY, { url: '', token: '', user: null }), opt = () => ({ auto: true, e2e: false, ...rd(OPT, {}) });
  const setSt = v => ls.setItem(KEY, JSON.stringify(v)), setOpt = v => ls.setItem(OPT, JSON.stringify({ ...opt(), ...v }));
  let e2ePass = null, busy = false, lastDigest = ls.getItem('nf.cloud2digest') || '', status = { kind: 'off', t: 0, msg: '' };

  function base(url) {
    let u; try { u = new URL(url); } catch { throw new Error(T('Enter the server address first.', 'Escribe primero la dirección del servidor.', '先にサーバーのアドレスを入力してください。')); }
    if (u.protocol !== 'https:' && !['localhost', '127.0.0.1', '[::1]'].includes(u.hostname)) throw new Error(T('Use https:// (plain http is only allowed for localhost).', 'Usa https:// (http simple solo se permite en localhost).', 'https:// を使ってください (http は localhost のみ可)。'));
    return u.origin;
  }
  async function api(path, method = 'GET', body, token, url) {
    const s = st(), ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 20000);
    try {
      const r = await fetch(base(url || s.url) + path, { method, signal: ctl.signal, headers: { 'Content-Type': 'application/json', ...((token ?? s.token) ? { Authorization: 'Bearer ' + (token ?? s.token) } : {}) }, body: body ? JSON.stringify(body) : undefined });
      const j = await r.json().catch(() => ({}));
      if (r.status === 401 && s.token && !path.startsWith('/api/login') && !path.startsWith('/api/signup')) { setSt({ ...s, token: '', user: null }); setStatus('off'); throw new Error(T('Session expired — sign in again.', 'La sesión caducó: vuelve a iniciar sesión.', 'セッションの期限切れです。もう一度サインインしてください。')); }
      if (!r.ok) throw new Error(j.error || 'HTTP ' + r.status);
      return j;
    } catch (e) { throw e.name === 'AbortError' ? new Error(T('The server did not answer in time.', 'El servidor no respondió a tiempo.', 'サーバーが時間内に応答しませんでした。')) : e; } finally { clearTimeout(timer); }
  }

  /* ---------- sign in / out ---------- */
  async function auth(kind, url, username, password) {
    const j = await api('/api/' + kind, 'POST', { username, password }, '', url);
    setSt({ url: base(url), token: j.token, user: j.user }); A.audit('cloud-' + kind); setStatus('ok'); return j.user;
  }
  async function signOut() { try { await api('/api/logout', 'POST'); } catch {} const s = st(); setSt({ url: s.url, token: '', user: null }); e2ePass = null; setStatus('off'); A.audit('cloud-signout'); }

  /* ---------- push / pull ---------- */
  const active = () => A.profiles().find(p => p.id === ls.getItem('nf.active'));
  const digest = async () => A.sha(JSON.stringify(A.snapshot()));
  async function askPass(confirmIt) {
    if (e2ePass) return e2ePass;
    const p = await askText(T('Encryption passphrase (the server never sees it; lose it and the cloud copy cannot be read):', 'Frase de cifrado (el servidor nunca la ve; si la pierdes, la copia en la nube no se podrá leer):', '暗号化パスフレーズ (サーバーには送られません。紛失するとクラウド上のコピーは読めなくなります):'));
    if (!p) return null; if (p.length < 8) { toast(T('Use at least 8 characters.', 'Usa al menos 8 caracteres.', '8 文字以上にしてください。'), 4000); return null; }
    if (confirmIt && (await askText(T('Type it again to confirm:', 'Escríbela otra vez para confirmar:', '確認のためもう一度入力:'))) !== p) { toast(T('Passphrases differ.', 'Las frases no coinciden.', 'パスフレーズが一致しません。'), 4000); return null; }
    return (e2ePass = p);
  }
  async function pack(p) {
    const plain = { format: 'nova-profile', v: 1, name: p.name, avatar: p.avatar, created: p.created, updated: p.updated, data: A.dataOf(p.id) };
    if (!opt().e2e) return plain;
    const pass = await askPass(!st().everE2e); if (!pass) throw new Error(T('Push cancelled (no passphrase).', 'Envío cancelado (sin frase).', 'プッシュを中止しました (パスフレーズなし)。'));
    setSt({ ...st(), everE2e: true });
    return { format: 'nova-profile-enc', v: 1, name: p.name, avatar: p.avatar, updated: p.updated, enc: await C.encrypt(plain, pass) };
  }
  async function unpack(j) {
    if (j.format === 'nova-profile') return j;
    if (j.format !== 'nova-profile-enc') throw new Error(T('Unknown format from the server.', 'Formato desconocido del servidor.', 'サーバーからの形式が不明です。'));
    const pass = await askPass(false); if (!pass) throw new Error(T('Needs the encryption passphrase.', 'Hace falta la frase de cifrado.', '暗号化パスフレーズが必要です。'));
    try { return await C.decrypt(j.enc, pass); } catch (e) { e2ePass = null; throw e; }
  }
  async function push(manual) {
    if (busy) return; const s = st(); if (!s.token) return; busy = true; setStatus('sync');
    try {
      const p = active(); p.updated = Date.now(); A.save();
      await api('/api/profiles/' + encodeURIComponent(p.id), 'PUT', await pack(p));
      lastDigest = await digest(); ls.setItem('nf.cloud2digest', lastDigest); setStatus('ok');
      if (manual) toast('☁ ' + T('Saved to the cloud', 'Guardado en la nube', 'クラウドに保存しました') + ` (${new Date().toLocaleTimeString()})`, 3000);
    } catch (e) { setStatus('err', e.message); if (manual) toast('☁ ' + e.message, 6000); } finally { busy = false; }
  }
  async function fetchProfile(id) { return unpack(await api('/api/profiles/' + encodeURIComponent(id))); }
  async function pullInto(id) {
    const p = active();
    try {
      const j = await fetchProfile(id);
      if (!confirm(T(`Replace “${p.name}” on this device with the cloud copy from ${new Date(j.updated || 0).toLocaleString()}? (A restore point is saved first.)`, `¿Reemplazar «${p.name}» en este dispositivo con la copia de la nube del ${new Date(j.updated || 0).toLocaleString()}? (Antes se guarda un punto de restauración.)`, `この端末の「${p.name}」を ${new Date(j.updated || 0).toLocaleString()} のクラウド コピーで置き換えますか？ (先に復元ポイントを保存します)`))) return;
      C.snap(true); A.learnKeys().forEach(k => ls.removeItem(k)); for (const [k, v] of Object.entries(A.clean(j.data))) ls.setItem(k, v);
      p.updated = j.updated || Date.now(); A.save(); ls.removeItem('nf.cloud2digest'); A.audit('cloud-pull'); location.reload();
    } catch (e) { toast('☁ ' + e.message, 6000); }
  }
  async function addAsNew(id) {
    try { const j = await fetchProfile(id), np = { id: A.uid(), name: String(j.name || 'Cloud').slice(0, 20), avatar: A.AVATARS.includes(j.avatar) ? j.avatar : A.AVATARS[0], pin: null, created: j.created || Date.now(), updated: j.updated || Date.now() };
      A.profiles().push(np); A.save(); ls.setItem('nf.p.' + np.id, JSON.stringify(A.clean(j.data))); A.audit('cloud-add'); toast('☁ ' + T('Added as a new profile — switch to it from 👤 Profiles.', 'Añadido como perfil nuevo: cámbialo desde 👤 Perfiles.', '新しいプロフィールとして追加しました。👤 プロフィールから切り替えてください。'), 6000); renderTab();
    } catch (e) { toast('☁ ' + e.message, 6000); }
  }

  /* ---------- auto-sync ---------- */
  async function tick(first) {
    const s = st(); if (!s.token || !opt().auto || busy) return;
    if (opt().e2e && !e2ePass) return setStatus('warn', T('Auto-sync paused: enter the passphrase (☁ tab).', 'Sincronización en pausa: introduce la frase (pestaña ☁).', '自動同期を一時停止: パスフレーズを入力してください (☁ タブ)。'));
    try {
      const d = await digest(), p = active();
      if (first) { // is the cloud copy newer than anything this device has pushed or changed?
        const list = (await api('/api/profiles')).profiles, mine = list.find(x => x.id === p.id);
        if (mine && mine.updated > (p.updated || 0) + 1000 && d === lastDigest) { if (confirm(T('Your cloud copy of this profile is newer. Load it now?', 'La copia en la nube de este perfil es más reciente. ¿Cargarla ahora?', 'このプロフィールのクラウド コピーの方が新しいです。今すぐ読み込みますか？'))) return pullInto(p.id); }
      }
      if (d !== lastDigest) await push(false); else setStatus('ok');
    } catch (e) { setStatus('err', e.message); }
  }

  /* ---------- status bar ---------- */
  const el = document.createElement('span'); el.style.cursor = 'pointer'; el.id = 'stCloud'; el.onclick = () => C.center('cloud');
  const bar = () => ($('#stXp') ? $('#stXp').before(el) : document.querySelector('#status')?.append(el));
  function setStatus(kind, msg = '') { status = { kind, t: Date.now(), msg }; paint(); }
  function paint() {
    const s = st(); if (!s.token) { el.textContent = ''; return; }
    el.textContent = { ok: '☁✓', sync: '☁⇅', err: '☁⚠', warn: '☁⏸', off: '' }[status.kind] || '☁';
    el.title = `☁ ${s.user?.username || ''} @ ${s.url} — ${status.msg || (status.kind === 'ok' ? T('in sync', 'sincronizado', '同期済み') : status.kind)}`;
  }

  /* the project site can publish a default server (docs/cloud.json) so it can change without a new release; read only when the Cloud tab opens */
  let dflt;
  const defaultServer = async () => { if (dflt !== undefined) return dflt; dflt = ''; try { const r = await fetch('https://mark11gidley-ctrl.github.io/nova-code-forge/cloud.json', { cache: 'no-store' }); const j = await r.json(); if (typeof j.server === 'string' && /^https:\/\//.test(j.server)) dflt = j.server.replace(/\/$/, ''); } catch {} return dflt; };
  /* ---------- the ☁ Cloud tab ---------- */
  const kb = b => (b < 1048576 ? (b / 1024).toFixed(0) + ' KB' : (b / 1048576).toFixed(1) + ' MB');
  async function body() {
    const s = st(), o = opt(), url = esc(s.url || (await defaultServer()) || (typeof IS_DESK !== 'undefined' && IS_DESK ? 'http://localhost:8787' : ''));
    if (!s.token) return `<p class="info">${T('Sign in to a Nova Cloud server to keep your profiles in sync across devices. You run the server yourself — see cloud/README.md in the project, or use the local one on this PC.', 'Inicia sesión en un servidor Nova Cloud para mantener tus perfiles sincronizados entre dispositivos. El servidor lo gestionas tú: mira cloud/README.md, o usa el local de este PC.', 'Nova Cloud サーバーにサインインして、複数の端末でプロフィールを同期します。サーバーは自分で運用します (cloud/README.md を参照、またはこの PC のローカル サーバーを使用)。')}</p>
      <div class="row"><input id="clUrl" placeholder="https://sync.example.com" value="${url}" style="width:260px" aria-label="Server address"> <button id="clLocal">${T('Use this PC (localhost:8787)', 'Usar este PC (localhost:8787)', 'この PC を使う (localhost:8787)')}</button></div>
      <div class="row"><input id="clUser" placeholder="${T('username', 'usuario', 'ユーザー名')}" autocomplete="username" style="width:150px"> <input id="clPass" type="password" placeholder="${T('password (10+ characters)', 'contraseña (10+ caracteres)', 'パスワード (10 文字以上)')}" autocomplete="current-password" style="width:190px"></div>
      <div class="row"><button class="primary" id="clIn">${T('Sign in', 'Iniciar sesión', 'サインイン')}</button><button id="clUp">${T('Create account', 'Crear cuenta', 'アカウント作成')}</button></div><div id="clMsg" class="info" role="status"></div>`;
    let me = null, list = [], err = '';
    try { me = (await api('/api/me')).user; setSt({ ...st(), user: me }); list = (await api('/api/profiles')).profiles; } catch (e) { err = e.message; }
    if (!st().token) return `<p class="info">${esc(err)}</p>` + (await body());
    const cur = ls.getItem('nf.active');
    return `<div class="row" style="align-items:center"><b>☁ ${esc(s.user?.username || '')}</b> <span class="info">@ ${esc(s.url)}${me ? ` · ${kb(me.used)} / ${kb(me.quota)}` : ''}</span> <button id="clOut">${T('Sign out', 'Cerrar sesión', 'サインアウト')}</button></div>${err ? `<p class="info">⚠ ${esc(err)}</p>` : ''}
      <div class="row"><label><input type="checkbox" id="clAuto" ${o.auto ? 'checked' : ''}> ${T('Auto-sync (every 2 minutes when something changed)', 'Sincronización automática (cada 2 minutos si hay cambios)', '自動同期 (変更があれば 2 分ごと)')}</label></div>
      <div class="row"><label><input type="checkbox" id="clE2e" ${o.e2e ? 'checked' : ''}> ${T('Encrypt before upload (end-to-end; the server cannot read your progress)', 'Cifrar antes de subir (extremo a extremo; el servidor no puede leer tu progreso)', 'アップロード前に暗号化 (エンドツーエンド。サーバーは進捗を読めません)')}</label></div>
      <div class="row"><button class="primary" id="clPush">⬆ ${T('Save this profile now', 'Guardar este perfil ahora', 'このプロフィールを今すぐ保存')}</button></div>
      <h3>${T('Profiles in the cloud', 'Perfiles en la nube', 'クラウド上のプロフィール')}</h3>
      ${list.map(p => `<div class="row" style="align-items:center"><span>${esc(p.avatar || '🙂')} <b>${esc(p.name || p.id)}</b>${p.id === cur ? ' <span class="tag">active</span>' : ''} ${p.encrypted ? '🔒' : ''} <span class="info">${new Date(p.updated || 0).toLocaleString()} · ${kb(p.size)}</span></span>${p.id === cur ? `<button data-cl="pull" data-id="${esc(p.id)}">⬇ ${T('Load into this profile', 'Cargar en este perfil', 'このプロフィールに読み込む')}</button>` : ''}<button data-cl="new" data-id="${esc(p.id)}">${T('Add as new profile', 'Añadir como perfil nuevo', '新しいプロフィールとして追加')}</button><button data-cl="del" data-id="${esc(p.id)}">${T('Delete', 'Borrar', '削除')}</button></div>`).join('') || `<p class="muted">${T('Nothing saved yet.', 'Todavía no hay nada guardado.', 'まだ何も保存されていません。')}</p>`}
      <h3>${T('Account', 'Cuenta', 'アカウント')}</h3><div class="row"><button id="clPw">${T('Change password…', 'Cambiar contraseña…', 'パスワードを変更…')}</button><button id="clDel">${T('Delete my cloud account…', 'Eliminar mi cuenta en la nube…', 'クラウド アカウントを削除…')}</button></div><div id="clMsg" class="info" role="status"></div>`;
  }
  const msg = t => { const e = $('#clMsg'); if (e) e.textContent = t; else toast(t); };
  async function renderTab() { const b = $('#acBody'); if (b && $('#acTabs')) { b.innerHTML = '<p class="muted">…</p>'; b.innerHTML = await body(); } }
  document.addEventListener('click', async e => {
    const t = e.target; if (!t.closest?.('#modalBox')) return; const id = t.id, d = t.dataset;
    try {
      if (id === 'clLocal') { $('#clUrl').value = 'http://localhost:8787'; return; }
      if (id === 'clIn' || id === 'clUp') {
        const url = $('#clUrl').value.trim(), u = $('#clUser').value.trim(), p = $('#clPass').value; msg('…');
        await auth(id === 'clIn' ? 'login' : 'signup', url, u, p); toast('☁ ' + T('Signed in', 'Sesión iniciada', 'サインインしました'), 3000); await renderTab(); setTimeout(() => tick(true), 500); return;
      }
      if (id === 'clOut') { await signOut(); return renderTab(); }
      if (id === 'clPush') { await push(true); return renderTab(); }
      if (d.cl === 'pull') return pullInto(d.id);
      if (d.cl === 'new') return addAsNew(d.id);
      if (d.cl === 'del') { if (confirm(T('Delete this cloud copy? Your local data is not touched.', '¿Borrar esta copia en la nube? Tus datos locales no se tocan.', 'このクラウド コピーを削除しますか？ この端末のデータは変更されません。'))) { await api('/api/profiles/' + encodeURIComponent(d.id), 'DELETE'); renderTab(); } return; }
      if (id === 'clPw') { const o = await askText(T('Current password:', 'Contraseña actual:', '現在のパスワード:'), '', { secret: true }); if (!o) return; const n = await askText(T('New password (10+ characters):', 'Nueva contraseña (10+ caracteres):', '新しいパスワード (10 文字以上):'), '', { secret: true }); if (!n) return; await api('/api/password', 'POST', { oldPassword: o, newPassword: n }); return msg('✅ ' + T('Password changed. Other devices were signed out.', 'Contraseña cambiada. Se cerró la sesión en los demás dispositivos.', 'パスワードを変更しました。他の端末はサインアウトされました。')); }
      if (id === 'clDel') { if (!confirm(T('Delete your cloud account and every profile stored there? This cannot be undone. Local data stays.', '¿Eliminar tu cuenta en la nube y todos los perfiles guardados allí? No se puede deshacer. Los datos locales se conservan.', 'クラウド アカウントと保存済みのすべてのプロフィールを削除しますか？ 元に戻せません。この端末のデータは残ります。'))) return; const pw = await askText(T('Password:', 'Contraseña:', 'パスワード:'), '', { secret: true }); if (!pw) return; await api('/api/me', 'DELETE', { password: pw }); const s = st(); setSt({ url: s.url, token: '', user: null }); setStatus('off'); return renderTab(); }
    } catch (err) { msg('⚠ ' + err.message); }
  });
  document.addEventListener('change', async e => {
    if (e.target.id === 'clAuto') { setOpt({ auto: e.target.checked }); if (e.target.checked) tick(false); }
    if (e.target.id === 'clE2e') { setOpt({ e2e: e.target.checked }); if (e.target.checked) { e2ePass = null; if (await askPass(true)) await push(true); else { e.target.checked = false; setOpt({ e2e: false }); } } else push(true); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && ['clPass', 'clUser', 'clUrl'].includes(e.target.id)) $('#clIn')?.click(); });

  window.NovaCloud = { body, push, tick, api, auth, signOut, st };
  const add = (n, f) => COMMANDS.push([n, '', f]);
  add('Cloud: Account & Sync…', () => C.center('cloud')); add('Cloud: Save This Profile Now', () => push(true)); add('Cloud: Sign Out', async () => { await signOut(); toast('☁ ' + T('Signed out', 'Sesión cerrada', 'サインアウトしました'), 2500); });
  const prevReady = window.onForgeReady; window.onForgeReady = () => { prevReady?.(); bar(); if (st().token) { setStatus('ok'); setTimeout(() => tick(true), 6000); } setInterval(() => tick(false), 120000); };
  addEventListener('beforeunload', () => { if (st().token && opt().auto && !opt().e2e) { try { const s = st(), p = active(); if (!p) return; fetch(base(s.url) + '/api/profiles/' + encodeURIComponent(p.id), { method: 'PUT', keepalive: true, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + s.token }, body: JSON.stringify({ format: 'nova-profile', v: 1, name: p.name, avatar: p.avatar, created: p.created, updated: Date.now(), data: A.snapshot() }) }).catch(() => {}); } catch {} } });
})();
