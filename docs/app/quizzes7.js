// Concept quizzes, part 7 (Nova Code Forge 10.0). Same format as quizzes.js.
(() => {
  const Q = (id, title, intro, qs) => LESSONS.push({ id: 'quiz-' + id, track: 'Concept Quizzes', title, guide: true, quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: `<p>${intro}</p><p class="info">Answer every question, then press <b>Check answers</b>. Get them all right to complete the quiz.</p>` });
  Q('css-selectors', 'Quiz: CSS selectors & specificity', 'Which rule wins, and what does it match?', [
    ['<code>.card &gt; p</code> matches…', ['any p inside .card', 'p directly inside .card', 'p after .card', '.card and p'], 1, '&gt; means direct child only.'],
    ['Highest specificity:', ['p', '.note', '#intro', 'a:hover'], 2, 'id beats class/pseudo-class beats tag.'],
    ['Two rules, same specificity: which wins?', ['the first', 'the later one', 'the longer one', 'neither'], 1, 'The cascade’s last word.'],
    ['<code>a[href^="https"]</code> selects links whose href…', ['ends with https', 'contains https', 'starts with https', 'equals https'], 2, '^= starts with, $= ends with, *= contains.'],
  ]);
  Q('python-classes', 'Quiz: Python classes', 'Objects, methods and inheritance.', [
    ['<code>self</code> refers to…', ['the class', 'the current object', 'the parent', 'the module'], 1, 'Each method receives the object it was called on.'],
    ['<code>__init__</code> runs…', ['when the object is created', 'when it is deleted', 'on every method call', 'never'], 0, 'It is the initializer, not strictly the constructor.'],
    ['<code>class B(A):</code> means B…', ['contains A', 'inherits from A', 'is deleted by A', 'imports A'], 1, 'B gets A’s methods and can override them.'],
    ['<code>@dataclass</code> saves you from writing…', ['loops', '__init__, __repr__ and __eq__', 'imports', 'tests'], 1, 'It generates the boilerplate from the annotated fields.'],
  ]);
  Q('api-security', 'Quiz: API keys & tokens', 'Handling secrets safely.', [
    ['Where should an API secret live?', ['in the JavaScript sent to browsers', 'in an environment variable on the server', 'in the URL', 'in a public repo'], 1, 'Anything sent to a browser is public.'],
    ['A JWT’s payload is…', ['encrypted', 'only Base64-encoded (readable by anyone)', 'hashed', 'secret'], 1, 'The signature prevents tampering, not reading.'],
    ['You pushed a key to GitHub. First step?', ['delete the commit', 'revoke / rotate the key', 'ignore it', 'make the repo private'], 1, 'Assume it is stolen; rotating is what makes it safe.'],
    ['HTTPS protects…', ['the data in transit', 'the server from hackers', 'passwords at rest', 'your code'], 0, 'It encrypts the connection, nothing more.'],
  ]);
  Q('boolean-logic', 'Quiz: Boolean logic', 'The maths computers are built from.', [
    ['XOR of 1 and 1 is…', ['1', '0', '2', 'undefined'], 1, 'XOR is true only when inputs differ.'],
    ['A half adder outputs…', ['sum and carry', 'only sum', 'difference', 'product'], 0, 'sum = a XOR b, carry = a AND b.'],
    ['<code>NOT (A AND B)</code> equals…', ['NOT A AND NOT B', 'NOT A OR NOT B', 'A OR B', 'A XOR B'], 1, 'De Morgan’s law.'],
    ['<code>5 &amp; 3</code> is…', ['1', '7', '2', '8'], 0, '101 AND 011 = 001.'],
  ]);
  finalizeLessons();
})();
