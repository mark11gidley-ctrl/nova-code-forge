/* ===================== Cloud and DevOps Labs, part 4: operations and security (Nova Code Forge 23.0) =====================
   HTTP headers, secrets hygiene, health, logging and small web utilities. JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const A = o => F(Object.assign({ track: 'Cloud and DevOps Labs', pre: 'cl-' }, o));

  A({ title: 'Parse an Authorization header', js: 'parseAuthHeader', py: 'parse_auth_header', params: 'h',
    idea: 'Every API call carries credentials in the <code>Authorization</code> header: <code>Bearer eyJ…</code> for tokens, <code>Basic dXNlcjpwYXNz</code> for a username and password, or a custom scheme. The scheme name is case-insensitive; the credentials are everything after the first run of spaces. A header with a scheme but no credentials is invalid. Gateways parse this before they decide whether to look the token up.',
    ex: '<code>Bearer abc.def</code> → scheme “bearer”, value “abc.def”',
    warn: 'Never log the value. Return null/None when the scheme or credentials are missing.',
    key: 'scheme = first word (lower-case), value = the rest.',
    task: 'return <code>{scheme, value}</code> or null/None.',
    t: [['Bearer abc.def', { scheme: 'bearer', value: 'abc.def' }], ['basic dXNlcjpwYXNz', { scheme: 'basic', value: 'dXNlcjpwYXNz' }], ['Bearer', null], ['', null], ['  token   xyz  ', { scheme: 'token', value: 'xyz' }]],
    jsSol: `const s = h.trim();
const i = s.indexOf(' ');
if (i < 0) return null;
const value = s.slice(i + 1).trim();
if (!value) return null;
return { scheme: s.slice(0, i).toLowerCase(), value };`,
    pySol: `s = h.strip()
i = s.find(' ')
if i < 0:
    return None
value = s[i + 1:].strip()
if not value:
    return None
return {'scheme': s[:i].lower(), 'value': value}`,
    hint: 'Trim, find the first space, lower-case what is before it, trim what is after it; empty value means null.' });

  A({ title: 'Is this a valid hostname?', js: 'isValidHostname', py: 'is_valid_hostname', params: 'name',
    idea: 'Before you create a DNS record, issue a certificate or fetch a URL, check the <b>hostname</b>. The rules (RFC 1123): the whole name is at most 253 characters; it is made of labels separated by dots; each label is 1–63 characters of letters, digits and hyphens, and must not start or end with a hyphen. Underscores, empty labels (<code>a..b</code>) and spaces are invalid. Upper and lower case are the same name.',
    ex: '<code>a-b.example.co.uk</code> valid · <code>-bad.com</code> invalid · <code>under_score.com</code> invalid',
    warn: 'Check every label, not just the whole string.',
    key: 'labels of 1–63 [A-Za-z0-9-], no leading or trailing hyphen.',
    task: 'return true if <code>name</code> is a valid hostname.',
    t: [['example.com', true], ['a-b.example.co.uk', true], ['-bad.com', false], ['bad-.com', false], ['under_score.com', false], ['a..b', false], ['', false], ['a'.repeat(64) + '.com', false], ['a'.repeat(63) + '.com', true], ['localhost', true], ['EXAMPLE.COM', true]],
    jsSol: `if (!name || name.length > 253) return false;
for (const label of name.split('.')) {
  if (label.length < 1 || label.length > 63) return false;
  if (label[0] === '-' || label[label.length - 1] === '-') return false;
  for (const ch of label) {
    const ok = (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || (ch >= '0' && ch <= '9') || ch === '-';
    if (!ok) return false;
  }
}
return true;`,
    pySol: `if not name or len(name) > 253:
    return False
for label in name.split('.'):
    if len(label) < 1 or len(label) > 63:
        return False
    if label[0] == '-' or label[-1] == '-':
        return False
    for ch in label:
        ok = ('a' <= ch <= 'z') or ('A' <= ch <= 'Z') or ('0' <= ch <= '9') or ch == '-'
        if not ok:
            return False
return True`,
    hint: 'Check total length, then split on dots and test each label’s length, its first/last character and every character.' });

  A({ title: 'Parse a Content-Security-Policy', js: 'parseCsp', py: 'parse_csp', params: 'header',
    idea: 'A <b>Content-Security-Policy</b> header tells the browser where a page may load scripts, images and frames from; it is one of the strongest defences against XSS. It is a list of <i>directives</i> separated by semicolons: <code>default-src \'self\'; img-src https://a.com data:</code>. Each directive is a name followed by zero or more sources. Parse it into an object mapping the lower-cased directive name to its list of sources, skipping empty parts. Security scanners and CDNs do exactly this.',
    ex: '<code>img-src https://a.com data:</code> → <code>{"img-src": ["https://a.com", "data:"]}</code>',
    warn: 'A directive can have no sources at all (for example <code>upgrade-insecure-requests</code>).',
    key: 'split on “;”, then on spaces.',
    task: 'return an object/dict from directive name to list of sources.',
    t: [["default-src 'self'; img-src https://a.com data:", { 'default-src': ["'self'"], 'img-src': ['https://a.com', 'data:'] }], ['', {}], ["script-src 'none'; ;", { 'script-src': ["'none'"] }], ['Upgrade-Insecure-Requests', { 'upgrade-insecure-requests': [] }]],
    jsSol: `const out = {};
for (const part of header.split(';')) {
  const words = part.split(' ').filter(Boolean);
  if (!words.length) continue;
  out[words[0].toLowerCase()] = words.slice(1);
}
return out;`,
    pySol: `out = {}
for part in header.split(';'):
    words = part.split()
    if not words:
        continue
    out[words[0].lower()] = words[1:]
return out`,
    hint: 'Split on ";", split each part on spaces, first word (lower-cased) is the key, the rest is the list.' });

  A({ title: 'CORS origin check', js: 'corsAllowed', py: 'cors_allowed', params: 'origin, allowed',
    idea: '<b>CORS</b> decides which websites may call your API from a browser. The server answers with <code>Access-Control-Allow-Origin</code>. The safe pattern is an <b>allow-list</b>: if the request’s <code>Origin</code> matches an allowed entry, echo that exact origin back; otherwise send nothing. Entries may be exact (<code>https://app.example.com</code>), a wildcard subdomain (<code>https://*.example.com</code>) or <code>*</code> for everyone. A wildcard subdomain needs something in place of the star, and the dot matters: <code>evilexample.com</code> must not match <code>*.example.com</code>.',
    ex: '<code>https://a.example.com</code> matches <code>https://*.example.com</code>; <code>https://example.com</code> does not',
    warn: 'Never reflect any origin blindly, especially with credentials.',
    key: 'exact match, or prefix + something + suffix around the “*”.',
    task: 'return the value for the header (the origin, or "*"), or null/None if not allowed.',
    t: [['https://app.example.com', ['https://app.example.com'], 'https://app.example.com'], ['https://evil.com', ['https://app.example.com'], null], ['https://a.example.com', ['https://*.example.com'], 'https://a.example.com'], ['https://example.com', ['https://*.example.com'], null], ['http://a.example.com', ['https://*.example.com'], null], ['https://x.com', ['*'], '*'], ['https://x.com', [], null], ['https://evilexample.com', ['https://*.example.com'], null]],
    jsSol: `for (const a of allowed) {
  if (a === '*') return '*';
  if (a === origin) return origin;
  const i = a.indexOf('*');
  if (i >= 0) {
    const pre = a.slice(0, i), suf = a.slice(i + 1);
    if (origin.startsWith(pre) && origin.endsWith(suf) && origin.length > pre.length + suf.length) return origin;
  }
}
return null;`,
    pySol: `for a in allowed:
    if a == '*':
        return '*'
    if a == origin:
        return origin
    i = a.find('*')
    if i >= 0:
        pre = a[:i]
        suf = a[i + 1:]
        if origin.startswith(pre) and origin.endswith(suf) and len(origin) > len(pre) + len(suf):
            return origin
return None`,
    hint: 'For each allowed entry: "*" returns "*"; equal returns origin; with a star check startswith(prefix), endswith(suffix) and that something sits between.' });

  A({ title: 'Mask a secret for logs', js: 'maskSecret', py: 'mask_secret', params: 's',
    idea: 'Secrets leak through logs, error pages and screenshots. When you must show one (so a person can tell which key it is), <b>mask</b> it: keep only the last 4 characters and replace the rest with stars, keeping the length. If the secret is 4 characters or fewer, mask all of it, because showing the end would reveal too much. Better still, do not log secrets at all, and rotate any that already leaked.',
    ex: '<code>sk-abcdef123456</code> → <code>***********3456</code>',
    warn: 'Short secrets are masked completely.',
    key: 'stars for all but the last 4 characters.',
    task: 'return the masked text.',
    t: [['sk-abcdef123456', '*'.repeat(11) + '3456'], ['abcd', '****'], ['', ''], ['12345', '*2345'], ['ab', '**']],
    jsSol: `if (s.length <= 4) return '*'.repeat(s.length);
return '*'.repeat(s.length - 4) + s.slice(-4);`,
    pySol: `if len(s) <= 4:
    return '*' * len(s)
return '*' * (len(s) - 4) + s[-4:]`,
    hint: 'If length <= 4 return all stars; otherwise stars for length-4 characters plus the last four.' });

  A({ title: 'Find leaked AWS access keys', js: 'findAwsKeys', py: 'find_aws_keys', params: 'text',
    idea: 'Secret scanners (GitHub secret scanning, gitleaks, trufflehog) search code for tokens with a recognisable shape. An <b>AWS access key id</b> starts with <code>AKIA</code> followed by 16 more upper-case letters or digits (20 characters in all). Scan the text line by line and report the 1-based numbers of lines that contain such a key. A real scanner also checks entropy and context, but a leaked key found this way must be revoked at once: removing it from the latest commit is not enough because history keeps it.',
    ex: 'a line <code>key=AKIAIOSFODNN7EXAMPLE</code> is found; <code>AKIA123</code> is too short; lower-case does not match',
    warn: 'Look at the 16 characters <i>after</i> “AKIA”; every one must be A–Z or 0–9.',
    key: 'find “AKIA” and check the next 16 characters.',
    task: 'return the list of 1-based line numbers that contain an access key id.',
    t: [['a\nkey=AKIAIOSFODNN7EXAMPLE\nb', [2]], ['nothing here', []], ['AKIA123', []], ['AKIAIOSFODNN7EXAMPLE\nx\nid: AKIAABCDEFGHIJKLMNOP', [1, 3]], ['akiaiosfodnn7example', []], ['', []]],
    jsSol: `const out = [];
const lines = text.split('\\n');
for (let n = 0; n < lines.length; n++) {
  const line = lines[n];
  let from = 0, hit = false;
  while (true) {
    const i = line.indexOf('AKIA', from);
    if (i < 0) break;
    const rest = line.slice(i + 4, i + 20);
    if (rest.length === 16 && [...rest].every(ch => (ch >= 'A' && ch <= 'Z') || (ch >= '0' && ch <= '9'))) { hit = true; break; }
    from = i + 1;
  }
  if (hit) out.push(n + 1);
}
return out;`,
    pySol: `out = []
lines = text.split('\\n')
for n, line in enumerate(lines):
    start = 0
    hit = False
    while True:
        i = line.find('AKIA', start)
        if i < 0:
            break
        rest = line[i + 4:i + 20]
        if len(rest) == 16 and all(('A' <= ch <= 'Z') or ('0' <= ch <= '9') for ch in rest):
            hit = True
            break
        start = i + 1
    if hit:
        out.append(n + 1)
return out`,
    hint: 'For each line, look for "AKIA"; the next 16 characters must all be A-Z or 0-9. Collect the line numbers starting from 1.' });

  A({ title: 'Password entropy in bits', js: 'passwordEntropyBits', py: 'password_entropy_bits', params: 'pw',
    idea: '<b>Entropy</b> estimates how hard a password is to guess by brute force: <code>length × log₂(pool size)</code> bits. The pool is the number of characters an attacker must consider: 26 if you use lower-case letters, +26 for upper-case, +10 for digits, +32 for symbols. Each extra bit doubles the work. Length helps more than complexity: this estimate assumes random characters, so common words and patterns are far weaker than the number suggests. Return the whole number of bits (rounded down); an empty password has 0.',
    ex: '<code>abcdefgh</code>: 8 × log₂(26) ≈ 37.6 → 37 bits',
    warn: 'Count each character class once, however many characters it has.',
    key: 'floor(len × log2(pool))',
    task: 'return the estimated bits as a whole number.',
    t: [['abcdefgh', 37], ['Abcdefg1', 47], ['', 0], ['aaaa', 18], ['Tr0ub4dor&3', 72]],
    jsSol: `if (!pw) return 0;
let pool = 0;
if ([...pw].some(c => c >= 'a' && c <= 'z')) pool += 26;
if ([...pw].some(c => c >= 'A' && c <= 'Z')) pool += 26;
if ([...pw].some(c => c >= '0' && c <= '9')) pool += 10;
if ([...pw].some(c => !((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9')))) pool += 32;
return Math.floor(pw.length * Math.log2(pool));`,
    pySol: `import math
if not pw:
    return 0
pool = 0
if any('a' <= c <= 'z' for c in pw):
    pool += 26
if any('A' <= c <= 'Z' for c in pw):
    pool += 26
if any('0' <= c <= '9' for c in pw):
    pool += 10
if any(not (('a' <= c <= 'z') or ('A' <= c <= 'Z') or ('0' <= c <= '9')) for c in pw):
    pool += 32
return math.floor(len(pw) * math.log2(pool))`,
    hint: 'Work out the pool size from the character classes present, then floor(len * log2(pool)).' });

  A({ title: 'Which log files to delete?', js: 'rotateLogs', py: 'rotate_logs', params: 'files, keep',
    idea: 'Disks fill up, so logs are <b>rotated</b>: keep the newest few files and delete the rest (logrotate, cron jobs, cloud lifecycle rules). If the file names contain sortable dates (<code>app-2026-12-01.log</code>), sorting the names puts the oldest first. Keep the last <code>keep</code> files and return the names to delete, oldest first. Always double-check what a delete script will remove before you run it, and keep at least the logs you need for incident investigation and any legal retention period.',
    ex: 'files [b, a, c, d], keep 2 → delete [a, b]',
    warn: 'Do not change the caller’s list; sort a copy. keep = 0 deletes everything.',
    key: 'sort ascending; delete all but the last <code>keep</code>.',
    task: 'return the list of file names to delete, oldest first.',
    t: [[['b', 'a', 'c', 'd'], 2, ['a', 'b']], [['x'], 5, []], [[], 1, []], [['3', '1', '2'], 0, ['1', '2', '3']], [['app-2026-12-02.log', 'app-2026-12-01.log', 'app-2026-12-03.log'], 1, ['app-2026-12-01.log', 'app-2026-12-02.log']]],
    jsSol: `const s = files.slice().sort();
return s.slice(0, Math.max(0, s.length - keep));`,
    pySol: `s = sorted(files)
return s[:max(0, len(s) - keep)]`,
    hint: 'Sort a copy ascending and return everything except the last `keep` items.' });

  A({ title: 'Redact secrets in a log line', js: 'redactLog', py: 'redact_log', params: 'line',
    idea: 'Application logs often contain <code>key=value</code> pairs, and some values are secrets. A log shipper should <b>redact</b> them before the line leaves the machine. Split the line on spaces; for every piece of the form <code>name=value</code> whose name (any case) is <code>password</code>, <code>token</code>, <code>secret</code> or <code>apikey</code>, replace the value with <code>***</code>. Everything else is left exactly as it was. Redaction is a safety net: the better fix is not to log secrets.',
    ex: '<code>user=bob password=hunter2 ok</code> → <code>user=bob password=*** ok</code>',
    warn: 'Keep the original name and its case; only the value changes.',
    key: 'split on spaces, rewrite secret pairs, join again.',
    task: 'return the redacted line.',
    t: [['user=bob password=hunter2 ok', 'user=bob password=*** ok'], ['Token=abc', 'Token=***'], ['a=1', 'a=1'], ['no secrets here', 'no secrets here'], ['apikey=k1 secret=s2', 'apikey=*** secret=***']],
    jsSol: `const secret = ['password', 'token', 'secret', 'apikey'];
return line.split(' ').map(p => {
  const i = p.indexOf('=');
  if (i > 0 && secret.includes(p.slice(0, i).toLowerCase())) return p.slice(0, i + 1) + '***';
  return p;
}).join(' ');`,
    pySol: `secret = ['password', 'token', 'secret', 'apikey']
out = []
for p in line.split(' '):
    i = p.find('=')
    if i > 0 and p[:i].lower() in secret:
        out.append(p[:i + 1] + '***')
    else:
        out.append(p)
return ' '.join(out)`,
    hint: 'Split on a single space (to keep spacing), check each piece’s name before "=", and replace the value with ***.' });

  A({ title: 'Should this request be retried?', js: 'retryable', py: 'retryable', params: 'status, method, attempt, maxAttempts',
    idea: 'Retrying fixes temporary failures but can cause harm, such as charging a card twice. A sensible policy: never retry after the maximum number of attempts; retry only <i>temporary</i> statuses: <b>429</b> (too many requests), <b>502</b>, <b>503</b>, <b>504</b>; and, apart from 429, only for <b>idempotent</b> methods (GET, HEAD, PUT, DELETE, OPTIONS), because repeating those has the same effect. A 429 means the request was refused before it was processed, so it is safe for any method. Do not retry 4xx client errors or a plain 500. Methods are case-insensitive.',
    ex: '503 on GET (attempt 1 of 3) → yes; 503 on POST → no; 429 on POST → yes',
    warn: '<code>attempt</code> counts attempts already made.',
    key: 'attempt &lt; max AND (429 OR (502/503/504 AND idempotent)).',
    task: 'return true if the request should be retried.',
    t: [[503, 'GET', 1, 3, true], [503, 'POST', 1, 3, false], [429, 'POST', 1, 3, true], [500, 'GET', 1, 3, false], [503, 'get', 3, 3, false], [502, 'DELETE', 2, 3, true], [200, 'GET', 0, 3, false], [404, 'GET', 0, 3, false]],
    jsSol: `if (attempt >= maxAttempts) return false;
if (status === 429) return true;
if (![502, 503, 504].includes(status)) return false;
return ['GET', 'HEAD', 'PUT', 'DELETE', 'OPTIONS'].includes(method.toUpperCase());`,
    pySol: `if attempt >= max_attempts:
    return False
if status == 429:
    return True
if status not in (502, 503, 504):
    return False
return method.upper() in ('GET', 'HEAD', 'PUT', 'DELETE', 'OPTIONS')`,
    hint: 'Stop at the attempt limit; 429 retries; 502/503/504 retry only for idempotent methods; anything else does not.' });

  A({ title: 'Overall health from checks', js: 'healthStatus', py: 'health_status', params: 'checks',
    idea: 'A <code>/health</code> endpoint combines many checks (database, cache, disk, a third-party API) into one answer for load balancers and dashboards. Each check has a name, an <code>ok</code> flag and whether it is <code>critical</code>. If any <i>critical</i> check fails the service is <b>down</b> (take it out of rotation); if only non-critical checks fail it is <b>degraded</b> (still serving, raise an alert); if all pass it is <b>up</b>. Also list the failing check names, sorted, so the on-call person sees what to look at.',
    ex: 'database ok, cache failing (not critical) → degraded, failing [cache]',
    warn: 'A critical failure outranks non-critical ones.',
    key: 'critical fail → down; other fail → degraded; none → up.',
    task: 'return <code>{status, failing}</code>.',
    t: [[[{ name: 'db', ok: true, critical: true }, { name: 'cache', ok: false, critical: false }], { status: 'degraded', failing: ['cache'] }], [[{ name: 'db', ok: false, critical: true }], { status: 'down', failing: ['db'] }], [[], { status: 'up', failing: [] }], [[{ name: 'a', ok: true, critical: true }, { name: 'b', ok: true, critical: false }], { status: 'up', failing: [] }], [[{ name: 'z', ok: false, critical: false }, { name: 'a', ok: false, critical: true }], { status: 'down', failing: ['a', 'z'] }]],
    jsSol: `const bad = checks.filter(c => !c.ok);
const status = bad.some(c => c.critical) ? 'down' : bad.length ? 'degraded' : 'up';
return { status, failing: bad.map(c => c.name).sort() };`,
    pySol: `bad = [c for c in checks if not c['ok']]
if any(c['critical'] for c in bad):
    status = 'down'
elif bad:
    status = 'degraded'
else:
    status = 'up'
return {'status': status, 'failing': sorted(c['name'] for c in bad)}`,
    hint: 'Collect the failed checks. Any critical one means down; otherwise any failure means degraded; else up. Sort the names.' });

  A({ title: 'Slugify a title', js: 'slugify', py: 'slugify', params: 'text',
    idea: 'URLs, file names and Kubernetes resource names need <b>slugs</b>: lower-case, letters and digits only, words joined by single hyphens. Walk the characters: keep ASCII letters and digits (lower-cased); any other character (spaces, punctuation, accents) ends a word. Join the words with <code>-</code> with no leading or trailing hyphen. Accented letters are simply dropped here; real libraries transliterate them first (é → e).',
    ex: '<code>Hello, World!</code> → <code>hello-world</code>',
    warn: 'Several separators in a row make one hyphen; an all-symbol title gives an empty slug.',
    key: 'build words from [a-z0-9], join with "-".',
    task: 'return the slug.',
    t: [['Hello, World!', 'hello-world'], ['  A  B  ', 'a-b'], ['---', ''], ['Node.js 22 LTS', 'node-js-22-lts'], ['Über Café', 'ber-caf'], ['', '']],
    jsSol: `const words = [];
let cur = '';
for (const ch of text.toLowerCase()) {
  if ((ch >= 'a' && ch <= 'z') || (ch >= '0' && ch <= '9')) cur += ch;
  else if (cur) { words.push(cur); cur = ''; }
}
if (cur) words.push(cur);
return words.join('-');`,
    pySol: `words = []
cur = ''
for ch in text.lower():
    if ('a' <= ch <= 'z') or ('0' <= ch <= '9'):
        cur += ch
    elif cur:
        words.append(cur)
        cur = ''
if cur:
    words.append(cur)
return '-'.join(words)`,
    hint: 'Collect runs of a-z/0-9 as words (after lower-casing) and join them with "-".' });

  A({ title: 'Parse a Link header (pagination)', js: 'parseLinkHeader', py: 'parse_link_header', params: 'h',
    idea: 'APIs such as GitHub’s paginate with a <code>Link</code> header: <code>&lt;https://api.x/p?page=2&gt;; rel="next", &lt;https://api.x/p?page=5&gt;; rel="last"</code>. To fetch every page you read the <code>next</code> link until it disappears. Each entry is a URL inside angle brackets followed by parameters; you need the URL and the value of <code>rel</code>. Return an object from rel name to URL; skip entries you cannot read.',
    ex: 'the entry with rel=“next” gives the address of page 2',
    warn: 'The URL is between &lt; and &gt;; the relation is between the quotes after <code>rel=</code>.',
    key: 'split on commas; read &lt;url&gt; and rel="name".',
    task: 'return <code>{rel: url}</code> for every entry.',
    t: [['<https://api.x/p?page=2>; rel="next", <https://api.x/p?page=5>; rel="last"', { next: 'https://api.x/p?page=2', last: 'https://api.x/p?page=5' }], ['', {}], ['<u>; rel="prev"', { prev: 'u' }], ['garbage', {}]],
    jsSol: `const out = {};
for (const part of h.split(',')) {
  const s = part.trim();
  const a = s.indexOf('<'), b = s.indexOf('>'), r = s.indexOf('rel="');
  if (a < 0 || b < 0 || r < 0) continue;
  const e = s.indexOf('"', r + 5);
  if (e < 0) continue;
  out[s.slice(r + 5, e)] = s.slice(a + 1, b);
}
return out;`,
    pySol: `out = {}
for part in h.split(','):
    s = part.strip()
    a = s.find('<')
    b = s.find('>')
    r = s.find('rel="')
    if a < 0 or b < 0 or r < 0:
        continue
    e = s.find('"', r + 5)
    if e < 0:
        continue
    out[s[r + 5:e]] = s[a + 1:b]
return out`,
    hint: 'Split on commas. For each part take the text between < and > and the text between the quotes after rel=.' });

  A({ title: 'Count JSON log levels', js: 'jsonLinesStats', py: 'json_lines_stats', params: 'text',
    idea: 'Modern services write <b>JSON Lines</b>: one JSON object per line, each with a <code>level</code> field. Tools like Loki, CloudWatch and Elasticsearch count them to draw error-rate graphs. Parse each non-blank line; if it is an object with a text <code>level</code>, add one to the count for that level in lower case; every other non-blank line (invalid JSON, not an object, no level) counts as <b>invalid</b>. Return the counts and the number of invalid lines. Blank lines are ignored.',
    ex: '<code>{"level":"INFO"}</code> and <code>{"level":"info"}</code> both count under “info”',
    warn: 'A valid JSON line without a level is still invalid for this purpose.',
    key: 'try to parse; count by lower-cased level; everything else is invalid.',
    task: 'return <code>{counts, invalid}</code>.',
    t: [['{"level":"INFO"}\n{"level":"error"}\nnot json\n\n{"level":"info"}\n[1]\n{"x":1}', { counts: { info: 2, error: 1 }, invalid: 3 }], ['', { counts: {}, invalid: 0 }], ['{"level":"warn","m":"x"}', { counts: { warn: 1 }, invalid: 0 }], ['{"level":5}', { counts: {}, invalid: 1 }]],
    jsSol: `const counts = {};
let invalid = 0;
for (const raw of text.split('\\n')) {
  const line = raw.trim();
  if (!line) continue;
  let o;
  try { o = JSON.parse(line); } catch (e) { invalid++; continue; }
  if (o !== null && typeof o === 'object' && !Array.isArray(o) && typeof o.level === 'string') {
    const k = o.level.toLowerCase();
    counts[k] = (counts[k] || 0) + 1;
  } else invalid++;
}
return { counts, invalid };`,
    pySol: `import json
counts = {}
invalid = 0
for raw in text.split('\\n'):
    line = raw.strip()
    if not line:
        continue
    try:
        o = json.loads(line)
    except ValueError:
        invalid += 1
        continue
    if isinstance(o, dict) and isinstance(o.get('level'), str):
        k = o['level'].lower()
        counts[k] = counts.get(k, 0) + 1
    else:
        invalid += 1
return {'counts': counts, 'invalid': invalid}`,
    hint: 'For each non-blank line try to parse JSON. Count o.level (lower-cased) when it is an object with a string level; otherwise add to invalid.' });

  A({ title: 'ETag match (conditional requests)', js: 'etagMatch', py: 'etag_match', params: 'header, etag',
    idea: 'A browser or CDN can ask “send the file only if it changed” with <code>If-None-Match: "abc", "def"</code>. The server compares the list to the current <b>ETag</b>; on a match it answers <b>304 Not Modified</b> with no body, saving bandwidth. Rules: <code>*</code> matches anything; entries are comma-separated; for this comparison a weak tag <code>W/"abc"</code> equals the strong tag <code>"abc"</code>. An empty header matches nothing.',
    ex: '<code>W/"a"</code> matches <code>"a"</code>; <code>*</code> matches everything',
    warn: 'Strip the <code>W/</code> prefix from both sides before comparing.',
    key: 'any entry equals the tag (ignoring W/), or the header is *.',
    task: 'return true if the header matches the current etag.',
    t: [['"a", "b"', '"b"', true], ['W/"a"', '"a"', true], ['*', '"z"', true], ['"a"', '"b"', false], ['', '"a"', false], ['"a","b"', 'W/"b"', true]],
    jsSol: `const norm = s => { s = s.trim(); return s.startsWith('W/') ? s.slice(2) : s; };
if (header.trim() === '*') return true;
const want = norm(etag);
return header.split(',').some(p => p.trim() !== '' && norm(p) === want);`,
    pySol: `def norm(s):
    s = s.strip()
    return s[2:] if s.startswith('W/') else s
if header.strip() == '*':
    return True
want = norm(etag)
return any(p.strip() != '' and norm(p) == want for p in header.split(','))`,
    hint: 'Return true for "*". Otherwise split on commas, strip any "W/" from each entry and from the etag, and compare.' });
})();
