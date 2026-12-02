// More guides (Nova Code Forge 7.0): other languages, web internals, security and workflow. Same shape as guides.js.
window.GUIDES.push(
{ id: 'csharp', cat: 'Languages', title: 'C# in one page', html: `
<p>C# runs on .NET (Windows, macOS, Linux). Install the .NET SDK, then <code>dotnet new console -o hello</code>, <code>cd hello</code>, <code>dotnet run</code>.</p>
<pre><code>var names = new List&lt;string&gt; { "Ada", "Linus" };
names.Add("Grace");
foreach (var n in names) Console.WriteLine($"Hi {n}");

int Square(int x) =&gt; x * x;
var evens = Enumerable.Range(1, 10).Where(x =&gt; x % 2 == 0).Select(Square).ToList();   // LINQ

record Point(int X, int Y);                 // immutable data type
class Account {
    public string Owner { get; }
    public decimal Balance { get; private set; }
    public Account(string owner) =&gt; Owner = owner;
    public void Deposit(decimal amt) { if (amt &lt;= 0) throw new ArgumentException("positive"); Balance += amt; }
}
async Task&lt;string&gt; Fetch(HttpClient c) =&gt; await c.GetStringAsync("https://example.com");</code></pre>
<p>Use <code>decimal</code> for money, <code>string?</code> for “may be null”, and <code>using</code> to dispose files and connections. Unity games and many Windows apps use C#.</p>` },
{ id: 'java', cat: 'Languages', title: 'Java in one page', html: `
<pre><code>import java.util.*;

public class Main {
    public static void main(String[] args) {
        List&lt;String&gt; names = new ArrayList&lt;&gt;(List.of("Ada", "Linus"));
        names.add("Grace");
        for (String n : names) System.out.println("Hi " + n);
        Map&lt;String, Integer&gt; ages = new HashMap&lt;&gt;();
        ages.put("Ada", 36);
        int total = names.stream().mapToInt(String::length).sum();   // streams
        System.out.println(total);
    }
}
record Point(int x, int y) {}</code></pre>
<ul><li>Run a single file: <code>java Main.java</code> (Java 11+). Projects use Maven or Gradle.</li><li>Everything lives in classes; types are checked at compile time.</li><li>Compare strings with <code>a.equals(b)</code>, not <code>==</code>.</li><li>Used for Android apps, big back-end systems and Minecraft mods.</li></ul>` },
{ id: 'go', cat: 'Languages', title: 'Go in one page', html: `
<pre><code>package main

import ("fmt"; "errors")

func divide(a, b float64) (float64, error) {
    if b == 0 { return 0, errors.New("divide by zero") }
    return a / b, nil
}

func main() {
    nums := []int{1, 2, 3}
    nums = append(nums, 4)
    ages := map[string]int{"Ada": 36}
    for i, n := range nums { fmt.Println(i, n) }
    if r, err := divide(1, 0); err != nil { fmt.Println("error:", err) } else { fmt.Println(r) }
    done := make(chan string)
    go func() { done &lt;- "work finished" }()   // goroutine
    fmt.Println(&lt;-done, ages["Ada"])
}</code></pre>
<p><code>go run main.go</code> runs it; <code>go mod init name</code> starts a project; <code>gofmt</code> formats it. Go is popular for servers, CLIs and cloud tools (Docker and Kubernetes are written in Go).</p>` },
{ id: 'rust', cat: 'Languages', title: 'Rust in one page', html: `
<pre><code>fn divide(a: f64, b: f64) -&gt; Result&lt;f64, String&gt; {
    if b == 0.0 { Err("divide by zero".into()) } else { Ok(a / b) }
}

fn main() {
    let mut nums = vec![1, 2, 3];        // variables are immutable unless mut
    nums.push(4);
    let total: i32 = nums.iter().sum();
    let name = String::from("Ada");
    let len = length(&amp;name);            // borrow: name is still usable after
    match divide(1.0, 0.0) {
        Ok(v) =&gt; println!("{v}"),
        Err(e) =&gt; println!("error: {e}"),
    }
    println!("{total} {len} {name}");
}
fn length(s: &amp;String) -&gt; usize { s.len() }</code></pre>
<p><code>cargo new app</code>, <code>cargo run</code>. Ownership: each value has one owner; references borrow it. The compiler’s error messages are famously helpful — read them fully.</p>` },
{ id: 'c-lang', cat: 'Languages', title: 'C basics', html: `
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

int sum(const int *a, int n) { int s = 0; for (int i = 0; i &lt; n; i++) s += a[i]; return s; }

int main(void) {
    int nums[] = {1, 2, 3};
    printf("%d\\n", sum(nums, 3));
    int *heap = malloc(10 * sizeof *heap);    // ask for memory
    if (!heap) return 1;
    heap[0] = 42;
    free(heap);                               // and give it back
    return 0;
}</code></pre>
<p>Compile with <code>gcc main.c -o main</code> (or <code>clang</code>), run <code>./main</code>. C has no bounds checking and no garbage collector: it is fast and close to the hardware, and teaches how memory really works. Operating systems, Python itself and most embedded devices are written in C.</p>` },
{ id: 'node-io', cat: 'Tools', title: 'Node.js: files, HTTP and npm scripts', html: `
<pre><code>// files
import { readFile, writeFile } from "node:fs/promises";
const text = await readFile("data.txt", "utf8");
await writeFile("out.txt", text.toUpperCase());

// a tiny web server
import { createServer } from "node:http";
createServer((req, res) =&gt; {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ path: req.url, time: Date.now() }));
}).listen(3000, () =&gt; console.log("http://localhost:3000"));

// read command-line args and env vars
const [, , name = "world"] = process.argv;
console.log(\`Hello \${name}\`, process.env.HOME ?? process.env.USERPROFILE);</code></pre>
<p>Use <code>"type": "module"</code> in package.json for <code>import</code> syntax. Put commands in <code>"scripts"</code> and run them with <code>npm run name</code> (or Ctrl+Shift+B here).</p>` },
{ id: 'sql-joins', cat: 'Reference', title: 'SQL joins explained', html: `
<table class="keys"><tr><td>INNER JOIN</td><td>only rows that match in both tables</td></tr><tr><td>LEFT JOIN</td><td>every row from the left table; NULLs where the right has no match</td></tr><tr><td>RIGHT JOIN</td><td>the mirror of LEFT</td></tr><tr><td>FULL OUTER JOIN</td><td>everything from both sides</td></tr><tr><td>CROSS JOIN</td><td>every combination (rows × rows)</td></tr></table>
<pre><code>-- customers with their orders (customers with no orders still appear)
SELECT c.name, o.id AS order_id, o.total
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
ORDER BY c.name;

-- customers who have never ordered
SELECT c.name FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;

-- total spent per customer
SELECT c.name, COUNT(o.id) AS orders, COALESCE(SUM(o.total), 0) AS spent
FROM customers c LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id ORDER BY spent DESC;</code></pre>
<p>Try these in 🗃️ <b>Open SQLite Database</b>. Put filters on the right table in the ON clause if you want to keep unmatched left rows.</p>` },
{ id: 'owasp', cat: 'Craft', title: 'Web security: the top risks', html: `
<ol><li><b>Broken access control</b> — always check on the server that this user may see/change this record.</li>
<li><b>Injection</b> (SQL, shell, HTML) — parameterised queries; never build commands from user text; escape output.</li>
<li><b>Weak authentication</b> — hash passwords with bcrypt/Argon2, rate-limit logins, offer 2FA.</li>
<li><b>Secrets in code</b> — use environment variables or a secret manager; add <code>.env</code> to .gitignore.</li>
<li><b>Outdated dependencies</b> — <code>npm audit</code>, <code>pip-audit</code>, update regularly.</li>
<li><b>Misconfiguration</b> — no debug mode or default passwords in production; send security headers.</li>
<li><b>Cross-site scripting</b> — use <code>textContent</code>, template auto-escaping, a Content-Security-Policy.</li>
<li><b>SSRF</b> — don’t fetch arbitrary URLs a user gives your server.</li>
<li><b>Logging</b> — log logins and failures, never passwords or tokens.</li></ol>
<p>Rule of thumb: <b>all input is hostile until validated</b>.</p>` },
{ id: 'git-flow', cat: 'Tools', title: 'Git workflows for teams', html: `
<ol><li><code>git switch -c feature/login</code> — one branch per change.</li>
<li>Commit small, clear steps: <code>git commit -m "Add login form validation"</code>.</li>
<li><code>git push -u origin feature/login</code>, open a pull request, ask for review.</li>
<li>Keep it current: <code>git fetch</code> then <code>git rebase origin/main</code> (or merge main in).</li>
<li>Merge when CI is green and review is approved; delete the branch.</li></ol>
<table class="keys"><tr><td>git log --oneline --graph</td><td>see history as a tree</td></tr><tr><td>git restore file</td><td>discard local changes to a file</td></tr><tr><td>git commit --amend</td><td>fix the last commit (before pushing)</td></tr><tr><td>git revert &lt;sha&gt;</td><td>undo a pushed commit safely</td></tr><tr><td>git cherry-pick &lt;sha&gt;</td><td>copy one commit onto this branch</td></tr><tr><td>git bisect</td><td>find which commit introduced a bug</td></tr></table>
<p>Good commit messages say <i>what</i> and <i>why</i>, in the imperative: “Fix crash when cart is empty”.</p>` },
{ id: 'unicode', cat: 'Computer science', title: 'Text encoding & Unicode', html: `
<ul><li><b>Unicode</b> gives every character a number (code point): A = U+0041, é = U+00E9, 😀 = U+1F600.</li>
<li><b>UTF-8</b> stores code points in 1–4 bytes; ASCII stays 1 byte. Use UTF-8 everywhere.</li>
<li>JavaScript strings are UTF-16: <code>"😀".length === 2</code>. Use <code>[...s].length</code> to count characters.</li>
<li>Python 3 strings are Unicode; bytes are separate: <code>"é".encode("utf-8") == b"\\xc3\\xa9"</code>.</li>
<li>The same-looking text can differ: “é” can be one code point or e + accent. Normalise: <code>s.normalize("NFC")</code> / <code>unicodedata.normalize("NFC", s)</code>.</li>
<li>Garbled text like “Ã©” means UTF-8 bytes were read as Latin-1 — open the file with the right encoding.</li></ul>
<p>Inspect odd characters with 🧰 <b>Character inspector</b>.</p>` },
{ id: 'internet', cat: 'Web', title: 'How the internet works', html: `
<ol><li>You type <code>example.com</code>. <b>DNS</b> turns the name into an IP address.</li>
<li>Your computer opens a <b>TCP</b> connection to that IP on port 443 and does a <b>TLS</b> handshake (the padlock: encryption + certificate check).</li>
<li>The browser sends an <b>HTTP request</b> (<code>GET /</code> with headers and cookies).</li>
<li>The server (maybe behind a CDN and load balancer) runs code, queries a database, and sends an <b>HTTP response</b> with a status code and body.</li>
<li>The browser parses HTML, fetches CSS/JS/images (more requests), builds the DOM, runs JavaScript and paints pixels.</li></ol>
<p>Data travels in <b>packets</b> through many routers; protocols are layered: physical → IP (addressing) → TCP/UDP (delivery) → TLS (security) → HTTP (meaning). Explore with 🌐 HTTP Client and the 🌐 IP subnet calculator.</p>` },
{ id: 'a11y-checklist', cat: 'Web', title: 'Accessibility checklist', html: `
<ul><li>☐ Every image has meaningful <code>alt</code> text (or <code>alt=""</code> if decorative).</li>
<li>☐ Text contrast ≥ 4.5:1 (check with 🧰 Contrast checker).</li>
<li>☐ Everything works with the keyboard; focus is always visible.</li>
<li>☐ Use real elements: <code>&lt;button&gt;</code>, <code>&lt;a href&gt;</code>, <code>&lt;label for&gt;</code>, headings in order.</li>
<li>☐ Form errors are announced in text, not just colour.</li>
<li>☐ Page has a <code>lang</code> attribute and a descriptive <code>&lt;title&gt;</code>.</li>
<li>☐ Respect <code>prefers-reduced-motion</code>; no flashing content.</li>
<li>☐ Touch targets at least 44×44 px.</li>
<li>☐ Test with a screen reader (NVDA on Windows, VoiceOver on Mac) at least once.</li></ul>` },
{ id: 'cross-platform', cat: 'Start here', title: 'Nova Code Forge on Windows, macOS and Linux', html: `
<ul><li><b>Shortcuts:</b> on a Mac, Cmd works wherever this app says Ctrl.</li>
<li><b>Terminal:</b> PowerShell on Windows; your login shell (zsh or bash) on macOS and Linux.</li>
<li><b>Python:</b> found automatically — <code>py -3</code> on Windows, <code>python3</code> elsewhere. Change it in ⚙️ Settings → Run & terminal → Python command.</li>
<li><b>Install Python:</b> Windows: python.org (tick “Add to PATH”). macOS: python.org or <code>brew install python</code>. Linux: <code>sudo apt install python3</code> (or your distro’s package manager).</li>
<li><b>Install Node.js</b> (only needed to run .js files outside lessons): nodejs.org.</li>
<li><b>macOS first launch:</b> the app is not notarised, so right-click → Open the first time.</li>
<li><b>Linux AppImage:</b> <code>chmod +x Forge*.AppImage</code>, then run it.</li></ul>` },
);
(() => { const order = [...new Set(window.GUIDES.map(g => g.cat))]; window.GUIDES.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); })();
