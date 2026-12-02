// Practice engine: each problem is written once (shared tests) and becomes a JavaScript lesson AND a Python lesson.
// Problem row: [name, 'params', 'task', tests, jsBody, pyBody, hint]; each test is [...args, expected].
(() => {
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const snake = s => s.replace(/[A-Z]/g, c => '_' + c.toLowerCase());
  const toPy = v => v === null ? 'None' : v === true ? 'True' : v === false ? 'False' : typeof v === 'number' ? String(v)
    : typeof v === 'string' ? JSON.stringify(v) : Array.isArray(v) ? '[' + v.map(toPy).join(', ') + ']'
    : '{' + Object.entries(v).map(([k, x]) => JSON.stringify(k) + ': ' + toPy(x)).join(', ') + '}';
  const indent = (code, pad) => code.split('\n').map(l => (l ? pad + l : l)).join('\n');
  const show = JSON.stringify;

  const TIPS = window.PRACTICE_TIPS = {
    'Math': {
      js: '<p>JavaScript has one number type (64-bit float). Integers are exact up to 2<sup>53</sup>. <code>%</code> is remainder (it keeps the sign of the left side: <code>-7 % 3</code> is <code>-1</code>). Use <code>Math.floor</code>, <code>Math.round</code>, <code>Math.max</code>, <code>Math.sqrt</code>.</p>',
      py: '<p>Python has unlimited-size <code>int</code> and 64-bit <code>float</code>. <code>/</code> always gives a float, <code>//</code> is floor division, <code>%</code> is modulo (result takes the sign of the right side: <code>-7 % 3</code> is <code>2</code>). <code>**</code> is power. The <code>math</code> module has <code>gcd</code>, <code>isqrt</code>, <code>sqrt</code>.</p>' },
    'Strings': {
      js: '<p>Strings are immutable: methods return new strings. Useful: <code>slice</code>, <code>split</code>, <code>join</code>, <code>toUpperCase</code>, <code>includes</code>, <code>startsWith</code>, <code>replace</code>/<code>replaceAll</code>, <code>padStart</code>, <code>[...s]</code> to get characters.</p>',
      py: '<p>Strings are immutable sequences. Slicing <code>s[a:b:step]</code> (<code>s[::-1]</code> reverses). Useful: <code>split</code>, <code>"sep".join(parts)</code>, <code>upper</code>, <code>lower</code>, <code>strip</code>, <code>startswith</code>, <code>count</code>, <code>replace</code>, <code>rjust</code>, <code>isupper</code>.</p>' },
    'Arrays': {
      js: '<p>Arrays: <code>push</code>/<code>pop</code> (end), <code>slice</code> (copy part), <code>map</code>/<code>filter</code>/<code>reduce</code>, <code>includes</code>, <code>indexOf</code>, <code>flat</code>, spread <code>[...a, ...b]</code>. Return a <b>new</b> array unless the task says to change the input.</p>',
      py: '<p>Lists: <code>append</code>, <code>extend</code>, slicing <code>a[i:j]</code>, <code>len</code>, <code>sum</code>, <code>min</code>/<code>max</code>, <code>sorted</code>, <code>enumerate</code>, <code>zip</code>, and list comprehensions <code>[f(x) for x in xs if cond]</code>.</p>' },
    'Objects': {
      js: '<p>Objects map string keys to values. <code>Object.keys/values/entries</code>, <code>Object.fromEntries</code>, spread <code>{...a, ...b}</code>, <code>key in obj</code>. Note: integer-like keys ("1", "2") are always listed first in ascending order.</p>',
      py: '<p>Dicts keep insertion order. <code>d.get(k, default)</code>, <code>d.items()</code>, <code>d.setdefault(k, [])</code>, <code>{**a, **b}</code>, dict comprehensions <code>{k: v for k, v in pairs}</code>, <code>k in d</code>.</p>' },
    'Loops': {
      js: '<p><code>for (let i = 0; i &lt; n; i++)</code>, <code>for (const x of list)</code>, <code>while (cond)</code>. <code>break</code> leaves a loop, <code>continue</code> skips to the next round. <code>Array.from({ length: n }, (_, i) =&gt; ...)</code> builds arrays.</p>',
      py: '<p><code>for i in range(start, stop, step)</code> (stop is excluded), <code>for x in items</code>, <code>while cond:</code>, <code>break</code>/<code>continue</code>, and <code>for i, x in enumerate(items)</code> when you need the index.</p>' },
    'Recursion': {
      js: '<p>Every recursive function needs a <b>base case</b> that stops, and a <b>recursive case</b> that makes the problem smaller. Deep recursion (≈10,000 levels) overflows the stack; memoize repeated work with a <code>Map</code>.</p>',
      py: '<p>Same rules: base case + smaller sub-problem. Python’s default recursion limit is about 1000 calls. <code>functools.lru_cache</code> or a dict memoizes repeated calls. Call the function by its own (snake_case) name.</p>' },
    'Sorting & Searching': {
      js: '<p><code>arr.sort()</code> sorts <b>in place</b> and compares as <b>strings</b> by default (<code>[10, 9].sort()</code> → <code>[10, 9]</code>). Always pass a comparator for numbers: <code>(a, b) =&gt; a - b</code>. Sort is stable. Binary search needs sorted input and runs in O(log n).</p>',
      py: '<p><code>sorted(xs)</code> returns a new list; <code>xs.sort()</code> sorts in place. Both are stable and take <code>key=</code> and <code>reverse=True</code>. Sort by several fields with a tuple key: <code>key=lambda p: (-p["age"], p["name"])</code>. The <code>bisect</code> module does binary search.</p>' },
    'Data Structures': {
      js: '<p>A <b>stack</b> is an array with <code>push</code>/<code>pop</code> (last in, first out). A <b>queue</b> takes from the front with <code>shift</code> (O(n) — fine for small inputs). <code>Map</code> and <code>Set</code> give fast lookups. A matrix is an array of rows: <code>m[row][col]</code>.</p>',
      py: '<p>Stack: a list with <code>append</code>/<code>pop</code>. Queue: <code>collections.deque</code> with <code>popleft</code> (O(1)). <code>collections.Counter</code> counts things; <code>set</code> and <code>dict</code> lookups are O(1) on average. <code>zip(*m)</code> transposes a matrix.</p>' },
    'Trees & Graphs': {
      js: '<p>Trees here are nested arrays <code>[value, left, right]</code> (<code>null</code> = empty). Graphs are adjacency objects: <code>{ a: ["b", "c"], b: [] }</code>. BFS uses a queue and finds shortest paths in unweighted graphs; DFS uses recursion or a stack. Track <code>visited</code> to avoid loops.</p>',
      py: '<p>Trees are nested lists <code>[value, left, right]</code> (<code>None</code> = empty); graphs are dicts of neighbor lists. BFS: <code>deque</code> + <code>visited</code> set. DFS: recursion. Visit neighbors in the given order so results are deterministic.</p>' },
    'Dynamic Programming': {
      js: '<p>DP = recursion + remembering answers. Define what <code>dp[i]</code> means in words, write the rule that builds it from smaller answers, set the base cases, then fill a table from small to large. Most problems here are O(n) or O(n·m).</p>',
      py: '<p>Same recipe: define the state, the transition, and the base case. Build a list (<code>[0] * (n + 1)</code>) or 2-D table (<code>[[0] * cols for _ in range(rows)]</code> — never <code>[[0] * cols] * rows</code>, which repeats one row).</p>' },
    'Classic Algorithms': {
      js: '<p>Bit tricks: <code>&amp;</code> and, <code>|</code> or, <code>^</code> xor, <code>&gt;&gt;</code> shift (32-bit in JS). Two pointers and sliding windows turn O(n²) scans into O(n). <code>parseInt(s, 2)</code> and <code>n.toString(2)</code> convert bases.</p>',
      py: '<p>Bit operators work on unlimited-size ints. <code>int(s, 2)</code> / <code>bin(n)[2:]</code> convert bases. Two pointers and sliding windows avoid nested loops. <code>sorted(intervals)</code> sorts lists of pairs by first item, then second.</p>' },
    'Real World': {
      js: '<p>Real data is messy: trim whitespace, normalise case, guard empty input. Keep money in <b>integer cents</b> — floats can’t store 0.1 exactly (<code>0.1 + 0.2 !== 0.3</code>).</p>',
      py: '<p>Same habits: <code>strip()</code>, <code>lower()</code>, check for empty input, store money as integer cents. <code>urllib.parse</code>, <code>re</code>, and f-strings like <code>f"{x:02x}"</code> are your friends.</p>' },
    'Regex & Text': {
      js: '<p>Regex literals: <code>/pattern/flags</code>. <code>\\d</code> digit, <code>\\w</code> word char, <code>\\s</code> space, <code>+</code> one or more, <code>*</code> zero or more, <code>{2,4}</code> range, <code>^</code>/<code>$</code> anchors, <code>( )</code> capture. Flags: <code>g</code> all matches, <code>i</code> ignore case. <code>s.match</code>, <code>s.matchAll</code>, <code>re.test(s)</code>, <code>s.replace(re, fn)</code>.</p>',
      py: '<p>Use raw strings for patterns: <code>r"\\d+"</code>. <code>re.findall</code>, <code>re.fullmatch</code> (whole string), <code>re.search</code>, <code>re.sub(pattern, repl, s)</code>, <code>re.split</code>. Flag <code>re.I</code> ignores case.</p>' },
  };

  window.addProblems = (track, list) => {
    const tip = TIPS[track] || {};
    for (const [name, params, desc, tests, js, py, hint] of list) {
      const ps = params ? params.split(',').map(s => s.trim()) : [];
      const pyName = snake(name), pyPs = ps.map(snake);
      const calls = tests.concat((window.EXTRA_TESTS && window.EXTRA_TESTS[name]) || []).map(t => ({ args: t.slice(0, -1), expect: t[t.length - 1] }));
      const jsCall = c => name + '(' + c.args.map(show).join(', ') + ')';
      const pyCall = c => pyName + '(' + c.args.map(toPy).join(', ') + ')';
      LESSONS.push({ id: 'jsp-' + name, track: 'JS Practice · ' + track, title: name,
        body: (tip.js || '') + `<p><b>Your task:</b> write <code>${name}(${ps.join(', ')})</code>: ${desc}</p><p>Examples:</p><pre>${calls.slice(0, 3).map(c => esc(jsCall(c) + '  →  ' + show(c.expect))).join('\n')}</pre>`,
        starter: `function ${name}(${ps.join(', ')}) {\n  // your code here\n}\n`,
        tests: calls.map(c => ({ call: jsCall(c), expect: c.expect })), hint,
        solution: `function ${name}(${ps.join(', ')}) {\n${indent(js, '  ')}\n}\n` });
      LESSONS.push({ id: 'pyp-' + pyName, lang: 'python', track: 'Python Practice · ' + track, title: pyName,
        body: (tip.py || '') + `<p><b>Your task:</b> write <code>${pyName}(${pyPs.join(', ')})</code>: ${desc.replace(/\bnull\b/g, 'None').replace(/\btrue\b/g, 'True').replace(/\bfalse\b/g, 'False')}</p><p>Examples:</p><pre>${calls.slice(0, 3).map(c => esc(pyCall(c) + '  →  ' + toPy(c.expect))).join('\n')}</pre>`,
        starter: `def ${pyName}(${pyPs.join(', ')}):\n    pass  # your code here\n`,
        tests: calls.map(c => ({ call: pyCall(c), expect: c.expect })), hint,
        solution: `def ${pyName}(${pyPs.join(', ')}):\n${indent(py, '    ')}\n` });
    }
  };

  // Groups lessons: hand-written tracks first, then all JavaScript practice, then all Python practice.
  window.finalizeLessons = () => {
    const first = new Map();
    LESSONS.forEach((l, i) => { if (!first.has(l.track)) first.set(l.track, i); });
    const rank = l => (l.track.startsWith('JS Practice') ? 1e5 : l.track.startsWith('Python Practice') ? 2e5 : 0) + first.get(l.track);
    LESSONS.sort((a, b) => rank(a) - rank(b));
    LESSONS.forEach(l => { l.title = l.title.replace(/^\d+\.\s*/, ''); });
  };
})();

