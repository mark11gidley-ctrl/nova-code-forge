/* ===================== Cybersecurity practice IV (Nova Code Forge 19.3) =====================
   Six tracks x 8 problems (48 problems = 96 JavaScript + Python lessons): Crypto Concepts, Log Forensics, Web Security,
   Forensics & Malware Concepts, Risk & Reporting, Recon & Scope. All on made-up data; nothing touches a network or a real system. */
Object.assign(window.PRACTICE_TIPS, {
  'Crypto Concepts': { js: '<p>Classical ciphers and encodings teach how real cryptography fails and why we use vetted libraries. Work on bytes (numbers 0–255) and use <code>^</code> for XOR. <b>Never</b> invent your own cipher for real data.</p>', py: '<p>Classical ciphers and encodings teach how real cryptography fails and why we use vetted libraries. Work on bytes (numbers 0–255), <code>^</code> is XOR, <code>ord</code>/<code>chr</code> convert. <b>Never</b> invent your own cipher for real data.</p>' },
  'Log Forensics': { js: '<p>Defenders read logs for patterns: many failures from one address, a success right after failures, odd request paths. Split each line into fields, count with an object, and sort so the answer is stable.</p>', py: '<p>Defenders read logs for patterns: many failures from one address, a success right after failures, odd request paths. Split each line into fields, count with a dict, and sort so the answer is stable.</p>' },
  'Web Security': { js: '<p>Most web bugs are “trusted input” bugs. Allow-list what is valid, encode on output, use parameterised queries, and never decode a token and trust it without verifying its signature (these lessons only <i>read</i> tokens).</p>', py: '<p>Most web bugs are “trusted input” bugs. Allow-list what is valid, encode on output, use parameterised queries, and never decode a token and trust it without verifying its signature (these lessons only <i>read</i> tokens).</p>' },
  'Forensics & Malware Concepts': { js: '<p>Analysts identify files by their first bytes (“magic numbers”), extract indicators of compromise (IOCs), and <b>defang</b> links before sharing. These lessons use made-up strings and never touch real malware.</p>', py: '<p>Analysts identify files by their first bytes (“magic numbers”), extract indicators of compromise (IOCs), and <b>defang</b> links before sharing. These lessons use made-up strings and never touch real malware.</p>' },
  'Risk & Reporting': { js: '<p>A finding is only useful if it is scored, ranked and reported clearly. CVSS gives a 0–10 score from a vector like <code>AV:N/AC:L/…</code>; risk matrices multiply likelihood by impact; SLAs say how fast to fix.</p>', py: '<p>A finding is only useful if it is scored, ranked and reported clearly. CVSS gives a 0–10 score from a vector like <code>AV:N/AC:L/…</code>; risk matrices multiply likelihood by impact; SLAs say how fast to fix.</p>' },
  'Recon & Scope': { js: '<p>Professional testers only touch systems that are <b>in scope</b> and written down. These lessons work on made-up scan output and addresses: parse, filter, and check scope before anything else.</p>', py: '<p>Professional testers only touch systems that are <b>in scope</b> and written down. These lessons work on made-up scan output and addresses: parse, filter, and check scope before anything else.</p>' },
});

