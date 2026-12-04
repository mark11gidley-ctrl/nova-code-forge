/* ===================== Nova Code Forge 21.0 "Monarch": glossary, flashcards, exam mode, skill profile, daily challenge ===================== */
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const add = (n, f) => COMMANDS.push([n, '', f]);
  const jget = (k, d) => { try { return JSON.parse(store.get(k, '')) ?? d; } catch (e) { return d; } };
  function box(title, html) {
    $('#modal').style.display = 'flex'; const b = $('#modalBox'); b.className = 'box wide';
    b.innerHTML = '<h2 style="margin-top:0">' + title + '</h2>' + html + '<div class="row" style="padding-top:10px"><button id="x210">Close</button></div>';
    $('#x210').onclick = () => { $('#modal').style.display = 'none'; };
    return b;
  }
  const bar = pct => '<div style="height:10px;border-radius:5px;background:#8884;overflow:hidden"><div style="height:100%;width:' + pct + '%;background:var(--accent,#4c9)"></div></div>';
  const lang = () => (S.lesson && S.lesson.lang === 'python') ? 'python' : 'javascript';
  const GL = () => window.GLOSSARY210 || [];

  /* ---------- Glossary ---------- */
  add('Learn: Glossary (search)', () => {
    const cats = [...new Set(GL().map(g => g[1]))];
    const b = box('📖 Programmer’s glossary', '<p class="info">' + GL().length + ' short, checked definitions. Type to search, or pick a topic.</p>'
      + '<div class="row"><input id="gq210" placeholder="Search terms and definitions…" style="flex:1"><select id="gc210"><option value="">All topics</option>' + cats.map(c => '<option>' + esc(c) + '</option>').join('') + '</select></div>'
      + '<div id="gl210" style="max-height:52vh;overflow:auto;margin-top:8px"></div>');
    const paint = () => {
      const q = $('#gq210').value.trim().toLowerCase(), c = $('#gc210').value;
      const hits = GL().filter(g => (!c || g[1] === c) && (!q || (g[0] + ' ' + g[2]).toLowerCase().includes(q)));
      $('#gl210').innerHTML = hits.length ? hits.map(g => '<div style="padding:5px 0;border-bottom:1px solid #8883"><b>' + esc(g[0]) + '</b> <span class="muted" style="font-size:.8em">· ' + esc(g[1]) + '</span><div>' + esc(g[2]) + '</div></div>').join('') : '<p class="muted">No matching term.</p>';
    };
    $('#gq210').oninput = paint; $('#gc210').onchange = paint; paint(); $('#gq210').focus();
  });

  /* ---------- Flashcards (Leitner boxes) ---------- */
  add('Learn: Flashcards (spaced review)', () => {
    const state = jget('fc.leitner210', {});
    const box1 = t => state[t] || 1;
    const due = () => {
      const day = Math.floor(Date.now() / 864e5), gaps = [0, 0, 1, 3, 7, 14];
      return GL().filter(g => { const s = state[g[0]]; return !s || (s.b || 1) <= 1 || day - (s.d || 0) >= gaps[Math.min(s.b, 5)]; });
    };
    let queue = due().sort((a, b) => (box1(a[0]) - box1(b[0])) || (Math.random() - .5)).slice(0, 12), i = 0, right = 0;
    const b = box('🃏 Flashcards', '<div id="fc210"></div>');
    const save = () => store.set('fc.leitner210', JSON.stringify(state));
    const show = () => {
      const el = $('#fc210'); if (!el) return;
      if (i >= queue.length) { el.innerHTML = '<p class="info">Round finished: <b>' + right + '</b> of <b>' + queue.length + '</b> remembered. Cards you missed return to box 1 and come back sooner; cards you knew move up a box and come back later.</p><p class="muted">Cards in boxes 4–5: ' + GL().filter(g => (state[g[0]] || {}).b >= 4).length + ' of ' + GL().length + '</p>'; return; }
      const g = queue[i], s = state[g[0]] || { b: 1 };
      el.innerHTML = '<p class="muted">Card ' + (i + 1) + ' of ' + queue.length + ' · box ' + (s.b || 1) + ' · ' + esc(g[1]) + '</p><div style="font-size:1.4em;font-weight:700;margin:10px 0">' + esc(g[0]) + '</div><p class="muted">Say the definition in your own words, then reveal.</p><div id="fa210" style="min-height:3em"></div><div class="row"><button id="fr210">Reveal</button><button id="fk210" style="display:none">I knew it</button><button id="fm210" style="display:none">I missed it</button></div>';
      $('#fr210').onclick = () => { $('#fa210').innerHTML = '<p>' + esc(g[2]) + '</p>'; $('#fr210').style.display = 'none'; $('#fk210').style.display = $('#fm210').style.display = ''; };
      const grade = ok => { const d = Math.floor(Date.now() / 864e5); state[g[0]] = { b: ok ? Math.min(5, (s.b || 1) + 1) : 1, d }; if (ok) right++; save(); i++; show(); };
      $('#fk210').onclick = () => grade(true); $('#fm210').onclick = () => grade(false);
    };
    if (!queue.length) $('#fc210').innerHTML = '<p class="info">Nothing is due. Come back tomorrow.</p>'; else show();
  });

  /* ---------- Exam mode ---------- */
  const pool = () => LESSONS.filter(l => l.quiz && l.quiz.length).flatMap(l => l.quiz.filter(q => q && q.options && q.options.length > 1 && q.answer != null).map(q => ({ q, track: l.track, lesson: l.id, title: l.title })));
  const shuffle = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  function runExam(n, minutes, title) {
    const items = shuffle(pool()).slice(0, n); if (items.length < 5) { toast('Not enough quiz questions found', 3000); return; }
    const b = box(title, '<div id="ex210"></div>');
    let idx = 0, left = minutes * 60, timer = null; const picks = [];
    const finish = () => {
      clearInterval(timer);
      const by = {}; let ok = 0; const missed = [];
      items.forEach((it, k) => { const t = it.track; by[t] = by[t] || [0, 0]; by[t][1]++; if (picks[k] === it.q.answer) { by[t][0]++; ok++; } else missed.push(it); });
      const hist = jget('fc.exams210', []); hist.push({ t: Date.now(), n: items.length, ok }); store.set('fc.exams210', JSON.stringify(hist.slice(-30)));
      const weak = jget('fc.weak210', {}); missed.forEach(m => { weak[m.lesson] = (weak[m.lesson] || 0) + 1; }); items.forEach((it, k) => { if (picks[k] === it.q.answer && weak[it.lesson]) { weak[it.lesson] = Math.max(0, weak[it.lesson] - 1); if (!weak[it.lesson]) delete weak[it.lesson]; } }); store.set('fc.weak210', JSON.stringify(weak));
      const pct = Math.round(100 * ok / items.length);
      const verdict = pct >= 90 ? 'Outstanding' : pct >= 75 ? 'Strong' : pct >= 60 ? 'Solid base: review the weak areas' : 'Keep studying: use Weak-Spot Review';
      $('#ex210').innerHTML = '<p class="info"><b>' + ok + ' / ' + items.length + '</b> (' + pct + '%): ' + verdict + '.</p><h4>By area</h4>' + Object.entries(by).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).map(([t, v]) => '<div style="display:flex;gap:8px;align-items:center"><span style="width:44%">' + esc(t) + '</span><span style="flex:1">' + bar(Math.round(100 * v[0] / v[1])) + '</span><span>' + v[0] + '/' + v[1] + '</span></div>').join('')
        + (missed.length ? '<h4>Missed</h4><div style="max-height:30vh;overflow:auto">' + missed.map(m => '<div style="padding:4px 0;border-bottom:1px solid #8883"><div>' + m.q.q + '</div><div class="muted">Answer: ' + m.q.options[m.q.answer] + ' — ' + esc(m.q.why || '') + '</div></div>').join('') + '</div>' : '') + '<p class="muted">Past exams: ' + hist.slice(-5).map(h => Math.round(100 * h.ok / h.n) + '%').join(' · ') + '</p>';
    };
    const paint = () => {
      const el = $('#ex210'); if (!el) { clearInterval(timer); return; }
      if (idx >= items.length) { finish(); return; }
      const it = items[idx];
      el.innerHTML = '<div style="display:flex;justify-content:space-between"><span class="muted">Question ' + (idx + 1) + ' of ' + items.length + ' · ' + esc(it.track) + '</span><b id="tm210">' + String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0') + '</b></div><p style="margin:10px 0"><b>' + it.q.q + '</b></p>'
        + it.q.options.map((o, k) => '<div><button class="o210" data-k="' + k + '" style="width:100%;text-align:left;margin:3px 0">' + o + '</button></div>').join('');
      el.querySelectorAll('.o210').forEach(btn => { btn.onclick = () => { picks[idx] = +btn.dataset.k; idx++; paint(); }; });
    };
    timer = setInterval(() => { left--; const t = $('#tm210'); if (!t) { clearInterval(timer); return; } t.textContent = String(Math.floor(Math.max(0, left) / 60)).padStart(2, '0') + ':' + String(Math.max(0, left) % 60).padStart(2, '0'); if (left <= 0) { for (let k = idx; k < items.length; k++) picks[k] = -1; idx = items.length; paint(); } }, 1000);
    $('#x210').addEventListener('click', () => clearInterval(timer));
    paint();
  }
  window.__runExam210 = runExam;
  add('Learn: Exam Mode (20 questions, 20 minutes)', () => runExam(20, 20, '📝 Exam mode'));
  add('Learn: Skill Check (10 quick questions)', () => runExam(10, 8, '⚡ Skill check'));

  /* ---------- Weak-spot review ---------- */
  add('Learn: Weak-Spot Review', () => {
    const weak = jget('fc.weak210', {}), rows = Object.entries(weak).map(([id, n]) => [LESSONS.find(l => l.id === id), n]).filter(r => r[0]).sort((a, b) => b[1] - a[1]);
    const b = box('🎯 Weak-spot review', rows.length ? '<p class="info">Areas where you missed exam questions. Re-read the lesson, then retake a skill check. Each correct answer later removes a mark.</p><table>' + rows.map(([l, n]) => '<tr><td><a href="#" data-open="' + esc(l.id) + '">' + esc(l.title) + '</a></td><td>' + esc(l.track) + '</td><td>' + n + ' missed</td></tr>').join('') + '</table>' : '<p class="info">No weak spots recorded yet. Take <b>Learn: Skill Check</b> or <b>Exam Mode</b> and your misses will appear here.</p>');
    b.querySelectorAll('[data-open]').forEach(a => { a.onclick = e => { e.preventDefault(); $('#modal').style.display = 'none'; openLesson(a.dataset.open); }; });
  });

  /* ---------- Skill profile ---------- */
  add('Learn: Skill Profile', () => {
    const by = {}; LESSONS.forEach(l => { (by[l.track] = by[l.track] || []).push(l); });
    const level = p => p >= 85 ? 'Master' : p >= 60 ? 'Expert' : p >= 30 ? 'Practitioner' : p >= 10 ? 'Apprentice' : 'Newcomer';
    const rows = Object.entries(by).filter(([, ls]) => ls.length >= 8).map(([t, ls]) => { const d = ls.filter(l => S.done.has(l.id)).length; return [t, d, ls.length, Math.round(100 * d / ls.length)]; })
      .sort((a, b) => b[3] - a[3] || b[1] - a[1]).slice(0, 14);
    const total = LESSONS.length, done = LESSONS.filter(l => S.done.has(l.id)).length, hist = jget('fc.exams210', []), last = hist.slice(-1)[0];
    box('🧭 Skill profile', '<p class="info">Overall: <b>' + done + '</b> of <b>' + total + '</b> lessons (' + Math.round(100 * done / Math.max(1, total)) + '%) · overall level <b>' + level(100 * done / Math.max(1, total) * 4) + '</b>' + (last ? ' · last exam <b>' + Math.round(100 * last.ok / last.n) + '%</b>' : '') + '</p>'
      + '<table>' + rows.map(r => '<tr><td>' + esc(r[0]) + '</td><td style="width:34%">' + bar(r[3]) + '</td><td>' + r[1] + '/' + r[2] + '</td><td><b>' + level(r[3]) + '</b></td></tr>').join('') + '</table>'
      + '<p class="muted">Levels by track completion: Newcomer under 10%, Apprentice 10%+, Practitioner 30%+, Expert 60%+, Master 85%+. The overall level uses a gentler scale because there are thousands of lessons. Completion shows what you studied, not your hiring readiness: use the mock interview and exam mode for that.</p>');
  });

  /* ---------- Daily challenge ---------- */
  add('Learn: Daily Coding Pick', () => {
    const d = new Date(), seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(), lg = lang();
    const cand = LESSONS.filter(l => !l.guide && (lg === 'python' ? l.lang === 'python' : !l.lang) && /^(Interview Patterns|Game Programming|Data Structures from Scratch)/.test(l.track)).sort((a, b) => a.id < b.id ? -1 : 1);
    if (!cand.length) { toast('No challenge lessons found', 3000); return; }
    const fresh = cand.filter(l => !S.done.has(l.id)), list = fresh.length ? fresh : cand, pick = list[(seed * 7919) % list.length];
    const streak = jget('fc.daily210', { last: 0, n: 0 });
    const b = box('🌅 Daily challenge', '<p class="info">Today’s pick is the same for everyone using the same unsolved list: <b>' + esc(pick.title) + '</b> <span class="muted">(' + esc(pick.track) + ')</span>.</p><p>' + (S.done.has(pick.id) ? '✅ You have already solved it. Try it again from a blank file.' : 'Solve it, then say its time and space cost out loud.') + '</p><p class="muted">Streak: ' + streak.n + ' day(s) with a daily challenge opened.</p><div class="row"><button id="dc210">Open challenge</button></div>');
    $('#dc210').onclick = () => {
      const today = Math.floor(Date.now() / 864e5);
      if (streak.last !== today) { streak.n = streak.last === today - 1 ? streak.n + 1 : 1; streak.last = today; store.set('fc.daily210', JSON.stringify(streak)); }
      $('#modal').style.display = 'none'; openLesson(pick.id);
    };
  });

  /* ---------- Help: study planner ---------- */
  add('Help: 12-Week Study Planner', () => {
    const plan = [['1–2', 'Foundations Course: variables, functions, loops, lists, dictionaries', 'Foundations Course'], ['3–4', 'Foundations: strings, recursion, errors, then Mastery Concepts', 'Mastery Concepts'], ['5–6', 'Data Structures from Scratch: stack, queue, linked list, hash map', 'Data Structures from Scratch'], ['7–8', 'Data Structures: heap, tree, graph, union-find. Start Interview Patterns I', 'Interview Patterns'], ['9–10', 'Interview Patterns II and III, one pattern at a time, explained aloud', 'Interview Patterns'], ['11', 'Game Programming (games) or Interview Patterns IV (big tech), plus one mini project', 'Game Programming'], ['12', 'Mock interviews, Exam Mode, Weak-Spot Review, polish your portfolio', 'Engineering Concepts']];
    box('🗓️ 12-week study planner', '<p class="info">A realistic plan for about 6–8 hours a week. Skipping ahead is fine if the earlier material feels easy; check with Exam Mode.</p><table><tr><th>Week</th><th>Focus</th></tr>' + plan.map(p => '<tr><td>' + p[0] + '</td><td>' + esc(p[1]) + '</td></tr>').join('') + '</table><p class="muted">Review rule: redo anything you needed the hint for, a week later, from a blank file.</p>');
  });
})();