/* ===================== hand-written: modern JavaScript ===================== */
LESSONS.push(
  { id: 'js-destructuring', track: 'Modern JavaScript', title: 'Destructuring and defaults',
    body: `<p><b>Destructuring</b> unpacks arrays and objects into variables, with optional defaults:</p>
<pre>const [first, second] = [10, 20];
const { name, age = 0 } = { name: "Ada" };   // age is 0
function area({ w, h = w }) { return w * h; } // h defaults to w</pre>
<p><b>Your task:</b> <code>describePoint(p)</code> takes <code>{ x, y }</code> (y may be missing → 0) and returns <code>"(x, y)"</code>.</p>`,
    starter: `function describePoint(p) {\n  \n}\n`,
    tests: [{ call: 'describePoint({ x: 3, y: 4 })', expect: '(3, 4)' }, { call: 'describePoint({ x: 7 })', expect: '(7, 0)' }],
    hint: 'function describePoint({ x, y = 0 }) { return "(" + x + ", " + y + ")"; }',
    solution: `function describePoint({ x, y = 0 }) {\n  return "(" + x + ", " + y + ")";\n}\n` },
  { id: 'js-rest-spread', track: 'Modern JavaScript', title: 'Rest and spread',
    body: `<p><code>...</code> <b>collects</b> (rest parameters) or <b>expands</b> (spread):</p>
<pre>function f(...nums) { }        // nums is an array of all arguments
Math.max(...[3, 9, 2]);         // 9
const copy = [...arr, 4];       // new array
const merged = { ...a, ...b };  // b's keys win</pre>
<p><b>Your task:</b> <code>sumAll(...nums)</code> adds any number of arguments (0 when none).</p>`,
    starter: `function sumAll() {\n  \n}\n`,
    tests: [{ call: 'sumAll(1, 2, 3)', expect: 6 }, { call: 'sumAll()', expect: 0 }, { call: 'sumAll(...[5, 5])', expect: 10 }],
    hint: 'function sumAll(...nums) { return nums.reduce((s, x) => s + x, 0); }',
    solution: `function sumAll(...nums) {\n  return nums.reduce((s, x) => s + x, 0);\n}\n` },
  { id: 'js-optional-chaining', track: 'Modern JavaScript', title: 'Optional chaining and ??',
    body: `<p><code>a?.b</code> gives <code>undefined</code> instead of crashing when <code>a</code> is null/undefined. <code>x ?? fallback</code> uses the fallback only for <code>null</code>/<code>undefined</code> — unlike <code>||</code>, it keeps <code>0</code> and <code>""</code>.</p>
<p><b>Your task:</b> <code>cityOf(user)</code> returns <code>user.address.city</code>, or <code>"unknown"</code> if any part is missing.</p>`,
    starter: `function cityOf(user) {\n  return user.address.city;\n}\n`,
    tests: [{ call: 'cityOf({ address: { city: "Oslo" } })', expect: 'Oslo' }, { call: 'cityOf({})', expect: 'unknown' }, { call: 'cityOf(null)', expect: 'unknown' }, { call: 'cityOf({ address: { city: "" } })', expect: '' }],
    hint: 'return user?.address?.city ?? "unknown";',
    solution: `function cityOf(user) {\n  return user?.address?.city ?? "unknown";\n}\n` },
  { id: 'js-set-map', track: 'Modern JavaScript', title: 'Set and Map',
    body: `<p><code>Set</code> stores unique values; <code>Map</code> stores key→value pairs with <b>any</b> key type and keeps insertion order.</p>
<pre>new Set([1, 1, 2]).size        // 2
const m = new Map(); m.set("a", 1); m.get("a"); m.has("a");</pre>
<p><b>Your task:</b> <code>firstDuplicate(arr)</code> returns the first value that appears a second time, or <code>null</code>.</p>`,
    starter: `function firstDuplicate(arr) {\n  \n}\n`,
    tests: [{ call: 'firstDuplicate([2, 1, 3, 1, 2])', expect: 1 }, { call: 'firstDuplicate([1, 2, 3])', expect: null }, { call: 'firstDuplicate(["a", "b", "a"])', expect: 'a' }],
    hint: 'Walk the array with a Set of seen values; return x as soon as seen.has(x).',
    solution: `function firstDuplicate(arr) {\n  const seen = new Set();\n  for (const x of arr) {\n    if (seen.has(x)) return x;\n    seen.add(x);\n  }\n  return null;\n}\n` },
  { id: 'js-generators', track: 'Modern JavaScript', title: 'Generators and iterators',
    body: `<p><code>function*</code> makes a generator: <code>yield</code> hands out one value at a time, so you can describe endless sequences lazily. <code>for...of</code> and spread work on anything iterable.</p>
<pre>function* naturals() { let n = 1; while (true) yield n++; }</pre>
<p><b>Your task:</b> <code>take(iterable, n)</code> returns the first n values as an array. It must work on endless generators.</p>`,
    starter: `function* naturals() { let n = 1; while (true) yield n++; }\n\nfunction take(iterable, n) {\n  return []; // tip: [...iterable] would never finish on an endless generator\n}\n`,
    tests: [{ call: 'take(naturals(), 3)', expect: [1, 2, 3] }, { call: 'take([9, 8, 7], 2)', expect: [9, 8] }, { call: 'take(naturals(), 0)', expect: [] }],
    hint: 'const out = []; for (const x of iterable) { if (out.length >= n) break; out.push(x); } return out;',
    solution: `function* naturals() { let n = 1; while (true) yield n++; }\n\nfunction take(iterable, n) {\n  const out = [];\n  if (n <= 0) return out;\n  for (const x of iterable) {\n    out.push(x);\n    if (out.length >= n) break;\n  }\n  return out;\n}\n` },
  { id: 'js-promise-all', track: 'Modern JavaScript', title: 'Promise.all: parallel async',
    body: `<p>Awaiting promises one by one is slow when they don't depend on each other. <code>Promise.all([...])</code> runs them together and resolves to an array of results (in the same order), or rejects on the first error.</p>
<p><b>Your task:</b> <code>getNames(ids)</code> uses the provided <code>fetchUser(id)</code> (async) and returns the users' names, in order, fetching in parallel.</p>`,
    starter: `const db = { 1: "Ada", 2: "Grace", 3: "Linus" };\nconst fetchUser = id => new Promise(r => setTimeout(() => r({ id, name: db[id] }), 30));\n\nasync function getNames(ids) {\n  \n}\n`,
    tests: [{ call: 'getNames([1, 2, 3])', expect: ['Ada', 'Grace', 'Linus'] }, { call: 'getNames([])', expect: [] }],
    hint: 'const users = await Promise.all(ids.map(fetchUser)); return users.map(u => u.name);',
    solution: `const db = { 1: "Ada", 2: "Grace", 3: "Linus" };\nconst fetchUser = id => new Promise(r => setTimeout(() => r({ id, name: db[id] }), 30));\n\nasync function getNames(ids) {\n  const users = await Promise.all(ids.map(fetchUser));\n  return users.map(u => u.name);\n}\n` },
  { id: 'js-custom-errors', track: 'Modern JavaScript', title: 'Custom error classes',
    body: `<p>Subclass <code>Error</code> so callers can tell error kinds apart with <code>instanceof</code> or <code>err.name</code>.</p>
<pre>class NotFound extends Error {
  constructor(msg) { super(msg); this.name = "NotFound"; }
}</pre>
<p><b>Your task:</b> create <code>ValidationError</code> and <code>validateAge(age)</code> that throws it (message <code>"bad age"</code>) unless age is an integer from 0 to 150, otherwise returns <code>"ok"</code>.</p>`,
    starter: `function validateAge(age) {\n  return "ok";\n}\n`,
    tests: [{ call: 'validateAge(30)', expect: 'ok' }, { call: '(() => { try { validateAge(-1); } catch (e) { return [e.name, e.message, e instanceof Error]; } })()', expect: ['ValidationError', 'bad age', true] }, { call: '(() => { try { validateAge(2.5); return "no throw"; } catch (e) { return e.name; } })()', expect: 'ValidationError' }],
    hint: 'Number.isInteger(age) && age >= 0 && age <= 150',
    solution: `class ValidationError extends Error {\n  constructor(msg) {\n    super(msg);\n    this.name = "ValidationError";\n  }\n}\n\nfunction validateAge(age) {\n  if (!Number.isInteger(age) || age < 0 || age > 150) throw new ValidationError("bad age");\n  return "ok";\n}\n` },
  { id: 'js-regex-basics', track: 'Modern JavaScript', title: 'Regular expressions',
    body: `<p>A regex describes a text pattern. <code>/\\b\\w{5,}\\b/g</code> = whole words of 5+ word characters, all matches. <code>"text".match(re)</code> returns all matches with the <code>g</code> flag (or <code>null</code> when none).</p>
<p><b>Your task:</b> <code>longWords(text)</code> returns all words with 5 or more letters, lowercased.</p>`,
    starter: `function longWords(text) {\n  \n}\n`,
    tests: [{ call: 'longWords("The Quick brown fox jumped")', expect: ['quick', 'brown', 'jumped'] }, { call: 'longWords("a b c")', expect: [] }],
    hint: '(text.match(/\\b[a-z]{5,}\\b/gi) || []).map(w => w.toLowerCase())',
    solution: `function longWords(text) {\n  return (text.match(/\\b[a-z]{5,}\\b/gi) || []).map(w => w.toLowerCase());\n}\n` },
);

