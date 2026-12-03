/* ===================== Mastery Concepts, part 2 (Nova Code Forge 19.9) ===================== */
(() => {
  const M = (id, title, teach, qs) => LESSONS.push({ id: 'mc-' + id, track: 'Mastery Concepts', title, guide: true,
    quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: `${teach}<p class="info">Answer every question, then press <b>Check answers</b>. Get them all right to complete the lesson. Wrong answers explain themselves, so read them.</p>` });

  M('oop', 'Objects and classes', `
<p>An <b>object</b> bundles <b>data</b> (fields/attributes) with <b>behaviour</b> (methods). A <b>class</b> is the blueprint; each object made from it is an <b>instance</b>.</p>
<ul><li><b>Encapsulation:</b> keep internal data behind methods so rules (no negative balance) cannot be bypassed.</li>
<li><b>Inheritance:</b> a subclass reuses and extends a parent. Prefer <b>composition</b> (“has a”) over deep inheritance trees (“is a”) when you can.</li>
<li><b>Polymorphism:</b> different classes respond to the same method name in their own way (<code>shape.area()</code> for circles and squares).</li>
<li>In JavaScript methods use <code>this</code>; in Python the first parameter is <code>self</code>. Python’s <code>__init__</code> and JavaScript’s <code>constructor</code> set up a new object.</li></ul>`, [
    ['What is the difference between a class and an object?', ['They are the same thing', 'A class is a blueprint; an object is an instance made from it', 'An object is a blueprint; a class is a copy', 'Classes only exist in Python'], 1, 'One class can create many independent objects.'],
    ['Why keep a balance behind <code>withdraw()</code> instead of letting anyone set it?', ['It is faster', 'The method can enforce rules such as “no overdraft”', 'Fields cannot be changed', 'It saves memory'], 1, 'That is encapsulation: one place guards the rule.'],
    ['“A Car <b>has an</b> Engine” is best modelled with…', ['Inheritance', 'Composition (a field holding an Engine)', 'A global variable', 'A comment'], 1, 'Has-a relationships use composition; is-a uses inheritance.'],
    ['Polymorphism means…', ['Many classes can respond to the same method call in their own way', 'A class has many fields', 'Objects cannot change', 'Code runs in parallel'], 0, 'Callers use one interface; each class supplies its own behaviour.'],
    ['In Python, what does <code>self</code> refer to inside a method?', ['The class itself', 'The object the method was called on', 'The module', 'The previous object'], 1, '<code>c.inc()</code> passes <code>c</code> as <code>self</code>.']]);

  M('databases', 'Databases and SQL basics', `
<p>A <b>relational database</b> stores data in <b>tables</b> (rows and columns). A <b>primary key</b> uniquely identifies a row; a <b>foreign key</b> points to a row in another table. <b>SQL</b> is the language for asking questions.</p>
<pre>SELECT name, age FROM users WHERE age &gt;= 18 ORDER BY name;
SELECT city, COUNT(*) FROM users GROUP BY city;
SELECT u.name, o.total FROM users u JOIN orders o ON o.user_id = u.id;</pre>
<ul><li><code>WHERE</code> filters rows <i>before</i> grouping; <code>HAVING</code> filters groups after.</li>
<li>An <b>index</b> makes lookups fast but slows writes a little and uses space.</li>
<li>A <b>transaction</b> makes several changes succeed or fail together (atomicity).</li>
<li>Never build SQL by gluing user text into the string: use <b>parameters</b>.</li></ul>`, [
    ['What does a primary key do?', ['Encrypts a row', 'Uniquely identifies each row in a table', 'Sorts the table', 'Deletes duplicates automatically'], 1, 'No two rows share the same primary key value.'],
    ['Which clause filters <b>groups</b> after <code>GROUP BY</code>?', ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], 1, 'WHERE runs before grouping; HAVING works on the grouped results.'],
    ['What does a JOIN do?', ['Deletes rows', 'Combines rows from two tables that match a condition', 'Creates a table', 'Sorts rows'], 1, 'For example, users with their orders on <code>user_id = id</code>.'],
    ['Why use a transaction?', ['Make a group of changes all succeed or all fail', 'Make queries read-only', 'Speed up SELECT', 'Create indexes'], 0, 'Moving money between accounts must not stop halfway.'],
    ['How do you prevent SQL injection?', ['Remove all quotes by hand', 'Use parameterised queries', 'Use longer table names', 'Run queries twice'], 1, 'Parameters keep data from being interpreted as SQL.']]);

  M('git-model', 'Git: the mental model', `
<p>Git records <b>snapshots</b> of your project called <b>commits</b>. Each commit has a message, an author, and a link to its parent, so history is a chain (a graph, once branches appear).</p>
<ul><li>Three places: your <b>working folder</b>, the <b>staging area</b> (what the next commit will contain) and the <b>repository</b> (history).</li>
<li>A <b>branch</b> is just a movable name pointing at a commit; creating one is cheap. <b>Merging</b> combines branches; a <b>conflict</b> means both changed the same lines and a human must choose.</li>
<li>A <b>remote</b> (like GitHub) is another copy of the repository. <code>push</code> sends commits, <code>pull</code> fetches and merges.</li>
<li>Commit small, with a message that says <i>why</i>. Never commit passwords or keys: they stay in the history.</li></ul>`, [
    ['What is a Git branch?', ['A full copy of the project folder', 'A movable name that points at a commit', 'A kind of backup file', 'A remote server'], 1, 'That is why branches are cheap to create.'],
    ['What does <code>git add</code> do?', ['Saves to the remote', 'Stages changes for the next commit', 'Deletes files', 'Creates a branch'], 1, 'Staging chooses what goes into the next commit.'],
    ['A merge conflict happens when…', ['Two branches changed the same lines differently', 'The internet is down', 'A file is too large', 'You forgot a commit message'], 0, 'Git cannot decide which change to keep.'],
    ['You committed an API key by mistake and pushed it. What is the safe assumption?', ['It is fine if you delete the file now', 'It is exposed: revoke it and make a new one', 'Only you can see it', 'It expires on its own'], 1, 'History keeps it, and others may already have copied it.'],
    ['<code>git pull</code> is roughly…', ['push then delete', 'fetch from the remote and merge into your branch', 'undo the last commit', 'create a new repository'], 1, 'It brings in other people’s commits.']]);

  M('big-o-deep', 'Big-O in practice', `
<p><b>Big-O</b> describes how the work grows with the input size n, ignoring constants. Drop constants and smaller terms: 3n² + 5n + 2 is <b>O(n²)</b>.</p>
<ul><li>One loop over n items: O(n). A loop inside a loop over n: O(n²). Two loops one after the other: O(n) + O(n) = O(n).</li>
<li>Halving the problem each step: O(log n) (binary search). Doing O(n) work at each of log n levels: O(n log n) (merge sort).</li>
<li>Lookups in a hash map or set: O(1) on average. Searching an unsorted list: O(n).</li>
<li>Big-O is about <i>growth</i>, not exact speed: for small n a “slower” algorithm can win. Also consider <b>space</b> (extra memory).</li>
<li>Recursive Fibonacci without memoisation is exponential (about O(2ⁿ)); with memoisation it is O(n).</li></ul>`, [
    ['What is the Big-O of <code>for i in n: for j in n:</code>?', ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'], 1, 'n × n steps.'],
    ['<code>3n² + 5n + 2</code> simplifies to…', ['O(n)', 'O(n²)', 'O(3n²)', 'O(5n)'], 1, 'Drop constants and smaller terms.'],
    ['Binary search on a sorted list of n items is…', ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], 1, 'The search area halves every step.'],
    ['Which change makes “does this list contain duplicates?” O(n) instead of O(n²)?', ['Compare all pairs', 'Remember seen items in a set', 'Sort twice', 'Use recursion'], 1, 'A set lookup is O(1) on average, so one pass is enough.'],
    ['Why is naive recursive Fibonacci slow?', ['It uses too much text', 'It recomputes the same sub-problems exponentially many times', 'Python is slow', 'It has no base case'], 1, 'Memoisation stores each result once and makes it O(n).']]);

  M('paradigms', 'Algorithm strategies', `
<p>Most algorithms are a small number of strategies in disguise:</p>
<ul><li><b>Brute force:</b> try everything. Simple and correct; often too slow.</li>
<li><b>Divide and conquer:</b> split, solve the parts, combine (merge sort, binary search).</li>
<li><b>Greedy:</b> always take the best-looking choice now. Fast, but correct only when the problem allows it (e.g. making change with US coins; not with every coin set).</li>
<li><b>Dynamic programming:</b> overlapping sub-problems stored and reused (memoisation or a table).</li>
<li><b>Backtracking:</b> build a solution step by step and undo when it cannot work (sudoku, permutations).</li>
<li><b>Two pointers / sliding window / prefix sums:</b> turn nested loops over sequences into one pass.</li></ul>`, [
    ['Merge sort is an example of…', ['Greedy', 'Divide and conquer', 'Brute force only', 'Backtracking'], 1, 'Split in half, sort each half, merge.'],
    ['Dynamic programming helps when…', ['The same sub-problems repeat', 'The input is empty', 'You need randomness', 'Data is unsorted'], 0, 'Store each sub-answer instead of recomputing it.'],
    ['A greedy algorithm…', ['Always gives the best answer for every problem', 'Takes the best local choice and is correct only for some problems', 'Tries every option', 'Never finishes'], 1, 'You must argue why local choices lead to a global optimum.'],
    ['Backtracking is typically used to…', ['Sort numbers', 'Explore choices and undo them when they lead nowhere', 'Compress files', 'Encrypt data'], 1, 'Think sudoku or generating permutations.'],
    ['Which technique turns “best sum of k neighbours” from O(n·k) into O(n)?', ['Sliding window', 'Brute force', 'Recursion', 'Sorting'], 0, 'Add the entering item, subtract the leaving one.']]);

  M('networking', 'How the internet moves data', `
<p>Data travels in small <b>packets</b>. Layers each do one job: your app speaks <b>HTTP</b>; <b>TCP</b> makes delivery reliable and ordered; <b>IP</b> addresses and routes packets between networks.</p>
<ul><li><b>DNS</b> turns a name like <code>example.com</code> into an IP address.</li>
<li>An <b>IP address</b> identifies a device on a network; a <b>port</b> identifies a service on it (HTTP is 80, HTTPS is 443, SSH is 22).</li>
<li><b>HTTPS</b> is HTTP over <b>TLS</b>, which encrypts the traffic and proves the server’s identity with a certificate.</li>
<li><b>Latency</b> is the delay; <b>bandwidth</b> is how much can flow per second. A fast connection with high latency still feels slow for chatty protocols.</li>
<li>A <b>firewall</b> allows or blocks traffic by rules; <b>localhost</b> (127.0.0.1) always means “this computer”.</li></ul>`, [
    ['What does DNS do?', ['Encrypts traffic', 'Turns a domain name into an IP address', 'Stores web pages', 'Blocks viruses'], 1, 'It is the internet’s phone book.'],
    ['Which port does HTTPS use by default?', ['21', '22', '80', '443'], 3, 'HTTP uses 80, SSH 22, FTP 21.'],
    ['What does TLS provide for HTTPS?', ['Faster downloads', 'Encryption and server identity verification', 'Larger pictures', 'A new IP address'], 1, 'It stops others on the network reading or altering the traffic.'],
    ['What is <code>127.0.0.1</code>?', ['A random server', 'localhost: this very computer', 'Google', 'A router'], 1, 'Traffic to it never leaves your machine.'],
    ['Latency is…', ['How much data fits per second', 'The delay before data arrives', 'The size of a file', 'A kind of encryption'], 1, 'Bandwidth is the capacity; latency is the wait.']]);

  M('memory', 'Memory, stack and heap', `
<p>A running program uses memory in two main ways. The <b>stack</b> holds the frames of active function calls (fast, automatic, limited in size). The <b>heap</b> holds objects whose lifetime is not tied to one call (arrays, objects, strings).</p>
<ul><li>JavaScript and Python have <b>garbage collection</b>: memory for objects that nothing refers to any more is reclaimed automatically.</li>
<li>A <b>memory leak</b> in such a language means you still hold a reference you no longer need (a growing global list, a forgotten event listener), so the collector cannot free it.</li>
<li>Passing an object to a function passes a <b>reference</b> to the same object; changing it inside changes it for the caller.</li>
<li>In C or C++ you manage memory by hand; mistakes there cause crashes and security bugs (buffer overflows, use-after-free). That is one reason memory-safe languages are popular.</li></ul>`, [
    ['What lives on the call stack?', ['The frames of active function calls', 'All files', 'Only strings', 'The internet'], 0, 'Each call pushes a frame; return pops it.'],
    ['What does a garbage collector do?', ['Deletes your source code', 'Frees memory of objects nothing refers to any more', 'Speeds up the CPU', 'Compresses images'], 1, 'It reclaims unreachable objects automatically.'],
    ['How can you leak memory in a garbage-collected language?', ['Use too many comments', 'Keep references to objects you no longer need', 'Use functions', 'Name variables badly'], 1, 'Still-reachable objects are never collected.'],
    ['When a function receives a list and appends to it, the caller sees the change because…', ['Lists are global', 'The function got a reference to the same list', 'Python is magic', 'The append is delayed'], 1, 'There is one list object with two names.'],
    ['Which bug class is typical of manual memory management?', ['Syntax warnings', 'Buffer overflows and use-after-free', 'Slow comments', 'Wrong indentation'], 1, 'Writing past a buffer or using freed memory are classic security flaws.']]);

  M('concurrency', 'Doing many things at once', `
<p><b>Concurrency</b> means several tasks make progress in overlapping time; <b>parallelism</b> means they literally run at the same moment on different CPU cores. A single thread can still be concurrent by switching between waiting tasks (that is how JavaScript’s event loop works).</p>
<ul><li>A <b>thread</b> is a path of execution inside a process; threads share memory, which makes <b>race conditions</b> possible: two threads read and write the same data and the result depends on timing.</li>
<li>A <b>lock</b> lets only one thread into a critical section at a time; careless locking causes <b>deadlock</b> (each waits for the other forever).</li>
<li><b>I/O-bound</b> work (waiting for the network or disk) benefits from async code; <b>CPU-bound</b> work needs several cores (processes, workers).</li>
<li>CPython’s global interpreter lock (GIL) lets only one thread run Python bytecode at a time, so use processes or native libraries for CPU-bound parallelism.</li></ul>`, [
    ['A race condition is…', ['A very fast loop', 'A bug whose result depends on the timing of threads sharing data', 'A compile error', 'A network speed test'], 1, 'The same program can give different results on different runs.'],
    ['What is deadlock?', ['Two tasks each waiting for the other, so neither can continue', 'A crash from bad syntax', 'A slow query', 'Running out of disk'], 0, 'Circular waiting on locks.'],
    ['Which kind of work benefits most from async code?', ['I/O-bound (waiting for network or disk)', 'Adding millions of numbers', 'Sorting in memory', 'Encoding video on all cores'], 0, 'While one task waits, another can run.'],
    ['Concurrency versus parallelism: parallelism means…', ['Tasks run literally at the same moment on separate cores', 'Tasks are named differently', 'Tasks run one after another', 'Tasks never finish'], 0, 'Concurrency is about overlapping progress; parallelism is simultaneous execution.'],
    ['What is a lock for?', ['Encrypt a file', 'Allow only one thread into a critical section at a time', 'Hide a variable', 'Slow code down on purpose'], 1, 'It protects shared data from simultaneous changes.']]);

  M('api-design', 'Designing and calling APIs', `
<p>An <b>API</b> is a contract: “send me this, and I will give you that”. A <b>REST-style</b> web API uses URLs for <b>resources</b> and HTTP methods for actions.</p>
<pre>GET    /users          list users
GET    /users/42       one user
POST   /users          create a user
PATCH  /users/42       change part of a user
DELETE /users/42       remove a user</pre>
<ul><li>Return the right <b>status code</b> (201 when created, 404 when missing, 422 or 400 for invalid input) and a clear JSON error body.</li>
<li>Be <b>consistent</b> in naming; <b>version</b> the API (<code>/v1/</code>) so you can change it without breaking clients.</li>
<li><b>Validate</b> all input; <b>authenticate</b> callers and <b>authorise</b> each action; apply <b>rate limits</b>.</li>
<li>Calls over the network fail: use <b>timeouts</b> and handle errors and retries (with backoff). Make unsafe retries safe with <b>idempotent</b> operations (repeating them has the same effect as doing them once).</li></ul>`, [
    ['Which request fits “create a new user”?', ['GET /users', 'POST /users', 'DELETE /users/42', 'PATCH /users'], 1, 'POST creates a resource in a collection.'],
    ['Why version an API (<code>/v1/</code>)?', ['It looks professional', 'Clients keep working when you introduce breaking changes in v2', 'It speeds up responses', 'It is required by HTTP'], 1, 'Old clients can stay on the old version.'],
    ['An operation is <b>idempotent</b> if…', ['It is fast', 'Doing it twice has the same effect as doing it once', 'It never fails', 'It returns JSON'], 1, 'That makes retries after a timeout safe.'],
    ['What should a server return when the requested user does not exist?', ['200 with an empty page', '404 Not Found', '500', '201'], 1, '404 says the resource is not there.'],
    ['Why set a timeout on network calls?', ['To make code longer', 'So a slow or dead server cannot hang your program forever', 'To encrypt data', 'To compress responses'], 1, 'Networks fail; waiting forever is a bug.']]);

  M('terminal', 'The command line', `
<p>The <b>terminal</b> runs a <b>shell</b> where you type commands. Learn a handful and you can automate anything.</p>
<table><tr><th>Task</th><th>macOS / Linux</th><th>Windows PowerShell</th></tr>
<tr><td>Where am I?</td><td><code>pwd</code></td><td><code>pwd</code> (or <code>Get-Location</code>)</td></tr>
<tr><td>List files</td><td><code>ls</code></td><td><code>ls</code> (or <code>dir</code>)</td></tr>
<tr><td>Change folder</td><td><code>cd folder</code></td><td><code>cd folder</code></td></tr>
<tr><td>Show a file</td><td><code>cat file</code></td><td><code>cat file</code> (or <code>Get-Content</code>)</td></tr>
<tr><td>Make a folder</td><td><code>mkdir name</code></td><td><code>mkdir name</code></td></tr></table>
<ul><li><b>Pipes</b> send one command’s output to another: <code>ls | wc -l</code> (Linux/macOS) counts files.</li>
<li>Redirect output to a file with <code>&gt;</code> (overwrites) or <code>&gt;&gt;</code> (appends).</li>
<li><b>Tab</b> completes names; the <b>up arrow</b> recalls commands. Be careful with commands that delete: there is usually no recycle bin.</li></ul>`, [
    ['What does <code>cd ..</code> do?', ['Deletes the folder', 'Moves up to the parent folder', 'Lists files', 'Creates a folder'], 1, '<code>..</code> means the parent directory.'],
    ['What does <code>&gt;</code> do in <code>echo hi &gt; a.txt</code>?', ['Compares numbers', 'Writes the output to a.txt, replacing its contents', 'Appends to a.txt', 'Sends an email'], 1, '<code>&gt;&gt;</code> appends instead.'],
    ['A pipe (<code>|</code>) …', ['Ends a command', 'Feeds one command’s output into the next command', 'Deletes output', 'Runs commands in the background'], 1, 'It chains small tools together.'],
    ['Which is the safest habit before deleting with a wildcard such as <code>rm *.log</code>?', ['Just run it', 'List the matches first with <code>ls *.log</code>', 'Run it as administrator', 'Close the terminal'], 1, 'Check what the pattern matches before you delete.'],
    ['What does pressing Tab usually do?', ['Closes the terminal', 'Completes a file or command name', 'Runs the last command', 'Clears the screen'], 1, 'It saves typing and avoids typos.']]);

  M('regex-basics', 'Regular expressions', `
<p>A <b>regular expression</b> describes a pattern of text. Common pieces: <code>\\d</code> digit, <code>\\w</code> letter/digit/underscore, <code>\\s</code> whitespace, <code>.</code> any character, <code>[abc]</code> one of, <code>+</code> one or more, <code>*</code> zero or more, <code>?</code> optional, <code>{3}</code> exactly three, <code>^</code> start, <code>$</code> end, <code>( )</code> capture.</p>
<ul><li>Example: <code>^\\d{3}-\\d{4}$</code> matches exactly “555-1234”.</li>
<li>Quantifiers are <b>greedy</b> by default (<code>.*</code> takes as much as it can); add <code>?</code> to make them lazy.</li>
<li>Anchor with <code>^</code> and <code>$</code> when you want the <i>whole</i> text to match, otherwise a pattern can match a piece in the middle.</li>
<li>Do not use regular expressions to parse nested formats such as HTML or full email grammars; use a real parser or a library.</li>
<li>Very nested quantifiers can take exponential time on some input (“catastrophic backtracking”): keep patterns simple, especially for user input.</li></ul>`, [
    ['What does <code>\\d+</code> match?', ['One or more digits', 'A single letter', 'Any text', 'Nothing'], 0, '<code>\\d</code> is a digit; <code>+</code> means one or more.'],
    ['Why add <code>^</code> and <code>$</code> around a validation pattern?', ['To make it faster', 'So the whole text must match, not just a piece of it', 'To ignore case', 'To capture groups'], 1, 'Without anchors, “abc123xyz” would match <code>\\d+</code>.'],
    ['What is the difference between <code>.*</code> and <code>.*?</code>?', ['None', 'Greedy takes as much as possible; lazy takes as little as possible', 'One is invalid', 'One ignores case'], 1, 'The <code>?</code> makes the quantifier lazy.'],
    ['Which is a bad idea?', ['Matching a phone-number format', 'Parsing nested HTML with a regex', 'Finding dates like 2026-12-03', 'Splitting on commas and spaces'], 1, 'Nested structures need a real parser.'],
    ['What does <code>[abc]</code> match?', ['The text "abc"', 'One character that is a, b or c', 'Any three characters', 'Nothing'], 1, 'A character class matches a single character from the set.']]);

  M('accessibility-ux', 'Building for everyone', `
<p><b>Accessibility</b> (a11y) means people with different abilities and devices can use what you build. It also makes software better for everyone.</p>
<ul><li>Use <b>semantic HTML</b>: <code>&lt;button&gt;</code> for buttons, <code>&lt;nav&gt;</code>, <code>&lt;h1&gt;–&lt;h6&gt;</code> in order. Screen readers and keyboards understand them for free.</li>
<li>Give every image meaningful <b>alt text</b> (or empty alt if purely decorative) and every form field a <b>label</b>.</li>
<li><b>Contrast</b>: WCAG AA asks for at least 4.5:1 for normal text. Never use colour alone to convey meaning.</li>
<li>Everything must work with the <b>keyboard</b> (Tab, Enter, Space, Escape) with a visible focus outline.</li>
<li>Do not disable zoom, allow text to resize, and respect “reduce motion”.</li></ul>`, [
    ['Which element should you use for a clickable action?', ['A &lt;div&gt; with an onclick', 'A &lt;button&gt;', 'A &lt;span&gt;', 'An &lt;img&gt; only'], 1, 'Buttons are focusable and work with the keyboard and screen readers by default.'],
    ['What contrast ratio does WCAG AA require for normal-size text?', ['1.5:1', '3:1', '4.5:1', '21:1'], 2, '3:1 is for large text.'],
    ['What is alt text for?', ['Speed', 'Describing an image to people who cannot see it', 'Decoration', 'SEO tricks only'], 1, 'Screen readers read it aloud.'],
    ['Why must a site work without a mouse?', ['Mice are rare', 'Some people use keyboards, switches or voice instead', 'It saves bandwidth', 'Browsers require it'], 1, 'Keyboard operation is a core requirement.'],
    ['Marking errors only by turning a field red is a problem because…', ['Red is too bright', 'People with colour-vision differences may not notice it', 'It slows the page', 'It is not allowed in CSS'], 1, 'Add text or an icon as well; do not rely on colour alone.']]);
})();
