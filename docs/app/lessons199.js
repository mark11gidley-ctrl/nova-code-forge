/* ===================== Foundations Course (Nova Code Forge 19.9) =====================
   40 small lessons, each in JavaScript AND Python, in teaching order. Every lesson: the idea in plain words, a tiny example,
   the classic mistake, one key sentence to remember, then a task with tests. Solutions are checked by validate-lessons.mjs. */
(() => {
  const C = String.raw;
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const show = v => JSON.stringify(v);
  const toPy = v => v === null ? 'None' : v === true ? 'True' : v === false ? 'False' : typeof v === 'number' ? String(v)
    : typeof v === 'string' ? JSON.stringify(v) : Array.isArray(v) ? '[' + v.map(toPy).join(', ') + ']'
    : '{' + Object.entries(v).map(([k, x]) => JSON.stringify(k) + ': ' + toPy(x)).join(', ') + '}';
  const indent = (s, p) => s.split('\n').map(l => l ? p + l : l).join('\n');
  const pick = (v, k) => (v && typeof v === 'object') ? v[k] : v;
  const pyText = s => s.replace(/\bnull\b/g, 'None').replace(/\btrue\b/g, 'True').replace(/\bfalse\b/g, 'False')
    .replace(/\barray(s?)\b/g, 'list$1').replace(/\bobject(s?)\b/g, 'dictionary$1');

  const F = o => {
    const isCustom = t => !Array.isArray(t);
    const jsT = o.t.map(t => isCustom(t) ? { call: t.js, expect: t.expect } : { call: o.js + '(' + t.slice(0, -1).map(show).join(', ') + ')', expect: t[t.length - 1] });
    const pyT = o.t.map(t => isCustom(t) ? { call: t.py, expect: t.expect } : { call: o.py + '(' + t.slice(0, -1).map(toPy).join(', ') + ')', expect: t[t.length - 1] });
    const body = (lang, T, name, params) => {
      const ex = pick(o.ex, lang);
      return `<p>${pick(o.idea, lang)}</p><pre>${esc(ex)}</pre>`
        + `<p class="info"><b>Watch out:</b> ${pick(o.warn, lang)}</p>`
        + `<p><b>Remember:</b> ${pick(o.key, lang)}</p>`
        + `<p><b>Your task:</b> write <code>${o.head ? o.head[lang] : name + '(' + params + ')'}</code>: ${lang === 'py' ? (o.taskPy || pyText(o.task)) : o.task}</p>`
        + `<p>Examples:</p><pre>${T.slice(0, 3).map(c => esc(c.call + '  →  ' + (lang === 'py' ? toPy(c.expect) : show(c.expect)))).join('\n')}</pre>`;
    };
    const pyParams = o.params.replace(/\b[a-z]+[A-Z]\w*/g, m => m.replace(/[A-Z]/g, c => '_' + c.toLowerCase())).replace(' = ', '=');
    const TR = o.track || 'Foundations Course', PRE = o.pre || '';
    LESSONS.push({ id: PRE + 'jsf-' + o.js, track: TR + ' · JavaScript', title: o.title,
      body: body('js', jsT, o.js, o.params),
      starter: o.starters ? o.starters.js : `function ${o.js}(${o.params}) {
  // your code here
}
`,
      tests: jsT, hint: o.hint, solution: o.starters ? o.jsSol : `function ${o.js}(${o.params}) {
${indent(o.jsSol, '  ')}
}
` });
    LESSONS.push({ id: PRE + 'pyf-' + o.py, lang: 'python', track: TR + ' · Python', title: o.title,
      body: body('py', pyT, o.py, pyParams),
      starter: o.starters ? o.starters.py : `def ${o.py}(${pyParams}):
    pass  # your code here
`,
      tests: pyT, hint: o.hintPy || o.hint, solution: o.starters ? o.pySol : `def ${o.py}(${pyParams}):
${indent(o.pySol, '    ')}
` });
  };
  window.__F199 = F;

  /* ---- 1. Text and numbers ---- */
  F({ title: 'Joining text', js: 'fullName', py: 'full_name', params: 'first, last',
    idea: 'A <b>string</b> is text in quotes. Join strings with <code>+</code>. A space is a character too, so you must add it yourself.',
    ex: { js: 'const s = "Ada" + " " + "Lovelace";   // "Ada Lovelace"\ns.length;                          // 12', py: 's = "Ada" + " " + "Lovelace"   # "Ada Lovelace"\nlen(s)                       # 12' },
    warn: '<code>+</code> never puts a space between words for you.',
    key: 'Text is data you can join, measure and compare, just like numbers.',
    task: 'return the first and last name with one space between them.',
    t: [['Ada', 'Lovelace', 'Ada Lovelace'], ['Alan', 'Turing', 'Alan Turing'], ['Grace', 'Hopper', 'Grace Hopper']],
    jsSol: 'return first + " " + last;', pySol: 'return first + " " + last',
    hint: 'first + " " + last' });

  F({ title: 'Arithmetic and brackets', js: 'midpoint', py: 'midpoint', params: 'a, b',
    idea: 'Maths uses <code>+ - * /</code>. Division with <code>/</code> keeps the decimals (<code>7 / 2</code> is <code>3.5</code>). Multiplication and division happen before addition and subtraction; use brackets to choose the order.',
    ex: '(2 + 4) / 2   // 3\n2 + 4 / 2     // 4  (only the 4 is halved)',
    warn: 'Forgetting brackets: <code>a + b / 2</code> halves only <code>b</code>.',
    key: 'When in doubt, add brackets. They cost nothing and make the order obvious.',
    task: 'return the number exactly halfway between a and b.',
    t: [[4, 6, 5], [1, 2, 1.5], [10, 0, 5], [-3, 3, 0]],
    jsSol: 'return (a + b) / 2;', pySol: 'return (a + b) / 2',
    hint: '(a + b) / 2' });

  F({ title: 'Whole-number division and remainder', js: 'hoursAndMinutes', py: 'hours_and_minutes', params: 'total',
    idea: {
      js: 'To split a number into “how many whole groups” and “what is left over”, use <b>rounding down</b> and the <b>remainder</b> operator <code>%</code>. JavaScript has no integer-division operator: <code>/</code> always keeps decimals, so round down with <code>Math.floor</code>.',
      py: 'To split a number into “how many whole groups” and “what is left over”, use <b>floor division</b> <code>//</code> and the <b>remainder</b> operator <code>%</code>.' },
    ex: { js: 'Math.floor(135 / 60)   // 2   whole hours\n135 % 60               // 15  minutes left', py: '135 // 60   # 2   whole hours\n135 % 60    # 15  minutes left' },
    warn: { js: 'Plain <code>135 / 60</code> is <code>2.25</code>, not <code>2</code>.', py: '<code>//</code> rounds <i>down</i>, toward negative infinity: <code>-7 // 2</code> is <code>-4</code>, not <code>-3</code>.' },
    key: 'Division tells you how many groups fit. Remainder tells you what is left.',
    task: 'total is a number of minutes (0 or more). Return an array [hours, minutes], for example 135 → [2, 15].',
    t: [[135, [2, 15]], [59, [0, 59]], [60, [1, 0]], [0, [0, 0]], [1000, [16, 40]]],
    jsSol: 'return [Math.floor(total / 60), total % 60];', pySol: 'return [total // 60, total % 60]',
    hint: { js: '[Math.floor(total / 60), total % 60]', py: '[total // 60, total % 60]' }.js, hintPy: '[total // 60, total % 60]' });

  /* ---- 2. Decisions ---- */
  F({ title: 'Comparisons make booleans', js: 'isAdult', py: 'is_adult', params: 'age',
    idea: 'A comparison such as <code>age &gt;= 18</code> produces a <b>boolean</b>: <code>true</code> or <code>false</code> (<code>True</code>/<code>False</code> in Python). Booleans are the answers every decision is built from.',
    ex: { js: '5 > 3        // true\n3 === 3      // true  (=== compares)\n"3" === 3    // false (text is not a number)', py: '5 > 3        # True\n3 == 3       # True  (== compares)\n"3" == 3     # False (text is not a number)' },
    warn: { js: 'One <code>=</code> <i>assigns</i>; three <code>===</code> <i>compare</i>. Prefer <code>===</code>: plain <code>==</code> converts types and surprises people.', py: 'One <code>=</code> <i>assigns</i>; two <code>==</code> <i>compare</i>.' },
    key: 'A comparison is a question; its answer is a boolean.',
    task: 'return true when age is 18 or more.',
    t: [[18, true], [17, false], [40, true], [0, false]],
    jsSol: 'return age >= 18;', pySol: 'return age >= 18',
    hint: 'return age >= 18' });

  F({ title: 'if, else if, else', js: 'sign', py: 'sign', params: 'n',
    idea: '<code>if</code> runs a block only when its condition is true. Add <code>else if</code> for more questions and <code>else</code> for “none of the above”. The <b>first</b> true branch wins and the rest are skipped.',
    ex: { js: 'if (n > 0) {\n  return "positive";\n} else if (n < 0) {\n  return "negative";\n} else {\n  return "zero";\n}', py: 'if n > 0:\n    return "positive"\nelif n < 0:\n    return "negative"\nelse:\n    return "zero"' },
    warn: 'Order matters when conditions overlap. Put the most specific question first.',
    key: 'Branches are checked top to bottom; the first true one runs.',
    task: 'return "positive", "negative" or "zero".',
    t: [[5, 'positive'], [-2, 'negative'], [0, 'zero'], [0.5, 'positive']],
    jsSol: 'if (n > 0) return "positive";\nif (n < 0) return "negative";\nreturn "zero";', pySol: 'if n > 0:\n    return "positive"\nif n < 0:\n    return "negative"\nreturn "zero"',
    hint: 'Check n > 0, then n < 0, and otherwise it must be zero.' });

  F({ title: 'and, or, not', js: 'isLeapYear', py: 'is_leap_year', params: 'year',
    idea: { js: 'Combine booleans: <code>&amp;&amp;</code> means both, <code>||</code> means either, <code>!</code> flips. Use brackets when mixing them.', py: 'Combine booleans: <code>and</code> means both, <code>or</code> means either, <code>not</code> flips. Use brackets when mixing them.' },
    ex: { js: '(year % 4 === 0) && (year % 100 !== 0)', py: '(year % 4 == 0) and (year % 100 != 0)' },
    warn: 'The leap-year rule has an exception to an exception: every 4th year, except centuries, except every 4th century.',
    key: 'Spell the rule out in words first, then translate each word into code.',
    task: 'return true for a leap year: divisible by 4, but not by 100 unless also divisible by 400 (2000 and 2024 are leap years; 1900 and 2023 are not).',
    t: [[2000, true], [1900, false], [2024, true], [2023, false], [2100, false], [2400, true]],
    jsSol: 'return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;', pySol: 'return (year % 4 == 0 and year % 100 != 0) or year % 400 == 0',
    hint: '(divisible by 4 and not by 100) or divisible by 400' });

  F({ title: 'Truthiness and empty text', js: 'isBlank', py: 'is_blank', params: 'text',
    idea: 'Whitespace is invisible but it is still text. <b>Trimming</b> removes spaces at both ends, so a string of only spaces becomes empty. An empty string is “falsy” in both languages, which means an <code>if</code> treats it like <code>false</code>.',
    ex: { js: '"  hi ".trim()      // "hi"\n"   ".trim() === ""  // true', py: '"  hi ".strip()      # "hi"\n"   ".strip() == ""  # True' },
    warn: 'The text <code>"0"</code> is <b>not</b> empty, so it is not blank, even though the number 0 is falsy.',
    key: 'Clean input first (trim), then check it.',
    task: 'return true if text is empty or contains only spaces/tabs/newlines.',
    t: [['', true], ['   ', true], [' a ', false], ['0', false], ['\n\t', true]],
    jsSol: 'return text.trim() === "";', pySol: 'return text.strip() == ""',
    hint: 'Trim first, then compare with the empty string.' });

  F({ title: 'Chains of decisions', js: 'grade', py: 'grade', params: 'score',
    idea: 'A long <code>if / else if</code> chain is a ladder: start at the top and stop at the first rung that is true. So put the <b>highest</b> threshold first and let lower scores fall through.',
    ex: 'score >= 90  → "A"\nscore >= 80  → "B"   (only reached if score < 90)',
    warn: 'If you check <code>score &gt;= 60</code> first, a 95 would get a D.',
    key: 'In a ladder, every rung quietly assumes the ones above it were false.',
    task: 'return "A" for 90+, "B" for 80–89, "C" for 70–79, "D" for 60–69, otherwise "F".',
    t: [[95, 'A'], [90, 'A'], [89, 'B'], [70, 'C'], [60, 'D'], [59, 'F'], [0, 'F']],
    jsSol: 'if (score >= 90) return "A";\nif (score >= 80) return "B";\nif (score >= 70) return "C";\nif (score >= 60) return "D";\nreturn "F";',
    pySol: 'if score >= 90:\n    return "A"\nif score >= 80:\n    return "B"\nif score >= 70:\n    return "C"\nif score >= 60:\n    return "D"\nreturn "F"',
    hint: 'Check from the highest threshold down.' });

  /* ---- 3. Loops ---- */
  F({ title: 'Counting with a loop', js: 'sumUpTo', py: 'sum_up_to', params: 'n',
    idea: { js: 'A <code>for</code> loop repeats a block. It has a start, a stop test and a step. An <b>accumulator</b> variable outside the loop collects the result.', py: 'A <code>for</code> loop repeats a block. <code>range(a, b)</code> counts from a up to <b>but not including</b> b. An <b>accumulator</b> variable outside the loop collects the result.' },
    ex: { js: 'let total = 0;\nfor (let i = 1; i <= 3; i++) {\n  total += i;\n}\n// total is 6', py: 'total = 0\nfor i in range(1, 4):   # 1, 2, 3\n    total += i\n# total is 6' },
    warn: { js: 'Off-by-one: <code>i &lt; n</code> stops before n; use <code>i &lt;= n</code> to include it.', py: 'Off-by-one: <code>range(1, n)</code> stops before n; use <code>range(1, n + 1)</code> to include it.' },
    key: 'Decide the first value, the last value, and whether the last one is included.',
    task: 'return 1 + 2 + … + n. If n is less than 1, return 0.',
    t: [[5, 15], [1, 1], [0, 0], [100, 5050], [-3, 0]],
    jsSol: 'let total = 0;\nfor (let i = 1; i <= n; i++) total += i;\nreturn total;', pySol: 'total = 0\nfor i in range(1, n + 1):\n    total += i\nreturn total',
    hint: 'Start total at 0 and add every i from 1 to n.' });

  F({ title: 'while: repeat until done', js: 'countDigits', py: 'count_digits', params: 'n',
    idea: { js: 'A <code>while</code> loop repeats <i>as long as</i> its condition is true. Use it when you do not know in advance how many steps you need. Every pass must move toward making the condition false, or the loop never ends.', py: 'A <code>while</code> loop repeats <i>as long as</i> its condition is true. Use it when you do not know in advance how many steps you need. Every pass must move toward making the condition false, or the loop never ends.' },
    ex: { js: 'let n = 345, steps = 0;\nwhile (n > 0) {\n  n = Math.floor(n / 10);   // drop the last digit\n  steps++;\n}\n// steps is 3', py: 'n, steps = 345, 0\nwhile n > 0:\n    n //= 10        # drop the last digit\n    steps += 1\n# steps is 3' },
    warn: 'Forgetting to change the variable in the condition makes an <b>infinite loop</b>. (Press Stop if it happens.)',
    key: 'for = “this many times”; while = “until this stops being true”.',
    task: 'n is a whole number, 0 or more. Return how many digits it has (0 has 1 digit). Do not turn it into text.',
    t: [[0, 1], [7, 1], [10, 2], [12345, 5], [1000, 4]],
    jsSol: 'let count = 1;\nwhile (n >= 10) {\n  n = Math.floor(n / 10);\n  count++;\n}\nreturn count;', pySol: 'count = 1\nwhile n >= 10:\n    n //= 10\n    count += 1\nreturn count',
    hint: 'Every time n is 10 or more, divide it by 10 (rounding down) and count one more digit.' });

  F({ title: 'A loop with a condition inside', js: 'countEvens', py: 'count_evens', params: 'n',
    idea: 'Put an <code>if</code> inside a loop to count only the items you care about. A number is even when the remainder after dividing by 2 is 0.',
    ex: { js: 'let evens = 0;\nfor (let i = 1; i <= n; i++) {\n  if (i % 2 === 0) evens++;\n}', py: 'evens = 0\nfor i in range(1, n + 1):\n    if i % 2 == 0:\n        evens += 1' },
    warn: 'Count inside the <code>if</code>, not for every pass of the loop.',
    key: 'Loop = visit everything. if = choose which visits count.',
    task: 'return how many even numbers there are from 1 to n (inclusive).',
    t: [[10, 5], [1, 0], [0, 0], [7, 3], [100, 50]],
    jsSol: 'let evens = 0;\nfor (let i = 1; i <= n; i++) {\n  if (i % 2 === 0) evens++;\n}\nreturn evens;', pySol: 'evens = 0\nfor i in range(1, n + 1):\n    if i % 2 == 0:\n        evens += 1\nreturn evens',
    hint: 'Loop i from 1 to n; add one when i % 2 is 0.' });

  F({ title: 'Looping over text', js: 'countChar', py: 'count_char', params: 'text, ch',
    idea: { js: 'You can loop over the characters of a string with <code>for (const c of text)</code>.', py: 'You can loop over the characters of a string with <code>for c in text</code>.' },
    ex: { js: 'for (const c of "hey") {\n  // c is "h", then "e", then "y"\n}', py: 'for c in "hey":\n    # c is "h", then "e", then "y"\n    pass' },
    warn: 'Comparisons of text are case-sensitive: <code>"S"</code> is not <code>"s"</code>.',
    key: 'Strings are sequences, so the same loop patterns work on them.',
    task: 'ch is a single character. Return how many times it appears in text (case-sensitive).',
    t: [['banana', 'a', 3], ['banana', 'n', 2], ['hello', 'z', 0], ['Mississippi', 's', 4], ['', 'a', 0]],
    jsSol: 'let count = 0;\nfor (const c of text) {\n  if (c === ch) count++;\n}\nreturn count;', pySol: 'count = 0\nfor c in text:\n    if c == ch:\n        count += 1\nreturn count',
    hint: 'Add one each time the current character equals ch.' });

  /* ---- 4. Lists ---- */
  F({ title: 'Lists and positions', js: 'lastItem', py: 'last_item', params: 'items',
    idea: { js: 'An <b>array</b> holds values in order. Positions (<b>indexes</b>) start at <b>0</b>, so the last index is <code>length - 1</code>.', py: 'A <b>list</b> holds values in order. Positions (<b>indexes</b>) start at <b>0</b>, so the last index is <code>len(items) - 1</code> (or simply <code>-1</code>).' },
    ex: { js: 'const a = ["x", "y", "z"];\na[0]        // "x"\na.length    // 3\na[a.length - 1]  // "z"', py: 'a = ["x", "y", "z"]\na[0]        # "x"\nlen(a)      # 3\na[-1]       # "z"' },
    warn: { js: 'Going past the end does not crash in JavaScript; you silently get <code>undefined</code>.', py: 'Going past the end raises an <code>IndexError</code>, and so does <code>[][-1]</code> on an empty list.' },
    key: 'First is index 0. Last is length minus one.',
    task: 'return the last item, or null if the array is empty.',
    t: [[[1, 2, 3], 3], [['a'], 'a'], [[], null], [[5, 6], 6]],
    jsSol: 'if (items.length === 0) return null;\nreturn items[items.length - 1];', pySol: 'if len(items) == 0:\n    return None\nreturn items[-1]',
    hint: 'Check for empty first, then take the item at length - 1.' });

  F({ title: 'Walking through a list', js: 'sumList', py: 'sum_list', params: 'numbers',
    idea: { js: '<code>for (const x of numbers)</code> visits each item in order without any index to manage.', py: '<code>for x in numbers</code> visits each item in order without any index to manage.' },
    ex: { js: 'let total = 0;\nfor (const x of [4, 5]) total += x;   // 9', py: 'total = 0\nfor x in [4, 5]:\n    total += x   # 9' },
    warn: 'Start the accumulator at the right <i>neutral</i> value: 0 for a sum, 1 for a product.',
    key: 'Visit each item once and fold it into one answer.',
    task: 'return the sum of the numbers (0 for an empty array). Do not use a built-in sum.',
    t: [[[1, 2, 3], 6], [[], 0], [[-1, 1], 0], [[2.5, 2.5], 5]],
    jsSol: 'let total = 0;\nfor (const x of numbers) total += x;\nreturn total;', pySol: 'total = 0\nfor x in numbers:\n    total += x\nreturn total',
    hint: 'total starts at 0; add each x.' });

  F({ title: 'Building a new list', js: 'doubleAll', py: 'double_all', params: 'numbers',
    idea: { js: 'Start with an empty array, then <code>push</code> a transformed item for each input item. The input stays untouched, which keeps your code easy to reason about.', py: 'Start with an empty list, then <code>append</code> a transformed item for each input item. The input stays untouched, which keeps your code easy to reason about.' },
    ex: { js: 'const out = [];\nfor (const x of [1, 2]) out.push(x * 2);\n// out is [2, 4]', py: 'out = []\nfor x in [1, 2]:\n    out.append(x * 2)\n# out is [2, 4]' },
    warn: 'Return the <i>new</i> list; do not forget the <code>return</code>.',
    key: 'Transform = loop + build a result list.',
    task: 'return a new array with every number doubled.',
    t: [[[1, 2, 3], [2, 4, 6]], [[], []], [[0, -1], [0, -2]]],
    jsSol: 'const out = [];\nfor (const x of numbers) out.push(x * 2);\nreturn out;', pySol: 'out = []\nfor x in numbers:\n    out.append(x * 2)\nreturn out',
    hint: 'Push x * 2 for every x.' });

  F({ title: 'Filtering a list', js: 'keepPositive', py: 'keep_positive', params: 'numbers',
    idea: 'Filtering is “build a new list, but only add items that pass a test”. It is a loop with an <code>if</code> around the push/append.',
    ex: { js: 'const out = [];\nfor (const x of nums) {\n  if (x > 0) out.push(x);\n}', py: 'out = []\nfor x in nums:\n    if x > 0:\n        out.append(x)' },
    warn: 'Zero is neither positive nor negative.',
    key: 'Filter = loop + if + build.',
    task: 'return only the numbers greater than 0, in the original order.',
    t: [[[1, -2, 3, 0], [1, 3]], [[], []], [[-1, -2], []], [[5, 4, 3], [5, 4, 3]]],
    jsSol: 'const out = [];\nfor (const x of numbers) {\n  if (x > 0) out.push(x);\n}\nreturn out;', pySol: 'out = []\nfor x in numbers:\n    if x > 0:\n        out.append(x)\nreturn out',
    hint: 'Only push x when x > 0.' });

  F({ title: 'Finding the biggest', js: 'biggest', py: 'biggest', params: 'numbers',
    idea: 'Keep a “best so far” variable and compare each item with it. Start it from the <b>first item</b>, not from 0, so lists of negative numbers still work.',
    ex: { js: 'let best = nums[0];\nfor (const x of nums) {\n  if (x > best) best = x;\n}', py: 'best = nums[0]\nfor x in nums:\n    if x > best:\n        best = x' },
    warn: 'Starting at 0 gives the wrong answer for <code>[-5, -2, -9]</code>.',
    key: 'Pick a starting value that cannot beat a real answer.',
    task: 'return the largest number. The array always has at least one item. Do not use a built-in max.',
    t: [[[3, 9, 2], 9], [[-5, -2, -9], -2], [[7], 7], [[1, 1, 1], 1]],
    jsSol: 'let best = numbers[0];\nfor (const x of numbers) {\n  if (x > best) best = x;\n}\nreturn best;', pySol: 'best = numbers[0]\nfor x in numbers:\n    if x > best:\n        best = x\nreturn best',
    hint: 'Start best at numbers[0].' });

  F({ title: 'Searching', js: 'indexOfValue', py: 'index_of_value', params: 'items, target',
    idea: 'A <b>linear search</b> checks items one by one and stops as soon as it finds the target. Returning inside the loop ends the whole function immediately.',
    ex: { js: 'for (let i = 0; i < items.length; i++) {\n  if (items[i] === target) return i;\n}\nreturn -1;   // only after the loop', py: 'for i in range(len(items)):\n    if items[i] == target:\n        return i\nreturn -1   # only after the loop' },
    warn: 'Put the <code>return -1</code> <b>after</b> the loop. Inside the loop it would stop at the first mismatch.',
    key: '“Not found” can only be decided after you have looked everywhere.',
    task: 'return the index of the first item equal to target, or -1 if it is not there. Do not use a built-in search.',
    t: [[[5, 6, 7], 7, 2], [[5, 6, 7], 4, -1], [[1, 2, 1], 1, 0], [[], 1, -1]],
    jsSol: 'for (let i = 0; i < items.length; i++) {\n  if (items[i] === target) return i;\n}\nreturn -1;', pySol: 'for i in range(len(items)):\n    if items[i] == target:\n        return i\nreturn -1',
    hint: 'Return i as soon as items[i] equals target; return -1 only after the loop.' });

  F({ title: 'Loops inside loops', js: 'countPairs', py: 'count_pairs', params: 'numbers, target',
    idea: 'A loop inside a loop tries every <b>pair</b>. If the inner loop starts after the outer index (<code>j = i + 1</code>), each pair is visited exactly once. The work grows with n × n, which is fine for small lists.',
    ex: { js: 'for (let i = 0; i < n; i++) {\n  for (let j = i + 1; j < n; j++) {\n    // pair (i, j)\n  }\n}', py: 'for i in range(n):\n    for j in range(i + 1, n):\n        pass  # pair (i, j)' },
    warn: 'Starting <code>j</code> at 0 counts every pair twice and pairs items with themselves.',
    key: 'Two nested loops = all pairs; n items give n × (n − 1) / 2 pairs.',
    task: 'return how many pairs of positions i &lt; j have numbers[i] + numbers[j] equal to target.',
    taskPy: 'return how many pairs of positions i &lt; j have numbers[i] + numbers[j] equal to target.',
    t: [[[1, 2, 3, 4], 5, 2], [[1, 1, 1], 2, 3], [[], 3, 0], [[5], 10, 0], [[2, 2, 3, 3], 5, 4]],
    jsSol: 'let count = 0;\nfor (let i = 0; i < numbers.length; i++) {\n  for (let j = i + 1; j < numbers.length; j++) {\n    if (numbers[i] + numbers[j] === target) count++;\n  }\n}\nreturn count;',
    pySol: 'count = 0\nfor i in range(len(numbers)):\n    for j in range(i + 1, len(numbers)):\n        if numbers[i] + numbers[j] == target:\n            count += 1\nreturn count',
    hint: 'Inner loop starts at i + 1.' });

  /* ---- 5. Functions ---- */
  F({ title: 'Early return and helper steps', js: 'isPrime', py: 'is_prime', params: 'n',
    idea: 'A function can <b>return early</b> as soon as the answer is known. A number is prime if it is above 1 and has no divisor other than 1 and itself. If n has a divisor, it has one no bigger than √n, so you only test up to there.',
    ex: { js: 'for (let d = 2; d * d <= n; d++) {\n  if (n % d === 0) return false;\n}', py: 'd = 2\nwhile d * d <= n:\n    if n % d == 0:\n        return False\n    d += 1' },
    warn: '0 and 1 are not prime, and 2 is the only even prime.',
    key: 'Handle the special cases first, then the general rule.',
    task: 'return true if n is prime.',
    t: [[1, false], [2, true], [15, false], [17, true], [0, false], [97, true], [100, false], [-7, false]],
    jsSol: 'if (n < 2) return false;\nfor (let d = 2; d * d <= n; d++) {\n  if (n % d === 0) return false;\n}\nreturn true;', pySol: 'if n < 2:\n    return False\nd = 2\nwhile d * d <= n:\n    if n % d == 0:\n        return False\n    d += 1\nreturn True',
    hint: 'Return false for n < 2, then test divisors d while d * d <= n.' });

  F({ title: 'Default parameters', js: 'power', py: 'power', params: 'base, exp = 2',
    idea: 'A parameter can have a <b>default</b> value that is used when the caller leaves it out. That lets one function serve the common case simply and still handle the unusual case.',
    ex: { js: 'function greet(name, punct = "!") {\n  return "Hi " + name + punct;\n}\ngreet("Ada");        // "Hi Ada!"\ngreet("Ada", "?");   // "Hi Ada?"', py: 'def greet(name, punct="!"):\n    return "Hi " + name + punct\n\ngreet("Ada")        # "Hi Ada!"\ngreet("Ada", "?")   # "Hi Ada?"' },
    warn: { js: 'Put defaulted parameters last.', py: 'Put defaulted parameters last, and never use a list or dictionary as a default (it is shared between calls).' },
    key: 'Defaults make the easy call easy.',
    task: 'return base raised to the power exp. When exp is not given it is 2 (square). Use a loop, not the ** operator or Math.pow.',
    t: [[3, 9], [2, 3, 8], [5, 0, 1], [-2, 3, -8], [10, 2, 100]],
    jsSol: 'let result = 1;\nfor (let i = 0; i < exp; i++) result *= base;\nreturn result;', pySol: 'result = 1\nfor _ in range(exp):\n    result *= base\nreturn result',
    hint: 'Multiply result by base, exp times.' });

  F({ title: 'Passing functions around', js: 'applyTwice', py: 'apply_twice', params: 'fn, x',
    idea: 'Functions are values: you can pass one into another function and call it there. This is the idea behind <code>map</code>, <code>filter</code> and <code>sort</code> with a custom rule.',
    ex: { js: 'const add3 = n => n + 3;\nadd3(add3(1));   // 7', py: 'add3 = lambda n: n + 3\nadd3(add3(1))   # 7' },
    warn: 'Pass the function itself (<code>fn</code>), do not call it (<code>fn()</code>) unless you want its result.',
    key: 'A function you receive is just another tool you can call.',
    task: 'call fn on x, then call fn on that result, and return it.',
    t: [{ js: 'applyTwice(n => n + 3, 10)', py: 'apply_twice(lambda n: n + 3, 10)', expect: 16 },
      { js: 'applyTwice(s => s + "!", "hi")', py: 'apply_twice(lambda s: s + "!", "hi")', expect: 'hi!!' },
      { js: 'applyTwice(n => n * n, 3)', py: 'apply_twice(lambda n: n * n, 3)', expect: 81 }],
    jsSol: 'return fn(fn(x));', pySol: 'return fn(fn(x))',
    hint: 'fn(fn(x))' });

  F({ title: 'Closures: functions that remember', js: 'makeCounter', py: 'make_counter', params: '',
    idea: 'A function defined inside another one can keep using the outer function’s variables even after the outer function has finished. This is a <b>closure</b>. Each call to the outer function creates a fresh set of variables.',
    ex: { js: 'function makeAdder(n) {\n  return x => x + n;   // remembers n\n}\nconst add5 = makeAdder(5);\nadd5(1);   // 6', py: 'def make_adder(n):\n    return lambda x: x + n   # remembers n\n\nadd5 = make_adder(5)\nadd5(1)   # 6' },
    warn: { js: 'Each counter must have its <i>own</i> variable, so create it inside the outer function.', py: 'To <i>change</i> an outer variable from the inner function you must declare it <code>nonlocal</code>; otherwise Python treats it as a new local.' },
    key: 'A closure = a function plus the variables it was born with.',
    task: 'return a function. Each call to that function returns 1, then 2, then 3, and so on. Two counters must count independently.',
    t: [{ js: '(c => [c(), c(), c()])(makeCounter())', py: '(lambda c: [c(), c(), c()])(make_counter())', expect: [1, 2, 3] },
      { js: '((a, b) => [a(), a(), a(), b()])(makeCounter(), makeCounter())', py: '(lambda a, b: [a(), a(), a(), b()])(make_counter(), make_counter())', expect: [1, 2, 3, 1] }],
    jsSol: 'let count = 0;\nreturn () => ++count;', pySol: 'count = 0\ndef counter():\n    nonlocal count\n    count += 1\n    return count\nreturn counter',
    hint: { js: 'let count = 0; then return a function that increases and returns it.' }.js, hintPy: 'Define count, then an inner function that declares nonlocal count, adds 1 and returns it.' });

  /* ---- 6. Data structures ---- */
  F({ title: 'Counting with a dictionary', js: 'wordCount', py: 'word_count', params: 'text',
    idea: { js: 'An <b>object</b> maps keys to values: a fast lookup table. Counting is the classic job: look up the current count (or 0), add one, store it.', py: 'A <b>dictionary</b> maps keys to values: a fast lookup table. Counting is the classic job: look up the current count (or 0), add one, store it.' },
    ex: { js: 'const counts = {};\ncounts["a"] = (counts["a"] || 0) + 1;\ncounts["a"] = (counts["a"] || 0) + 1;\n// { a: 2 }', py: 'counts = {}\ncounts["a"] = counts.get("a", 0) + 1\ncounts["a"] = counts.get("a", 0) + 1\n# {"a": 2}' },
    warn: { js: 'Splitting <code>""</code> gives <code>[""]</code>, one empty word. Filter empty pieces out.', py: '<code>text.split()</code> with no argument splits on any whitespace and ignores extra spaces; <code>split(" ")</code> does not.' },
    key: 'A dictionary turns “search the list” into “look it up”.',
    task: 'return an object mapping each lowercase word to how many times it appears. Words are separated by whitespace; ignore case. Keys appear in the order they are first seen.',
    t: [['the cat the hat', { the: 2, cat: 1, hat: 1 }], ['', {}], ['a A a', { a: 3 }], ['Go go GO now', { go: 3, now: 1 }]],
    jsSol: 'const counts = {};\nfor (const w of text.toLowerCase().split(/\\s+/)) {\n  if (w === "") continue;\n  counts[w] = (counts[w] || 0) + 1;\n}\nreturn counts;', pySol: 'counts = {}\nfor w in text.lower().split():\n    counts[w] = counts.get(w, 0) + 1\nreturn counts',
    hint: 'Lower-case, split on whitespace, then add one to counts[w].' });

  F({ title: 'Copy, do not mutate', js: 'withPrice', py: 'with_price', params: 'item, price',
    idea: { js: 'Objects and arrays are passed <b>by reference</b>: if a function changes its argument, the caller’s data changes too. Safer code returns a <b>new</b> object. The spread syntax copies the keys: <code>{ ...item, price }</code>.', py: 'Lists and dictionaries are passed <b>by reference</b>: if a function changes its argument, the caller’s data changes too. Safer code returns a <b>new</b> dictionary: <code>{**item, "price": price}</code>.' },
    ex: { js: 'const a = { name: "pen", price: 1 };\nconst b = { ...a, price: 5 };\na.price;   // 1 (unchanged)\nb.price;   // 5', py: 'a = {"name": "pen", "price": 1}\nb = {**a, "price": 5}\na["price"]   # 1 (unchanged)\nb["price"]   # 5' },
    warn: 'A copy like this is <b>shallow</b>: nested objects inside are still shared with the original.',
    key: 'Changing a copy must never change the original.',
    task: 'return a copy of item with its price replaced. The original must keep its old price.',
    t: [{ js: 'withPrice({ name: "pen", price: 1 }, 5)', py: 'with_price({"name": "pen", "price": 1}, 5)', expect: { name: 'pen', price: 5 } },
      { js: '(a => [a.price, withPrice(a, 5).price, withPrice(a, 5).name])({ name: "pen", price: 1 })', py: '(lambda a: [a["price"], with_price(a, 5)["price"], with_price(a, 5)["name"]])({"name": "pen", "price": 1})', expect: [1, 5, 'pen'] }],
    jsSol: 'return { ...item, price };', pySol: 'return {**item, "price": price}',
    hint: { js: 'return { ...item, price };' }.js, hintPy: 'return {**item, "price": price}' });

  F({ title: 'String methods', js: 'titleCase', py: 'title_case', params: 'text',
    idea: 'Strings come with built-in tools: change case, trim, split into pieces and join them back. Strings are <b>immutable</b>: every method returns a new string.',
    ex: { js: '"hello".toUpperCase()          // "HELLO"\n"hello".slice(0, 1)           // "h"\n"a b".split(" ").join("-")    // "a-b"', py: '"hello".upper()               # "HELLO"\n"hello"[:1]                  # "h"\n"-".join("a b".split(" "))  # "a-b"' },
    warn: 'Calling <code>text.toUpperCase()</code> without using the result changes nothing.',
    key: 'Split → transform each piece → join.',
    task: 'capitalise the first letter of every word and lowercase the rest. Words are separated by single spaces.',
    t: [['hello world', 'Hello World'], ['ADA lovelace', 'Ada Lovelace'], ['', ''], ['a', 'A']],
    jsSol: 'return text.split(" ").map(w => w.slice(0, 1).toUpperCase() + w.slice(1).toLowerCase()).join(" ");', pySol: 'return " ".join(w[:1].upper() + w[1:].lower() for w in text.split(" "))',
    hint: 'Split on " ", fix each word, join with " ".' });

  F({ title: 'Reverse the order of words', js: 'reverseWords', py: 'reverse_words', params: 'text',
    idea: 'Three steps solve many text puzzles: <b>split</b> into pieces, change the list (reverse, sort, filter), then <b>join</b> back into text.',
    ex: { js: '"a b c".split(" ")             // ["a","b","c"]\n["a","b","c"].reverse()        // ["c","b","a"]\n["c","b","a"].join(" ")        // "c b a"', py: '"a b c".split(" ")             # ["a","b","c"]\n["a","b","c"][::-1]           # ["c","b","a"]\n" ".join(["c","b","a"])       # "c b a"' },
    warn: { js: '<code>reverse()</code> changes the array in place and returns the same array.', py: '<code>list.reverse()</code> works in place and returns <code>None</code>; <code>[::-1]</code> gives a new list.' },
    key: 'Most text problems are split → work on a list → join.',
    task: 'reverse the order of the words (separated by single spaces): "one two three" → "three two one".',
    t: [['one two three', 'three two one'], ['solo', 'solo'], ['', ''], ['a b', 'b a']],
    jsSol: 'return text.split(" ").reverse().join(" ");', pySol: 'return " ".join(text.split(" ")[::-1])',
    hint: 'split, reverse, join.' });

  F({ title: 'Sets: unique values', js: 'uniqueCount', py: 'unique_count', params: 'items',
    idea: 'A <b>set</b> stores each value at most once and answers “is it in there?” very fast. Turning a list into a set removes duplicates.',
    ex: { js: 'new Set([1, 2, 2, 3]).size   // 3\nnew Set([1, 2]).has(2)      // true', py: 'len({1, 2, 2, 3})   # 3\n2 in {1, 2}         # True' },
    warn: 'The number <code>1</code> and the text <code>"1"</code> are different values.',
    key: 'Need uniqueness or fast membership? Use a set.',
    task: 'return how many distinct values the array contains.',
    t: [[[1, 2, 2, 3, 3, 3], 3], [[], 0], [['a', 'b', 'a'], 2], [[1, '1'], 2]],
    jsSol: 'return new Set(items).size;', pySol: 'return len(set(items))',
    hint: { js: 'new Set(items).size' }.js, hintPy: 'len(set(items))' });

  F({ title: 'Sorting without side effects', js: 'sortedDesc', py: 'sorted_desc', params: 'numbers',
    idea: { js: '<code>array.sort()</code> sorts <b>in place</b> and, by default, compares items as <b>text</b> (so 10 comes before 9). For numbers pass a comparison function: negative means “a first”. Copy first so the caller’s array is not changed.', py: '<code>sorted(items)</code> returns a <b>new</b> sorted list; <code>items.sort()</code> sorts in place and returns <code>None</code>. Add <code>reverse=True</code> for high-to-low.' },
    ex: { js: '[10, 9, 1].sort()                // [1, 10, 9]  (as text!)\n[10, 9, 1].sort((a, b) => a - b) // [1, 9, 10]\n[...arr].sort((a, b) => b - a)   // copy, then high → low', py: 'sorted([10, 9, 1])                 # [1, 9, 10]\nsorted([10, 9, 1], reverse=True)   # [10, 9, 1]' },
    warn: { js: 'Forgetting the comparison function gives text order.', py: '<code>x = items.sort()</code> makes <code>x</code> equal to <code>None</code>.' },
    key: 'Sort a copy; give numbers a numeric rule.',
    task: 'return a new array sorted from highest to lowest. The input must not change.',
    t: [[[3, 1, 2], [3, 2, 1]], [[10, 9, 1], [10, 9, 1]], [[], []], [[1, 1, 0], [1, 1, 0]],
      { js: '(a => (sortedDesc(a), a))([1, 3, 2])', py: '(lambda a: (sorted_desc(a), a)[1])([1, 3, 2])', expect: [1, 3, 2] }],
    jsSol: 'return [...numbers].sort((a, b) => b - a);', pySol: 'return sorted(numbers, reverse=True)',
    hint: { js: '[...numbers].sort((a, b) => b - a)' }.js, hintPy: 'sorted(numbers, reverse=True)' });

  F({ title: 'Grids: lists of lists', js: 'diagonalSum', py: 'diagonal_sum', params: 'matrix',
    idea: 'A grid is a list of rows, so the cell in row <code>r</code> and column <code>c</code> is <code>grid[r][c]</code>. The main diagonal is every cell where the row equals the column.',
    ex: 'grid = [[1, 2],\n        [3, 4]]\ngrid[0][1]   // 2   (row 0, column 1)\ngrid[1][1]   // 4',
    warn: 'Rows first, then columns: <code>grid[row][col]</code>, not x then y.',
    key: 'Two indexes, row then column.',
    task: 'the matrix is square. Return the sum of its main diagonal (top-left to bottom-right).',
    t: [[[[1, 2], [3, 4]], 5], [[[5]], 5], [[[1, 0, 0], [0, 2, 0], [0, 0, 3]], 6], [[[9, 9, 9], [9, 1, 9], [9, 9, 2]], 12]],
    jsSol: 'let total = 0;\nfor (let i = 0; i < matrix.length; i++) total += matrix[i][i];\nreturn total;', pySol: 'total = 0\nfor i in range(len(matrix)):\n    total += matrix[i][i]\nreturn total',
    hint: 'Add matrix[i][i] for every i.' });

  /* ---- 7. Recursion, errors, parsing ---- */
  F({ title: 'Recursion: base case and smaller problem', js: 'factorial', py: 'factorial', params: 'n',
    idea: 'A <b>recursive</b> function solves a problem by calling itself on a smaller one. It needs two parts: a <b>base case</b> that stops, and a <b>step</b> that makes the problem smaller. n! (“n factorial”) is n × (n−1) × … × 1, and 0! is 1.',
    ex: 'factorial(4) = 4 * factorial(3)\n             = 4 * 3 * factorial(2)\n             = 4 * 3 * 2 * factorial(1)   // base case: 1',
    warn: 'Without a base case the function calls itself until the program runs out of stack space and crashes.',
    key: 'Base case first. Then trust the smaller call.',
    task: 'return n! using recursion (n is 0 or more).',
    t: [[0, 1], [1, 1], [5, 120], [10, 3628800]],
    jsSol: 'if (n <= 1) return 1;\nreturn n * factorial(n - 1);', pySol: 'if n <= 1:\n    return 1\nreturn n * factorial(n - 1)',
    hint: 'If n is 0 or 1 return 1; otherwise n * factorial(n - 1).' });

  F({ title: 'Recursion on digits', js: 'digitSum', py: 'digit_sum', params: 'n',
    idea: 'Recursion fits any problem that has a smaller copy of itself inside. The last digit is <code>n % 10</code> and the rest is <code>n</code> divided by 10, rounded down.',
    ex: 'digitSum(123) = 3 + digitSum(12)\n              = 3 + 2 + digitSum(1)\n              = 3 + 2 + 1',
    warn: 'Decide the base case first: a single digit is its own sum.',
    key: 'Peel one piece off, recurse on the rest.',
    task: 'n is 0 or more. Return the sum of its digits using recursion: 123 → 6.',
    t: [[0, 0], [7, 7], [123, 6], [9999, 36]],
    jsSol: 'if (n < 10) return n;\nreturn (n % 10) + digitSum(Math.floor(n / 10));', pySol: 'if n < 10:\n    return n\nreturn n % 10 + digit_sum(n // 10)',
    hint: 'Base case: n < 10. Otherwise last digit + digitSum of the rest.' });

  F({ title: 'Guard against bad input', js: 'safeDivide', py: 'safe_divide', params: 'a, b',
    idea: 'Real programs receive input they did not expect. A <b>guard clause</b> checks for the bad case first and returns early, leaving the main logic clean. Returning <code>null</code> (<code>None</code>) is a common way to say “no answer”.',
    ex: { js: 'if (b === 0) return null;   // guard\nreturn a / b;', py: 'if b == 0:\n    return None   # guard\nreturn a / b' },
    warn: { js: 'In JavaScript <code>1 / 0</code> is <code>Infinity</code> and does not throw.', py: 'In Python <code>1 / 0</code> raises <code>ZeroDivisionError</code>, which crashes the program unless handled.' },
    key: 'Check the dangerous case first, before the normal work.',
    task: 'return a divided by b, or null when b is 0.',
    t: [[10, 2, 5], [1, 0, null], [0, 5, 0], [7, 2, 3.5]],
    jsSol: 'if (b === 0) return null;\nreturn a / b;', pySol: 'if b == 0:\n    return None\nreturn a / b',
    hint: 'Return null first if b is 0.' });

  F({ title: 'Parsing messy input', js: 'parseNumbers', py: 'parse_numbers', params: 'text',
    idea: 'Text from files, forms and the web is messy. <b>Parsing</b> turns it into clean data: split, trim each piece, keep only what is valid, convert. Never assume the input is tidy.',
    ex: { js: '"1, 2, x".split(",")        // ["1"," 2"," x"]\n" 2".trim()                  // "2"\n/^-?\\d+$/.test("x")         // false (not a whole number)', py: '"1, 2, x".split(",")        # ["1"," 2"," x"]\n" 2".strip()                 # "2"\n"x".lstrip("-").isdigit()   # False (not a whole number)' },
    warn: 'Check <i>before</i> converting; converting bad text silently gives NaN (JavaScript) or crashes (Python).',
    key: 'Trust nothing: trim, validate, then convert.',
    task: 'text holds comma-separated items. Return an array of the items that are whole numbers (an optional minus sign then digits), as numbers, in order. Ignore everything else; "3.5" is not a whole number.',
    t: [['1, 2, x, 4', [1, 2, 4]], ['', []], ['-5,7', [-5, 7]], ['3.5, 2', [2]]],
    jsSol: 'const out = [];\nfor (const part of text.split(",")) {\n  const p = part.trim();\n  if (/^-?\\d+$/.test(p)) out.push(Number(p));\n}\nreturn out;', pySol: 'out = []\nfor part in text.split(","):\n    p = part.strip()\n    digits = p[1:] if p.startswith("-") else p\n    if digits.isascii() and digits.isdigit():\n        out.append(int(p))\nreturn out',
    hint: 'Split on commas, trim each piece, test it, then convert.' });

  /* ---- 8. Patterns of the masters ---- */
  F({ title: 'Stacks: matching brackets', js: 'isBalanced', py: 'is_balanced', params: 'text',
    idea: 'A <b>stack</b> is a pile: you add to the top and remove from the top (last in, first out). It is the right tool whenever the <i>most recent</i> unfinished thing must be finished first, like closing brackets. Push each opener; when you see a closer it must match the top.',
    ex: '"([])"   push ( → push [ → ] matches [ → ) matches (  → stack empty → balanced\n"(]"     push ( → ] does not match ( → not balanced',
    warn: 'Also fail if a closer arrives with an empty stack, or if openers remain at the end.',
    key: 'Nested things finish in reverse order, which is exactly what a stack gives you.',
    task: 'text may contain (), [] and {} plus other characters (ignore those). Return true if every bracket is closed in the right order.',
    t: [['([]{})', true], ['(]', false], ['((', false], ['', true], ['a(b)c', true], [')(', false]],
    jsSol: 'const pairs = { ")": "(", "]": "[", "}": "{" };\nconst stack = [];\nfor (const c of text) {\n  if ("([{".includes(c)) stack.push(c);\n  else if (c in pairs) {\n    if (stack.pop() !== pairs[c]) return false;\n  }\n}\nreturn stack.length === 0;',
    pySol: 'pairs = {")": "(", "]": "[", "}": "{"}\nstack = []\nfor c in text:\n    if c in "([{":\n        stack.append(c)\n    elif c in pairs:\n        if not stack or stack.pop() != pairs[c]:\n            return False\nreturn not stack',
    hint: 'Push openers; for a closer, the popped item must be its partner.' });

  F({ title: 'Hash maps: remember what you saw', js: 'twoSum', py: 'two_sum', params: 'numbers, target',
    idea: 'A lookup table beats a second loop. While walking the list, store each value’s index. For each new number ask: “have I already seen <code>target − number</code>?” That one lookup replaces the whole inner loop, so the work grows with n instead of n × n.',
    ex: { js: 'const seen = new Map();   // value → index\nconst need = target - x;\nif (seen.has(need)) return [seen.get(need), i];', py: 'seen = {}   # value → index\nneed = target - x\nif need in seen:\n    return [seen[need], i]' },
    warn: 'Look up <i>before</i> storing the current number, or a number could pair with itself.',
    key: 'Trade a little memory for a lot of speed.',
    task: 'exactly one pair of different positions adds up to target. Return their indexes as [i, j] with i &lt; j.',
    t: [[[2, 7, 11, 15], 9, [0, 1]], [[3, 2, 4], 6, [1, 2]], [[3, 3], 6, [0, 1]], [[-1, -2, -3, -4], -6, [1, 3]]],
    jsSol: 'const seen = new Map();\nfor (let i = 0; i < numbers.length; i++) {\n  const need = target - numbers[i];\n  if (seen.has(need)) return [seen.get(need), i];\n  seen.set(numbers[i], i);\n}\nreturn null;', pySol: 'seen = {}\nfor i, x in enumerate(numbers):\n    need = target - x\n    if need in seen:\n        return [seen[need], i]\n    seen[x] = i\nreturn None',
    hint: 'For each number, check whether target - number is already in the map; then store the number.' });

  F({ title: 'Binary search: halve the problem', js: 'binarySearch', py: 'binary_search', params: 'values, target',
    idea: 'If the data is <b>sorted</b>, look in the middle: if the target is smaller, discard the right half; if larger, discard the left half. Each step halves the search area, so 1,000,000 items need at most 20 steps (log₂).',
    ex: 'lo = 0, hi = n - 1\nwhile lo <= hi:\n    mid = floor((lo + hi) / 2)\n    found → return mid\n    target bigger → lo = mid + 1\n    target smaller → hi = mid - 1',
    warn: 'Use <code>lo &lt;= hi</code>, and always move past <code>mid</code> (±1) or the loop can run forever.',
    key: 'Sorted data lets you throw away half the work each step.',
    task: 'return the index of target in the sorted array, or -1 if absent.',
    t: [[[1, 3, 5, 7, 9], 7, 3], [[1, 3, 5, 7, 9], 1, 0], [[1, 3, 5, 7, 9], 4, -1], [[], 1, -1], [[2], 2, 0], [[1, 3, 5, 7, 9], 9, 4]],
    jsSol: 'let lo = 0, hi = values.length - 1;\nwhile (lo <= hi) {\n  const mid = Math.floor((lo + hi) / 2);\n  if (values[mid] === target) return mid;\n  if (values[mid] < target) lo = mid + 1;\n  else hi = mid - 1;\n}\nreturn -1;', pySol: 'lo, hi = 0, len(values) - 1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if values[mid] == target:\n        return mid\n    if values[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1\nreturn -1',
    hint: 'Compare values[mid] with target and move lo or hi past mid.' });

  F({ title: 'Faster checks with a set', js: 'hasDuplicate', py: 'has_duplicate', params: 'items',
    idea: 'Comparing every pair finds duplicates but takes about n × n steps. Walking once while remembering what you have seen in a <b>set</b> takes about n steps. Choosing the right structure is often the whole optimisation.',
    ex: { js: 'const seen = new Set();\nfor (const x of items) {\n  if (seen.has(x)) return true;\n  seen.add(x);\n}\nreturn false;', py: 'seen = set()\nfor x in items:\n    if x in seen:\n        return True\n    seen.add(x)\nreturn False' },
    warn: 'Case matters: <code>"a"</code> and <code>"A"</code> are different values.',
    key: 'Seen-before checks belong in a set.',
    task: 'return true if any value appears more than once.',
    t: [[[1, 2, 3], false], [[1, 2, 1], true], [[], false], [['a', 'A'], false], [[5, 5], true]],
    jsSol: 'const seen = new Set();\nfor (const x of items) {\n  if (seen.has(x)) return true;\n  seen.add(x);\n}\nreturn false;', pySol: 'seen = set()\nfor x in items:\n    if x in seen:\n        return True\n    seen.add(x)\nreturn False',
    hint: 'Return true as soon as x is already in the set.' });

  F({ title: 'Test the edges', js: 'clamp', py: 'clamp', params: 'n, lo, hi',
    idea: 'Bugs hide at <b>boundaries</b>. For any function, test a value below the range, inside it, above it, <i>exactly on</i> each edge, and the empty or zero case. Writing these tests first also clarifies what the function should do.',
    ex: 'clamp(5, 0, 10)   → 5    inside\nclamp(-3, 0, 10)  → 0    below\nclamp(99, 0, 10)  → 10   above\nclamp(10, 0, 10)  → 10   on the edge',
    warn: 'When lo equals hi the only possible answer is that value.',
    key: 'If you only test the middle, you have not tested the function.',
    task: 'return n limited to the range lo..hi: lo if n is below it, hi if n is above it, otherwise n.',
    t: [[5, 0, 10, 5], [-3, 0, 10, 0], [99, 0, 10, 10], [0, 0, 0, 0], [10, 0, 10, 10], [0, 0, 10, 0]],
    jsSol: 'if (n < lo) return lo;\nif (n > hi) return hi;\nreturn n;', pySol: 'if n < lo:\n    return lo\nif n > hi:\n    return hi\nreturn n',
    hint: 'Three cases: below lo, above hi, otherwise n.' });

  F({ title: 'Capstone: Roman numerals', js: 'romanToInt', py: 'roman_to_int', params: 'text',
    idea: 'Combine lookup tables, loops and a rule. Roman numerals add values left to right (I=1, V=5, X=10, L=50, C=100, D=500, M=1000), except a smaller symbol <b>before</b> a larger one is subtracted: IV = 4, IX = 9, XC = 90.',
    ex: 'MCMXCIV → M (1000) + CM (900) + XC (90) + IV (4) = 1994',
    warn: 'Compare each symbol with the <i>next</i> one, and take care at the last symbol (there is no next).',
    key: 'Turn a rule you can say in words into a comparison with the neighbour.',
    task: 'convert a valid Roman numeral (uppercase) to a number.',
    t: [['III', 3], ['IV', 4], ['IX', 9], ['LVIII', 58], ['MCMXCIV', 1994], ['XL', 40]],
    jsSol: 'const v = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };\nlet total = 0;\nfor (let i = 0; i < text.length; i++) {\n  const cur = v[text[i]], next = v[text[i + 1]] || 0;\n  total += cur < next ? -cur : cur;\n}\nreturn total;', pySol: 'v = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}\ntotal = 0\nfor i, ch in enumerate(text):\n    cur = v[ch]\n    nxt = v[text[i + 1]] if i + 1 < len(text) else 0\n    total += -cur if cur < nxt else cur\nreturn total',
    hint: 'If this symbol is smaller than the next, subtract it; otherwise add it.' });
})();
