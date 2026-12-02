// Concept quizzes: guide-style lessons with multiple-choice questions ([question, [options], correctIndex, why]).
(() => {
  const Q = (id, title, intro, qs) => LESSONS.push({ id: 'quiz-' + id, track: 'Concept Quizzes', title, guide: true, quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: `<p>${intro}</p><p class="info">Answer every question, then press <b>Check answers</b>. Get them all right to complete the quiz.</p>` });
  Q('js-types', 'Quiz: JavaScript values & types', 'How JavaScript stores and compares values.', [
    ['What does <code>typeof null</code> return?', ['"null"', '"object"', '"undefined"', '"number"'], 1, 'A historic quirk from JavaScript’s first version — null reports "object".'],
    ['Which comparison is <b>true</b>?', ['1 === "1"', 'null === undefined', 'NaN === NaN', '0 == ""'], 3, '== converts types: "" becomes 0. Prefer === to avoid such surprises; NaN never equals itself.'],
    ['Which declaration cannot be reassigned?', ['var', 'let', 'const', 'function'], 2, 'const bindings can’t be reassigned (but a const object’s contents can still change).'],
    ['What is <code>0.1 + 0.2 === 0.3</code>?', ['true', 'false', 'throws an error', 'undefined'], 1, 'Binary floating point can’t store 0.1 exactly; the sum is 0.30000000000000004.'],
    ['What does <code>[10, 9, 1].sort()</code> give?', ['[1, 9, 10]', '[10, 9, 1]', '[1, 10, 9]', '[9, 10, 1]'], 2, 'Default sort compares strings: "1" < "10" < "9". Pass (a, b) => a - b for numbers.'],
  ]);
  Q('js-functions', 'Quiz: Functions & scope', 'Functions, closures and this.', [
    ['A function that remembers variables from where it was created is a…', ['callback', 'closure', 'prototype', 'promise'], 1, 'Closures keep access to their outer scope even after the outer function returns.'],
    ['What does a function return if it has no return statement?', ['null', '0', 'undefined', 'an empty string'], 2, 'Every JS function returns undefined by default.'],
    ['Arrow functions differ from regular functions because they…', ['can’t take parameters', 'don’t have their own this', 'always run async', 'can’t return objects'], 1, 'Arrow functions take this from the surrounding scope.'],
    ['<code>function f(a, b = 2) {}</code> — what is b in <code>f(1)</code>?', ['undefined', '2', 'null', '1'], 1, 'Default parameters apply when the argument is undefined.'],
    ['Which collects all remaining arguments into an array?', ['...args', 'arguments[]', '*args', 'args...'], 0, 'Rest parameters: function f(...args). (*args is Python.)'],
  ]);
  Q('js-arrays', 'Quiz: Arrays & objects', 'The everyday data structures of JavaScript.', [
    ['Which method returns a <b>new</b> array with each item transformed?', ['forEach', 'map', 'push', 'sort'], 1, 'map returns a new array; forEach returns undefined; sort mutates.'],
    ['How do you copy an array shallowly?', ['const b = a', 'const b = [...a]', 'const b = a.copy()', 'const b = &a'], 1, 'Spread creates a new array; plain assignment shares the same one.'],
    ['<code>Object.keys({ b: 1, 2: "x", a: 3 })</code> returns…', ['["b", "2", "a"]', '["2", "b", "a"]', '["a", "b", "2"]', '["b", "a", "2"]'], 1, 'Integer-like keys come first in ascending order, then string keys in insertion order.'],
    ['Which finds the first item matching a condition?', ['filter', 'find', 'some', 'indexOf'], 1, 'find returns the item (or undefined); filter returns all matches.'],
    ['What does <code>arr.reduce((s, x) =&gt; s + x, 0)</code> compute?', ['the max', 'the sum', 'the length', 'the average'], 1, 'reduce folds the array into one value starting from 0.'],
  ]);
  Q('js-async', 'Quiz: Async JavaScript', 'Promises, await and the event loop.', [
    ['What does an async function always return?', ['a value', 'a Promise', 'undefined', 'a callback'], 1, 'Its return value is wrapped in a Promise.'],
    ['Order printed by: <code>log(1); setTimeout(() =&gt; log(2)); Promise.resolve().then(() =&gt; log(3)); log(4)</code>', ['1 2 3 4', '1 4 3 2', '1 3 4 2', '1 4 2 3'], 1, 'Sync code first, then microtasks (promises), then macrotasks (timers).'],
    ['To run independent requests at the same time and wait for all:', ['await each in a loop', 'Promise.all', 'setTimeout', 'Promise.race'], 1, 'Promise.all runs them concurrently and fails fast on the first error.'],
    ['Forgetting <code>await</code> on an async call usually gives you…', ['an error', 'a Promise instead of the value', 'null', 'the correct value later'], 1, 'You get the pending Promise object.'],
    ['Where do you catch errors from <code>await</code>?', ['.catch only', 'try / catch', 'finally only', 'they can’t be caught'], 1, 'A rejected await throws inside the async function — wrap it in try/catch.'],
  ]);
  Q('py-basics', 'Quiz: Python basics', 'Python syntax and semantics.', [
    ['What is <code>7 // 2</code> in Python?', ['3.5', '3', '4', '1'], 1, '// is floor division.'],
    ['What defines a code block in Python?', ['curly braces', 'indentation', 'begin/end', 'semicolons'], 1, 'Consistent indentation (4 spaces by convention).'],
    ['Which is immutable?', ['list', 'dict', 'tuple', 'set'], 2, 'Tuples can’t be changed after creation.'],
    ['<code>"abc"[::-1]</code> is…', ['"abc"', '"cba"', '"a"', 'an error'], 1, 'A slice with step −1 reverses.'],
    ['What does <code>if __name__ == "__main__":</code> do?', ['imports main', 'runs code only when the file is executed directly', 'defines a class', 'nothing'], 1, 'It stops that code running when the file is imported as a module.'],
  ]);
  Q('py-data', 'Quiz: Python data structures', 'Lists, dicts, sets and friends.', [
    ['Average time to check <code>x in some_set</code>?', ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], 2, 'Sets are hash tables.'],
    ['<code>d.get("k", 0)</code> when "k" is missing returns…', ['KeyError', 'None', '0', '"k"'], 2, 'get returns the default instead of raising.'],
    ['Which creates a 3×3 grid of zeros correctly?', ['[[0] * 3] * 3', '[[0] * 3 for _ in range(3)]', '[0] * 9', 'zeros(3, 3)'], 1, '[[0]*3]*3 repeats the SAME row three times.'],
    ['Best tool to count items?', ['list.count in a loop', 'collections.Counter', 'set', 'sorted'], 1, 'Counter counts in one pass.'],
    ['What does <code>sorted(xs)</code> do to xs?', ['sorts it in place', 'nothing — returns a new list', 'deletes it', 'reverses it'], 1, 'sorted returns a new list; xs.sort() sorts in place.'],
  ]);
  Q('git', 'Quiz: Git', 'Version control essentials.', [
    ['Which command records a snapshot of staged changes?', ['git add', 'git commit', 'git push', 'git save'], 1, 'add stages; commit records.'],
    ['What does <code>git pull</code> do?', ['uploads commits', 'fetches and merges remote changes', 'deletes a branch', 'creates a repo'], 1, 'pull = fetch + merge (or rebase if configured).'],
    ['Safe way to undo a commit others already have?', ['git reset --hard', 'git revert', 'delete .git', 'git commit --amend'], 1, 'revert adds a new commit that undoes the old one without rewriting history.'],
    ['Which file lists paths Git should not track?', ['.gitkeep', '.gitignore', '.gitconfig', 'README'], 1, '.gitignore patterns are ignored.'],
    ['You committed an API key and pushed. Best first step?', ['delete the file', 'revoke/rotate the key', 'rename the repo', 'nothing'], 1, 'It stays in history — assume it’s leaked and rotate it.'],
  ]);
  Q('html', 'Quiz: HTML', 'Structure and semantics of web pages.', [
    ['Which element should hold the page’s main heading?', ['&lt;head&gt;', '&lt;h1&gt;', '&lt;title&gt;', '&lt;header&gt;'], 1, '&lt;title&gt; is the tab title; &lt;h1&gt; is the visible main heading.'],
    ['Why give images an <code>alt</code> attribute?', ['SEO only', 'text for screen readers and when the image fails', 'it’s required by CSS', 'to resize them'], 1, 'alt describes the image for accessibility.'],
    ['Which input type gives a date picker?', ['type="calendar"', 'type="date"', 'type="time"', 'type="datetime"'], 1, '&lt;input type="date"&gt;.'],
    ['How do you connect a &lt;label&gt; to an input?', ['same class', 'for="id" matching the input id', 'name attribute', 'placing them on one line'], 1, 'Clicking the label then focuses the input.'],
    ['Where is the best place for &lt;script src&gt; without defer?', ['top of &lt;head&gt;', 'end of &lt;body&gt;', 'inside &lt;title&gt;', 'anywhere — no difference'], 1, 'At the end the HTML is parsed first (or use defer in the head).'],
  ]);
  Q('css', 'Quiz: CSS', 'Styling and layout.', [
    ['<code>box-sizing: border-box</code> makes width include…', ['margin', 'padding and border', 'only content', 'shadows'], 1, 'Width = content + padding + border.'],
    ['Which is best for a one-dimensional row of items?', ['grid', 'flexbox', 'float', 'table'], 1, 'Flexbox for one dimension; grid for two.'],
    ['Which selector has the highest specificity?', ['p', '.card', '#main', 'div p'], 2, 'IDs beat classes beat elements.'],
    ['How do you center a block horizontally with a fixed width?', ['text-align: center', 'margin: 0 auto', 'float: center', 'align: middle'], 1, 'Auto left/right margins split the free space.'],
    ['What does <code>@media (max-width: 600px)</code> do?', ['loads a font', 'applies rules on screens 600px wide or less', 'sets max width', 'nothing'], 1, 'Media queries enable responsive design.'],
  ]);
  Q('sql', 'Quiz: SQL', 'Querying relational data.', [
    ['Which clause filters <b>groups</b>?', ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], 1, 'WHERE filters rows before grouping; HAVING filters after.'],
    ['How do you test for missing values?', ['= NULL', 'IS NULL', '== NULL', 'NULL()'], 1, 'NULL is never equal to anything, even NULL.'],
    ['A LEFT JOIN keeps…', ['only matching rows', 'all rows from the left table', 'all rows from both', 'no duplicates'], 1, 'Unmatched right-side columns become NULL.'],
    ['What prevents SQL injection?', ['escaping quotes by hand', 'parameterised queries', 'uppercase keywords', 'LIMIT'], 1, 'Placeholders (?, %s) keep data separate from code.'],
    ['<code>UPDATE users SET admin = 1;</code> (no WHERE) updates…', ['no rows', 'one row', 'every row', 'an error'], 2, 'Always double-check UPDATE and DELETE have a WHERE.'],
  ]);
  Q('bigo', 'Quiz: Big-O', 'How algorithms scale.', [
    ['Binary search on a sorted list is…', ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'], 1, 'It halves the search space each step.'],
    ['Two nested loops over the same list are usually…', ['O(n)', 'O(n²)', 'O(log n)', 'O(2n)'], 1, 'n × n iterations.'],
    ['Good comparison sorts (merge sort) are…', ['O(n)', 'O(n log n)', 'O(n²)', 'O(1)'], 1, 'n log n is the lower bound for comparison sorting.'],
    ['Looking up a key in a hash map is on average…', ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], 0, 'Hashing jumps straight to the bucket.'],
    ['Big-O mostly describes…', ['exact run time in seconds', 'how cost grows as input grows', 'memory addresses', 'code length'], 1, 'Growth rate, ignoring constants.'],
  ]);
  Q('security', 'Quiz: Security basics', 'Habits that keep users safe.', [
    ['How should passwords be stored?', ['plain text', 'SHA-256 hash', 'bcrypt/scrypt/Argon2 hash', 'Base64'], 2, 'Slow, salted password hashes resist cracking; Base64 is just encoding.'],
    ['Putting user text into <code>innerHTML</code> risks…', ['SQL injection', 'XSS', 'CSRF', 'nothing'], 1, 'Use textContent for untrusted text.'],
    ['Where should API keys live?', ['in source code', 'environment variables / ignored .env files', 'the README', 'URL parameters'], 1, 'Keep secrets out of version control.'],
    ['Which is suitable for generating security tokens?', ['Math.random()', 'crypto.getRandomValues()', 'Date.now()', 'a counter'], 1, 'Math.random is predictable.'],
    ['“Least privilege” means…', ['give admin to everyone', 'grant only the access needed', 'never use passwords', 'turn off logs'], 1, 'Less access = less damage when something goes wrong.'],
  ]);
  Q('debugging', 'Quiz: Debugging', 'Finding and fixing bugs systematically.', [
    ['A breakpoint…', ['deletes a line', 'pauses execution at a line', 'speeds up code', 'formats code'], 1, 'Then you can inspect variables.'],
    ['“Step over” (F10)…', ['skips the line', 'runs the current line, including calls, then pauses', 'enters the function', 'stops debugging'], 1, 'Step into (F11) enters the called function instead.'],
    ['First thing to read in a stack trace / error?', ['the last line of your code', 'the error type and message', 'the timestamp', 'nothing — rerun'], 1, 'The message says what; the line number says where.'],
    ['A good way to shrink a bug?', ['rewrite everything', 'find the smallest input that breaks it', 'add more features', 'ignore it'], 1, 'Minimal reproductions make causes obvious.'],
    ['After fixing a bug you should…', ['delete the tests', 'add a test that would have caught it', 'commit without running', 'rename the file'], 1, 'Regression tests stop it returning.'],
  ]);
  Q('terminal', 'Quiz: Terminal & tools', 'Command-line basics.', [
    ['Which command changes directory?', ['ls', 'cd', 'pwd', 'mkdir'], 1, 'cd = change directory.'],
    ['What does <code>pwd</code> show?', ['the password', 'the current folder', 'running programs', 'file contents'], 1, 'Print working directory.'],
    ['<code>npm install</code> reads dependencies from…', ['README.md', 'package.json', '.gitignore', 'index.js'], 1, 'And writes package-lock.json.'],
    ['What does <code>py -m venv .venv</code> create?', ['a Git repo', 'a virtual environment', 'a web server', 'a zip file'], 1, 'An isolated Python environment for the project.'],
    ['Paths with spaces in a terminal should be…', ['avoided entirely', 'quoted', 'uppercase', 'escaped with #'], 1, 'cd "C:\\My Projects".'],
  ]);
  Q('oop', 'Quiz: Classes & OOP', 'Objects, classes and inheritance.', [
    ['In a class, <code>constructor</code> (JS) / <code>__init__</code> (Python) runs…', ['when the file loads', 'when a new object is created', 'on every method call', 'never'], 1, 'It initialises the new instance.'],
    ['<code>self</code> in Python methods refers to…', ['the class', 'the current instance', 'the module', 'the parent class'], 1, 'Python passes the instance explicitly.'],
    ['Inheritance lets a class…', ['run faster', 'reuse and extend another class’s behaviour', 'hide all data', 'avoid methods'], 1, 'class Dog extends Animal / class Dog(Animal).'],
    ['<code>super()</code> is used to…', ['create a global', 'call the parent class’s method/constructor', 'delete an object', 'import modules'], 1, 'For example super().__init__(name).'],
    ['Encapsulation means…', ['putting all code in one file', 'bundling data with the methods that use it and hiding internals', 'using only functions', 'writing comments'], 1, 'Expose a small, clear interface.'],
  ]);
  finalizeLessons();
})();