/* ===================== hand-written: SQL (runs in Python's built-in sqlite3) ===================== */
(() => {
  const SETUP = `CREATE TABLE people (id INTEGER PRIMARY KEY, name TEXT, age INTEGER, city TEXT);
INSERT INTO people (name, age, city) VALUES
  ('Ada', 36, 'London'), ('Alan', 41, 'London'), ('Grace', 85, 'New York'),
  ('Linus', 54, 'Portland'), ('Margaret', 33, 'Boston');
CREATE TABLE orders (id INTEGER PRIMARY KEY, person_id INTEGER, item TEXT, price INTEGER);
INSERT INTO orders (person_id, item, price) VALUES
  (1, 'book', 12), (1, 'pen', 2), (2, 'laptop', 900), (3, 'book', 15), (5, 'lamp', 40);`;
  const head = `import sqlite3\n\nSETUP = """\n${SETUP}\n"""\n\ndef run_sql(sql):\n    db = sqlite3.connect(":memory:")\n    db.executescript(SETUP)\n    return [list(row) for row in db.execute(sql).fetchall()]\n\n# Tables: people(id, name, age, city) and orders(id, person_id, item, price)\n# Write your query between the triple quotes:\nQUERY = """\n`;
  const sql = (id, title, body, query, expect, hint) => LESSONS.push({ id: 'sql-' + id, lang: 'python', track: 'SQL', title, body: body + '<p class="info">Press <b>Check</b> to run your query. The tables are shown at the top of the code.</p>',
    starter: head + '\n"""\n\nprint(run_sql(QUERY))\n', tests: [{ call: 'run_sql(QUERY)', expect }], hint, solution: head + query + '\n"""\n' });
  sql('select', 'SELECT: read columns', '<p><code>SELECT col1, col2 FROM table</code> reads rows. <code>ORDER BY col</code> sorts them (without it, row order is not guaranteed).</p><p><b>Task:</b> every person’s <code>name</code>, ordered by <code>id</code>.</p>',
    'SELECT name FROM people ORDER BY id', [['Ada'], ['Alan'], ['Grace'], ['Linus'], ['Margaret']], 'SELECT name FROM people ORDER BY id');
  sql('where', 'WHERE: filter rows', '<p><code>WHERE</code> keeps rows matching a condition: <code>=</code>, <code>&lt;&gt;</code>, <code>&gt;</code>, <code>AND</code>, <code>OR</code>, <code>IN (...)</code>, <code>BETWEEN a AND b</code>. Strings use single quotes.</p><p><b>Task:</b> names of people older than 40, ordered by name.</p>',
    'SELECT name FROM people WHERE age > 40 ORDER BY name', [['Alan'], ['Grace'], ['Linus']], 'WHERE age > 40 ORDER BY name');
  sql('limit', 'ORDER BY ... LIMIT', '<p><code>ORDER BY col DESC</code> sorts high→low; <code>LIMIT n</code> keeps the first n rows — the classic “top N” query.</p><p><b>Task:</b> <code>name, age</code> of the 2 oldest people.</p>',
    'SELECT name, age FROM people ORDER BY age DESC LIMIT 2', [['Grace', 85], ['Linus', 54]], 'ORDER BY age DESC LIMIT 2');
  sql('count', 'COUNT and aggregates', '<p>Aggregates collapse many rows into one value: <code>COUNT(*)</code>, <code>SUM(col)</code>, <code>AVG(col)</code>, <code>MIN</code>, <code>MAX</code>.</p><p><b>Task:</b> how many people are there?</p>',
    'SELECT COUNT(*) FROM people', [[5]], 'SELECT COUNT(*) FROM people');
  sql('avg', 'AVG with WHERE', '<p>Aggregates work on the rows left after <code>WHERE</code>.</p><p><b>Task:</b> the average age of people in London.</p>',
    "SELECT AVG(age) FROM people WHERE city = 'London'", [[38.5]], "SELECT AVG(age) FROM people WHERE city = 'London'");
  sql('group-by', 'GROUP BY', '<p><code>GROUP BY col</code> makes one output row per distinct value, and aggregates run per group.</p><p><b>Task:</b> <code>city</code> and number of people in it, ordered by city.</p>',
    'SELECT city, COUNT(*) FROM people GROUP BY city ORDER BY city', [['Boston', 1], ['London', 2], ['New York', 1], ['Portland', 1]], 'SELECT city, COUNT(*) FROM people GROUP BY city ORDER BY city');
  sql('having', 'HAVING: filter groups', '<p><code>WHERE</code> filters rows <i>before</i> grouping; <code>HAVING</code> filters groups <i>after</i>.</p><p><b>Task:</b> cities with more than one person.</p>',
    'SELECT city FROM people GROUP BY city HAVING COUNT(*) > 1', [['London']], 'GROUP BY city HAVING COUNT(*) > 1');
  sql('join', 'INNER JOIN', '<p><code>JOIN</code> combines rows from two tables where a condition matches: <code>FROM orders o JOIN people p ON p.id = o.person_id</code>. Short aliases (o, p) keep it readable.</p><p><b>Task:</b> person name and item for every order, ordered by order id.</p>',
    'SELECT p.name, o.item FROM orders o JOIN people p ON p.id = o.person_id ORDER BY o.id', [['Ada', 'book'], ['Ada', 'pen'], ['Alan', 'laptop'], ['Grace', 'book'], ['Margaret', 'lamp']], 'JOIN people p ON p.id = o.person_id');
  sql('join-group', 'JOIN + GROUP BY', '<p>Joins and aggregates combine to answer real questions like “who spent the most?”. You can <code>ORDER BY</code> an alias.</p><p><b>Task:</b> each customer’s name and total spent, biggest first.</p>',
    'SELECT p.name, SUM(o.price) AS total FROM orders o JOIN people p ON p.id = o.person_id GROUP BY p.id ORDER BY total DESC', [['Alan', 900], ['Margaret', 40], ['Grace', 15], ['Ada', 14]], 'GROUP BY p.id ORDER BY total DESC');
  sql('left-join', 'LEFT JOIN: find missing', '<p><code>LEFT JOIN</code> keeps every row from the left table; where nothing matches, the right side is <code>NULL</code>. Test with <code>IS NULL</code> (never <code>= NULL</code>).</p><p><b>Task:</b> names of people with no orders.</p>',
    'SELECT p.name FROM people p LEFT JOIN orders o ON o.person_id = p.id WHERE o.id IS NULL', [['Linus']], 'LEFT JOIN ... WHERE o.id IS NULL');
  sql('like', 'LIKE patterns', '<p><code>LIKE</code> matches text: <code>%</code> = any run of characters, <code>_</code> = exactly one. In SQLite, LIKE ignores case for ASCII letters.</p><p><b>Task:</b> names starting with A, ordered by name.</p>',
    "SELECT name FROM people WHERE name LIKE 'A%' ORDER BY name", [['Ada'], ['Alan']], "WHERE name LIKE 'A%'");
  sql('distinct', 'DISTINCT', '<p><code>SELECT DISTINCT</code> removes duplicate rows from the result.</p><p><b>Task:</b> every different item ever ordered, alphabetically.</p>',
    'SELECT DISTINCT item FROM orders ORDER BY item', [['book'], ['lamp'], ['laptop'], ['pen']], 'SELECT DISTINCT item FROM orders ORDER BY item');
})();