addProblems('Crypto Concepts', [
  ['xorBytes', 'a, b', 'XOR two equal-length lists of byte values, item by item.', [[[1, 2, 3], [3, 2, 1], [2, 0, 2]], [[255], [255], [0]], [[], [], []]], String.raw`return a.map((x, i) => x ^ b[i]);`, String.raw`return [x ^ y for x, y in zip(a, b)]`, 'XOR matching positions.'],
  ['repeatingKeyXor', 'text, key', 'XOR each character code of text with the key’s character codes, repeating the key. Return the list of numbers.', [['AB', 'K', [10, 9]], ['abc', 'ab', [0, 0, 2]], ['', 'k', []]], String.raw`return [...text].map((ch, i) => ch.charCodeAt(0) ^ key.charCodeAt(i % key.length));`, String.raw`return [ord(ch) ^ ord(key[i % len(key)]) for i, ch in enumerate(text)]`, 'Use <code>i % key.length</code> to cycle through the key.'],
  ['vigenereEncrypt', 'text, key', 'Vigenère cipher: shift each lowercase letter by the matching key letter (a=0…z=25). The key advances only on letters; other characters stay unchanged.', [['attackatdawn', 'lemon', 'lxfopvefrnhr'], ['hi there', 'a', 'hi there'], ['', 'k', '']],
    String.raw`let j = 0;
return [...text].map(ch => {
  if (!/[a-z]/.test(ch)) return ch;
  const s = key.charCodeAt(j++ % key.length) - 97;
  return String.fromCharCode((ch.charCodeAt(0) - 97 + s) % 26 + 97);
}).join('');`,
    String.raw`out = []
j = 0
for ch in text:
    if "a" <= ch <= "z":
        s = ord(key[j % len(key)]) - 97
        j += 1
        out.append(chr((ord(ch) - 97 + s) % 26 + 97))
    else:
        out.append(ch)
return "".join(out)`, 'Only advance the key position when you actually encrypt a letter.'],
  ['caesarShiftGuess', 'text', 'text is a lowercase Caesar-shifted English message. Return how far it was shifted forward (0–25), assuming its most common letter is really “e” (ties → the alphabetically first letter).', [['vhh wkh wuhh', 3], ['see the tree', 0], ['rdd sgd sqdd', 25]],
    String.raw`const c = {};
for (const ch of text) if (/[a-z]/.test(ch)) c[ch] = (c[ch] || 0) + 1;
const top = Object.keys(c).sort((a, b) => c[b] - c[a] || (a < b ? -1 : 1))[0];
return (top.charCodeAt(0) - 101 + 26) % 26;`,
    String.raw`c = {}
for ch in text:
    if "a" <= ch <= "z":
        c[ch] = c.get(ch, 0) + 1
top = sorted(c, key=lambda k: (-c[k], k))[0]
return (ord(top) - 101) % 26`, 'Count letters, take the most common, and measure its distance from “e”. This is why single-alphabet ciphers are weak.'],
  ['hexToText', 'hex', 'turn a hex string (two digits per byte) into the ASCII text it spells.', [['48656c6c6f', 'Hello'], ['', ''], ['4e6f7661', 'Nova']], String.raw`return (hex.match(/../g) || []).map(h => String.fromCharCode(parseInt(h, 16))).join('');`, String.raw`return bytes.fromhex(hex).decode()`, 'Take the digits two at a time and convert each pair from base 16.'],
  ['shannonEntropy', 'text', 'Shannon entropy in bits per character, rounded to 2 decimals: −Σ p·log2(p) over the characters. (Random-looking data scores high; plain text scores low.)', [['aaaa', 0], ['ab', 1], ['abcd', 2], ['aabb', 1]],
    String.raw`const c = {};
for (const ch of text) c[ch] = (c[ch] || 0) + 1;
let h = 0;
for (const k in c) { const p = c[k] / text.length; h -= p * Math.log2(p); }
return Math.round(Math.abs(h) * 100) / 100;`,
    String.raw`import math
c = {}
for ch in text:
    c[ch] = c.get(ch, 0) + 1
h = 0.0
for k in c:
    p = c[k] / len(text)
    h -= p * math.log2(p)
return round(abs(h), 2)`, 'p is how often a character appears divided by the text length.'],
  ['passwordPoolBits', 'pw', 'estimate password strength in bits: length × log2(pool), where the pool is 26 for lowercase + 26 uppercase + 10 digits + 32 symbols for each class present. Round to 1 decimal; empty → 0.', [['abc', 14.1], ['Ab1!', 26.2], ['', 0], ['1234', 13.3]],
    String.raw`if (!pw) return 0;
let pool = 0;
if (/[a-z]/.test(pw)) pool += 26;
if (/[A-Z]/.test(pw)) pool += 26;
if (/[0-9]/.test(pw)) pool += 10;
if (/[^a-zA-Z0-9]/.test(pw)) pool += 32;
return Math.round(pw.length * Math.log2(pool) * 10) / 10;`,
    String.raw`import math, re
if not pw:
    return 0
pool = 0
if re.search(r"[a-z]", pw): pool += 26
if re.search(r"[A-Z]", pw): pool += 26
if re.search(r"[0-9]", pw): pool += 10
if re.search(r"[^a-zA-Z0-9]", pw): pool += 32
return round(len(pw) * math.log2(pool), 1)`, 'Real attackers use wordlists, so this is an upper bound — length and randomness matter most.'],
  ['base64urlDecode', 's', 'decode base64url text (used in JWT parts: “-” and “_” replace “+” and “/”, padding “=” is dropped) into a string.', [['SGk', 'Hi'], ['eyJhbGciOiJIUzI1NiJ9', '{"alg":"HS256"}'], ['', '']],
    String.raw`const b = s.replace(/-/g, '+').replace(/_/g, '/');
return atob(b + '='.repeat((4 - b.length % 4) % 4));`,
    String.raw`import base64
return base64.urlsafe_b64decode(s + "=" * (-len(s) % 4)).decode()`, 'Restore the padding, swap the two characters back, then decode normally.'],
]);

