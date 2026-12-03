// Concept quizzes, part 5 (Nova Code Forge 8.0). Same format as quizzes.js.
(() => {
  const Q = (id, title, intro, qs) => LESSONS.push({ id: 'quiz-' + id, track: 'Concept Quizzes', title, guide: true, quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: `<p>${intro}</p><p class="info">Answer every question, then press <b>Check answers</b>. Get them all right to complete the quiz.</p>` });
  const c = s => `<pre><code>${s.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code></pre>`;
  Q('spot-bug-js', 'Spot the bug: JavaScript', 'Each snippet has one bug. Find it.', [
    [`Why does this never print "done"?${c('let i = 0;\nwhile (i < 3) {\n  console.log(i);\n}\nconsole.log("done");')}`, ['console.log is wrong', 'i is never increased, so the loop never ends', 'while needs a semicolon', 'i should be const'], 1, 'Add i++ inside the loop.'],
    [`What is wrong?${c('const total = [1, 2, 3].reduce((a, b) => { a + b });')}`, ['reduce needs a start value', 'the arrow body has braces but no return', 'arrays can’t be reduced', 'nothing'], 1, 'With { } you must write return a + b; or drop the braces.'],
    [`Why is the result wrong?${c('if (user.age = 18) console.log("adult");')}`, ['= assigns; use === to compare', 'console.log needs braces', 'age must be a string', 'if can’t check numbers'], 0, 'A single = is assignment, and 18 is truthy, so it always runs.'],
    [`Why does this print 11, not 2?${c('console.log("1" + 1);')}`, ['"1" is a string, so + joins text', 'JS can’t add', '1 should be "1"', 'console.log changes it'], 0, 'Convert first: Number("1") + 1.'],
    [`What goes wrong?${c('const data = fetch("/api").json();')}`, ['fetch returns a Promise; you must await it before .json()', 'json is not a method', '/api is not a URL', 'const is wrong'], 0, 'const res = await fetch(url); const data = await res.json();'],
  ]);
  Q('spot-bug-py', 'Spot the bug: Python', 'Each snippet has one bug. Find it.', [
    [`Why does this crash?${c('age = input("Age? ")\nprint(age + 1)')}`, ['input returns a string; convert with int()', 'print needs brackets', 'age is reserved', 'input needs two arguments'], 0, 'int(input(...)) turns the text into a number.'],
    [`What is wrong?${c('for i in range(len(items)):\n    if items[i] == target:\n        return i\n    return -1')}`, ['range is wrong', 'return -1 is inside the loop, so only the first item is checked', 'items[i] is invalid', 'nothing'], 1, 'Dedent return -1 so it runs after the loop.'],
    [`Why does the list grow forever?${c('nums = [1, 2, 3]\nfor n in nums:\n    nums.append(n * 2)')}`, ['append is wrong', 'you are adding to the list you are looping over', 'n * 2 is invalid', 'lists can’t hold numbers'], 1, 'Loop over a copy (nums[:]) or build a new list.'],
    [`Why is this condition always True?${c('if name == "Ada" or "Grace":')}`, ['It is always True: "Grace" alone is truthy', 'or is not Python', 'strings need single quotes', 'nothing is wrong'], 0, 'Write name == "Ada" or name == "Grace", or name in ("Ada", "Grace").'],
    [`What happens?${c('def add(item, bag=[]):\n    bag.append(item)\n    return bag')}`, ['a new list each call', 'the same list is shared between calls', 'a syntax error', 'bag is None'], 1, 'Use bag=None and create the list inside.'],
  ]);
  Q('cloud', 'Quiz: Cloud & deployment', 'Getting code onto the internet.', [
    ['“Deploying” means…', ['deleting old code', 'putting your app on a server where users can reach it', 'writing tests', 'buying a domain only'], 1, 'Often automatic after you push to main.'],
    ['A static site (HTML/CSS/JS only) can be hosted on…', ['only your laptop', 'free static hosts like GitHub Pages or Netlify', 'a database', 'an email server'], 1, 'No server code needed.'],
    ['Environment variables in production are used for…', ['styling', 'secrets and settings that differ per environment', 'storing users', 'logging'], 1, 'Never commit them to Git.'],
    ['CI (continuous integration) means…', ['coding in the cloud', 'automatically building and testing every change', 'copying files by hand', 'a code editor'], 1, 'GitHub Actions is a common CI service.'],
    ['Why use HTTPS everywhere?', ['it is faster', 'encrypts traffic so it can’t be read or changed in transit', 'search engines require HTTP', 'it hides your code'], 1, 'Free certificates from Let’s Encrypt.'],
  ]);
  Q('data-science', 'Quiz: Data & statistics basics', 'Reading numbers correctly.', [
    ['The median is better than the mean when…', ['data has big outliers', 'all values are equal', 'you have 2 numbers', 'never'], 0, 'One billionaire moves the mean, not the median.'],
    ['Correlation means…', ['one thing causes another', 'two things tend to move together', 'the data is wrong', 'a perfect prediction'], 1, 'Correlation is not causation.'],
    ['A sample should be…', ['as small as possible', 'representative of the whole group', 'only your friends', 'sorted'], 1, 'Biased samples give biased answers.'],
    ['Standard deviation measures…', ['the middle', 'how spread out values are', 'the biggest value', 'the count'], 1, 'Small SD = values close to the mean.'],
    ['A CSV with 1 million rows is best analysed with…', ['copying into an email', 'code (pandas, SQL) rather than by hand', 'a calculator', 'screenshots'], 1, 'Code is repeatable and checkable.'],
  ]);
  Q('ai-basics', 'Quiz: AI & machine learning basics', 'What modern AI is and isn’t.', [
    ['Machine learning means…', ['hand-writing every rule', 'learning patterns from examples (data)', 'robots only', 'faster CPUs'], 1, 'The model learns rules from training data.'],
    ['A large language model predicts…', ['the weather', 'likely next pieces of text', 'stock prices exactly', 'your password'], 1, 'Which is why it can sound confident and still be wrong.'],
    ['Why check AI-written code?', ['it never compiles', 'it can contain bugs, security holes or made-up APIs', 'it is always slower', 'it is illegal'], 1, 'Read it, run it, test it.'],
    ['Training data bias leads to…', ['faster models', 'unfair or skewed results', 'smaller files', 'nothing'], 1, 'Models repeat patterns in their data.'],
    ['A good use of AI while learning to code:', ['copy answers without reading', 'ask it to explain an error or concept, then try it yourself', 'never write code', 'skip testing'], 1, 'Use it as a tutor, not a replacement for practice.'],
  ]);
  Q('perf-memory', 'Quiz: Performance & memory', 'Why programs get slow.', [
    ['The best first step to speed up code is…', ['rewrite it in another language', 'measure where the time goes (profile)', 'add more comments', 'buy a new PC'], 1, 'Guessing usually optimises the wrong thing.'],
    ['Looking up a key in a hash map is usually…', ['O(n)', 'O(1)', 'O(n²)', 'O(log n) always'], 1, 'That is why dicts/Maps/Sets are everywhere.'],
    ['A memory leak is…', ['RAM that is broken', 'memory your program keeps but never frees or uses again', 'a fast cache', 'a crash'], 1, 'Common cause: listeners or caches that grow forever.'],
    ['Why batch database queries?', ['to use more memory', 'each round-trip has overhead; fewer trips = faster', 'databases need it', 'it is required by SQL'], 1, 'The N+1 query problem.'],
    ['Debouncing a search box means…', ['searching on every key press', 'waiting until typing pauses before searching', 'disabling search', 'searching twice'], 1, 'Saves work and network requests.'],
  ]);
  finalizeLessons();
})();