/* ===================== practice problems, part 1 ===================== */
addProblems('Math', [
  ['add', 'a, b', 'return the sum of a and b.', [[2, 3, 5], [-1, 1, 0], [10, -20, -10]], 'return a + b;', 'return a + b', 'Use the + operator.'],
  ['isEven', 'n', 'return true if n is even.', [[4, true], [7, false], [0, true], [-2, true]], 'return n % 2 === 0;', 'return n % 2 == 0', 'A number is even when the remainder after dividing by 2 is 0.'],
  ['maxOfThree', 'a, b, c', 'return the largest of three numbers.', [[1, 5, 3, 5], [-1, -5, -3, -1], [7, 7, 2, 7]], 'return Math.max(a, b, c);', 'return max(a, b, c)', 'There is a built-in max.'],
  ['absolute', 'n', 'return the absolute value of n without using a built-in abs.', [[-5, 5], [3, 3], [0, 0]], 'return n < 0 ? -n : n;', 'return -n if n < 0 else n', 'If n is negative, flip its sign.'],
  ['celsiusToFahrenheit', 'c', 'convert Celsius to Fahrenheit (F = C × 9/5 + 32).', [[0, 32], [100, 212], [-40, -40], [37.5, 99.5]], 'return c * 9 / 5 + 32;', 'return c * 9 / 5 + 32', 'Multiply by 9/5 then add 32.'],
  ['sumDigits', 'n', 'return the sum of the digits of a non-negative integer.', [[123, 6], [0, 0], [9999, 36]], 'return String(n).split("").reduce((s, d) => s + Number(d), 0);', 'return sum(int(d) for d in str(n))', 'Turn the number into a string and add each digit.'],
  ['countDigits', 'n', 'return how many digits a non-negative integer has.', [[0, 1], [12345, 5], [7, 1]], 'return String(n).length;', 'return len(str(n))', 'The length of its string form.'],
  ['isPrime', 'n', 'return true if n is a prime number.', [[2, true], [1, false], [17, true], [21, false], [97, true], [0, false]], 'if (n < 2) return false;\nfor (let i = 2; i * i <= n; i++) if (n % i === 0) return false;\nreturn true;', 'if n < 2:\n    return False\ni = 2\nwhile i * i <= n:\n    if n % i == 0:\n        return False\n    i += 1\nreturn True', 'Only test divisors up to the square root of n.'],
  ['gcd', 'a, b', 'return the greatest common divisor (Euclid’s algorithm).', [[12, 18, 6], [17, 5, 1], [0, 9, 9]], 'while (b) [a, b] = [b, a % b];\nreturn a;', 'while b:\n    a, b = b, a % b\nreturn a', 'Replace (a, b) with (b, a % b) until b is 0.'],
  ['lcm', 'a, b', 'return the least common multiple of two positive integers.', [[4, 6, 12], [3, 5, 15], [7, 7, 7]], 'const g = (x, y) => (y ? g(y, x % y) : x);\nreturn (a * b) / g(a, b);', 'from math import gcd\nreturn a * b // gcd(a, b)', 'lcm(a, b) = a × b / gcd(a, b).'],
  ['factorial', 'n', 'return n! (0! is 1).', [[0, 1], [5, 120], [10, 3628800]], 'let r = 1;\nfor (let i = 2; i <= n; i++) r *= i;\nreturn r;', 'r = 1\nfor i in range(2, n + 1):\n    r *= i\nreturn r', 'Multiply 1 × 2 × … × n.'],
  ['nthFibonacci', 'n', 'return the nth Fibonacci number, where F(0) = 0 and F(1) = 1.', [[0, 0], [1, 1], [10, 55], [20, 6765]], 'let a = 0, b = 1;\nfor (let i = 0; i < n; i++) [a, b] = [b, a + b];\nreturn a;', 'a, b = 0, 1\nfor _ in range(n):\n    a, b = b, a + b\nreturn a', 'Keep two running values and shift them n times.'],
  ['isLeapYear', 'y', 'return true for leap years (divisible by 4, except centuries unless divisible by 400).', [[2000, true], [1900, false], [2024, true], [2023, false]], 'return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;', 'return (y % 4 == 0 and y % 100 != 0) or y % 400 == 0', 'Combine the three rules with and/or.'],
  ['clamp', 'x, lo, hi', 'return x limited to the range lo..hi.', [[5, 0, 10, 5], [-3, 0, 10, 0], [42, 0, 10, 10]], 'return Math.min(hi, Math.max(lo, x));', 'return min(hi, max(lo, x))', 'max with the low bound, then min with the high bound.'],
  ['average', 'nums', 'return the average of a non-empty list.', [[[1, 2, 3], 2], [[1, 2], 1.5], [[10], 10]], 'return nums.reduce((s, x) => s + x, 0) / nums.length;', 'return sum(nums) / len(nums)', 'Sum divided by count.'],
  ['sumRange', 'a, b', 'return the sum of all integers from a to b inclusive (a ≤ b).', [[1, 5, 15], [3, 3, 3], [-2, 2, 0]], 'let s = 0;\nfor (let i = a; i <= b; i++) s += i;\nreturn s;', 'return sum(range(a, b + 1))', 'Remember b is included.'],
  ['digitalRoot', 'n', 'repeatedly sum the digits until one digit remains.', [[16, 7], [942, 6], [0, 0]], 'while (n >= 10) n = String(n).split("").reduce((s, d) => s + Number(d), 0);\nreturn n;', 'while n >= 10:\n    n = sum(int(d) for d in str(n))\nreturn n', 'Loop while n has two or more digits.'],
  ['collatzSteps', 'n', 'count steps to reach 1: if even halve it, if odd do 3n + 1.', [[1, 0], [6, 8], [27, 111]], 'let s = 0;\nwhile (n !== 1) {\n  n = n % 2 ? 3 * n + 1 : n / 2;\n  s++;\n}\nreturn s;', 'steps = 0\nwhile n != 1:\n    n = 3 * n + 1 if n % 2 else n // 2\n    steps += 1\nreturn steps', 'A while loop with a counter.'],
  ['isPerfectSquare', 'n', 'return true if n (≥ 0) is a perfect square.', [[16, true], [15, false], [0, true], [1, true]], 'const r = Math.round(Math.sqrt(n));\nreturn r * r === n;', 'from math import isqrt\nreturn isqrt(n) ** 2 == n', 'Take the integer square root and square it back.'],
  ['percentOf', 'part, whole', 'return part as a percentage of whole, rounded to the nearest whole number.', [[1, 4, 25], [1, 3, 33], [2, 3, 67]], 'return Math.round(part / whole * 100);', 'return round(part / whole * 100)', 'part / whole × 100, then round. (Exact .5 ties round differently in the two languages, so they are not tested.)'],
  ['power', 'base, exp', 'return base raised to a non-negative integer exp using a loop (no ** or Math.pow).', [[2, 10, 1024], [5, 0, 1], [3, 3, 27]], 'let r = 1;\nfor (let i = 0; i < exp; i++) r *= base;\nreturn r;', 'r = 1\nfor _ in range(exp):\n    r *= base\nreturn r', 'Multiply exp times.'],
]);

