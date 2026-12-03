/* ===================== Account Center (Nova Code Forge 19.6) =====================
   Overview + heat-map, 24 extra badges, security (auto-lock, lock-out, recovery codes), encrypted backups, restore points,
   an activity log and a local leaderboard. Everything stays on this device unless you export it. */
(() => {
  const A = window.NovaAccounts; if (!A) return;
  const ls = localStorage, rd = (k, d) => { try { return JSON.parse(ls.getItem(k)) ?? d; } catch { return d; } };
  const T = (en, es, ja) => (window.I18N ? I18N.t(en, { es, ja }) : en);
  const day = (d = new Date()) => d.toLocaleDateString('en-CA');
  const lessonXp = L => (L.guide ? 5 : L.track.includes('Practice') ? 10 : 15);
  const byId = new Map(LESSONS.map(l => [l.id, l]));
  /* stats for any profile's data blob (strings keyed by localStorage key) */
  function statsOf(data) {
    const j = k => { try { return JSON.parse(data[k]); } catch { return null; } };
    const doneIds = (j('fc.done') || []).filter(id => byId.has(id)), act = j('fc.activity') || {}, mins = j('fc.activityMin') || {};
    const xp = doneIds.reduce((s, id) => s + lessonXp(byId.get(id)), 0);
    let streak = 0; const d = new Date(); if (!act[day(d)]) d.setDate(d.getDate() - 1);
    while (act[day(d)]) { streak++; d.setDate(d.getDate() - 1); }
    let best = 0, run = 0; const keys = Object.keys(act).sort(); let prev = null;
    for (const k of keys) { const t = new Date(k + 'T00:00:00'); run = prev && Math.round((t - prev) / 864e5) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = t; }
    const level = Math.floor(Math.sqrt(xp / 25)) + 1, perTrack = {};
    doneIds.forEach(id => { const t = byId.get(id).track.split(' · ')[0]; perTrack[t] = (perTrack[t] || 0) + 1; });
    return { done: doneIds.length, doneIds, xp, level, streak, best, act, mins, perTrack, days: keys.length, today: act[day()] || 0, solveLog: j('fc.solveLog196') || [] };
  }
  const live = () => statsOf(A.snapshot());

  /* ---------- badges ---------- */
  const cyber = id => /cyber|security|crypto|forensic|incident|soc|blue team|ethical|malware|network defen/i.test(byId.get(id)?.track || '');
  const BADGES = [
    ['night', '🌙', 'Night Owl', 'Solve a lesson after 10 pm', s => s.solveLog.some(e => e.h >= 22 || e.h < 4)],
    ['early', '🌅', 'Early Bird', 'Solve a lesson before 7 am', s => s.solveLog.some(e => e.h >= 4 && e.h < 7)],
    ['weekend', '🏖️', 'Weekend Warrior', 'Solve lessons on a Saturday and a Sunday', s => { const d = new Set(s.solveLog.map(e => e.w)); return d.has(6) && d.has(0); }],
    ['five', '✋', 'High Five', 'Solve 5 lessons in one day', s => Math.max(0, ...Object.values(s.act)) >= 5],
    ['fifteen', '🏃', 'Marathon Day', 'Solve 15 lessons in one day', s => Math.max(0, ...Object.values(s.act)) >= 15],
    ['streak14', '📅', 'Fortnight', 'A 14-day learning streak', s => s.best >= 14],
    ['streak100', '💎', 'Diamond Streak', 'A 100-day learning streak', s => s.best >= 100],
    ['days30', '🗓️', 'Regular', 'Learn on 30 different days', s => s.days >= 30],
    ['solved1000', '🏛️', 'Thousandaire', 'Solve 1,000 lessons', s => s.done >= 1000],
    ['solved2000', '🌌', 'Beyond', 'Solve 2,000 lessons', s => s.done >= 2000],
    ['xp10000', '🔆', 'Ten Thousand', 'Earn 10,000 XP', s => s.xp >= 10000],
    ['level10', '🔟', 'Level 10', 'Reach level 10', s => s.level >= 10],
    ['level20', '🎚️', 'Level 20', 'Reach level 20', s => s.level >= 20],
    ['poly3', '🗣️', 'Polyglot', 'Solve lessons in 3 programming languages', s => ['jsp-', 'pyp-', 'lua', 'sql'].filter(p => s.doneIds.some(i => i.startsWith(p) || (p === 'sql' && /sql/i.test(byId.get(i).track)))).length >= 3],
    ['cyber10', '🛡️', 'Defender', 'Solve 10 cybersecurity lessons', s => s.doneIds.filter(cyber).length >= 10],
    ['cyber50', '🏰', 'Guardian', 'Solve 50 cybersecurity lessons', s => s.doneIds.filter(cyber).length >= 50],
    ['cyber150', '🦾', 'Security Pro', 'Solve 150 cybersecurity lessons', s => s.doneIds.filter(cyber).length >= 150],
    ['tracks5', '🧭', 'Explorer', 'Solve lessons in 5 different tracks', s => Object.keys(s.perTrack).length >= 5],
    ['tracks15', '🗺️', 'Cartographer', 'Solve lessons in 15 different tracks', s => Object.keys(s.perTrack).length >= 15],
    ['hard', '🧗', 'Climber', 'Solve 25 Hard or Expert lessons', s => s.doneIds.filter(i => /hard|expert/i.test(byId.get(i).track + ' ' + (byId.get(i).level || ''))).length >= 25],
    ['study10h', '⏳', 'Dedicated', 'Spend 10 hours learning', s => Object.values(s.mins).reduce((a, b) => a + b, 0) >= 600],
    ['study100h', '🕰️', 'Devoted', 'Spend 100 hours learning', s => Object.values(s.mins).reduce((a, b) => a + b, 0) >= 6000],
    ['backup', '💾', 'Safe Keeper', 'Make an encrypted backup', () => !!ls.getItem('nf.didBackup')],
    ['pin', '🔐', 'Locked In', 'Protect a profile with a PIN', () => A.profiles().some(p => p.pin)],
  ];
  const BKEY = 'fc.achievements196';
  function checkBadges(silent) {
    const s = live(), got = new Set(rd(BKEY, []));
    for (const [id, ic, name, , test] of BADGES) { let ok = false; try { ok = test(s); } catch {} if (ok && !got.has(id)) { got.add(id); if (!silent) toast(`🏅 ${T('Badge unlocked', 'Insignia desbloqueada', 'バッジ獲得')}: ${ic} ${name}`, 6000); } }
    ls.setItem(BKEY, JSON.stringify([...got]));
  }
  /* record when lessons are solved (hour / weekday) so time-of-day badges work */
  const prevDone = window.markDone;
  window.markDone = L => {
    const fresh = !S.done.has(L.id); prevDone(L);
    if (fresh) { const n = new Date(), log = rd('fc.solveLog196', []); log.push({ h: n.getHours(), w: n.getDay() }); ls.setItem('fc.solveLog196', JSON.stringify(log.slice(-400))); setTimeout(() => checkBadges(false), 400); }
  };

  /* ---------- encrypted backups ---------- */
  const b64 = u => btoa(String.fromCharCode(...u)), unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  async function key(pass, salt, iter) { const m = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']); return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: iter, hash: 'SHA-256' }, m, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); }
  async function encrypt(obj, pass) {
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), iter = 250000;
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await key(pass, salt, iter), new TextEncoder().encode(JSON.stringify(obj))));
    return { format: 'nova-backup-enc', v: 1, iter, salt: b64(salt), iv: b64(iv), ct: b64(ct) };
  }
  async function decrypt(file, pass) {
    if (file.format !== 'nova-backup-enc' || !file.ct || file.iter > 2e6) throw new Error('Not a Nova backup file.');
    try { return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(file.iv) }, await key(pass, unb64(file.salt), file.iter), unb64(file.ct)))); } catch { throw new Error('Wrong passphrase, or the file is damaged.'); }
  }
  const download = (name, obj) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(obj)], { type: 'application/json' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
  async function askPass(label, confirmIt) {
    const p = await askText(label); if (!p) return null;
    if (p.length < 8) { toast('Use at least 8 characters — a few random words is ideal.', 5000); return null; }
    if (confirmIt && await askText('Type it again to confirm:') !== p) { toast('The passphrases did not match.', 4000); return null; }
    return p;
  }
  async function exportAll() {
    const pass = await askPass('Choose a passphrase to encrypt the backup (8+ characters). Nobody, including us, can recover it for you:', true); if (!pass) return;
    const bundle = { format: 'nova-backup', v: 1, made: Date.now(), profiles: A.profiles().map(p => ({ name: p.name, avatar: p.avatar, created: p.created, updated: p.updated, data: A.dataOf(p.id) })) };
    download(`nova-backup-${day()}.novabackup.json`, await encrypt(bundle, pass)); ls.setItem('nf.didBackup', '1'); A.audit('backup'); checkBadges(false); toast('💾 Encrypted backup saved. Keep the passphrase safe.', 6000);
  }
  function importBackup() {
    const f = document.createElement('input'); f.type = 'file'; f.accept = '.json'; f.onchange = async () => {
      try {
        const file = JSON.parse(await f.files[0].text()), pass = await askText('Passphrase for this backup:'); if (!pass) return;
        const b = await decrypt(file, pass); if (b.format !== 'nova-backup' || !Array.isArray(b.profiles)) throw new Error('Unknown backup contents.');
        const regs = A.profiles(); for (const p of b.profiles.slice(0, 20)) { const np = { id: A.uid(), name: String(p.name || 'Restored').slice(0, 20) + ' (restored)', avatar: A.AVATARS.includes(p.avatar) ? p.avatar : A.AVATARS[0], pin: null, created: p.created || Date.now(), updated: p.updated || Date.now() }; regs.push(np); ls.setItem('nf.p.' + np.id, JSON.stringify(A.clean(p.data))); }
        A.save(); A.audit('restore-backup'); center('backups'); toast(`✅ Restored ${Math.min(b.profiles.length, 20)} profile(s) as new profiles. Switch to them from 👤 Profiles.`, 7000);
      } catch (e) { toast('Import failed: ' + e.message, 6000); }
    }; f.click();
  }
  /* restore points: one automatic snapshot per day, last 5 */
  const RP = 'nf.restore';
  function snap(force) {
    try {
      const pts = rd(RP, []), pid = ls.getItem('nf.active'), t = day();
      if (!force && pts.some(p => p.pid === pid && p.day === t)) return;
      const data = A.snapshot(); if (!Object.keys(data).length) return;
      pts.push({ pid, day: t, t: Date.now(), name: A.profiles().find(p => p.id === pid)?.name, n: statsOf(data).done, data });
      while (pts.length > 5 || JSON.stringify(pts).length > 3e6) { if (pts.length <= 1) break; pts.shift(); }
      ls.setItem(RP, JSON.stringify(pts));
    } catch (e) { console.warn('restore point skipped', e); }
  }
  function restorePoint(i) {
    const pts = rd(RP, []), r = pts[i]; if (!r) return;
    if (!confirm(`Replace the progress of the active profile with the snapshot from ${new Date(r.t).toLocaleString()} (${r.n} lessons solved)? Your current progress is saved as a new restore point first.`)) return;
    snap(true); A.learnKeys().forEach(k => ls.removeItem(k)); for (const [k, v] of Object.entries(A.clean(r.data))) ls.setItem(k, v); A.audit('restore-point'); location.reload();
  }

  /* ---------- Account Center ---------- */
  const fmt = n => n.toLocaleString(); const hm = m => (m >= 60 ? Math.floor(m / 60) + ' h ' : '') + (m % 60) + ' min';
  function heat(act) {
    const cells = [], end = new Date(), start = new Date(end); start.setDate(start.getDate() - 7 * 26 + 1 - ((end.getDay() + 6) % 7));
    const max = Math.max(1, ...Object.values(act)); const d = new Date(start);
    while (d <= end) { const n = act[day(d)] || 0, a = n ? 0.25 + 0.75 * Math.min(1, n / Math.max(3, max)) : 0.07; cells.push(`<i title="${day(d)}: ${n}" style="background:rgba(0,255,159,${a.toFixed(2)})"></i>`); d.setDate(d.getDate() + 1); }
    return `<div style="display:grid;grid-auto-flow:column;grid-template-rows:repeat(7,11px);gap:3px;overflow-x:auto;padding:4px 0" class="hm196">${cells.join('')}</div><style>.hm196 i{width:11px;height:11px;border-radius:2px;display:block}</style>`;
  }
  const TABS = [['overview', '📊', 'Overview', 'Resumen', '概要'], ['badges', '🏅', 'Badges', 'Insignias', 'バッジ'], ['security', '🔐', 'Security', 'Seguridad', 'セキュリティ'], ['backups', '💾', 'Backups', 'Copias', 'バックアップ'], ['activity', '📜', 'Activity', 'Actividad', 'アクティビティ'], ['compare', '🏆', 'Leaderboard', 'Clasificación', 'ランキング'], ['cloud', '☁', 'Cloud', 'Nube', 'クラウド']];
  function body(tab) {
    if (tab === 'cloud') return '<p class="muted">…</p>';
    const s = live(), p = A.profiles().find(x => x.id === ls.getItem('nf.active'));
    if (tab === 'overview') {
      const tracks = Object.entries(s.perTrack).sort((a, b) => b[1] - a[1]).slice(0, 8), tot = Object.values(s.mins).reduce((a, b) => a + b, 0), week = Object.entries(s.mins).filter(([k]) => (Date.now() - new Date(k)) < 7 * 864e5).reduce((a, [, v]) => a + v, 0);
      return `<div class="row" style="align-items:center"><span style="font-size:34px">${esc(p.avatar)}</span><div><b style="font-size:1.2em">${esc(p.name)}</b><br><span class="info">${T('Level', 'Nivel', 'レベル')} ${s.level} · ${fmt(s.xp)} XP · 🔥 ${s.streak} ${T('day streak', 'días seguidos', '日連続')} (${T('best', 'mejor', '最長')} ${s.best})</span></div></div>
        <div class="row" style="gap:18px;flex-wrap:wrap;padding:8px 0"><div><b>${fmt(s.done)}</b><br><span class="info">/ ${fmt(LESSONS.length)} ${T('solved', 'resueltas', '解決')}</span></div><div><b>${s.days}</b><br><span class="info">${T('active days', 'días activos', '活動日数')}</span></div><div><b>${hm(tot)}</b><br><span class="info">${T('study time', 'tiempo de estudio', '学習時間')}</span></div><div><b>${hm(week)}</b><br><span class="info">${T('this week', 'esta semana', '今週')}</span></div><div><b>${rd(BKEY, []).length}</b><br><span class="info">${T('extra badges', 'insignias extra', '追加バッジ')}</span></div></div>
        <h3>${T('Last 26 weeks', 'Últimas 26 semanas', '直近 26 週')}</h3>${heat(s.act)}
        <h3>${T('Most practised', 'Más practicado', 'よく練習した分野')}</h3>${tracks.map(([t, n]) => `<div class="row" style="align-items:center"><span style="width:200px">${esc(t)}</span><div style="background:var(--acc,#0f9);height:8px;border-radius:4px;width:${Math.max(4, Math.round(220 * n / tracks[0][1]))}px"></div> <span class="info">${n}</span></div>`).join('') || `<p class="muted">${T('Solve a lesson to see your stats.', 'Resuelve una lección para ver tus estadísticas.', 'レッスンを解くと統計が表示されます。')}</p>`}`;
    }
    if (tab === 'badges') {
      const got = new Set(rd(BKEY, []));
      return `<p class="info">${got.size}/${BADGES.length} ${T('extra badges', 'insignias extra', '追加バッジ')} — ${T('the original achievements are under F1 → Achievements.', 'los logros originales están en F1 → Logros.', '従来の実績は F1 → 実績 にあります。')}</p><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px">${BADGES.map(([id, ic, name, desc]) => `<div class="ach ${got.has(id) ? '' : 'locked'}"><span style="font-size:24px">${ic}</span><div><b>${esc(name)}</b><br><span class="info">${esc(desc)}</span></div></div>`).join('')}</div>`;
    }
    if (tab === 'security') {
      const al = +ls.getItem('nf.autolock') || 0, L = rd('nf.lockout', {});
      return `<p class="info">${T('A PIN keeps casual users out of a profile on this device. It is not encryption: for real protection use an encrypted backup and your computer’s own login.', 'Un PIN evita que otras personas entren en un perfil de este dispositivo. No es cifrado: para protección real usa una copia cifrada y el inicio de sesión de tu ordenador.', 'PIN は、この端末で他の人がプロフィールに入るのを防ぐだけです。暗号化ではありません。本格的な保護には暗号化バックアップと PC のログインを使ってください。')}</p>
        <label>${T('Auto-lock after', 'Bloquear automáticamente tras', '自動ロックまでの時間')} <select id="acAuto">${[[0, T('never', 'nunca', 'しない')], [1, '1 min'], [5, '5 min'], [15, '15 min'], [30, '30 min'], [60, '60 min']].map(([v, l]) => `<option value="${v}" ${v === al ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <p class="info">${T('Works for profiles that have a PIN.', 'Funciona con perfiles que tienen PIN.', 'PIN を設定したプロフィールで有効です。')}</p>
        <h3>${T('Profiles', 'Perfiles', 'プロフィール')}</h3>${A.profiles().map(q => { const l = L[q.id], wait = l && l.u > Date.now() ? Math.ceil((l.u - Date.now()) / 1000) : 0; return `<div class="row" style="align-items:center"><b>${esc(q.avatar)} ${esc(q.name)}</b> ${q.pin ? '🔒 PIN' : T('no PIN', 'sin PIN', 'PIN なし')} <button class="primary" data-ac="pin" data-id="${q.id}">${q.pin ? T('Change / remove PIN', 'Cambiar / quitar PIN', 'PIN を変更・解除') : T('Set a PIN', 'Poner un PIN', 'PIN を設定')}</button> · ${q.rec ? '🔑 ' + T('recovery code set', 'código de recuperación', '回復コードあり') : q.pin ? '⚠ ' + T('no recovery code (set the PIN again)', 'sin código de recuperación (vuelve a poner el PIN)', '回復コードなし (PIN を再設定)') : ''}${wait ? ` · ⏳ ${wait}s` : ''}</div>`; }).join('')}
        <div class="row" style="padding-top:8px"><button id="acLockNow">🔒 ${T('Lock now', 'Bloquear ahora', '今すぐロック')}</button></div>
        <p class="info">${T('Five wrong PINs lock a profile for 30 seconds, doubling after each further miss (up to an hour).', 'Cinco PIN incorrectos bloquean el perfil 30 segundos, y se duplica con cada fallo más (hasta una hora).', 'PIN を 5 回間違えると 30 秒ロックされ、以降は間違えるたびに倍になります (最大 1 時間)。')}</p>`;
    }
    if (tab === 'backups') {
      const pts = rd(RP, []);
      return `<p class="info">${T('Backups are encrypted with a passphrase you choose (AES-256-GCM, PBKDF2). They contain progress, XP, notes and saved lesson code for every profile — not your files, settings or PINs.', 'Las copias se cifran con una frase que eliges (AES-256-GCM, PBKDF2). Incluyen progreso, XP, notas y código guardado de cada perfil, pero no tus archivos, ajustes ni PIN.', 'バックアップは自分で決めたパスフレーズで暗号化されます (AES-256-GCM、PBKDF2)。全プロフィールの進捗・XP・メモ・保存コードを含み、ファイル・設定・PIN は含みません。')}</p>
        <div class="row"><button class="primary" id="acBkExp">💾 ${T('Export encrypted backup…', 'Exportar copia cifrada…', '暗号化バックアップを書き出す…')}</button><button id="acBkImp">📂 ${T('Restore from backup…', 'Restaurar desde copia…', 'バックアップから復元…')}</button></div>
        <h3>${T('Restore points', 'Puntos de restauración', '復元ポイント')}</h3><p class="info">${T('One automatic snapshot per day (last 5), stored on this device.', 'Una copia automática al día (las últimas 5), guardada en este dispositivo.', '1 日 1 回自動でスナップショットを作成 (直近 5 件)。この端末に保存されます。')}</p>
        ${pts.map((r, i) => `<div class="row" style="align-items:center"><span>${new Date(r.t).toLocaleString()} · ${esc(r.name || '')} · ${r.n} ${T('solved', 'resueltas', '解決')}</span> <button data-rp="${i}">${T('Restore', 'Restaurar', '復元')}</button></div>`).join('') || `<p class="muted">${T('None yet.', 'Todavía ninguno.', 'まだありません。')}</p>`}
        <div class="row"><button id="acSnapNow">${T('Create a restore point now', 'Crear un punto de restauración ahora', '今すぐ復元ポイントを作成')}</button></div>`;
    }
    if (tab === 'activity') {
      const a = rd('nf.audit', []).slice().reverse(), NAMES = { unlock: 'Unlocked', 'wrong-pin': 'Wrong PIN', switch: 'Switched profile', export: 'Exported profile', import: 'Imported profile', delete: 'Deleted profile', 'pin-set': 'PIN set', 'pin-cleared': 'PIN cleared', 'pin-recovered': 'PIN removed with recovery code', 'bad-recovery': 'Wrong recovery code', 'auto-lock': 'Auto-locked', backup: 'Encrypted backup made', 'restore-backup': 'Restored from backup', 'restore-point': 'Restored a restore point' };
      return `<p class="info">${T('Account events on this device (newest first, last 200). Handy if someone has been guessing your PIN.', 'Eventos de cuenta en este dispositivo (más recientes primero, últimos 200). Útil si alguien ha estado probando tu PIN.', 'この端末のアカウント イベント (新しい順、直近 200 件)。誰かが PIN を試した形跡の確認に便利です。')}</p>
        <div style="max-height:46vh;overflow:auto">${a.map(e => `<div class="row"><span class="info" style="width:160px">${new Date(e.t).toLocaleString()}</span> ${esc(T(NAMES[e.ev] || e.ev, NAMES[e.ev] || e.ev, NAMES[e.ev] || e.ev))} ${e.p ? '· ' + esc(e.p) : ''}</div>`).join('') || `<p class="muted">${T('Nothing yet.', 'Nada todavía.', 'まだありません。')}</p>`}</div>
        <div class="row"><button id="acClearLog">${T('Clear log', 'Borrar registro', 'ログを消去')}</button></div>`;
    }
    const rows = A.profiles().map(q => ({ q, s: statsOf(A.dataOf(q.id)) })).sort((a, b) => b.s.xp - a.s.xp);
    return `<p class="info">${T('How the profiles on this device compare — for family, classrooms or just yourself over time.', 'Cómo se comparan los perfiles de este dispositivo: familia, clase o tú mismo con el tiempo.', 'この端末のプロフィール同士の比較。家族・授業・自分の成長の確認に。')}</p>
      <table class="keys"><tr><th>#</th><th></th><th>XP</th><th>${T('Solved', 'Resueltas', '解決')}</th><th>${T('Level', 'Nivel', 'レベル')}</th><th>🔥</th></tr>${rows.map((r, i) => `<tr><td>${['🥇', '🥈', '🥉'][i] || i + 1}</td><td>${esc(r.q.avatar)} ${esc(r.q.name)}</td><td>${fmt(r.s.xp)}</td><td>${fmt(r.s.done)}</td><td>${r.s.level}</td><td>${r.s.best}</td></tr>`).join('')}</table>`;
  }
  function center(tab = 'overview') {
    $('#modal').style.display = 'flex'; const b = $('#modalBox'); b.className = 'box wide';
    b.innerHTML = `<h2 style="margin-top:0">🏅 ${T('Account Center', 'Centro de cuenta', 'アカウント センター')}</h2><div class="row" id="acTabs" role="tablist" style="flex-wrap:wrap">${TABS.map(([id, ic, en, es, ja]) => `<button role="tab" data-actab="${id}" ${id === tab ? 'class="primary" aria-selected="true"' : ''}>${ic} ${T(en, es, ja)}</button>`).join('')}<button id="acProfilesBtn">👤 ${T('Profiles & sync…', 'Perfiles y sincronización…', 'プロフィールと同期…')}</button></div><div id="acBody">${body(tab)}</div><div class="row" style="padding-top:12px"><button id="acClose">${T('Close', 'Cerrar', '閉じる')}</button></div>`;
    if (tab === 'cloud') window.NovaCloud?.body().then(h => { const x = $('#acBody'); if (x && $('[data-actab=cloud].primary')) x.innerHTML = h; });
  }
  document.addEventListener('click', async e => {
    const t = e.target; if (!t.closest?.('#modalBox')) return;
    if (t.dataset.actab) return center(t.dataset.actab);
    if (t.id === 'acProfilesBtn') return A.panel();
    if (t.id === 'acBkExp') return exportAll();
    if (t.id === 'acBkImp') return importBackup();
    if (t.id === 'acSnapNow') { snap(true); return center('backups'); }
    if (t.dataset.rp !== undefined) return restorePoint(+t.dataset.rp);
    if (t.id === 'acClearLog') { ls.removeItem('nf.audit'); return center('activity'); }
    if (t.id === 'acLockNow') { const p = A.profiles().find(x => x.id === ls.getItem('nf.active')); if (!p.pin) return toast('Set a PIN first (👤 Profiles).', 4000); sessionStorage.removeItem('nf.unlocked'); A.audit('auto-lock', p); return location.reload(); }
  });
  window.NovaAfterPin = () => center('security');
  document.addEventListener('change', e => { if (e.target.id === 'acAuto') { ls.setItem('nf.autolock', e.target.value); toast('Auto-lock updated', 2000); } });

  /* lesson-list button, commands */
  const prevRender = window.renderLessons;
  window.renderLessons = () => { prevRender(); const r = $('#acctBtn')?.parentElement; if (r && !$('#acCenterBtn')) r.insertAdjacentHTML('beforeend', `<button id="acCenterBtn" title="${T('Account Center', 'Centro de cuenta', 'アカウント センター')}" aria-label="Account Center">🏅</button>`); };
  document.addEventListener('click', e => { if (e.target.id === 'acCenterBtn') center(); });
  const add = (n, f) => COMMANDS.push([n, '', f]);
  add('Account: Account Center…', () => center()); add('Account: Encrypted Backup…', exportAll); add('Account: Restore from Encrypted Backup…', importBackup);
  add('Account: Set or Change PIN…', () => center('security')); add('Account: My Badges', () => center('badges')); add('Account: Security & Auto-lock', () => center('security')); add('Account: Activity Log', () => center('activity')); add('Account: Leaderboard', () => center('compare'));
  const prevReady = window.onForgeReady; window.onForgeReady = () => { prevReady?.(); setTimeout(() => { snap(false); checkBadges(true); }, 4000); };
  window.NovaAccountCenter = { center, statsOf, checkBadges, snap, encrypt, decrypt };
})();