addProblems('Log Forensics', [
  ['failedByIp', 'lines', 'lines look like "10:00:01 FAIL root 1.1.1.1" (time, FAIL or OK, user, ip). Count FAIL lines per IP; return [ip, count] pairs, highest count first, ties by IP.', [[['10:00:01 FAIL root 1.1.1.1', '10:00:02 FAIL admin 1.1.1.1', '10:00:03 OK bob 2.2.2.2', '10:00:04 FAIL bob 3.3.3.3'], [['1.1.1.1', 2], ['3.3.3.3', 1]]], [[], []]],
    String.raw`const c = {};
for (const l of lines) { const [, st, , ip] = l.split(' '); if (st === 'FAIL') c[ip] = (c[ip] || 0) + 1; }
return Object.entries(c).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));`,
    String.raw`c = {}
for l in lines:
    _, st, _, ip = l.split(" ")
    if st == "FAIL":
        c[ip] = c.get(ip, 0) + 1
return [[ip, n] for ip, n in sorted(c.items(), key=lambda kv: (-kv[1], kv[0]))]`, 'Split each line on spaces; the 2nd field is the status and the 4th the address.'],
  ['floodingIps', 'lines, limit', 'same log format: return the sorted IPs with at least limit FAIL lines (possible brute force).', [[['10:00:01 FAIL root 1.1.1.1', '10:00:02 FAIL admin 1.1.1.1', '10:00:03 OK bob 2.2.2.2', '10:00:04 FAIL bob 3.3.3.3'], 2, ['1.1.1.1']], [[], 1, []]],
    String.raw`const c = {};
for (const l of lines) { const [, st, , ip] = l.split(' '); if (st === 'FAIL') c[ip] = (c[ip] || 0) + 1; }
return Object.keys(c).filter(ip => c[ip] >= limit).sort();`,
    String.raw`c = {}
for l in lines:
    _, st, _, ip = l.split(" ")
    if st == "FAIL":
        c[ip] = c.get(ip, 0) + 1
return sorted(ip for ip in c if c[ip] >= limit)`, 'Count failures per IP, keep the ones at or above the limit.'],
  ['successAfterFail', 'lines', 'return the sorted, unique IPs that had an OK line AFTER at least one earlier FAIL line from the same IP (a possible successful guess).', [[['t FAIL a 9.9.9.9', 't FAIL b 9.9.9.9', 't OK admin 9.9.9.9', 't OK bob 2.2.2.2'], ['9.9.9.9']], [['t OK a 1.1.1.1', 't FAIL a 1.1.1.1'], []]],
    String.raw`const failed = new Set(), hit = new Set();
for (const l of lines) {
  const [, st, , ip] = l.split(' ');
  if (st === 'FAIL') failed.add(ip);
  else if (st === 'OK' && failed.has(ip)) hit.add(ip);
}
return [...hit].sort();`,
    String.raw`failed, hit = set(), set()
for l in lines:
    _, st, _, ip = l.split(" ")
    if st == "FAIL":
        failed.add(ip)
    elif st == "OK" and ip in failed:
        hit.add(ip)
return sorted(hit)`, 'Walk the lines in order, remembering which IPs have failed so far.'],
  ['maxFailsInWindow', 'times, window', 'times is a sorted list of seconds. What is the most events inside any span shorter than window seconds (last − first < window)? Empty → 0.', [[[1, 2, 3, 100], 10, 3], [[], 5, 0], [[0, 10, 20], 10, 1], [[0, 5, 9, 10], 10, 3]],
    String.raw`let best = 0, lo = 0;
for (let hi = 0; hi < times.length; hi++) {
  while (times[hi] - times[lo] >= window) lo++;
  best = Math.max(best, hi - lo + 1);
}
return best;`,
    String.raw`best = 0
lo = 0
for hi in range(len(times)):
    while times[hi] - times[lo] >= window:
        lo += 1
    best = max(best, hi - lo + 1)
return best`, 'Sliding window: move the left edge forward while the span is too wide.'],
  ['parseAccessLine', 'line', 'parse a web-server line like \'203.0.113.9 - - [01/Mar/2026:10:00:00] "GET /admin HTTP/1.1" 403 512\' into [ip, method, path, status] (status as a number).', [['203.0.113.9 - - [01/Mar/2026:10:00:00] "GET /admin HTTP/1.1" 403 512', ['203.0.113.9', 'GET', '/admin', 403]], ['10.0.0.1 - - [x] "POST /login HTTP/1.1" 200 5', ['10.0.0.1', 'POST', '/login', 200]]],
    String.raw`const m = /^(\S+) .*"(\S+) (\S+) [^"]*" (\d{3})/.exec(line);
return [m[1], m[2], m[3], Number(m[4])];`,
    String.raw`import re
m = re.match(r'^(\S+) .*"(\S+) (\S+) [^"]*" (\d{3})', line)
return [m.group(1), m.group(2), m.group(3), int(m.group(4))]`, 'A regular expression with four capture groups does it.'],
  ['suspiciousPathCount', 'paths', 'count request paths that contain "../", "%2e%2e", "/etc/passwd" or "union select" (any letter case) — typical probing.', [[['/index', '/a/../b', '/q?x=UNION SELECT', '/%2e%2e/x'], 3], [['/home', '/about'], 0], [[], 0]],
    String.raw`const bad = ['../', '%2e%2e', '/etc/passwd', 'union select'];
return paths.filter(p => bad.some(b => p.toLowerCase().includes(b))).length;`,
    String.raw`bad = ["../", "%2e%2e", "/etc/passwd", "union select"]
return sum(1 for p in paths if any(b in p.lower() for b in bad))`, 'Lower-case each path, then test it against the list of bad fragments.'],
  ['topTalker', 'lines', 'lines are "ip bytes". Return the IP with the most total bytes (ties → the smaller IP text).', [[['1.1.1.1 100', '2.2.2.2 50', '1.1.1.1 20'], '1.1.1.1'], [['b 5', 'a 5'], 'a']],
    String.raw`const t = {};
for (const l of lines) { const [ip, n] = l.split(' '); t[ip] = (t[ip] || 0) + Number(n); }
return Object.keys(t).sort((a, b) => t[b] - t[a] || (a < b ? -1 : 1))[0];`,
    String.raw`t = {}
for l in lines:
    ip, n = l.split(" ")
    t[ip] = t.get(ip, 0) + int(n)
return sorted(t, key=lambda k: (-t[k], k))[0]`, 'Add up bytes per IP, then sort by total (high first) and IP.'],
  ['rareValues', 'items, maxcount', 'long-tail analysis: return the sorted values that appear at most maxcount times in the list.', [[['a', 'b', 'a', 'c'], 1, ['b', 'c']], [['x', 'x', 'x'], 2, []], [[], 1, []]],
    String.raw`const c = {};
for (const v of items) c[v] = (c[v] || 0) + 1;
return Object.keys(c).filter(k => c[k] <= maxcount).sort();`,
    String.raw`c = {}
for v in items:
    c[v] = c.get(v, 0) + 1
return sorted(k for k in c if c[k] <= maxcount)`, 'Rare process names or user agents are often the interesting ones.'],
]);

