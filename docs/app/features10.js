// Nova Code Forge 11.0: learning-quality tools shown under every coding lesson — difficulty badge, concepts-used hint,
// explain-the-solution, try-your-own-input, solve-in-the-other-language, and a “next up” panel after you solve one.
(() => {
  const NEW = [
    ['showLessonTools', 'Show the learning toolbar under coding lessons', 'bool', null, true, 'Learning'],
    ['showDifficulty', 'Show difficulty and time estimate on lessons', 'bool', null, true, 'Learning'],
    ['showNextUp', 'Show “Next up” suggestions after solving a lesson', 'bool', null, true, 'Learning'],
  ];
  for (const [k, label, type, opts, def, cat] of NEW) { SETTINGS.push([k, label, type, opts]); DEF[k] = def; SETTING_CAT[k] = cat; }
  CFG = { ...DEF, ...CFG };
  document.head.insertAdjacentHTML('beforeend', `<style>
    .diff { display:inline-block; font-size:11px; padding:1px 8px; border-radius:10px; margin-left:6px; vertical-align:middle; color:#fff; } .diff.Easy { background:#1f8a4c; } .diff.Medium { background:#b7791f; } .diff.Hard { background:#b83232; }
    #lTools { display:flex; flex-wrap:wrap; gap:6px; margin:8px 0; } #lTools button { font-size:12px; padding:3px 9px; }
    #tryBox { margin:6px 0; } #tryBox input { width:100%; } #tryOut { white-space:pre-wrap; overflow-wrap:anywhere; margin:4px 0; }
    #nextUp { border:1px solid var(--ok); border-radius:8px; padding:8px 10px; margin:10px 0; } #nextUp .row { padding:4px 0 0; }
  </style>`);
  const snake = s => s.replace(/[A-Z]/g, c => '_' + c.toLowerCase());
  const isCoded = L => L && !L.guide && L.tests;
  const isPy = L => L.lang === 'python';
  const counterpart = L => {
    if (L.id.startsWith('jsp-')) return LESSONS.find(x => x.id === 'pyp-' + snake(L.id.slice(4)));
    if (L.id.startsWith('pyp-')) return LESSONS.find(x => x.id.startsWith('jsp-') && snake(x.id.slice(4)) === L.id.slice(4));
    return null;
  };
  const code = L => S.files.get(lessonPath(L))?.model?.getValue() ?? L.starter;

  /* ---------- difficulty ---------- */
  function difficulty(L) {
    const len = (L.solution || '').replace(/\s+/g, ' ').length, track = L.track.replace(/^(JS|Python) Practice · /, '');
    let score = len < 170 ? 0 : len < 380 ? 1 : 2;
    if (/Dynamic|Graph|Backtrack|Heap|Interview|Trees|Parsing|Combinator|Sliding|Linked/i.test(track)) score = Math.max(score, 1);
    if (/^(Foundations|Loops|Math|Strings|Arrays|Objects|Everyday|Text Formatting|Logic)/i.test(track) && len < 300) score = Math.min(score, 0);
    if (/Foundations|Core skills|Modern|Python$|SQL/.test(track) && !/^(jsp|pyp)-/.test(L.id)) score = Math.min(score, 1);
    const name = ['Easy', 'Medium', 'Hard'][score];
    return { name, minutes: [5, 12, 25][score] };
  }

  /* ---------- concepts used by the reference solution ---------- */
  const JS_CONCEPTS = [[/\.reduce\(/, 'reduce'], [/\.map\(/, 'map'], [/\.filter\(/, 'filter'], [/\.sort\(/, 'sorting'], [/new Set|\bSet\(/, 'a Set'], [/new Map|\bMap\(/, 'a Map'], [/\bwhile\b/, 'a while loop'], [/\bfor\b/, 'a for loop'], [/\/.+\/[gimsuy]*\.test|\.match\(|\.replace\(|RegExp|matchAll/, 'a regular expression'], [/\.slice\(|\.substring\(/, 'slicing'], [/\.split\(|\.join\(/, 'split / join'], [/Math\./, 'Math functions'], [/[^&]&[^&]|\|[^|]|\^|>>|<<|>>>/, 'bit operations'], [/\bBigInt\b|\d+n\b/, 'BigInt'], [/\.sort\(|\.indexOf\(|\.includes\(/, 'searching'], [/\[\.\.\./, 'spread'], [/\bMap\b.*\.get|\{\}\s*;/, 'an object / dictionary']];
  const PY_CONCEPTS = [[/\bsum\(/, 'sum'], [/\bsorted\(|\.sort\(/, 'sorting'], [/\bset\(|\{[^}:]+\}/, 'a set'], [/Counter|defaultdict|\{\}/, 'a dictionary / Counter'], [/\bwhile\b/, 'a while loop'], [/\bfor\b/, 'a for loop'], [/\bre\./, 'a regular expression'], [/\bzip\(/, 'zip'], [/enumerate\(/, 'enumerate'], [/lambda/, 'a lambda'], [/divmod|%|\/\//, 'integer division / modulo'], [/math\./, 'the math module'], [/heapq/, 'a heap'], [/deque/, 'a deque'], [/bisect/, 'binary search (bisect)'], [/\[[^\]]+ for [^\]]+ in /, 'a list comprehension'], [/\[::-1\]|\[[^\]]*:[^\]]*\]/, 'slicing']];
  function concepts(L) {
    const src = L.solution || '', list = (isPy(L) ? PY_CONCEPTS : JS_CONCEPTS).filter(([re]) => re.test(src)).map(x => x[1]);
    const name = isPy(L) ? L.title : L.title, calls = (src.match(new RegExp('\\b' + name + '\\(', 'g')) || []).length;
    if (calls > 1) list.unshift('recursion (the function calls itself)');
    return [...new Set(list)];
  }

  /* ---------- toolbar under the lesson ---------- */
  function decorate(L) {
    const lesson = $('#lesson'); if (!lesson || !isCoded(L)) return;
    if (CFG.showDifficulty) { const d = difficulty(L); $('#lesson h3')?.insertAdjacentHTML('beforeend', `<span class="diff ${d.name}" title="Estimated from the length and topic of the reference solution">${d.name} · ~${d.minutes} min</span>`); }
    if (!CFG.showLessonTools) return;
    const other = counterpart(L), canOther = other && (!isPy(other) || IS_DESK);
    lesson.insertAdjacentHTML('beforeend', `<div id="lTools"><button id="ltConcepts" title="Which tools does the reference solution use? (a hint without the answer)">🧭 Concepts used</button><button id="ltExplain" title="A line-by-line reading of the reference solution">💬 Explain solution</button>${canOther ? `<button data-golesson="${other.id}" title="Solve the same problem in ${isPy(other) ? 'Python' : 'JavaScript'}">🌐 Solve in ${isPy(other) ? 'Python' : 'JavaScript'}</button>` : ''}</div>
      <details id="tryBox"${!isPy(L) || IS_DESK ? '' : ' hidden'}><summary>🧪 Try your own input</summary><input id="tryIn" placeholder='${isPy(L) ? 'e.g. 5, "abc", [1, 2, 3]' : 'e.g. 5, "abc", [1, 2, 3]'}'><div class="row"><button id="tryRun">Run my code</button></div><pre id="tryOut"></pre></details>`);
  }
  async function tryOwn() {
    const L = S.lesson, input = $('#tryIn').value.trim(), out = $('#tryOut'); if (!L || !input) return (out.textContent = 'Type the arguments you want to pass, separated by commas.');
    out.textContent = 'Running…';
    const call = `${(L.tests?.[0]?.call || '').match(/^(\w+)\(/)?.[1] || L.title}(${input})`;
    try {
      const r = await runLesson({ ...L, tests: [{ call, expect: '\u0001__probe__' }] }, code(L));
      const t = r.results?.[0];
      out.textContent = r.error ? '✖ ' + r.error : t ? `${call}\n→ ${t.got !== undefined ? t.got : t.error || t.message || JSON.stringify(t)}` : 'No result.';
    } catch (e) { out.textContent = '✖ ' + e.message; }
  }
  function explainSolution() {
    const L = S.lesson; if (!L || !window.explainSource) return;
    const rows = explainSource(L.solution, isPy(L) ? 'python' : 'javascript');
    const box = $('#modal'); box.style.display = 'flex'; const m = $('#modalBox'); m.className = 'box wide';
    m.innerHTML = `<h2 style="margin-top:0">💬 The reference solution, line by line</h2><p class="info">Try to understand each step, then re-solve it in your own words without looking.</p>${rows.map(([n, c, t]) => `<div class="xp-row"><span class="ln">${n}</span><code>${esc(c)}</code><span>${esc(t)}</span></div>`).join('') || '<p class="muted">Nothing recognised.</p>'}<div class="row" style="padding:12px 0 0"><button id="btnModalClose">Close (Esc)</button></div>`;
  }
  function showConcepts() {
    const L = S.lesson; if (!L) return; const c = concepts(L);
    const el = $('#lHintText'); if (!el) return;
    el.insertAdjacentHTML('beforeend', `<div class="info" style="margin:6px 0">🧭 The reference solution uses: <b>${c.length ? esc(c.join(', ')) : 'plain code — no special tools'}</b>. Think about how you could use ${c.length ? 'these' : 'simple steps'} to solve it.</div>`);
  }

  /* ---------- after solving ---------- */
  function nextUp(L) {
    if (!CFG.showNextUp || !isCoded(L) || S.lesson?.id !== L.id) return;
    $('#nextUp')?.remove();
    const sameTrack = LESSONS.filter(x => x.track === L.track && !S.done.has(x.id)), idx = LESSONS.indexOf(L), next = LESSONS.slice(idx + 1).find(x => x.track === L.track && !S.done.has(x.id)) || sameTrack[0];
    const other = counterpart(L), canOther = other && !S.done.has(other.id) && (!isPy(other) || IS_DESK), d = difficulty(L);
    const harder = LESSONS.find(x => isCoded(x) && x.lang === L.lang && !S.done.has(x.id) && x.id !== L.id && difficulty(x).name === (d.name === 'Easy' ? 'Medium' : 'Hard') && x.track.replace(/^(JS|Python) Practice · /, '') === L.track.replace(/^(JS|Python) Practice · /, ''));
    const rows = [next && `<button data-golesson="${next.id}">➡ Next in this track: ${esc(next.title)}</button>`, canOther && `<button data-golesson="${other.id}">🌐 Now solve it in ${isPy(other) ? 'Python' : 'JavaScript'}</button>`, harder && `<button data-golesson="${harder.id}">⬆ A harder one: ${esc(harder.title)}</button>`, `<button id="ltExplain">💬 Explain the solution</button>`].filter(Boolean);
    $('#lesson').insertAdjacentHTML('beforeend', `<div id="nextUp"><b>✔ Solved!</b> <span class="info">Difficulty: ${d.name}. What next?</span><div class="row">${rows.join('')}</div></div>`);
  }
  const prevMarkDone = markDone;
  window.markDone = L => { prevMarkDone(L); setTimeout(() => nextUp(L), 50); };

  const prevOpen = openLesson;
  window.openLesson = id => { prevOpen(id); decorate(S.lesson); };

  document.addEventListener('click', e => {
    const id = e.target.id;
    if (id === 'ltConcepts') return showConcepts();
    if (id === 'ltExplain') return explainSolution();
    if (id === 'tryRun') return tryOwn();
  });
  document.addEventListener('keydown', e => { if (e.target.id === 'tryIn' && e.key === 'Enter') { e.preventDefault(); tryOwn(); } });

  /* ---------- pick by difficulty ---------- */
  function byDifficulty() {
    $('#modal').style.display = 'flex'; const m = $('#modalBox'); m.className = 'box';
    m.innerHTML = `<h2 style="margin-top:0">🎚️ Pick a difficulty</h2><p class="info">I will choose an unsolved coding lesson at that level.</p><div class="row">${['Easy', 'Medium', 'Hard'].map(n => `<button class="primary" data-diff="${n}">${n}</button>`).join('')}</div><div class="row" style="padding:12px 0 0"><button id="btnModalClose">Close (Esc)</button></div>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-diff]'); if (!b) return;
    const pool = LESSONS.filter(x => isCoded(x) && !S.done.has(x.id) && (isPy(x) ? IS_DESK : true) && difficulty(x).name === b.dataset.diff);
    if (!pool.length) return toast(`No unsolved ${b.dataset.diff} lessons left.`);
    const L = pool[Math.floor(Math.random() * pool.length)]; $('#modal').style.display = 'none'; setView('learn'); openLesson(L.id); toast(`🎚️ ${L.title} — ${b.dataset.diff}`);
  });

  const add = (name, key, fn) => { COMMANDS.push([name, key, fn]); if (key) { keymap.set(key, fn); KEYS.push([name, key]); } };
  add('Learn: Pick a Lesson by Difficulty', '', byDifficulty);
  add('Learn: Explain This Lesson’s Solution', '', explainSolution);
  add('Learn: Show Concepts Used in This Lesson', '', showConcepts);
  window.lessonDifficulty = difficulty;

  const prevReady = window.onForgeReady;
  window.onForgeReady = () => { prevReady?.(); renderSettings(); };
})();
