// App-building guides (Nova Code Forge 14.0). Same shape as guides.js.
window.GUIDES.push(
{ id: 'app-architecture', cat: 'Building apps', title: 'How an app is put together', html: `
<p>Almost every app has the same three layers. Keeping them apart is the single best habit for building apps that stay easy to change.</p>
<table class="keys"><tr><td><b>Interface</b></td><td>What the user sees and clicks (HTML, a terminal menu, a mobile screen). It should do almost no thinking.</td></tr>
<tr><td><b>Logic</b></td><td>The rules: “a note needs a title”, “a snake cannot reverse”. Pure functions that take data in and return data out. <b>This is the part you test.</b></td></tr>
<tr><td><b>Data</b></td><td>Where things are stored: memory, a file, <code>localStorage</code>, SQLite, a server database.</td></tr></table>
<h3>Rules of thumb</h3><ul><li><b>Start with the data:</b> what are the things in your app and what fields do they have? A <code>Note</code> has an id, a title and a body.</li><li><b>Make logic functions pure</b> (no clicking, no files inside them). See the Snake starter: <code>logic.js</code> is tested, <code>game.js</code> only draws.</li><li><b>One source of truth:</b> keep state in one place and redraw from it, instead of editing the page by hand in ten places.</li><li><b>Build the smallest working version first,</b> then add one feature at a time and run your tests after each.</li></ul>
<p>Try it: <b>Ctrl+Alt+B → “Snake game with testable logic”</b> or <b>“Component app with a state store”</b>.</p>` },
{ id: 'app-state', cat: 'Building apps', title: 'State: keeping track of what the app knows', html: `
<p><b>State</b> is everything your app remembers right now: the list of to-dos, which tab is open, whether the user is logged in.</p>
<h3>The pattern behind React, Redux and Vue</h3><pre><code>state = reducer(state, action)   // a pure function: old state + what happened = new state
render(state)                     // the screen is a function of the state</code></pre>
<p>Never change the old state; make a <b>new</b> object: <code>{ ...state, todos: [...state.todos, newTodo] }</code>. Then every change is easy to log, undo and test.</p>
<h3>Where to keep it</h3><table class="keys"><tr><td>Only while the page is open</td><td>a variable</td></tr><tr><td>Survives reloads, one device</td><td><code>localStorage</code> / a file</td></tr><tr><td>Shared between devices or users</td><td>a server database</td></tr></table>
<p><b>Do not store</b> what you can calculate: keep the list of items, compute the “3 left” count when you draw. See the <b>Component app</b> starter (<code>store.js</code>, <code>main.js</code>).</p>` },
{ id: 'app-database', cat: 'Building apps', title: 'Databases for app builders', html: `
<p>A file or <code>localStorage</code> is fine for small apps. When you need searching, many users or safe updates, use a <b>database</b>.</p>
<table class="keys"><tr><td><b>SQLite</b></td><td>A whole database in one file, built into Python and available for Node. Perfect for learning, desktop apps and small sites.</td></tr>
<tr><td><b>PostgreSQL / MySQL</b></td><td>A database server for real websites with many users.</td></tr>
<tr><td><b>Document stores</b></td><td>(MongoDB, Firestore) store JSON-like documents; handy when your data has no fixed shape.</td></tr></table>
<h3>The four things you do</h3><pre><code>INSERT INTO notes (title, body) VALUES (?, ?);
SELECT * FROM notes WHERE title LIKE ?;
UPDATE notes SET title = ? WHERE id = ?;
DELETE FROM notes WHERE id = ?;</code></pre>
<p><b>Always use <code>?</code> placeholders</b>, never glue user text into the SQL string: that is how SQL injection happens. Give every table an <code>id INTEGER PRIMARY KEY</code>. Starter: <b>Python + SQLite notes app</b> (it tests an injection attempt).</p>` },
{ id: 'app-auth', cat: 'Building apps', title: 'Logins and passwords: the safe basics', html: `
<p><b>The best advice: do not build your own login system for a real product.</b> Use a provider (Google/GitHub sign-in, Auth0, Firebase Auth, Supabase) or your framework’s built-in auth. If you are learning, understand the ideas:</p>
<ul><li><b>Never store passwords.</b> Store a <b>slow salted hash</b> (bcrypt, scrypt or argon2). SHA-256 alone is too fast and unsalted hashes are easy to crack.</li><li><b>Sessions:</b> after login the server gives the browser a random id in a cookie (<code>HttpOnly; Secure; SameSite=Lax</code>) and remembers who it belongs to.</li><li><b>Tokens (JWT):</b> a signed note saying who you are. Keep them short-lived; anyone with the token can act as you, so protect it like a password.</li><li><b>Authorization is separate:</b> after “who are you?” always ask “are you allowed to do this to <i>this</i> record?” on the server.</li><li><b>Always use HTTPS.</b> Rate-limit login attempts. Say “wrong email or password”, not which one was wrong.</li></ul>
<p>See also the guides “Security basics every coder needs” and “Web security: the top risks”, and the 🔐 hash and JWT tools.</p>` },
{ id: 'app-config-secrets', cat: 'Building apps', title: 'Settings and secrets (.env)', html: `
<p>Anything that changes between your laptop and the real server — ports, database addresses, API keys — belongs in <b>environment variables</b>, not in your code.</p>
<pre><code># .env  (never commit this file)
PORT=3000
API_KEY=sk-live-abc123

// Node:                     // Python:
const port = process.env.PORT || 3000;    port = int(os.environ.get("PORT", 8000))</code></pre>
<ul><li>Commit <code>.env.example</code> with fake values so others know what to set. Add <code>.env</code> to <code>.gitignore</code> (📁 <b>Add a project file</b> does both).</li><li><b>If you ever commit a key, treat it as stolen:</b> revoke it and make a new one. Deleting the file does not remove it from Git history.</li><li>Keys for browser code are visible to everyone who opens the page — put real secrets on a server only.</li></ul>` },
{ id: 'app-ship', cat: 'Building apps', title: 'Ship your app: from folder to the world', html: `
<ol><li><b>Run the 🩺 Project health check</b> (F1 → “App: Project Health Check”) and the 🚀 <b>Ship checklist</b>.</li><li><b>Put it on GitHub:</b> <code>git init</code>, commit, create a repository, <code>git push</code>.</li><li><b>Pick where it lives:</b></li></ol>
<table class="keys"><tr><td>Static site (HTML/CSS/JS, no server)</td><td>GitHub Pages, Netlify, Cloudflare Pages — free tiers, deploy from a push.</td></tr>
<tr><td>API or server app</td><td>Render, Railway, Fly.io, a small VPS — or a container (see the Docker guide and the Dockerfile starter).</td></tr>
<tr><td>Desktop app</td><td>electron-builder makes installers; share them as GitHub Release files.</td></tr>
<tr><td>Browser extension</td><td>Chrome Web Store / Edge Add-ons (a one-time developer fee, a privacy policy, screenshots).</td></tr>
<tr><td>Mobile</td><td>Make it a PWA first (installable from the browser), then wrap it with Capacitor if you need the app stores.</td></tr></table>
<p>After launch: watch the logs, fix the first reported bug fast, and keep a short changelog.</p>` },
{ id: 'app-testing-apps', cat: 'Building apps', title: 'Testing an app: what to test first', html: `
<p>You do not need 100% coverage. Test the things that would hurt most if they broke.</p>
<ol><li><b>Logic functions</b> (cheap, fast, valuable): rules, calculations, parsing. Every starter with a <code>test</code> file shows this.</li><li><b>The API:</b> start the server on a free port in the test, make real requests, check status codes and JSON (see the Node and Python API starters). Always test the <b>error</b> cases: empty input, missing record, bad JSON.</li><li><b>The data layer</b> with an in-memory database (<code>:memory:</code> in SQLite).</li><li><b>A few end-to-end checks</b> of the whole flow, by hand or with a browser-test tool (Playwright).</li></ol>
<p>Write the test <b>first</b> when fixing a bug: make it fail, fix the code, watch it pass; the bug can never quietly return.</p>` },
{ id: 'app-mobile-pwa', cat: 'Building apps', title: 'Phone apps: PWAs and the next steps', html: `
<p>A <b>Progressive Web App</b> is a website that can be installed to the home screen, works offline and opens full-screen. It is the quickest way to get an app on a phone using only HTML, CSS and JavaScript.</p>
<ul><li><b>manifest.webmanifest:</b> name, colours, icons, <code>display: "standalone"</code>.</li><li><b>Service worker:</b> a script that caches your files so the app opens offline.</li><li><b>HTTPS</b> (or localhost while developing) and a responsive layout (<code>&lt;meta name="viewport"&gt;</code>, flexible widths).</li></ul>
<p>Starter: <b>Ctrl+Alt+B → “Installable web app (PWA)”</b>. Nova Code Forge’s own web version is built this way.</p>
<h3>When a PWA is not enough</h3><table class="keys"><tr><td>Need app-store presence or device features</td><td>Wrap the web app with <b>Capacitor</b>.</td></tr><tr><td>Want truly native feel</td><td>React Native, Flutter, Kotlin (Android) or Swift (iOS).</td></tr></table>` },
);
(() => { const order = [...new Set(window.GUIDES.map(g => g.cat))]; window.GUIDES.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); })();