addProblems('Web Security', [
  ['cookieHasAllFlags', 'header', 'true if a Set-Cookie header value contains Secure, HttpOnly and a SameSite attribute (any letter case).', [['id=1; Secure; HttpOnly; SameSite=Lax', true], ['id=1; Secure', false], ['id=1; secure; httponly; samesite=strict', true], ['id=1; HttpOnly; SameSite=None', false]],
    String.raw`const h = header.toLowerCase();
return h.includes('secure') && h.includes('httponly') && h.includes('samesite=');`,
    String.raw`h = header.lower()
return "secure" in h and "httponly" in h and "samesite=" in h`, 'Lower-case once, then test for each flag.'],
  ['parseCookies', 'header', 'parse "a=1; b=2" into an object/dict of names to values (empty text → empty).', [['a=1; b=2', { a: '1', b: '2' }], ['', {}], ['id=abc', { id: 'abc' }]],
    String.raw`const out = {};
for (const part of header.split(';')) {
  const p = part.trim();
  if (!p) continue;
  const i = p.indexOf('=');
  out[p.slice(0, i)] = p.slice(i + 1);
}
return out;`,
    String.raw`out = {}
for part in header.split(";"):
    p = part.strip()
    if not p:
        continue
    k, _, v = p.partition("=")
    out[k] = v
return out`, 'Split on “;”, trim, then split each part at the FIRST “=”.'],
  ['isSafeRedirect', 'url', 'allow a post-login redirect only if it is a local path: starts with a single "/" (not "//") and contains no scheme.', [['/home', true], ['//evil.com', false], ['https://evil.com', false], ['home', false], ['/a/b?x=1', true]],
    String.raw`return url.startsWith('/') && !url.startsWith('//') && !url.includes('://');`,
    String.raw`return url.startswith("/") and not url.startswith("//") and "://" not in url`, 'Open redirects send users to attacker sites; allow-list local paths only.'],
  ['corsOriginAllowed', 'origin, allowed', 'true only if the origin text EXACTLY equals one of the allowed origins (no wildcard, no “starts with” tricks).', [['https://app.example.com', ['https://app.example.com'], true], ['https://app.example.com.evil.io', ['https://app.example.com'], false], ['null', ['https://a.com'], false]],
    String.raw`return allowed.includes(origin);`, String.raw`return origin in allowed`, 'Exact membership — substring or prefix checks are classic CORS bugs.'],
  ['htmlEscapeStrict', 's', 'escape & < > " and \' as &amp; &lt; &gt; &quot; &#39; (do & first).', [['<b>"x"</b>', '&lt;b&gt;&quot;x&quot;&lt;/b&gt;'], ["a&b'", 'a&amp;b&#39;'], ['plain', 'plain']],
    String.raw`return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');`,
    String.raw`return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;").replace("'", "&#39;")`, 'If you escape & last you would double-escape your own entities.'],
  ['buildSafeQuery', 'table, filters', 'build a parameterised query: "SELECT * FROM t WHERE a = ? AND b = ?" with the column names sorted, plus the values list. No filters → no WHERE. Return null if any table/column name is not letters, digits or underscore. Result: [sql, params].', [['users', { name: 'bob', age: 5 }, ['SELECT * FROM users WHERE age = ? AND name = ?', [5, 'bob']]], ['users', {}, ['SELECT * FROM users', []]], ['users', { 'x;DROP': 1 }, null]],
    String.raw`const ok = s => /^\w+$/.test(s);
const cols = Object.keys(filters).sort();
if (!ok(table) || !cols.every(ok)) return null;
const where = cols.length ? ' WHERE ' + cols.map(c => c + ' = ?').join(' AND ') : '';
return ['SELECT * FROM ' + table + where, cols.map(c => filters[c])];`,
    String.raw`import re
ok = lambda s: re.fullmatch(r"\w+", s) is not None
cols = sorted(filters)
if not ok(table) or not all(ok(c) for c in cols):
    return None
where = " WHERE " + " AND ".join(c + " = ?" for c in cols) if cols else ""
return ["SELECT * FROM " + table + where, [filters[c] for c in cols]]`, 'Values go in the params list, never into the SQL text; names can’t be parameters, so allow-list them.'],
  ['looksLikeSqli', 'text', 'rough detector: true if the text (any case) contains "or/and <number> = <number>", "union select", "--" or ";drop".', [["' OR 1=1", true], ['hello', false], ['1 UNION SELECT pw FROM u', true], ["O'Brien", false], ['x; DROP TABLE a', true]],
    String.raw`return /\b(or|and)\b\s+\d+\s*=\s*\d+|union\s+select|--|;\s*drop/i.test(text);`,
    String.raw`import re
return re.search(r"\b(or|and)\b\s+\d+\s*=\s*\d+|union\s+select|--|;\s*drop", text, re.I) is not None`, 'Detection by pattern is easy to evade — the real fix is parameterised queries.'],
  ['jwtExpired', 'token, now', 'a JWT looks like header.payload.signature (base64url). Read the payload’s "exp" (seconds) and return true if exp < now. (This only READS the token; real servers must verify the signature first.)', [['eyJhbGciOiJub25lIn0.eyJleHAiOjEwMDB9.x', 2000, true], ['eyJhbGciOiJub25lIn0.eyJleHAiOjEwMDB9.x', 500, false]],
    String.raw`const p = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
const json = JSON.parse(atob(p + '='.repeat((4 - p.length % 4) % 4)));
return json.exp < now;`,
    String.raw`import base64, json
p = token.split(".")[1]
return json.loads(base64.urlsafe_b64decode(p + "=" * (-len(p) % 4)))["exp"] < now`, 'Take the middle part, base64url-decode it, parse the JSON.'],
]);

