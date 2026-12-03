window.GUIDES.push(
{ id: 'hired-200', cat: 'Learn', title: 'Getting hired: game studios and big tech', html: `
<p>Nobody can promise a job, but you can make yourself the candidate who is easy to say yes to. Hiring teams look for the same four things:</p>
<table><tr><th>They check</th><th>How to show it</th><th>Where here</th></tr>
<tr><td>Fundamentals</td><td>Data structures, algorithms, complexity, memory, debugging</td><td>Foundations Course, Interview Patterns, Hire-Ready Concepts</td></tr>
<tr><td>You can build things</td><td>Finished, playable or runnable projects you can explain line by line</td><td>Game Programming, Practice tracks, your own projects</td></tr>
<tr><td>You can think out loud</td><td>A calm routine: clarify, example, brute force, improve, code, test</td><td>Learn → Mock Interview (45 minutes)</td></tr>
<tr><td>You work well with people</td><td>True STAR stories, version control, code review habits</td><td>Hire-Ready Concepts: behavioural interview, teamwork</td></tr></table>
<h3>A sensible plan</h3>
<ol><li><b>Weeks 1–6:</b> finish the Foundations Course in the language you will interview in.</li><li><b>Weeks 6–12:</b> Interview Patterns, a few problems per week. Solve it, then <i>explain it aloud</i> as if to an interviewer. Re-do problems you needed the hint for, a week later.</li><li><b>In parallel:</b> build one small finished project every month. For game roles make it a game; for big tech make a small web or tool project with tests.</li><li><b>Before applying:</b> run Learn → Hire-Ready Dashboard, tick Help → Hiring Checklist, and do at least five mock interviews with the timer.</li></ol>
<h3>Honest advice</h3><ul><li>Only put on your resume what you can explain. Interviewers dig into details.</li><li>Rejection is normal and usually says little about your ability. Ask for feedback, fix the gap, apply again.</li><li>Different roles weigh things differently: <b>game studios</b> value shipped projects, maths and C++ or C# fluency; <b>big tech</b> weighs algorithm interviews and system design more. This course trains the shared base and both specialities, in JavaScript and Python. If a studio wants C++ or C#, the ideas transfer: learn the syntax in a few weeks, because the thinking is the hard part.</li></ul>
` },
{ id: 'interview-patterns-200', cat: 'Learn', title: 'Interview Patterns: how to practise', html: `
<p>Coding interviews reuse about twenty <b>patterns</b>. Learn the signal that points to each, and new problems stop looking new. The Interview Patterns track has each pattern in JavaScript and Python with tests, and Help → Interview Pattern Chooser lists the signals.</p>
<h3>Practice loop for each problem</h3>
<ol><li>Read the problem and write down what the input and output look like. Do not open the lesson text yet.</li><li>Work one example by hand. Name the brute-force solution and its cost.</li><li>Name the pattern you think fits and why.</li><li>Code it. Run the tests. If stuck for ten minutes, open the hint, not the solution.</li><li>Afterwards, read the idea and the “Watch out” note, then explain it aloud in two sentences.</li><li>One week later, solve it again from a blank file.</li></ol>
<h3>What each group trains</h3><ul><li><b>Interview Patterns I:</b> arrays, strings, hashing, two pointers, windows, stacks, intervals, grids.</li><li><b>II:</b> trees, linked lists, graphs (BFS, topological order, union-find, Dijkstra) and dynamic programming.</li><li><b>III:</b> backtracking, heaps, binary search on the answer, bit tricks and small system designs (LRU cache, min stack, trie, rate limiter).</li></ul>
<p>State the time and space cost at the end of every solution. It is half of what interviewers score.</p>
` },
{ id: 'gameprog-200', cat: 'Learn', title: 'Game Programming track: what you will build', html: `
<p>The <b>Game Programming</b> track teaches the small systems that appear in almost every game, each checked by tests in JavaScript and Python. Engines differ (Unity C#, Unreal C++, Godot GDScript or C#), but these ideas are the same everywhere.</p>
<table><tr><th>Area</th><th>Lessons</th></tr>
<tr><td>Movement and maths</td><td>delta time, lerp, remap, smoothstep, dot product, range checks, facing angle, world-to-screen</td></tr>
<tr><td>Collision</td><td>box vs box, circle vs box, collision layers with bit flags, spatial hash, line of sight</td></tr>
<tr><td>Timing and structure</td><td>fixed timestep, state machines, cooldowns, object pools, turn-order scheduling, entity-component systems</td></tr>
<tr><td>Content</td><td>seeded random numbers, weighted loot, inventory stacking</td></tr>
<tr><td>AI and navigation</td><td>BFS and A* on a grid</td></tr>
<tr><td>Multiplayer</td><td>snapshot interpolation</td></tr></table>
<p>After the coded lessons, read <b>Game Development Concepts</b> (game loop and frame budget, rendering pipeline, physics, engine architecture, networking, AI, performance, procedural generation, careers). Then turn two or three systems into a small finished game: that is your portfolio.</p>
<p>Handy tools: <b>Tools: Frame Budget Calculator</b> and <b>Help: Game Math Cheat Sheet</b>.</p>
` }
);
