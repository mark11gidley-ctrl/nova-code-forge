// Nova Code Forge 16.0 quality pass: more tests for thin lessons, fuller quiz introductions, and real explanations.
// Applied to window.LESSONS at load (also loaded by validate-lessons.mjs so every added test is checked against the reference solution).
(() => {
  const L = id => (window.LESSONS || []).find(l => l.id === id);

  /* ---- 1. extra tests (every one is verified by validate-lessons.mjs) ---- */
  const T = {
    functions: [['greet("")', 'Hello, !'], ['greet("World")', 'Hello, World!']],
    variables: [['rectangle(0, 5)', { area: 0, perimeter: 10 }], ['rectangle(2.5, 2)', { area: 5, perimeter: 9 }]],
    strings: [['shout("")', '!'], ['shout("Hello World ")', 'HELLO WORLD!']],
    objects: [['describe({ first: "Grace", last: "Hopper", age: 85 })', 'Grace Hopper (85)']],
    'array-methods': [['cartTotal([{ price: 10, qty: 0 }])', 0], ['cartTotal([{ price: 1.5, qty: 2 }, { price: 4, qty: 2 }])', 11]],
    closures: [['(() => { const c = makeCounter(); return [c(), c(), c(), c()]; })()', [1, 2, 3, 4]]],
    async: [['slowDouble(0)', 0], ['slowDouble(-3)', -6]],
    fizzbuzz: [['fizzbuzz(0)', []], ['fizzbuzz(3)', [1, 2, 'Fizz']], ['fizzbuzz(30)[29]', 'FizzBuzz']],
    sorting: [['leaderboard([])', []], ['leaderboard([{ name: "B", score: 1 }, { name: "A", score: 1 }])', ['A', 'B']]],
    'py-functions': [['greet("")', 'Hello, !'], ['greet("World")', 'Hello, World!']],
    'py-dicts': [['word_count("")', {}], ['word_count("a b a")', { a: 2, b: 1 }]],
    'py-strings': [['initials("")', ''], ['initials("alan turing")', 'AT']],
    'py-control': [['classify([0, 0])', { pos: 0, neg: 0, zero: 2 }], ['classify([-1, -2, 3])', { pos: 1, neg: 2, zero: 0 }]],
    'py-errors': [['safe_divide(-1, 4)', -0.25], ['safe_divide(0, 0)', null]],
    'py-recursion': [['flatten([])', []], ['flatten([[1], [2, [3]]])', [1, 2, 3]]],
    'py-sorting': [['oldest_first([])', []], ['oldest_first([{"name": "Z", "age": 5}, {"name": "A", "age": 5}])', ['A', 'Z']]],
    'js-destructuring': [['describePoint({ x: 0, y: 0 })', '(0, 0)'], ['describePoint({ x: -1, y: 2 })', '(-1, 2)']],
    'js-promise-all': [['getNames([3])', ['Linus']], ['getNames([2, 1])', ['Grace', 'Ada']]],
    'js-regex-basics': [['longWords("")', []], ['longWords("Hello WORLD tiny")', ['hello', 'world']]],
  };
  for (const [id, rows] of Object.entries(T)) { const l = L(id); if (l && l.tests && !l._q16) { l._q16 = 1; for (const [call, expect] of rows) l.tests.push({ call, expect }); } }

  /* ---- 1b. SQL: also run the learner's query on a bigger database, so a hard-coded answer cannot pass ---- */
  const SQL_EXTRA = "INSERT INTO people (name, age, city) VALUES ('Zed', 99, 'Paris'), ('Bea', 29, 'London'); INSERT INTO orders (person_id, item, price) VALUES (6, 'desk', 250), (7, 'book', 12);";
  const SQL_EXP = {"sql-select": [["Ada"], ["Alan"], ["Grace"], ["Linus"], ["Margaret"], ["Zed"], ["Bea"]], "sql-where": [["Alan"], ["Grace"], ["Linus"], ["Zed"]], "sql-limit": [["Zed", 99], ["Grace", 85]], "sql-count": [[7]], "sql-avg": [[35.333333333333336]], "sql-group-by": [["Boston", 1], ["London", 3], ["New York", 1], ["Paris", 1], ["Portland", 1]], "sql-join": [["Ada", "book"], ["Ada", "pen"], ["Alan", "laptop"], ["Grace", "book"], ["Margaret", "lamp"], ["Zed", "desk"], ["Bea", "book"]], "sql-join-group": [["Alan", 900], ["Zed", 250], ["Margaret", 40], ["Grace", 15], ["Ada", 14], ["Bea", 12]], "sql-like": [["Ada"], ["Alan"]], "sql-distinct": [["book"], ["desk"], ["lamp"], ["laptop"], ["pen"]]};
  for (const [id, rows] of Object.entries(SQL_EXP)) {
    const l = L(id); if (!l || !l.tests || l._q16s) continue; l._q16s = 1;
    l.tests.push({ call: '[list(r) for r in (lambda d: (d.executescript(SETUP + ' + JSON.stringify(SQL_EXTRA) + '), d)[1])(sqlite3.connect(":memory:")).execute(QUERY).fetchall()]', expect: rows });
  }

  /* ---- 2. fuller quiz introductions ---- */
  const INTRO = {
    'quiz-py-basics': 'variables and types, f-strings, lists and dicts, indentation, and the difference between = and ==',
    'quiz-git': 'commits, branches, merging, the staging area, undoing mistakes safely, and what push and pull really do',
    'quiz-css': 'the box model, selectors and specificity, flexbox, grid, positioning and responsive units',
    'quiz-sql': 'SELECT and WHERE, joins, GROUP BY, aggregates, NULL behaviour and why you use placeholders',
    'quiz-bigo': 'comparing growth rates, what O(1), O(n), O(n log n) and O(n²) mean, and the cost of common operations',
    'quiz-security': 'password storage, injection, XSS, HTTPS, least privilege and handling secrets',
    'quiz-terminal': 'moving around, listing and searching files, pipes, permissions and the commands you use daily',
    'quiz-regex': 'character classes, quantifiers, anchors, groups, flags and common pitfalls like greedy matching',
    'quiz-json-data': 'valid JSON syntax, parsing and stringifying, nesting, and what JSON cannot represent',
    'quiz-accessibility': 'semantic HTML, alt text, keyboard use, contrast, focus and ARIA basics',
    'quiz-typescript': 'basic types, interfaces, unions, generics and what the compiler can and cannot check',
    'quiz-react': 'components, props, state, hooks, keys and re-rendering',
    'quiz-design-patterns': 'singleton, factory, observer, strategy and when each one helps (or hurts)',
    'quiz-predict-py-3': 'what slices return, variable scope, mutable defaults and shallow versus deep copies',
    'quiz-go-rust': 'ownership, error handling, concurrency models and where each language fits',
    'quiz-debugging-2': 'reproducing bugs, reading stack traces, bisecting, logging and rubber-duck thinking',
    'quiz-data-science': 'mean versus median, correlation versus causation, sampling and misleading charts',
    'quiz-ai-basics': 'training versus using a model, tokens, hallucination, bias and sensible use',
    'quiz-perf-memory': 'caches, allocation, leaks, profiling and the cost of copying',
    'quiz-array-methods': 'map, filter, reduce, find, some/every, sort and which ones change the original array',
    'quiz-sql-queries': 'reading a query top to bottom, joins, grouping, filtering groups with HAVING and ordering',
    'quiz-api-security': 'API keys, tokens, environment variables, rate limits and never trusting client input',
    'quiz-loops-lists': 'for and while loops, indexes, off-by-one errors, slicing and building lists',
    'quiz-graphs-basics': 'nodes and edges, adjacency lists, breadth-first versus depth-first search and when to use each',
  };
  for (const [id, topics] of Object.entries(INTRO)) {
    const l = L(id); if (!l || l._q16i) continue; l._q16i = 1;
    l.body += `<p><b>Covers:</b> ${topics}.</p><p class="info">Tip: if you miss one, read the explanation, then retry. Wrong answers you understand now are the ones you will not repeat. The answer order is shuffled, so memorising positions will not help.</p>`;
  }

  /* ---- 3. real explanations instead of one-word stubs ---- */
  const WHY = {
    'quiz-regex#2': 'Without g a JS regex stops at the first match. With the g (global) flag, match() returns every match and a regex used with exec() keeps its place in lastIndex.',
    'quiz-http-apis#2': '201 Created means the request succeeded and a new resource now exists. Servers usually add a Location header pointing to it. 200 is for ordinary success and 204 means success with no body.',
    'quiz-testing#4': 'pytest finds files named test_*.py (or *_test.py) and runs the test_ functions in them: run it with “py -m pytest”. The built-in alternative is “python -m unittest”.',
    'quiz-loops-lists#2': 'Indexes start at 0, so a list of 5 items uses indexes 0–4. The last index is always length − 1 (or -1 in Python).',
    'course-typescript-1#2': 'A union type string | number accepts either kind of value. TypeScript then makes you check which one you have (for example with typeof) before using string-only or number-only operations.',
    'course-java-2#2': 'Map<String, Integer> is a dictionary: each unique String key maps to one Integer value. The types in angle brackets are checked at compile time.',
    'course-java-3#2': 'private hides a field inside its class. Other code must go through methods (getters and setters), so the class can protect its own rules. This is encapsulation.',
    'course-c-and-c--2#0': '&x is the address-of operator: it gives where x lives in memory. A pointer variable stores that address, and *p reads the value at it.',
    'course-go-1#1': 'Go has no exceptions for ordinary errors. A function returns an error as an extra value and the caller checks “if err != nil” straight away.',
    'course-data-science-1#0': 'df.head() shows the first 5 rows by default (df.head(10) shows 10). It is the quickest way to see column names and what the data looks like.',
    'course-linux-shell-3#0': 'Each permission digit adds read = 4, write = 2, execute = 1. The first digit is the owner, so 7 = 4+2+1 means read, write and execute. 755 gives the group and others read + execute (5).',
    'quiz-compression-text#1': 'Convert hours to minutes and add the rest: 2 × 60 + 30 = 150 minutes since midnight.',
    'course-app-building-5#1': '404 Not Found tells the caller the record does not exist. 200 would wrongly say it worked, 201 means something was created, and 500 means your server crashed.',
  };
  for (const [k, why] of Object.entries(WHY)) { const [id, i] = k.split('#'), l = L(id); const q = l && l.quiz && l.quiz[+i]; if (q) q.why = why; }
})();