addProblems('Forensics & Malware Concepts', [
  ['fileTypeByMagic', 'hex', 'the first bytes of a file as hex → type: 89504e47 png · ffd8ff jpeg · 504b0304 zip · 25504446 pdf · 4d5a exe · 7f454c46 elf; anything else "unknown".', [['89504e470d0a', 'png'], ['ffd8ffe0', 'jpeg'], ['504b0304', 'zip'], ['25504446', 'pdf'], ['4d5a9000', 'exe'], ['7f454c46', 'elf'], ['0000', 'unknown']],
    String.raw`const m = { '89504e47': 'png', 'ffd8ff': 'jpeg', '504b0304': 'zip', '25504446': 'pdf', '4d5a': 'exe', '7f454c46': 'elf' };
const h = hex.toLowerCase();
for (const k in m) if (h.startsWith(k)) return m[k];
return 'unknown';`,
    String.raw`m = {"89504e47": "png", "ffd8ff": "jpeg", "504b0304": "zip", "25504446": "pdf", "4d5a": "exe", "7f454c46": "elf"}
h = hex.lower()
for k, v in m.items():
    if h.startswith(k):
        return v
return "unknown"`, 'Check which known prefix the hex text starts with.'],
  ['extensionMismatch', 'name, hex', 'true if the file extension (png, jpg/jpeg, zip, pdf, exe) names one known type but the first bytes (same table as magic numbers: 89504e47 png, ffd8ff jpeg, 504b0304 zip, 25504446 pdf, 4d5a exe) show a different KNOWN type. Unknown extension or unknown magic → false.', [['photo.png', 'ffd8ffe0', true], ['doc.pdf', '255044462d', false], ['x.txt', '4d5a9000', false], ['a.exe', '504b0304', true], ['b.png', '0000', false]],
    String.raw`const ext = { png: 'png', jpg: 'jpeg', jpeg: 'jpeg', zip: 'zip', pdf: 'pdf', exe: 'exe' };
const magic = { '89504e47': 'png', 'ffd8ff': 'jpeg', '504b0304': 'zip', '25504446': 'pdf', '4d5a': 'exe' };
const e = ext[name.split('.').pop().toLowerCase()];
const h = hex.toLowerCase();
const real = Object.keys(magic).filter(k => h.startsWith(k)).map(k => magic[k])[0];
return !!e && !!real && e !== real;`,
    String.raw`ext = {"png": "png", "jpg": "jpeg", "jpeg": "jpeg", "zip": "zip", "pdf": "pdf", "exe": "exe"}
magic = {"89504e47": "png", "ffd8ff": "jpeg", "504b0304": "zip", "25504446": "pdf", "4d5a": "exe"}
e = ext.get(name.split(".")[-1].lower())
h = hex.lower()
real = next((v for k, v in magic.items() if h.startswith(k)), None)
return bool(e) and bool(real) and e != real`, 'Compare what the name claims with what the bytes say.'],
  ['collectIpv4', 'text', 'return the unique IPv4-looking addresses in the text, in order of first appearance.', [['beacon to 10.1.2.3 then 10.1.2.3 and 8.8.8.8', ['10.1.2.3', '8.8.8.8']], ['nothing here', []]],
    String.raw`return [...new Set(text.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g) || [])];`,
    String.raw`import re
return list(dict.fromkeys(re.findall(r"\b(?:\d{1,3}\.){3}\d{1,3}\b", text)))`, 'A regex finds them; a Set / dict.fromkeys removes repeats but keeps order.'],
  ['defangUrl', 'url', 'make a link safe to share: change the leading "http" to "hxxp" and every "." to "[.]".', [['http://evil.com/a', 'hxxp://evil[.]com/a'], ['https://x.io', 'hxxps://x[.]io']],
    String.raw`return url.replace(/^http/, 'hxxp').replace(/\./g, '[.]');`,
    String.raw`return url.replace("http", "hxxp", 1).replace(".", "[.]")`, 'Defanged links cannot be clicked by accident.'],
  ['hashKind', 'h', 'classify a hex string by length: 32 → "md5", 40 → "sha1", 64 → "sha256"; anything else (or non-hex) → "unknown".', [['d41d8cd98f00b204e9800998ecf8427e', 'md5'], ['da39a3ee5e6b4b0d3255bfef95601890afd80709', 'sha1'], ['abc', 'unknown'], ['zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz', 'unknown']],
    String.raw`if (!/^[0-9a-fA-F]+$/.test(h)) return 'unknown';
return { 32: 'md5', 40: 'sha1', 64: 'sha256' }[h.length] || 'unknown';`,
    String.raw`import re
if not re.fullmatch(r"[0-9a-fA-F]+", h):
    return "unknown"
return {32: "md5", 40: "sha1", 64: "sha256"}.get(len(h), "unknown")`, 'Check that it is all hex first, then look at the length.'],
  ['ruleMatchCount', 'text, rules', 'YARA-style: how many of the rule strings occur in the text (ignoring case)?', [['Powershell -enc ABC', ['powershell', '-enc', 'mimikatz'], 2], ['', ['x'], 0]],
    String.raw`const t = text.toLowerCase();
return rules.filter(r => t.includes(r.toLowerCase())).length;`,
    String.raw`t = text.lower()
return sum(1 for r in rules if r.lower() in t)`, 'Lower-case both sides, count the rules that are found.'],
  ['watchedImports', 'imports', 'return (in the original order) the imported function names that are on this watch-list: VirtualAlloc, WriteProcessMemory, CreateRemoteThread, WinExec, URLDownloadToFile.', [[['CreateFileA', 'VirtualAlloc', 'WriteProcessMemory'], ['VirtualAlloc', 'WriteProcessMemory']], [['ReadFile'], []]],
    String.raw`const watch = ['VirtualAlloc', 'WriteProcessMemory', 'CreateRemoteThread', 'WinExec', 'URLDownloadToFile'];
return imports.filter(f => watch.includes(f));`,
    String.raw`watch = {"VirtualAlloc", "WriteProcessMemory", "CreateRemoteThread", "WinExec", "URLDownloadToFile"}
return [f for f in imports if f in watch]`, 'One suspicious import proves nothing; analysts look at combinations.'],
  ['gapStarts', 'times, gap', 'times is sorted (seconds). Return the times after which the NEXT event is more than gap seconds later (quiet periods in a timeline).', [[[0, 5, 100, 102], 20, [5]], [[1, 2, 3], 5, []], [[], 1, []]],
    String.raw`const out = [];
for (let i = 0; i + 1 < times.length; i++) if (times[i + 1] - times[i] > gap) out.push(times[i]);
return out;`,
    String.raw`return [times[i] for i in range(len(times) - 1) if times[i + 1] - times[i] > gap]`, 'Compare each time with the next one.'],
]);

