window.GUIDES.push(
{ id: 'practice-iv', cat: 'Practice', title: 'New practice tracks in 19.8 (and how to attack them)', html: `
<p>Five new tracks, each in JavaScript <b>and</b> Python, 40 problems in all: <b>Number Theory Plus</b>, <b>Grid Puzzles</b>, <b>Date &amp; Time Plus</b>, <b>Text Tricks</b> and <b>Stacks &amp; Queues Plus</b>.</p>
<h3>Number Theory Plus</h3><p>Loops plus a little maths. For “count something up to n”, start with the slow obvious loop, make it correct, and only then ask whether the square root, a sieve or a formula makes it faster. <code>powMod</code> shows how huge powers are done with repeated squaring.</p>
<h3>Grid Puzzles</h3><ul><li><b>Counting paths / cheapest path:</b> each cell’s answer comes from the cell above and the cell to the left (dynamic programming).</li><li><b>Flood fill:</b> a stack of cells to visit plus a set of cells already seen.</li><li><b>Game of Life:</b> read the old grid, write a new one.</li></ul>
<h3>Date &amp; Time Plus</h3><p>Never fight the calendar directly. Turn dates into plain numbers (minutes since midnight, days since 1970), do the maths, and turn them back. Wrap clocks with <code>((x % 1440) + 1440) % 1440</code>.</p>
<h3>Text Tricks</h3><p>Split → transform → join. Write the edge cases first: empty text, one character, repeated spaces, upper and lower case.</p>
<h3>Stacks &amp; Queues Plus</h3><p>If a problem says “nearest”, “nested”, “undo” or “cancel out”, try a stack: push what is waiting, pop when it is answered. Both <code>decodeString</code> and <code>asteroidCollision</code> are one pass with one stack.</p>
<h3>Habits that pay off</h3><ol><li>Run the examples by hand before you type.</li><li>Test the smallest and the empty input.</li><li>Solve it in JavaScript, then in Python — the second time you really learn the idea.</li></ol>
` },
{ id: 'plugins-198', cat: 'Plugins', title: '13 new plugins in 19.8', html: `
<p>Open <b>🧩 Plugin Gallery</b> from the command palette (F1 → “Plugins: Browse Gallery”). None of these need files, terminal or network access.</p>
<table><tr><th>Plugin</th><th>What it does</th></tr>
<tr><td>Sort &amp; Clean Lines</td><td>Sort A–Z / Z–A / by length / by number, remove duplicates and blank lines, reverse, shuffle, trim.</td></tr>
<tr><td>Case Converter</td><td>camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, Title Case.</td></tr>
<tr><td>Live Text Stats</td><td>Words, characters and reading time in the status bar; click for top words.</td></tr>
<tr><td>Encode &amp; Decode Tools</td><td>Base64, URL, HTML and hex on the selection.</td></tr>
<tr><td>Number Cruncher</td><td>Sum, average, min, max and median of selected numbers.</td></tr>
<tr><td>Lorem Ipsum Maker</td><td>Placeholder paragraphs, sentences or words.</td></tr>
<tr><td>Color Converter</td><td>#hex ↔ rgb() ↔ hsl() with a swatch.</td></tr>
<tr><td>Timestamp Tools</td><td>Insert dates, ISO times and Unix time; convert Unix time to a date.</td></tr>
<tr><td>Wrap &amp; Unwrap Selection</td><td>Add or remove brackets and quotes around the selection.</td></tr>
<tr><td>Break Reminder</td><td>Gentle reminders to stand, rest your eyes and drink water.</td></tr>
<tr><td>Idea Jar</td><td>Capture quick ideas; stored only on this device.</td></tr>
<tr><td>Line Mover &amp; Duplicator</td><td>Duplicate, delete, move and join lines with shortcuts.</td></tr>
<tr><td>Markdown Table Maker</td><td>Insert a table of any size or align a rough one.</td></tr></table>
<p>Each plugin lists the permissions it needs before you enable it. Open Plugin Settings to change options like the break interval.</p>
` },
{ id: 'tools-198', cat: 'Tools', title: 'Everyday tools: scratchpad, converters, regex, hashes…', html: `
<p>Press <b>F1</b> and type “Tools:” to see them all. They run on your device and need no network.</p>
<ul>
<li><b>Scratchpad</b> — notes that survive restarts.</li>
<li><b>Unit Converter</b> — length, mass, time, data (KB vs KiB!), speed and temperature.</li>
<li><b>Number Base Converter</b> — binary, octal, decimal and hex side by side.</li>
<li><b>Regex Tester</b> — see every match, its position and capture groups as you type.</li>
<li><b>Hash Text</b> — SHA-1, SHA-256 and SHA-512 of any text. Hashes are fingerprints, not encryption; never store passwords with a plain hash.</li>
<li><b>Password Generator</b> — uses your device’s secure random generator.</li>
<li><b>Color Contrast Checker</b> — WCAG ratio for text and background colors, with AA / AAA verdicts.</li>
<li><b>JSON Formatter &amp; Checker</b> — format, minify, sort keys and see the exact error.</li>
<li><b>Countdown Timer</b> — run it again to check the time left or cancel.</li>
<li><b>Command Cheat Sheet</b> — search every command and its shortcut.</li></ul>
` },
{ id: 'goals-198', cat: 'Account', title: 'Study goals, daily progress and reports', html: `
<p>Set a daily goal, watch your progress and review your week — all from the command palette (F1 → “Account:”).</p>
<ul><li><b>Set Daily Study Goal…</b> — minutes per day (default 20). A toast tells you once each day when you reach it.</li>
<li><b>Today’s Progress</b> — minutes, lessons solved today and your streak.</li>
<li><b>Weekly Report</b> — minutes and lessons for each of the last 7 days, your level and your most-practised track.</li>
<li><b>Export Solved Lessons as CSV</b> — a spreadsheet of everything you have solved.</li></ul>
<p>Minutes only count while you are actually active (typing, clicking or scrolling) and the window is visible. The goal and the numbers belong to the active profile’s data on this device; Nova Cloud syncs them if you turn sync on.</p>
<h3>Jump around fast</h3><ul><li><b>Learn: Go to Next Unsolved Lesson</b> picks up where you left off.</li><li><b>Learn: Random Unsolved Lesson</b> (any track, or this track) when you are not sure what to do next.</li></ul>
` },
{ id: 'privacy-198', cat: 'Account', title: 'Where your data lives (and how to remove it)', html: `
<h3>On your device</h3><p>Lessons, progress, notes, profiles, snippets and settings are stored in this app’s local storage. Nothing is uploaded unless you sign in to Nova Cloud. <b>Help: Diagnostics &amp; Storage</b> shows how much space each part uses.</p>
<h3>Nova Cloud (optional)</h3><p>If you create a cloud account, your profile progress is stored on the account server you chose. Tick <b>Encrypt before upload</b> and the server stores only unreadable data. You can sign out at any time, change your password (this signs out other devices), or delete cloud copies from the Cloud tab in Account Center.</p>
<h3>Back up and remove</h3><ul><li><b>Account Center → Backups</b> makes an encrypted backup file you can keep anywhere.</li><li>Deleting a profile removes its data from this device. Use the Cloud tab to remove the cloud copy too.</li><li>To remove everything, uninstall the app and clear its data folder.</li></ul>
<p>No ads, no tracking and no analytics are built in. The error log in Diagnostics stays on your device unless you copy it yourself.</p>
` },
{ id: 'keys-198', cat: 'Tools', title: 'Speed tips: keyboard and command palette', html: `
<ul><li><b>F1</b> opens the command palette: type a few letters of anything (“unsolved”, “sort lines”, “goal”).</li>
<li><b>Help: Command Cheat Sheet</b> lists every command with its shortcut so you can learn the ones you use most.</li>
<li>Plugins can add shortcuts — for example Line Mover uses <b>Ctrl+Alt+Up / Down</b> to move lines and <b>Ctrl+Alt+D</b> to duplicate.</li>
<li>Stuck? <b>Learn: Go to Next Unsolved Lesson</b> never makes you choose.</li>
<li><b>Accessibility: Toggle High Contrast</b> makes focus outlines and small text easier to see.</li></ul>
` }
);
(() => { const order = [...new Set(window.GUIDES.map(g => g.cat))]; window.GUIDES.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); })();