addProblems('Strings', [
  ['reverseString', 's', 'return the string reversed.', [['abc', 'cba'], ['', ''], ['racecar', 'racecar']], 'return [...s].reverse().join("");', 'return s[::-1]', 'Characters → reverse → join.'],
  ['countChar', 's, ch', 'count how many times character ch appears in s.', [['banana', 'a', 3], ['hello', 'z', 0]], 'return s.split(ch).length - 1;', 'return s.count(ch)', 'Splitting on ch makes (count + 1) pieces.'],
  ['capitalizeWords', 's', 'capitalize the first letter of every space-separated word.', [['hello world', 'Hello World'], ['a b c', 'A B C'], ['', '']], 'return s.split(" ").map(w => (w ? w[0].toUpperCase() + w.slice(1) : w)).join(" ");', 'return " ".join(w[:1].upper() + w[1:] for w in s.split(" "))', 'Split on spaces, fix each word, join back.'],
  ['removeSpaces', 's', 'remove every space character.', [['a b  c', 'abc'], ['  ', '']], 'return s.replaceAll(" ", "");', 'return s.replace(" ", "")', 'Replace all " " with "".'],
  ['isAnagram', 'a, b', 'return true if a and b use the same letters (ignore case and spaces).', [['listen', 'silent', true], ['Dormitory', 'dirty room', true], ['abc', 'abd', false]], 'const norm = s => s.toLowerCase().replace(/\\s/g, "").split("").sort().join("");\nreturn norm(a) === norm(b);', 'norm = lambda s: sorted(s.lower().replace(" ", ""))\nreturn norm(a) == norm(b)', 'Normalise both strings, sort their letters, compare.'],
  ['reverseWords', 's', 'reverse the order of words (single spaces).', [['hello big world', 'world big hello'], ['one', 'one']], 'return s.split(" ").reverse().join(" ");', 'return " ".join(reversed(s.split(" ")))', 'Split into words, reverse the list, join.'],
  ['longestWord', 's', 'return the longest word (the first one on ties).', [['the quick brown fox', 'quick'], ['a bb cc', 'bb']], 'return s.split(" ").reduce((best, w) => (w.length > best.length ? w : best), "");', 'best = ""\nfor w in s.split(" "):\n    if len(w) > len(best):\n        best = w\nreturn best', 'Only replace the best when strictly longer.'],
  ['firstNonRepeating', 's', 'return the first character that appears exactly once, or null.', [['swiss', 'w'], ['aabb', null], ['abc', 'a']], 'for (const c of s) if (s.indexOf(c) === s.lastIndexOf(c)) return c;\nreturn null;', 'for c in s:\n    if s.count(c) == 1:\n        return c\nreturn None', 'A character appears once if its first and last positions match.'],
  ['camelToSnake', 's', 'convert camelCase to snake_case.', [['helloWorld', 'hello_world'], ['getUserName', 'get_user_name'], ['already', 'already']], 'return s.replace(/[A-Z]/g, c => "_" + c.toLowerCase());', 'return "".join("_" + c.lower() if c.isupper() else c for c in s)', 'Each capital becomes "_" + lowercase.'],
  ['snakeToCamel', 's', 'convert snake_case to camelCase.', [['hello_world', 'helloWorld'], ['get_user_name', 'getUserName'], ['x', 'x']], 'return s.replace(/_([a-z])/g, (_, c) => c.toUpperCase());', 'parts = s.split("_")\nreturn parts[0] + "".join(p[:1].upper() + p[1:] for p in parts[1:])', 'Capitalize every part after the first.'],
  ['truncate', 's, n', 'if s is longer than n characters, keep n characters and add "...".', [['hello world', 5, 'hello...'], ['hi', 5, 'hi'], ['exact', 5, 'exact']], 'return s.length > n ? s.slice(0, n) + "..." : s;', 'return s[:n] + "..." if len(s) > n else s', 'Compare the length first.'],
  ['padLeft', 's, width, ch', 'pad s on the left with ch until it is width characters long.', [['7', 3, '0', '007'], ['abc', 2, '*', 'abc']], 'return s.padStart(width, ch);', 'return s.rjust(width, ch)', 'JS: padStart. Python: rjust.'],
  ['countWords', 's', 'count words separated by any amount of whitespace.', [['hello world', 2], ['  many   spaces here ', 3], ['', 0]], 'return s.split(/\\s+/).filter(Boolean).length;', 'return len(s.split())', 'Split on runs of whitespace and ignore empty pieces.'],
  ['acronym', 's', 'build an uppercase acronym from the first letter of each word.', [['portable network graphics', 'PNG'], ['as soon as possible', 'ASAP']], 'return s.split(" ").filter(Boolean).map(w => w[0].toUpperCase()).join("");', 'return "".join(w[0].upper() for w in s.split())', 'First letter of each word, uppercased.'],
  ['caesar', 's, shift', 'shift each lowercase letter forward by shift (wrapping z→a); leave other characters alone.', [['abc', 1, 'bcd'], ['xyz', 3, 'abc'], ['hello, world', 13, 'uryyb, jbeyq']], 'return s.replace(/[a-z]/g, c => String.fromCharCode((c.charCodeAt(0) - 97 + shift) % 26 + 97));', 'return "".join(chr((ord(c) - 97 + shift) % 26 + 97) if "a" <= c <= "z" else c for c in s)', 'Turn the letter into 0–25, add shift, wrap with % 26, turn back.'],
  ['compress', 's', 'run-length encode: "aaabbc" → "a3b2c1".', [['aaabbc', 'a3b2c1'], ['', ''], ['abc', 'a1b1c1']], 'let out = "";\nfor (let i = 0; i < s.length; ) {\n  let j = i;\n  while (s[j] === s[i]) j++;\n  out += s[i] + (j - i);\n  i = j;\n}\nreturn out;', 'out = ""\ni = 0\nwhile i < len(s):\n    j = i\n    while j < len(s) and s[j] == s[i]:\n        j += 1\n    out += s[i] + str(j - i)\n    i = j\nreturn out', 'Find where each run ends, write char + run length.'],
  ['isPalindromeNumber', 'n', 'return true if the integer reads the same backwards (negatives never do).', [[121, true], [-121, false], [10, false]], 'return String(n) === String(n).split("").reverse().join("");', 'return str(n) == str(n)[::-1]', 'Compare its string with the reversed string.'],
  ['removeVowels', 's', 'remove all vowels (a, e, i, o, u, any case).', [['hello world', 'hll wrld'], ['AEIOUxyz', 'xyz']], 'return s.replace(/[aeiou]/gi, "");', 'return "".join(c for c in s if c.lower() not in "aeiou")', 'Keep only characters that are not vowels.'],
  ['countUpperCase', 's', 'count the uppercase letters A–Z.', [['Hello World', 2], ['abc', 0], ['ABC', 3]], 'return (s.match(/[A-Z]/g) || []).length;', 'return sum(1 for c in s if "A" <= c <= "Z")', 'Count characters between A and Z.'],
  ['isPangram', 's', 'return true if s contains every letter a–z at least once.', [['The quick brown fox jumps over the lazy dog', true], ['hello', false]], 'return new Set(s.toLowerCase().replace(/[^a-z]/g, "")).size === 26;', 'return set("abcdefghijklmnopqrstuvwxyz") <= set(s.lower())', 'Collect the distinct letters and count them.'],
  ['repeatString', 's, n', 'return s repeated n times, using a loop.', [['ab', 3, 'ababab'], ['x', 0, '']], 'let out = "";\nfor (let i = 0; i < n; i++) out += s;\nreturn out;', 'out = ""\nfor _ in range(n):\n    out += s\nreturn out', 'Append s n times.'],
  ['longestCommonPrefix', 'words', 'return the longest prefix shared by all words ("" if none).', [[['flower', 'flow', 'flight'], 'fl'], [['dog', 'racecar', 'car'], ''], [['same'], 'same']], 'let p = words[0] || "";\nfor (const w of words) while (!w.startsWith(p)) p = p.slice(0, -1);\nreturn p;', 'p = words[0] if words else ""\nfor w in words:\n    while not w.startswith(p):\n        p = p[:-1]\nreturn p', 'Start with the first word and shorten it until every word starts with it.'],
]);

