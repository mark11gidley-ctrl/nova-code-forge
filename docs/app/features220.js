/* ===================== Nova Code Forge 22.0: full mock exam, milestones and certificate, capstone checklist ===================== */
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const add = (n, f) => COMMANDS.push([n, '', f]);
  const jget = (k, d) => { try { return JSON.parse(store.get(k, '')) ?? d; } catch (e) { return d; } };
  function box(title, html) {
    $('#modal').style.display = 'flex'; const b = $('#modalBox'); b.className = 'box wide';
    b.innerHTML = '<h2 style="margin-top:0">' + title + '</h2>' + html + '<div class="row" style="padding-top:10px"><button id="x220">Close</button></div>';
    $('#x220').onclick = () => { $('#modal').style.display = 'none'; };
    return b;
  }
  const bar = pct => '<div style="height:10px;border-radius:5px;background:#8884;overflow:hidden"><div style="height:100%;width:' + pct + '%;background:var(--accent,#4c9)"></div></div>';

  /* ---------- Full mock exam ---------- */
  add('Learn: Full Mock Exam (40 questions, 45 minutes)', () => {
    if (window.__runExam210) window.__runExam210(40, 45, '🎓 Full mock exam'); else toast('Exam mode is not loaded', 3000);
  });

  /* ---------- Milestones ---------- */
  const MILESTONES = [
    [1, 'First lesson', 'You finished your first lesson.'], [10, 'Ten down', '10 lessons completed.'], [50, 'Fifty', '50 lessons completed.'],
    [100, 'Centurion', '100 lessons completed.'], [250, 'Quarter-thousand', '250 lessons completed.'], [500, 'Five hundred', '500 lessons completed.'],
    [1000, 'Thousand club', '1,000 lessons completed.'], [2000, 'Grandmaster', '2,000 lessons completed.']
  ];
  const stats = () => {
    const done = LESSONS.filter(l => S.done.has(l.id)), by = {};
    LESSONS.forEach(l => { const t = by[l.track] = by[l.track] || [0, 0]; t[1]++; if (S.done.has(l.id)) t[0]++; });
    const finished = Object.entries(by).filter(([, v]) => v[1] >= 8 && v[0] === v[1]).map(([t]) => t);
    return { done: done.length, by, finished };
  };
  add('Learn: Milestones & Certificate', () => {
    const st = stats(), hist = jget('fc.exams210', []), best = hist.reduce((m, h) => Math.max(m, Math.round(100 * h.ok / h.n)), 0);
    const b = box('🏅 Milestones', '<p class="info"><b>' + st.done + '</b> lessons completed · <b>' + st.finished.length + '</b> track(s) fully finished · best exam score <b>' + (hist.length ? best + '%' : 'none yet') + '</b></p>'
      + '<table>' + MILESTONES.map(m => '<tr><td>' + (st.done >= m[0] ? '🏅' : '🔒') + ' <b>' + esc(m[1]) + '</b></td><td>' + esc(m[2]) + '</td><td style="width:30%">' + bar(Math.min(100, Math.round(100 * st.done / m[0]))) + '</td></tr>').join('') + '</table>'
      + (st.finished.length ? '<h4>Finished tracks</h4><p>' + st.finished.map(esc).join(' · ') + '</p>' : '')
      + '<div class="row"><input id="cn220" placeholder="Your name (for the certificate)" style="flex:1"><button id="cp220">Print certificate</button></div>'
      + '<p class="muted">The certificate is made on your computer from your own progress. It is a personal record of practice, not an accredited qualification.</p>');
    $('#cp220').onclick = () => {
      const name = $('#cn220').value.trim() || 'A Nova Code Forge learner';
      const w = window.open('', '_blank'); if (!w) { toast('Allow pop-ups to print the certificate', 3000); return; }
      const d = new Date().toLocaleDateString();
      w.document.write('<!doctype html><title>Certificate</title><body style="font-family:Georgia,serif;text-align:center;padding:60px;border:8px double #446;margin:20px"><h1 style="font-size:42px">Certificate of Practice</h1><p>This records that</p><h2 style="font-size:34px">' + esc(name) + '</h2><p>has completed <b>' + st.done + '</b> programming lessons in Nova Code Forge'
        + (st.finished.length ? ', finishing the tracks: ' + st.finished.map(esc).join(', ') : '') + (hist.length ? '. Best mock-exam score: ' + best + '%' : '') + '.</p><p>' + esc(d) + '</p><p style="color:#777;font-size:12px">Self-reported practice record generated locally. Not an accredited qualification.</p><script>setTimeout(function(){print()},300)<\/script></body>');
      w.document.close();
    };
  });

  /* ---------- Capstone checklist ---------- */
  const CAPS = [
    ['Text adventure', ['Rooms and exits stored as data', 'A command parser (go, take, look)', 'Inventory and one puzzle', 'Save and load']],
    ['To-do app with tests', ['Add, complete, delete tasks', 'Persist to a file or storage', 'At least 5 automated tests', 'A README that says how to run it']],
    ['Platformer or arcade game', ['Fixed-timestep loop', 'Collision with a tile map', 'Score, lives and a game-over screen', 'Sound or a polished effect']],
    ['Web API and database', ['Routes for create, read, update, delete', 'Input validation and parameterised SQL', 'Authentication with hashed passwords', 'Error handling and basic logs']],
    ['Algorithm visualiser', ['Step-by-step sorting or path-finding', 'Speed control and reset', 'Several algorithms to compare', 'Operation counter']],
    ['Mini interpreter', ['Tokenizer', 'Parser with precedence', 'Variables and functions', 'Helpful error messages']]
  ];
  add('Learn: Capstone Project Checklists', () => {
    const st = jget('fc.caps220', {});
    const b = box('🛠️ Capstone projects', '<p class="info">Finishing one real project teaches more than ten tutorials. Pick one, tick the steps as you go.</p><div style="max-height:56vh;overflow:auto">'
      + CAPS.map((c, i) => '<h4>' + esc(c[0]) + '</h4>' + c[1].map((s, j) => '<label style="display:block"><input type="checkbox" data-k="' + i + '.' + j + '"' + (st[i + '.' + j] ? ' checked' : '') + '> ' + esc(s) + '</label>').join('')).join('') + '</div>');
    b.querySelectorAll('input[type=checkbox]').forEach(cb => { cb.onchange = () => { st[cb.dataset.k] = cb.checked; store.set('fc.caps220', JSON.stringify(st)); }; });
  });
})();