addProblems('Risk & Reporting', [
  ['cvssBase', 'vector', 'CVSS v3.1 base score from a vector like "AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H" (→ 9.8). Use the official weights and round UP to one decimal.', [['AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H', 9.8], ['AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:N', 5.3], ['AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H', 7.8], ['AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:L/A:N', 6.1], ['AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H', 10], ['AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:N', 0]],
    String.raw`const m = Object.fromEntries(vector.split('/').map(p => p.split(':')));
const AV = { N: 0.85, A: 0.62, L: 0.55, P: 0.2 }[m.AV], AC = { L: 0.77, H: 0.44 }[m.AC];
const changed = m.S === 'C';
const PR = { N: 0.85, L: changed ? 0.68 : 0.62, H: changed ? 0.5 : 0.27 }[m.PR], UI = { N: 0.85, R: 0.62 }[m.UI];
const w = { H: 0.56, L: 0.22, N: 0 };
const iss = 1 - (1 - w[m.C]) * (1 - w[m.I]) * (1 - w[m.A]);
const impact = changed ? 7.52 * (iss - 0.029) - 3.25 * Math.pow(iss - 0.02, 15) : 6.42 * iss;
const expl = 8.22 * AV * AC * PR * UI;
if (impact <= 0) return 0;
const roundUp = x => { const i = Math.round(x * 100000); return i % 10000 === 0 ? i / 100000 : (Math.floor(i / 10000) + 1) / 10; };
return roundUp(Math.min(changed ? 1.08 * (impact + expl) : impact + expl, 10));`,
    String.raw`import math
m = dict(p.split(":") for p in vector.split("/"))
AV = {"N": 0.85, "A": 0.62, "L": 0.55, "P": 0.2}[m["AV"]]
AC = {"L": 0.77, "H": 0.44}[m["AC"]]
changed = m["S"] == "C"
PR = {"N": 0.85, "L": 0.68 if changed else 0.62, "H": 0.5 if changed else 0.27}[m["PR"]]
UI = {"N": 0.85, "R": 0.62}[m["UI"]]
w = {"H": 0.56, "L": 0.22, "N": 0}
iss = 1 - (1 - w[m["C"]]) * (1 - w[m["I"]]) * (1 - w[m["A"]])
impact = 7.52 * (iss - 0.029) - 3.25 * (iss - 0.02) ** 15 if changed else 6.42 * iss
expl = 8.22 * AV * AC * PR * UI
if impact <= 0:
    return 0
def round_up(x):
    i = round(x * 100000)
    return i / 100000 if i % 10000 == 0 else (i // 10000 + 1) / 10
return round_up(min(1.08 * (impact + expl) if changed else impact + expl, 10))`, 'Impact and exploitability sub-scores, then add (×1.08 if scope changed), cap at 10, round up to 1 decimal.'],
  ['severityLabel', 'score', 'CVSS rating: 0 → "None", 0.1–3.9 "Low", 4.0–6.9 "Medium", 7.0–8.9 "High", 9.0–10 "Critical".', [[0, 'None'], [3.9, 'Low'], [4, 'Medium'], [6.9, 'Medium'], [7, 'High'], [8.9, 'High'], [9, 'Critical'], [10, 'Critical']],
    String.raw`if (score === 0) return 'None';
if (score < 4) return 'Low';
if (score < 7) return 'Medium';
if (score < 9) return 'High';
return 'Critical';`,
    String.raw`if score == 0:
    return "None"
if score < 4:
    return "Low"
if score < 7:
    return "Medium"
if score < 9:
    return "High"
return "Critical"`, 'Check from the lowest boundary upwards.'],
  ['riskLabel', 'likelihood, impact', 'risk matrix: likelihood × impact (each 1–5). ≤4 "low", ≤9 "medium", ≤16 "high", else "critical".', [[1, 1, 'low'], [2, 2, 'low'], [3, 3, 'medium'], [4, 4, 'high'], [5, 4, 'critical'], [5, 5, 'critical']],
    String.raw`const r = likelihood * impact;
return r <= 4 ? 'low' : r <= 9 ? 'medium' : r <= 16 ? 'high' : 'critical';`,
    String.raw`r = likelihood * impact
return "low" if r <= 4 else "medium" if r <= 9 else "high" if r <= 16 else "critical"`, 'Multiply, then compare with the boundaries.'],
  ['rankFindings', 'findings', 'each finding is [title, score]. Return the titles sorted by score (highest first), ties by title A→Z.', [[[['XSS', 6.1], ['SQLi', 9.8], ['Banner', 3.1], ['CSRF', 6.1]], ['SQLi', 'CSRF', 'XSS', 'Banner']], [[], []]],
    String.raw`return [...findings].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).map(f => f[0]);`,
    String.raw`return [f[0] for f in sorted(findings, key=lambda f: (-f[1], f[0]))]`, 'Sort with two keys: score descending, title ascending.'],
  ['ipInScope', 'ip, cidr', 'true if the IPv4 address lies inside the CIDR block (e.g. "10.0.0.5" in "10.0.0.0/24"). Always check scope BEFORE testing anything.', [['10.0.0.5', '10.0.0.0/24', true], ['10.0.1.5', '10.0.0.0/24', false], ['192.168.1.200', '192.168.1.128/25', true], ['1.2.3.4', '0.0.0.0/0', true]],
    String.raw`const toInt = s => s.split('.').reduce((a, o) => a * 256 + Number(o), 0);
const [net, bits] = cidr.split('/');
const size = Math.pow(2, 32 - Number(bits));
const base = Math.floor(toInt(net) / size) * size;
const n = toInt(ip);
return n >= base && n < base + size;`,
    String.raw`to_int = lambda s: sum(int(o) << (8 * (3 - i)) for i, o in enumerate(s.split(".")))
net, bits = cidr.split("/")
size = 2 ** (32 - int(bits))
base = to_int(net) // size * size
n = to_int(ip)
return base <= n < base + size`, 'Turn addresses into numbers; the block is a range of 2^(32−prefix) numbers.'],
  ['filterInScope', 'targets, cidrs', 'return the targets (in order) that fall inside ANY of the CIDR blocks.', [[['10.0.0.5', '8.8.8.8', '192.168.1.9'], ['10.0.0.0/24', '192.168.1.0/24'], ['10.0.0.5', '192.168.1.9']], [['1.1.1.1'], [], []]],
    String.raw`const toInt = s => s.split('.').reduce((a, o) => a * 256 + Number(o), 0);
const inside = (ip, c) => { const [net, bits] = c.split('/'); const size = Math.pow(2, 32 - Number(bits)); const base = Math.floor(toInt(net) / size) * size; const n = toInt(ip); return n >= base && n < base + size; };
return targets.filter(t => cidrs.some(c => inside(t, c)));`,
    String.raw`to_int = lambda s: sum(int(o) << (8 * (3 - i)) for i, o in enumerate(s.split(".")))
def inside(ip, c):
    net, bits = c.split("/")
    size = 2 ** (32 - int(bits))
    base = to_int(net) // size * size
    return base <= to_int(ip) < base + size
return [t for t in targets if any(inside(t, c) for c in cidrs)]`, 'Reuse the in-block test for every target and block.'],
  ['fixWithinDays', 'severity', 'a remediation SLA: "critical" 7 days, "high" 30, "medium" 90, "low" 180, anything else 365.', [['critical', 7], ['high', 30], ['medium', 90], ['low', 180], ['info', 365]],
    String.raw`return { critical: 7, high: 30, medium: 90, low: 180 }[severity] || 365;`,
    String.raw`return {"critical": 7, "high": 30, "medium": 90, "low": 180}.get(severity, 365)`, 'A lookup table with a default.'],
  ['severityCounts', 'scores', 'count CVSS scores as [critical, high, medium, low]: 9+ critical, 7–8.9 high, 4–6.9 medium, 0.1–3.9 low (0 is ignored).', [[[9.8, 7.5, 5, 3.1, 9], [2, 1, 1, 1]], [[], [0, 0, 0, 0]], [[0, 0.1], [0, 0, 0, 1]]],
    String.raw`const out = [0, 0, 0, 0];
for (const s of scores) { if (s >= 9) out[0]++; else if (s >= 7) out[1]++; else if (s >= 4) out[2]++; else if (s > 0) out[3]++; }
return out;`,
    String.raw`out = [0, 0, 0, 0]
for s in scores:
    if s >= 9:
        out[0] += 1
    elif s >= 7:
        out[1] += 1
    elif s >= 4:
        out[2] += 1
    elif s > 0:
        out[3] += 1
return out`, 'One counter per band; test from the highest band down.'],
]);

