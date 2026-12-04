/* ===================== Web and Security Labs (Nova Code Forge 22.0) =====================
   Hands-on, defensive labs: parsing, escaping, safe redirects, parameterised queries, tokens, networks, data shaping. JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const W = o => F(Object.assign({ track: 'Web and Security Labs', pre: 'ws-' }, o));

  W({ title: 'Parse a query string', js: 'parseQuery', py: 'parse_query', params: 'qs',
    idea: 'The part of a URL after <code>?</code> carries data: <code>name=Ann&amp;age=30</code>. Split on <code>&amp;</code>, then split each piece at the <i>first</i> <code>=</code>. Values are <b>percent-encoded</b>: a space is <code>+</code> (in forms) or <code>%20</code>, and <code>%21</code> is “!”. Decode them after splitting, or an encoded <code>%26</code> (an ampersand inside a value) would break the split. If a name repeats (<code>t=a&amp;t=b</code>) collect the values in a list. Never trust decoded input: it is attacker-controlled.',
    ex: '"q=hello+world%21" → { q: "hello world!" }',
    warn: 'Split first, decode second. A key with no <code>=</code> has an empty value.',
    key: 'Split on &amp; and the first =, then percent-decode.',
    task: 'return an object/dict of the decoded pairs. A repeated name becomes a list of its values in order. An empty string gives an empty object.',
    t: [['a=1&b=2', { a: '1', b: '2' }], ['q=hello+world%21', { q: 'hello world!' }], ['t=a&t=b&t=c', { t: ['a', 'b', 'c'] }], ['flag', { flag: '' }], ['', {}], ['x=1%262&y=3', { x: '1&2', y: '3' }]],
    jsSol: `const out = {};
if (!qs) return out;
for (const part of qs.split('&')) {
  const i = part.indexOf('=');
  const k = decodeURIComponent((i < 0 ? part : part.slice(0, i)).replace(/\\+/g, ' '));
  const v = i < 0 ? '' : decodeURIComponent(part.slice(i + 1).replace(/\\+/g, ' '));
  if (k in out) out[k] = [].concat(out[k], v); else out[k] = v;
}
return out;`,
    pySol: `from urllib.parse import unquote_plus
out = {}
if not qs:
    return out
for part in qs.split("&"):
    k, _, v = part.partition("=")
    k, v = unquote_plus(k), unquote_plus(v)
    if k in out:
        out[k] = out[k] + [v] if isinstance(out[k], list) else [out[k], v]
    else:
        out[k] = v
return out`,
    hint: 'For each piece split at the first "="; replace "+" with a space and percent-decode both parts; turn repeated keys into lists.' });

  W({ title: 'Escape HTML (stop XSS)', js: 'escapeHtml', py: 'escape_html', params: 's',
    idea: '<b>Cross-site scripting (XSS)</b> happens when user text is inserted into a page as HTML: a comment like <code>&lt;script&gt;steal()&lt;/script&gt;</code> would run in other visitors’ browsers. The defence is to <b>escape</b> the five special characters so the browser shows them instead of obeying them: <code>&amp;</code> → <code>&amp;amp;</code>, <code>&lt;</code> → <code>&amp;lt;</code>, <code>&gt;</code> → <code>&amp;gt;</code>, <code>"</code> → <code>&amp;quot;</code>, <code>\'</code> → <code>&amp;#39;</code>. Escape the ampersand <b>first</b>, or you would double-escape the others. Better still: use <code>textContent</code> or a template engine that escapes by default.',
    ex: '&lt;b&gt; → &amp;lt;b&amp;gt;',
    warn: 'Order matters: replace & before the others.',
    key: 'Escape & first, then &lt; &gt; " \'.',
    task: 'return s with those five characters escaped.',
    t: [['<script>alert("x")</script>', '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;'], ['Tom & Jerry', 'Tom &amp; Jerry'], ["it's", 'it&#39;s'], ['', ''], ['&lt;', '&amp;lt;']],
    jsSol: `return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');`,
    pySol: `return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;").replace("'", "&#39;")`,
    hint: 'Chain replace calls, starting with "&". Each replacement string begins with "&".' });

  W({ title: 'Safe redirect check', js: 'isSafeRedirect', py: 'is_safe_redirect', params: 'url',
    idea: 'After login many sites redirect to a <code>?next=</code> address. If you redirect to whatever is supplied, attackers send victims a real login link that bounces them to a look-alike site: an <b>open redirect</b>. The safe rule: allow only <i>paths on your own site</i>. A path starts with a single <code>/</code>. Watch the tricks: <code>//evil.com</code> is a scheme-relative URL to another host, and <code>/\\evil.com</code> is read as <code>//evil.com</code> by many browsers. Absolute URLs and anything not starting with <code>/</code> are rejected.',
    ex: '"/home" is safe; "//evil.com" and "https://evil.com" are not',
    warn: 'Reject a second slash <i>and</i> a backslash after the first slash.',
    key: 'Only a single leading slash, nothing that can name a host.',
    task: 'return true only for same-site paths: the text starts with "/" and the next character is not "/" or "\\".',
    t: [['/home', true], ['//evil.com', false], ['https://x.com', false], ['/\\evil.com', false], ['home', false], ['/a/b?x=1', true], ['/', true], ['', false]],
    jsSol: `if (url.length === 0 || url[0] !== '/') return false;
if (url.length > 1 && (url[1] === '/' || url[1] === '\\\\')) return false;
return true;`,
    pySol: `if len(url) == 0 or url[0] != "/":
    return False
if len(url) > 1 and url[1] in ("/", "\\\\"):
    return False
return True`,
    hint: 'False unless it starts with "/". If there is a second character, it must not be "/" or a backslash.' });

  W({ title: 'Password policy check', js: 'passwordProblems', py: 'password_problems', params: 'pw',
    idea: 'A sign-up form should tell users <i>what</i> is missing, not just “invalid”. Current guidance (NIST) favours <b>length</b> over strange rules: at least 12 characters, allow long passphrases, and block known-leaked passwords. This lab checks a simple, explainable policy and returns a list of problems in a fixed order, so the interface can display them. Remember: the policy runs on the server too, and passwords are never stored as text, only as a slow salted hash.',
    ex: '"abc" → too short, no digit, no uppercase letter, no symbol',
    warn: 'Return an empty list for a good password, so callers can test <code>problems.length === 0</code>.',
    key: 'Check each rule, collect messages in order.',
    task: 'return the list of problems, in this order: "too short" (fewer than 12 characters), "needs a digit", "needs an uppercase letter", "needs a lowercase letter", "needs a symbol" (any character that is not a letter or digit).',
    t: [['abc', ['too short', 'needs a digit', 'needs an uppercase letter', 'needs a symbol']], ['Correct-Horse-9', []], ['alllowercase1!', ['needs an uppercase letter']], ['', ['too short', 'needs a digit', 'needs an uppercase letter', 'needs a lowercase letter', 'needs a symbol']], ['ABCDEFGHIJKL1!', ['needs a lowercase letter']]],
    jsSol: `const out = [];
if (pw.length < 12) out.push('too short');
if (!/[0-9]/.test(pw)) out.push('needs a digit');
if (!/[A-Z]/.test(pw)) out.push('needs an uppercase letter');
if (!/[a-z]/.test(pw)) out.push('needs a lowercase letter');
if (!/[^A-Za-z0-9]/.test(pw)) out.push('needs a symbol');
return out;`,
    pySol: `import re
out = []
if len(pw) < 12:
    out.append("too short")
if not re.search(r"[0-9]", pw):
    out.append("needs a digit")
if not re.search(r"[A-Z]", pw):
    out.append("needs an uppercase letter")
if not re.search(r"[a-z]", pw):
    out.append("needs a lowercase letter")
if not re.search(r"[^A-Za-z0-9]", pw):
    out.append("needs a symbol")
return out`,
    hint: 'Test each rule in order and push its message when it fails. Use character-class patterns for digit, upper, lower and symbol.' });

  W({ title: 'Parameterised queries (stop SQL injection)', js: 'buildSelect', py: 'build_select', params: 'table, filters',
    idea: '<b>SQL injection</b> happens when user input is pasted into SQL text: <code>"... WHERE name = \'" + name + "\'"</code> lets an attacker send <code>x\' OR \'1\'=\'1</code> and read everything. The fix is a <b>parameterised query</b>: the SQL text contains only placeholders (<code>?</code>) and the values travel separately, so the database never treats data as code. Build the placeholders from your own fixed list of column names (never from user text) and return the SQL and the values as two separate things.',
    ex: 'filters { name: "Ann", age: 30 } → "SELECT * FROM users WHERE age = ? AND name = ?" with values [30, "Ann"]',
    warn: 'Values go in the parameter list, never into the SQL string. Table and column names cannot be parameters: only allow names you control.',
    key: 'Placeholders in the text, data in a separate list.',
    task: 'return [sql, params]. Use the filter names in alphabetical order, joined with AND, each as <code>name = ?</code>. With no filters the SQL has no WHERE part: "SELECT * FROM " + table.',
    t: [['users', { name: 'Ann', age: 30 }, ['SELECT * FROM users WHERE age = ? AND name = ?', [30, 'Ann']]], ['logs', {}, ['SELECT * FROM logs', []]], ['t', { id: 7 }, ['SELECT * FROM t WHERE id = ?', [7]]]],
    jsSol: `const keys = Object.keys(filters).sort();
if (!keys.length) return ['SELECT * FROM ' + table, []];
return ['SELECT * FROM ' + table + ' WHERE ' + keys.map(k => k + ' = ?').join(' AND '), keys.map(k => filters[k])];`,
    pySol: `keys = sorted(filters)
if not keys:
    return ["SELECT * FROM " + table, []]
return ["SELECT * FROM " + table + " WHERE " + " AND ".join(k + " = ?" for k in keys), [filters[k] for k in keys]]`,
    hint: 'Sort the keys. No keys → plain SELECT and []. Otherwise join "key = ?" with AND and return the values in the same key order.' });

  W({ title: 'Constant-time comparison', js: 'safeEqual', py: 'safe_equal', params: 'a, b',
    idea: 'A normal string comparison stops at the first difference, so it answers faster when the first letters match. An attacker who can time thousands of guesses can recover a secret token <b>letter by letter</b> (a <i>timing attack</i>). A <b>constant-time</b> comparison always looks at every position: combine the differences with XOR/OR and decide only at the end. Use it for tokens, signatures and password hashes (real code: <code>crypto.timingSafeEqual</code> in Node, <code>hmac.compare_digest</code> in Python).',
    ex: '"abc" vs "abd": the loop still visits all three positions before answering false',
    warn: 'No <code>return</code> inside the loop: that is exactly the early exit you are removing.',
    key: 'Accumulate differences, answer at the end.',
    task: 'return true if the strings are equal. Do not return early: loop over the longer length and OR together the differences (including the length difference).',
    t: [['abc', 'abc', true], ['abc', 'abd', false], ['abc', 'ab', false], ['', '', true], ['secret', 'Secret', false]],
    jsSol: `let diff = a.length ^ b.length;
const n = Math.max(a.length, b.length);
for (let i = 0; i < n; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
return diff === 0;`,
    pySol: `diff = len(a) ^ len(b)
n = max(len(a), len(b))
for i in range(n):
    x = ord(a[i]) if i < len(a) else 0
    y = ord(b[i]) if i < len(b) else 0
    diff |= x ^ y
return diff == 0`,
    hint: 'diff starts as the XOR of the lengths; for every index OR in the XOR of the two character codes (0 when missing). Equal only if diff is 0.' });

  W({ title: 'Read a JWT payload', js: 'decodeJwtPayload', py: 'decode_jwt_payload', params: 'token',
    idea: 'A JSON Web Token has three parts joined by dots: <code>header.payload.signature</code>. Header and payload are <b>Base64URL</b>-encoded JSON (like Base64 but with <code>-</code> and <code>_</code> instead of <code>+</code> and <code>/</code>, and no <code>=</code> padding). Decoding the payload needs no key: <b>anyone can read it</b>, so never put secrets inside. What the key adds is the <i>signature</i> that proves nobody changed it, and a server must <b>verify</b> that signature (and the expiry) before trusting any claim. This lab only decodes, which is what front-end code does to show a user name.',
    ex: 'payload "eyJzdWIiOiI0MiJ9" → {"sub":"42"}',
    warn: 'Decoding is not verifying. Convert - and _ back, and re-add the padding before decoding.',
    key: 'Base64URL decode the middle part, then parse JSON.',
    task: 'return the payload (second part) of the token as an object. Decode the Base64URL text yourself or with a library; the payload is ASCII JSON.',
    t: [['eyJhbGciOiJub25lIn0.eyJzdWIiOiI0MiJ9.sig', { sub: '42' }], ['h.eyJhIjoxLCJiIjpbMSwyXX0.s', { a: 1, b: [1, 2] }]],
    jsSol: `const T = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const b64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
let bits = 0, n = 0, out = '';
for (const ch of b64) {
  const v = T.indexOf(ch);
  if (v < 0) continue;
  bits = (bits << 6) | v; n += 6;
  if (n >= 8) { n -= 8; out += String.fromCharCode((bits >> n) & 255); bits &= (1 << n) - 1; }
}
return JSON.parse(out);`,
    pySol: `import base64, json
part = token.split(".")[1]
part += "=" * (-len(part) % 4)
return json.loads(base64.urlsafe_b64decode(part).decode("ascii"))`,
    hint: 'Take token.split(".")[1], map - to + and _ to /, decode 6 bits per character into bytes, then JSON.parse (Python: pad with = and use urlsafe_b64decode).' });

  W({ title: 'Is this IP in the subnet?', js: 'inSubnet', py: 'in_subnet', params: 'ip, cidr',
    idea: 'Firewalls and rate limiters ask “does this address belong to that network?”. An IPv4 address is just a 32-bit number: <code>a.b.c.d = a·2²⁴ + b·2¹⁶ + c·2⁸ + d</code>. A <b>CIDR</b> block like <code>192.168.1.0/24</code> says the first 24 bits are the network and the last 8 are free. Build a <b>mask</b> with 24 one-bits followed by zeros; an address is inside when <code>ip &amp; mask</code> equals <code>network &amp; mask</code>. <code>/0</code> matches everything and <code>/32</code> a single address.',
    ex: '192.168.1.10 is in 192.168.1.0/24 (same first 24 bits)',
    warn: 'In JavaScript, bit operations give <i>signed</i> 32-bit results: use <code>&gt;&gt;&gt; 0</code> to keep them unsigned. A /0 mask needs special handling.',
    key: 'ip & mask == network & mask',
    task: 'return true if the IPv4 address ip lies inside the CIDR block (like "10.0.0.0/8").',
    t: [['192.168.1.10', '192.168.1.0/24', true], ['192.168.2.10', '192.168.1.0/24', false], ['10.0.0.1', '0.0.0.0/0', true], ['10.0.0.1', '10.0.0.1/32', true], ['10.0.0.2', '10.0.0.1/32', false], ['172.16.5.4', '172.16.0.0/12', true]],
    jsSol: `const toInt = s => s.split('.').reduce((acc, p) => acc * 256 + Number(p), 0);
const [net, bitsText] = cidr.split('/');
const bits = Number(bitsText);
const mask = bits === 0 ? 0 : (0xFFFFFFFF << (32 - bits)) >>> 0;
return ((toInt(ip) & mask) >>> 0) === ((toInt(net) & mask) >>> 0);`,
    pySol: `def to_int(s):
    n = 0
    for p in s.split("."):
        n = n * 256 + int(p)
    return n
net, bits_text = cidr.split("/")
bits = int(bits_text)
mask = 0 if bits == 0 else (0xFFFFFFFF << (32 - bits)) & 0xFFFFFFFF
return (to_int(ip) & mask) == (to_int(net) & mask)`,
    hint: 'Convert both addresses to numbers, build mask = top "bits" ones, and compare ip & mask with network & mask.' });

  W({ title: 'Take a URL apart', js: 'parseUrl', py: 'parse_url', params: 'url',
    idea: 'A URL has fixed parts: <code>scheme://host:port/path?query#fragment</code>. Servers, routers, security filters and link checkers all need to split it correctly; guessing with <code>indexOf</code> is how many security bugs start (a check on “contains example.com” is fooled by <code>evil.com/example.com</code>). A regular expression with one group per part is clear and safe for a well-formed URL. The fragment (after <code>#</code>) is never sent to the server, so it is dropped here. In real code use the built-in <code>URL</code> class (JS) or <code>urllib.parse</code> (Python).',
    ex: '"https://example.com:8080/a/b?x=1#top" → scheme https, host example.com, port 8080, path /a/b, query x=1',
    warn: 'An omitted path means "/". An omitted port or query is an empty string.',
    key: 'One pattern, one group per part.',
    task: 'return an object with keys in this order: scheme, host, port, path, query (all strings; port and query are "" when absent; path defaults to "/"). The URL is well-formed and has a scheme and host.',
    t: [['https://example.com:8080/a/b?x=1#top', { scheme: 'https', host: 'example.com', port: '8080', path: '/a/b', query: 'x=1' }], ['http://site.org', { scheme: 'http', host: 'site.org', port: '', path: '/', query: '' }], ['http://a.com/p?q=1&r=2', { scheme: 'http', host: 'a.com', port: '', path: '/p', query: 'q=1&r=2' }]],
    jsSol: `const m = /^([a-z][a-z0-9+.-]*):\\/\\/([^\\/:?#]+)(?::(\\d+))?([^?#]*)(?:\\?([^#]*))?(?:#.*)?$/i.exec(url);
return { scheme: m[1], host: m[2], port: m[3] || '', path: m[4] || '/', query: m[5] || '' };`,
    pySol: `import re
m = re.match(r"^([a-z][a-z0-9+.-]*)://([^/:?#]+)(?::(\\d+))?([^?#]*)(?:\\?([^#]*))?(?:#.*)?$", url, re.I)
return {"scheme": m.group(1), "host": m.group(2), "port": m.group(3) or "", "path": m.group(4) or "/", "query": m.group(5) or ""}`,
    hint: 'Use a pattern with groups for scheme, host, optional :port, path, optional ?query and optional #fragment; fill defaults for empty groups.' });

  W({ title: 'Parse a Cookie header', js: 'parseCookies', py: 'parse_cookies', params: 'header',
    idea: 'The browser sends cookies back in one header: <code>Cookie: theme=dark; session=abc123</code>. Pairs are separated by <code>;</code> and a space; each pair splits at the <i>first</i> <code>=</code> (values may contain <code>=</code>, as in Base64). Cookies identify sessions, so handle them carefully: set <code>HttpOnly</code> (scripts cannot read it), <code>Secure</code> (HTTPS only) and <code>SameSite</code> (limits cross-site sending) on the server side when you create them.',
    ex: '"a=1; b=2" → { a: "1", b: "2" }',
    warn: 'Trim spaces, skip empty pieces, and split only at the first "=".',
    key: 'Split on ";", then on the first "=".',
    task: 'return an object of cookie names to values. Pieces without "=" or with an empty name are ignored.',
    t: [['a=1; b=2', { a: '1', b: '2' }], ['token=abc==', { token: 'abc==' }], ['', {}], ['x=1;;y=2', { x: '1', y: '2' }], ['flag; k=v', { k: 'v' }]],
    jsSol: `const out = {};
for (const piece of header.split(';')) {
  const p = piece.trim();
  const i = p.indexOf('=');
  if (i > 0) out[p.slice(0, i)] = p.slice(i + 1);
}
return out;`,
    pySol: `out = {}
for piece in header.split(";"):
    p = piece.strip()
    i = p.find("=")
    if i > 0:
        out[p[:i]] = p[i + 1:]
return out`,
    hint: 'For each piece after trimming, find the first "="; if it exists and is not at position 0, store name → rest.' });

  W({ title: 'Retry with exponential backoff', js: 'backoffDelays', py: 'backoff_delays', params: 'n, base, cap',
    idea: 'When a request fails because a server is busy, retrying instantly makes things worse (thousands of clients hammering together). <b>Exponential backoff</b> waits longer after each failure: <code>base, 2·base, 4·base…</code> up to a <b>cap</b>. Real clients also add random <i>jitter</i> so they do not all retry at the same moment. Only retry operations that are safe to repeat (idempotent) and give up after a limit.',
    ex: 'base 100 ms, cap 1000 ms, 5 tries → 100, 200, 400, 800, 1000',
    warn: 'Apply the cap to every delay, not just the last.',
    key: 'delay(i) = min(cap, base × 2ⁱ)',
    task: 'return the list of the first n delays.',
    t: [[5, 100, 1000, [100, 200, 400, 800, 1000]], [0, 1, 10, []], [3, 1, 100, [1, 2, 4]], [4, 5, 12, [5, 10, 12, 12]]],
    jsSol: `const out = [];
for (let i = 0; i < n; i++) out.push(Math.min(cap, base * 2 ** i));
return out;`,
    pySol: `return [min(cap, base * 2 ** i) for i in range(n)]`,
    hint: 'For i from 0 to n-1 push min(cap, base * 2^i).' });

  W({ title: 'Parse a CSV line with quotes', js: 'parseCsvLine', py: 'parse_csv_line', params: 'line',
    idea: 'Splitting on commas fails when a field contains a comma: <code>"Smith, Ann",42</code>. CSV’s rules: a field in double quotes may contain commas, and a quote inside a quoted field is written as two quotes (<code>""</code>). A small <b>state machine</b> handles it: track whether you are inside quotes; outside, a comma ends a field; inside, a doubled quote is one literal quote and a single quote ends the quoted part. CSV parsing is a classic source of data bugs, so it is worth knowing how it works.',
    ex: 'a,"say ""hi""",c → [a, say "hi", c]',
    warn: 'An empty line is one empty field, not zero fields.',
    key: 'In quotes: "" = a quote; outside: comma = new field.',
    task: 'return the list of fields of one CSV line.',
    t: [['a,b,c', ['a', 'b', 'c']], ['"x,y",z', ['x,y', 'z']], ['a,"say ""hi""",c', ['a', 'say "hi"', 'c']], ['', ['']], ['a,,b', ['a', '', 'b']]],
    jsSol: `const out = [];
let cur = '', inQ = false;
for (let i = 0; i < line.length; i++) {
  const ch = line[i];
  if (inQ) {
    if (ch === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else inQ = false; }
    else cur += ch;
  } else if (ch === '"') inQ = true;
  else if (ch === ',') { out.push(cur); cur = ''; }
  else cur += ch;
}
out.push(cur);
return out;`,
    pySol: `out = []
cur = ""
in_q = False
i = 0
while i < len(line):
    ch = line[i]
    if in_q:
        if ch == '"':
            if i + 1 < len(line) and line[i + 1] == '"':
                cur += '"'
                i += 1
            else:
                in_q = False
        else:
            cur += ch
    elif ch == '"':
        in_q = True
    elif ch == ",":
        out.append(cur)
        cur = ""
    else:
        cur += ch
    i += 1
out.append(cur)
return out`,
    hint: 'Loop over characters with an in-quotes flag. Inside quotes: "" adds a quote, a single " ends the quoted part. Outside: "," pushes the field.' });

  W({ title: 'Group and sum (SQL GROUP BY)', js: 'groupSum', py: 'group_sum', params: 'rows, key, valueKey',
    idea: 'The SQL query <code>SELECT dept, SUM(amount) FROM sales GROUP BY dept</code> is a loop in disguise: one running total per group. Walk the rows once and keep a dictionary from group name to total (O(n)). Reporting code in every language does this constantly (sales by region, errors by type, votes by option). Sorting the group names at the end makes the output stable.',
    ex: 'rows b:5, a:2, b:1 grouped by dept → { a: 2, b: 6 }',
    warn: 'Start each group at 0 the first time you see it.',
    key: 'A dictionary of running totals.',
    task: 'rows is a list of objects/dicts. Return an object mapping each value of row[key] to the sum of row[valueKey], with the group names in alphabetical order.',
    t: [[[{ dept: 'b', amt: 5 }, { dept: 'a', amt: 2 }, { dept: 'b', amt: 1 }], 'dept', 'amt', { a: 2, b: 6 }], [[], 'x', 'y', {}], [[{ r: 'n', v: 3 }], 'r', 'v', { n: 3 }]],
    jsSol: `const totals = {};
for (const row of rows) totals[row[key]] = (totals[row[key]] || 0) + row[valueKey];
const out = {};
for (const k of Object.keys(totals).sort()) out[k] = totals[k];
return out;`,
    pySol: `totals = {}
for row in rows:
    totals[row[key]] = totals.get(row[key], 0) + row[value_key]
return {k: totals[k] for k in sorted(totals)}`,
    hint: 'Accumulate totals[row[key]] += row[valueKey]; build the result with sorted keys.' });

  W({ title: 'Inner join (SQL JOIN)', js: 'innerJoin', py: 'inner_join', params: 'left, right, key',
    idea: 'An <b>inner join</b> combines two tables on a shared column and keeps only rows that have a match on <i>both</i> sides: customers with their orders, users with their cities. Check every left row against every right row: O(n·m). Databases do much better by building an <b>index</b> (a hash map) of one side first, then looking each row of the other side up in O(1): O(n + m). If a left row matches several right rows you get one output row per match.',
    ex: 'left id 1 matches two right rows → two output rows; right id 3 has no left partner → dropped',
    warn: 'Merge so that the output has all columns once: the join column appears only one time.',
    key: 'Index one side, look up the other.',
    task: 'left and right are lists of objects/dicts that share the column named key. Return the list of merged rows, ordered by left row and then by right row, with the left columns first.',
    t: [[[{ id: 1, name: 'Ann' }, { id: 2, name: 'Bo' }], [{ id: 1, city: 'X' }, { id: 1, city: 'Y' }, { id: 3, city: 'Z' }], 'id', [{ id: 1, name: 'Ann', city: 'X' }, { id: 1, name: 'Ann', city: 'Y' }]], [[], [{ id: 1 }], 'id', []], [[{ k: 'a', n: 1 }], [{ k: 'a', m: 2 }], 'k', [{ k: 'a', n: 1, m: 2 }]]],
    jsSol: `const index = {};
for (const r of right) (index[r[key]] ||= []).push(r);
const out = [];
for (const l of left) for (const r of index[l[key]] || []) out.push(Object.assign({}, l, r));
return out;`,
    pySol: `index = {}
for r in right:
    index.setdefault(r[key], []).append(r)
out = []
for l in left:
    for r in index.get(l[key], []):
        out.append({**l, **r})
return out`,
    hint: 'Group the right rows by key in a dictionary. For each left row, for each matching right row, append the merged object (left then right).' });
})();
