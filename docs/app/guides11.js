// Planning and design guides (Nova Code Forge 15.0).
window.GUIDES.push(
{ id: 'app-planning', cat: 'Building apps', title: 'Plan an app in ten minutes (the Blueprint)', html: `
<p>Most abandoned apps die from unclear scope, not hard code. Use <b>F1 → “App: Blueprint a New App”</b> to answer four questions and get four files:</p>
<table class="keys"><tr><td><b>SPEC.md</b></td><td>What version 1 must do, what waits for later, and what “done” means.</td></tr><tr><td><b>DATA.md</b></td><td>The things your app stores and the plain functions that change them.</td></tr><tr><td><b>TODO.md</b></td><td>A build order: data functions, tests, simplest screen, saving, shipping.</td></tr><tr><td><b>README.md</b></td><td>The one-sentence pitch and suggested stack.</td></tr></table>
<p>Rule: if an idea is not in the “Must do” list, it goes under “Later”. Finish version 1 first.</p>` },
{ id: 'app-ui-design', cat: 'Building apps', title: 'Make an app look good: tokens, spacing, components', html: `
<p>Good-looking apps use <b>few, consistent choices</b>. Define them once as CSS variables (“design tokens”) and reuse them.</p>
<ul><li><b>Colour:</b> one brand colour with a 50–900 scale, plus greys. The 🎨 <b>Design token generator</b> tool makes it.</li><li><b>Spacing:</b> a small scale (4, 8, 16, 24, 32 px) — never random numbers.</li><li><b>Type:</b> one font family, two or three sizes, generous line height (1.5).</li><li><b>Radius and shadow:</b> pick one of each and use everywhere.</li><li><b>Contrast:</b> text must stay readable; check it with the contrast tool.</li></ul>
<p>For ready-made pieces (navbar, card, form, modal, tabs, toggle…) open <b>F1 → “App: UI Component Gallery”</b>, preview them and insert the HTML + CSS.</p>` },
{ id: 'app-data-design', cat: 'Building apps', title: 'Designing your database tables', html: `
<p>Write each “thing” as a table, each fact as a column, and link tables with ids.</p>
<pre><code>user (id, name, email)
task (id, user_id → user.id, title, done, due)</code></pre>
<ul><li>Every table gets an <code>id INTEGER PRIMARY KEY</code>.</li><li>A column ending in <code>_id</code> points to another table’s id (a foreign key).</li><li>Do not store a list in one column; make another table.</li><li>Store dates as ISO text (<code>2026-12-31</code>) in SQLite.</li></ul>
<p>The 🗄️ <b>Database schema designer</b> tool turns a plain description into SQL, Python dataclasses and JS shapes.</p>` },
);
(() => { const order = [...new Set(window.GUIDES.map(g => g.cat))]; window.GUIDES.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); })();