addProblems('Arrays', [
  ['sumArray', 'nums', 'return the sum of the list (0 when empty).', [[[1, 2, 3], 6], [[], 0], [[-1, 1], 0]], 'return nums.reduce((s, x) => s + x, 0);', 'return sum(nums)', 'Add every element.'],
  ['maxValue', 'nums', 'return the largest value of a non-empty list without a built-in max.', [[[3, 9, 2], 9], [[-5, -2], -2]], 'let best = nums[0];\nfor (const x of nums) if (x > best) best = x;\nreturn best;', 'best = nums[0]\nfor x in nums:\n    if x > best:\n        best = x\nreturn best', 'Start from the first element, not 0 (lists can be all negative).'],
  ['unique', 'arr', 'remove duplicates, keeping the first occurrence order.', [[[1, 2, 2, 3, 1], [1, 2, 3]], [[], []]], 'return [...new Set(arr)];', 'return list(dict.fromkeys(arr))', 'Sets/dicts remember insertion order.'],
  ['flattenOnce', 'arr', 'flatten one level of nesting.', [[[[1, [2]], [3]], [1, [2], 3]], [[[1, 2], 3], [1, 2, 3]]], 'return arr.flat();', 'out = []\nfor x in arr:\n    if isinstance(x, list):\n        out.extend(x)\n    else:\n        out.append(x)\nreturn out', 'Spread inner lists into the result; keep other values as they are.'],
  ['chunk', 'arr, size', 'split the list into chunks of the given size (the last may be shorter).', [[[1, 2, 3, 4, 5], 2, [[1, 2], [3, 4], [5]]], [[], 3, []]], 'const out = [];\nfor (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));\nreturn out;', 'return [arr[i:i + size] for i in range(0, len(arr), size)]', 'Step through the list by size and slice.'],
  ['zipPairs', 'a, b', 'pair up items by position, stopping at the shorter list.', [[[1, 2, 3], ['a', 'b'], [[1, 'a'], [2, 'b']]], [[], [1], []]], 'return a.slice(0, Math.min(a.length, b.length)).map((x, i) => [x, b[i]]);', 'return [[x, y] for x, y in zip(a, b)]', 'Python has zip; in JS map over the shorter length.'],
  ['rotateRight', 'arr, k', 'rotate the list right by k steps.', [[[1, 2, 3, 4, 5], 2, [4, 5, 1, 2, 3]], [[1, 2], 0, [1, 2]], [[1, 2, 3], 4, [3, 1, 2]], [[], 3, []]], 'if (!arr.length) return [];\nk %= arr.length;\nreturn [...arr.slice(arr.length - k), ...arr.slice(0, arr.length - k)];', 'if not arr:\n    return []\nk %= len(arr)\nreturn arr[len(arr) - k:] + arr[:len(arr) - k]', 'k can be bigger than the length: use k % length.'],
  ['secondLargest', 'nums', 'return the second largest distinct value, or null.', [[[3, 1, 4, 4, 2], 3], [[5, 5], null], [[1, 2], 1]], 'const u = [...new Set(nums)].sort((a, b) => b - a);\nreturn u.length > 1 ? u[1] : null;', 'u = sorted(set(nums), reverse=True)\nreturn u[1] if len(u) > 1 else None', 'Remove duplicates, sort descending, take index 1.'],
  ['removeValue', 'arr, v', 'return a new list without any element equal to v.', [[[1, 2, 1, 3], 1, [2, 3]], [[4], 9, [4]]], 'return arr.filter(x => x !== v);', 'return [x for x in arr if x != v]', 'Filter.'],
  ['indexesOf', 'arr, v', 'return every index where v appears.', [[[1, 2, 1, 3, 1], 1, [0, 2, 4]], [[5], 9, []]], 'return arr.flatMap((x, i) => (x === v ? [i] : []));', 'return [i for i, x in enumerate(arr) if x == v]', 'Loop with the index.'],
  ['runningSum', 'nums', 'return the running (cumulative) sums.', [[[1, 2, 3, 4], [1, 3, 6, 10]], [[], []]], 'let s = 0;\nreturn nums.map(x => (s += x));', 'out, s = [], 0\nfor x in nums:\n    s += x\n    out.append(s)\nreturn out', 'Keep a running total.'],
  ['productExceptSelf', 'nums', 'for each index, the product of all other elements (no division).', [[[1, 2, 3, 4], [24, 12, 8, 6]], [[2, 3], [3, 2]]], 'const out = Array(nums.length).fill(1);\nlet left = 1, right = 1;\nfor (let i = 0; i < nums.length; i++) { out[i] *= left; left *= nums[i]; }\nfor (let i = nums.length - 1; i >= 0; i--) { out[i] *= right; right *= nums[i]; }\nreturn out;', 'n = len(nums)\nout = [1] * n\nleft = right = 1\nfor i in range(n):\n    out[i] *= left\n    left *= nums[i]\nfor i in range(n - 1, -1, -1):\n    out[i] *= right\n    right *= nums[i]\nreturn out', 'Multiply the product of everything to the left by everything to the right.'],
  ['mergeSorted', 'a, b', 'merge two sorted lists into one sorted list.', [[[1, 3, 5], [2, 4, 6], [1, 2, 3, 4, 5, 6]], [[], [1], [1]], [[1, 1], [1], [1, 1, 1]]], 'const out = [];\nlet i = 0, j = 0;\nwhile (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]);\nreturn out.concat(a.slice(i), b.slice(j));', 'out, i, j = [], 0, 0\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]:\n        out.append(a[i]); i += 1\n    else:\n        out.append(b[j]); j += 1\nreturn out + a[i:] + b[j:]', 'Two pointers: always take the smaller front item.'],
  ['intersection', 'a, b', 'items in both lists, unique, in the order of a.', [[[1, 2, 2, 3], [2, 3, 4], [2, 3]], [[1], [2], []]], 'const B = new Set(b);\nreturn [...new Set(a.filter(x => B.has(x)))];', 'out = []\nfor x in a:\n    if x in b and x not in out:\n        out.append(x)\nreturn out', 'Put b in a set for fast lookups.'],
  ['difference', 'a, b', 'items of a that are not in b.', [[[1, 2, 3, 4], [2, 4], [1, 3]], [[1], [], [1]]], 'const B = new Set(b);\nreturn a.filter(x => !B.has(x));', 's = set(b)\nreturn [x for x in a if x not in s]', 'Filter a by "not in b".'],
  ['moveZeros', 'nums', 'move every 0 to the end, keeping the other order.', [[[0, 1, 0, 3, 12], [1, 3, 12, 0, 0]], [[0], [0]]], 'const nz = nums.filter(x => x !== 0);\nreturn [...nz, ...Array(nums.length - nz.length).fill(0)];', 'nz = [x for x in nums if x != 0]\nreturn nz + [0] * (len(nums) - len(nz))', 'Non-zeros first, then the right number of zeros.'],
  ['countGreater', 'nums, t', 'count elements strictly greater than t.', [[[1, 5, 8, 2], 3, 2], [[], 0, 0]], 'return nums.filter(x => x > t).length;', 'return sum(1 for x in nums if x > t)', 'Filter and count.'],
  ['minMax', 'nums', 'return [smallest, largest] of a non-empty list.', [[[3, 1, 9, 4], [1, 9]], [[7], [7, 7]]], 'return [Math.min(...nums), Math.max(...nums)];', 'return [min(nums), max(nums)]', 'Built-ins do it.'],
  ['isSorted', 'nums', 'return true if the list is in non-decreasing order.', [[[1, 2, 2, 5], true], [[3, 1], false], [[], true]], 'return nums.every((x, i) => i === 0 || nums[i - 1] <= x);', 'return all(nums[i - 1] <= nums[i] for i in range(1, len(nums)))', 'Compare each pair of neighbours.'],
  ['lastN', 'arr, n', 'return the last n items (all of them if n is larger, none if n is 0).', [[[1, 2, 3, 4], 2, [3, 4]], [[1], 5, [1]], [[1, 2], 0, []]], 'return n ? arr.slice(-n) : [];', 'return arr[-n:] if n else []', 'Careful: slice(-0) / [-0:] returns everything.'],
  ['pairSums', 'nums, target', 'count pairs (i < j) whose values add up to target.', [[[1, 2, 3, 4, 3], 6, 2], [[1, 1, 1], 2, 3]], 'let c = 0;\nfor (let i = 0; i < nums.length; i++)\n  for (let j = i + 1; j < nums.length; j++) if (nums[i] + nums[j] === target) c++;\nreturn c;', 'c = 0\nfor i in range(len(nums)):\n    for j in range(i + 1, len(nums)):\n        if nums[i] + nums[j] == target:\n            c += 1\nreturn c', 'Check every pair once with j starting at i + 1.'],
  ['makeRange', 'start, end, step', 'list numbers from start up to (not including) end by step (step may be negative).', [[0, 5, 1, [0, 1, 2, 3, 4]], [10, 0, -3, [10, 7, 4, 1]], [3, 3, 1, []]], 'const out = [];\nfor (let i = start; step > 0 ? i < end : i > end; i += step) out.push(i);\nreturn out;', 'return list(range(start, end, step))', 'Python has range; in JS the loop condition depends on the step’s sign.'],
]);

addProblems('Objects', [
  ['countBy', 'words', 'count each word, keys in first-appearance order.', [[['a', 'b', 'a'], { a: 2, b: 1 }], [[], {}]], 'const out = {};\nfor (const w of words) out[w] = (out[w] || 0) + 1;\nreturn out;', 'out = {}\nfor w in words:\n    out[w] = out.get(w, 0) + 1\nreturn out', 'Read the old count with a default of 0.'],
  ['invert', 'obj', 'swap keys and values.', [[{ a: 'x', b: 'y' }, { x: 'a', y: 'b' }], [{}, {}]], 'return Object.fromEntries(Object.entries(obj).map(([k, v]) => [v, k]));', 'return {v: k for k, v in obj.items()}', 'Build a new object from [value, key] pairs.'],
  ['pick', 'obj, keys', 'return a new object with only the listed keys that exist.', [[{ a: 1, b: 2, c: 3 }, ['a', 'c'], { a: 1, c: 3 }], [{ a: 1 }, ['z'], {}]], 'const out = {};\nfor (const k of keys) if (k in obj) out[k] = obj[k];\nreturn out;', 'return {k: obj[k] for k in keys if k in obj}', 'Loop the keys and copy the ones present.'],
  ['merge', 'a, b', 'merge two objects; b’s values win on conflicts.', [[{ a: 1, b: 2 }, { b: 3, c: 4 }, { a: 1, b: 3, c: 4 }]], 'return { ...a, ...b };', 'return {**a, **b}', 'Spread both, b last.'],
  ['groupByFirstLetter', 'words', 'group words by their first letter.', [[['apple', 'avocado', 'banana'], { a: ['apple', 'avocado'], b: ['banana'] }], [[], {}]], 'const out = {};\nfor (const w of words) (out[w[0]] ||= []).push(w);\nreturn out;', 'out = {}\nfor w in words:\n    out.setdefault(w[0], []).append(w)\nreturn out', 'Create the list the first time you see a letter.'],
  ['keyOfMax', 'obj', 'return the key with the biggest value (first on ties), or null if empty.', [[{ a: 3, b: 9, c: 2 }, 'b'], [{}, null], [{ x: 1, y: 1 }, 'x']], 'let best = null;\nfor (const k in obj) if (best === null || obj[k] > obj[best]) best = k;\nreturn best;', 'return max(obj, key=obj.get) if obj else None', 'Track the best key while looping.'],
  ['sortedKeys', 'obj', 'return the keys sorted alphabetically.', [[{ b: 1, a: 2, c: 3 }, ['a', 'b', 'c']]], 'return Object.keys(obj).sort();', 'return sorted(obj)', 'Get the keys, sort them.'],
  ['toPairs', 'obj', 'return [key, value] pairs.', [[{ x: 1, y: 2 }, [['x', 1], ['y', 2]]]], 'return Object.entries(obj);', 'return [[k, v] for k, v in obj.items()]', 'JS: Object.entries. Python: items().'],
  ['fromPairs', 'pairs', 'build an object from [key, value] pairs.', [[[['x', 1], ['y', 2]], { x: 1, y: 2 }], [[], {}]], 'return Object.fromEntries(pairs);', 'return {k: v for k, v in pairs}', 'JS: Object.fromEntries. Python: dict comprehension.'],
  ['wordLengths', 'words', 'map each word to its length.', [[['hi', 'hello'], { hi: 2, hello: 5 }]], 'return Object.fromEntries(words.map(w => [w, w.length]));', 'return {w: len(w) for w in words}', 'Pairs of [word, length].'],
  ['getPath', 'obj, path', 'read a nested value by a dotted path like "a.b.c"; return null if any step is missing.', [[{ a: { b: { c: 42 } } }, 'a.b.c', 42], [{ a: {} }, 'a.x.y', null], [{ a: 0 }, 'a', 0]], 'let cur = obj;\nfor (const k of path.split(".")) {\n  if (cur === null || typeof cur !== "object" || !(k in cur)) return null;\n  cur = cur[k];\n}\nreturn cur;', 'cur = obj\nfor k in path.split("."):\n    if not isinstance(cur, dict) or k not in cur:\n        return None\n    cur = cur[k]\nreturn cur', 'Walk one key at a time and stop if it is missing.'],
  ['withDefaults', 'obj, defaults', 'fill in missing keys from defaults (keys in defaults order, extra keys after).', [[{ a: 1 }, { a: 0, b: 2 }, { a: 1, b: 2 }], [{}, { x: 1 }, { x: 1 }]], 'return { ...defaults, ...obj };', 'return {**defaults, **obj}', 'Spread defaults first, then obj on top.'],
  ['countTypes', 'arr', 'count numbers, strings and everything else. Note: in Python, True/False are ints — count them as "other".', [[[1, 'a', 2, null, true], { number: 2, string: 1, other: 2 }]], 'const out = { number: 0, string: 0, other: 0 };\nfor (const x of arr) out[typeof x === "number" ? "number" : typeof x === "string" ? "string" : "other"]++;\nreturn out;', 'out = {"number": 0, "string": 0, "other": 0}\nfor x in arr:\n    if isinstance(x, bool) or x is None:\n        out["other"] += 1\n    elif isinstance(x, (int, float)):\n        out["number"] += 1\n    elif isinstance(x, str):\n        out["string"] += 1\n    else:\n        out["other"] += 1\nreturn out', 'JS: typeof. Python: isinstance — check bool before int.'],
  ['sumValues', 'obj', 'add up all the values.', [[{ a: 1, b: 2 }, 3], [{}, 0]], 'return Object.values(obj).reduce((s, x) => s + x, 0);', 'return sum(obj.values())', 'Sum the values.'],
  ['filterByValue', 'obj, min', 'keep only entries whose value is at least min.', [[{ a: 1, b: 5, c: 3 }, 3, { b: 5, c: 3 }]], 'return Object.fromEntries(Object.entries(obj).filter(([, v]) => v >= min));', 'return {k: v for k, v in obj.items() if v >= min}', 'Filter the entries.'],
  ['inventoryValue', 'items', 'items are {name, price, qty}; return the total value.', [[[{ name: 'pen', price: 2, qty: 3 }, { name: 'cup', price: 5, qty: 1 }], 11], [[], 0]], 'return items.reduce((s, i) => s + i.price * i.qty, 0);', 'return sum(i["price"] * i["qty"] for i in items)', 'price × qty for each item, summed.'],
  ['namesOver', 'people, age', 'names of people older than age, in input order.', [[[{ name: 'A', age: 20 }, { name: 'B', age: 15 }], 18, ['A']]], 'return people.filter(p => p.age > age).map(p => p.name);', 'return [p["name"] for p in people if p["age"] > age]', 'Filter then map to names.'],
  ['countTrue', 'obj', 'count the values that are exactly true.', [[{ a: true, b: false, c: true }, 2], [{}, 0]], 'return Object.values(obj).filter(v => v === true).length;', 'return sum(1 for v in obj.values() if v is True)', 'Filter values equal to true.'],
]);