addProblems('Recon & Scope', [
  ['openPortsFrom', 'lines', 'scan lines look like "22/tcp open" or "23/tcp closed". Return the open port numbers, ascending.', [[['22/tcp open', '23/tcp closed', '80/tcp open'], [22, 80]], [[], []], [['443/tcp open', '8080/tcp open', '21/tcp filtered'], [443, 8080]]],
    String.raw`return lines.filter(l => l.endsWith(' open')).map(l => parseInt(l, 10)).sort((a, b) => a - b);`,
    String.raw`return sorted(int(l.split("/")[0]) for l in lines if l.endswith(" open"))`, 'Keep lines ending in " open", read the number before the slash.'],
  ['serviceGuess', 'port', 'common port → name: 21 ftp, 22 ssh, 23 telnet, 25 smtp, 53 dns, 80 http, 443 https, 3389 rdp; anything else "unknown".', [[22, 'ssh'], [443, 'https'], [3389, 'rdp'], [9999, 'unknown']],
    String.raw`return { 21: 'ftp', 22: 'ssh', 23: 'telnet', 25: 'smtp', 53: 'dns', 80: 'http', 443: 'https', 3389: 'rdp' }[port] || 'unknown';`,
    String.raw`return {21: "ftp", 22: "ssh", 23: "telnet", 25: "smtp", 53: "dns", 80: "http", 443: "https", 3389: "rdp"}.get(port, "unknown")`, 'Remember: a port number only suggests a service; the banner proves it.'],
  ['riskyOpenPorts', 'ports', 'return (ascending, unique) the ports that are usually unwanted on the internet: 21, 23, 445, 3389, 5900.', [[[22, 3389, 23, 23, 80], [23, 3389]], [[80, 443], []], [[], []]],
    String.raw`return [...new Set(ports.filter(p => [21, 23, 445, 3389, 5900].includes(p)))].sort((a, b) => a - b);`,
    String.raw`return sorted({p for p in ports if p in (21, 23, 445, 3389, 5900)})`, 'Filter, remove duplicates, sort.'],
  ['usableHosts', 'cidr', 'usable host addresses in a block: size − 2 for prefixes up to /30, 2 for /31, 1 for /32.', [['10.0.0.0/24', 254], ['10.0.0.0/30', 2], ['10.0.0.1/32', 1], ['10.0.0.0/31', 2], ['10.0.0.0/16', 65534]],
    String.raw`const bits = Number(cidr.split('/')[1]);
if (bits === 32) return 1;
if (bits === 31) return 2;
return Math.pow(2, 32 - bits) - 2;`,
    String.raw`bits = int(cidr.split("/")[1])
if bits == 32:
    return 1
if bits == 31:
    return 2
return 2 ** (32 - bits) - 2`, 'Subtract the network and broadcast addresses, except for the two tiny blocks.'],
  ['intToIp', 'n', 'turn a 32-bit number into dotted IPv4 text.', [[3232235777, '192.168.1.1'], [0, '0.0.0.0'], [4294967295, '255.255.255.255'], [167772161, '10.0.0.1']],
    String.raw`return [24, 16, 8, 0].map(s => Math.floor(n / Math.pow(2, s)) % 256).join('.');`,
    String.raw`return ".".join(str((n >> s) & 255) for s in (24, 16, 8, 0))`, 'Peel off one byte at a time.'],
  ['sshBanner', 'banner', 'parse an SSH banner like "SSH-2.0-OpenSSH_8.9" into [protocol, software]; return null if it is not an SSH banner.', [['SSH-2.0-OpenSSH_8.9', ['2.0', 'OpenSSH_8.9']], ['HTTP/1.1 200 OK', null], ['SSH-1.99-dropbear_2020', ['1.99', 'dropbear_2020']]],
    String.raw`const m = /^SSH-([\d.]+)-(\S+)/.exec(banner);
return m ? [m[1], m[2]] : null;`,
    String.raw`import re
m = re.match(r"^SSH-([\d.]+)-(\S+)", banner)
return [m.group(1), m.group(2)] if m else None`, 'Banners leak versions — a reason to keep software patched.'],
  ['versionBelow', 'v, minimum', 'true if dotted version v is older than minimum (compare number by number; missing parts count as 0).', [['1.2.3', '1.10.0', true], ['2.0', '1.9.9', false], ['1.0', '1.0.0', false], ['1.0.1', '1.0', false]],
    String.raw`const a = v.split('.').map(Number), b = minimum.split('.').map(Number);
for (let i = 0; i < Math.max(a.length, b.length); i++) {
  const x = a[i] || 0, y = b[i] || 0;
  if (x !== y) return x < y;
}
return false;`,
    String.raw`a = [int(x) for x in v.split(".")]
b = [int(x) for x in minimum.split(".")]
for i in range(max(len(a), len(b))):
    x = a[i] if i < len(a) else 0
    y = b[i] if i < len(b) else 0
    if x != y:
        return x < y
return False`, 'Compare as numbers, not text: "1.10" is newer than "1.9".'],
  ['cleanHostList', 'hosts', 'normalise a DNS inventory: lower-case, remove a trailing dot, drop duplicates, sort A→Z.', [[['A.example.com.', 'a.example.com', 'B.example.com'], ['a.example.com', 'b.example.com']], [[], []]],
    String.raw`return [...new Set(hosts.map(h => h.toLowerCase().replace(/\.$/, '')))].sort();`,
    String.raw`return sorted({h.lower().rstrip(".") for h in hosts})`, 'Normalise first, then deduplicate.'],
]);
