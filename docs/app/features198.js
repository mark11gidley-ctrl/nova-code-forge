/* ===================== Nova Code Forge 19.8: everyday tools, study goals, reports, quality of life ===================== */
(() => {
  const ls = localStorage, rd = (k, d) => { try { return JSON.parse(ls.getItem(k)) ?? d; } catch { return d; } };
  const day = (d = new Date()) => d.toLocaleDateString('en-CA');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const add = (n, f) => COMMANDS.push([n, '', f]);
  const copy = async t => { try { await navigator.clipboard.writeText(t); toast('📋 Copied', 1800); } catch { toast('Select the text and copy it by hand.', 3500); } };

  /* ---------- tiny modal helper ---------- */
  function box(title, html) {
    $('#modal').style.display = 'flex'; const b = $('#modalBox'); b.className = 'box wide';
    b.innerHTML = '<h2 style="margin-top:0">' + title + '</h2>' + html + '<div class="row" style="padding-top:10px"><button id="x198">Close</button></div>';
    $('#x198').onclick = () => { $('#modal').style.display = 'none'; };
    return b;
  }
  const field = (id, label, extra = '') => '<label class="info" for="' + id + '">' + label + '</label><br>' + extra;
  const out = (id) => '<pre id="' + id + '" style="white-space:pre-wrap;max-height:34vh;overflow:auto"></pre>';

  /* ---------- scratchpad ---------- */
  add('Tools: Scratchpad (notes that survive restarts)', () => {
    const b = box('🗒️ Scratchpad', '<p class="info">Saved on this device as you type. Handy for snippets, to-dos and error messages.</p><textarea id="sp198" rows="14" style="width:100%;font-family:monospace"></textarea><div class="row"><button id="spc">📋 Copy all</button><button id="spx">🗑 Clear</button></div>');
    const t = $('#sp198'); t.value = ls.getItem('fc.scratch198') || ''; t.oninput = () => ls.setItem('fc.scratch198', t.value);
    $('#spc').onclick = () => copy(t.value); $('#spx').onclick = () => { if (!t.value || confirm('Clear the scratchpad?')) { t.value = ''; ls.setItem('fc.scratch198', ''); } };
    t.focus();
  });

  /* ---------- unit converter ---------- */
  const UNITS = {
    Length: { m: 1, km: 1000, cm: .01, mm: .001, mi: 1609.344, yd: .9144, ft: .3048, in: .0254 },
    Mass: { kg: 1, g: .001, mg: 1e-6, lb: .45359237, oz: .028349523125, t: 1000 },
    Time: { s: 1, ms: .001, min: 60, h: 3600, day: 86400, week: 604800 },
    Data: { B: 1, KB: 1000, MB: 1e6, GB: 1e9, TB: 1e12, KiB: 1024, MiB: 1048576, GiB: 1073741824 },
    Speed: { 'm/s': 1, 'km/h': 1 / 3.6, mph: .44704, knot: .514444444 },
    Temperature: { C: 1, F: 1, K: 1 }
  };
  function conv(cat, v, f, t) {
    if (cat === 'Temperature') { const c = f === 'C' ? v : f === 'F' ? (v - 32) * 5 / 9 : v - 273.15; return t === 'C' ? c : t === 'F' ? c * 9 / 5 + 32 : c + 273.15; }
    return v * UNITS[cat][f] / UNITS[cat][t];
  }
  add('Tools: Unit Converter', () => {
    const opts = o => Object.keys(o).map(k => '<option>' + k + '</option>').join('');
    box('📏 Unit converter', '<div class="row"><select id="uc1">' + Object.keys(UNITS).map(k => '<option>' + k + '</option>').join('') + '</select><input id="uc2" type="number" value="1" step="any" style="width:120px"><select id="uc3"></select><span>→</span><select id="uc4"></select></div>' + out('uc5'));
    const fill = () => { const o = UNITS[$('#uc1').value], h = opts(o); $('#uc3').innerHTML = h; $('#uc4').innerHTML = h; $('#uc4').selectedIndex = Math.min(1, Object.keys(o).length - 1); run(); };
    const run = () => { const v = parseFloat($('#uc2').value); $('#uc5').textContent = isNaN(v) ? '' : (+conv($('#uc1').value, v, $('#uc3').value, $('#uc4').value).toPrecision(10)) + ' ' + $('#uc4').value; };
    $('#uc1').onchange = fill; ['uc2', 'uc3', 'uc4'].forEach(i => { $('#' + i).oninput = run; $('#' + i).onchange = run; }); fill();
  });

  /* ---------- base converter ---------- */
  add('Tools: Number Base Converter', () => {
    box('🔢 Number bases', '<p class="info">Type a whole number in any box; the others follow.</p>' + [['Binary', 2], ['Octal', 8], ['Decimal', 10], ['Hex', 16]].map(([n, b]) => field('nb' + b, n) + '<input id="nb' + b + '" style="width:100%;font-family:monospace"><br>').join(''));
    const bases = [2, 8, 10, 16];
    bases.forEach(b => { $('#nb' + b).oninput = () => {
      const s = $('#nb' + b).value.trim().toLowerCase(); const v = s ? parseInt(s, b) : NaN;
      bases.forEach(o => { if (o !== b) $('#nb' + o).value = isNaN(v) || !(Number.isSafeInteger(v)) ? '' : v.toString(o); });
    }; });
  });

  /* ---------- regex tester ---------- */
  add('Tools: Regex Tester', () => {
    box('🔍 Regex tester', field('rx1', 'Pattern (without slashes)') + '<input id="rx1" style="width:70%;font-family:monospace" value="\\b\\w{4}\\b"> ' + field('rx2', 'Flags') + '<input id="rx2" style="width:60px" value="g"><br>' + field('rx3', 'Test text') + '<textarea id="rx3" rows="6" style="width:100%;font-family:monospace">Four score and seven years ago</textarea><div id="rx4" class="info"></div>' + out('rx5'));
    const run = () => {
      try {
        const flags = $('#rx2').value.replace(/[^gimsuy]/g, ''), re = new RegExp($('#rx1').value, flags.includes('g') ? flags : flags + 'g'), t = $('#rx3').value, m = [...t.matchAll(re)].slice(0, 200);
        $('#rx4').textContent = m.length + ' match' + (m.length === 1 ? '' : 'es');
        $('#rx5').textContent = m.map((x, i) => (i + 1) + '. "' + x[0] + '" at ' + x.index + (x.length > 1 ? '  groups: ' + x.slice(1).map(g => JSON.stringify(g)).join(', ') : '')).join('\n');
      } catch (e) { $('#rx4').textContent = '⚠ ' + e.message; $('#rx5').textContent = ''; }
    };
    ['rx1', 'rx2', 'rx3'].forEach(i => $('#' + i).oninput = run); run();
  });

  /* ---------- hash text ---------- */
  add('Tools: Hash Text (SHA-256 / SHA-1 / SHA-512)', () => {
    box('#️⃣ Hash text', '<p class="info">Computed on this device. Hashes are one-way fingerprints; they are not encryption.</p><textarea id="hs1" rows="4" style="width:100%"></textarea>' + out('hs2'));
    const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
    $('#hs1').oninput = async () => { const d = new TextEncoder().encode($('#hs1').value); $('#hs2').textContent = (await Promise.all(['SHA-1', 'SHA-256', 'SHA-512'].map(async a => a + '\n' + hex(await crypto.subtle.digest(a, d))))).join('\n\n'); };
    $('#hs1').oninput();
  });

  /* ---------- password generator ---------- */
  add('Tools: Password Generator', () => {
    box('🔑 Password generator', '<div class="row">Length <input id="pw1" type="number" min="8" max="64" value="20" style="width:70px"> <label><input id="pw2" type="checkbox" checked> symbols</label> <label><input id="pw3" type="checkbox" checked> avoid look-alikes (0 O l 1)</label></div><pre id="pw4" style="font-size:1.2em;user-select:all"></pre><div class="row"><button class="primary" id="pw5">New</button><button id="pw6">📋 Copy</button></div><p class="info">Made with your device’s secure random generator. Use a different one for every site and keep them in a password manager.</p>');
    const gen = () => {
      let set = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'; if (!$('#pw3').checked) set += '0OIl1'; if ($('#pw2').checked) set += '!@#$%^&*()-_=+[]{}?';
      const n = Math.min(64, Math.max(8, parseInt($('#pw1').value, 10) || 20)), r = new Uint32Array(n); crypto.getRandomValues(r);
      $('#pw4').textContent = [...r].map(x => set[x % set.length]).join('');
    };
    $('#pw5').onclick = gen; $('#pw6').onclick = () => copy($('#pw4').textContent); ['pw1', 'pw2', 'pw3'].forEach(i => $('#' + i).onchange = gen); gen();
  });

  /* ---------- contrast checker ---------- */
  add('Tools: Color Contrast Checker', () => {
    box('🎨 Contrast checker', '<div class="row">Text <input id="cc1" type="color" value="#222222"> Background <input id="cc2" type="color" value="#ffffff"></div><div id="cc3" style="padding:14px;border-radius:8px;margin:8px 0;font-size:1.2em">The quick brown fox</div>' + out('cc4') + '<p class="info">WCAG asks for at least 4.5 (normal text) or 3 (large text) for AA, and 7 / 4.5 for AAA.</p>');
    const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
    const run = () => { const a = $('#cc1').value, b = $('#cc2').value, l1 = lum(a), l2 = lum(b), r = (Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05); $('#cc3').style.color = a; $('#cc3').style.background = b;
      $('#cc4').textContent = 'Contrast ratio ' + r.toFixed(2) + ' : 1\nNormal text  AA ' + (r >= 4.5 ? '✅' : '❌') + '   AAA ' + (r >= 7 ? '✅' : '❌') + '\nLarge text   AA ' + (r >= 3 ? '✅' : '❌') + '   AAA ' + (r >= 4.5 ? '✅' : '❌'); };
    $('#cc1').oninput = run; $('#cc2').oninput = run; run();
  });

  /* ---------- JSON formatter ---------- */
  add('Tools: JSON Formatter & Checker', () => {
    box('{ } JSON formatter', '<textarea id="js1" rows="8" style="width:100%;font-family:monospace" placeholder=\'{"paste":"JSON here"}\'></textarea><div class="row"><button id="js2">Format</button><button id="js3">Minify</button><button id="js4">Sort keys</button><button id="js5">📋 Copy result</button></div><div id="js6" class="info"></div>');
    const sortK = v => Array.isArray(v) ? v.map(sortK) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, sortK(v[k])])) : v;
    const act = f => () => { try { $('#js1').value = JSON.stringify(f(JSON.parse($('#js1').value)), null, f.min ? 0 : 2); $('#js6').textContent = '✅ Valid JSON'; } catch (e) { $('#js6').textContent = '⚠ ' + e.message; } };
    const mini = x => x; mini.min = true;
    $('#js2').onclick = act(x => x); $('#js3').onclick = act(mini); $('#js4').onclick = act(sortK); $('#js5').onclick = () => copy($('#js1').value);
  });

  /* ---------- countdown ---------- */
  let cdTimer = null, cdEnd = 0;
  add('Tools: Countdown Timer', async () => {
    if (cdTimer) { const left = Math.max(0, Math.round((cdEnd - Date.now()) / 1000)); if (confirm('A timer has ' + Math.floor(left / 60) + ' min ' + left % 60 + ' s left. Cancel it?')) { clearTimeout(cdTimer); cdTimer = null; toast('⏱ Timer cancelled', 2000); } return; }
    const v = parseFloat(await askText('Minutes for the countdown (0.5–240)', '10')); if (!(v >= .5 && v <= 240)) return;
    cdEnd = Date.now() + v * 60000; toast('⏱ Timer started: ' + v + ' min. Run this command again to check or cancel.', 4000);
    cdTimer = setTimeout(() => { cdTimer = null; toast('⏰ Time is up! (' + v + ' min)', 15000); try { new AudioContext().resume(); } catch {} }, v * 60000);
  });

  /* ---------- command cheat sheet ---------- */
  add('Help: Command Cheat Sheet (search all commands)', () => {
    const b = box('⌨️ All commands', '<input id="cs1" placeholder="Search…" style="width:100%"><div id="cs2" style="max-height:52vh;overflow:auto"></div><p class="info" id="cs3"></p>');
    const run = () => { const q = $('#cs1').value.toLowerCase(), l = COMMANDS.filter(c => c[0].toLowerCase().includes(q)).slice(0, 300);
      $('#cs2').innerHTML = l.map(c => '<div class="row"><span style="flex:1">' + esc(c[0]) + '</span><code>' + esc(c[1] || '') + '</code></div>').join(''); $('#cs3').textContent = l.length + ' of ' + COMMANDS.length + ' commands. Press F1 to run any of them.'; };
    $('#cs1').oninput = run; run(); $('#cs1').focus();
  });

  /* ---------- learning: next / random unsolved ---------- */
  const unsolved = () => LESSONS.filter(l => !S.done.has(l.id) && !l.guide);
  add('Learn: Go to Next Unsolved Lesson', () => {
    const list = unsolved(); if (!list.length) return toast('🎉 You solved everything!', 3000);
    const cur = S.lesson ? LESSONS.findIndex(l => l.id === S.lesson.id) : -1;
    const next = list.find(l => LESSONS.indexOf(l) > cur) || list[0]; openLesson(next.id);
  });
  add('Learn: Random Unsolved Lesson', () => { const l = unsolved(); if (!l.length) return toast('🎉 You solved everything!', 3000); openLesson(l[Math.floor(Math.random() * l.length)].id); });
  add('Learn: Random Unsolved Lesson in This Track', () => {
    if (!S.lesson) return toast('Open a lesson first', 2500);
    const l = unsolved().filter(x => x.track === S.lesson.track); if (!l.length) return toast('✅ This track is finished.', 3000); openLesson(l[Math.floor(Math.random() * l.length)].id);
  });

  /* ---------- account: study goal, today, weekly report, CSV ---------- */
  const goal = () => rd('fc.goal198', 20);
  const live = () => window.NovaAccountCenter.statsOf(window.NovaAccounts.snapshot());
  add('Account: Set Daily Study Goal…', async () => {
    const v = parseInt(await askText('Study goal in minutes per day (5–600)', String(goal())), 10);
    if (!(v >= 5 && v <= 600)) return toast('Choose a number between 5 and 600', 3000);
    ls.setItem('fc.goal198', JSON.stringify(v)); toast('🎯 Daily goal: ' + v + ' minutes', 3000); window.NovaAccounts?.audit?.('goal', v + ' min');
  });
  add("Account: Today's Progress", () => {
    const s = live(), m = s.mins[day()] || 0, g = goal(), pct = Math.min(100, Math.round(100 * m / g));
    box('🎯 Today', '<div style="height:16px;border-radius:8px;background:#8884;overflow:hidden"><div style="height:100%;width:' + pct + '%;background:var(--acc,#0f9)"></div></div><p><b>' + m + '</b> of <b>' + g + '</b> minutes (' + pct + '%) · <b>' + s.today + '</b> lessons solved today · 🔥 streak <b>' + s.streak + '</b> days (best ' + s.best + ')</p><p class="info">' + (m >= g ? 'Goal reached — nicely done.' : 'About ' + (g - m) + ' more minutes to reach your goal. Change it with “Account: Set Daily Study Goal…”.') + '</p>');
  });
  add('Account: Weekly Report', () => {
    const s = live(), rows = []; let tm = 0, ts = 0;
    for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = day(d), m = s.mins[k] || 0, n = s.act[k] || 0; tm += m; ts += n; rows.push({ k, m, n, wd: d.toLocaleDateString(undefined, { weekday: 'short' }) }); }
    const mx = Math.max(1, ...rows.map(r => r.m)), best = Object.entries(s.perTrack).sort((a, b) => b[1] - a[1])[0];
    box('📅 Weekly report', '<p><b>' + tm + '</b> minutes · <b>' + ts + '</b> lessons solved in the last 7 days · level <b>' + s.level + '</b> · ' + s.xp + ' XP</p>' + rows.map(r => '<div class="row"><span style="width:60px">' + r.wd + '</span><div style="height:10px;border-radius:5px;background:var(--acc,#0f9);width:' + Math.max(2, Math.round(260 * r.m / mx)) + 'px"></div><span class="info">' + r.m + ' min · ' + r.n + ' solved</span></div>').join('') + (best ? '<p class="info">Most-practised track overall: ' + esc(best[0]) + ' (' + best[1] + ' solved).</p>' : ''));
  });
  add('Account: Export Solved Lessons as CSV', () => {
    const s = live(), byId = new Map(LESSONS.map(l => [l.id, l])), q = v => '"' + String(v).replace(/"/g, '""') + '"';
    const csv = 'id,track,title\r\n' + s.doneIds.map(id => { const l = byId.get(id); return [id, l.track, l.title].map(q).join(','); }).join('\r\n');
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([csv], { type: 'text/csv' })), download: 'nova-solved-lessons.csv' });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast('📄 Exported ' + s.doneIds.length + ' lessons', 3000);
  });

  /* ---------- goal toast: once per day when the goal is first reached ---------- */
  setInterval(() => {
    try {
      const m = (rd('fc.activityMin', {})[day()] || 0), k = 'fc.goalToast198';
      if (m >= goal() && ls.getItem(k) !== day()) { ls.setItem(k, day()); toast('🎯 Daily goal reached: ' + m + ' minutes today!', 6000); }
    } catch {}
  }, 60000);

  window.NovaTools198 = { conv, UNITS };
})();
