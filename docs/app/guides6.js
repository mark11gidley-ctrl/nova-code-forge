// More guides (Nova Code Forge 10.0). Same shape as guides.js.
window.GUIDES.push(
{ id: 'cors', cat: 'Web', title: 'CORS explained', html: `
<p>Browsers block a page on <code>https://a.com</code> from reading responses of <code>https://b.com</code> unless <b>b.com</b> opts in. That opt-in is <b>CORS</b> (Cross-Origin Resource Sharing). The server sends headers; the browser enforces them.</p>
<pre><code>Access-Control-Allow-Origin: https://a.com      (or * for public APIs)
Access-Control-Allow-Methods: GET, POST, PUT
Access-Control-Allow-Headers: Content-Type, Authorization</code></pre>
<ul><li><b>“CORS error” in the console</b> = the <i>server</i> didn’t allow your origin. You can’t fix it from the front end — change the server, or call the API from your own back end.</li><li><b>Preflight:</b> for non-simple requests (JSON POST, custom headers) the browser first sends an <code>OPTIONS</code> request. The server must answer it with the headers above.</li><li><b>Credentials</b> (cookies) need <code>Access-Control-Allow-Credentials: true</code> and a specific origin, not <code>*</code>.</li><li>Curl, Python and Node are <i>not</i> subject to CORS — only browsers are.</li></ul>
<p>The desktop app’s 🌐 HTTP client isn’t bound by CORS; the browser extension is.</p>` },
{ id: 'git-conflicts', cat: 'Tools', title: 'Resolving Git merge conflicts', html: `
<ol><li><code>git merge other</code> (or <code>git pull</code>) stops with “CONFLICT”. Run <code>git status</code> to see the files.</li>
<li>Open each file. Conflicts look like:<pre><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD
your version
=======
their version
&gt;&gt;&gt;&gt;&gt;&gt;&gt; other</code></pre></li>
<li>Edit to the final text you want and <b>delete the three marker lines</b>.</li>
<li><code>git add file</code> for each, then <code>git commit</code> (or <code>git merge --continue</code>).</li></ol>
<p>Changed your mind? <code>git merge --abort</code> returns to before the merge. To keep one whole side: <code>git checkout --ours file</code> / <code>--theirs file</code>. Avoid conflicts by pulling often and keeping branches short-lived.</p>` },
{ id: 'css-selectors', cat: 'Reference', title: 'CSS selectors cheat sheet', html: `
<table class="keys">
<tr><td><code>p</code> · <code>.card</code> · <code>#main</code></td><td>tag · class · id</td></tr><tr><td><code>a, b</code></td><td>either</td></tr><tr><td><code>.card p</code></td><td>p anywhere inside .card</td></tr><tr><td><code>.card &gt; p</code></td><td>p directly inside .card</td></tr><tr><td><code>h1 + p</code></td><td>p right after an h1</td></tr><tr><td><code>h1 ~ p</code></td><td>any p after an h1 (same parent)</td></tr><tr><td><code>[type="text"]</code> · <code>[href^="https"]</code></td><td>attribute equals · starts with</td></tr><tr><td><code>:hover</code> <code>:focus</code> <code>:disabled</code></td><td>states</td></tr><tr><td><code>:first-child</code> <code>:nth-child(2n)</code></td><td>position</td></tr><tr><td><code>:not(.x)</code> · <code>:is(h1, h2)</code> · <code>:has(img)</code></td><td>logic; parent selector</td></tr><tr><td><code>::before</code> <code>::after</code> <code>::placeholder</code></td><td>pseudo-elements</td></tr></table>
<p><b>Specificity</b> (low → high): tag &lt; class / attribute / pseudo-class &lt; id &lt; inline style. Equal specificity: the later rule wins. Avoid <code>!important</code>.</p>` },
{ id: 'dom-events', cat: 'Web', title: 'DOM events you will use', html: `
<pre><code>button.addEventListener("click", e =&gt; console.log(e.target));
input.addEventListener("input", e =&gt; console.log(e.target.value));      // every keystroke
form.addEventListener("submit", e =&gt; { e.preventDefault(); /* handle it */ });
document.addEventListener("keydown", e =&gt; { if (e.key === "Escape") close(); });
window.addEventListener("resize", () =&gt; layout());
document.addEventListener("DOMContentLoaded", start);

// event delegation: one listener for many items
list.addEventListener("click", e =&gt; { const li = e.target.closest("li"); if (li) select(li); });</code></pre>
<ul><li><code>e.preventDefault()</code> stops the browser’s default action (following a link, submitting a form).</li><li><code>e.stopPropagation()</code> stops the event bubbling up to parents.</li><li>Remove listeners you add to long-lived objects, or they leak.</li><li>Learn the <code>key</code> names with 🧰 <b>Keyboard event inspector</b>.</li></ul>` },
{ id: 'py-classes', cat: 'Languages', title: 'Python classes in practice', html: `
<pre><code>from dataclasses import dataclass

class Account:
    interest = 0.02                       # class attribute: shared
    def __init__(self, owner, balance=0): # runs when you call Account(...)
        self.owner, self._balance = owner, balance
    @property
    def balance(self): return self._balance
    def deposit(self, amt):
        if amt &lt;= 0: raise ValueError("positive only")
        self._balance += amt
    def __repr__(self): return f"Account({self.owner!r}, {self._balance})"
    def __eq__(self, other): return self.owner == other.owner

class Savings(Account):                   # inheritance
    def add_interest(self): self.deposit(self._balance * self.interest)

@dataclass
class Point:                              # generates __init__, __repr__, __eq__
    x: float
    y: float = 0.0</code></pre>
<p>Dunder methods (<code>__len__</code>, <code>__iter__</code>, <code>__add__</code>…) make your objects behave like built-ins. Prefer composition (an object <i>holding</i> another) over deep inheritance.</p>` },
{ id: 'debug-checklist', cat: 'Craft', title: 'Debugging checklist', html: `
<ol><li><b>Read the error</b> from the first line: the type, the message, and the first line of <i>your</i> code in the stack trace.</li>
<li><b>Reproduce it</b> with the smallest input that fails.</li>
<li><b>Print or step:</b> <code>console.log</code> / <code>print</code> the values, or use the 🐞 debugger (F9 breakpoint, F10 step).</li>
<li><b>Check assumptions:</b> is the variable the type you think? Is the list empty? Is it off by one (<code>&lt;</code> vs <code>&lt;=</code>)?</li>
<li><b>Bisect:</b> comment out half the code; which half still fails?</li>
<li><b>Explain it aloud</b> line by line (rubber duck) — or use <b>Explain My Code</b>.</li>
<li><b>Fix one thing at a time</b>, re-run, and add a test so it can’t return.</li></ol>
<p>Still stuck? Search the exact error text in quotes, and take a short break — fresh eyes find typos fast.</p>` },
);
(() => { const order = [...new Set(window.GUIDES.map(g => g.cat))]; window.GUIDES.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); })();