addProblems('Loops', [
  ['fizzBuzzOne', 'n', 'return "Fizz" for multiples of 3, "Buzz" for 5, "FizzBuzz" for both, otherwise the number as a string.', [[3, 'Fizz'], [5, 'Buzz'], [15, 'FizzBuzz'], [7, '7']], 'return n % 15 === 0 ? "FizzBuzz" : n % 3 === 0 ? "Fizz" : n % 5 === 0 ? "Buzz" : String(n);', 'if n % 15 == 0:\n    return "FizzBuzz"\nif n % 3 == 0:\n    return "Fizz"\nif n % 5 == 0:\n    return "Buzz"\nreturn str(n)', 'Test 15 first.'],
  ['multiplicationRow', 'n, upto', 'return [n×1, n×2, …, n×upto].', [[3, 5, [3, 6, 9, 12, 15]], [2, 0, []]], 'return Array.from({ length: upto }, (_, i) => n * (i + 1));', 'return [n * i for i in range(1, upto + 1)]', 'Loop i from 1 to upto.'],
  ['triangleNumbers', 'n', 'return the first n triangle numbers (1, 3, 6, 10, …).', [[5, [1, 3, 6, 10, 15]], [0, []]], 'const out = [];\nlet t = 0;\nfor (let i = 1; i <= n; i++) out.push((t += i));\nreturn out;', 'out, t = [], 0\nfor i in range(1, n + 1):\n    t += i\n    out.append(t)\nreturn out', 'Each one adds the next integer.'],
  ['staircase', 'n', 'return n strings: "#", "##", … up to n hashes.', [[3, ['#', '##', '###']], [0, []]], 'return Array.from({ length: n }, (_, i) => "#".repeat(i + 1));', 'return ["#" * i for i in range(1, n + 1)]', 'Row i has i hashes.'],
  ['countdown', 'n', 'return [n, n-1, …, 0].', [[3, [3, 2, 1, 0]], [0, [0]]], 'const out = [];\nfor (let i = n; i >= 0; i--) out.push(i);\nreturn out;', 'return list(range(n, -1, -1))', 'Count down to and including 0.'],
  ['sumMultiples', 'n', 'sum all multiples of 3 or 5 below n.', [[10, 23], [1, 0], [20, 78]], 'let s = 0;\nfor (let i = 1; i < n; i++) if (i % 3 === 0 || i % 5 === 0) s += i;\nreturn s;', 'return sum(i for i in range(1, n) if i % 3 == 0 or i % 5 == 0)', 'Below n means n itself is not included.'],
  ['digits', 'n', 'return the digits of a non-negative integer as a list.', [[1234, [1, 2, 3, 4]], [0, [0]]], 'return String(n).split("").map(Number);', 'return [int(d) for d in str(n)]', 'Convert to a string first.'],
  ['toBinary', 'n', 'return the binary representation of a non-negative integer as a string.', [[5, '101'], [0, '0'], [255, '11111111']], 'return n.toString(2);', 'return bin(n)[2:]', 'JS: toString(2). Python: bin() without the "0b".'],
  ['primesUpTo', 'n', 'return all primes ≤ n (Sieve of Eratosthenes).', [[10, [2, 3, 5, 7]], [1, []], [20, [2, 3, 5, 7, 11, 13, 17, 19]]], 'const isP = Array(n + 1).fill(true);\nconst out = [];\nfor (let i = 2; i <= n; i++) {\n  if (!isP[i]) continue;\n  out.push(i);\n  for (let j = i * i; j <= n; j += i) isP[j] = false;\n}\nreturn out;', 'if n < 2:\n    return []\nis_p = [True] * (n + 1)\nout = []\nfor i in range(2, n + 1):\n    if is_p[i]:\n        out.append(i)\n        for j in range(i * i, n + 1, i):\n            is_p[j] = False\nreturn out', 'Cross out multiples of each prime, starting at i × i.'],
  ['perfectNumbers', 'limit', 'return all perfect numbers ≤ limit (equal to the sum of their proper divisors).', [[30, [6, 28]], [5, []]], 'const out = [];\nfor (let n = 2; n <= limit; n++) {\n  let s = 1;\n  for (let d = 2; d * d <= n; d++) if (n % d === 0) s += d + (d * d === n ? 0 : n / d);\n  if (s === n) out.push(n);\n}\nreturn out;', 'out = []\nfor n in range(2, limit + 1):\n    s = 1\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            s += d + (0 if d * d == n else n // d)\n        d += 1\n    if s == n:\n        out.append(n)\nreturn out', 'Divisors come in pairs (d, n/d).'],
  ['isArmstrong', 'n', 'true if n equals the sum of its digits each raised to the number of digits (153 = 1³+5³+3³).', [[153, true], [370, true], [123, false], [9, true]], 'const d = String(n).split("");\nreturn d.reduce((s, x) => s + Number(x) ** d.length, 0) === n;', 'd = str(n)\nreturn sum(int(x) ** len(d) for x in d) == n', 'Count the digits first.'],
  ['isHappy', 'n', 'repeatedly replace n with the sum of squares of its digits; happy numbers reach 1.', [[19, true], [2, false], [7, true]], 'const seen = new Set();\nwhile (n !== 1 && !seen.has(n)) {\n  seen.add(n);\n  n = String(n).split("").reduce((s, d) => s + d * d, 0);\n}\nreturn n === 1;', 'seen = set()\nwhile n != 1 and n not in seen:\n    seen.add(n)\n    n = sum(int(d) ** 2 for d in str(n))\nreturn n == 1', 'Remember values you have seen to detect a loop.'],
  ['reverseNumber', 'n', 'reverse the digits of a non-negative integer (120 → 21).', [[123, 321], [120, 21], [0, 0]], 'return Number(String(n).split("").reverse().join(""));', 'return int(str(n)[::-1])', 'Reverse the string, convert back to a number.'],
  ['sumOfSquares', 'n', 'return 1² + 2² + … + n².', [[3, 14], [0, 0]], 'let s = 0;\nfor (let i = 1; i <= n; i++) s += i * i;\nreturn s;', 'return sum(i * i for i in range(1, n + 1))', 'Add i × i.'],
  ['everyOther', 'arr', 'return items at even indexes (0, 2, 4, …).', [[[1, 2, 3, 4, 5], [1, 3, 5]], [[], []]], 'return arr.filter((_, i) => i % 2 === 0);', 'return arr[::2]', 'Python slicing has a step.'],
  ['alternatingCase', 's', 'uppercase characters at even indexes, lowercase at odd.', [['hello', 'HeLlO'], ['ABC', 'AbC']], 'return [...s].map((c, i) => (i % 2 ? c.toLowerCase() : c.toUpperCase())).join("");', 'return "".join(c.lower() if i % 2 else c.upper() for i, c in enumerate(s))', 'Use the index to decide.'],
  ['chessRow', 'n', 'return a string of n characters alternating "#" and "." starting with "#".', [[5, '#.#.#'], [0, '']], 'let s = "";\nfor (let i = 0; i < n; i++) s += i % 2 ? "." : "#";\nreturn s;', 'return "".join("." if i % 2 else "#" for i in range(n))', 'Even positions are "#".'],
  ['nestedSum', 'matrix', 'sum every number in a list of lists.', [[[[1, 2], [3, 4]], 10], [[[], [5]], 5]], 'let s = 0;\nfor (const row of matrix) for (const x of row) s += x;\nreturn s;', 'return sum(sum(row) for row in matrix)', 'A loop inside a loop.'],
]);

