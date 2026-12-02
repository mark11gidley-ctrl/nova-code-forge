// Nova Code Forge 12.0: the Smart Tutor (the most-voted feature).
//  1. Diagnosis: after a failed check it reads the expected/received values and your code and explains the likely cause.
//  2. Ask the tutor: searches the built-in guides, glossary, tips and hovers and answers in plain language, fully offline.
//  3. Optional AI answers: bring your own Anthropic API key; your question, code and failing tests are sent to that API only when you ask.
(() => {
  const NEW = [
    ['tutorAuto', 'Smart Tutor: explain failed checks automatically', 'bool', null, true, 'Learning'],
    ['aiEnabled', 'AI answers: allow “Ask AI” (needs your own API key; sends your question and code to the API when you ask)', 'bool', null, false, 'AI tutor'],
    ['aiApiKey', 'AI answers: Anthropic API key (stored only on this computer)', 'text', null, '', 'AI tutor'],
    ['aiModel', 'AI answers: model', 'text', null, 'claude-haiku-5-5', 'AI tutor'],
    ['aiBaseUrl', 'AI answers: API address', 'text', null, 'https://api.anthropic.com', 'AI tutor'],
    ['aiMaxTokens', 'AI answers: maximum answer length (tokens)', 'number', null, 700, 'AI tutor'],
  ];
  for (const [k, label, type, opts, def, cat] of NEW) { SETTINGS.push([k, label, type, opts]); DEF[k] = def; SETTING_CAT[k] = cat; }
  if (!SETTING_CATS.includes('AI tutor')) SETTING_CATS.push('AI tutor');
  CFG = { ...DEF, ...CFG };
  document.head.insertAdjacentHTML('beforeend', `<style>
    input[data-set="aiApiKey"] { -webkit-text-security: disc; }
    #tutorBox { border:1px solid var(--acc); border-radius:8px; padding:8px 10px; margin:8px 0; } #tutorBox h4 { margin:0 0 4px; } .tu-i { margin:6px 0; } .tu-i b { color:var(--acc); } .tu-i small { display:block; color:var(--dim); }
    .tu-ans { white-space:pre-wrap; overflow-wrap:anywhere; border-left:3px solid var(--acc); padding:4px 10px; margin:8px 0; } .tu-src { font-size:12px; color:var(--dim); }
  </style>`);
  const strip = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const jp = s => { try { return JSON.parse(s); } catch { return s; } };
  const modal = (html, wide) => { $('#modal').style.display = 'flex'; const box = $('#modalBox'); box.className = 'box' + (wide ? ' wide' : ''); box.innerHTML = html + '<div class="row" style="padding:12px 0 0"><button id="btnModalClose">Close (Esc)</button></div>'; box.scrollTop = 0; return box; };
  const isPy = L => L?.lang === 'python';
  const aiReady = () => IS_DESK && CFG.aiEnabled && String(CFG.aiApiKey || '').trim().length > 10;

  /* ---------------- 1. diagnosis ---------------- */
  function readFails() {
    return [...document.querySelectorAll('#lResults .result.fail')].map(el => {
      const t = el.textContent.replace(/^✖\s*/, ''), m = t.match(/^([\s\S]*?)\n\s*expected ([\s\S]*?)\n\s*got\s+([\s\S]*)$/);
      if (!m) return { error: t.trim() };
      const got = jp(m[3].trim());
      // a runtime error inside one check is reported as its text: treat it as an error, not as a wrong value
      if (typeof got === 'string' && /^(\w*Error|Exception|Maximum call stack|RecursionError|Timed out|Traceback)/.test(got)) return { call: m[1].trim(), error: got };
      return { call: m[1].trim(), want: jp(m[2].trim()), got };
    });
  }
  const passedCount = () => document.querySelectorAll('#lResults .result.pass').length;
  const isNil = v => v === null || v === undefined || v === 'undefined' || v === 'None';
  const same = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());

  function diagnose(L, code, fails) {
    const out = [], add = (title, why, tryIt) => { if (!out.some(o => o.title === title)) out.push({ title, why, tryIt }); };
    const fn = (L.tests?.[0]?.call || '').match(/^(\w+)\(/)?.[1] || L.title, py = isPy(L), errs = fails.filter(f => f.error), res = fails.filter(f => !f.error);
    for (const { error: e } of errs) {
      let m;
      if (/Timed out|timeout|infinite loop/i.test(e)) add('A loop never finishes', 'Your code ran too long, so the checker stopped it.', 'Find every loop. Does the variable in its condition change inside the loop? A while loop needs something that eventually makes the condition false.');
      else if (/Maximum call stack|RecursionError/i.test(e)) add('The recursion never stops', 'A function calling itself needs a base case, a situation where it returns without calling itself.', 'Write the base case first (empty list? n is 0 or 1?) and check every recursive call moves towards it.');
      else if ((m = e.match(/ReferenceError: (\w+) is not defined|NameError: name '(\w+)' is not defined/))) { const n = m[1] || m[2]; add(n === fn ? `The function “${n}” was not found` : `“${n}” is not defined`, n === fn ? 'The checker looks for a function with exactly this name.' : 'You used a name that does not exist at that point.', n === fn ? `Make sure you wrote ${py ? 'def' : 'function'} ${fn}( … ) with the exact spelling and capitals.` : `Check the spelling of “${n}” and that you created it (with ${py ? 'an assignment' : 'let / const'}) before using it.`); }
      else if (/is not a function|not callable/i.test(e)) add('Calling something that is not a function', 'A name that holds a value (not a function) was followed by ( ).', 'Check you did not reuse a function name for a variable, and that you used the right method name.');
      else if (/Cannot read prop|of undefined|of null|NoneType/i.test(e)) add('Using a value that does not exist', 'You asked for something inside undefined / None, often an index past the end, a missing key or a missing return.', 'Print the value just before the line that crashes. Is the list long enough? Did a function return nothing?');
      else if (/SyntaxError|IndentationError|invalid syntax|Unexpected/i.test(e)) add('A syntax error', 'The code is not valid ' + (py ? 'Python' : 'JavaScript') + ' yet, so it cannot run at all.', py ? 'Check colons after if / for / def, matching brackets and quotes, and that indentation uses 4 spaces consistently.' : 'Check matching brackets { } ( ) [ ] and quotes, and that each statement is complete. The mistake is often on the line before the reported one.');
      else if (/IndexError|out of range/i.test(e)) add('An index is past the end', 'A list of length n has indexes 0 to n−1.', 'Check your loop bounds and use len(x) − 1 (or -1) for the last item.');
      else if (/KeyError/i.test(e)) add('A missing dictionary key', 'You looked up a key that is not in the dictionary.', 'Use d.get(key, default) or check “key in d” first.');
      else if (/TypeError.*(concatenate|unsupported operand|must be str)/i.test(e)) add('Mixing text and numbers', 'Python will not add or join a number and a string.', 'Convert with int() / str() so both sides are the same type.');
      else if (/ZeroDivision/i.test(e)) add('Dividing by zero', 'Some input makes the divisor 0.', 'Add a check for the zero case before you divide.');
    }
    if (res.length) {
      const gots = res.map(r => r.got), wants = res.map(r => r.want);
      if (gots.every(isNil) && !wants.every(isNil)) add('Your function gives nothing back', py ? 'It returns None.' : 'It returns undefined.', 'Make sure the answer is passed out with ' + (py ? 'return' : 'return') + ', and that every path through the function reaches a return.');
      else if (!/\breturn\b/.test(code) && !/=>\s*[^{]/.test(code)) add('There is no return statement', 'A function only hands a value back if it returns it.', 'Add return <your answer> at the end of the function.');
      if (res.every(r => typeof r.want === 'number' && typeof r.got === 'string' && !isNil(r.got))) add('You are getting text, not a number', 'Strings that look like numbers are still text, and + joins text.', py ? 'Convert with int(…) or float(…).' : 'Convert with Number(…) before adding.');
      if (res.every(r => typeof r.want === 'number' && typeof r.got === 'number' && Math.abs(r.got - r.want) === 1)) add('Off by one', 'Every wrong answer is exactly 1 away from the expected one.', 'Check loop bounds (< vs <=, range(1, n) stops before n), starting values (0 or 1) and the last index (length − 1).');
      if (res.every(r => typeof r.want === 'number' && typeof r.got === 'number' && r.got < r.want) && /for\s*\(.*<\s*\w+|range\(\s*\w+\s*(,\s*\w+)?\s*\)/.test(code)) add('The loop may stop one step early', 'Your totals are too small, and your loop uses a “less than” bound.', 'Does the loop reach the last value? Try <= (JavaScript) or add 1 to the end of range(…) in Python.');
      if (res.every(r => typeof r.want === 'boolean' && typeof r.got === 'boolean' && r.got !== r.want) && res.length > 1) add('The condition looks inverted', 'Every true/false answer is the opposite of what is expected.', 'Re-read the task: should it be true when your condition is true, or false? Check ! / not and the comparison direction.');
      if (res.some(r => typeof r.want === 'boolean' && typeof r.got === 'boolean' && r.got !== r.want) && res.length === 1 && passedCount()) add('A boundary case', 'It is right for most inputs but wrong at an edge value.', 'Look at the failing input: is it exactly on the boundary? Check > vs >=, and < vs <=.');
      if (res.every(r => Array.isArray(r.want) && Array.isArray(r.got) && r.want.length === r.got.length && same(r.want, r.got))) add('Right items, wrong order', 'The result has the correct values but not in the expected order.', 'Check any sorting (numbers need a comparison function in JavaScript), the direction (ascending vs descending), and tie-breaking.');
      if (res.every(r => Array.isArray(r.want) && Array.isArray(r.got) && r.got.length === r.want.length - 1)) add('One item is missing', 'Your result is always one shorter than expected.', 'Check the end of your loop (does it reach the last item?) and any slice / range end value.');
      if (res.every(r => Array.isArray(r.want) && Array.isArray(r.got) && r.got.length === r.want.length + 1)) add('One item too many', 'Your result is always one longer than expected.', 'Check the start or end of your loop and whether you add an extra item before or after it.');
      if (res.every(r => typeof r.want === 'string' && typeof r.got === 'string' && r.want.toLowerCase() === r.got.toLowerCase() && r.want !== r.got)) add('Capital letters differ', 'The text is right but upper/lower case does not match.', py ? 'Use .lower() / .upper() / .title() as the task says.' : 'Use .toLowerCase() / .toUpperCase() as the task says.');
      if (res.every(r => typeof r.want === 'string' && typeof r.got === 'string' && r.want.trim().replace(/\s+/g, ' ') === r.got.trim().replace(/\s+/g, ' ') && r.want !== r.got)) add('Spaces differ', 'The words are right but spaces (leading, trailing or repeated) do not match.', 'Compare with the expected text character by character; trim or join with a single space.');
      if (res.every(r => typeof r.want === 'number' && typeof r.got === 'number' && Number.isInteger(r.want) && !Number.isInteger(r.got))) add('A decimal where a whole number is expected', 'Division gives decimals.', py ? 'Use // for whole-number division or round(…).' : 'Wrap in Math.floor / Math.round / Math.trunc as the task needs.');
      if (passedCount() && res.length) add('Works for some inputs, not others', `${passedCount()} check${passedCount() === 1 ? '' : 's'} pass, so the idea is probably right.`, 'Compare the failing input with the passing ones: empty list? zero? one item? duplicates? negative numbers? Walk through it by hand.');
    }
    if (!out.length && fails.length) { const f = fails[0]; add('Trace the first failing check by hand', f.call ? `For ${f.call} the task expects ${JSON.stringify(f.want)} but your code gives ${JSON.stringify(f.got)}.` : 'Something went wrong while running your code.', 'Write the input on paper and do exactly what your code does, line by line, until the result differs from what you expect. 🐞 The debugger (F6) does this for you.'); }
    return out.slice(0, 3);
  }

  function showDiagnosis() {
    const L = S.lesson; if (!L || L.guide) return;
    $('#tutorBox')?.remove();
    const fails = readFails(); if (!fails.length) return;
    const f = S.files.get(lessonPath(L)), code = f?.model?.getValue() || '', items = diagnose(L, code, fails);
    const box = document.createElement('div'); box.id = 'tutorBox';
    box.innerHTML = `<h4>🤖 Tutor: what might be wrong</h4>${items.map(i => `<div class="tu-i"><b>${esc(i.title)}</b> — ${esc(i.why)}<small>Try: ${esc(i.tryIt)}</small></div>`).join('')}<div class="row"><button id="tuAsk">💬 Ask the tutor</button>${aiReady() ? '<button id="tuAi">✨ Ask AI about this</button>' : ''}</div>`;
    $('#lResults').insertAdjacentElement('afterend', box);
  }
  const prevCheck = checkLesson;
  window.checkLesson = async () => { $('#tutorBox')?.remove(); await prevCheck(); if (CFG.tutorAuto) showDiagnosis(); };
  const prevOpen = openLesson;
  window.openLesson = id => { prevOpen(id); $('#tutorBox')?.remove(); const L = S.lesson; if (L && !L.guide) $('#lTools')?.insertAdjacentHTML('beforeend', '<button id="tuAsk" title="Ask the offline tutor, or the AI if you set one up">🤖 Ask the tutor</button>'); };

  /* ---------------- 2. ask the tutor (offline retrieval) ---------------- */
  const STOP = new Set('the and for are but not you your with this that what how why does can use when from into have has was were will would should could about there their them then than too very just like some any all out get got make way'.split(' '));
  let INDEX = null;
  function buildIndex() {
    const idx = [];
    for (const [t, d] of GLOSSARY) idx.push({ kind: 'Glossary', title: t, text: d, act: null });
    for (const g of GUIDES) { const text = strip(g.html); idx.push({ kind: 'Guide', title: g.title, text, act: 'Guide: ' + g.title }); }
    for (const [track, tip] of Object.entries(window.PRACTICE_TIPS || {})) { idx.push({ kind: 'Tip', title: track, text: strip(tip.js) + ' ' + strip(tip.py), act: null }); }
    for (const [lang, d] of Object.entries(window.LEARN_HOVERS || {})) for (const [w, t] of Object.entries(d)) idx.push({ kind: lang === 'python' ? 'Python' : 'JavaScript', title: w, text: t, act: null });
    for (const t of FORGE_TOOLS) idx.push({ kind: 'Tool', title: t.name, text: t.desc, act: 'Tool: ' + t.name });
    return idx;
  }
  function search(q) {
    INDEX ||= buildIndex();
    const toks = q.toLowerCase().replace(/[^a-z0-9+#.\s]/g, ' ').split(/\s+/).filter(w => w.length > 1 && !STOP.has(w));
    if (!toks.length) return [];
    return INDEX.map(it => {
      const title = it.title.toLowerCase(), text = it.text.toLowerCase(); let s = 0;
      for (const w of toks) { if (title === w) s += 12; else if (title.includes(w)) s += 5; const m = text.split(w).length - 1; s += Math.min(m, 4); }
      return [s, it];
    }).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 4).map(([, it]) => {
      const sentences = it.text.split(/(?<=[.!?])\s+/), best = sentences.map(s => [toks.filter(w => s.toLowerCase().includes(w)).length, s]).sort((a, b) => b[0] - a[0])[0]?.[1] || it.text;
      return { ...it, snippet: best.length > 280 ? best.slice(0, 277) + '…' : best };
    });
  }
  function askTutor(prefill = '') {
    modal(`<h2 style="margin-top:0">🤖 Ask the tutor</h2><p class="info">Type a question in your own words — “what is recursion”, “why is my loop off by one”, “how do I sort numbers”. Answers come from the built-in guides, tips and glossary, and work offline.</p>
      <div class="row"><input id="tuQ" style="flex:1" placeholder="Ask anything about coding…" value="${esc(prefill)}"><button class="primary" id="tuGo">Ask</button>${aiReady() ? '<button id="tuAi2">✨ Ask AI</button>' : ''}</div><div id="tuOut"></div>${!aiReady() && IS_DESK ? '<p class="info">Want AI-written answers? Turn them on in Settings → AI tutor with your own API key.</p>' : ''}`, true);
    const run = () => {
      const q = $('#tuQ').value.trim(); if (!q) return;
      const r = search(q);
      $('#tuOut').innerHTML = r.length ? r.map((x, i) => `<div class="tu-ans"><b>${esc(x.title)}</b> <span class="tu-src">${x.kind}</span><br>${esc(x.snippet)}${x.act ? `<br><button data-tuopen="${esc(x.act)}">Open ${x.kind.toLowerCase()}</button>` : ''}</div>`).join('') : '<p class="muted">I could not find that in the guides. Try different words, or use “Ask AI”.</p>';
    };
    $('#tuGo').onclick = run; $('#tuQ').onkeydown = e => { if (e.key === 'Enter') run(); }; $('#tuQ').focus(); if (prefill) run();
  }

  /* ---------------- 3. optional AI answers (bring your own key) ---------------- */
  function context(L) {
    if (!L || L.guide) return '';
    const f = S.files.get(lessonPath(L)), code = f?.model?.getValue() || L.starter, fails = readFails().slice(0, 3);
    return `Lesson: ${L.title} (${isPy(L) ? 'Python' : 'JavaScript'})\nTask: ${strip(L.body).slice(-600)}\n\nLearner's code:\n${code.slice(0, 3000)}\n\n` + (fails.length ? 'Failing checks:\n' + fails.map(x => x.error ? `- error: ${x.error}` : `- ${x.call}: expected ${JSON.stringify(x.want)}, got ${JSON.stringify(x.got)}`).join('\n') : '');
  }
  async function callAI(question, ctx) {
    const key = String(CFG.aiApiKey || '').trim(), base = String(CFG.aiBaseUrl || 'https://api.anthropic.com').replace(/\/+$/, '');
    const body = { model: CFG.aiModel || 'claude-haiku-5-5', max_tokens: Math.max(100, Math.min(4000, +CFG.aiMaxTokens || 700)),
      system: 'You are a patient programming tutor inside a code editor for learners. Explain simply and kindly. Give hints and explain the idea first; do not write the full solution unless the learner explicitly asks for it. Keep answers under 200 words and use short code snippets only when they help.',
      messages: [{ role: 'user', content: (ctx ? ctx + '\n\n' : '') + 'Question: ' + question }] };
    const r = await D.http({ url: base + '/v1/messages', method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' }, body: JSON.stringify(body), timeout: 60000 });
    if (r.error) throw new Error(r.error);
    let j; try { j = JSON.parse(r.body); } catch { throw new Error('Unexpected reply from the API (HTTP ' + r.status + ').'); }
    if (r.status !== 200) throw new Error(j?.error?.message || 'The API answered HTTP ' + r.status + '.');
    return (j.content || []).filter(c => c.type === 'text').map(c => c.text).join('\n').trim() || '(empty answer)';
  }
  async function askAI(question, target) {
    if (!aiReady()) return toast('Turn on AI answers and add your API key in Settings → AI tutor first.');
    if (!store.get('fc.aiConsent', false)) {
      if (!confirm('Ask AI sends your question, your lesson code and any failing checks to ' + (CFG.aiBaseUrl || 'the API') + ' using YOUR API key. Nothing is sent until you press an Ask AI button. Continue?')) return;
      store.set('fc.aiConsent', true);
    }
    target.innerHTML = '<p class="info">Thinking…</p>';
    try { const a = await callAI(question, context(S.lesson)); target.innerHTML = `<div class="tu-ans">${esc(a)}</div><div class="tu-src">AI-written: it can be wrong, so check it.</div>`; }
    catch (e) { target.innerHTML = `<p class="info">✖ ${esc(e.message)}</p>`; }
  }

  document.addEventListener('click', e => {
    const t = e.target;
    if (t.id === 'tuAsk') return askTutor();
    if (t.id === 'tuAi') { let o = $('#tuAiOut'); if (!o) { o = document.createElement('div'); o.id = 'tuAiOut'; $('#tutorBox').append(o); } return askAI('Why are my checks failing, and what should I try next? Give hints, not the full answer.', o); }
    if (t.id === 'tuAi2') return askAI($('#tuQ').value.trim() || 'Explain this lesson to me.', $('#tuOut'));
    if (t.dataset?.tuopen) { const c = COMMANDS.find(x => x[0] === t.dataset.tuopen); if (c) { $('#modal').style.display = 'none'; c[2](); } }
  });

  const add = (name, key, fn) => { COMMANDS.push([name, key, fn]); if (key) { keymap.set(key, fn); KEYS.push([name, key]); } };
  add('Tutor: Ask a Question…', 'Ctrl+Alt+Shift+H', () => askTutor());
  add('Tutor: Why Did My Check Fail?', '', () => { showDiagnosis(); if (!$('#tutorBox')) toast('Run the checks (F5) on a lesson first — if something fails, the tutor will explain.'); });
  add('Tutor: Ask AI About This Lesson', '', () => { if (!aiReady()) return toast('Set up AI answers in Settings → AI tutor first.'); askTutor(); });
  window.tutorReadFails = readFails; window.tutorDiagnose = diagnose; window.tutorSearch = search; window.tutorCallAI = callAI; // for testing

  const prevReady = window.onForgeReady;
  window.onForgeReady = () => { prevReady?.(); renderSettings(); };
})();
