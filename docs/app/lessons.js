// Learn track: each lesson's tests are expressions run after the learner's code; `solution` doubles as the self-test (?selftest).
window.LESSONS = [
  // ---------- Track 1: Foundations ----------
  { id: 'functions', track: 'Foundations', title: '1. Functions and return',
    body: `<p>A <b>function</b> is a named recipe. It takes inputs (<i>parameters</i>) and gives back a result with <code>return</code>.</p>
<pre>function double(x) {
  return x * 2;
}
double(4); // 8</pre>
<p><b>Your task:</b> write <code>greet(name)</code> that returns <code>"Hello, NAME!"</code>.</p>`,
    starter: `function greet(name) {\n  // your code here\n}\n\nconsole.log(greet("Ada"));\n`,
    tests: [{ call: 'greet("Ada")', expect: 'Hello, Ada!' }, { call: 'greet("Linus")', expect: 'Hello, Linus!' }],
    hint: 'Join strings with + : "Hello, " + name + "!"',
    solution: `function greet(name) {\n  return "Hello, " + name + "!";\n}\n` },

  { id: 'variables', track: 'Foundations', title: '2. Variables and math',
    body: `<p>Store values with <code>const</code> (never reassigned) or <code>let</code> (can change). Math uses <code>+ - * / %</code> and <code>**</code> for powers.</p>
<pre>const width = 3;
let total = width * 2;
total = total + 1; // 7</pre>
<p><b>Your task:</b> write <code>rectangle(w, h)</code> returning an object <code>{ area, perimeter }</code>.</p>`,
    starter: `function rectangle(w, h) {\n  const area = 0; // fix me\n  const perimeter = 0; // fix me\n  return { area, perimeter };\n}\n`,
    tests: [{ call: 'rectangle(3, 4)', expect: { area: 12, perimeter: 14 } }, { call: 'rectangle(1, 1)', expect: { area: 1, perimeter: 4 } }],
    hint: 'Perimeter is 2 * (w + h).',
    solution: `function rectangle(w, h) {\n  const area = w * h;\n  const perimeter = 2 * (w + h);\n  return { area, perimeter };\n}\n` },

  { id: 'strings', track: 'Foundations', title: '3. Strings',
    body: `<p>Strings have built-in methods: <code>.toUpperCase()</code>, <code>.trim()</code>, <code>.length</code>, <code>.slice(a, b)</code>, <code>.includes(x)</code>.</p>
<p>Template strings use backticks: <code>\`Hi \${name}\`</code>.</p>
<p><b>Your task:</b> write <code>shout(text)</code> that trims spaces, uppercases, and adds <code>"!"</code>.</p>`,
    starter: `function shout(text) {\n  \n}\n`,
    tests: [{ call: 'shout("  hey ")', expect: 'HEY!' }, { call: 'shout("go team")', expect: 'GO TEAM!' }],
    hint: 'Chain methods: text.trim().toUpperCase()',
    solution: `function shout(text) {\n  return text.trim().toUpperCase() + "!";\n}\n` },

  { id: 'conditionals', track: 'Foundations', title: '4. If / else',
    body: `<p>Make decisions with <code>if</code>, <code>else if</code>, <code>else</code>. Compare with <code>=== !== &lt; &gt; &lt;= &gt;=</code>; combine with <code>&amp;&amp;</code> (and), <code>||</code> (or), <code>!</code> (not).</p>
<p><b>Your task:</b> <code>grade(score)</code> returns <code>"A"</code> for 90+, <code>"B"</code> for 80+, <code>"C"</code> for 70+, else <code>"F"</code>.</p>`,
    starter: `function grade(score) {\n  \n}\n`,
    tests: [{ call: 'grade(95)', expect: 'A' }, { call: 'grade(90)', expect: 'A' }, { call: 'grade(85)', expect: 'B' }, { call: 'grade(70)', expect: 'C' }, { call: 'grade(12)', expect: 'F' }],
    hint: 'Check the highest threshold first, then go down.',
    solution: `function grade(score) {\n  if (score >= 90) return "A";\n  if (score >= 80) return "B";\n  if (score >= 70) return "C";\n  return "F";\n}\n` },

  { id: 'loops', track: 'Foundations', title: '5. Loops',
    body: `<p>Repeat work with loops.</p>
<pre>for (let i = 1; i &lt;= 3; i++) {
  console.log(i); // 1, 2, 3
}</pre>
<p><b>Your task:</b> <code>sumTo(n)</code> returns 1 + 2 + … + n (0 when n is 0).</p>`,
    starter: `function sumTo(n) {\n  let total = 0;\n  // loop here\n  return total;\n}\n`,
    tests: [{ call: 'sumTo(3)', expect: 6 }, { call: 'sumTo(10)', expect: 55 }, { call: 'sumTo(0)', expect: 0 }],
    hint: 'for (let i = 1; i <= n; i++) total += i;',
    solution: `function sumTo(n) {\n  let total = 0;\n  for (let i = 1; i <= n; i++) total += i;\n  return total;\n}\n` },

  { id: 'arrays', track: 'Foundations', title: '6. Arrays',
    body: `<p>An <b>array</b> is an ordered list: <code>const xs = [4, 7, 9]</code>. Index from 0: <code>xs[0]</code> is 4. Add with <code>xs.push(v)</code>. Loop with <code>for (const x of xs)</code>.</p>
<p><b>Your task:</b> <code>evens(numbers)</code> returns a new array with only the even numbers.</p>`,
    starter: `function evens(numbers) {\n  const result = [];\n  \n  return result;\n}\n`,
    tests: [{ call: 'evens([1, 2, 3, 4])', expect: [2, 4] }, { call: 'evens([7, 9])', expect: [] }, { call: 'evens([0, -2, 5])', expect: [0, -2] }],
    hint: 'A number is even when x % 2 === 0.',
    solution: `function evens(numbers) {\n  const result = [];\n  for (const x of numbers) if (x % 2 === 0) result.push(x);\n  return result;\n}\n` },

  { id: 'objects', track: 'Foundations', title: '7. Objects',
    body: `<p>An <b>object</b> groups named values: <code>const p = { first: "Ada", last: "Lovelace" }</code>. Read with <code>p.first</code> or <code>p["first"]</code>. Loop keys with <code>Object.keys(p)</code>.</p>
<p><b>Your task:</b> <code>describe(person)</code> returns <code>"Ada Lovelace (36)"</code> from <code>{ first, last, age }</code>.</p>`,
    starter: `function describe(person) {\n  \n}\n`,
    tests: [{ call: 'describe({ first: "Ada", last: "Lovelace", age: 36 })', expect: 'Ada Lovelace (36)' }, { call: 'describe({ first: "Alan", last: "Turing", age: 41 })', expect: 'Alan Turing (41)' }],
    hint: 'Template string: `${person.first} ...`',
    solution: `function describe(person) {\n  return person.first + " " + person.last + " (" + person.age + ")";\n}\n` },

  // ---------- Track 2: Core skills ----------
  { id: 'array-methods', track: 'Core skills', title: '8. map, filter, reduce',
    body: `<p>Arrays have powerful methods that take a function:</p>
<pre>[1,2,3].map(x =&gt; x * 10)        // [10,20,30]
[1,2,3].filter(x =&gt; x &gt; 1)      // [2,3]
[1,2,3].reduce((sum, x) =&gt; sum + x, 0) // 6</pre>
<p><b>Your task:</b> <code>cartTotal(items)</code> — items look like <code>{ price, qty }</code>. Return the total of price × qty.</p>`,
    starter: `function cartTotal(items) {\n  \n}\n`,
    tests: [{ call: 'cartTotal([{ price: 2, qty: 3 }, { price: 5, qty: 1 }])', expect: 11 }, { call: 'cartTotal([])', expect: 0 }],
    hint: 'items.reduce((sum, it) => sum + it.price * it.qty, 0)',
    solution: `function cartTotal(items) {\n  return items.reduce((sum, it) => sum + it.price * it.qty, 0);\n}\n` },

  { id: 'string-processing', track: 'Core skills', title: '9. Processing text',
    body: `<p>Turn a string into characters with <code>[...text]</code> or <code>text.split("")</code>. Split words with <code>text.split(" ")</code>; join back with <code>.join(" ")</code>.</p>
<p><b>Your task:</b> <code>countVowels(text)</code> returns how many of a, e, i, o, u appear (any case).</p>`,
    starter: `function countVowels(text) {\n  \n}\n`,
    tests: [{ call: 'countVowels("Hello World")', expect: 3 }, { call: 'countVowels("AEIOU xyz")', expect: 5 }, { call: 'countVowels("")', expect: 0 }],
    hint: '"aeiou".includes(ch.toLowerCase())',
    solution: `function countVowels(text) {\n  return [...text].filter(ch => "aeiou".includes(ch.toLowerCase())).length;\n}\n` },

  { id: 'closures', track: 'Core skills', title: '10. Closures',
    body: `<p>Functions are values: you can return them. A returned function <b>remembers</b> the variables around it — that memory is a <i>closure</i>.</p>
<pre>function adder(n) { return x =&gt; x + n; }
const add5 = adder(5);
add5(2); // 7</pre>
<p><b>Your task:</b> <code>makeCounter()</code> returns a function; each call returns the next number starting at 1.</p>`,
    starter: `function makeCounter() {\n  \n}\n`,
    tests: [{ call: '(() => { const c = makeCounter(); c(); c(); return c(); })()', expect: 3 }, { call: '(() => { const a = makeCounter(), b = makeCounter(); a(); a(); return b(); })()', expect: 1 }],
    hint: 'let count = 0; return () => ++count;',
    solution: `function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\n` },

  { id: 'recursion', track: 'Core skills', title: '11. Recursion',
    body: `<p>A <b>recursive</b> function calls itself on a smaller problem, and stops at a <i>base case</i>.</p>
<pre>function countdown(n) {
  if (n === 0) return;   // base case
  console.log(n);
  countdown(n - 1);      // smaller problem
}</pre>
<p><b>Your task:</b> <code>factorial(n)</code> = n × (n−1) × … × 1, and <code>factorial(0)</code> is 1.</p>`,
    starter: `function factorial(n) {\n  \n}\n`,
    tests: [{ call: 'factorial(0)', expect: 1 }, { call: 'factorial(5)', expect: 120 }, { call: 'factorial(10)', expect: 3628800 }],
    hint: 'if (n === 0) return 1; return n * factorial(n - 1);',
    solution: `function factorial(n) {\n  if (n === 0) return 1;\n  return n * factorial(n - 1);\n}\n` },

  { id: 'classes', track: 'Core skills', title: '12. Classes',
    body: `<p>A <b>class</b> is a blueprint for objects that bundle data and behaviour.</p>
<pre>class Dog {
  constructor(name) { this.name = name; }
  bark() { return this.name + " says woof"; }
}
new Dog("Rex").bark();</pre>
<p><b>Your task:</b> build <code>class Stack</code> with <code>push(x)</code>, <code>pop()</code> (returns the item, or <code>undefined</code> if empty), <code>peek()</code>, and a <code>size</code> getter.</p>`,
    starter: `class Stack {\n  constructor() {\n    this.items = [];\n  }\n  // push, pop, peek, get size()\n}\n`,
    tests: [
      { call: '(() => { const s = new Stack(); s.push(1); s.push(2); return [s.pop(), s.size]; })()', expect: [2, 1] },
      { call: '(() => { const s = new Stack(); s.push("a"); return [s.peek(), s.size]; })()', expect: ['a', 1] },
      { call: 'new Stack().pop() === undefined', expect: true }],
    hint: 'Use this.items.push / this.items.pop and this.items[this.items.length - 1]. A getter is written `get size() { ... }`.',
    solution: `class Stack {\n  constructor() { this.items = []; }\n  push(x) { this.items.push(x); }\n  pop() { return this.items.pop(); }\n  peek() { return this.items[this.items.length - 1]; }\n  get size() { return this.items.length; }\n}\n` },

  { id: 'errors', track: 'Core skills', title: '13. Handling errors',
    body: `<p>Code that can fail goes in <code>try { … } catch (err) { … }</code>. Raise your own errors with <code>throw new Error("message")</code>.</p>
<p><b>Your task:</b> <code>safeParse(json)</code> returns the parsed value from <code>JSON.parse</code>, or <code>null</code> if the text is not valid JSON.</p>`,
    starter: `function safeParse(json) {\n  \n}\n`,
    tests: [{ call: 'safeParse(\'{"a":1}\')', expect: { a: 1 } }, { call: 'safeParse("not json")', expect: null }, { call: 'safeParse("[1,2]")', expect: [1, 2] }],
    hint: 'try { return JSON.parse(json); } catch { return null; }',
    solution: `function safeParse(json) {\n  try { return JSON.parse(json); } catch { return null; }\n}\n` },

  { id: 'async', track: 'Core skills', title: '14. Async and await',
    body: `<p>Slow work (network, timers, files) returns a <b>Promise</b>. Inside an <code>async</code> function, <code>await</code> pauses until it finishes.</p>
<pre>const wait = ms =&gt; new Promise(r =&gt; setTimeout(r, ms));
async function demo() { await wait(100); return "done"; }</pre>
<p><b>Your task:</b> <code>async function slowDouble(n)</code> waits 50 ms, then returns <code>n * 2</code>.</p>`,
    starter: `const wait = ms => new Promise(r => setTimeout(r, ms));\n\nasync function slowDouble(n) {\n  \n}\n`,
    tests: [{ call: 'slowDouble(4)', expect: 8 }, { call: 'Promise.all([slowDouble(1), slowDouble(2)])', expect: [2, 4] }],
    hint: 'await wait(50); return n * 2;',
    solution: `const wait = ms => new Promise(r => setTimeout(r, ms));\n\nasync function slowDouble(n) {\n  await wait(50);\n  return n * 2;\n}\n` },

  // ---------- Track 3: Problem solving ----------
  { id: 'palindrome', track: 'Problem solving', title: '15. Palindromes',
    body: `<p>Break problems down: <i>clean the input → transform → compare</i>.</p>
<p><b>Your task:</b> <code>isPalindrome(text)</code> is true if the text reads the same backwards, ignoring case and anything that is not a letter or digit.</p>`,
    starter: `function isPalindrome(text) {\n  \n}\n`,
    tests: [{ call: 'isPalindrome("Racecar")', expect: true }, { call: 'isPalindrome("A man, a plan, a canal: Panama")', expect: true }, { call: 'isPalindrome("hello")', expect: false }],
    hint: 'text.toLowerCase().replace(/[^a-z0-9]/g, "") then compare with its reverse: [...s].reverse().join("")',
    solution: `function isPalindrome(text) {\n  const s = text.toLowerCase().replace(/[^a-z0-9]/g, "");\n  return s === [...s].reverse().join("");\n}\n` },

  { id: 'fizzbuzz', track: 'Problem solving', title: '16. FizzBuzz',
    body: `<p>The classic interview warm-up.</p>
<p><b>Your task:</b> <code>fizzbuzz(n)</code> returns an array for 1..n where multiples of 3 are <code>"Fizz"</code>, of 5 are <code>"Buzz"</code>, of both are <code>"FizzBuzz"</code>, and everything else is the number.</p>`,
    starter: `function fizzbuzz(n) {\n  \n}\n`,
    tests: [{ call: 'fizzbuzz(5)', expect: [1, 2, 'Fizz', 4, 'Buzz'] }, { call: 'fizzbuzz(15)[14]', expect: 'FizzBuzz' }],
    hint: 'Check % 15 (both) before % 3 and % 5.',
    solution: `function fizzbuzz(n) {\n  const out = [];\n  for (let i = 1; i <= n; i++) {\n    out.push(i % 15 === 0 ? "FizzBuzz" : i % 3 === 0 ? "Fizz" : i % 5 === 0 ? "Buzz" : i);\n  }\n  return out;\n}\n` },

  { id: 'hashmaps', track: 'Problem solving', title: '17. Hash maps (Two Sum)',
    body: `<p>A <code>Map</code> gives instant lookup by key. Trading memory for speed turns an O(n²) double loop into a single O(n) pass.</p>
<p><b>Your task:</b> <code>twoSum(nums, target)</code> returns the indexes <code>[i, j]</code> (i &lt; j) of two numbers that add up to target, or <code>null</code>.</p>`,
    starter: `function twoSum(nums, target) {\n  const seen = new Map(); // value -> index\n  \n}\n`,
    tests: [{ call: 'twoSum([2, 7, 11, 15], 9)', expect: [0, 1] }, { call: 'twoSum([3, 2, 4], 6)', expect: [1, 2] }, { call: 'twoSum([1, 2], 10)', expect: null }],
    hint: 'For each x at index j: if seen has (target - x), return [seen.get(target - x), j]; else seen.set(x, j).',
    solution: `function twoSum(nums, target) {\n  const seen = new Map();\n  for (let j = 0; j < nums.length; j++) {\n    const need = target - nums[j];\n    if (seen.has(need)) return [seen.get(need), j];\n    seen.set(nums[j], j);\n  }\n  return null;\n}\n` },

  { id: 'binary-search', track: 'Problem solving', title: '18. Binary search',
    body: `<p>On a <b>sorted</b> array, check the middle and throw away the half that cannot hold the answer. 1,000,000 items take only ~20 steps (O(log n)).</p>
<p><b>Your task:</b> <code>binarySearch(sorted, target)</code> returns the index of target, or <code>-1</code>.</p>`,
    starter: `function binarySearch(sorted, target) {\n  let lo = 0, hi = sorted.length - 1;\n  \n  return -1;\n}\n`,
    tests: [{ call: 'binarySearch([1, 3, 5, 7, 9], 7)', expect: 3 }, { call: 'binarySearch([1, 3, 5, 7, 9], 1)', expect: 0 }, { call: 'binarySearch([1, 3, 5], 4)', expect: -1 }, { call: 'binarySearch([], 4)', expect: -1 }],
    hint: 'while (lo <= hi) { const mid = Math.floor((lo + hi) / 2); ... move lo = mid + 1 or hi = mid - 1 }',
    solution: `function binarySearch(sorted, target) {\n  let lo = 0, hi = sorted.length - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (sorted[mid] === target) return mid;\n    if (sorted[mid] < target) lo = mid + 1; else hi = mid - 1;\n  }\n  return -1;\n}\n` },

  { id: 'frequency', track: 'Problem solving', title: '19. Counting things',
    body: `<p>Counting with an object or Map is one of the most reused patterns in programming.</p>
<p><b>Your task:</b> <code>mostCommon(words)</code> returns the word that appears most often (first one wins a tie), or <code>null</code> for an empty list.</p>`,
    starter: `function mostCommon(words) {\n  \n}\n`,
    tests: [{ call: 'mostCommon(["a", "b", "a", "c", "b", "a"])', expect: 'a' }, { call: 'mostCommon(["x", "y"])', expect: 'x' }, { call: 'mostCommon([])', expect: null }],
    hint: 'Count into a Map, then loop to find the max. Only replace the best when the count is strictly bigger.',
    solution: `function mostCommon(words) {\n  const counts = new Map();\n  let best = null, bestN = 0;\n  for (const w of words) {\n    const n = (counts.get(w) || 0) + 1;\n    counts.set(w, n);\n  }\n  for (const [w, n] of counts) if (n > bestN) { best = w; bestN = n; }\n  return best;\n}\n` },

  { id: 'sorting', track: 'Problem solving', title: '20. Sorting objects',
    body: `<p><code>arr.sort((a, b) =&gt; a - b)</code> sorts numbers. The compare function returns negative (a first), positive (b first) or 0. <code>localeCompare</code> compares strings.</p>
<p><b>Your task:</b> <code>leaderboard(players)</code> sorts <code>{ name, score }</code> by score high→low, ties by name A→Z, and returns just the names. Don't change the input array.</p>`,
    starter: `function leaderboard(players) {\n  \n}\n`,
    tests: [{ call: 'leaderboard([{ name: "Bo", score: 5 }, { name: "Al", score: 9 }, { name: "Cy", score: 5 }])', expect: ['Al', 'Bo', 'Cy'] },
      { call: '(() => { const p = [{ name: "B", score: 1 }, { name: "A", score: 2 }]; leaderboard(p); return p[0].name; })()', expect: 'B' }],
    hint: '[...players].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name)).map(p => p.name)',
    solution: `function leaderboard(players) {\n  return [...players]\n    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))\n    .map(p => p.name);\n}\n` },

  // ---------- Track 4: Python (runs on your PC, desktop app only) ----------
  { id: 'py-functions', lang: 'python', track: 'Python', title: '21. Python functions',
    body: `<p>Python uses <b>indentation</b> instead of braces, and <code>def</code> to make functions. f-strings fill in values: <code>f"Hi {name}"</code>.</p>
<pre>def double(x):
    return x * 2</pre>
<p><b>Your task:</b> <code>greet(name)</code> returns <code>"Hello, NAME!"</code>.</p>`,
    starter: `def greet(name):\n    pass  # your code here\n\nprint(greet("Ada"))\n`,
    tests: [{ call: 'greet("Ada")', expect: 'Hello, Ada!' }, { call: 'greet("Guido")', expect: 'Hello, Guido!' }],
    hint: 'return f"Hello, {name}!"',
    solution: `def greet(name):\n    return f"Hello, {name}!"\n` },

  { id: 'py-lists', lang: 'python', track: 'Python', title: '22. Lists and comprehensions',
    body: `<p>Lists: <code>nums = [1, 2, 3]</code>, <code>nums.append(4)</code>, <code>len(nums)</code>. A <b>list comprehension</b> builds a list in one line:</p>
<pre>[x * 10 for x in range(1, 4)]   # [10, 20, 30]
[x for x in nums if x > 1]      # filter</pre>
<p><b>Your task:</b> <code>squares(n)</code> returns <code>[1, 4, 9, …, n²]</code>.</p>`,
    starter: `def squares(n):\n    pass\n`,
    tests: [{ call: 'squares(3)', expect: [1, 4, 9] }, { call: 'squares(0)', expect: [] }, { call: 'squares(5)[-1]', expect: 25 }],
    hint: 'range(1, n + 1) gives 1..n',
    solution: `def squares(n):\n    return [x * x for x in range(1, n + 1)]\n` },

  { id: 'py-dicts', lang: 'python', track: 'Python', title: '23. Dictionaries',
    body: `<p>A <b>dict</b> maps keys to values: <code>ages = {"ada": 36}</code>. Read with <code>ages["ada"]</code> or <code>ages.get("bob", 0)</code> (default when missing).</p>
<p><b>Your task:</b> <code>word_count(text)</code> returns a dict of how many times each lowercase word appears (split on spaces).</p>`,
    starter: `def word_count(text):\n    counts = {}\n    \n    return counts\n`,
    tests: [{ call: 'word_count("the cat the hat")', expect: { the: 2, cat: 1, hat: 1 } }, { call: 'word_count("Go go GO")', expect: { go: 3 } }],
    hint: 'for w in text.lower().split(): counts[w] = counts.get(w, 0) + 1',
    solution: `def word_count(text):\n    counts = {}\n    for w in text.lower().split():\n        counts[w] = counts.get(w, 0) + 1\n    return counts\n` },

  { id: 'py-strings', lang: 'python', track: 'Python', title: '24. Strings and slicing',
    body: `<p>Strings slice like lists: <code>s[0]</code> first char, <code>s[-1]</code> last, <code>s[::-1]</code> reversed. Useful methods: <code>.split()</code>, <code>.upper()</code>, <code>"".join(parts)</code>.</p>
<p><b>Your task:</b> <code>initials(name)</code> turns <code>"ada king lovelace"</code> into <code>"AKL"</code>.</p>`,
    starter: `def initials(name):\n    pass\n`,
    tests: [{ call: 'initials("ada king lovelace")', expect: 'AKL' }, { call: 'initials("Grace Hopper")', expect: 'GH' }],
    hint: '"".join(word[0] for word in name.split()).upper()',
    solution: `def initials(name):\n    return "".join(w[0] for w in name.split()).upper()\n` },

  { id: 'py-control', lang: 'python', track: 'Python', title: '25. Loops and if',
    body: `<p><code>for x in items:</code> loops; <code>if / elif / else</code> decides; <code>and</code>, <code>or</code>, <code>not</code> combine conditions.</p>
<p><b>Your task:</b> <code>classify(nums)</code> returns a dict <code>{"pos": …, "neg": …, "zero": …}</code> counting each kind.</p>`,
    starter: `def classify(nums):\n    result = {"pos": 0, "neg": 0, "zero": 0}\n    \n    return None  # return result when done\n`,
    tests: [{ call: 'classify([1, -2, 0, 5])', expect: { pos: 2, neg: 1, zero: 1 } }, { call: 'classify([])', expect: { pos: 0, neg: 0, zero: 0 } }],
    hint: 'if n > 0: ... elif n < 0: ... else: ...',
    solution: `def classify(nums):\n    result = {"pos": 0, "neg": 0, "zero": 0}\n    for n in nums:\n        if n > 0:\n            result["pos"] += 1\n        elif n < 0:\n            result["neg"] += 1\n        else:\n            result["zero"] += 1\n    return result\n` },

  { id: 'py-defaults', lang: 'python', track: 'Python', title: '26. Default and keyword arguments',
    body: `<p>Parameters can have defaults: <code>def power(base, exp=2)</code>. Callers can name arguments: <code>power(exp=3, base=2)</code>.</p>
<p><b>Your task:</b> <code>power(base, exp=2)</code> returns base to the power exp. (Python uses <code>**</code>.)</p>`,
    starter: `def power(base, exp):\n    pass\n`,
    tests: [{ call: 'power(3)', expect: 9 }, { call: 'power(2, 10)', expect: 1024 }, { call: 'power(exp=3, base=2)', expect: 8 }],
    hint: 'def power(base, exp=2): return base ** exp',
    solution: `def power(base, exp=2):\n    return base ** exp\n` },

  { id: 'py-classes', lang: 'python', track: 'Python', title: '27. Python classes',
    body: `<p>Classes use <code>__init__</code> as the constructor and <code>self</code> for the object itself.</p>
<pre>class Dog:
    def __init__(self, name):
        self.name = name
    def bark(self):
        return f"{self.name} says woof"</pre>
<p><b>Your task:</b> <code>BankAccount(balance=0)</code> with <code>deposit(x)</code> and <code>withdraw(x)</code> that both return the new balance. Withdrawing more than the balance raises <code>ValueError("insufficient funds")</code>.</p>`,
    starter: `class BankAccount:\n    def __init__(self, balance=0):\n        self.balance = balance\n`,
    tests: [{ call: 'BankAccount().deposit(50)', expect: 50 }, { call: 'BankAccount(10).withdraw(4)', expect: 6 }, { call: '(lambda a: (a.deposit(5), a.withdraw(3), a.balance)[-1])(BankAccount())', expect: 2 },
      { call: 'BankAccount(1).withdraw(5)', expect: 'ValueError: insufficient funds' }],
    hint: 'def withdraw(self, x):\n    if x > self.balance: raise ValueError("insufficient funds")\n    self.balance -= x\n    return self.balance',
    solution: `class BankAccount:\n    def __init__(self, balance=0):\n        self.balance = balance\n\n    def deposit(self, x):\n        self.balance += x\n        return self.balance\n\n    def withdraw(self, x):\n        if x > self.balance:\n            raise ValueError("insufficient funds")\n        self.balance -= x\n        return self.balance\n` },

  { id: 'py-errors', lang: 'python', track: 'Python', title: '28. try / except',
    body: `<p>Catch errors with <code>try: … except SomeError: …</code>. Catch the <i>specific</i> error you expect, not everything.</p>
<p><b>Your task:</b> <code>safe_divide(a, b)</code> returns <code>a / b</code>, or <code>None</code> when b is 0.</p>`,
    starter: `def safe_divide(a, b):\n    pass\n`,
    tests: [{ call: 'safe_divide(10, 4)', expect: 2.5 }, { call: 'safe_divide(1, 0)', expect: null }],
    hint: 'try: return a / b\nexcept ZeroDivisionError: return None',
    solution: `def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return None\n` },

  { id: 'py-recursion', lang: 'python', track: 'Python', title: '29. Recursion: flatten',
    body: `<p>Nested data is a natural fit for recursion. <code>isinstance(x, list)</code> tells you if something is a list.</p>
<p><b>Your task:</b> <code>flatten(items)</code> turns <code>[1, [2, [3, 4]], 5]</code> into <code>[1, 2, 3, 4, 5]</code>.</p>`,
    starter: `def flatten(items):\n    out = []\n    \n    return out\n`,
    tests: [{ call: 'flatten([1, [2, [3, 4]], 5])', expect: [1, 2, 3, 4, 5] }, { call: 'flatten([[[]]])', expect: [] }],
    hint: 'for x in items: out.extend(flatten(x)) if isinstance(x, list) else out.append(x)',
    solution: `def flatten(items):\n    out = []\n    for x in items:\n        if isinstance(x, list):\n            out.extend(flatten(x))\n        else:\n            out.append(x)\n    return out\n` },

  { id: 'py-sorting', lang: 'python', track: 'Python', title: '30. Sorting with key=',
    body: `<p><code>sorted(items, key=..., reverse=True)</code> sorts by whatever the key function returns. <code>lambda p: p["age"]</code> is a tiny inline function.</p>
<p><b>Your task:</b> <code>oldest_first(people)</code> takes dicts with <code>name</code> and <code>age</code> and returns names, oldest first (ties: name A→Z).</p>`,
    starter: `def oldest_first(people):\n    pass\n`,
    tests: [{ call: 'oldest_first([{"name": "Bo", "age": 30}, {"name": "Al", "age": 41}, {"name": "Cy", "age": 30}])', expect: ['Al', 'Bo', 'Cy'] }],
    hint: 'sorted(people, key=lambda p: (-p["age"], p["name"]))',
    solution: `def oldest_first(people):\n    return [p["name"] for p in sorted(people, key=lambda p: (-p["age"], p["name"]))]\n` },

  { id: 'py-files', lang: 'python', track: 'Python', title: '31. Generators',
    body: `<p>A function with <code>yield</code> is a <b>generator</b>: it hands out values one at a time, so it can describe endless sequences without using endless memory.</p>
<pre>def count_up():
    n = 1
    while True:
        yield n
        n += 1</pre>
<p><b>Your task:</b> <code>fib(n)</code> returns the first n Fibonacci numbers as a list: <code>[0, 1, 1, 2, 3, 5, …]</code>. (Bonus: write a generator and use it.)</p>`,
    starter: `def fib(n):\n    pass\n`,
    tests: [{ call: 'fib(7)', expect: [0, 1, 1, 2, 3, 5, 8] }, { call: 'fib(1)', expect: [0] }, { call: 'fib(0)', expect: [] }],
    hint: 'a, b = 0, 1; repeat n times: append a, then a, b = b, a + b',
    solution: `def fib_gen():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a + b\n\ndef fib(n):\n    g = fib_gen()\n    return [next(g) for _ in range(n)]\n` },

  // ---------- Track 5: Developer tools (read, then try it in the Terminal) ----------
  { id: 'tool-terminal', track: 'Developer tools', title: '32. Terminal basics', guide: true,
    body: `<p>The <b>Terminal</b> panel (Ctrl+\`) runs PowerShell in your open folder. Try these:</p>
<pre>pwd                 # where am I?
ls                  # list files
mkdir demo          # make a folder
cd demo             # go into it
cd ..               # go back up
echo "hi" > a.txt   # write a file
cat a.txt           # read it
py --version        # is Python installed?
node --version      # is Node installed?</pre>
<p>Tips: ↑/↓ recall earlier commands. <b>Stop</b> (or Ctrl+C in the input) kills a running program. Read errors from the <i>top</i>: the first line usually says what went wrong.</p>` },
  { id: 'tool-git', track: 'Developer tools', title: '33. Git basics', guide: true,
    body: `<p><b>Git</b> saves snapshots ("commits") of your project so you can undo mistakes and share code.</p>
<ol><li>Open a folder, open the <b>Source Control</b> view (branch icon), press <b>Init repo</b>.</li>
<li>Edit a file — it appears under Changes. Click it to see a side-by-side diff.</li>
<li>Type a message ("add greeting") and press <b>Commit</b>. That stages everything and saves a snapshot.</li>
<li>To put it on GitHub: create an empty repo on github.com, then in the Terminal:<pre>git remote add origin https://github.com/YOU/REPO.git
git push -u origin main</pre></li></ol>
<p>Good habits: commit small, write messages that say <i>why</i>, never commit passwords or API keys.</p>` },
  { id: 'tool-debugging', track: 'Developer tools', title: '34. Debugging like a pro', guide: true,
    body: `<ol><li><b>Reproduce it.</b> Find the smallest input that breaks.</li>
<li><b>Read the error.</b> The message and line number are a gift. Red squiggles and the <b>Problems</b> tab show mistakes before you even run.</li>
<li><b>Print the truth.</b> <code>console.log(x)</code> / <code>print(x)</code> right before the line that fails. Is the value what you think?</li>
<li><b>Halve the problem.</b> Comment out half the code — does it still break? Repeat.</li>
<li><b>Explain it out loud</b> ("rubber duck"). Saying each step usually reveals the wrong assumption.</li>
<li><b>Fix the cause, then add a test</b> so it never comes back.</li></ol>` },
];

