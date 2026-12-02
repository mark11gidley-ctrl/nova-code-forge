// Concept quizzes, part 4 (Nova Code Forge 7.0). Same format as quizzes.js.
(() => {
  const Q = (id, title, intro, qs) => LESSONS.push({ id: 'quiz-' + id, track: 'Concept Quizzes', title, guide: true, quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: `<p>${intro}</p><p class="info">Answer every question, then press <b>Check answers</b>. Get them all right to complete the quiz.</p>` });
  const c = s => `<pre><code>${s.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code></pre>`;
  Q('predict-js-3', 'Predict the output: JavaScript III', 'Closures, spread and equality.', [
    [`What is logged?${c('const add = a => b => a + b;\nconsole.log(add(2)(3));')}`, ['5', '"23"', 'a function', 'error'], 0, 'add(2) returns a function that remembers a = 2 (a closure).'],
    [`What is logged?${c('console.log([1, 2] == "1,2");')}`, ['true', 'false', 'error', 'undefined'], 0, '== converts the array to the string "1,2". Use === to avoid surprises.'],
    [`What is logged?${c('const a = { x: 1 };\nconst b = { ...a, x: 2 };\nconsole.log(a.x, b.x);')}`, ['1 2', '2 2', '1 1', 'error'], 0, 'Spread copies a; later keys win in b.'],
    [`What is logged?${c('console.log(Math.max());')}`, ['0', '-Infinity', 'undefined', 'NaN'], 1, 'With no arguments, max starts from −Infinity.'],
    [`What is logged?${c('let s = "";\nfor (const k in { b: 1, a: 2, 1: 3 }) s += k;\nconsole.log(s);')}`, ['"ba1"', '"1ba"', '"ab1"', '"1ab"'], 1, 'Integer-like keys come first, then string keys in insertion order.'],
  ]);
  Q('predict-py-3', 'Predict the output: Python III', 'Slicing, scope and copying.', [
    [`What is printed?${c('print([1, 2, 3][::-1][0])')}`, ['1', '3', '[3]', 'error'], 1, '[::-1] reverses; [0] takes the first item of the result.'],
    [`What is printed?${c('grid = [[0] * 2] * 2\ngrid[0][0] = 9\nprint(grid)')}`, ['[[9, 0], [0, 0]]', '[[9, 0], [9, 0]]', 'error', '[[9, 9], [0, 0]]'], 1, '* copies the reference — both rows are the same list. Use a comprehension.'],
    [`What is printed?${c('print("-".join(map(str, range(3))))')}`, ['0-1-2', '1-2-3', '[0, 1, 2]', 'error'], 0, 'join needs strings, so map(str, …) first.'],
    [`What is printed?${c('print({1, 2, 2, 3} - {2})')}`, ['{1, 3}', '{1, 2, 3}', '[1, 3]', 'error'], 0, 'Sets drop duplicates; - is set difference.'],
    [`What is printed?${c('x = [1, 2]\ny = x[:]\ny.append(3)\nprint(len(x))')}`, ['2', '3', 'error', 'None'], 0, 'x[:] makes a shallow copy.'],
  ]);
  Q('csharp-java', 'Quiz: C# and Java basics', 'Two big statically-typed languages.', [
    ['In C# and Java, every variable has…', ['no type', 'a type known at compile time', 'only string types', 'a type chosen at random'], 1, 'Static typing catches mistakes before running.'],
    ['Where does a Java program start?', ['the first line', 'public static void main(String[] args)', 'index.html', 'a constructor'], 1, 'C# uses static void Main (or top-level statements).'],
    ['Which collection grows automatically in Java?', ['int[]', 'ArrayList', 'String', 'char'], 1, 'C#’s equivalent is List&lt;T&gt;.'],
    ['What does <code>null</code> mean for an object variable?', ['zero', 'it refers to no object', 'an empty string', 'false'], 1, 'Calling a method on null throws an exception.'],
    ['C# <code>var x = 5;</code> makes x…', ['dynamic', 'an int (type inferred)', 'a string', 'a constant'], 1, 'var still has a fixed type; the compiler works it out.'],
  ]);
  Q('go-rust', 'Quiz: Go and Rust', 'Modern systems languages.', [
    ['Go’s lightweight concurrent functions are called…', ['threads', 'goroutines', 'promises', 'workers'], 1, 'Start one with the go keyword.'],
    ['How do Go functions usually report errors?', ['exceptions', 'returning an error value', 'printing', 'exit codes only'], 1, 'if err != nil { … } is everywhere in Go.'],
    ['Rust’s ownership system mainly prevents…', ['slow code', 'memory bugs without a garbage collector', 'syntax errors', 'network errors'], 1, 'The borrow checker enforces safe memory use at compile time.'],
    ['Rust’s <code>Option&lt;T&gt;</code> replaces…', ['loops', 'null', 'strings', 'classes'], 1, 'Some(value) or None — you must handle both.'],
    ['Build and run a Rust project:', ['rustc run', 'cargo run', 'npm start', 'go build'], 1, 'Cargo is Rust’s build tool and package manager.'],
  ]);
  Q('web-security', 'Quiz: Web security', 'The most common ways apps get hacked.', [
    ['SQL injection is prevented by…', ['hiding the database', 'parameterised queries', 'longer passwords', 'HTTPS'], 1, 'Never glue user input into SQL strings.'],
    ['XSS (cross-site scripting) happens when…', ['a server crashes', 'user input is shown as HTML/JS without escaping', 'cookies expire', 'a CSS file is missing'], 1, 'Escape output; use textContent instead of innerHTML.'],
    ['Passwords should be stored…', ['in plain text', 'encrypted with a key in the code', 'hashed with a slow algorithm like bcrypt or Argon2', 'as Base64'], 2, 'Base64 is encoding, not security.'],
    ['CSRF tokens protect against…', ['other sites making your browser send requests', 'slow pages', 'SQL errors', 'viruses'], 0, 'SameSite cookies help too.'],
    ['Least privilege means…', ['give everyone admin', 'give each user or service only the access it needs', 'never log in', 'use one password'], 1, 'Limits the damage if something is compromised.'],
  ]);
  Q('internet', 'Quiz: How the internet works', 'From typing a URL to seeing a page.', [
    ['What happens first when you visit example.com?', ['the page renders', 'DNS looks up the IP address', 'JavaScript runs', 'cookies are deleted'], 1, 'Then a TCP/TLS connection and an HTTP request.'],
    ['An IP address identifies…', ['a website’s font', 'a device on a network', 'a programming language', 'a file'], 1, 'IPv4 like 192.168.1.10; IPv6 is longer.'],
    ['A CDN is used to…', ['write code', 'serve files from servers close to users', 'store passwords', 'compile JavaScript'], 1, 'Content Delivery Networks make sites faster.'],
    ['Cookies are…', ['small pieces of data the browser stores and sends back to a site', 'viruses', 'images', 'servers'], 0, 'Used for sessions and preferences.'],
    ['What does a 301 redirect tell the browser?', ['the page moved permanently', 'the server crashed', 'login required', 'nothing'], 0, '302 = temporary.'],
  ]);
  Q('architecture', 'Quiz: Software architecture', 'How bigger programs are organised.', [
    ['Front end vs back end: the back end…', ['draws buttons', 'runs on the server: data, logic, auth', 'is the CSS', 'is the browser'], 1, 'The front end runs in the browser.'],
    ['An API contract is…', ['a legal document', 'the agreed shape of requests and responses', 'a database', 'a password'], 1, 'Change it carefully — other code depends on it.'],
    ['Why split code into modules?', ['to make it slower', 'so each part has one job and can be understood and tested alone', 'to confuse others', 'browsers require it'], 1, 'Separation of concerns.'],
    ['A cache helps by…', ['deleting old data', 'keeping recent results close so they are fast to get again', 'encrypting data', 'compressing code'], 1, 'Remember: caches can go stale.'],
    ['A message queue lets services…', ['share one database', 'hand work to each other asynchronously', 'skip testing', 'avoid HTTP'], 1, 'Producers add jobs; workers process them later.'],
  ]);
  Q('debugging-2', 'Quiz: Debugging like a pro', 'Find bugs faster.', [
    ['The first thing to do with a bug is…', ['rewrite everything', 'reproduce it reliably', 'blame the computer', 'delete tests'], 1, 'If you can’t reproduce it, you can’t confirm a fix.'],
    ['“Rubber duck debugging” means…', ['using a duck-shaped mouse', 'explaining the code out loud line by line', 'deleting comments', 'restarting'], 1, 'Explaining often reveals the wrong assumption.'],
    ['Binary-search debugging (bisecting) means…', ['sorting your code', 'halving the search space: which half of the changes/code has the bug?', 'using binary numbers', 'printing in binary'], 1, '<code>git bisect</code> automates it over commits.'],
    ['A breakpoint lets you…', ['break the program on purpose', 'pause and inspect variables at a line', 'speed up code', 'compile faster'], 1, 'F9 in Nova Code Forge.'],
    ['After fixing a bug you should…', ['never touch it again', 'add a test that would have caught it', 'remove all logging', 'rename the file'], 1, 'A regression test stops it coming back.'],
  ]);
  finalizeLessons();
})();
