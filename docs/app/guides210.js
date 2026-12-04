window.GUIDES.push(
{ id: 'debug-method-210', cat: 'Learn', title: 'Debugging: a method that works', html: `
<p>Debugging is a skill with a method, not a talent. The goal is to find the <b>cause</b>, not to make the symptom disappear.</p>
<ol><li><b>Reproduce it.</b> Find the smallest input that fails every time. A bug you cannot reproduce cannot be fixed with confidence.</li><li><b>Read the error.</b> The message and the <i>first</i> line of your own code in the stack trace usually point at the place.</li><li><b>Form a hypothesis</b> (“the list is empty here”) and <b>test it</b> with a print, a debugger breakpoint or a tiny test. Do not change code at random.</li><li><b>Bisect.</b> Print the value halfway through; is it already wrong? Then the bug is earlier, otherwise later. Repeat. Git can bisect commits the same way.</li><li><b>Explain it to someone</b> (or a rubber duck): saying the code line by line exposes wrong assumptions.</li><li><b>Fix the cause, then add a test</b> that fails without the fix, so the bug cannot return.</li></ol>
<h3>Common causes</h3><ul><li>Off-by-one at the start or end of a loop or slice.</li><li>A value that is <code>null</code>/<code>None</code> or of a different type than you assumed.</li><li>Changing a list while looping over it, or two names sharing one mutable object.</li><li>Stale state: a cache, a variable not reset between runs.</li><li>Timing: an <code>await</code> missing, or code assuming something has finished.</li></ul>
<p>When truly stuck: take a break, simplify the problem, and write down what you know for certain. Most bugs are found by checking an assumption you did not know you were making.</p>
` },
{ id: 'reading-code-210', cat: 'Learn', title: 'How to read code you did not write', html: `
<p>Professional developers spend more time reading code than writing it. A routine that works:</p>
<ol><li><b>Run it first.</b> See what it does before reading how.</li><li><b>Find the entry point</b> (<code>main</code>, the route, the button handler) and follow <i>one</i> feature from input to output.</li><li><b>Read names and structure before details:</b> file names, function names, the list of exports. Skim, then dive.</li><li><b>Use tools:</b> search for where a name is used, “go to definition”, the debugger to watch real values, and the tests to see intended behaviour.</li><li><b>Take notes or draw</b> the data flow: which function calls which, what shape the data has at each step.</li><li><b>Change something small</b> and see what breaks. Experiments teach faster than staring.</li></ol>
<p>Do not try to understand everything. Understand the part you need, and treat the rest as a black box until you must open it. Reading good open-source projects is one of the best ways to improve your own style.</p>
` },
{ id: 'learning-plan-210', cat: 'Learn', title: 'Learning to code: how to make it stick', html: `
<p>Research on learning is consistent about what works:</p>
<table><tr><th>Do this</th><th>Why</th></tr>
<tr><td><b>Write code every day</b>, even 20 minutes</td><td>Frequent short practice beats rare long sessions.</td></tr>
<tr><td><b>Try before looking</b> at the hint or solution</td><td>Struggling a little (the “desirable difficulty”) is what builds memory.</td></tr>
<tr><td><b>Space your review</b>: redo a problem after a day, a week, a month</td><td>Retrieval spread over time is much stronger than rereading. Use <b>Learn: Flashcards</b>.</td></tr>
<tr><td><b>Explain it aloud</b> in your own words</td><td>If you cannot explain it, you do not understand it yet.</td></tr>
<tr><td><b>Build small projects</b> you care about</td><td>Tutorials teach syntax; projects teach decisions and debugging.</td></tr>
<tr><td><b>Test yourself</b> with Exam Mode and Skill Check</td><td>Quizzing is more effective than rereading and shows real gaps.</td></tr></table>
<h3>Avoid</h3><ul><li><b>Tutorial hell:</b> watching without building. Close the video and write the code from memory.</li><li><b>Copying solutions</b> you do not understand.</li><li><b>Comparing yourself</b> with experts. Compare with last month’s you.</li></ul>
<p>Use <b>Help: 12-Week Study Planner</b> for a week-by-week plan.</p>
` },
{ id: 'system-design-210', cat: 'Learn', title: 'System design walkthrough: a URL shortener', html: `
<p>A classic exercise: design a service like bit.ly. Follow the routine from <b>Engineering Concepts: System design building blocks</b>.</p>
<h3>1. Requirements</h3><ul><li>Create a short link for a long URL; visiting the short link redirects.</li><li>Links are rarely changed; reads far outnumber writes (say 100:1).</li><li>Fast redirects; high availability. Optional: custom aliases, expiry, click counts.</li></ul>
<h3>2. Estimate</h3><p>Suppose 100 million new links a month → about 40 per second (100,000,000 ÷ 2,592,000 s). With 100× reads, about 4,000 redirects per second on average. A record of about 500 bytes × 100 million/month × 12 months × 5 years ≈ 3 TB: easily fits a sharded database.</p>
<h3>3. Core design</h3><ul><li><b>API:</b> <code>POST /links {url}</code> → <code>{code}</code>; <code>GET /{code}</code> → HTTP 301/302 to the long URL.</li><li><b>Code generation:</b> a 7-character code over 62 symbols (a–z, A–Z, 0–9) gives 62⁷ ≈ 3.5 trillion codes. Make codes by encoding a unique counter in base 62 (no collisions), or random codes with a retry on collision.</li><li><b>Storage:</b> key-value or relational table <code>code → url</code>, indexed by code.</li><li><b>Reads:</b> put a cache (Redis) in front for hot links and a CDN for the redirects; servers stay stateless behind a load balancer.</li></ul>
<h3>4. Trade-offs to mention</h3><ul><li>301 (permanent, cacheable by browsers, fewer hits for you) vs 302 (every click reaches you, so analytics work).</li><li>Counters need coordination across servers: hand each server a block of numbers.</li><li>Abuse: rate limiting, blocking malicious URLs.</li></ul>
<p>The skill is not the “right” answer; it is asking good questions, using numbers and naming trade-offs.</p>
` },
{ id: 'game-jam-210', cat: 'Learn', title: 'Game jam playbook', html: `
<p>A game jam (48–72 hours, or a week) is the fastest way to finish a game and to build a portfolio. Finished small games beat unfinished big ones.</p>
<h3>Plan</h3><ol><li><b>Hour 0–2:</b> pick the theme interpretation, write the one-sentence pitch, and list the <b>core loop</b> (what the player does every few seconds).</li><li><b>Until about 30% of the time:</b> build the core loop with boxes and circles. If it is not fun with rectangles, art will not fix it.</li><li><b>Then:</b> add content in small steps, always keeping the game runnable. Commit often.</li><li><b>Last 20%:</b> polish and <b>feel</b>: sound, screen shake, particles, easing, coyote time and input buffering (see Game Programming II).</li><li><b>Final hours:</b> stop adding features. Fix bugs, write the page text with controls, build and test the submission on a clean machine.</li></ol>
<h3>Rules of thumb</h3><ul><li>Cut scope in half, then cut again.</li><li>One mechanic done well beats five done badly.</li><li>Play-test with a stranger early: watch silently, do not explain.</li><li>Make the first 30 seconds clear and quick to restart.</li><li>Write down what you learned afterwards. Studios ask about it.</li></ul>
` },
{ id: 'git-workflow-210', cat: 'Learn', title: 'Git cheat-sheet for daily work', html: `
<table><tr><th>I want to…</th><th>Command</th></tr>
<tr><td>see what changed</td><td><code>git status</code> · <code>git diff</code></td></tr>
<tr><td>start work on a change</td><td><code>git switch -c fix-pager</code></td></tr>
<tr><td>save a snapshot</td><td><code>git add -p</code> then <code>git commit -m "Fix off-by-one in pager"</code></td></tr>
<tr><td>get others’ changes</td><td><code>git pull --rebase</code> (or <code>git fetch</code> then merge)</td></tr>
<tr><td>share my branch</td><td><code>git push -u origin fix-pager</code></td></tr>
<tr><td>undo the last commit but keep the work</td><td><code>git reset --soft HEAD~1</code></td></tr>
<tr><td>throw away uncommitted changes to one file</td><td><code>git restore file</code> (cannot be undone)</td></tr>
<tr><td>undo a commit that is already shared</td><td><code>git revert &lt;commit&gt;</code> (adds a new commit that reverses it)</td></tr>
<tr><td>see history</td><td><code>git log --oneline --graph</code></td></tr>
<tr><td>find which commit broke it</td><td><code>git bisect</code></td></tr>
<tr><td>stash work temporarily</td><td><code>git stash</code> · <code>git stash pop</code></td></tr></table>
<p><b>Habits:</b> small commits, one idea each; pull before you push; never commit secrets; read the diff before you commit. Be careful with commands that discard work (<code>reset --hard</code>, <code>restore</code>, <code>clean</code>, force push).</p>
` },
{ id: 'testing-playbook-210', cat: 'Learn', title: 'Testing playbook: a checklist of cases', html: `
<p>When you write a function, test these cases. Most bugs live in the second and third columns.</p>
<table><tr><th>Typical</th><th>Boundaries</th><th>Surprises</th></tr>
<tr><td>an ordinary input</td><td>empty list / string / 0</td><td>duplicates</td></tr>
<tr><td>a few different ordinary inputs</td><td>exactly one item</td><td>negative numbers, zero</td></tr>
<tr><td>the example from the problem</td><td>first and last positions</td><td>very large input (speed)</td></tr>
<tr><td></td><td>just below/above a limit (off by one)</td><td>already-sorted or reverse-sorted data</td></tr>
<tr><td></td><td>the smallest and largest allowed value</td><td>wrong type, missing value, unusual characters</td></tr></table>
<h3>Habits</h3><ul><li>Write the test for a bug <b>before</b> fixing it.</li><li>Keep each test small, with one reason to fail and a name that says what it checks.</li><li>Test the public behaviour, not private details.</li><li>Do not let tests depend on each other, the clock or the network; use fakes for those.</li><li>Run the whole suite before you commit.</li></ul>
` },
{ id: 'code-review-210', cat: 'Learn', title: 'Code review checklist', html: `
<p>Use this when reviewing a change, and when checking your own before you ask for review.</p>
<ul><li><b>Purpose:</b> does it do what the description says, and only that? Is the change small enough to review?</li><li><b>Correctness:</b> empty input, errors, boundaries, concurrency; does each branch do the right thing?</li><li><b>Tests:</b> do they cover the new behaviour and the failure cases, and would they fail if the code were wrong?</li><li><b>Security:</b> input validated, queries parameterised, output escaped, no secrets, permissions checked on the server.</li><li><b>Design:</b> fits the existing structure; no duplicated logic; no needless complexity.</li><li><b>Readability:</b> clear names, short functions, comments that explain why.</li><li><b>Performance:</b> no work inside loops that could be done once; no accidental O(n²) on large data.</li><li><b>Compatibility:</b> does it break callers, data formats or saved files? Is there a migration?</li></ul>
<p><b>Tone:</b> ask questions, give reasons, offer alternatives, and mark each comment as “must fix” or “optional”. Praise good work too.</p>
` },
{ id: 'career-road-210', cat: 'Learn', title: 'Career roadmap: from learner to professional', html: `
<table><tr><th>Stage</th><th>What to show</th><th>Try here</th></tr>
<tr><td><b>1. Learner</b></td><td>You can write and run small programs and read errors</td><td>Foundations Course</td></tr>
<tr><td><b>2. Builder</b></td><td>2–3 finished projects with READMEs; you use Git</td><td>Practice tracks, Game Programming, Git guides</td></tr>
<tr><td><b>3. Interview-ready</b></td><td>You solve medium problems aloud, know complexity, and have behavioural stories</td><td>Interview Patterns, Mock Interview, Exam Mode</td></tr>
<tr><td><b>4. Junior professional</b></td><td>You work in a team: reviews, tests, estimates, asking for help early</td><td>Engineering Concepts, Code review checklist</td></tr>
<tr><td><b>5. Growing</b></td><td>Design systems, mentor, own a feature end to end</td><td>System design guide, Hire-Ready Concepts</td></tr></table>
<h3>Tips that matter</h3><ul><li>Apply broadly and keep applying; one rejection says little.</li><li>A portfolio of three small finished things beats ten half-done ones.</li><li>Contribute a fix to an open-source project: it proves you can read other people’s code and work with reviewers.</li><li>Keep learning in public: write what you learn.</li><li>Take care of yourself. Sustainable pace wins over long sprints.</li></ul>
<p>No tool or course can promise a job, but steady practice on fundamentals and finished projects makes you a candidate who is easy to say yes to.</p>
` }
);
