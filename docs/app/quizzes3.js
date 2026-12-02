// Concept quizzes, part 3 (Nova Code Forge 6.0): predict-the-output drills plus web, tooling and CS topics. Same format as quizzes.js.
(() => {
  const Q = (id, title, intro, qs) => LESSONS.push({ id: 'quiz-' + id, track: 'Concept Quizzes', title, guide: true, quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: `<p>${intro}</p><p class="info">Answer every question, then press <b>Check answers</b>. Get them all right to complete the quiz.</p>` });
  const c = s => `<pre><code>${s.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code></pre>`;
  Q('predict-js-1', 'Predict the output: JavaScript I', 'Read each snippet and predict what it prints — reading code is half of programming.', [
    [`What is logged?${c('console.log(1 + "2" + 3);')}`, ['6', '"123"', '"15"', 'NaN'], 1, 'Once a string appears, + concatenates left to right: "12" + 3 = "123".'],
    [`What is logged?${c('console.log([1, 2, 3].map(x => x * 2).filter(x => x > 2));')}`, ['[2, 4, 6]', '[4, 6]', '[6]', '[1, 2, 3]'], 1, 'map gives [2, 4, 6]; filter keeps values above 2.'],
    [`What is logged?${c('let a = [1, 2];\nlet b = a;\nb.push(3);\nconsole.log(a.length);')}`, ['2', '3', 'undefined', 'error'], 1, 'b and a point to the same array object.'],
    [`What is logged?${c('console.log(typeof null);')}`, ['"null"', '"object"', '"undefined"', 'error'], 1, 'A famous historical bug kept for compatibility.'],
    [`What is logged?${c('console.log(0.1 + 0.2 === 0.3);')}`, ['true', 'false', 'error', 'NaN'], 1, 'Binary floats can’t store 0.1 exactly: the sum is 0.30000000000000004.'],
    [`What is logged?${c('for (var i = 0; i < 3; i++) setTimeout(() => console.log(i));')}`, ['0 1 2', '3 3 3', '0 0 0', 'nothing'], 1, 'var is function-scoped, so all callbacks share one i (3 by then). let would print 0 1 2.'],
  ]);
  Q('predict-js-2', 'Predict the output: JavaScript II', 'Scope, objects, async and sorting surprises.', [
    [`What is logged?${c('console.log([10, 1, 3].sort());')}`, ['[1, 3, 10]', '[1, 10, 3]', '[10, 3, 1]', '[3, 1, 10]'], 1, 'Default sort compares as strings. Use sort((a, b) => a - b).'],
    [`What is logged?${c('const o = { a: 1 };\nconst { a, b = 5 } = o;\nconsole.log(a + b);')}`, ['1', '6', 'NaN', 'error'], 1, 'Destructuring with a default: b falls back to 5.'],
    [`In what order?${c('console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");')}`, ['A B C D', 'A D C B', 'A D B C', 'A C D B'], 1, 'Sync code first, then microtasks (promises), then timers.'],
    [`What is logged?${c('console.log([..."hey"].reverse().join(""));')}`, ['"hey"', '"yeh"', '["y","e","h"]', 'error'], 1, 'Spread a string into characters, reverse, join.'],
    [`What is logged?${c('const f = (x, ...rest) => rest.length;\nconsole.log(f(1, 2, 3));')}`, ['3', '2', '1', '0'], 1, 'rest collects the arguments after x: [2, 3].'],
    [`What is logged?${c('console.log(null ?? "x", 0 || "y", 0 ?? "z");')}`, ['x y z', 'x y 0', 'null 0 0', 'x 0 z'], 1, '?? only replaces null/undefined; || replaces any falsy value such as 0.'],
  ]);
  Q('predict-py-1', 'Predict the output: Python I', 'Read each snippet and predict what it prints.', [
    [`What is printed?${c('print(7 // 2, 7 / 2, 7 % 2)')}`, ['3 3.5 1', '3.5 3.5 1', '3 3 1', '4 3.5 1'], 0, '// floors, / always gives a float, % is the remainder.'],
    [`What is printed?${c('a = [1, 2]\nb = a\nb.append(3)\nprint(a)')}`, ['[1, 2]', '[1, 2, 3]', 'error', 'None'], 1, 'Both names refer to the same list.'],
    [`What is printed?${c('print("abcdef"[1:4])')}`, ['bcd', 'abcd', 'bcde', 'cde'], 0, 'Slices include the start, exclude the end.'],
    [`What is printed?${c('print([x * x for x in range(4) if x % 2])')}`, ['[0, 4]', '[1, 9]', '[1, 4, 9]', '[0, 1, 4, 9]'], 1, 'Only odd x (1 and 3) pass the filter.'],
    [`What is printed?${c('print(sorted("banana"))')}`, ['"aaabnn"', "['a', 'a', 'a', 'b', 'n', 'n']", "['b', 'a', 'n']", 'error'], 1, 'sorted always returns a list.'],
    [`What is printed?${c('print(round(2.5), round(3.5))')}`, ['3 4', '2 4', '2 3', '3 3'], 1, 'Banker’s rounding: exact ties go to the even number.'],
  ]);
  Q('predict-py-2', 'Predict the output: Python II', 'Dicts, functions and gotchas.', [
    [`What is printed?${c('def f(x, items=[]):\n    items.append(x)\n    return items\nf(1)\nprint(f(2))')}`, ['[2]', '[1, 2]', '[1]', 'error'], 1, 'The default list is created once and shared between calls.'],
    [`What is printed?${c('d = {"a": 1}\nprint(d.get("b", 0) + d["a"])')}`, ['1', 'KeyError', '0', 'None'], 0, 'get returns the default instead of raising.'],
    [`What is printed?${c('x = 10\ndef g():\n    x = 5\ng()\nprint(x)')}`, ['5', '10', 'error', 'None'], 1, 'Assigning inside g makes a new local x.'],
    [`What is printed?${c('print(*[1, 2, 3], sep="-")')}`, ['[1, 2, 3]', '1-2-3', '1 2 3', '-1-2-3-'], 1, '* unpacks the list into separate arguments.'],
    [`What is printed?${c('print(bool([]), bool([0]), bool(""), bool(" "))')}`, ['False False False False', 'False True False True', 'True True False True', 'False True True True'], 1, 'Empty containers/strings are falsy; anything non-empty is truthy.'],
    [`What is printed?${c('a, *b, c = range(5)\nprint(b)')}`, ['[1, 2, 3]', '(1, 2, 3)', '[0, 1, 2]', 'error'], 0, 'Starred assignment collects the middle into a list.'],
  ]);
  Q('typescript', 'Quiz: TypeScript', 'JavaScript with types.', [
    ['TypeScript code runs in the browser after…', ['nothing — browsers run TS', 'being compiled to JavaScript', 'being converted to Python', 'installing a plugin'], 1, 'tsc (or a bundler) strips the types and outputs JS.'],
    ['<code>let n: number = "5";</code> causes…', ['a runtime crash', 'a compile-time type error', 'n to become 5', 'nothing'], 1, 'Type errors are caught before the code runs.'],
    ['<code>string | null</code> is a…', ['union type', 'tuple', 'generic', 'enum'], 0, 'The value can be either type.'],
    ['What does <code>interface User { name: string; age?: number }</code> mean?', ['age is required', 'age is optional', 'age is private', 'age is a string'], 1, '? marks an optional property.'],
    ['Why avoid <code>any</code>?', ['it is slow', 'it turns type checking off for that value', 'it is deprecated', 'it only works in Node'], 1, 'Prefer unknown and narrow it with checks.'],
  ]);
  Q('react', 'Quiz: React basics', 'Components, props and state.', [
    ['A React component is basically…', ['a CSS file', 'a function that returns UI (JSX)', 'a database', 'a server'], 1, 'Function components are the modern style.'],
    ['Props are…', ['data passed from parent to child', 'global variables', 'CSS properties', 'event listeners only'], 0, 'Props flow down and are read-only.'],
    ['Which hook stores state that triggers a re-render?', ['useRef', 'useState', 'useMemo', 'useId'], 1, 'Calling the setter re-renders the component.'],
    ['Lists in JSX need a <code>key</code> so React can…', ['sort them', 'track which item is which between renders', 'style them', 'save them'], 1, 'Use a stable id, not the array index when items move.'],
    ['<code>useEffect(fn, [])</code> runs fn…', ['every render', 'after the first render only', 'never', 'before rendering'], 1, 'An empty dependency array means “on mount”.'],
  ]);
  Q('docker', 'Quiz: Docker & containers', 'Packaging apps so they run anywhere.', [
    ['An image is to a container as…', ['a class is to an object', 'a file is to a folder', 'a key is to a lock', 'RAM is to disk'], 0, 'Containers are running instances of an image.'],
    ['A <code>Dockerfile</code> describes…', ['how to build an image', 'your Git history', 'network speed', 'a database schema'], 0, 'FROM, COPY, RUN, CMD…'],
    ['<code>docker run -p 8080:80 img</code> means…', ['use 8080 CPUs', 'host port 8080 → container port 80', 'container 8080 → host 80', 'run 80 copies'], 1, 'host:container.'],
    ['Data written inside a container without a volume…', ['is kept forever', 'disappears when the container is removed', 'is uploaded to Docker Hub', 'is encrypted'], 1, 'Use volumes for data you want to keep.'],
    ['Compared with a virtual machine, a container…', ['includes a whole OS kernel', 'shares the host kernel and starts faster', 'is always slower', 'cannot run Linux'], 1, 'Containers isolate processes, not hardware.'],
  ]);
  Q('linux', 'Quiz: Linux & shell', 'The commands every developer meets.', [
    ['<code>ls -la</code> shows…', ['running processes', 'all files including hidden, with details', 'disk usage', 'network info'], 1, 'Hidden files start with a dot.'],
    ['<code>cd ..</code> moves to…', ['the home folder', 'the parent folder', 'the root', 'the last folder'], 1, '.. is the parent; ~ is home.'],
    ['<code>grep "error" log.txt</code>…', ['deletes errors', 'prints lines containing "error"', 'counts files', 'renames the file'], 1, 'grep searches text.'],
    ['<code>chmod +x script.sh</code>…', ['deletes it', 'makes it executable', 'hides it', 'moves it'], 1, 'Then run it with ./script.sh.'],
    ['The pipe <code>|</code> sends…', ['a file to the printer', 'one command’s output into the next command’s input', 'errors to a log', 'nothing'], 1, 'e.g. cat log | grep error | wc -l.'],
  ]);
  Q('networking', 'Quiz: Networking basics', 'How data travels between computers.', [
    ['DNS turns…', ['IP addresses into MAC addresses', 'domain names into IP addresses', 'HTTP into HTTPS', 'text into binary'], 1, 'example.com → 93.184.215.14 (for example).'],
    ['HTTPS adds… to HTTP', ['speed', 'encryption (TLS)', 'compression only', 'caching'], 1, 'TLS encrypts and authenticates the connection.'],
    ['<code>localhost</code> / <code>127.0.0.1</code> means…', ['your router', 'this same computer', 'Google', 'any computer'], 1, 'The loopback address.'],
    ['A port number identifies…', ['a computer', 'a specific service/program on a computer', 'a cable', 'a website’s language'], 1, 'HTTP 80, HTTPS 443, SSH 22.'],
    ['TCP vs UDP: TCP…', ['is unreliable', 'guarantees ordered, reliable delivery', 'is only for video', 'has no connections'], 1, 'UDP is faster but can drop packets.'],
  ]);
  Q('design-patterns', 'Quiz: Design patterns & principles', 'Common shapes of good code.', [
    ['DRY stands for…', ['Don’t Repeat Yourself', 'Do Run Yearly', 'Data Requires Yielding', 'Debug, Review, Yield'], 0, 'Put a repeated idea in one place.'],
    ['The Observer pattern is used for…', ['notifying subscribers when something changes', 'sorting', 'encryption', 'parsing'], 0, 'Event listeners are observers.'],
    ['A Factory…', ['deletes objects', 'creates objects without the caller knowing the exact class', 'is a database', 'is a loop'], 1, 'Centralises construction logic.'],
    ['Single Responsibility means a module should…', ['be one line', 'have one reason to change', 'use one variable', 'run once'], 1, 'The S in SOLID.'],
    ['“Composition over inheritance” suggests…', ['never use classes', 'build behaviour by combining small objects rather than deep class trees', 'always inherit', 'use globals'], 1, 'Flatter, more flexible designs.'],
  ]);
  Q('css-layout', 'Quiz: CSS layout', 'Flexbox, Grid and the box model.', [
    ['<code>display: flex</code> lays children out…', ['in one row or column', 'in a 2-D grid only', 'on top of each other', 'randomly'], 0, 'Flexbox is one-dimensional; Grid is two-dimensional.'],
    ['Center an item in a flex container on both axes:', ['text-align: center', 'justify-content: center; align-items: center', 'margin: center', 'float: center'], 1, 'Main axis + cross axis.'],
    ['<code>grid-template-columns: 1fr 2fr</code> makes…', ['two equal columns', 'a second column twice as wide as the first', '3 columns', '1 row'], 1, 'fr = fraction of the free space.'],
    ['<code>box-sizing: border-box</code> makes width include…', ['margin', 'padding and border', 'only content', 'shadow'], 1, 'Much easier sizing.'],
    ['Which unit scales with the root font size?', ['px', 'rem', 'vh', '%'], 1, 'rem = root em; good for accessibility.'],
  ]);
  Q('git-advanced', 'Quiz: Git beyond the basics', 'Branches, merges and fixing mistakes.', [
    ['<code>git merge</code> vs <code>git rebase</code>: rebase…', ['deletes branches', 'replays your commits on top of another branch', 'is the same as push', 'creates a tag'], 1, 'Cleaner history; never rebase commits others already pulled.'],
    ['Undo the last commit but keep the changes:', ['git reset --hard HEAD~1', 'git reset --soft HEAD~1', 'git push -f', 'git clean -fd'], 1, '--hard would throw the changes away.'],
    ['A merge conflict happens when…', ['the network fails', 'two branches change the same lines differently', 'a file is too big', 'you forget to commit'], 1, 'Edit the file, keep the right lines, then commit.'],
    ['<code>git stash</code>…', ['deletes changes', 'shelves uncommitted changes so you can switch tasks', 'uploads code', 'renames a branch'], 1, 'git stash pop brings them back.'],
    ['<code>.gitignore</code> is for…', ['files Git should not track, like node_modules or .env', 'ignoring merge conflicts', 'hiding commits', 'speeding up Git'], 0, 'Never commit secrets or build output.'],
  ]);
  finalizeLessons();
})();