addProblems('Recursion', [
  ['sumListRec', 'nums', 'sum a list recursively (no loops).', [[[1, 2, 3], 6], [[], 0]], 'return nums.length ? nums[0] + sumListRec(nums.slice(1)) : 0;', 'return nums[0] + sum_list_rec(nums[1:]) if nums else 0', 'first + sum of the rest; empty list → 0.'],
  ['powerRec', 'b, e', 'compute b^e recursively using fast exponentiation (halve e each time).', [[2, 10, 1024], [7, 0, 1], [3, 5, 243]], 'if (e === 0) return 1;\nconst half = powerRec(b, Math.floor(e / 2));\nreturn e % 2 ? half * half * b : half * half;', 'if e == 0:\n    return 1\nhalf = power_rec(b, e // 2)\nreturn half * half * b if e % 2 else half * half', 'b^e = (b^(e/2))², times b if e is odd.'],
  ['deepFlatten', 'arr', 'flatten any depth of nesting.', [[[1, [2, [3, [4]]], 5], [1, 2, 3, 4, 5]], [[], []]], 'return arr.reduce((out, x) => out.concat(Array.isArray(x) ? deepFlatten(x) : [x]), []);', 'out = []\nfor x in arr:\n    if isinstance(x, list):\n        out.extend(deep_flatten(x))\n    else:\n        out.append(x)\nreturn out', 'If an item is a list, flatten it first.'],
  ['permutations', 's', 'return all unique orderings of the string’s characters, sorted.', [['abc', ['abc', 'acb', 'bac', 'bca', 'cab', 'cba']], ['aab', ['aab', 'aba', 'baa']], ['', ['']]], 'if (s.length <= 1) return [s];\nconst out = new Set();\nfor (let i = 0; i < s.length; i++)\n  for (const p of permutations(s.slice(0, i) + s.slice(i + 1))) out.add(s[i] + p);\nreturn [...out].sort();', 'if len(s) <= 1:\n    return [s]\nout = set()\nfor i in range(len(s)):\n    for p in permutations(s[:i] + s[i + 1:]):\n        out.add(s[i] + p)\nreturn sorted(out)', 'Pick each character as the first, permute the rest.'],
  ['countSubsetsWithSum', 'nums, target', 'count subsets (by position) whose sum equals target.', [[[1, 2, 3], 3, 2], [[2, 2], 2, 2], [[], 0, 1]], 'const go = (i, t) => (i === nums.length ? (t === 0 ? 1 : 0) : go(i + 1, t) + go(i + 1, t - nums[i]));\nreturn go(0, target);', 'def go(i, t):\n    if i == len(nums):\n        return 1 if t == 0 else 0\n    return go(i + 1, t) + go(i + 1, t - nums[i])\nreturn go(0, target)', 'For each item: skip it or take it.'],
  ['hanoiMoves', 'n', 'minimum moves to solve the Towers of Hanoi with n disks.', [[1, 1], [3, 7], [10, 1023], [0, 0]], 'return n === 0 ? 0 : 2 * hanoiMoves(n - 1) + 1;', 'return 0 if n == 0 else 2 * hanoi_moves(n - 1) + 1', 'Move n−1 away, move the big disk, move n−1 back.'],
  ['binarySearchRec', 'arr, t', 'recursive binary search in a sorted list; return the index or -1.', [[[1, 3, 5, 7], 5, 2], [[1, 3], 4, -1], [[], 1, -1]], 'const go = (lo, hi) => {\n  if (lo > hi) return -1;\n  const mid = Math.floor((lo + hi) / 2);\n  if (arr[mid] === t) return mid;\n  return arr[mid] < t ? go(mid + 1, hi) : go(lo, mid - 1);\n};\nreturn go(0, arr.length - 1);', 'def go(lo, hi):\n    if lo > hi:\n        return -1\n    mid = (lo + hi) // 2\n    if arr[mid] == t:\n        return mid\n    return go(mid + 1, hi) if arr[mid] < t else go(lo, mid - 1)\nreturn go(0, len(arr) - 1)', 'A helper that takes the current lo and hi.'],
  ['isPalindromeRec', 's', 'check a palindrome recursively.', [['racecar', true], ['ab', false], ['', true]], 'if (s.length < 2) return true;\nreturn s[0] === s[s.length - 1] && isPalindromeRec(s.slice(1, -1));', 'if len(s) < 2:\n    return True\nreturn s[0] == s[-1] and is_palindrome_rec(s[1:-1])', 'Ends match and the middle is a palindrome.'],
  ['reverseRec', 's', 'reverse a string recursively.', [['abc', 'cba'], ['', '']], 'return s ? reverseRec(s.slice(1)) + s[0] : "";', 'return reverse_rec(s[1:]) + s[0] if s else ""', 'reverse(rest) + first.'],
  ['depth', 'arr', 'return how deeply a list is nested ([] has depth 1).', [[[1, [2, [3]]], 3], [[], 1], [[1, 2], 1]], 'return 1 + Math.max(0, ...arr.filter(Array.isArray).map(depth));', 'return 1 + max([depth(x) for x in arr if isinstance(x, list)], default=0)', '1 + the deepest child list.'],
  ['sumDigitsRec', 'n', 'sum the digits of a non-negative integer recursively.', [[1234, 10], [0, 0]], 'return n < 10 ? n : (n % 10) + sumDigitsRec(Math.floor(n / 10));', 'return n if n < 10 else n % 10 + sum_digits_rec(n // 10)', 'Last digit + sum of the rest.'],
  ['gcdRec', 'a, b', 'greatest common divisor, recursively.', [[48, 18, 6], [7, 0, 7]], 'return b === 0 ? a : gcdRec(b, a % b);', 'return a if b == 0 else gcd_rec(b, a % b)', 'gcd(a, b) = gcd(b, a % b).'],
  ['fibMemo', 'n', 'nth Fibonacci number with memoization (fast for n = 50).', [[50, 12586269025], [0, 0], [1, 1]], 'const memo = new Map();\nconst f = k => {\n  if (k < 2) return k;\n  if (!memo.has(k)) memo.set(k, f(k - 1) + f(k - 2));\n  return memo.get(k);\n};\nreturn f(n);', 'memo = {}\ndef f(k):\n    if k < 2:\n        return k\n    if k not in memo:\n        memo[k] = f(k - 1) + f(k - 2)\n    return memo[k]\nreturn f(n)', 'Store answers you have already computed.'],
  ['countPaths', 'r, c', 'count paths from the top-left to bottom-right of an r×c grid moving only right or down.', [[2, 2, 2], [3, 3, 6], [1, 5, 1]], 'const memo = new Map();\nconst go = (i, j) => {\n  if (i === 1 || j === 1) return 1;\n  const k = i + "," + j;\n  if (!memo.has(k)) memo.set(k, go(i - 1, j) + go(i, j - 1));\n  return memo.get(k);\n};\nreturn go(r, c);', 'memo = {}\ndef go(i, j):\n    if i == 1 or j == 1:\n        return 1\n    if (i, j) not in memo:\n        memo[(i, j)] = go(i - 1, j) + go(i, j - 1)\n    return memo[(i, j)]\nreturn go(r, c)', 'paths(r, c) = paths(r−1, c) + paths(r, c−1).'],
  ['tribonacci', 'n', 'T(0)=0, T(1)=1, T(2)=1, T(n)=sum of previous three.', [[4, 4], [10, 149], [0, 0]], 'const t = [0, 1, 1];\nfor (let i = 3; i <= n; i++) t.push(t[i - 1] + t[i - 2] + t[i - 3]);\nreturn t[n];', 't = [0, 1, 1]\nfor i in range(3, n + 1):\n    t.append(t[-1] + t[-2] + t[-3])\nreturn t[n]', 'Build the sequence bottom-up.'],
  ['flattenKeys', 'obj', 'flatten nested objects into dotted keys.', [[{ a: 1, b: { c: 2, d: { e: 3 } } }, { a: 1, 'b.c': 2, 'b.d.e': 3 }]], 'const out = {};\nconst go = (o, pre) => {\n  for (const [k, v] of Object.entries(o)) {\n    if (v && typeof v === "object" && !Array.isArray(v)) go(v, pre + k + ".");\n    else out[pre + k] = v;\n  }\n};\ngo(obj, "");\nreturn out;', 'out = {}\ndef go(o, pre):\n    for k, v in o.items():\n        if isinstance(v, dict):\n            go(v, pre + k + ".")\n        else:\n            out[pre + k] = v\ngo(obj, "")\nreturn out', 'Recurse into objects, carrying the key prefix.'],
]);
