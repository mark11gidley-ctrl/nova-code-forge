// More concept quizzes (Nova Code Forge 5.0). Same format as quizzes.js.
(() => {
  const Q = (id, title, intro, qs) => LESSONS.push({ id: 'quiz-' + id, track: 'Concept Quizzes', title, guide: true, quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: `<p>${intro}</p><p class="info">Answer every question, then press <b>Check answers</b>. Get them all right to complete the quiz.</p>` });
  Q('binary', 'Quiz: Bits, bytes & binary', 'How computers store numbers and text.', [
    ['How many bits are in a byte?', ['4', '8', '16', '10'], 1, 'A byte is 8 bits, giving 256 possible values (0–255).'],
    ['What is binary <code>1011</code> in decimal?', ['9', '11', '13', '1011'], 1, '8 + 0 + 2 + 1 = 11.'],
    ['Hex digit <code>F</code> equals…', ['15', '16', '10', '255'], 0, 'Hex runs 0–9 then A–F = 10–15.'],
    ['UTF-8 encodes…', ['only English letters', 'every Unicode character using 1–4 bytes', 'exactly 2 bytes per character', 'images'], 1, 'ASCII characters take 1 byte; emoji take 4.'],
    ['A 1 KB file in this app’s formatter is…', ['1000 bytes', '1024 bytes', '8 bits', '1,000,000 bytes'], 1, 'Binary units: 1 KiB = 1024 bytes (strictly, "KB" is 1000 in SI).'],
  ]);
  Q('regex', 'Quiz: Regular expressions', 'Pattern matching essentials.', [
    ['<code>\\d+</code> matches…', ['one digit', 'one or more digits', 'the letter d', 'a decimal point'], 1, '\\d is a digit, + means one or more.'],
    ['What do <code>^</code> and <code>$</code> do?', ['match ^ and $ characters', 'anchor to start and end', 'make it case-insensitive', 'repeat'], 1, 'Without anchors, a pattern can match anywhere inside the text.'],
    ['Which flag makes a JS regex find <b>all</b> matches?', ['i', 'g', 'm', 's'], 1, 'g = global.'],
    ['<code>(\\w+)@</code> — what is <code>(…)</code>?', ['optional group', 'capture group', 'character class', 'comment'], 1, 'Captured text is available as group 1.'],
    ['<code>.*</code> is “greedy”, meaning it…', ['matches as little as possible', 'matches as much as possible', 'never matches', 'only matches dots'], 1, 'Use .*? for the lazy (shortest) version.'],
  ]);
  Q('http-apis', 'Quiz: HTTP & APIs', 'How programs talk over the web.', [
    ['Which method is meant for reading data?', ['GET', 'POST', 'DELETE', 'PATCH'], 0, 'GET requests should not change anything on the server.'],
    ['Status 404 means…', ['server crashed', 'not found', 'unauthorized', 'success'], 1, '4xx = client-side problem; 404 = no such resource.'],
    ['Status 201 usually follows…', ['a failed login', 'creating a resource', 'a redirect', 'a timeout'], 1, '201 Created.'],
    ['JSON stands for…', ['Java Standard Output Notation', 'JavaScript Object Notation', 'JSON Server Object Network', 'Joined String Object Names'], 1, 'A text format for structured data used by almost every API.'],
    ['Where should an API key usually go?', ['the URL path visible in logs', 'a request header, read from an environment variable', 'a comment in your code', 'the HTML page'], 1, 'Headers + env vars keep keys out of code and logs.'],
  ]);
  Q('testing', 'Quiz: Testing', 'Making sure code keeps working.', [
    ['A unit test checks…', ['the whole app by hand', 'one small piece of code in isolation', 'the network speed', 'the UI colours'], 1, 'Small, fast, focused.'],
    ['Edge cases are…', ['rare compiler bugs', 'unusual inputs like empty, zero, huge or negative values', 'tests that always fail', 'CSS borders'], 1, 'Bugs love edges.'],
    ['Test-driven development means…', ['writing tests after shipping', 'writing a failing test first, then the code', 'never testing', 'testing only UI'], 1, 'Red → green → refactor.'],
    ['A regression test protects against…', ['slow networks', 'old bugs coming back', 'typos in comments', 'large files'], 1, 'Write one for every bug you fix.'],
    ['In Python, which tool runs test_*.py files?', ['pip', 'pytest', 'venv', 'black'], 1, 'py -m pytest.'],
  ]);
  Q('data-structures', 'Quiz: Data structures', 'Choosing the right container.', [
    ['Last in, first out describes a…', ['queue', 'stack', 'set', 'heap'], 1, 'Like a stack of plates.'],
    ['Best structure for “have I seen this before?”', ['list', 'set / hash set', 'stack', 'string'], 1, 'O(1) average membership tests.'],
    ['A queue is…', ['LIFO', 'FIFO', 'sorted', 'random'], 1, 'First in, first out — like a line at a shop.'],
    ['A binary heap gives fast access to…', ['any element', 'the min (or max) element', 'the middle element', 'the last inserted'], 1, 'Used for priority queues and Dijkstra.'],
    ['Graphs are made of…', ['rows and columns', 'nodes and edges', 'keys and values only', 'bits'], 1, 'Edges connect nodes; they can be directed and weighted.'],
  ]);
  Q('recursion', 'Quiz: Recursion', 'Functions that call themselves.', [
    ['Every recursive function needs a…', ['loop', 'base case', 'global variable', 'class'], 1, 'Without it, recursion never stops.'],
    ['Too-deep recursion causes…', ['a stack overflow / RecursionError', 'faster code', 'a syntax error', 'nothing'], 0, 'Each call uses stack space.'],
    ['Memoization means…', ['deleting results', 'caching results of earlier calls', 'printing results', 'sorting results'], 1, 'It turns exponential Fibonacci into linear.'],
    ['Naive recursive Fibonacci is roughly…', ['O(n)', 'O(2ⁿ)', 'O(log n)', 'O(1)'], 1, 'It recomputes the same values again and again.'],
    ['Which problem is naturally recursive?', ['adding two numbers', 'walking a folder tree', 'printing "hi"', 'reading one variable'], 1, 'Folders contain folders — the same problem at a smaller size.'],
  ]);
  Q('json-data', 'Quiz: JSON & data formats', 'Storing and exchanging data.', [
    ['Which is valid JSON?', ["{'a': 1}", '{"a": 1}', '{a: 1}', '{"a": 1,}'], 1, 'JSON needs double-quoted keys and no trailing commas.'],
    ['JSON can’t directly store…', ['strings', 'numbers', 'functions', 'arrays'], 2, 'Only data: objects, arrays, strings, numbers, booleans, null.'],
    ['CSV is best for…', ['nested objects', 'simple tables of rows and columns', 'images', 'programs'], 1, 'Comma-separated values.'],
    ['<code>JSON.parse</code> / <code>json.loads</code> turn…', ['data into text', 'text into data', 'CSV into JSON', 'code into JSON'], 1, 'stringify/dumps goes the other way.'],
    ['Why are ISO dates (2024-05-01) popular?', ['they are shorter', 'they sort correctly as text and are unambiguous', 'they are American', 'they include emojis'], 1, '05/01 could be May 1 or 5 January; ISO can’t.'],
  ]);
  Q('algorithms', 'Quiz: Algorithms', 'Classic problem-solving strategies.', [
    ['Binary search requires the data to be…', ['random', 'sorted', 'unique strings', 'in a linked list'], 1, 'It discards half each step based on order.'],
    ['BFS on an unweighted graph finds…', ['the longest path', 'shortest paths (fewest edges)', 'cycles only', 'nothing useful'], 1, 'It explores in rings of distance.'],
    ['A greedy algorithm…', ['tries every possibility', 'makes the best local choice at each step', 'always gives wrong answers', 'needs recursion'], 1, 'Fast, but only correct for problems with the right structure.'],
    ['Dynamic programming works when…', ['sub-problems repeat and combine', 'data is unsorted', 'there is no input', 'you need randomness'], 0, 'Overlapping sub-problems + optimal substructure.'],
    ['Two pointers on a sorted array often turns O(n²) into…', ['O(n)', 'O(n³)', 'O(2ⁿ)', 'O(n!)'], 0, 'Each pointer moves at most n steps.'],
  ]);
  Q('accessibility', 'Quiz: Web accessibility', 'Building for everyone.', [
    ['Minimum contrast for normal text (WCAG AA)?', ['2:1', '3:1', '4.5:1', '10:1'], 2, '3:1 is allowed for large text.'],
    ['Buttons should be…', ['&lt;div onclick&gt;', '&lt;button&gt; elements', 'images only', 'links with href="#"'], 1, 'Real buttons work with keyboard and screen readers for free.'],
    ['Keyboard users move between controls with…', ['Tab', 'F5', 'Ctrl+Z', 'Esc'], 0, 'Never remove focus outlines without a visible replacement.'],
    ['Decorative images should have…', ['no alt attribute', 'alt=""', 'alt="image"', 'a title only'], 1, 'Empty alt tells screen readers to skip it.'],
    ['Colour alone to show an error is bad because…', ['it’s slow', 'colour-blind users may not see it', 'browsers block it', 'it breaks CSS'], 1, 'Add text or an icon too.'],
  ]);
  Q('python-advanced', 'Quiz: Python beyond the basics', 'Idioms that make Python code shine.', [
    ['<code>[x * 2 for x in xs if x &gt; 0]</code> is a…', ['generator', 'list comprehension', 'lambda', 'decorator'], 1, 'Builds a new list in one expression.'],
    ['A function using <code>yield</code> is a…', ['class', 'generator', 'module', 'coroutine error'], 1, 'It produces values lazily.'],
    ['<code>with open(...) as f:</code> guarantees…', ['faster reads', 'the file is closed afterwards', 'the file exists', 'UTF-16 encoding'], 1, 'Context managers clean up even on errors.'],
    ['<code>@functools.lru_cache</code> is a…', ['type hint', 'decorator that memoizes', 'loop', 'exception'], 1, 'Decorators wrap functions with extra behaviour.'],
    ['Why avoid <code>def f(items=[])</code>?', ['syntax error', 'the same list is shared between calls', 'lists are slow', 'it’s deprecated'], 1, 'Default values are created once. Use items=None and make a new list inside.'],
  ]);
  finalizeLessons();
})();
