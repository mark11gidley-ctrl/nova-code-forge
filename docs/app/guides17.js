// Study-skills guides (Nova Code Forge 19.4). Loaded after guides16.js.
window.GUIDES.push(
{ id: 'learning-hub-guide', cat: 'Learning', title: 'The Learning Hub: find your level and keep going', html: `
<p>Open it with the <b>🎓 Learning hub</b> button at the top of the lesson list, or <b>F1 → “Learn: Learning Hub”</b>.</p>
<ul><li><b>🧭 What next?</b> looks at your progress, due reviews and weak spots and suggests the next few actions.</li><li><b>🎯 Find my level</b> is a 12-question check (easy → hard). It suggests a starting level; you can still start anywhere.</li><li><b>🪜 Level ladders</b> show Beginner → Expert for JavaScript, Python, Lua and SQL, with progress bars and a Go button for each rung.</li><li><b>🗺️ Skill map</b> shows which topics you have practised and which you have not.</li><li><b>📅 Week &amp; goal</b> sets a weekly lesson goal and gives you a recap you can copy.</li><li><b>🏁 Level exam</b> picks five unsolved lessons of one language and level and runs them back to back.</li><li><b>🎯 Focus timer</b> runs 25 minutes of work and 5 of rest.</li><li><b>📓 Journal</b>: two sentences a day.</li></ul>
<p>Inside any lesson, <b>🪜 Easier warm-up</b> jumps one level down and <b>🚀 Stretch</b> jumps one level up in the same language.</p>` },
{ id: 'study-spacing', cat: 'Learning', title: 'How to remember what you learn (spacing and retrieval)', html: `
<p>Two habits beat re-reading by a wide margin:</p>
<ol><li><b>Retrieval</b> — try to recall or write the answer <i>before</i> you look. Solving a lesson from a blank file is retrieval; copying the solution is not.</li><li><b>Spacing</b> — meet an idea again after a day, a few days, a week. Nova Code Forge’s <b>Review</b> brings lessons back after 1, 3, 7, 14, 30 and 60 days.</li></ol>
<p>Add <b>interleaving</b>: mix topics (a string problem, then a graph one) instead of ten of the same kind. It feels harder and works better. Sleep helps too: a short session before bed beats a late cram.</p>` },
{ id: 'stuck-method', cat: 'Learning', title: 'When you are stuck: a 6-step method', html: `
<ol><li><b>Restate</b> the problem in your own words. Write the input and the expected output.</li><li><b>Try a tiny example</b> by hand and write the steps you took.</li><li><b>Turn the steps into code</b>, one line at a time, printing values as you go.</li><li><b>Read the failing check</b>: expected versus got usually points straight at the bug.</li><li><b>Hint, then solution</b>: use a hint after about ten minutes; read the solution after about twenty, then close it and write it again from memory.</li><li><b>Explain it</b> in one sentence, and flag the lesson so it comes back in review.</li></ol>
<p>Being stuck is the learning. The goal is to be stuck <i>productively</i>, not for hours.</p>` },
{ id: 'level-up-plan', cat: 'Learning', title: 'Moving up a level: when are you ready?', html: `
<table><tr><th>Signal</th><th>Move up?</th></tr>
<tr><td>You solve most lessons of this level first try, in under the estimated time</td><td>Yes</td></tr>
<tr><td>You solve them, but only after reading hints</td><td>Do ten more, then try the exam</td></tr>
<tr><td>You cannot explain why your solution works</td><td>Stay; use “Explain the solution”</td></tr>
<tr><td>You keep forgetting a concept (a loop, a map, recursion)</td><td>Go one level down for a warm-up</td></tr></table>
<p>The <b>Level exam</b> is a good check: five unsolved lessons in a row. If you finish it, go up. If not, the lessons you missed are your next study list.</p>` },
{ id: 'weekly-routine', cat: 'Learning', title: 'A 5-hour weekly study routine', html: `
<table><tr><th>Day</th><th>Time</th><th>Do this</th></tr>
<tr><td>Mon</td><td>45 min</td><td>New lessons from your learning path</td></tr>
<tr><td>Tue</td><td>30 min</td><td>Review due lessons; flashcards</td></tr>
<tr><td>Wed</td><td>45 min</td><td>New lessons; write a journal line</td></tr>
<tr><td>Thu</td><td>30 min</td><td>Debugging Drills or a timed challenge</td></tr>
<tr><td>Fri</td><td>45 min</td><td>A quiz and the next lessons</td></tr>
<tr><td>Sat</td><td>90 min</td><td>Build something small (an App Blueprint starter)</td></tr>
<tr><td>Sun</td><td>15 min</td><td>Weekly recap; set next week’s goal</td></tr></table>
<p>Short, regular sessions beat one long one. Use the <b>Focus timer</b> (25 min work, 5 min rest) and stop when the timer says stop.</p>` },
{ id: 'security-learning-path', cat: 'Cybersecurity', title: 'Your cybersecurity learning path, step by step', html: `
<ol><li><b>Concepts &amp; law</b>: the Cybersecurity course and Ethical Hacking Methodology (permission, scope, rules of engagement).</li><li><b>Foundations</b>: Networking for Security and Linux for Security.</li><li><b>Pick a direction</b>:<ul><li><b>Defender</b>: Blue Team &amp; SOC → Security Operations → Forensics &amp; Incident Response.</li><li><b>Web tester</b>: Web Application Security → Web App Testing (Lab) → Bug Bounty &amp; Responsible Disclosure.</li><li><b>Builder</b>: Secure Coding → Cryptography → Cloud Security.</li></ul></li><li><b>Practise in code</b> with the security tracks in JavaScript, Python and Lua (log forensics, risk scoring, scope checks, config audits).</li><li><b>Prove it</b>: finish a path and keep its certificate.</li></ol>
<p>Open <b>Learning paths</b> (Ctrl+Alt+Y) and look for the security paths: first steps, ethical hacker, web security tester, SOC analyst, forensics &amp; incident response, cryptography, secure coder, cloud, bug bounty, privacy, mobile &amp; IoT.</p>` },
);
