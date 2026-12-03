/* ===================== Mastery Concepts (Nova Code Forge 19.9) =====================
   Short, accurate teaching notes followed by a quiz that checks understanding. Same format as quizzes12.js: [question, options, answerIndex, why]. */
(() => {
  const M = (id, title, teach, qs) => LESSONS.push({ id: 'mc-' + id, track: 'Mastery Concepts', title, guide: true,
    quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: `${teach}<p class="info">Answer every question, then press <b>Check answers</b>. Get them all right to complete the lesson. Wrong answers explain themselves, so read them.</p>` });

  M('how-code-runs', 'How a program really runs', `
<p>Source code is just text. A tool turns it into something a processor can follow: JavaScript engines compile and run it on the fly; Python (CPython) compiles it to <b>bytecode</b> that a virtual machine runs. Either way, statements run one after another, top to bottom, unless a loop, an <code>if</code> or a function call redirects the flow.</p>
<h3>The call stack</h3><p>Calling a function adds a <b>frame</b> to the <b>call stack</b>; the frame holds that call’s parameters and local variables. <code>return</code> removes the frame and hands control back. Every call gets its own fresh frame, which is why local variables of two calls never clash, and why endless recursion ends in a <b>stack overflow</b>.</p>
<h3>Three kinds of bug</h3><ul><li><b>Syntax error:</b> breaks the grammar; the program will not start.</li><li><b>Runtime error:</b> crashes while running (dividing by zero in Python, calling a missing function).</li><li><b>Logic error:</b> runs fine and answers wrongly. The hardest kind, because nothing complains.</li></ul>`, [
    ['What happens to a function’s local variables when it returns?', ['They are discarded with its frame', 'They become global variables', 'They are saved for the next call', 'They are copied to the caller'], 0, 'Locals live in the call’s frame, and the frame is removed on return.'],
    ['A program runs without crashing but prints the wrong total. What kind of bug is it?', ['Syntax error', 'Logic error', 'Compile error', 'Hardware fault'], 1, 'Nothing is broken in the grammar or the run, so the logic is wrong.'],
    ['What usually causes a stack overflow?', ['Too many variables in one function', 'Functions calling each other so deeply that frames never get removed', 'A very long string', 'Using a for loop'], 1, 'Each nested call adds a frame; with no base case the stack runs out.'],
    ['Which error stops a program from starting at all?', ['Syntax error', 'Logic error', 'Wrong answer', 'Slow loop'], 0, 'The code does not follow the language’s grammar, so it cannot be parsed.'],
    ['How does standard Python (CPython) run your code?', ['It is turned into bytecode that a virtual machine executes', 'The CPU reads the .py text directly', 'It is converted into JavaScript first', 'It needs a separate linker step every time'], 0, 'CPython compiles source to bytecode and its virtual machine runs that bytecode.']]);

  M('values-references', 'Values, types and references', `
<p>Every value has a <b>type</b> that decides what you can do with it. Some values are <b>immutable</b>: they can never change, only be replaced (numbers, booleans, strings, and Python tuples). Others are <b>mutable</b>: arrays/lists, objects/dictionaries and sets can be changed in place.</p>
<h3>Names point at values</h3><p>A variable is a <i>name</i> attached to a value. <code>b = a</code> makes a second name for the <b>same</b> value. For immutable values that is harmless. For mutable ones, a change through one name is visible through the other.</p>
<pre>a = [1, 2]
b = a        # same list
b.append(3)
print(a)     # [1, 2, 3]
c = a.copy() # a new, separate list (shallow copy)</pre>
<p>A <b>shallow copy</b> copies the outer container only; nested lists/objects are still shared. A <b>deep copy</b> copies everything below it (Python <code>copy.deepcopy</code>, JavaScript <code>structuredClone</code>).</p>`, [
    ['In Python, <code>b = a</code> where <code>a</code> is a list. Then <code>b.append(9)</code>. What is true?', ['a is unchanged', 'a also contains 9', 'Python raises an error', 'b is now a tuple'], 1, 'Both names refer to the same list object.'],
    ['Which of these is immutable in Python?', ['list', 'dict', 'str', 'set'], 2, 'Strings never change in place; string methods return new strings.'],
    ['Which JavaScript line makes an independent shallow copy of an array <code>arr</code>?', ['const b = arr;', 'const b = [...arr];', 'const b = arr.length;', 'const b = arr.copy();'], 1, 'Spread builds a new array with the same items. Plain assignment copies only the reference.'],
    ['Why can a shallow copy of an object still surprise you?', ['It is always slower', 'Nested objects are still shared with the original', 'It removes functions', 'It changes the types'], 1, 'Only the top level is copied; inner objects remain the same objects.'],
    ['What does <code>typeof null</code> return in JavaScript?', ['"null"', '"undefined"', '"object"', '"number"'], 2, 'A long-standing quirk of the language; use <code>x === null</code> to test for null.']]);

  M('numbers-floats', 'Numbers: integers, floats and money', `
<p>Computers store most decimals as <b>binary floating point</b> (IEEE 754 doubles in JavaScript and Python floats). Many everyday decimals, such as 0.1, have no exact binary form, so tiny errors appear: <code>0.1 + 0.2</code> is <code>0.30000000000000004</code>.</p>
<ul><li>Compare floats with a tolerance (<code>Math.abs(a - b) &lt; 1e-9</code>, or Python <code>math.isclose</code>), never with <code>==</code>.</li>
<li>For <b>money</b>, store whole cents as integers (or use a decimal type) and convert only for display.</li>
<li>JavaScript numbers are exact for whole numbers up to <code>Number.MAX_SAFE_INTEGER</code> = 2<sup>53</sup> − 1 = 9007199254740991. Python integers have no limit.</li>
<li><code>NaN</code> (“not a number”) is never equal to anything, including itself. Test with <code>Number.isNaN</code>.</li>
<li>Python: <code>/</code> gives a float, <code>//</code> rounds down (<code>-7 // 2</code> is <code>-4</code>), <code>%</code> follows the sign of the divisor.</li></ul>`, [
    ['What does <code>0.1 + 0.2 === 0.3</code> give in JavaScript?', ['true', 'false', 'An error', 'undefined'], 1, 'The sum is 0.30000000000000004, which is not exactly 0.3.'],
    ['How should a shop program store prices?', ['As floats like 19.99', 'As integer cents like 1999 (or a decimal type)', 'As text only', 'As booleans'], 1, 'Integers are exact; floats accumulate rounding error.'],
    ['What is <code>Number.MAX_SAFE_INTEGER</code> in JavaScript?', ['2^31 − 1', '2^32', '2^53 − 1', '2^64'], 2, 'Above 2^53 − 1 not every whole number can be represented exactly.'],
    ['What is <code>-7 // 2</code> in Python?', ['-3', '-4', '3', '-3.5'], 1, 'Floor division rounds toward negative infinity.'],
    ['What is <code>NaN === NaN</code> in JavaScript?', ['true', 'false', 'null', 'It throws'], 1, 'NaN is not equal to anything, even itself. Use Number.isNaN(x).']]);

  M('text-unicode', 'Text, characters and Unicode', `
<p>Computers store text as numbers. <b>Unicode</b> gives every character a number called a <b>code point</b>; an <b>encoding</b> turns code points into bytes. <b>UTF-8</b> is the standard on the web: it uses 1 to 4 bytes per code point and the first 128 values are identical to ASCII.</p>
<ul><li>JavaScript strings are sequences of 16-bit units (UTF-16). Emoji such as 😀 use <b>two</b> units, so <code>"😀".length</code> is 2.</li>
<li>Python <code>len</code> counts code points: <code>len("😀")</code> is 1.</li>
<li>One visible character can be several code points: <code>"e\\u0301"</code> (e + combining accent) looks like é but has length 2. Normalise text (<code>normalize("NFC")</code>, <code>unicodedata.normalize</code>) before comparing user input.</li>
<li>Strings are immutable in both languages: methods return new strings.</li></ul>`, [
    ['What is <code>"😀".length</code> in JavaScript?', ['1', '2', '4', '0'], 1, 'The emoji needs two UTF-16 code units.'],
    ['What is <code>len("😀")</code> in Python?', ['1', '2', '4', '0'], 0, 'Python counts code points, and the emoji is one code point.'],
    ['Which statement about UTF-8 is true?', ['Every character uses exactly 2 bytes', 'It uses 1 to 4 bytes per code point and matches ASCII for the first 128', 'It only supports English', 'It was replaced by ASCII'], 1, 'That variable width is why UTF-8 is compact for English and still handles every script.'],
    ['Why normalise text before comparing usernames or search terms?', ['The same visible character can have more than one internal form', 'Normalising makes text shorter', 'Computers cannot compare text otherwise', 'It encrypts the text'], 0, 'For example é can be one code point or e plus a combining accent.'],
    ['What happens with <code>s = "cat"; s[0] = "b"</code> in Python?', ['s becomes "bat"', 'TypeError: strings do not support item assignment', 'It silently does nothing', 'It deletes s'], 1, 'Strings are immutable. Build a new string: <code>"b" + s[1:]</code>.']]);

  M('structures', 'Choosing the right data structure', `
<p>Most speed-ups come from choosing a better structure, not from clever tricks. Remember the cost of the common operations:</p>
<table><tr><th>Structure</th><th>Good for</th><th>Typical cost</th></tr>
<tr><td>Array / list</td><td>Ordered items, access by position</td><td>index O(1); search O(n); insert/remove at the front O(n)</td></tr>
<tr><td>Hash map (object, Map, dict) / set</td><td>Lookup by key, “seen before?”</td><td>average O(1) for get, set and membership</td></tr>
<tr><td>Stack</td><td>Undo, nested things, backtracking</td><td>push/pop O(1)</td></tr>
<tr><td>Queue (deque)</td><td>First come, first served; BFS</td><td>enqueue/dequeue O(1)</td></tr>
<tr><td>Sorted array + binary search</td><td>Fast search in fixed data</td><td>search O(log n)</td></tr></table>
<p>Sorting n items with a good comparison sort takes O(n log n).</p>`, [
    ['You must test “have I seen this value?” a million times. Best structure?', ['An array searched each time', 'A set', 'A string', 'A stack'], 1, 'Set membership is O(1) on average; scanning an array is O(n).'],
    ['What is the typical cost of <code>list.pop(0)</code> in Python?', ['O(1)', 'O(n), every item shifts', 'O(log n)', 'O(n²)'], 1, 'Removing from the front moves the rest. Use <code>collections.deque.popleft()</code> for O(1).'],
    ['Which structure naturally gives “undo the most recent action first”?', ['Queue', 'Stack', 'Set', 'Sorted array'], 1, 'Last in, first out.'],
    ['Binary search requires the data to be…', ['Unique', 'Sorted', 'Numbers only', 'In a set'], 1, 'Halving works only because order tells you which half to discard.'],
    ['A print queue should serve jobs in arrival order. Use a…', ['Stack', 'Queue', 'Set', 'Dictionary'], 1, 'First in, first out.'],
    ['A good comparison sort on n items costs about…', ['O(n)', 'O(n log n)', 'O(log n)', 'O(2^n)'], 1, 'Merge sort, and the typical library sorts, are O(n log n).']]);

  M('functions-design', 'Writing functions well', `
<p>A <b>pure function</b> returns the same output for the same inputs and changes nothing outside itself (no printing, no modifying its arguments, no hidden state). Pure functions are easy to test, reuse and reason about.</p>
<ul><li><b>return</b> gives a value back to the caller; <b>print/console.log</b> only shows text to a human. Returning lets other code use the result.</li>
<li>One function, one job. If you need “and” to describe it, split it.</li>
<li>Name by meaning: <code>isEmpty</code>, <code>totalPrice</code>, not <code>doIt</code> or <code>x2</code>.</li>
<li>Avoid mutating arguments; return a new value instead.</li>
<li>No magic numbers: <code>const TAX_RATE = 0.2</code> explains itself.</li></ul>`, [
    ['Which describes a pure function?', ['Same inputs always give the same output and it has no side effects', 'It never uses variables', 'It always prints something', 'It has no parameters'], 0, 'Predictable and side-effect free.'],
    ['Why return a value instead of only printing it?', ['Printing is slower', 'Other code can then use the result', 'Return is required in every function', 'Printing is not allowed'], 1, 'A printed value is gone; a returned one can be stored, tested and combined.'],
    ['A function validates, saves and emails an order. Best improvement?', ['Add more comments', 'Split it into validate, save and notify functions', 'Rename it to process', 'Make it longer'], 1, 'Each part gets one job and can be tested alone.'],
    ['What is wrong with a function that sorts the array you pass it in place and returns nothing?', ['Nothing at all, it always works', 'The caller’s data changes unexpectedly, which causes surprises', 'It makes the array longer', 'It uses extra memory'], 1, 'Hidden side effects make bugs hard to trace. Sort a copy unless in-place is the documented purpose.'],
    ['Which is the better constant?', ['<code>x * 0.2</code>', '<code>x * TAX_RATE</code> with <code>TAX_RATE = 0.2</code>', '<code>x * (1/5)</code>', '<code>x * 20 / 100</code>'], 1, 'A name explains the number and changes in one place.']]);

  M('debug-method', 'Debugging like a professional', `
<p>Debugging is a method, not luck:</p>
<ol><li><b>Reproduce</b> it reliably. If you cannot make it fail on demand you cannot know when it is fixed.</li>
<li><b>Read the error.</b> Python tracebacks list calls from oldest to newest and the real message is on the <b>last</b> line; look at the last frame in your own code. JavaScript stacks list the error first, then the newest call.</li>
<li><b>Shrink</b> the problem: smallest input, fewest lines. <b>Bisect</b>: comment out or test half the code (or half the commits) to find which half contains the bug.</li>
<li><b>Guess, then test</b>: write down what you expect a variable to be, then print it or use the debugger’s breakpoint to check. Change <b>one</b> thing at a time.</li>
<li><b>Fix the cause</b>, not the symptom, then add a <b>test</b> so it cannot return.</li></ol>`, [
    ['What is the best first step with a bug report?', ['Rewrite the module', 'Reproduce it reliably', 'Add random print statements', 'Ask for a new computer'], 1, 'A reproducible failure is the only way to confirm a fix.'],
    ['Where is the actual error message in a Python traceback?', ['First line', 'Last line', 'It is never shown', 'Only in a log file'], 1, 'The traceback ends with the exception type and message.'],
    ['“Bisecting” while debugging means…', ['Deleting half the project', 'Repeatedly halving the search area (code or commits) to find where it breaks', 'Running the code twice', 'Splitting the screen'], 1, 'Like binary search, it finds the culprit in a few steps.'],
    ['Why change only one thing at a time?', ['It looks neat', 'Otherwise you cannot tell which change had which effect', 'The computer requires it', 'To save electricity'], 1, 'Isolation is how you learn cause and effect.'],
    ['After you fix a bug, the best next step is to…', ['Delete the test that found it', 'Add a test that fails without the fix', 'Never touch the code again', 'Hide the error message'], 1, 'The test guards against it coming back (a regression).']]);

  M('testing-edges', 'Testing: what to check', `
<p>A test calls your code with chosen input and checks the output. Passing tests prove only that <b>those cases</b> work, so choose cases that could expose mistakes. Always try:</p>
<ul><li><b>Empty</b> and <b>single</b> inputs (<code>[]</code>, <code>""</code>, one item).</li>
<li><b>Boundaries</b>: exactly on the limit, one below, one above.</li>
<li><b>Duplicates, negatives, zero</b>, very large values.</li>
<li><b>Invalid</b> input: the wrong type, missing keys, unexpected text.</li></ul>
<p>A good unit test is <b>fast, independent</b> of other tests, and <b>repeatable</b>. In <b>test-driven development</b> you write a failing test (red), make it pass (green), then clean up (refactor).</p>`, [
    ['Which input is most likely to expose an off-by-one bug in a range check?', ['A value far from the limits', 'A value exactly on, just below and just above a limit', 'A random value', 'The value 1 only'], 1, 'Boundaries are where off-by-one mistakes live.'],
    ['All your tests pass. What does that prove?', ['The code has no bugs', 'The tested cases give the expected results', 'The code is fast', 'The code is secure'], 1, 'Tests show presence of working cases, not absence of bugs.'],
    ['The usual order in test-driven development is…', ['Green, red, refactor', 'Red, green, refactor', 'Refactor, red, green', 'Green, green, green'], 1, 'Write a failing test, make it pass, then improve the code.'],
    ['Which is a good “empty” test for a function that finds the largest number in a list?', ['<code>[3, 5]</code>', '<code>[]</code> and deciding what the function should do', '<code>[1, 2, 3, 4]</code>', '<code>[7]</code>'], 1, 'The empty case forces a decision (error or null) and is often forgotten.'],
    ['Why should unit tests not depend on each other?', ['They would run too fast', 'A failure in one could hide or cause failures in others, and order would matter', 'Tests cannot call functions', 'They would not need names'], 1, 'Independent tests give clear, trustworthy results.']]);

  M('async-js', 'Async JavaScript and the event loop', `
<p>JavaScript runs your code on <b>one thread</b>, one thing at a time. Slow jobs (timers, network requests, files) are handed to the environment; when they finish, their callbacks wait in a queue until the current code is done. The <b>event loop</b> picks the next waiting task.</p>
<ul><li>A <b>Promise</b> stands for a value that will arrive later. <code>fetch</code> returns one.</li>
<li><code>await</code> pauses <i>that async function</i> until the promise settles; the rest of the program keeps running.</li>
<li><b>Promise callbacks</b> (microtasks) run before the next <code>setTimeout</code> callback, even <code>setTimeout(f, 0)</code>.</li>
<li>A long synchronous loop blocks everything, including clicks, in a browser.</li></ul>
<pre>console.log("A");
setTimeout(() =&gt; console.log("B"), 0);
Promise.resolve().then(() =&gt; console.log("C"));
console.log("D");   // prints A D C B</pre>`, [
    ['When does <code>setTimeout(f, 0)</code> run <code>f</code>?', ['Immediately, before the next line', 'After the current code has finished', 'Never', 'Before every promise callback'], 1, 'It only queues f; the current synchronous code finishes first.'],
    ['<code>await</code> inside an async function…', ['Freezes the whole page', 'Pauses that function until the promise settles while other code can run', 'Cancels the promise', 'Turns the code into Python'], 1, 'It yields control; it does not block the thread.'],
    ['What does <code>fetch(url)</code> return?', ['The response text directly', 'A Promise', 'A callback', 'A boolean'], 1, 'You await it (or use then) to get the response.'],
    ['Why is a very long <code>for</code> loop bad in a browser page?', ['It uses colors', 'It blocks the single thread so the page cannot respond', 'It changes the URL', 'Loops are not allowed'], 1, 'Nothing else runs until it finishes.'],
    ['In the example above, why does C print before B?', ['Alphabet order', 'Promise callbacks run before the next timer task', 'setTimeout is broken', 'D finished late'], 1, 'Microtasks are drained before the event loop takes the next timer task.']]);

  M('web-http', 'The web and HTTP in one page', `
<p>The browser (client) sends an <b>HTTP request</b>: a method, a URL, headers and sometimes a body. The server replies with a <b>status code</b>, headers and a body (HTML, JSON, an image…).</p>
<ul><li><b>GET</b> reads data and should not change anything. <b>POST</b> creates or submits. <b>PUT</b> replaces, <b>PATCH</b> changes part, <b>DELETE</b> removes.</li>
<li>Status families: <b>2xx</b> success (200 OK, 201 Created), <b>3xx</b> redirect, <b>4xx</b> the client made a mistake (400 bad request, 401 not authenticated, 403 not allowed, 404 not found), <b>5xx</b> the server failed (500).</li>
<li><b>JSON</b> is the common text format for data: objects <code>{ }</code>, arrays <code>[ ]</code>, strings, numbers, true/false/null. Keys are double-quoted.</li>
<li><b>HTTPS</b> encrypts the connection, so others on the network cannot read or change it.</li></ul>`, [
    ['What does status 404 mean?', ['The server crashed', 'The resource was not found', 'You are not logged in', 'Success'], 1, '404 Not Found: the server has nothing at that address.'],
    ['What is the difference between 401 and 403?', ['None', '401: not authenticated; 403: authenticated but not allowed', '401: server error; 403: redirect', '401: success; 403: failure'], 1, 'Think “who are you?” versus “you may not”.'],
    ['A 500 response means…', ['The client sent a bad request', 'The server hit an error', 'The page moved', 'The user is offline'], 1, '5xx codes are server-side failures.'],
    ['Which method should only read data?', ['GET', 'POST', 'DELETE', 'PUT'], 0, 'GET is defined as safe: it should not change server data.'],
    ['Which is valid JSON?', ['{ name: "Ada" }', '{ "name": "Ada" }', '{ \'name\': \'Ada\' }', '{ "name" = "Ada" }'], 1, 'JSON needs double-quoted keys and strings, and a colon.']]);

  M('problem-solving', 'How masters solve problems', `
<p>Strong programmers use the same loop every time:</p>
<ol><li><b>Understand.</b> Restate the problem in your own words and work 2–3 examples by hand, including an edge case.</li>
<li><b>Plan.</b> Write <b>pseudocode</b>: the steps in plain words. Pick the data structure first (list, set, dictionary, stack…).</li>
<li><b>Solve a smaller version</b> if you are stuck: fewer items, easier rule. Then generalise.</li>
<li><b>Code</b> in small pieces and run after each one.</li>
<li><b>Test</b> with the examples and the edge cases (empty, one, duplicates, boundaries).</li>
<li><b>Reflect.</b> How long does it take as the input grows? Is there a simpler way? Can you name things better?</li></ol>
<p>Explaining your code aloud to a rubber duck (or a friend) is a real technique: saying it exposes the step that does not make sense.</p>`, [
    ['Before writing any code you should first…', ['Search for a finished answer', 'Restate the problem and work examples by hand', 'Pick the fastest algorithm', 'Add comments'], 1, 'You cannot code a solution to a problem you cannot do by hand.'],
    ['Pseudocode is…', ['Code that always has bugs', 'A plain-language outline of the steps', 'A kind of compiler', 'A type of test'], 1, 'It lets you check the logic before fighting syntax.'],
    ['You are stuck on a hard problem. A good move is to…', ['Give up', 'Solve a much smaller or simpler version first', 'Rewrite it in another language', 'Make it longer'], 1, 'Small cases reveal the pattern.'],
    ['After your solution passes the examples, you should still…', ['Stop immediately', 'Test edge cases and ask how it scales with input size', 'Delete the examples', 'Add more variables'], 1, 'Examples rarely cover the edges, and speed matters for large inputs.'],
    ['“Rubber duck debugging” helps because…', ['Ducks know Python', 'Explaining step by step exposes wrong assumptions', 'It speeds up the computer', 'It replaces tests'], 1, 'Putting the logic into words forces you to check each step.']]);

  M('readable-code', 'Readable code and safe refactoring', `
<p>Code is read many more times than it is written. Make it easy to read:</p>
<ul><li><b>Names</b> say what a thing is (<code>userCount</code>), functions say what they do (<code>sendReceipt</code>).</li>
<li><b>Small functions</b> that do one thing, and shallow nesting: return early instead of piling up <code>if</code>s.</li>
<li><b>Comments</b> explain <i>why</i>, not <i>what</i>. If a comment repeats the code, delete it or rename something.</li>
<li><b>Don’t repeat yourself</b>: when the same logic appears three times, give it a name. But do not abstract after only one use.</li>
<li><b>Refactoring</b> means changing structure without changing behaviour. Do it with passing tests, in small steps, running the tests after each.</li></ul>`, [
    ['Which comment is most useful?', ['<code>// add 1 to i</code>', '<code>// the API counts pages from 1, so convert to a 0-based index</code>', '<code>// loop</code>', '<code>// TODO</code>'], 1, 'It explains a reason the code cannot show.'],
    ['What is refactoring?', ['Adding features', 'Improving structure without changing behaviour', 'Deleting tests', 'Compressing files'], 1, 'The behaviour must stay the same, which is why tests matter.'],
    ['Deeply nested <code>if</code> blocks are best flattened by…', ['Adding more nesting', 'Returning early on the bad cases', 'Using longer names', 'Removing all checks'], 1, 'Guard clauses leave the main path unindented.'],
    ['When is it time to extract repeated code into a function?', ['Never', 'When the same logic appears several times', 'Before writing any code', 'Only when it is long'], 1, 'Repeated logic means repeated bugs; a named function fixes it once.'],
    ['Which variable name is best?', ['<code>d</code>', '<code>data2</code>', '<code>daysUntilExpiry</code>', '<code>thing</code>'], 2, 'It says exactly what the value means.']]);

  M('security-habits', 'Secure habits every programmer needs', `
<p>Most real-world break-ins use ordinary mistakes. Build these habits (defensive, for software you write and own):</p>
<ul><li><b>Never trust input.</b> Validate type, length and range on the server, not only in the browser.</li>
<li><b>Injection:</b> never build SQL by joining strings with user text. Use <b>parameterised queries</b> so data can never become code.</li>
<li><b>Output escaping:</b> escape user text before putting it in HTML to prevent <b>cross-site scripting (XSS)</b>.</li>
<li><b>Passwords:</b> never store them or hash them with a fast hash. Use a slow, salted password hash (bcrypt, scrypt or Argon2).</li>
<li><b>Secrets</b> (keys, tokens) never go in source code or git history; use environment variables or a secrets manager.</li>
<li><b>Least privilege:</b> give code and users only the access they need. Keep dependencies updated.</li></ul>`, [
    ['What is the right defence against SQL injection?', ['Hiding the database name', 'Parameterised queries', 'Longer passwords', 'Blocking one word'], 1, 'Parameters keep user data separate from the query’s code.'],
    ['How should user passwords be stored?', ['In plain text', 'Hashed with a slow, salted algorithm such as Argon2 or bcrypt', 'Encrypted with one key stored beside them', 'As a fast MD5 hash'], 1, 'Slow, salted hashes make stolen databases hard to crack.'],
    ['Where should an API key live?', ['In the source code', 'In an environment variable or secrets manager', 'In a public README', 'In the page’s HTML'], 1, 'Anything committed to git can leak and is hard to remove.'],
    ['Why must validation happen on the server as well as in the browser?', ['Browsers are slow', 'Anyone can bypass browser checks by sending requests directly', 'Servers do not need checks', 'Browsers cannot validate'], 1, 'Client-side checks are convenience, not security.'],
    ['Escaping user text before showing it in HTML prevents…', ['Slow pages', 'Cross-site scripting (XSS)', 'Missing images', 'Rate limits'], 1, 'Otherwise text such as a script tag could run in other visitors’ browsers.']]);
})();
