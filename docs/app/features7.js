// Nova Code Forge 8.0: Explain My Code, spaced review of solved lessons, certificates, Bug Spotter game,
// TODO highlighting, study planner, Markdown stats, 7 settings.
(() => {
  const NEW = [
    ['reviewQueue', 'Schedule solved lessons for spaced review (1, 3, 7, 14, 30, 60 days)', 'bool', null, true, 'Learning'],
    ['reviewInStatus', 'Show lessons due for review in the status bar', 'bool', null, true, 'Learning'],
    ['certificateName', 'Name printed on your certificates', 'text', null, '', 'Learning'],
    ['studyLessonsPerDay', 'Study planner: lessons per day', 'number', null, 5, 'Learning'],
    ['highlightTodos', 'Highlight TODO / FIXME / HACK / NOTE comments', 'bool', null, true, 'Editor'],
    ['mdStatsInStatus', 'Show word count and reading time for Markdown files', 'bool', null, true, 'Appearance'],
    ['explainShowAll', 'Explain My Code: include lines it has no explanation for', 'bool', null, false, 'Learning'],
  ];
  for (const [k, label, type, opts, def, cat] of NEW) { SETTINGS.push([k, label, type, opts]); DEF[k] = def; SETTING_CAT[k] = cat; }
  CFG = { ...DEF, ...CFG };
  document.head.insertAdjacentHTML('beforeend', `<style>
    .todo-hl { background: rgba(255, 182, 39, .18); border-bottom: 1px dotted #ffb627; } .todo-gl { background: #ffb627; width: 3px !important; margin-left: 3px; }
    .xp-row { display:grid; grid-template-columns:44px minmax(0,1.1fr) minmax(0,1.4fr); gap:8px; padding:4px 0; border-bottom:1px solid var(--line); font-size:13px; } .xp-row code { white-space:pre-wrap; overflow-wrap:anywhere; } .xp-row .ln { color:var(--dim); text-align:right; }
    .bug-line { font:13px/1.6 Consolas, Menlo, monospace; padding:2px 8px; border-radius:4px; cursor:pointer; white-space:pre; } .bug-line:hover { background:var(--line); } .bug-line.right { background:#1f6f3c; color:#fff; } .bug-line.wrong { background:#8b1e1e; color:#fff; }
    .cert-list .card { display:flex; justify-content:space-between; align-items:center; gap:8px; }
  </style>`);
  const today = () => new Date().toLocaleDateString('en-CA');
  const addDays = (d, n) => { const x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + n); return x.toLocaleDateString('en-CA'); };
  const modal = (html, wide) => { $('#modal').style.display = 'flex'; const box = $('#modalBox'); box.className = 'box' + (wide ? ' wide' : ''); box.innerHTML = html + '<div class="row" style="padding:12px 0 0"><button id="btnModalClose">Close (Esc)</button></div>'; box.scrollTop = 0; return box; };
  const closeModal = () => ($('#modal').style.display = 'none');
  const statusEl = (id, title, onclick) => { let el = $('#' + id); if (!el) { $('#stXp')?.insertAdjacentHTML('beforebegin', `<span id="${id}" title="${title}" style="cursor:pointer"></span>`); el = $('#' + id); if (el && onclick) el.onclick = onclick; } return el; };

  /* ======================= Explain My Code ======================= */
  const EXPLAIN = {
    javascript: [
      [/^\s*\/\/(.*)/, m => `A comment: “${m[1].trim()}” — ignored when the code runs.`],
      [/^\s*import\s+(.+)\s+from\s+["'](.+)["']/, m => `Loads ${m[1]} from the module “${m[2]}”.`],
      [/^\s*export\s+/, () => 'Makes this available to other files that import it.'],
      [/^\s*(?:async\s+)?function\s+(\w+)\s*\(([^)]*)\)/, m => `Defines a function named ${m[1]}${m[2].trim() ? ` that takes ${m[2].trim()}` : ' with no inputs'}.`],
      [/^\s*(?:const|let|var)\s+(\w+)\s*=\s*(?:async\s*)?\(?([^)=]*)\)?\s*=>/, m => `Defines an arrow function ${m[1]}${m[2].trim() ? ` taking ${m[2].trim()}` : ''}.`],
      [/^\s*(?:const|let|var)\s+\{([^}]+)\}\s*=\s*(.+)/, m => `Unpacks ${m[1].trim()} out of ${m[2].replace(/;$/, '')} (destructuring).`],
      [/^\s*(?:const|let|var)\s+\[([^\]]+)\]\s*=\s*(.+)/, m => `Unpacks the items ${m[1].trim()} from the list ${m[2].replace(/;$/, '')}.`],
      [/^\s*(const|let|var)\s+(\w+)\s*=\s*await\s+(.+)/, m => `Waits for ${m[3].replace(/;$/, '')} to finish, then stores the result in ${m[2]}.`],
      [/^\s*(const|let|var)\s+(\w+)\s*=\s*\[\s*\]/, m => `Creates an empty list called ${m[2]}.`],
      [/^\s*(const|let|var)\s+(\w+)\s*=\s*\{\s*\}/, m => `Creates an empty object called ${m[2]}.`],
      [/^\s*(const|let|var)\s+(\w+)\s*=\s*(.+)/, m => `${m[1] === 'const' ? 'Creates a constant' : 'Creates a variable'} ${m[2]} and sets it to ${m[3].replace(/;$/, '')}.`],
      [/^\s*(?:}\s*)?else\s+if\s*\((.+)\)/, m => `Otherwise, if ${m[1]} is true, run the next block.`],
      [/^\s*(?:}\s*)?else\b/, () => 'Otherwise (none of the conditions above were true), run this block.'],
      [/^\s*if\s*\((.+)\)/, m => `Runs the next part only if ${m[1]} is true.`],
      [/^\s*for\s*\(\s*(?:const|let)\s+(\w+)\s+of\s+(.+)\)/, m => `Repeats for each item in ${m[2]}, calling the current one ${m[1]}.`],
      [/^\s*for\s*\(\s*(?:const|let)\s+(\w+)\s+in\s+(.+)\)/, m => `Repeats for each key in ${m[2]}, calling it ${m[1]}.`],
      [/^\s*for\s*\(\s*let\s+(\w+)\s*=\s*([^;]+);\s*([^;]+);/, m => `Counting loop: ${m[1]} starts at ${m[2].trim()} and repeats while ${m[3].trim()}.`],
      [/^\s*while\s*\((.+)\)/, m => `Keeps repeating while ${m[1]} is true.`],
      [/^\s*return\s*(.*)/, m => (m[1].replace(/;$/, '') ? `Ends the function and gives back ${m[1].replace(/;$/, '')}.` : 'Ends the function here.')],
      [/^\s*class\s+(\w+)(?:\s+extends\s+(\w+))?/, m => `Defines a class (blueprint for objects) named ${m[1]}${m[2] ? `, based on ${m[2]}` : ''}.`],
      [/^\s*constructor\s*\(([^)]*)\)/, m => `Runs when a new object is created${m[1].trim() ? `, receiving ${m[1].trim()}` : ''}.`],
      [/^\s*try\b/, () => 'Tries the next block; if something throws an error, jump to catch.'],
      [/^\s*(?:}\s*)?catch\s*\(?(\w*)\)?/, m => `Handles an error from the try block${m[1] ? ` (the error is called ${m[1]})` : ''}.`],
      [/^\s*throw\s+(.+)/, m => `Stops with an error: ${m[1].replace(/;$/, '')}.`],
      [/console\.log\((.*)\)/, m => `Prints ${m[1] || 'an empty line'} to the output.`],
      [/^\s*(\w+)\.push\((.+)\)/, m => `Adds ${m[2]} to the end of the list ${m[1]}.`],
      [/^\s*(\w+)\s*\+\+/, m => `Adds 1 to ${m[1]}.`],
      [/^\s*(\w+)\s*\+=\s*(.+)/, m => `Adds ${m[2].replace(/;$/, '')} to ${m[1]}.`],
      [/^\s*(\w+(?:\.\w+|\[[^\]]+\])*)\s*=\s*(.+)/, m => `Changes ${m[1]} to ${m[2].replace(/;$/, '')}.`],
      [/\.map\(/, () => 'Uses map: makes a new list by transforming every item.'], [/\.filter\(/, () => 'Uses filter: keeps only items that pass a test.'], [/\.reduce\(/, () => 'Uses reduce: combines all items into one value.'],
      [/^\s*[})\]]+;?\s*$/, () => 'Closes the block above.'],
      [/^\s*(\w+)\((.*)\);?\s*$/, m => `Calls the function ${m[1]}${m[2] ? ` with ${m[2]}` : ''}.`],
    ],
    python: [
      [/^\s*#(.*)/, m => `A comment: “${m[1].trim()}” — ignored when the code runs.`],
      [/^\s*from\s+(\S+)\s+import\s+(.+)/, m => `Loads ${m[2]} from the module ${m[1]}.`],
      [/^\s*import\s+(.+)/, m => `Loads the module ${m[1]}.`],
      [/^\s*@(\w[\w.]*)/, m => `A decorator: wraps the next function with ${m[1]}.`],
      [/^\s*def\s+(\w+)\s*\(([^)]*)\)/, m => `Defines a function named ${m[1]}${m[2].trim() ? ` that takes ${m[2].trim()}` : ' with no inputs'}.`],
      [/^\s*class\s+(\w+)(?:\((\w+)\))?/, m => `Defines a class named ${m[1]}${m[2] ? `, based on ${m[2]}` : ''}.`],
      [/^\s*elif\s+(.+):/, m => `Otherwise, if ${m[1]} is true, run the indented block.`],
      [/^\s*else\s*:/, () => 'Otherwise, run the indented block.'],
      [/^\s*if\s+__name__\s*==/, () => 'Runs the block only when this file is run directly (not imported).'],
      [/^\s*if\s+(.+):/, m => `Runs the indented block only if ${m[1]} is true.`],
      [/^\s*for\s+(.+?)\s+in\s+range\((.+)\):/, m => `Counting loop: ${m[1]} goes through range(${m[2]}) (the end number is not included).`],
      [/^\s*for\s+(.+?)\s+in\s+enumerate\((.+)\):/, m => `Loops over ${m[2]}, giving ${m[1]} (position and item) each time.`],
      [/^\s*for\s+(.+?)\s+in\s+(.+):/, m => `Repeats for each item in ${m[2]}, calling it ${m[1]}.`],
      [/^\s*while\s+(.+):/, m => `Keeps repeating while ${m[1]} is true.`],
      [/^\s*return\s*(.*)/, m => (m[1] ? `Ends the function and gives back ${m[1]}.` : 'Ends the function here (returns None).')],
      [/^\s*try\s*:/, () => 'Tries the indented block; errors jump to except.'],
      [/^\s*except\s*(\w*)(?:\s+as\s+(\w+))?/, m => `Handles ${m[1] ? 'a ' + m[1] : 'any error'} from the try block${m[2] ? ` (called ${m[2]})` : ''}.`],
      [/^\s*finally\s*:/, () => 'Always runs, error or not — used for cleaning up.'],
      [/^\s*raise\s+(.+)/, m => `Stops with an error: ${m[1]}.`],
      [/^\s*with\s+(.+?)\s+as\s+(\w+):/, m => `Opens ${m[1]} as ${m[2]} and closes it automatically afterwards.`],
      [/^\s*print\((.*)\)/, m => `Prints ${m[1] || 'an empty line'}.`],
      [/^\s*(\w+)\.append\((.+)\)/, m => `Adds ${m[2]} to the end of the list ${m[1]}.`],
      [/^\s*(\w+)\s*=\s*\[(.+)\s+for\s+(.+)\]/, m => `List comprehension: builds the list ${m[1]} from ${m[2]} for ${m[3]}.`],
      [/^\s*(\w+)\s*\+=\s*(.+)/, m => `Adds ${m[2]} to ${m[1]}.`],
      [/^\s*(\w+(?:\s*,\s*\w+)+)\s*=\s*(.+)/, m => `Sets several names at once: ${m[1]} = ${m[2]}.`],
      [/^\s*(\w+)\s*=\s*\[\]/, m => `Creates an empty list called ${m[1]}.`],
      [/^\s*(\w+)\s*=\s*\{\}/, m => `Creates an empty dictionary called ${m[1]}.`],
      [/^\s*(\w+)\s*=\s*input\((.*)\)/, m => `Asks the user to type something and stores it (as text) in ${m[1]}.`],
      [/^\s*([\w.\[\]"']+)\s*=\s*(.+)/, m => `Sets ${m[1]} to ${m[2]}.`],
      [/^\s*pass\s*$/, () => 'Does nothing — a placeholder.'],
      [/^\s*(\w+)\((.*)\)\s*$/, m => `Calls the function ${m[1]}${m[2] ? ` with ${m[2]}` : ''}.`],
    ],
  };
  EXPLAIN.typescript = EXPLAIN.javascript;
  // used by the lesson toolbar (features10): [lineNumber, code, explanation] for every recognised line
  window.explainSource = (code, lang) => (EXPLAIN[lang] ? code.split(String.fromCharCode(10)).map((line, i) => { if (!line.trim()) return null; for (const [re, fn] of EXPLAIN[lang]) { const hit = line.match(re); if (hit) return [i + 1, line.trim(), fn(hit)]; } return null; }).filter(Boolean) : []);
  function explainCode() {
    const e = ed(), m = e.getModel(); if (!m) return toast('Open a JavaScript or Python file first.');
    const lang = m.getLanguageId(), rules = EXPLAIN[lang]; if (!rules) return toast('Explain My Code supports JavaScript, TypeScript and Python.');
    const sel = e.getSelection(), from = sel.isEmpty() ? 1 : sel.startLineNumber, to = sel.isEmpty() ? Math.min(m.getLineCount(), 300) : sel.endLineNumber;
    const rows = [];
    for (let n = from; n <= to; n++) {
      const line = m.getLineContent(n); if (!line.trim()) continue;
      let text = '';
      for (const [re, fn] of rules) { const hit = line.match(re); if (hit) { text = fn(hit); break; } }
      if (text || CFG.explainShowAll) rows.push(`<div class="xp-row"><span class="ln">${n}</span><code>${esc(line.trim())}</code><span>${esc(text || '—')}</span></div>`);
    }
    modal(`<h2 style="margin-top:0">💬 Explain my code <span class="info" style="font-size:13px">${esc(lang)} · lines ${from}–${to}</span></h2><p class="info">A plain-English reading of each line. It follows patterns, so it is a guide, not a guarantee — run the code or use the 🐞 debugger to be sure.</p>${rows.join('') || '<p class="muted">Nothing recognised here.</p>'}`, true);
  }

  /* ======================= spaced review of solved lessons ======================= */
  const STEPS = [1, 3, 7, 14, 30, 60];
  const reviews = () => store.get('fc.reviews', {});
  const dueList = () => { const r = reviews(), t = today(); return Object.keys(r).filter(id => r[id].due <= t && LESSONS.some(l => l.id === id)); };
  let reviewing = null;
  function reviewStatus() { const el = statusEl('stReview', 'Lessons due for review (click to start)', startReview); if (el) { const n = dueList().length; el.textContent = CFG.reviewQueue && CFG.reviewInStatus && n ? `🔁 ${n}` : ''; } }
  function startReview() {
    const due = dueList(); if (!due.length) return toast('🎉 Nothing due for review today. Solve more lessons and they will come back for practice.');
    reviewing = due[0]; closeModal(); setView('learn'); openLesson(reviewing);
    toast(`🔁 Review: solve “${LESSONS.find(l => l.id === reviewing).title}” again from memory. Press Reset to clear your old answer first. ${due.length - 1} more due.`, 8000);
  }
  const prevMarkDone = markDone;
  window.markDone = L => {
    const fresh = !S.done.has(L.id); prevMarkDone(L);
    if (fresh && !L.guide && CFG.reviewQueue) { const r = reviews(); r[L.id] = { due: addDays(today(), STEPS[0]), step: 0 }; store.set('fc.reviews', r); }
    reviewStatus(); certificateCheck();
  };
  const prevCheck = checkLesson;
  window.checkLesson = async () => {
    await prevCheck();
    const L = S.lesson; if (!L || L.id !== reviewing || $('#lResults .fail') || !$('#lResults')?.textContent.trim()) return;
    const r = reviews(), cur = r[L.id] || { step: 0 }, step = Math.min(STEPS.length - 1, cur.step + 1);
    r[L.id] = { due: addDays(today(), STEPS[step]), step }; store.set('fc.reviews', r); reviewing = null; reviewStatus();
    toast(`✔ Reviewed! Next review in ${STEPS[step]} days. ${dueList().length} still due today.`, 6000);
  };

  /* ======================= certificates ======================= */
  const doneTracks = () => [...new Set(LESSONS.map(l => l.track))].filter(t => LESSONS.filter(l => l.track === t).every(l => S.done.has(l.id)));
  const donePaths = () => LEARNING_PATHS.filter(p => p.steps.every(t => !LESSONS.some(l => l.track === t) || LESSONS.filter(l => l.track === t).every(l => S.done.has(l.id))));
  function certificateCheck() {
    const got = new Set(store.get('fc.certs', [])), now = [...doneTracks(), ...donePaths().map(p => 'path:' + p.id)];
    const fresh = now.filter(x => !got.has(x));
    if (fresh.length) { store.set('fc.certs', now); toast(`📜 New certificate earned! F1 → “Learn: My Certificates” to save it.`, 7000); }
  }
  function drawCert(title, sub) {
    const c = document.createElement('canvas'); c.width = 1600; c.height = 1100; const g = c.getContext('2d');
    const grd = g.createLinearGradient(0, 0, 1600, 1100); grd.addColorStop(0, '#16110d'); grd.addColorStop(1, '#3a1608'); g.fillStyle = grd; g.fillRect(0, 0, 1600, 1100);
    g.strokeStyle = '#ffb627'; g.lineWidth = 6; g.strokeRect(50, 50, 1500, 1000); g.lineWidth = 2; g.strokeRect(70, 70, 1460, 960);
    g.textAlign = 'center'; g.fillStyle = '#ff5a14'; g.font = '800 46px Segoe UI, Helvetica, Arial'; g.fillText('NOVA CODE FORGE', 800, 190);
    g.fillStyle = '#f6efe7'; g.font = '700 84px Georgia, serif'; g.fillText('Certificate of Completion', 800, 320);
    g.font = '32px Segoe UI, Helvetica, Arial'; g.fillStyle = '#d8cdc1'; g.fillText('This certifies that', 800, 420);
    g.font = 'italic 700 76px Georgia, serif'; g.fillStyle = '#ffb627'; g.fillText(CFG.certificateName || 'A Dedicated Learner', 800, 530);
    g.font = '32px Segoe UI, Helvetica, Arial'; g.fillStyle = '#d8cdc1'; g.fillText('has completed', 800, 620);
    g.font = '700 58px Segoe UI, Helvetica, Arial'; g.fillStyle = '#f6efe7'; g.fillText(title, 800, 710, 1360);
    g.font = '30px Segoe UI, Helvetica, Arial'; g.fillStyle = '#bfb3a6'; g.fillText(sub, 800, 775, 1360);
    g.fillText(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), 800, 930);
    return c;
  }
  function certificates() {
    const items = [...donePaths().map(p => [`${p.icon} ${p.title}`, `Learning path · ${pathLessons(p)} lessons`]), ...doneTracks().map(t => [t, `Track · ${LESSONS.filter(l => l.track === t).length} lessons`])];
    modal(`<h2 style="margin-top:0">📜 My certificates</h2><p class="info">Finish every lesson in a track or learning path to earn its certificate. Set the name on them in Settings → Learning → “Name printed on your certificates”${CFG.certificateName ? ` (currently “${esc(CFG.certificateName)}”)` : ''}.</p><div class="cert-list">` +
      (items.map(([t, s], i) => `<div class="card"><span><b>${esc(t)}</b><small>${esc(s)}</small></span><button data-cert="${i}">Save PNG</button></div>`).join('') || '<p class="muted">No certificates yet — complete a whole track (try a short one like a quiz track or “Calendars”) to earn your first.</p>') + '</div>', true);
    $('#modalBox').querySelectorAll('[data-cert]').forEach(b => (b.onclick = () => { const [t, s] = items[b.dataset.cert]; drawCert(t.replace(/^\p{Extended_Pictographic}\s*/u, ''), s).toBlob(blob => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'certificate-' + t.replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').toLowerCase() + '.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }); }));
  }
  const pathLessons = p => p.steps.reduce((s, t) => s + LESSONS.filter(l => l.track === t).length, 0);

  /* ======================= Bug Spotter game ======================= */
  const BUGS = [
    ['js', ['function average(nums) {', '  let total = 0;', '  for (let i = 0; i <= nums.length; i++) {', '    total += nums[i];', '  }', '  return total / nums.length;', '}'], 2, 'i <= nums.length reads one past the end (undefined → NaN). Use i < nums.length.'],
    ['js', ['const names = ["Ada", "Linus"];', 'names.forEach(n => {', '  if (n = "Ada") {', '    console.log("found Ada");', '  }', '});'], 2, '= assigns; it should be === to compare.'],
    ['js', ['async function load() {', '  const res = fetch("/api/data");', '  const data = await res.json();', '  return data;', '}'], 1, 'fetch returns a Promise — it needs await.'],
    ['js', ['const prices = [3, 20, 100];', 'prices.sort();', 'console.log(prices[0]); // expect 3'], 1, 'Default sort compares as strings: [100, 20, 3]. Use sort((a, b) => a - b).'],
    ['js', ['function greet(name) {', '  const message = "Hi " + name;', '}', 'console.log(greet("Ada"));'], 2, 'The function never returns message, so it logs undefined. (The bug is the missing return before the closing brace.)'],
    ['py', ['def is_even(n):', '    if n % 2 == 0:', '        return True', '    else:', '        return False', 'print(is_even("4"))'], 5, '"4" is a string; % on strings means formatting. Pass the number 4.'],
    ['py', ['total = 0', 'for i in range(1, 10):', '    total += i', 'print("1 to 10 adds up to", total)'], 1, 'range(1, 10) stops at 9. Use range(1, 11).'],
    ['py', ['scores = {"ada": 90}', 'name = input("Name? ")', 'print(scores[name])'], 2, 'A name that is not in the dict raises KeyError. Use scores.get(name, "unknown").'],
    ['py', ['items = [1, 2, 3, 4]', 'for x in items:', '    if x % 2 == 0:', '        items.remove(x)', 'print(items)'], 3, 'Removing from a list while looping over it skips items. Build a new list instead.'],
    ['py', ['def add_item(item, basket=[]):', '    basket.append(item)', '    return basket'], 0, 'The default [] is created once and shared between calls. Use basket=None.'],
  ];
  function bugGame() {
    const rounds = Math.max(3, Math.min(BUGS.length, +CFG.gameRounds || 10)), order = BUGS.map((_, i) => i).sort(() => Math.random() - 0.5).slice(0, rounds);
    let r = 0, score = 0;
    const next = () => {
      if (r >= rounds) return modal(`<h2 style="margin-top:0">🐛 ${score}/${rounds} bugs spotted</h2><p>${score === rounds ? 'Perfect eye! 🎯' : 'Reading code carefully is a skill — it gets faster with practice.'}</p><div class="row"><button class="primary" id="bugAgain">Play again</button></div>`);
      const [lang, lines, bad, why] = BUGS[order[r++]];
      modal(`<h2 style="margin-top:0">🐛 Bug Spotter <span class="info" style="font-size:13px">${lang === 'js' ? 'JavaScript' : 'Python'} · round ${r}/${rounds} · score ${score}</span></h2><p>Click the line with the bug.</p><div id="bugCode">${lines.map((l, i) => `<div class="bug-line" data-bl="${i}">${esc(l) || ' '}</div>`).join('')}</div><p id="bugWhy" class="info"></p><div class="row"><button id="bugNext" hidden class="primary">Next →</button></div>`, true);
      $('#bugCode').querySelectorAll('[data-bl]').forEach(el => (el.onclick = () => {
        if ($('#bugCode').dataset.done) return; $('#bugCode').dataset.done = 1;
        const ok = +el.dataset.bl === bad; if (ok) score++;
        el.classList.add(ok ? 'right' : 'wrong'); $('#bugCode').querySelector(`[data-bl="${bad}"]`).classList.add('right');
        $('#bugWhy').textContent = (ok ? '✔ ' : '✖ ') + why; $('#bugNext').hidden = false; $('#bugNext').onclick = next; $('#bugNext').focus();
      }));
    };
    next();
  }
  document.addEventListener('click', e => { if (e.target.id === 'bugAgain') bugGame(); });

  /* ======================= TODO highlighting ======================= */
  const decos = new WeakMap();
  function highlightTodos(e) {
    const m = e.getModel(); if (!m) return;
    const list = CFG.highlightTodos ? m.findMatches('\\b(TODO|FIXME|HACK|NOTE|XXX)\\b.*$', false, true, true, null, false).map(f => ({ range: f.range, options: { inlineClassName: 'todo-hl', linesDecorationsClassName: 'todo-gl', overviewRuler: { color: '#ffb627', position: 4 } } })) : [];
    decos.set(e, e.deltaDecorations(decos.get(e) || [], list));
  }
  let hooked = new WeakSet();
  const hookEditors = () => eds.forEach(e => { if (hooked.has(e)) return; hooked.add(e); let t; e.onDidChangeModelContent(() => { clearTimeout(t); t = setTimeout(() => highlightTodos(e), 300); }); e.onDidChangeModel(() => setTimeout(() => highlightTodos(e), 50)); highlightTodos(e); });

  /* ======================= study planner & markdown stats ======================= */
  function studyPlanner() {
    const per = Math.max(1, +CFG.studyLessonsPerDay || 5);
    const rows = LEARNING_PATHS.map(p => { const left = p.steps.reduce((s, t) => s + LESSONS.filter(l => l.track === t && !S.done.has(l.id)).length, 0), days = Math.ceil(left / per); return `<tr><td>${p.icon} ${esc(p.title)}</td><td>${left}</td><td>${left ? days + ' days' : '✔ done'}</td><td>${left ? new Date(Date.now() + days * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}</td></tr>`; }).join('');
    const all = LESSONS.filter(l => !S.done.has(l.id)).length;
    modal(`<h2 style="margin-top:0">🗓️ Study planner</h2><p>At <b>${per} lessons a day</b> (change in Settings → Learning), here is when you would finish each path. Everything: ${all} lessons left ≈ <b>${Math.ceil(all / per)} days</b>.</p><div style="overflow-x:auto"><table class="grid"><tr><th>Path</th><th>Lessons left</th><th>Time</th><th>Finish by</th></tr>${rows}</table></div><p class="info">Tip: a little every day beats a lot once a week — your streak and daily goal track it.</p>`, true);
  }
  function mdStats() {
    const el = statusEl('stMd', 'Words and reading time'); if (!el) return;
    const m = ed()?.getModel();
    if (!CFG.mdStatsInStatus || !m || m.getLanguageId() !== 'markdown') return (el.textContent = '');
    const words = (m.getValue().match(/[\p{L}\p{N}'’-]+/gu) || []).length;
    el.textContent = `📄 ${words.toLocaleString()} words · ${Math.max(1, Math.round(words / 230))} min read`;
  }

  /* ======================= wiring ======================= */
  const prevApply = applySettings;
  window.applySettings = () => { prevApply(); eds.forEach(highlightTodos); reviewStatus(); mdStats(); };
  const prevOpen = window.openFile;
  window.openFile = async (...a) => { const r = await prevOpen(...a); hookEditors(); mdStats(); return r; };
  setInterval(mdStats, 3000);
  const add = (name, key, fn) => { COMMANDS.push([name, key, fn]); if (key) { keymap.set(key, fn); KEYS.push([name, key]); } };
  add('Learn: Explain My Code', 'Ctrl+Alt+Shift+E', explainCode);
  add('Learn: Review Due Lessons', 'Ctrl+Alt+Shift+R', startReview);
  add('Learn: My Certificates', '', certificates);
  add('Learn: Game — Bug Spotter', '', bugGame);
  add('Learn: Study Planner', '', studyPlanner);
  add('Toggle TODO Highlighting', '', () => setCfg('highlightTodos', !CFG.highlightTodos));

  const prevReady = window.onForgeReady;
  window.onForgeReady = () => { prevReady?.(); hookEditors(); applySettings(); renderSettings(); certificateCheck(); };
})();
