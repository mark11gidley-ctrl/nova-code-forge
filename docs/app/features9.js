// Nova Code Forge 10.0: weekly report, keyboard-shortcut trainer, lesson roulette, reading mode, lesson goals.
(() => {
  const NEW = [
    ['readingMode', 'Reading mode: wider line spacing and a calmer lesson panel', 'bool', null, false, 'Learning'],
    ['readingModeLineHeight', 'Reading mode: line height', 'number', null, 1.8, 'Learning'],
    ['trainerRounds', 'Shortcut trainer: rounds per game', 'number', null, 8, 'Learning'],
    ['weeklyGoalLessons', 'Weekly goal: lessons per week', 'number', null, 15, 'Learning'],
  ];
  for (const [k, label, type, opts, def, cat] of NEW) { SETTINGS.push([k, label, type, opts]); DEF[k] = def; SETTING_CAT[k] = cat; }
  CFG = { ...DEF, ...CFG };
  document.head.insertAdjacentHTML('beforeend', `<style id="readingModeCss"></style><style>.rt-big { font:26px Consolas, Menlo, monospace; text-align:center; padding:14px; border:1px solid var(--line); border-radius:8px; margin:10px 0; } .wk { display:flex; align-items:flex-end; gap:8px; height:110px; border-bottom:1px solid var(--line); } .wk div { flex:1; background:var(--acc); border-radius:3px 3px 0 0; min-height:2px; position:relative; } .wk span { position:absolute; bottom:-18px; left:0; right:0; text-align:center; font-size:11px; color:var(--dim); }</style>`);
  const modal = (html, wide) => { $('#modal').style.display = 'flex'; const box = $('#modalBox'); box.className = 'box' + (wide ? ' wide' : ''); box.innerHTML = html + '<div class="row" style="padding:12px 0 0"><button id="btnModalClose">Close (Esc)</button></div>'; box.scrollTop = 0; return box; };
  const closeModal = () => ($('#modal').style.display = 'none');
  const day = n => { const d = new Date(); d.setDate(d.getDate() - n); return d.toLocaleDateString('en-CA'); };
  const fmtMin = m => (m >= 60 ? `${Math.floor(m / 60)}h ${Math.round(m % 60)}m` : `${Math.round(m)}m`);

  /* ---------- reading mode ---------- */
  function applyReading() {
    $('#readingModeCss').textContent = CFG.readingMode ? `#lesson { line-height:${+CFG.readingModeLineHeight || 1.8} !important; letter-spacing:.01em; } #lesson p, #lesson li { max-width:68ch; } #lesson pre { line-height:1.5; }` : '';
  }
  const prevApply = applySettings;
  window.applySettings = () => { prevApply(); applyReading(); };

  /* ---------- weekly report ---------- */
  function weeklyReport() {
    const act = store.get('fc.activity', {}), ct = store.get('fc.codetime', {}), days = [];
    for (let i = 6; i >= 0; i--) { const k = day(i); days.push([k, act[k] || 0, ct[k] || 0]); }
    const lessons = days.reduce((s, d) => s + d[1], 0), minutes = days.reduce((s, d) => s + d[2], 0), active = days.filter(d => d[1] || d[2] >= 1).length, goal = Math.max(1, +CFG.weeklyGoalLessons || 15);
    const prevLessons = Array.from({ length: 7 }, (_, i) => act[day(i + 7)] || 0).reduce((a, b) => a + b, 0), mx = Math.max(3, ...days.map(d => d[1]));
    const solved = LESSONS.filter(l => S.done.has(l.id)), tracks = {};
    const md = `# My week in code\n\n- Lessons solved: **${lessons}** (${lessons >= prevLessons ? '+' : ''}${lessons - prevLessons} vs last week)\n- Coding time: **${fmtMin(minutes)}**\n- Active days: **${active}/7**\n- Weekly goal: ${Math.min(100, Math.round(100 * lessons / goal))}% of ${goal} lessons\n- Total solved so far: ${solved.length} of ${LESSONS.length}\n`;
    modal(`<h2 style="margin-top:0">📆 Weekly report</h2><div class="dash-grid"><div><b>${lessons}</b>lessons this week</div><div><b>${fmtMin(minutes)}</b>coding time</div><div><b>${active}/7</b>active days</div><div><b>${Math.min(100, Math.round(100 * lessons / goal))}%</b>of weekly goal (${goal})</div></div>
      <div class="wk">${days.map(([k, n]) => `<div style="height:${(100 * n / mx).toFixed(1)}%" title="${k}: ${n} lesson${n === 1 ? '' : 's'}"><span>${new Date(k + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short' }).slice(0, 2)}</span></div>`).join('')}</div>
      <p class="info" style="margin-top:26px">${lessons > prevLessons ? '📈 More than last week — nice.' : lessons === prevLessons ? 'Same as last week.' : 'A bit less than last week — one lesson today gets you moving again.'}</p><div class="row"><button id="wkCopy">Copy as Markdown</button></div>`, true);
    $('#wkCopy').onclick = () => navigator.clipboard.writeText(md).then(() => toast('Copied'));
  }

  /* ---------- keyboard shortcut trainer ---------- */
  function shortcutTrainer() {
    const pool = KEYS.filter(([, k]) => k && !/^(Ctrl\+(W|T|N|Tab|Shift\+Tab|Shift\+T)|Alt\+F4)$/.test(k));
    const rounds = Math.max(3, Math.min(20, +CFG.trainerRounds || 8)); let r = 0, score = 0, cur = null, listening = false;
    const order = pool.map(p => [Math.random(), p]).sort((a, b) => a[0] - b[0]).map(x => x[1]).slice(0, rounds);
    let stop = () => {};
    const next = () => {
      if (r >= rounds) { stop(); return modal(`<h2 style="margin-top:0">⌨️ ${score}/${rounds} shortcuts</h2><p>${score === rounds ? 'Keyboard wizard! 🧙' : 'Practise a few more — shortcuts make you much faster.'}</p><div class="row"><button class="primary" id="rtAgain">Play again</button></div>`); }
      cur = order[r++]; listening = true;
      modal(`<h2 style="margin-top:0">⌨️ Shortcut trainer <span class="info" style="font-size:13px">round ${r}/${rounds} · score ${score}</span></h2><p>Press the shortcut for:</p><div class="rt-big">${esc(cur[0])}</div><p id="rtFb" class="info">Press the keys now… (Esc to give up this one)</p>`, true);
    };
    const onKey = e => {
      if (!listening || !$('#rtFb')) return;
      if (['Control', 'Shift', 'Alt', 'Meta'].includes(e.key)) return;
      e.preventDefault(); e.stopPropagation();
      listening = false;
      const got = typeof comboOf === 'function' ? comboOf(e) : '', ok = got.toLowerCase() === cur[1].toLowerCase();
      if (ok) score++;
      $('#rtFb').textContent = e.key === 'Escape' ? `Skipped — it is ${cur[1]}` : ok ? '✔ Correct!' : `✖ You pressed ${got || e.key}; it is ${cur[1]}`;
      setTimeout(next, ok ? 600 : 1500);
    };
    window.addEventListener('keydown', onKey, true);
    stop = () => { window.removeEventListener('keydown', onKey, true); listening = false; };
    document.addEventListener('click', function again(e) { if (e.target.id === 'rtAgain') { document.removeEventListener('click', again); shortcutTrainer(); } });
    const obs = new MutationObserver(() => { if ($('#modal').style.display === 'none') { stop(); obs.disconnect(); } });
    obs.observe($('#modal'), { attributes: true, attributeFilter: ['style'] });
    next();
  }

  /* ---------- lesson roulette ---------- */
  function roulette() {
    const tracks = [...new Set(LESSONS.filter(l => !l.guide).map(l => l.track))].map(t => [t, LESSONS.filter(l => l.track === t && !S.done.has(l.id)).length]).filter(x => x[1]);
    if (!tracks.length) return toast('Everything is solved — impressive! 👑');
    modal('<h2 style="margin-top:0">🎰 Lesson roulette</h2><p class="info">Pick a track and I will choose an unsolved lesson from it, or spin across everything.</p><div class="row"><button class="primary" data-spin="*">🎲 Any track</button></div><input id="rlQ" placeholder="Filter tracks…" style="width:100%;margin-top:8px"><div id="rlList"></div>', true);
    const draw = () => { const q = $('#rlQ').value.toLowerCase(); $('#rlList').innerHTML = tracks.filter(([t]) => t.toLowerCase().includes(q)).map(([t, n]) => `<div class="card" data-spin="${esc(t)}"><b>${esc(t)}</b><small>${n} unsolved</small></div>`).join(''); };
    $('#rlQ').oninput = draw; draw();
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-spin]'); if (!t) return;
    const pool = LESSONS.filter(l => !l.guide && !S.done.has(l.id) && (t.dataset.spin === '*' || l.track === t.dataset.spin));
    if (!pool.length) return toast('Nothing left there.');
    const L = pool[Math.floor(Math.random() * pool.length)]; closeModal(); setView('learn'); openLesson(L.id); toast(`🎰 ${L.title} — ${L.track}`);
  });

  const add = (name, key, fn) => { COMMANDS.push([name, key, fn]); if (key) { keymap.set(key, fn); KEYS.push([name, key]); } };
  add('Learn: Weekly Report', '', weeklyReport);
  add('Learn: Game — Shortcut Trainer', '', shortcutTrainer);
  add('Learn: Lesson Roulette', '', roulette);
  add('Toggle Reading Mode', '', () => setCfg('readingMode', !CFG.readingMode));

  const prevReady = window.onForgeReady;
  window.onForgeReady = () => { prevReady?.(); applyReading(); renderSettings(); };
})();
