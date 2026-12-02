// Nova Code Forge 9.0: Today's Plan, Search Everything, Skill Map, Snippet Library, study-notes export.
(() => {
  const NEW = [
    ['todayPlanSize', 'Today’s Plan: number of lessons', 'number', null, 3, 'Learning'],
    ['searchEverythingLimit', 'Search Everything: results per group', 'number', null, 8, 'Appearance'],
    ['planOnStartup', 'Show Today’s Plan when the app starts', 'bool', null, false, 'Learning'],
  ];
  for (const [k, label, type, opts, def, cat] of NEW) { SETTINGS.push([k, label, type, opts]); DEF[k] = def; SETTING_CAT[k] = cat; }
  CFG = { ...DEF, ...CFG };
  document.head.insertAdjacentHTML('beforeend', `<style>
    .sx-h { margin:10px 0 4px; font-size:12px; color:var(--dim); text-transform:uppercase; } .skill { display:grid; grid-template-columns:150px minmax(0,1fr) 90px; gap:8px; align-items:center; margin:5px 0; font-size:13px; }
    .sn-code { margin:4px 0 0; max-height:120px; overflow:auto; font-size:12px; }
  </style>`);
  const modal = (html, wide) => { $('#modal').style.display = 'flex'; const box = $('#modalBox'); box.className = 'box' + (wide ? ' wide' : ''); box.innerHTML = html + '<div class="row" style="padding:12px 0 0"><button id="btnModalClose">Close (Esc)</button></div>'; box.scrollTop = 0; return box; };
  const closeModal = () => ($('#modal').style.display = 'none');
  const runCmd = name => { const c = COMMANDS.find(x => x[0] === name); if (c) { closeModal(); c[2](); } };
  const openInEditor = (text, ext) => {
    let n = 1; while (S.files.has(`Untitled-${n}.${ext}`)) n++;
    const p = `Untitled-${n}.${ext}`, sc = store.get('fc.scratch', DEFAULT_SCRATCH); sc[p] = text; store.set('fc.scratch', sc);
    S.files.set(p, { src: 'scratch' }); renderTree(); closeModal(); window.openFile(p);
  };

  /* ---------- Today's Plan ---------- */
  function todayPlan() {
    const n = Math.max(1, Math.min(10, +CFG.todayPlanSize || 3)), items = [], used = new Set();
    const push = (L, why) => { if (L && !used.has(L.id) && items.length < n) { used.add(L.id); items.push([L, why]); } };
    const rev = store.get('fc.reviews', {}), t = new Date().toLocaleDateString('en-CA');
    for (const id of Object.keys(rev).filter(i => rev[i].due <= t)) push(LESSONS.find(l => l.id === id), '🔁 due for review');
    const cur = S.lesson?.track || [...S.done].map(i => LESSONS.find(l => l.id === i)?.track).filter(Boolean).pop();
    if (cur) for (const L of LESSONS.filter(l => l.track === cur && !S.done.has(l.id)).slice(0, 2)) push(L, '➡ next in ' + cur);
    const open = LESSONS.filter(l => !l.guide && !S.done.has(l.id));
    while (items.length < n && open.length) push(open.splice(Math.floor(Math.random() * open.length), 1)[0], '🎲 something new');
    const st = JSON.parse(localStorage.getItem('fc.activity') || '{}')[t] || 0;
    modal(`<h2 style="margin-top:0">📅 Today’s plan</h2><p>You have solved <b>${st}</b> lesson${st === 1 ? '' : 's'} today (goal ${+CFG.dailyGoal || 3}).</p>` +
      (items.map(([L, why]) => `<div class="card" data-golesson="${L.id}"><b>${esc(L.title)}</b><small>${esc(L.track)} · ${why}</small></div>`).join('') || '<p class="muted">Everything is done — nice! Try a timed challenge or a game.</p>'), true);
  }

  /* ---------- Search Everything ---------- */
  function searchAll() {
    modal('<h2 style="margin-top:0">🔎 Search everything</h2><input id="sxQ" placeholder="Lessons, guides, tools, commands, glossary…" style="width:100%"><div id="sxOut"></div>', true);
    const draw = () => {
      const q = $('#sxQ').value.trim().toLowerCase().split(/\s+/).filter(Boolean), lim = Math.max(3, +CFG.searchEverythingLimit || 8);
      if (!q.length) return ($('#sxOut').innerHTML = '<p class="muted">Start typing…</p>');
      const m = s => q.every(w => s.toLowerCase().includes(w)), g = (title, rows) => rows.length ? `<div class="sx-h">${title}</div>` + rows.join('') : '';
      const card = (attr, t, s) => `<div class="card" ${attr}><b>${esc(t)}</b>${s ? `<small>${esc(s)}</small>` : ''}</div>`;
      $('#sxOut').innerHTML =
        g('Lessons', LESSONS.filter(l => m(l.title + ' ' + l.track)).slice(0, lim).map(l => card(`data-golesson="${l.id}"`, l.title, l.track))) +
        g('Guides', GUIDES.filter(x => m(x.title + ' ' + x.html.replace(/<[^>]+>/g, ' '))).slice(0, lim).map(x => card(`data-sx="Guide: ${esc(x.title)}"`, x.title, x.cat))) +
        g('Tools', FORGE_TOOLS.filter(x => m(x.name + ' ' + x.desc)).slice(0, lim).map(x => card(`data-sx="Tool: ${esc(x.name)}"`, x.name, x.desc))) +
        g('Commands', COMMANDS.filter(c => m(c[0])).slice(0, lim).map(c => card(`data-sx="${esc(c[0])}"`, c[0], c[1]))) +
        g('Glossary', GLOSSARY.filter(([t, d]) => m(t + ' ' + d)).slice(0, lim).map(([t, d]) => card('', t, d))) || '<p class="muted">No match.</p>';
    };
    $('#sxQ').oninput = draw; draw(); $('#sxQ').focus();
  }

  /* ---------- Skill Map ---------- */
  const TOPICS = [['Strings & text', /string|text|word|regex|encoding|parsing|formatting|cipher/i], ['Arrays & lists', /array|list|sequence|matri|pointer|window|prefix|interval/i], ['Maths & numbers', /math|number|geometry|statistic|finance|science|bit|combinator|date|calendar/i], ['Sorting & searching', /sort|search|binary|heap|greedy/i], ['Recursion & backtracking', /recurs|backtrack|dynamic/i], ['Trees, graphs, queues', /tree|graph|stack|queue|linked|grid|hash|set/i], ['Data & JSON', /object|json|data|map|validation|csv|sql/i], ['Languages & foundations', /foundation|core|python|modern|problem|developer/i], ['Games & real life', /game|puzzle|simulation|real|utilit|everyday/i]];
  function skillMap() {
    const rows = TOPICS.map(([name, re]) => { const ls = LESSONS.filter(l => !l.guide && re.test(l.track.replace(/^(JS|Python) Practice · /, ''))), d = ls.filter(l => S.done.has(l.id)).length; return [name, d, ls.length]; });
    modal('<h2 style="margin-top:0">🕸️ Skill map</h2><p class="info">How much of each topic you have solved. Tracks can count in more than one topic.</p>' + rows.map(([n, d, t]) => `<div class="skill"><span>${esc(n)}</span><div class="pbar"><i style="width:${t ? (100 * d / t).toFixed(1) : 0}%"></i></div><span class="info">${d}/${t}</span></div>`).join('') +
      `<p>Your weakest area: <b>${esc([...rows].filter(r => r[2]).sort((a, b) => a[1] / a[2] - b[1] / b[2])[0]?.[0] || '—')}</b>. Press <b>Today’s Plan</b> or a Learning Path to work on it.</p>`, true);
  }

  /* ---------- Snippet Library ---------- */
  const SNIPS = [
    ['js', 'Debounce a function', 'const debounce = (fn, ms = 300) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };'],
    ['js', 'Fetch JSON with error handling', 'async function getJson(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error("HTTP " + res.status);\n  return res.json();\n}'],
    ['js', 'Sleep / delay', 'const sleep = ms => new Promise(r => setTimeout(r, ms));'],
    ['js', 'Group array items by key', 'const groupBy = (items, key) => items.reduce((o, x) => ((o[x[key]] ||= []).push(x), o), {});'],
    ['js', 'Unique values', 'const unique = a => [...new Set(a)];'],
    ['js', 'Deep clone', 'const clone = x => structuredClone(x);'],
    ['js', 'Random integer in range', 'const randInt = (lo, hi) => Math.floor(Math.random() * (hi - lo + 1)) + lo;'],
    ['js', 'Click handler with event delegation', 'document.addEventListener("click", e => {\n  const btn = e.target.closest("[data-action]");\n  if (!btn) return;\n  console.log(btn.dataset.action);\n});'],
    ['js', 'Read and write localStorage JSON', 'const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };\nconst save = (k, v) => localStorage.setItem(k, JSON.stringify(v));'],
    ['js', 'Class with private field', 'class Counter {\n  #n = 0;\n  inc() { return ++this.#n; }\n  get value() { return this.#n; }\n}'],
    ['js', 'Promise.all with timeout', 'const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);'],
    ['js', 'Format a number as currency', 'new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(1234.5);'],
    ['py', 'Read a file line by line', 'with open("data.txt", encoding="utf-8") as f:\n    for line in f:\n        print(line.rstrip())'],
    ['py', 'Count items', 'from collections import Counter\ncounts = Counter(items)\nprint(counts.most_common(3))'],
    ['py', 'Group items by key', 'from collections import defaultdict\ngroups = defaultdict(list)\nfor x in items:\n    groups[x["kind"]].append(x)'],
    ['py', 'Command-line arguments', 'import argparse\np = argparse.ArgumentParser()\np.add_argument("name")\np.add_argument("-v", "--verbose", action="store_true")\nargs = p.parse_args()'],
    ['py', 'Read and write JSON', 'import json\ndata = json.load(open("in.json", encoding="utf-8"))\njson.dump(data, open("out.json", "w", encoding="utf-8"), indent=2)'],
    ['py', 'Class with dataclass', 'from dataclasses import dataclass\n\n@dataclass\nclass Point:\n    x: float\n    y: float'],
    ['py', 'Timing a function', 'import time\nstart = time.perf_counter()\n# ... work ...\nprint(f"{time.perf_counter() - start:.3f}s")'],
    ['py', 'Main guard', 'def main():\n    pass\n\nif __name__ == "__main__":\n    main()'],
    ['py', 'Retry with backoff', 'import time\nfor attempt in range(5):\n    try:\n        result = do_work()\n        break\n    except Exception as e:\n        time.sleep(2 ** attempt)'],
    ['html', 'Responsive page skeleton', '<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Page</title>\n</head>\n<body>\n  <main></main>\n</body>\n</html>'],
    ['css', 'Centre anything', '.center { display: grid; place-items: center; min-height: 100vh; }'],
    ['css', 'Responsive card grid', '.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1rem; }'],
    ['sql', 'Top N per group', 'SELECT * FROM (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) AS rn\n  FROM employees\n) WHERE rn <= 3;'],
  ];
  const LANG_KEY = { javascript: 'js', typescript: 'js', python: 'py', html: 'html', css: 'css', sql: 'sql' };
  function snippetLibrary() {
    const cur = LANG_KEY[ed().getModel()?.getLanguageId()] || '';
    modal(`<h2 style="margin-top:0">📚 Snippet library</h2><div class="row"><select id="snLang"><option value="">All languages</option><option value="js">JavaScript</option><option value="py">Python</option><option value="html">HTML</option><option value="css">CSS</option><option value="sql">SQL</option></select><input id="snQ" placeholder="Filter…" style="flex:1"></div><p class="info">Click a snippet to insert it at the cursor.</p><div id="snOut"></div>`, true);
    $('#snLang').value = cur;
    const draw = () => { const q = $('#snQ').value.toLowerCase(), l = $('#snLang').value; $('#snOut').innerHTML = SNIPS.map((s, i) => [s, i]).filter(([s]) => (!l || s[0] === l) && s[1].toLowerCase().includes(q)).map(([s, i]) => `<div class="card" data-snip="${i}"><b>${esc(s[1])}</b> <span class="tag">${s[0]}</span><pre class="sn-code">${esc(s[2])}</pre></div>`).join('') || '<p class="muted">No snippets match.</p>'; };
    $('#snLang').onchange = draw; $('#snQ').oninput = draw; draw();
  }

  /* ---------- export study notes ---------- */
  function exportNotes() {
    const notes = [];
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!k.startsWith('fc.note.')) continue; let v = ''; try { v = JSON.parse(localStorage.getItem(k)); } catch { continue; } if (String(v).trim()) { const id = k.slice(8), L = LESSONS.find(l => l.id === id); notes.push([L?.track || '', L?.title || id, String(v)]); } }
    if (!notes.length) return toast('No lesson notes yet — write some in the “My notes” box under a lesson.');
    notes.sort((a, b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]));
    openInEditor(`# My study notes\n\n${notes.length} note${notes.length === 1 ? '' : 's'}, exported ${new Date().toLocaleDateString('en-GB')}.\n\n` + notes.map(([t, title, v]) => `## ${title}\n*${t}*\n\n${v.trim()}\n`).join('\n'), 'md');
    toast('📝 Study notes opened as Markdown — save them with Ctrl+S.');
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-sx],[data-snip]'); if (!t) return;
    if (t.dataset.sx) return runCmd(t.dataset.sx);
    const e2 = ed(), s = SNIPS[+t.dataset.snip];
    if (!e2.getModel()) { openInEditor(s[2] + '\n', { js: 'js', py: 'py', html: 'html', css: 'css', sql: 'sql' }[s[0]]); return; }
    closeModal(); e2.executeEdits('snippet-library', e2.getSelections().map(range => ({ range, text: s[2], forceMoveMarkers: true }))); e2.focus();
  });

  const add = (name, key, fn) => { COMMANDS.push([name, key, fn]); if (key) { keymap.set(key, fn); KEYS.push([name, key]); } };
  add('Learn: Today’s Plan', 'Ctrl+Alt+Shift+T', todayPlan);
  add('Search Everything', 'Ctrl+Alt+Shift+S', searchAll);
  add('Learn: Skill Map', '', skillMap);
  add('Snippet Library…', 'Ctrl+Alt+Shift+L', snippetLibrary);
  add('Learn: Export Study Notes (Markdown)', '', exportNotes);

  const prevReady = window.onForgeReady;
  window.onForgeReady = () => { prevReady?.(); renderSettings(); if (CFG.planOnStartup) setTimeout(todayPlan, 2500); };
})();