window.ROADMAP = `<h3>After the lessons: the full path</h3>
<ol>
<li><b>Build small projects in this editor.</b> Open a folder, make <code>index.html</code> + <code>app.js</code>, press F5 to preview. Ideas: to-do list, tip calculator, quiz game.</li>
<li><b>HTML &amp; CSS.</b> Structure (headings, forms, lists) and layout (flexbox, grid). Edit an <code>.html</code> file here and press F5.</li>
<li><b>The DOM.</b> <code>document.querySelector</code>, <code>addEventListener</code>, changing text and classes from JavaScript.</li>
<li><b>Git.</b> <code>git init</code>, <code>add</code>, <code>commit</code>, <code>branch</code>, <code>push</code> to GitHub. Commit small and often.</li>
<li><b>The terminal.</b> <code>cd</code>, <code>ls</code>/<code>dir</code>, running programs, reading error messages top-down.</li>
<li><b>Node.js &amp; npm.</b> Run JavaScript outside the browser, install packages, write a small CLI tool.</li>
<li><b>A second language.</b> Python is a great pick: same ideas (variables, loops, functions, classes), different syntax.</li>
<li><b>Data structures &amp; algorithms.</b> Stacks, queues, trees, graphs, sorting, Big-O. Keep practising problem-solving lessons.</li>
<li><b>Testing &amp; debugging.</b> Write tests like the ones that check your lessons; use breakpoints and <code>console.log</code> wisely.</li>
<li><b>Ship something.</b> A real project someone else uses teaches more than any course.</li>
</ol>`;
