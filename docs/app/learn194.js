/* ===================== Learning hub (Nova Code Forge 19.4) =====================
   Level ladders, placement test, skill map, coach, weekly goal & recap, level exams, warm-up/stretch buttons, focus timer, journal. */
(() => {
  const LV = window.LEVELS, esc2 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const LANGS = ['JavaScript', 'Python', 'Lua', 'SQL'];
  const langOf = L => L.lang === 'lua' ? 'Lua' : /^sql/.test(L.id) ? 'SQL' : L.lang === 'python' ? 'Python' : 'JavaScript';
  const coded = () => LESSONS.filter(L => window.levelOf(L));
  const lvIdx = L => LV.indexOf(window.levelOf(L));
  const desktopOk = L => langOf(L) === 'JavaScript' || langOf(L) === 'Lua' || IS_DESK;
  const modal = html => { $('#modal').style.display = 'flex'; const b = $('#modalBox'); b.className = 'box wide'; b.innerHTML = html + '<div class="row"><button id="l4Close">Close</button></div>'; };
  const open = id => { $('#modal').style.display = 'none'; setView('learn'); openLesson(id); };
  const unsolved = (lang, level) => coded().filter(L => langOf(L) === lang && (level == null || window.levelOf(L) === level) && !S.done.has(L.id) && desktopOk(L));
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  const bar = p => `<div class="pbar" style="min-width:90px"><i style="width:${p}%"></i></div>`;
  const dayKey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const weekStart = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; };
  const weekSolved = () => { const act = store.get('fc.activity', {}), ws = weekStart(); let n = 0; for (let i = 0; i < 7; i++) { const d = new Date(ws); d.setDate(d.getDate() + i); n += act[dayKey(d)] || 0; } return n; };

  /* ---------- solve log (for the weekly recap) ---------- */
  const prevDone = window.markDone;
  window.markDone = L => {
    prevDone(L);
    const log = store.get('fc.solveLog', []); log.push([L.id, Date.now()]); store.set('fc.solveLog', log.slice(-3000));
    examAdvance(L); setTimeout(updateWeekChip, 80);
  };

  /* ---------- level ladders ---------- */
  function ladders() {
    modal(`<h2 style="margin-top:0">🪜 Level ladders</h2><p class="info">Climb Beginner → Expert in each language. Solve most of a level, then move up.</p>` + LANGS.map(lang => {
      const all = coded().filter(L => langOf(L) === lang), nxt = unsolved(lang)[0];
      const lowest = LV.find(n => unsolved(lang, n).length);
      return `<div class="path"><h4><span>${lang}</span><span class="info">${all.filter(L => S.done.has(L.id)).length}/${all.length}</span></h4>` + LV.map(n => {
        const a = all.filter(L => window.levelOf(L) === n), d = a.filter(L => S.done.has(L.id)).length;
        return `<div class="pstep ${d === a.length && a.length ? 'done' : ''}"><span><span class="diff ${n}">${n}</span> ${d}/${a.length}</span><span>${bar(pct(d, a.length))}</span><button data-l4open="${lang}|${n}">${d === a.length ? '✔' : 'Go'}</button></div>`;
      }).join('') + `<div class="row"><button class="primary" data-l4open="${lang}|${lowest || ''}">Continue ${lang} ▶</button></div></div>`;
    }).join(''));
  }

  /* ---------- placement test ---------- */
  const QUIZ = [
    [1, 'In JavaScript, what does <code>console.log(2 + "3")</code> print?', ['5', '23', 'NaN', 'An error'], 1],
    [1, 'In Python, what is <code>len([1, 2, 3])</code>?', ['2', '3', '4', 'It is an error'], 1],
    [2, 'Which loop always runs its body at least once?', ['for', 'while', 'do…while', 'for…of'], 2],
    [2, '<code>[1,2,3].map(x =&gt; x * 2)</code> returns…', ['The same array, changed', 'A new array [2,4,6]', 'The number 12', 'undefined'], 1],
    [3, 'What is the time complexity of binary search on a sorted list?', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 1],
    [3, 'In SQL, which clause filters groups after <code>GROUP BY</code>?', ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], 1],
    [3, 'A closure is…', ['A function that remembers variables from where it was created', 'A way to close a file', 'A syntax error', 'A loop'], 0],
    [4, 'Which structure gives O(1) average lookup by key?', ['Linked list', 'Sorted array', 'Hash map', 'Stack'], 2],
    [4, 'Dynamic programming mainly saves time by…', ['Using more threads', 'Not recomputing the same subproblems', 'Sorting first', 'Avoiding loops'], 1],
    [4, 'Best defence against SQL injection?', ['Hiding error messages', 'Parameterised queries', 'Blocking the word SELECT', 'Longer passwords'], 1],
    [5, 'A topological ordering of a graph exists only if it is…', ['Connected', 'A tree', 'A directed acyclic graph', 'Weighted'], 2],
    [5, 'Why is AES in ECB mode insecure?', ['It is too slow', 'Equal plaintext blocks give equal ciphertext blocks', 'Keys are too short', 'It needs a nonce'], 1],
  ];
  let placeAns = {};
  function placement() {
    placeAns = {};
    modal(`<h2 style="margin-top:0">🎯 Find my level</h2><p class="info">12 quick questions, easy to hard. Skip any you do not know. I will suggest where to start.</p>` +
      QUIZ.map((q, i) => `<div class="path"><b>${i + 1}.</b> ${q[1]}<div class="row">${q[2].map((o, j) => `<label style="margin-right:12px"><input type="radio" name="pq${i}" value="${j}"> ${o}</label>`).join('')}</div></div>`).join('') +
      `<div class="row"><button class="primary" id="l4Place">See my level</button></div>`);
  }
  function placementResult() {
    let got = 0, all = 0;
    QUIZ.forEach((q, i) => { all += q[0]; const v = document.querySelector(`input[name=pq${i}]:checked`); if (v && +v.value === q[3]) got += q[0]; });
    const lvl = Math.max(0, Math.min(4, Math.ceil(got / all * 5) - 1)), name = LV[lvl];
    modal(`<h2 style="margin-top:0">🎯 Suggested starting level: <span class="diff ${name}">${name}</span></h2><p class="info">You scored ${got} of ${all} weighted points. This is only a hint — you can start anywhere.</p>
      <div class="row">${LANGS.map(l => `<button class="primary" data-l4open="${l}|${name}">Start ${l} at ${name}</button>`).join('')}</div>
      <p>Not sure what to learn? Try <b>Learn: Learning Paths</b> (F1) — there are paths for beginners and security careers.</p>`);
    store.set('fc.myLevel', name);
  }

  /* ---------- skill map ---------- */
  function skillMap() {
    const rows = LANGS.map(lang => {
      const cells = LV.map(n => { const a = coded().filter(L => langOf(L) === lang && window.levelOf(L) === n), d = a.filter(L => S.done.has(L.id)).length, p = pct(d, a.length);
        return `<td style="text-align:center;background:rgba(46,160,67,${(p / 100 * 0.7).toFixed(2)});padding:6px" title="${d}/${a.length}">${a.length ? p + '%' : '–'}</td>`; });
      return `<tr><th style="text-align:left;padding:6px">${lang}</th>${cells.join('')}</tr>`;
    }).join('');
    const sec = coded().filter(L => /Security|Cyber|Crypto|Forensics|Recon|Risk|Log |Auth|Network|Cloud & Config|Triage|CTF|Secure/.test(L.track)), sd = sec.filter(L => S.done.has(L.id)).length;
    const weak = LANGS.map(l => { const a = coded().filter(L => langOf(L) === l && S.done.has(L.id)); return [l, a.length ? a.reduce((s, L) => s + lvIdx(L), 0) / a.length : -1, a.length]; }).filter(x => x[2] > 0).sort((a, b) => a[1] - b[1])[0];
    modal(`<h2 style="margin-top:0">🗺️ Skill map</h2><table style="border-collapse:collapse;width:100%"><tr><th></th>${LV.map(n => `<th><span class="diff ${n}">${n}</span></th>`).join('')}</tr>${rows}</table>
      <p>🛡️ Security lessons solved: <b>${sd}</b> of ${sec.length} ${bar(pct(sd, sec.length))}</p>
      <p class="info">${weak ? `Your lowest average level so far is <b>${weak[0]}</b> — try a few ${LV[Math.min(4, Math.round(weak[1]) + 1)]} lessons there.` : 'Solve a few lessons to see where you are strongest.'}</p>`);
  }

  /* ---------- weekly goal & recap ---------- */
  const goal = () => +store.get('fc.weekGoal', 10) || 10;
  function updateWeekChip() { const e = $('#weekChip'); if (e) e.textContent = `📅 ${weekSolved()}/${goal()} this week`; }
  function recap() {
    const n = weekSolved(), g = goal(), ws = weekStart().getTime(), log = store.get('fc.solveLog', []).filter(([, t]) => t >= ws);
    const byLang = {}, byLv = {}; for (const [id] of log) { const L = LESSONS.find(x => x.id === id); if (!L) continue; byLang[langOf(L)] = (byLang[langOf(L)] || 0) + 1; const lv = window.levelOf(L); if (lv) byLv[lv] = (byLv[lv] || 0) + 1; }
    const act = store.get('fc.activity', {}), days = [...Array(7)].map((_, i) => { const d = new Date(weekStart()); d.setDate(d.getDate() + i); return [['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'][i], act[dayKey(d)] || 0]; }), mx = Math.max(1, ...days.map(d => d[1]));
    modal(`<h2 style="margin-top:0">📅 This week</h2><p><b>${n}</b> of <b>${g}</b> lessons ${bar(Math.min(100, pct(n, g)))} ${n >= g ? '🎉 goal reached!' : `${g - n} to go`}</p>
      <div style="display:flex;gap:6px;align-items:flex-end;height:70px">${days.map(([d, v]) => `<div style="text-align:center"><div style="width:26px;background:var(--ok,#2ea043);height:${Math.round(60 * v / mx)}px"></div><small>${d}</small><br><small>${v}</small></div>`).join('')}</div>
      <p class="info">By language (since 19.4): ${Object.entries(byLang).map(([k, v]) => k + ' ' + v).join(' · ') || '—'}<br>By level: ${Object.entries(byLv).map(([k, v]) => k + ' ' + v).join(' · ') || '—'}</p>
      <div class="row"><label>Weekly goal <input id="l4Goal" type="number" min="1" max="200" value="${g}" style="width:70px"></label><button id="l4GoalSave">Save goal</button><button id="l4CopyRecap">Copy recap (Markdown)</button></div>`);
    window.__recapMd = `# Weekly recap (week of ${dayKey(weekStart())})\n\n- Solved: **${n}** / goal ${g}\n- By language: ${Object.entries(byLang).map(([k, v]) => k + ' ' + v).join(', ') || 'n/a'}\n- By level: ${Object.entries(byLv).map(([k, v]) => k + ' ' + v).join(', ') || 'n/a'}\n- Daily: ${days.map(d => d[0] + ' ' + d[1]).join(', ')}\n`;
  }

  /* ---------- level exam ---------- */
  const exam = () => store.get('fc.exam', null);
  function examMenu() {
    modal(`<h2 style="margin-top:0">🏁 Level exam</h2><p class="info">Five unsolved lessons from one language at one level, back to back, timed. Great for checking that you are ready to move up.</p>
      <div class="row"><select id="l4ExLang">${LANGS.map(l => `<option>${l}</option>`).join('')}</select><select id="l4ExLv">${LV.map(n => `<option>${n}</option>`).join('')}</select><button class="primary" id="l4ExGo">Start exam</button></div>${exam() ? '<div class="row"><button id="l4ExStop">Abandon current exam</button></div>' : ''}`);
  }
  function examStart(lang, level) {
    const pool = unsolved(lang, level); if (pool.length < 2) return toast(`Not enough unsolved ${level} ${lang} lessons left.`);
    const ids = pool.sort(() => Math.random() - 0.5).slice(0, 5).map(L => L.id);
    store.set('fc.exam', { ids, idx: 0, lang, level, start: Date.now() }); open(ids[0]); toast(`🏁 ${level} ${lang} exam: ${ids.length} lessons. Good luck!`, 5000);
  }
  function examAdvance(L) {
    const e = exam(); if (!e || e.ids[e.idx] !== L.id) return;
    e.idx++; if (e.idx >= e.ids.length) { store.set('fc.exam', null); const m = Math.round((Date.now() - e.start) / 6e4); setTimeout(() => modal(`<h2 style="margin-top:0">🏁 Exam complete!</h2><p>You solved all ${e.ids.length} ${e.level} ${e.lang} lessons in <b>${m} min</b>. ${LV.indexOf(e.level) < 4 ? `Ready for <b>${LV[LV.indexOf(e.level) + 1]}</b>?` : 'You finished the top level!'}</p>`), 900); return; }
    store.set('fc.exam', e); setTimeout(() => { toast(`✔ ${e.idx}/${e.ids.length} — next lesson…`); open(e.ids[e.idx]); }, 1500);
  }
  document.addEventListener('click', e => { if (e.target.id === 'examSkip') { const x = exam(); if (x) { x.idx++; if (x.idx >= x.ids.length) store.set('fc.exam', null); else { store.set('fc.exam', x); open(x.ids[x.idx]); } } } });

  /* ---------- warm-up / stretch bar + exam bar inside a lesson ---------- */
  const prevOpen = window.openLesson;
  window.openLesson = id => {
    prevOpen(id);
    const L = S.lesson; if (!L || !window.levelOf(L)) return; $('#l4Bar')?.remove();
    const i = lvIdx(L), lang = langOf(L), x = exam();
    const easier = i > 0 && coded().find(c => langOf(c) === lang && lvIdx(c) === i - 1 && !S.done.has(c.id) && c.track === L.track) || (i > 0 && unsolved(lang, LV[i - 1])[0]);
    const harder = i < 4 && (coded().find(c => langOf(c) === lang && lvIdx(c) === i + 1 && !S.done.has(c.id) && c.track === L.track) || unsolved(lang, LV[i + 1])[0]);
    const html = `<div id="l4Bar" class="row" style="margin:6px 0">${x ? `<span class="tag">🏁 exam ${x.idx + 1}/${x.ids.length}</span><button id="examSkip">Skip</button>` : ''}${easier ? `<button data-l4id="${easier.id}">🪜 Easier warm-up: ${esc2(easier.title)}</button>` : ''}${harder ? `<button data-l4id="${harder.id}">🚀 Stretch: ${esc2(harder.title)}</button>` : ''}</div>`;
    $('#lesson h3')?.insertAdjacentHTML('afterend', html);
  };

  /* ---------- coach ---------- */
  function coach() {
    const items = [], g = goal(), n = weekSolved();
    const due = COMMANDS.find(c => /Review Due Lessons/.test(c[0]));
    if (due) items.push(['🔁', 'Review lessons that are due (spaced repetition keeps skills fresh)', 'cmd:Review Due Lessons']);
    const best = (window.LEARNING_PATHS || []).map(p => { const ls = p.steps.flatMap(t => LESSONS.filter(l => l.track === t)), d = ls.filter(l => S.done.has(l.id)).length; return { p, d, t: ls.length }; }).filter(x => x.d > 0 && x.d < x.t).sort((a, b) => b.d / b.t - a.d / a.t)[0];
    if (best) items.push([best.p.icon, `Continue “${best.p.title}” — ${best.d}/${best.t} done`, 'cmd:Path — ' + best.p.title]);
    const mine = store.get('fc.myLevel', null), solvedLv = {}; coded().filter(L => S.done.has(L.id)).forEach(L => { const l = langOf(L); solvedLv[l] = Math.max(solvedLv[l] ?? 0, lvIdx(L)); });
    const lang = Object.entries(solvedLv).sort((a, b) => a[1] - b[1])[0];
    if (lang) { const nx = unsolved(lang[0], LV[Math.min(4, lang[1])])[0] || unsolved(lang[0])[0]; if (nx) items.push(['📈', `Practise ${lang[0]} at ${window.levelOf(nx)}: “${nx.title}”`, 'les:' + nx.id]); }
    else items.push(['🎯', 'Not sure where to start? Take the placement test', 'fn:placement']);
    if (n < g) items.push(['📅', `${g - n} more lesson${g - n === 1 ? '' : 's'} to reach this week’s goal`, 'fn:recap']);
    items.push(['🏁', 'Test yourself with a level exam', 'fn:examMenu'], ['🗺️', 'See your skill map', 'fn:skillMap'], ['📓', 'Write a quick reflection in your journal', 'fn:journal']);
    modal(`<h2 style="margin-top:0">🧭 What should I do next?</h2>` + items.slice(0, 6).map(([ic, t, a]) => `<div class="row" style="align-items:center"><span style="font-size:20px">${ic}</span><span style="flex:1">${t}</span><button class="primary" data-l4go="${a}">Go</button></div>`).join(''));
  }

  /* ---------- focus timer ---------- */
  let ft = null;
  function focus(start) {
    if (ft) { clearInterval(ft.t); ft = null; $('#focusBadge')?.remove(); if (!start) return toast('Focus timer stopped.'); }
    const run = (mins, label, next) => { const end = Date.now() + mins * 6e4; ft = { t: setInterval(() => { const left = end - Date.now(); const b = $('#focusBadge'); if (b) b.textContent = `${label} ${Math.floor(left / 6e4)}:${String(Math.floor(left / 1e3) % 60).padStart(2, '0')}`; if (left <= 0) { clearInterval(ft.t); toast(label === '🎯 Focus' ? '☕ Time for a 5-minute break!' : '🎯 Break over — ready for another round?', 8000); if (next) run(...next); else { ft = null; $('#focusBadge')?.remove(); } } }, 1000) }; };
    document.body.insertAdjacentHTML('beforeend', '<div id="focusBadge" style="position:fixed;right:12px;bottom:34px;background:var(--panel,#222);border:1px solid var(--ok,#2ea043);border-radius:14px;padding:3px 10px;z-index:50;font-size:12px"></div>');
    run(25, '🎯 Focus', [5, '☕ Break', null]); toast('🎯 25-minute focus session started (then a 5-minute break).');
  }

  /* ---------- journal ---------- */
  function journal() {
    const j = store.get('fc.journal', {}), t = dayKey(new Date()), days = Object.keys(j).sort().reverse().slice(0, 14);
    modal(`<h2 style="margin-top:0">📓 Reflection journal</h2><p class="info">Two sentences a day: what did you learn, what confused you? Writing it down makes it stick.</p><textarea id="l4Jtxt" rows="4" style="width:100%" placeholder="Today I learned…">${esc2(j[t] || '')}</textarea><div class="row"><button class="primary" id="l4JSave">Save today’s entry</button></div>` +
      days.filter(d => d !== t).map(d => `<div class="path"><b>${d}</b><div class="info" style="white-space:pre-wrap">${esc2(j[d])}</div></div>`).join(''));
  }

  /* ---------- hub ---------- */
  function hub() {
    const cards = [['🧭', 'What next?', 'coach'], ['🎯', 'Find my level', 'placement'], ['🪜', 'Level ladders', 'ladders'], ['🗺️', 'Skill map', 'skillMap'], ['📅', 'Week & goal', 'recap'], ['🏁', 'Level exam', 'examMenu'], ['🎯', 'Focus timer', 'focusStart'], ['📓', 'Journal', 'journal'], ['🛤️', 'Learning paths', 'paths'], ['📊', 'Dashboard', 'dash']];
    modal(`<h2 style="margin-top:0">🎓 Learning hub</h2><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px">${cards.map(([i, t, a]) => `<button data-l4go="fn:${a}" style="padding:14px 6px;font-size:14px">${i}<br>${t}</button>`).join('')}</div>`);
  }
  const FN = { coach, placement, ladders, skillMap, recap, examMenu, journal, hub, focusStart: () => { $('#modal').style.display = 'none'; focus(true); }, paths: () => { $('#modal').style.display = 'none'; setView('paths'); }, dash: () => { const c = COMMANDS.find(x => /Progress Dashboard/.test(x[0])); c?.[2](); } };

  document.addEventListener('click', e => {
    const t = e.target;
    if (t.id === 'l4Close') return void ($('#modal').style.display = 'none');
    if (t.id === 'hubBtn') return hub();
    if (t.id === 'l4Place') return placementResult();
    if (t.id === 'l4ExGo') return examStart($('#l4ExLang').value, $('#l4ExLv').value);
    if (t.id === 'l4ExStop') { store.set('fc.exam', null); return toast('Exam abandoned.'); }
    if (t.id === 'l4GoalSave') { store.set('fc.weekGoal', Math.max(1, Math.min(200, +$('#l4Goal').value || 10))); return recap(); }
    if (t.id === 'l4CopyRecap') { navigator.clipboard?.writeText(window.__recapMd); return toast('Recap copied.'); }
    if (t.id === 'l4JSave') { const j = store.get('fc.journal', {}); j[dayKey(new Date())] = $('#l4Jtxt').value.slice(0, 4000); store.set('fc.journal', j); return toast('📓 Saved.'); }
    const o = t.closest('[data-l4open]'); if (o) { const [lang, lv] = o.dataset.l4open.split('|'); const L = unsolved(lang, lv || null)[0] || unsolved(lang)[0]; return L ? open(L.id) : toast('Nothing unsolved here — nice!'); }
    const id = t.closest('[data-l4id]'); if (id) return open(id.dataset.l4id);
    const g = t.closest('[data-l4go]'); if (g) { const [k, v] = [g.dataset.l4go.slice(0, 3), g.dataset.l4go.slice(4)];
      if (k === 'fn:') return FN[v]?.(); if (k === 'les') return open(v);
      if (k === 'cmd') { $('#modal').style.display = 'none'; const c = COMMANDS.find(x => x[0].includes(v)); return c?.[2](); } }
  });

  /* ---------- lesson-list chips + commands ---------- */
  const prevRender = window.renderLessons;
  window.renderLessons = () => { prevRender(); $('#lessonList')?.insertAdjacentHTML('afterbegin', `<div class="row"><button id="hubBtn" class="primary">🎓 Learning hub</button><span id="weekChip" class="info">📅 ${weekSolved()}/${goal()} this week</span></div>`); };
  const add = (n, f) => COMMANDS.push([n, '', f]);
  add('Learn: Learning Hub', hub); add('Learn: What Should I Do Next?', coach); add('Learn: Find My Level (Placement Test)', placement); add('Learn: Level Ladders', ladders); add('Learn: Language × Level Grid', skillMap);
  add('Learn: Weekly Goal & Recap', recap); add('Learn: Level Exam', examMenu); add('Learn: Start Focus Timer (25/5)', () => focus(true)); add('Learn: Stop Focus Timer', () => focus(false)); add('Learn: Reflection Journal', journal);
})();
