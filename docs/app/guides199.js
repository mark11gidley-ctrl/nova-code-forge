window.GUIDES.push(
{ id: 'foundations-199', cat: 'Learn', title: 'The Foundations Course: how to use it', html: `
<p>Open <b>Learn</b> and pick <b>Foundations Course · JavaScript</b> or <b>· Python</b>. The 73 lessons are in teaching order, and both languages cover the same ideas, so you can learn one and read the other.</p>
<h3>Every lesson has the same shape</h3>
<ol><li><b>The idea</b> in two or three sentences.</li><li><b>A tiny example</b> you can read in ten seconds.</li><li><b>Watch out</b>: the classic mistake, so you meet it here instead of at midnight.</li><li><b>Remember</b>: one sentence that is worth keeping.</li><li><b>Your task</b>: a small function with tests. Press F5 to run them; a failing test shows what it expected and what it got.</li></ol>
<h3>The ladder</h3>
<p>Text and numbers → decisions → loops → lists → functions → dictionaries, sets and sorting → recursion and bad input → stacks, hash maps, binary search and boundary tests, ending in a small capstone.</p>
<h3>How to get the most from it</h3><ul><li>Predict the result of the examples before you run anything.</li><li>If you are stuck for 10 minutes, open the hint, not the solution.</li><li>After it passes, change one thing on purpose and see which test fails. That is how you learn what each line does.</li><li>Come back after a week and redo one you found hard without looking.</li></ul>
` },
{ id: 'mastery-199', cat: 'Learn', title: 'Becoming a master: the road in 19.9', html: `
<p>Writing code is one skill out of several. Masters also <b>read</b> code, <b>predict</b> what it does, <b>find</b> what is wrong, and <b>explain</b> why. Nova Code Forge now trains all of them.</p>
<table><tr><th>Skill</th><th>Where</th></tr>
<tr><td>Write code</td><td>Foundations Course, Practice tracks</td></tr>
<tr><td>Understand ideas</td><td>Mastery Concepts: short notes, then questions that explain every answer</td></tr>
<tr><td>Read and predict</td><td>Predict the Output: 102 snippets whose right answers were produced by actually running them</td></tr>
<tr><td>Debug</td><td>Debugging Drills and Debugging Drills II: one bug each, with the concept behind it</td></tr>
<tr><td>Plan the whole road</td><td>Learning paths: <b>Master JavaScript</b> and <b>Master Python</b></td></tr></table>
<h3>A weekly rhythm that works</h3><ol><li>Two Foundations lessons (new ideas).</li><li>One Mastery Concepts lesson (why it works).</li><li>One Predict the Output quiz (reading code).</li><li>One debugging drill (finding mistakes).</li><li>Two practice problems at a slightly harder level than feels comfortable.</li></ol>
<p>Short and regular beats long and rare: twenty minutes a day is better than one long Sunday.</p>
` },
{ id: 'predict-199', cat: 'Learn', title: 'How to predict code output (a method)', html: `
<ol><li><b>Read the whole snippet once</b> without judging it.</li><li><b>Write the variables down</b> and update them line by line, like the computer does.</li><li><b>For loops</b>, write one row per pass.</li><li><b>Mark the traps</b>: shared references, text versus number, integer versus float, order of asynchronous callbacks.</li><li><b>Commit to an answer</b> before you look at the options.</li><li><b>If you were wrong</b>, find the exact line where your picture of the computer and the real one diverged. That line is the lesson.</li></ol>
<p>Typical surprises: <code>typeof null</code>, <code>[10, 9, 1].sort()</code> in JavaScript (sorts as text), <code>[[0] * 2] * 2</code> in Python (one inner list used twice), and a default argument <code>[]</code> that remembers its contents.</p>
` },
{ id: 'errors-199', cat: 'Learn', title: 'Reading error messages (JavaScript and Python)', html: `
<p>An error message is the computer telling you exactly what went wrong. Read it from the <b>name</b>, then the <b>message</b>, then the <b>line</b>.</p>
<table><tr><th>Error</th><th>Usually means</th></tr>
<tr><td><code>SyntaxError</code></td><td>The code breaks the grammar: a missing bracket, quote or colon. Look at the line shown <i>and the one before it</i>.</td></tr>
<tr><td><code>ReferenceError</code> (JS) / <code>NameError</code> (Python)</td><td>You used a name that does not exist here: a typo, or it is declared in another scope.</td></tr>
<tr><td><code>TypeError</code></td><td>The wrong kind of value: calling something that is not a function, adding a number to text in Python, reading a property of <code>undefined</code> in JS.</td></tr>
<tr><td><code>RangeError</code> (JS)</td><td>A value is out of range, most often “Maximum call stack size exceeded” from recursion with no base case.</td></tr>
<tr><td><code>IndexError</code> / <code>KeyError</code> (Python)</td><td>A list position or dictionary key that is not there.</td></tr>
<tr><td><code>ZeroDivisionError</code> (Python)</td><td>Division or remainder by zero (JavaScript gives Infinity or NaN instead).</td></tr>
<tr><td><code>IndentationError</code> (Python)</td><td>Lines that should line up do not. Use 4 spaces and never mix tabs and spaces.</td></tr></table>
<p><b>Python tracebacks</b> list the calls from oldest to newest: the actual error is on the <b>last</b> line, and the last entry in <i>your</i> file is where to look. <b>JavaScript</b> prints the error first, then the calls from newest to oldest.</p>
<p>Still stuck? Copy the error name and message into a search, remove your own variable names, and read the first answer that explains the cause rather than only the fix.</p>
` },
{ id: 'bigo-199', cat: 'Learn', title: 'Big-O in five minutes', html: `
<p>Big-O answers: “if the input gets 10 times bigger, how much slower does it get?”</p>
<ul><li><b>O(1)</b>: no change. Array index, hash lookup.</li><li><b>O(log n)</b>: almost no change. Binary search (1,000,000 items take about 20 steps).</li><li><b>O(n)</b>: 10 times slower. One loop.</li><li><b>O(n log n)</b>: a bit more than 10 times. Good sorting.</li><li><b>O(n²)</b>: 100 times slower. A loop inside a loop.</li><li><b>O(2ⁿ)</b>: hopeless for large n. Trying every subset.</li></ul>
<p>Open <b>F1 → Tools: Big-O Cheat Sheet</b> for the table. Two habits cover most of it: replace “search a list inside a loop” with a set or dictionary lookup, and replace “nested loops over the same data” with one pass that remembers what it has seen.</p>
` },
{ id: 'study-199', cat: 'Learn', title: 'How to study coding so it sticks', html: `
<ol><li><b>Type it yourself.</b> Reading solutions feels like learning but is not. Retrieval (doing it from memory) is what builds skill.</li>
<li><b>Space it out.</b> Revisit a topic after a day, a week, a month. Use Review (spaced repetition) and the flashcard decks.</li>
<li><b>Predict before you run.</b> Say what the output will be. The gap between your prediction and reality is where the learning is.</li>
<li><b>Break things on purpose.</b> Change one line and see which test fails.</li>
<li><b>Explain it aloud</b> in simple words. If you cannot, you do not yet understand it.</li>
<li><b>Build something small</b> that you care about every week, even a tiny tool.</li>
<li><b>Sleep and breaks help.</b> Short sessions with breaks beat long marathons.</li></ol>
` }
);
(() => { const order = [...new Set(window.GUIDES.map(g => g.cat))]; window.GUIDES.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); })();
