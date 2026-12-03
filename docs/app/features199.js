/* ===================== Nova Code Forge 19.9: mastery dashboard, practice plan, reference tools ===================== */
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const add = (n, f) => COMMANDS.push([n, '', f]);
  function box(title, html) {
    $('#modal').style.display = 'flex'; const b = $('#modalBox'); b.className = 'box wide';
    b.innerHTML = '<h2 style="margin-top:0">' + title + '</h2>' + html + '<div class="row" style="padding-top:10px"><button id="x199">Close</button></div>';
    $('#x199').onclick = () => { $('#modal').style.display = 'none'; };
    return b;
  }
  const TRACKS = ['Foundations Course · JavaScript', 'Foundations Course · Python', 'Mastery Concepts', 'Predict the Output', 'Debugging Drills II · JavaScript', 'Debugging Drills II · Python'];
  const inTrack = t => LESSONS.filter(l => l.track === t);
  const nextIn = t => inTrack(t).find(l => !S.done.has(l.id));
  const wire = b => b.querySelectorAll('[data-open]').forEach(a => { a.onclick = () => { $('#modal').style.display = 'none'; openLesson(a.dataset.open); }; });

  add('Learn: Mastery Dashboard', () => {
    const rows = TRACKS.map(t => {
      const all = inTrack(t), done = all.filter(l => S.done.has(l.id)).length, pct = all.length ? Math.round(100 * done / all.length) : 0, nx = nextIn(t);
      return '<tr><td>' + esc(t) + '</td><td style="width:38%"><div style="height:10px;border-radius:5px;background:#8884;overflow:hidden"><div style="height:100%;width:' + pct + '%;background:var(--acc,#0f9)"></div></div></td><td>' + done + ' / ' + all.length + '</td><td>' + (nx ? '<a href="#" data-open="' + nx.id + '">Next →</a>' : '✅') + '</td></tr>';
    }).join('');
    const all = TRACKS.flatMap(inTrack), d = all.filter(l => S.done.has(l.id)).length;
    wire(box('🏆 Mastery Dashboard', '<p class="info">Overall: <b>' + d + '</b> of <b>' + all.length + '</b> lessons in the mastery tracks (' + Math.round(100 * d / Math.max(1, all.length)) + '%).</p><table style="width:100%">' + rows + '</table>'));
  });

  add("Learn: Today's Practice Plan", () => {
    const py = S.lesson && S.lesson.lang === 'python';
    const picks = [
      ['🎓 New idea', nextIn(py ? 'Foundations Course · Python' : 'Foundations Course · JavaScript')],
      ['🧠 Why it works', nextIn('Mastery Concepts')],
      ['🔮 Read code', nextIn('Predict the Output')],
      ['🐞 Find the bug', nextIn(py ? 'Debugging Drills II · Python' : 'Debugging Drills II · JavaScript')],
    ];
    const rows = picks.map(([label, l]) => '<p><b>' + label + '</b> — ' + (l ? '<a href="#" data-open="' + l.id + '">' + esc(l.title) + '</a> <span class="info">(' + esc(l.track) + ')</span>' : '✅ finished') + '</p>').join('');
    wire(box('📅 Today’s practice plan', '<p class="info">About 25 minutes. Do them in order; each one trains a different skill.</p>' + rows + '<p class="info">Language follows the lesson you have open (JavaScript by default).</p>'));
  });
  add('Learn: Next Unsolved Foundations Lesson (JavaScript)', () => { const l = nextIn('Foundations Course · JavaScript'); l ? openLesson(l.id) : toast('✅ Foundations (JavaScript) finished', 3000); });
  add('Learn: Next Unsolved Foundations Lesson (Python)', () => { const l = nextIn('Foundations Course · Python'); l ? openLesson(l.id) : toast('✅ Foundations (Python) finished', 3000); });

  /* ---------- reference tools ---------- */
  add('Tools: Big-O Cheat Sheet', () => box('⏱️ Big-O cheat sheet', `<p class="info">How the work grows when the input has n items. For n = 1,000,000 the rough number of steps is shown.</p>
<table style="width:100%"><tr><th>Class</th><th>Example</th><th>n = 1,000,000</th></tr>
<tr><td>O(1)</td><td>array index, hash-map lookup (average)</td><td>1</td></tr>
<tr><td>O(log n)</td><td>binary search</td><td>about 20</td></tr>
<tr><td>O(n)</td><td>one loop over the data</td><td>1 million</td></tr>
<tr><td>O(n log n)</td><td>good comparison sorts</td><td>about 20 million</td></tr>
<tr><td>O(n²)</td><td>two nested loops</td><td>1 trillion (too slow)</td></tr>
<tr><td>O(2ⁿ)</td><td>all subsets</td><td>impossible for n this large</td></tr>
<tr><td>O(n!)</td><td>all orderings</td><td>impossible</td></tr></table>
<p><b>Rules of thumb:</b> drop constants and smaller terms (3n² + 5n is O(n²)); nested loops multiply; two loops one after another add; “halve the problem each step” gives log n; a set or map turns “search the list” (O(n)) into a lookup (O(1) on average).</p>`));

  const HTTP = [[200, 'OK', 'The request worked.'], [201, 'Created', 'A new resource was created (usually after POST).'], [204, 'No Content', 'Success, nothing to send back.'], [301, 'Moved Permanently', 'The address changed for good.'], [302, 'Found', 'Temporary redirect.'], [304, 'Not Modified', 'Your cached copy is still good.'],
    [400, 'Bad Request', 'The request is malformed.'], [401, 'Unauthorized', 'Not authenticated: who are you?'], [403, 'Forbidden', 'Authenticated, but not allowed.'], [404, 'Not Found', 'Nothing at that address.'], [405, 'Method Not Allowed', 'That method is not supported here.'], [409, 'Conflict', 'The request clashes with current state.'], [410, 'Gone', 'Removed on purpose.'],
    [418, "I'm a teapot", 'A joke status from an April Fools RFC.'], [422, 'Unprocessable Content', 'Well-formed but fails validation.'], [429, 'Too Many Requests', 'Rate limited: slow down.'], [500, 'Internal Server Error', 'The server failed.'], [501, 'Not Implemented', 'The server lacks that feature.'], [502, 'Bad Gateway', 'A proxy got a bad reply upstream.'], [503, 'Service Unavailable', 'Overloaded or down for maintenance.'], [504, 'Gateway Timeout', 'A proxy’s upstream took too long.']];
  add('Tools: HTTP Status Codes', () => {
    box('🌐 HTTP status codes', '<input id="hs199" placeholder="Search a code or word (404, forbidden…)" style="width:100%"><div id="hs199o" style="max-height:44vh;overflow:auto"></div>');
    const run = () => { const q = $('#hs199').value.toLowerCase(); $('#hs199o').innerHTML = HTTP.filter(r => !q || (r.join(' ')).toLowerCase().includes(q)).map(r => '<div class="row"><b style="width:3.2em">' + r[0] + '</b><span style="width:14em">' + esc(r[1]) + '</span><span class="info" style="flex:1">' + esc(r[2]) + '</span></div>').join('') || '<p class="info">No match.</p>'; };
    $('#hs199').oninput = run; run(); $('#hs199').focus();
  });

  add('Tools: Unicode & UTF-8 Lookup', () => {
    box('🔤 Unicode & UTF-8 lookup', '<input id="un199" placeholder="Type or paste any text" style="width:100%"><pre id="un199o" style="white-space:pre-wrap;max-height:40vh;overflow:auto"></pre>');
    const run = () => {
      const t = $('#un199').value, enc = new TextEncoder(); let o = 'UTF-16 length: ' + t.length + ' · code points: ' + [...t].length + ' · UTF-8 bytes: ' + enc.encode(t).length + '\n\n';
      for (const ch of [...t].slice(0, 60)) { const cp = ch.codePointAt(0); o += (ch.trim() ? ch : '·') + '  U+' + cp.toString(16).toUpperCase().padStart(4, '0') + '  decimal ' + cp + '  UTF-8: ' + [...enc.encode(ch)].map(b => b.toString(16).toUpperCase().padStart(2, '0')).join(' ') + '\n'; }
      $('#un199o').textContent = o;
    };
    $('#un199').oninput = run; run(); $('#un199').focus();
  });

  add('Help: Git Cheat Sheet', () => box('🌿 Git cheat sheet', `<table style="width:100%">
<tr><td><code>git init</code></td><td>start a repository here</td></tr><tr><td><code>git clone URL</code></td><td>copy a repository</td></tr>
<tr><td><code>git status</code></td><td>what changed</td></tr><tr><td><code>git diff</code></td><td>see unstaged changes</td></tr>
<tr><td><code>git add FILE</code></td><td>stage a change for the next commit</td></tr><tr><td><code>git commit -m "message"</code></td><td>save the staged changes</td></tr>
<tr><td><code>git log --oneline</code></td><td>short history</td></tr><tr><td><code>git switch -c NAME</code></td><td>create and move to a branch</td></tr>
<tr><td><code>git switch NAME</code></td><td>move to a branch</td></tr><tr><td><code>git merge NAME</code></td><td>bring a branch into the current one</td></tr>
<tr><td><code>git pull</code> / <code>git push</code></td><td>fetch+merge from / send to the remote</td></tr><tr><td><code>git restore FILE</code></td><td>discard unstaged changes to a file (cannot be undone)</td></tr>
<tr><td><code>git stash</code> / <code>git stash pop</code></td><td>set work aside / bring it back</td></tr></table>
<p class="info">Model: working folder → <b>stage</b> (add) → <b>commit</b> (history) → <b>push</b> (remote). Commit small and often, with messages that say <i>why</i>.</p>`));

  add('Help: Regex Cheat Sheet', () => box('🔎 Regex cheat sheet', `<table style="width:100%">
<tr><td><code>.</code></td><td>any character except newline</td></tr><tr><td><code>\\d \\w \\s</code></td><td>digit · letter/digit/underscore · whitespace (capitals mean the opposite)</td></tr>
<tr><td><code>[abc]</code> <code>[^abc]</code> <code>[a-z]</code></td><td>one of · none of · a range</td></tr><tr><td><code>* + ?</code></td><td>0 or more · 1 or more · 0 or 1</td></tr>
<tr><td><code>{2,4}</code></td><td>between 2 and 4 times</td></tr><tr><td><code>^ $</code></td><td>start · end of the text (or line with the m flag)</td></tr>
<tr><td><code>( )</code> <code>(?: )</code></td><td>capture group · group without capturing</td></tr><tr><td><code>a|b</code></td><td>a or b</td></tr>
<tr><td><code>\\b</code></td><td>word boundary</td></tr><tr><td><code>*?</code> <code>+?</code></td><td>lazy: match as little as possible</td></tr></table>
<p class="info">Flags in JavaScript: <code>g</code> all matches, <code>i</code> ignore case, <code>m</code> multi-line, <code>s</code> dot matches newline. Test patterns with “Tools: Regex Tester”.</p>`));

  add('Help: Python Cheat Sheet', () => box('🐍 Python cheat sheet', `<table style="width:100%">
<tr><td><code>x // y</code> <code>x % y</code> <code>x ** y</code></td><td>floor division · remainder · power</td></tr>
<tr><td><code>[f(x) for x in xs if c]</code></td><td>list comprehension: build a new list</td></tr>
<tr><td><code>d.get(k, default)</code></td><td>read a dict key without raising KeyError</td></tr>
<tr><td><code>xs[a:b]</code> <code>xs[::-1]</code></td><td>slice (b excluded) · reversed copy</td></tr>
<tr><td><code>sorted(xs, key=f)</code></td><td>new sorted list (<code>xs.sort()</code> sorts in place)</td></tr>
<tr><td><code>for i, x in enumerate(xs)</code></td><td>index and item together</td></tr>
<tr><td><code>a, *rest = xs</code></td><td>unpack the first item, collect the rest</td></tr>
<tr><td><code>with open(p) as f:</code></td><td>file is closed automatically</td></tr>
<tr><td><code>try: … except ValueError as e:</code></td><td>handle one kind of error</td></tr>
<tr><td><code>def f(x, items=None):</code></td><td>never use a mutable default such as <code>[]</code></td></tr></table>
<p class="info">Mutable (changeable): list, dict, set. Immutable: str, tuple, int, float, bool. <code>==</code> compares values, <code>is</code> compares identity.</p>`));

  add('Help: SQL Cheat Sheet', () => box('🗄️ SQL cheat sheet', `<table style="width:100%">
<tr><td><code>SELECT a, b FROM t WHERE c</code></td><td>read columns from rows that match</td></tr>
<tr><td><code>ORDER BY a DESC LIMIT 3</code></td><td>sort high to low, keep three</td></tr>
<tr><td><code>GROUP BY a</code> + <code>HAVING</code></td><td>one row per group; HAVING filters groups (WHERE filters rows first)</td></tr>
<tr><td><code>COUNT(*)</code> <code>COUNT(col)</code></td><td>count rows · count non-NULL values</td></tr>
<tr><td><code>x IS NULL</code></td><td>test for missing (<code>= NULL</code> never matches)</td></tr>
<tr><td><code>JOIN … ON</code> · <code>LEFT JOIN</code></td><td>matching rows only · all left rows, NULLs where no match</td></tr>
<tr><td><code>INSERT INTO t (a) VALUES (?)</code></td><td>add a row; <code>?</code> is a parameter</td></tr>
<tr><td><code>UPDATE t SET a = ? WHERE id = ?</code></td><td>change rows; without WHERE it changes every row</td></tr>
<tr><td><code>DELETE FROM t WHERE id = ?</code></td><td>remove rows; without WHERE it removes all</td></tr></table>
<p class="info">Always pass user values as parameters, never glue them into the query text: that prevents SQL injection.</p>`));
})();
