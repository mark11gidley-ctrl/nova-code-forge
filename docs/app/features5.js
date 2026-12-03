// Nova Code Forge 6.0: learning paths, timed challenges, progress dashboard + heatmap, attempt tracking & solution lock, starred lessons,
// glossary, plain-English learning hovers, sorting-algorithm visualizer, example gallery, text transforms, progress backup, 12 settings.
(() => {
  /* ======================= settings ======================= */
  const NEW = [
    ['learningHovers', 'Learning hovers: plain-English help when hovering keywords (JS & Python)', 'bool', null, true, 'Learning'],
    ['trackAttempts', 'Remember failed attempts per lesson (for the dashboard)', 'bool', null, true, 'Learning'],
    ['solutionAfterAttempts', 'Lock the Solution button until N failed checks (0 = never lock)', 'number', null, 0, 'Learning'],
    ['autoNextLesson', 'Open the next lesson automatically after completing one', 'bool', null, false, 'Learning'],
    ['challengeMinutes', 'Timed challenge: time limit in minutes (0 = no limit)', 'number', null, 15, 'Learning'],
    ['challengePool', 'Timed challenge picks from', 'select', ['unsolved practice', 'any practice', 'any coded lesson'], 'unsolved practice', 'Learning'],
    ['showLessonTimer', 'Show how long you have spent on the current lesson', 'bool', null, false, 'Learning'],
    ['showStarButton', 'Show the ☆ star button on lessons', 'bool', null, true, 'Learning'],
    ['visualizerBars', 'Algorithm visualizer: number of bars', 'number', null, 40, 'Learning'],
    ['visualizerSpeed', 'Algorithm visualizer: default speed (1–100)', 'number', null, 60, 'Learning'],
    ['heatmapWeeks', 'Progress dashboard: weeks shown in the activity heatmap', 'number', null, 20, 'Learning'],
    ['typewriterMode', 'Typewriter mode: keep the cursor line in the middle of the editor', 'bool', null, false, 'Editor'],
  ];
  for (const [k, label, type, opts, def, cat] of NEW) { SETTINGS.push([k, label, type, opts]); DEF[k] = def; SETTING_CAT[k] = cat; }
  CFG = { ...DEF, ...CFG };
  document.head.insertAdjacentHTML('beforeend', `<style>
    .pbar { height:6px; background:var(--line); border-radius:3px; overflow:hidden; margin:4px 0; } .pbar > i { display:block; height:100%; background:var(--acc); }
    .path { border:1px solid var(--line); border-radius:8px; padding:8px 10px; margin:6px 10px; } .path h4 { margin:0; display:flex; justify-content:space-between; gap:6px; cursor:pointer; }
    .pstep { display:flex; align-items:center; gap:6px; padding:3px 0; font-size:12px; } .pstep span:first-child { flex:1; } .pstep.done span:first-child { color:var(--ok); }
    .heat { display:grid; grid-auto-flow:column; grid-template-rows:repeat(7, 12px); gap:3px; } .heat i { width:12px; height:12px; border-radius:2px; background:var(--line); }
    .heat i.l1 { background:#0e4429; } .heat i.l2 { background:#006d32; } .heat i.l3 { background:#26a641; } .heat i.l4 { background:#39d353; }
    .dash-grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:10px; margin:10px 0; } .dash-grid div { border:1px solid var(--line); border-radius:8px; padding:10px; } .dash-grid b { font-size:22px; display:block; }
    .trk { display:grid; grid-template-columns:minmax(160px, 1.2fr) 2fr 70px; gap:8px; align-items:center; font-size:12px; padding:2px 0; }
    #avCanvas { width:100%; height:300px; background:var(--bg); border:1px solid var(--line); border-radius:6px; }
    .gl dt { font-weight:bold; color:var(--acc); margin-top:8px; } .gl dd { margin:2px 0 0 0; }
    #lStar { padding:0 6px; margin-left:6px; font-size:14px; } #lSol:disabled { opacity:.55; cursor:not-allowed; }
  </style>`);
  const today = () => new Date().toLocaleDateString('en-CA');
  const modal = (html, wide) => { $('#modal').style.display = 'flex'; const box = $('#modalBox'); box.className = 'box' + (wide ? ' wide' : ''); box.innerHTML = html + '<div class="row" style="padding:12px 0 0"><button id="btnModalClose">Close (Esc)</button></div>'; box.scrollTop = 0; return box; };
  const closeModal = () => ($('#modal').style.display = 'none');
  const fmtTime = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const openInEditor = (text, ext) => {
    let n = 1; while (S.files.has(`Untitled-${n}.${ext}`)) n++;
    const p = `Untitled-${n}.${ext}`, sc = store.get('fc.scratch', DEFAULT_SCRATCH); sc[p] = text; store.set('fc.scratch', sc);
    S.files.set(p, { src: 'scratch' }); renderTree(); closeModal(); window.openFile(p);
  };
  const goLesson = id => { closeModal(); setView('learn'); openLesson(id); };
  const lessonsOf = t => LESSONS.filter(l => l.track === t);
  const attempts = () => store.get('fc.attempts', {});
  const stars = () => new Set(store.get('fc.stars', []));
  const addStatus = (id, title) => { let el = $('#' + id); if (!el) { $('#stXp')?.insertAdjacentHTML('beforebegin', `<span id="${id}" title="${title}" style="cursor:pointer"></span>`); el = $('#' + id); } return el; };

  /* ======================= learning paths view ======================= */
  const b = document.createElement('button'); Object.assign(b, { title: 'Learning paths', textContent: '🗺️' }); b.setAttribute('aria-label', 'Learning paths'); b.dataset.view = 'paths';
  document.querySelector('#activity button[data-view="learn"]').after(b);
  const pane = document.createElement('section'); pane.className = 'pane'; pane.id = 'pane-paths'; $('#side').append(pane);
  let openPath = null;
  const pathInfo = p => {
    const steps = p.steps.map(t => [t, lessonsOf(t)]).filter(([, ls]) => ls.length);
    const total = steps.reduce((s, [, ls]) => s + ls.length, 0), done = steps.reduce((s, [, ls]) => s + ls.filter(l => S.done.has(l.id)).length, 0);
    return { steps, total, done, pct: total ? Math.round(100 * done / total) : 0 };
  };
  function renderPaths() {
    if (!pane.classList.contains('on')) return;
    pane.innerHTML = `<h2><span>Learning paths</span><span>${LEARNING_PATHS.length}</span></h2><p class="info" style="padding:0 12px">Pick a goal and follow it step by step. <b>Continue</b> opens your next unsolved lesson.</p>` +
      LEARNING_PATHS.map(p => {
        const s = pathInfo(p);
        return `<div class="path"><h4 data-ptoggle="${p.id}"><span>${p.icon} ${esc(p.title)}</span><span class="info">${s.done}/${s.total}</span></h4><div class="info">${esc(p.desc)}</div><div class="pbar"><i style="width:${s.pct}%"></i></div>
          <div class="row"><button class="primary" data-pcont="${p.id}">${s.done ? 'Continue' : 'Start'} →</button><button data-ptoggle="${p.id}">${openPath === p.id ? 'Hide steps' : 'Show steps'}</button></div>` +
          (openPath === p.id ? s.steps.map(([t, ls], i) => { const d = ls.filter(l => S.done.has(l.id)).length; return `<div class="pstep ${d === ls.length ? 'done' : ''}"><span>${i + 1}. ${esc(t)}</span><span class="info">${d}/${ls.length}</span><button data-pstep="${esc(t)}">Go</button></div>`; }).join('') : '') + '</div>';
      }).join('');
  }
  const firstOpen = tracks => { for (const t of tracks) { const l = lessonsOf(t).find(x => !S.done.has(x.id)); if (l) return l; } return null; };
  function continuePath(id) {
    const p = LEARNING_PATHS.find(x => x.id === id), l = firstOpen(p.steps);
    if (!l) return toast(`🏁 You finished “${p.title}”! Pick another path.`, 6000);
    goLesson(l.id); toast(`${p.icon} ${p.title}: ${l.track} → ${l.title}`);
  }

  /* ======================= timed challenge & lesson timer ======================= */
  let chal = null, lessonStart = 0;
  function startChallenge() {
    const pool = LESSONS.filter(l => !l.guide && (CFG.challengePool === 'any coded lesson' || l.track.includes('Practice')) && (CFG.challengePool !== 'unsolved practice' || !S.done.has(l.id)));
    if (!pool.length) return toast('No lessons left for a challenge — change “Timed challenge picks from” in Settings.');
    const L = pool[Math.floor(Math.random() * pool.length)];
    chal = { id: L.id, start: Date.now(), warned: false };
    goLesson(L.id);
    const lim = +CFG.challengeMinutes || 0;
    toast(`⏱️ Timed challenge: ${L.title}${lim ? ` — you have ${lim} minutes` : ''}. Press F5 to check. Click the timer to give up.`, 6000);
  }
  function tick() {
    const el = addStatus('stChal', 'Timed challenge — click to give up');
    if (chal) {
      const secs = (Date.now() - chal.start) / 1000, lim = (+CFG.challengeMinutes || 0) * 60;
      if (lim && secs > lim && !chal.warned) { chal.warned = true; toast('⏰ Time is up! Keep going if you like — the clock keeps counting.', 6000); }
      el.textContent = `${lim && secs > lim ? '⏰' : '⏱️'} ${fmtTime(secs)}${lim ? ' / ' + fmtTime(lim) : ''}`;
    } else el.textContent = '';
    const lt = addStatus('stLessonT', 'Time on this lesson');
    lt.textContent = CFG.showLessonTimer && S.lesson && !S.lesson.guide && !S.done.has(S.lesson.id) && lessonStart ? `📖 ${fmtTime((Date.now() - lessonStart) / 1000)}` : '';
  }
  setInterval(tick, 1000);

  /* ======================= hooks: done / check / open ======================= */
  const prevMarkDone = markDone;
  window.markDone = L => {
    const fresh = !S.done.has(L.id);
    prevMarkDone(L);
    if (chal && L.id === chal.id) {
      const secs = Math.round((Date.now() - chal.start) / 1000), times = store.get('fc.times', {}), best = times[L.id];
      if (!best || secs < best) times[L.id] = secs;
      store.set('fc.times', times); chal = null; tick();
      toast(`🏁 Challenge solved in ${fmtTime(secs)}${best ? (secs < best ? ' — new personal best!' : ` (best ${fmtTime(best)})`) : ''}`, 7000);
    }
    if (fresh && CFG.autoNextLesson && !L.guide) setTimeout(() => S.lesson?.id === L.id && $('#lNext')?.click(), 1800);
    renderPaths();
  };
  const lockSolution = L => {
    const n = +CFG.solutionAfterAttempts || 0, btn = $('#lSol'); if (!btn) return;
    const a = attempts()[L.id] || 0, locked = n > 0 && !S.done.has(L.id) && a < n;
    btn.disabled = locked; btn.textContent = locked ? `🔒 Solution (${a}/${n})` : 'Solution';
    btn.title = locked ? `Unlocks after ${n} checks that fail — try first, use Hint!` : '';
  };
  const prevCheck = checkLesson;
  window.checkLesson = async () => {
    await prevCheck();
    const L = S.lesson; if (!L || L.guide || S.done.has(L.id) || !$('#lResults .fail')) return;
    if (CFG.trackAttempts || +CFG.solutionAfterAttempts) { const a = attempts(); a[L.id] = (a[L.id] || 0) + 1; store.set('fc.attempts', a); }
    lockSolution(L);
  };
  const prevOpenLesson = openLesson;
  window.openLesson = id => {
    prevOpenLesson(id);
    const L = S.lesson; lessonStart = Date.now();
    if (CFG.showStarButton) { $('#lesson h3')?.insertAdjacentHTML('beforeend', `<button id="lStar" title="Star this lesson (find it again in F1 → Starred Lessons)">${stars().has(id) ? '⭐' : '☆'}</button>`); }
    if (L && !L.guide) lockSolution(L);
  };
  const toggleStar = () => {
    const L = S.lesson; if (!L) return toast('Open a lesson first.');
    const s = stars(); s.has(L.id) ? s.delete(L.id) : s.add(L.id); store.set('fc.stars', [...s]);
    if ($('#lStar')) $('#lStar').textContent = s.has(L.id) ? '⭐' : '☆';
    toast(s.has(L.id) ? '⭐ Starred' : 'Unstarred');
  };
  const starredList = () => {
    const list = LESSONS.filter(l => stars().has(l.id));
    modal('<h2 style="margin-top:0">⭐ Starred lessons</h2>' + (list.map(l => `<div class="card" data-golesson="${l.id}">${S.done.has(l.id) ? '✔ ' : ''}<b>${esc(l.title)}</b><small>${esc(l.track)}</small></div>`).join('') || '<p class="muted">Press ☆ on any lesson to keep it here.</p>'), true);
  };

  /* ======================= progress dashboard ======================= */
  function dashboard() {
    const coded = LESSONS.filter(l => !l.guide), act = store.get('fc.activity', {}), weeks = Math.max(4, Math.min(52, +CFG.heatmapWeeks || 20));
    const doneAll = LESSONS.filter(l => S.done.has(l.id)), js = doneAll.filter(l => l.lang !== 'python' && !l.guide).length, py = doneAll.filter(l => l.lang === 'python').length;
    const start = new Date(); start.setDate(start.getDate() - (weeks * 7 - 1) - start.getDay());
    const cells = [], d = new Date(start), now = new Date();
    while (d <= now) { const k = d.toLocaleDateString('en-CA'), n = act[k] || 0; cells.push(`<i class="${n >= 8 ? 'l4' : n >= 4 ? 'l3' : n >= 2 ? 'l2' : n ? 'l1' : ''}" title="${k}: ${n} lesson${n === 1 ? '' : 's'}"></i>`); d.setDate(d.getDate() + 1); }
    const days = Object.keys(act).length, best = Math.max(0, ...Object.values(act));
    const tracks = [...new Set(LESSONS.map(l => l.track))].map(t => { const ls = lessonsOf(t), n = ls.filter(l => S.done.has(l.id)).length; return [t, n, ls.length]; }).sort((a, b) => b[1] / b[2] - a[1] / a[2] || b[2] - a[2]);
    const att = attempts(), hard = Object.entries(att).filter(([id]) => !S.done.has(id) && LESSONS.some(l => l.id === id)).sort((a, b) => b[1] - a[1]).slice(0, 8);
    const times = Object.entries(store.get('fc.times', {})).sort((a, b) => a[1] - b[1]).slice(0, 8), title = id => LESSONS.find(l => l.id === id)?.title || id;
    modal(`<h2 style="margin-top:0">📊 Your progress</h2>
      <div class="dash-grid"><div><b>${doneAll.length}</b>of ${LESSONS.length} lessons</div><div><b>${Math.round(100 * doneAll.length / LESSONS.length)}%</b>complete</div><div><b>${js}</b>JavaScript solved</div><div><b>${py}</b>Python solved</div><div><b>${days}</b>active days</div><div><b>${best}</b>best day</div><div><b>${act[today()] || 0}/${+CFG.dailyGoal || 3}</b>today’s goal</div><div><b>${stars().size}</b>starred</div></div>
      <h3>Activity (last ${weeks} weeks)</h3><div class="heat">${cells.join('')}</div>
      <div class="row" style="padding-top:12px"><div style="flex:1;min-width:240px"><h3>😤 Toughest unsolved</h3>${hard.map(([id, n]) => `<div class="card" data-golesson="${esc(id)}"><b>${esc(title(id))}</b><small>${n} failed check${n === 1 ? '' : 's'}</small></div>`).join('') || '<p class="muted">No failed attempts recorded yet.</p>'}</div>
      <div style="flex:1;min-width:240px"><h3>⏱️ Fastest challenges</h3>${times.map(([id, s]) => `<div class="card" data-golesson="${esc(id)}"><b>${esc(title(id))}</b><small>${fmtTime(s)}</small></div>`).join('') || '<p class="muted">Try F1 → Timed Challenge.</p>'}</div></div>
      <h3>Tracks</h3>${tracks.map(([t, n, tot]) => `<div class="trk"><span>${esc(t)}</span><div class="pbar"><i style="width:${(100 * n / tot).toFixed(1)}%"></i></div><span class="info">${n}/${tot}</span></div>`).join('')}
      <p class="info">${coded.length} coding lessons · ${LESSONS.length - coded.length} guides & quizzes</p>`, true);
  }

  /* ======================= glossary ======================= */
  function glossary(q = '') {
    const box = modal(`<h2 style="margin-top:0">📖 Coding glossary <span class="info" style="font-size:13px">${GLOSSARY.length} terms</span></h2><input id="glQ" placeholder="Search terms…" value="${esc(q)}" style="width:100%"><dl class="gl" id="glList"></dl>`, true);
    const draw = () => { const s = $('#glQ').value.trim().toLowerCase(); $('#glList').innerHTML = GLOSSARY.filter(([t, d]) => !s || t.toLowerCase().includes(s) || d.toLowerCase().includes(s)).map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join('') || '<p class="muted">No match.</p>'; };
    $('#glQ').oninput = draw; draw(); $('#glQ').focus(); return box;
  }
  function defineAtCursor() {
    const e = ed(), m = e.getModel(); if (!m) return glossary();
    const sel = e.getSelection(), w = sel.isEmpty() ? m.getWordAtPosition(e.getPosition())?.word : m.getValueInRange(sel);
    if (!w) return glossary();
    const h = LEARN_HOVERS[m.getLanguageId()];
    if (h && Object.hasOwn(h, w)) return toast(`🎓 ${w}: ${h[w]}`, 8000);
    glossary(w);
  }
  let hoversOn = false;
  function registerHovers() {
    if (hoversOn || !window.monaco) return; hoversOn = true;
    for (const lang of Object.keys(LEARN_HOVERS)) monaco.languages.registerHoverProvider(lang, {
      provideHover(model, pos) {
        if (!CFG.learningHovers) return null;
        const w = model.getWordAtPosition(pos), dict = LEARN_HOVERS[lang];
        if (!w || !Object.hasOwn(dict, w.word)) return null;
        return { range: new monaco.Range(pos.lineNumber, w.startColumn, pos.lineNumber, w.endColumn), contents: [{ value: `🎓 **${w.word}** — ${dict[w.word]}` }] };
      },
    });
  }

  /* ======================= sorting visualizer ======================= */
  const swap = (a, i, j) => { [a[i], a[j]] = [a[j], a[i]]; };
  const ALGS = {
    'Bubble sort': ['O(n²)', 'Repeatedly swap neighbours that are out of order; big values “bubble” to the end.', function* (a) { for (let n = a.length; n > 1; n--) { let swapped = false; for (let i = 0; i < n - 1; i++) { yield ['cmp', i, i + 1]; if (a[i] > a[i + 1]) { swap(a, i, i + 1); swapped = true; yield ['swap', i, i + 1]; } } if (!swapped) return; } }],
    'Insertion sort': ['O(n²), fast on nearly-sorted data', 'Take each item and slide it left into place among the sorted ones.', function* (a) { for (let i = 1; i < a.length; i++) for (let j = i; j > 0; j--) { yield ['cmp', j - 1, j]; if (a[j - 1] <= a[j]) break; swap(a, j - 1, j); yield ['swap', j - 1, j]; } }],
    'Selection sort': ['O(n²)', 'Find the smallest remaining item and put it next.', function* (a) { for (let i = 0; i < a.length - 1; i++) { let m = i; for (let j = i + 1; j < a.length; j++) { yield ['cmp', m, j]; if (a[j] < a[m]) m = j; } if (m !== i) { swap(a, i, m); yield ['swap', i, m]; } } }],
    'Merge sort': ['O(n log n), stable', 'Split in half, sort each half, merge the two sorted halves.', function* ms(a, lo = 0, hi = a.length) { if (hi - lo < 2) return; const mid = (lo + hi) >> 1; yield* ms(a, lo, mid); yield* ms(a, mid, hi); const t = []; let i = lo, j = mid; while (i < mid && j < hi) { yield ['cmp', i, j]; t.push(a[i] <= a[j] ? a[i++] : a[j++]); } while (i < mid) t.push(a[i++]); while (j < hi) t.push(a[j++]); for (let k = 0; k < t.length; k++) { a[lo + k] = t[k]; yield ['set', lo + k, lo + k]; } }],
    'Quick sort': ['O(n log n) average, O(n²) worst', 'Pick a pivot, put smaller items left and bigger right, recurse on both sides.', function* qs(a, lo = 0, hi = a.length - 1) { if (lo >= hi) return; const p = a[hi]; let i = lo; for (let j = lo; j < hi; j++) { yield ['cmp', j, hi]; if (a[j] < p) { swap(a, i, j); yield ['swap', i, j]; i++; } } swap(a, i, hi); yield ['swap', i, hi]; yield* qs(a, lo, i - 1); yield* qs(a, i + 1, hi); }],
    'Heap sort': ['O(n log n), in place', 'Build a max-heap, then repeatedly move the max to the end.', function* (a) { const sift = function* (i, size) { for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < size) { yield ['cmp', l, m]; if (a[l] > a[m]) m = l; } if (r < size) { yield ['cmp', r, m]; if (a[r] > a[m]) m = r; } if (m === i) return; swap(a, i, m); yield ['swap', i, m]; i = m; } }; for (let i = (a.length >> 1) - 1; i >= 0; i--) yield* sift(i, a.length); for (let end = a.length - 1; end > 0; end--) { swap(a, 0, end); yield ['swap', 0, end]; yield* sift(0, end); } }],
  };
  function visualizer() {
    modal(`<h2 style="margin-top:0">🎬 Sorting algorithm visualizer</h2>
      <div class="row"><select id="avAlg">${Object.keys(ALGS).map(k => `<option>${k}</option>`).join('')}</select><button class="primary" id="avRun">▶ Play</button><button id="avStep">Step</button><button id="avShuffle">🔀 New data</button><label>Speed <input type="range" id="avSpeed" min="1" max="100" value="${Math.max(1, Math.min(100, +CFG.visualizerSpeed || 60))}"></label></div>
      <canvas id="avCanvas" width="960" height="300"></canvas><div class="row"><span id="avInfo" class="info"></span></div><p id="avDesc"></p>`, true);
    const cv = $('#avCanvas'), g = cv.getContext('2d'), css = getComputedStyle(document.body), acc = css.getPropertyValue('--acc').trim() || '#4aa3ff';
    let a = [], gen = null, hl = [], kind = '', cmps = 0, writes = 0, timer = null, sorted = false;
    const n = Math.max(5, Math.min(200, +CFG.visualizerBars || 40));
    const draw = () => {
      g.clearRect(0, 0, cv.width, cv.height); const w = cv.width / a.length;
      a.forEach((v, i) => { g.fillStyle = sorted ? '#39d353' : hl.includes(i) ? (kind === 'cmp' ? '#fcee0a' : '#ff2a6d') : acc; g.fillRect(i * w + 1, cv.height - v * cv.height / (n + 1), Math.max(1, w - 2), v * cv.height / (n + 1)); });
      $('#avInfo').textContent = `${cmps} comparisons · ${writes} swaps/writes · ${n} items${sorted ? ' · ✔ sorted' : ''}`;
    };
    const reset = () => { a = Array.from({ length: n }, (_, i) => i + 1).sort(() => Math.random() - 0.5); const [big, desc] = ALGS[$('#avAlg').value]; gen = ALGS[$('#avAlg').value][2](a); hl = []; cmps = writes = 0; sorted = false; $('#avDesc').innerHTML = `<b>${big}</b> — ${desc}`; draw(); };
    const step = () => { if (!$('#avCanvas') || $('#modal').style.display === 'none') return stop(); const r = gen.next(); if (r.done) { hl = []; sorted = true; draw(); return stop(); } [kind, ...hl] = r.value; kind === 'cmp' ? cmps++ : writes++; draw(); };
    const stop = () => { clearInterval(timer); timer = null; if ($('#avRun')) $('#avRun').textContent = '▶ Play'; };
    const play = () => { if (timer) return stop(); if (sorted) reset(); $('#avRun').textContent = '⏸ Pause'; const sp = +$('#avSpeed').value; timer = setInterval(() => { for (let k = 0; k < Math.ceil(sp / 25); k++) step(); }, Math.max(4, 220 - sp * 2.2)); };
    $('#avRun').onclick = play; $('#avStep').onclick = () => { stop(); step(); }; $('#avShuffle').onclick = () => { stop(); reset(); }; $('#avAlg').onchange = () => { stop(); reset(); };
    $('#avSpeed').oninput = () => { if (timer) { stop(); play(); } };
    reset();
  }

  /* ======================= examples gallery ======================= */
  const examples = () => modal('<h2 style="margin-top:0">🧪 Example programs</h2><p class="info">Click one to open it in a new tab, then press F5 to run it. Change things and run again — that is how you learn.</p>' +
    EXAMPLES.map(([t, ext], i) => `<div class="card" data-example="${i}"><b>${esc(t)}</b><small>.${ext}</small></div>`).join(''), true);

  /* ======================= text transforms ======================= */
  const trig = id => () => { const e = ed(); if (!e.getModel()) return toast('Open a file first.'); e.focus(); e.trigger('forge', id, null); };
  const mapSel = fn => () => {
    const e = ed(), m = e.getModel(); if (!m) return toast('Open a file first.');
    const sels = e.getSelections().filter(s => !s.isEmpty()); if (!sels.length) return toast('Select some text first.');
    try { e.executeEdits('forge', sels.map(range => ({ range, text: fn(m.getValueInRange(range)) }))); } catch (err) { toast('✖ ' + err.message); }
  };
  const mapLines = fn => () => {
    const e = ed(), m = e.getModel(); if (!m) return toast('Open a file first.');
    const s = e.getSelection(), whole = s.isEmpty() || s.startLineNumber === s.endLineNumber;
    const range = whole ? m.getFullModelRange() : new monaco.Range(s.startLineNumber, 1, s.endLineNumber, m.getLineMaxColumn(s.endLineNumber));
    e.executeEdits('forge', [{ range, text: fn(m.getValueInRange(range).split(/\r?\n/)).join(m.getEOL()) }]);
  };
  const b64e = t => btoa(String.fromCharCode(...new TextEncoder().encode(t))), b64d = t => new TextDecoder().decode(Uint8Array.from(atob(t.trim()), c => c.charCodeAt(0)));
  const countSel = () => {
    const e = ed(), m = e.getModel(); if (!m) return;
    const t = e.getSelections().map(s => m.getValueInRange(s)).join('\n') || m.getValue();
    toast(`${(t.match(/\S+/g) || []).length} words · ${[...t].length} characters · ${t.split('\n').length} lines${e.getSelection().isEmpty() ? ' (whole file)' : ''}`, 6000);
  };

  /* ======================= progress backup ======================= */
  const exportProgress = () => {
    const keys = ['fc.done', 'fc.activity', 'fc.achievements', 'fc.attempts', 'fc.times', 'fc.stars', 'fc.cards', 'fc.settings', 'fc.snippets', 'fc.keybindings'];
    const data = { app: 'Nova Code Forge', version: '6.0', exported: new Date().toISOString(), data: {} };
    for (const k of keys) { const v = localStorage.getItem(k); if (v !== null) data.data[k] = JSON.parse(v); }
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('fc.note.') || k.startsWith('fc.lesson.')) data.data[k] = JSON.parse(localStorage.getItem(k)); }
    openInEditor(JSON.stringify(data, null, 1), 'json'); toast('Progress exported — save this file somewhere safe (Ctrl+S).', 6000);
  };
  const importProgress = () => {
    modal('<h2 style="margin-top:0">📥 Import progress</h2><p class="info">Paste a file made with “Export Progress”. This replaces your current progress for the keys it contains.</p><textarea id="impText" rows="12" style="width:100%"></textarea><div class="row"><button class="primary" id="impGo">Import & reload</button></div>', true);
    $('#impGo').onclick = () => {
      let d; try { d = JSON.parse($('#impText').value); } catch (e) { return toast('Not valid JSON: ' + e.message); }
      if (!d || !['Nova Code Forge', 'Forge Code'].includes(d.app) || typeof d.data !== 'object') return toast('That is not a Nova Code Forge progress export.');
      if (!confirm(`Import ${Object.keys(d.data).length} saved items and reload?`)) return;
      for (const [k, v] of Object.entries(d.data)) if (k.startsWith('fc.')) localStorage.setItem(k, JSON.stringify(v));
      location.reload();
    };
  };

  /* ======================= events ======================= */
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-ptoggle],[data-pcont],[data-pstep],[data-golesson],[data-example],#lStar,#stChal');
    if (!t) return;
    if (t.dataset.ptoggle) { openPath = openPath === t.dataset.ptoggle ? null : t.dataset.ptoggle; return renderPaths(); }
    if (t.dataset.pcont) return continuePath(t.dataset.pcont);
    if (t.dataset.pstep) { const ls = lessonsOf(t.dataset.pstep); return goLesson((ls.find(l => !S.done.has(l.id)) || ls[0]).id); }
    if (t.dataset.golesson) return goLesson(t.dataset.golesson);
    if (t.dataset.example) { const [title, ext, code] = EXAMPLES[t.dataset.example]; openInEditor(code, ext); return toast(`Opened “${title}” — press F5 to run it.`); }
    if (t.id === 'lStar') return toggleStar();
    if (t.id === 'stChal' && chal && confirm('Give up this timed challenge?')) { chal = null; tick(); }
  });

  const prevApply = applySettings;
  window.applySettings = () => { prevApply(); eds.forEach(e => e.updateOptions({ cursorSurroundingLines: CFG.typewriterMode ? 999 : +CFG.cursorSurroundingLines || 0 })); };
  const prevSetView = setView;
  window.setView = v => { prevSetView(v); if (v === 'paths') renderPaths(); };

  /* ======================= commands ======================= */
  const add = (name, key, fn) => { COMMANDS.push([name, key, fn]); if (key) { keymap.set(key, fn); KEYS.push([name, key]); } };
  add('Learn: Learning Paths', 'Ctrl+Alt+Y', () => setView('paths'));
  add('Learn: Progress Dashboard', 'Ctrl+Alt+D', dashboard);
  add('Learn: Timed Challenge', 'Ctrl+Alt+C', startChallenge);
  add('Learn: Give Up Timed Challenge', '', () => { chal = null; tick(); });
  add('Learn: Star / Unstar Current Lesson', '', toggleStar);
  add('Learn: Starred Lessons', '', starredList);
  add('Learn: Coding Glossary', 'Ctrl+Alt+W', () => glossary());
  add('Learn: Explain Word at Cursor', 'Ctrl+Alt+E', defineAtCursor);
  add('Learn: Sorting Algorithm Visualizer', 'Ctrl+Alt+V', visualizer);
  add('Learn: Example Programs', 'Ctrl+Alt+X', examples);
  add('Learn: Toggle Learning Hovers', '', () => { setCfg('learningHovers', !CFG.learningHovers); toast('Learning hovers: ' + (CFG.learningHovers ? 'on' : 'off')); });
  add('Learn: Reset Failed-Attempt Counts', '', () => { store.set('fc.attempts', {}); toast('Attempt counts cleared.'); });
  add('Learn: Export Progress…', '', exportProgress);
  add('Learn: Import Progress…', '', importProgress);
  for (const p of LEARNING_PATHS) add(`Learn: Path — ${p.title}`, '', () => continuePath(p.id));
  add('Sort Lines Ascending', '', trig('editor.action.sortLinesAscending'));
  add('Sort Lines Descending', '', trig('editor.action.sortLinesDescending'));
  add('Transform to Uppercase', '', trig('editor.action.transformToUppercase'));
  add('Transform to Lowercase', '', trig('editor.action.transformToLowercase'));
  add('Transform to Title Case', '', trig('editor.action.transformToTitlecase'));
  add('Join Lines', '', trig('editor.action.joinLines'));
  add('Toggle Block Comment', '', trig('editor.action.blockComment'));
  add('Expand Selection', '', trig('editor.action.smartSelect.expand'));
  add('Convert Indentation to Spaces', '', trig('editor.action.indentationToSpaces'));
  add('Convert Indentation to Tabs', '', trig('editor.action.indentationToTabs'));
  add('Delete Duplicate Lines', '', mapLines(ls => [...new Set(ls)]));
  add('Reverse Lines', '', mapLines(ls => ls.reverse()));
  add('Shuffle Lines', '', mapLines(ls => ls.map(l => [Math.random(), l]).sort((x, y) => x[0] - y[0]).map(x => x[1])));
  add('Number Lines', '', mapLines(ls => ls.map((l, i) => `${i + 1}. ${l}`)));
  add('Remove Blank Lines', '', mapLines(ls => ls.filter(l => l.trim())));
  add('Encode Selection: Base64', '', mapSel(b64e));
  add('Decode Selection: Base64', '', mapSel(b64d));
  add('Encode Selection: URL', '', mapSel(encodeURIComponent));
  add('Decode Selection: URL', '', mapSel(decodeURIComponent));
  add('Escape Selection: HTML', '', mapSel(t => t.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))));
  add('Selection: camelCase ↔ snake_case', '', mapSel(t => (t.includes('_') ? t.replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase()) : t.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase())));
  add('Count Words & Characters', '', countSel);
  add('Toggle Typewriter Mode', '', () => setCfg('typewriterMode', !CFG.typewriterMode));

  const prevReady = window.onForgeReady;
  window.onForgeReady = () => { prevReady?.(); registerHovers(); applySettings(); renderSettings(); };
})();
