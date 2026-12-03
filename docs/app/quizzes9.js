// Concept quizzes, part 9 (Nova Code Forge 13.0): algorithms and data, checked properly. Same format as quizzes8.js.
(() => {
  const Q = (id, title, intro, qs) => LESSONS.push({ id: 'quiz-' + id, track: 'Concept Quizzes', title, guide: true, quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: `<p>${intro}</p><p class="info">Answer every question, then press <b>Check answers</b>. Get them all right to complete the quiz.</p>` });
  Q('graphs-basics', 'Quiz: Graphs & traversal', 'Nodes, edges, BFS and DFS.', [
    ['BFS explores nodes using a…', ['stack', 'queue', 'heap', 'hash map'], 1, 'A queue gives first-in-first-out, so nodes closest to the start are visited first.'],
    ['DFS is naturally written with…', ['recursion (or an explicit stack)', 'a queue only', 'sorting', 'binary search'], 0, 'Going as deep as possible and backing up is what the call stack does.'],
    ['To find the fewest edges between two nodes in an unweighted graph use…', ['DFS', 'BFS', 'sorting', 'hashing'], 1, 'BFS reaches nodes in order of distance.'],
    ['Why keep a "visited" set?', ['To save memory', 'To avoid looping forever on cycles', 'To sort the nodes', 'It is optional'], 1, 'Without it a cycle makes the walk repeat forever.'],
    ['An adjacency list stores…', ['for each node, its neighbours', 'a grid of every pair', 'only the edges sorted', 'node colours'], 0, 'It uses memory proportional to nodes + edges.'],
  ]);
  Q('number-theory', 'Quiz: Primes, GCD & modular arithmetic', 'The small maths that shows up in many problems.', [
    ['gcd(48, 18) is…', ['3', '6', '12', '18'], 1, '48 = 2×18 + 12, 18 = 1×12 + 6, 12 = 2×6 + 0, so the gcd is 6.'],
    ['Euclid’s algorithm replaces (a, b) with…', ['(b, a % b)', '(a - 1, b)', '(a + b, b)', '(b, a / b)'], 0, 'Repeat until the second number is 0.'],
    ['To test if n is prime you only need to try divisors up to…', ['n', 'n / 2', '√n', 'log n'], 2, 'If n has a factor larger than √n, it has a matching one smaller.'],
    ['<code>(a + b) % m</code> equals…', ['(a % m + b % m) % m', 'a % m + b % m', '(a * b) % m', 'a % b'], 0, 'You can reduce first, which keeps numbers small.'],
    ['lcm(a, b) can be computed as…', ['a * b / gcd(a, b)', 'a + b', 'gcd(a, b) * 2', 'a % b'], 0, 'a × b = gcd × lcm.'],
  ]);
  Q('compression-text', 'Quiz: Runs, text and grids', 'Patterns used in text and 2-D problems.', [
    ['Run-length encoding of "aaabcc" is…', ['a3b1c2', '3a1b2c', 'abc', 'a3b3c3'], 0, 'Each character followed by its repeat count.'],
    ['Minutes since midnight for 02:30 is…', ['150', '230', '90', '250'], 0, '2 × 60 + 30.'],
    ['The four neighbours of grid cell (r, c) are…', ['(r±1, c) and (r, c±1)', '(r±1, c±1) only', '(r, c) twice', 'every cell'], 0, 'Up, down, left, right — check the bounds before reading.'],
    ['Transposing a matrix…', ['swaps rows and columns', 'reverses each row', 'sorts it', 'adds 1'], 0, 'Element [r][c] moves to [c][r].'],
    ['To count islands in a grid you…', ['flood-fill each unseen land cell once', 'sort the grid', 'count every 1', 'use binary search'], 0, 'Each flood fill marks one whole connected island.'],
  ]);
  Q('floats-big', 'Quiz: Floating point & big numbers', 'Why 0.1 + 0.2 is odd and what to do about it.', [
    ['<code>0.1 + 0.2 === 0.3</code> in JavaScript is…', ['true', 'false', 'an error', 'undefined'], 1, 'Both 0.1 and 0.2 are stored as binary approximations.'],
    ['The safe way to compare floats is…', ['===', 'a tolerance: Math.abs(a - b) < 1e-9', 'toString()', 'parseInt'], 1, 'Check they are close, not identical.'],
    ['For money you should prefer…', ['floating point dollars', 'whole cents as integers', 'strings', 'booleans'], 1, 'Integers are exact.'],
    ['JavaScript numbers beyond 2^53 are exact only as…', ['BigInt values', 'floats', 'strings of digits', 'they always are'], 0, 'Use BigInt (like 123n) when you need exact huge integers.'],
    ['Python integers…', ['overflow at 2^63', 'grow as large as memory allows', 'are floats', 'must be declared long'], 1, 'Python ints have arbitrary precision.'],
  ]);
})();
