/* ===================== Developer Toolkit Labs, part 1 (Nova Code Forge 24.0) =====================
   The small utilities every developer ends up writing. JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const A = o => F(Object.assign({ track: 'Developer Toolkit Labs', pre: 'dv-' }, o));

  A({ title: 'Parse a conventional commit', js: 'parseCommit', py: 'parse_commit', params: 'msg',
    idea: '<b>Conventional Commits</b> give commit messages a machine-readable shape: <code>type(scope)!: subject</code>. The <code>type</code> (feat, fix, docs, chore…) says what kind of change it is, the optional <code>(scope)</code> says where, and a <code>!</code> before the colon marks a <b>breaking change</b>. Release tools read these to build changelogs and choose the next version. Anything that does not fit the shape is type <code>other</code>.',
    ex: '<code>feat(api)!: add x</code> → type feat, scope api, breaking, subject “add x”',
    warn: 'The type must be lowercase letters only; “Merge branch: x” is not a conventional type.',
    key: 'Split at the first “: ”, then read the header.',
    task: 'return an object with <code>type</code>, <code>scope</code> (empty if none), <code>breaking</code> (true/false) and <code>subject</code>.',
    t: [['feat(api)!: add x', { type: 'feat', scope: 'api', breaking: true, subject: 'add x' }], ['fix: typo', { type: 'fix', scope: '', breaking: false, subject: 'typo' }], ['update stuff', { type: 'other', scope: '', breaking: false, subject: 'update stuff' }], ['docs(readme): fix links', { type: 'docs', scope: 'readme', breaking: false, subject: 'fix links' }], ['Merge branch: x', { type: 'other', scope: '', breaking: false, subject: 'Merge branch: x' }], ['chore!: drop node 16', { type: 'chore', scope: '', breaking: true, subject: 'drop node 16' }]],
    jsSol: `const other = { type: 'other', scope: '', breaking: false, subject: msg };
const i = msg.indexOf(': ');
if (i < 0) return other;
let head = msg.slice(0, i);
const subject = msg.slice(i + 2);
let breaking = false;
if (head.endsWith('!')) { breaking = true; head = head.slice(0, -1); }
let scope = '', type = head;
const p = head.indexOf('(');
if (p >= 0) {
  if (!head.endsWith(')')) return other;
  type = head.slice(0, p);
  scope = head.slice(p + 1, -1);
}
if (!type || ![...type].every(c => c >= 'a' && c <= 'z')) return other;
return { type, scope, breaking, subject };`,
    pySol: `other = {'type': 'other', 'scope': '', 'breaking': False, 'subject': msg}
i = msg.find(': ')
if i < 0:
    return other
head = msg[:i]
subject = msg[i + 2:]
breaking = False
if head.endswith('!'):
    breaking = True
    head = head[:-1]
scope = ''
type_ = head
p = head.find('(')
if p >= 0:
    if not head.endswith(')'):
        return other
    type_ = head[:p]
    scope = head[p + 1:-1]
if not type_ or not all('a' <= c <= 'z' for c in type_):
    return other
return {'type': type_, 'scope': scope, 'breaking': breaking, 'subject': subject}`,
    hint: 'Find “: ”. Strip a trailing “!”. If there is a “(”, the scope is inside the brackets. Check the type is only a–z.' });

  A({ title: 'Choose the next release bump', js: 'releaseBump', py: 'release_bump', params: 'commits',
    idea: 'With conventional commits a release tool can pick the next version by itself. Any <b>breaking</b> change (a “!” before the colon, or the words <code>BREAKING CHANGE</code> anywhere in the message) means a <b>major</b> bump. Otherwise any <code>feat</code> means <b>minor</b>. Otherwise any <code>fix</code> or <code>perf</code> means <b>patch</b>. Anything else (docs, chore, test) needs no release: <code>none</code>.',
    ex: '[“feat: a”, “fix: b”] → minor; [“docs: x”] → none',
    warn: 'The strongest rule wins: one breaking commit makes the whole release major.',
    key: 'Check major first, then minor, then patch.',
    task: 'return “major”, “minor”, “patch” or “none” for the list of commit messages.',
    t: [[['feat: a', 'fix: b'], 'minor'], [['fix: x'], 'patch'], [['feat!: y', 'fix: z'], 'major'], [['docs: a', 'chore: b'], 'none'], [[], 'none'], [['fix: a\n\nBREAKING CHANGE: db'], 'major'], [['perf(x): faster'], 'patch']],
    jsSol: `let level = 0;
for (const msg of commits) {
  const head = msg.split('\\n')[0];
  const colon = head.indexOf(':');
  let type = head, breaking = msg.includes('BREAKING CHANGE');
  if (colon >= 0) {
    type = head.slice(0, colon);
    if (type.endsWith('!')) { breaking = true; type = type.slice(0, -1); }
  }
  const par = type.indexOf('(');
  if (par >= 0) type = type.slice(0, par);
  if (breaking) level = Math.max(level, 3);
  else if (type === 'feat') level = Math.max(level, 2);
  else if (type === 'fix' || type === 'perf') level = Math.max(level, 1);
}
return ['none', 'patch', 'minor', 'major'][level];`,
    pySol: `level = 0
for msg in commits:
    head = msg.split('\\n')[0]
    colon = head.find(':')
    type_ = head
    breaking = 'BREAKING CHANGE' in msg
    if colon >= 0:
        type_ = head[:colon]
        if type_.endswith('!'):
            breaking = True
            type_ = type_[:-1]
    par = type_.find('(')
    if par >= 0:
        type_ = type_[:par]
    if breaking:
        level = max(level, 3)
    elif type_ == 'feat':
        level = max(level, 2)
    elif type_ in ('fix', 'perf'):
        level = max(level, 1)
return ['none', 'patch', 'minor', 'major'][level]`,
    hint: 'Keep a level number 0–3 and raise it as you read each commit. Map the final number to a word.' });

  A({ title: 'Word-wrap text', js: 'wrapText', py: 'wrap_text', params: 'text, width',
    idea: 'Terminals, emails and commit messages wrap long lines at a fixed width. <b>Greedy word wrap</b> puts as many words as fit on each line, then starts a new line. A word longer than the width gets a line to itself (never cut a word in half).',
    ex: '“the quick brown fox” at width 10 → “the quick”, “brown fox”',
    warn: 'Count the space between words when checking whether a word still fits.',
    key: 'Add to the current line if line + space + word fits; else start a new line.',
    task: 'return a list of lines, none longer than <code>width</code> unless a single word is.',
    t: [['the quick brown fox', 10, ['the quick', 'brown fox']], ['a b c', 1, ['a', 'b', 'c']], ['', 5, []], ['supercalifragilistic is long', 10, ['supercalifragilistic', 'is long']], ['one two', 20, ['one two']], ['aaa bbb ccc', 7, ['aaa bbb', 'ccc']]],
    jsSol: `const lines = [];
let cur = '';
for (const w of text.split(' ').filter(Boolean)) {
  if (cur === '') cur = w;
  else if (cur.length + 1 + w.length <= width) cur += ' ' + w;
  else { lines.push(cur); cur = w; }
}
if (cur !== '') lines.push(cur);
return lines;`,
    pySol: `lines = []
cur = ''
for w in text.split():
    if cur == '':
        cur = w
    elif len(cur) + 1 + len(w) <= width:
        cur += ' ' + w
    else:
        lines.append(cur)
        cur = w
if cur != '':
    lines.append(cur)
return lines`,
    hint: 'Walk the words keeping a current line. If the next word does not fit, push the line and start a new one.' });

  A({ title: 'Normalize a file path', js: 'normalizePath', py: 'normalize_path', params: 'path',
    idea: 'Paths such as <code>/a/b/../c/./d</code> hide their real destination. <b>Normalizing</b> removes empty parts and <code>.</code>, and lets <code>..</code> cancel the folder before it. This matters for security: a web server that forgets to normalize can be tricked by <code>../../etc/passwd</code> into leaving its folder. An absolute path can never go above <code>/</code>; a relative path keeps leading <code>..</code>.',
    ex: '<code>/a/b/../c/./d</code> → <code>/a/c/d</code>; <code>a/../..</code> → <code>..</code>',
    warn: 'An empty relative result is <code>.</code>; an empty absolute result is <code>/</code>.',
    key: 'Use a stack of folder names.',
    task: 'return the normalized path.',
    t: [['/a/b/../c/./d', '/a/c/d'], ['/../a', '/a'], ['a//b/', 'a/b'], ['a/b/../../c', 'c'], ['../x', '../x'], ['a/../..', '..'], ['/', '/'], ['./', '.']],
    jsSol: `const abs = path.startsWith('/');
const stack = [];
for (const part of path.split('/')) {
  if (part === '' || part === '.') continue;
  if (part === '..') {
    if (stack.length && stack[stack.length - 1] !== '..') stack.pop();
    else if (!abs) stack.push('..');
  } else stack.push(part);
}
const joined = stack.join('/');
return abs ? '/' + joined : (joined || '.');`,
    pySol: `absolute = path.startswith('/')
stack = []
for part in path.split('/'):
    if part == '' or part == '.':
        continue
    if part == '..':
        if stack and stack[-1] != '..':
            stack.pop()
        elif not absolute:
            stack.append('..')
    else:
        stack.append(part)
joined = '/'.join(stack)
return '/' + joined if absolute else (joined or '.')`,
    hint: 'Push names onto a stack; “..” pops (or is kept when relative and nothing to pop).' });

  A({ title: 'Peak requests per second', js: 'peakRps', py: 'peak_rps', params: 'timestamps',
    idea: 'To size servers you need the <b>peak</b> load, not the average. Given request times in milliseconds, put each request into the one-second bucket it belongs to (<code>floor(ms / 1000)</code>) and find the busiest bucket.',
    ex: '[100, 200, 900, 1000, 1500, 2500] → second 0 has 3 requests: peak 3',
    warn: 'Time 1000 belongs to second 1, not second 0.',
    key: 'Count per bucket, return the largest count (0 if empty).',
    task: 'return the largest number of requests in any single one-second bucket.',
    t: [[[100, 200, 900, 1000, 1500, 2500], 3], [[], 0], [[5000], 1], [[0, 999, 1000, 1999, 2000], 2], [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 10]],
    jsSol: `const c = {};
let best = 0;
for (const ts of timestamps) {
  const k = Math.floor(ts / 1000);
  c[k] = (c[k] || 0) + 1;
  if (c[k] > best) best = c[k];
}
return best;`,
    pySol: `c = {}
best = 0
for ts in timestamps:
    k = ts // 1000
    c[k] = c.get(k, 0) + 1
    if c[k] > best:
        best = c[k]
return best`,
    hint: 'Use a dictionary from second number to count.' });

  A({ title: 'Luhn checksum', js: 'luhnValid', py: 'luhn_valid', params: 'num',
    idea: 'Payment card numbers, IMEI phone numbers and many ID numbers end in a <b>check digit</b> so typos are caught before anything is sent to a server. The <b>Luhn algorithm</b>: from the right, double every second digit (subtract 9 if the result is above 9), add everything up; the number is valid when the sum is a multiple of 10. Spaces are allowed; any other non-digit makes it invalid. Use only published test numbers when experimenting.',
    ex: '<code>79927398713</code> is valid; <code>79927398710</code> is not',
    warn: 'This only detects typing mistakes. It does not prove a card exists.',
    key: 'Double every second digit from the right.',
    task: 'return true if <code>num</code> (digits and spaces) passes the Luhn check. Empty or non-digit input is false.',
    t: [['79927398713', true], ['79927398710', false], ['4111 1111 1111 1111', true], ['4111111111111112', false], ['1234567812345670', true], ['12a4', false], ['', false], ['18', true]],
    jsSol: `const s = num.split(' ').join('');
if (!s || ![...s].every(c => c >= '0' && c <= '9')) return false;
let sum = 0;
for (let i = 0; i < s.length; i++) {
  let d = Number(s[s.length - 1 - i]);
  if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
  sum += d;
}
return sum % 10 === 0;`,
    pySol: `s = num.replace(' ', '')
if not s or not all('0' <= c <= '9' for c in s):
    return False
total = 0
for i in range(len(s)):
    d = int(s[len(s) - 1 - i])
    if i % 2 == 1:
        d *= 2
        if d > 9:
            d -= 9
    total += d
return total % 10 == 0`,
    hint: 'Walk from the right with index i. If i is odd, double the digit (minus 9 if over 9).' });

  A({ title: 'ISO 8601 duration to seconds', js: 'parseIsoDuration', py: 'parse_iso_duration', params: 's',
    idea: 'APIs (YouTube, calendars, JSON schemas) write durations like <code>PT1H30M</code>. The <b>ISO 8601</b> format starts with <code>P</code>; date parts (<code>W</code> weeks, <code>D</code> days) come next; then <code>T</code> and time parts (<code>H</code> hours, <code>M</code> minutes, <code>S</code> seconds). Note that <code>M</code> means months before the T but minutes after it; here only weeks, days, hours, minutes and seconds appear.',
    ex: '<code>PT1H30M15S</code> = 5415; <code>P1DT2H</code> = 93600',
    warn: 'Return -1 for text that does not start with P.',
    key: 'Read a number, then the letter that follows it tells its unit.',
    task: 'return the total number of seconds, or -1 if <code>s</code> does not start with “P”.',
    t: [['PT1H30M', 5400], ['PT1H30M15S', 5415], ['P1DT2H', 93600], ['PT45S', 45], ['P2D', 172800], ['PT90M', 5400], ['P1W', 604800], ['abc', -1]],
    jsSol: `if (!s.startsWith('P')) return -1;
const unit = { W: 604800, D: 86400, H: 3600, M: 60, S: 1 };
let total = 0, num = '';
for (const c of s.slice(1)) {
  if (c === 'T') continue;
  if (c >= '0' && c <= '9') num += c;
  else { total += Number(num || 0) * (unit[c] || 0); num = ''; }
}
return total;`,
    pySol: `if not s.startswith('P'):
    return -1
unit = {'W': 604800, 'D': 86400, 'H': 3600, 'M': 60, 'S': 1}
total = 0
num = ''
for c in s[1:]:
    if c == 'T':
        continue
    if '0' <= c <= '9':
        num += c
    else:
        total += int(num or 0) * unit.get(c, 0)
        num = ''
return total`,
    hint: 'Collect digits; when you meet a letter, multiply the number by that unit’s seconds.' });

  A({ title: 'Disk usage alerts from df', js: 'diskAlerts', py: 'disk_alerts', params: 'lines, threshold',
    idea: 'The Linux command <code>df -h</code> prints one line per disk: <code>Filesystem Size Used Avail Use% Mounted</code>. Monitoring scripts parse it and warn before a disk fills (a full disk crashes databases and logs). Skip the header line. A disk triggers an alert when its <code>Use%</code> is at or above the threshold. List the alerting mount points with the fullest first (ties alphabetically).',
    ex: '“/dev/sda1 100G 90G 10G 90% /” at threshold 80 → alert for “/”',
    warn: 'The header’s “Use%” is not a number: skip it.',
    key: 'Column 5 is the percentage, column 6 is the mount point.',
    task: 'return the mount points whose use is ≥ <code>threshold</code>, fullest first.',
    t: [[['Filesystem Size Used Avail Use% Mounted on', '/dev/sda1 100G 90G 10G 90% /', '/dev/sdb1 50G 10G 40G 20% /data', 'tmpfs 2G 1G 1G 50% /run'], 80, ['/']], [['Filesystem Size Used Avail Use% Mounted on', '/dev/sda1 100G 90G 10G 90% /', '/dev/sdb1 50G 10G 40G 20% /data', 'tmpfs 2G 1G 1G 50% /run'], 50, ['/', '/run']], [['Filesystem Size Used Avail Use% Mounted on', '/dev/sda1 100G 90G 10G 90% /'], 95, []], [['Filesystem Size Used Avail Use% Mounted on', '/dev/sda1 100G 90G 10G 90% /', '/dev/sdb1 50G 10G 40G 20% /data', 'tmpfs 2G 1G 1G 50% /run'], 20, ['/', '/run', '/data']]],
    jsSol: `const hits = [];
for (const line of lines) {
  const f = line.split(' ').filter(Boolean);
  if (f.length < 6 || !f[4].endsWith('%')) continue;
  const use = Number(f[4].slice(0, -1));
  if (Number.isNaN(use)) continue;
  if (use >= threshold) hits.push([use, f[5]]);
}
hits.sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0));
return hits.map(h => h[1]);`,
    pySol: `hits = []
for line in lines:
    f = line.split()
    if len(f) < 6 or not f[4].endswith('%'):
        continue
    if not f[4][:-1].isdigit():
        continue
    use = int(f[4][:-1])
    if use >= threshold:
        hits.append((use, f[5]))
hits.sort(key=lambda h: (-h[0], h[1]))
return [h[1] for h in hits]`,
    hint: 'Split each line on spaces, use fields 4 and 5. Skip lines where field 4 is not a number followed by %.' });

  A({ title: 'Expand ${VAR} and ${VAR:-default}', js: 'expandVars', py: 'expand_vars', params: 'text, env',
    idea: 'Shell scripts, Dockerfiles, compose files and CI configs let you write <code>${NAME}</code> and <code>${NAME:-fallback}</code>. The first is replaced by the variable’s value (empty if unset). The second uses the <b>fallback</b> when the variable is unset <i>or empty</i>. An unfinished <code>${</code> with no closing brace is left as plain text.',
    ex: '<code>${A:-x}</code> with A unset → x; with A=1 → 1',
    warn: 'A lone <code>$</code> that is not followed by <code>{</code> stays as it is.',
    key: 'Scan for “${”, find the next “}”, decide the replacement.',
    task: 'return <code>text</code> with every variable reference replaced using the <code>env</code> object.',
    t: [['Hello ${NAME}', { NAME: 'Ana' }, 'Hello Ana'], ['${A:-x}', {}, 'x'], ['${A:-x}', { A: '' }, 'x'], ['${A:-x}', { A: '1' }, '1'], ['${MISSING}', {}, ''], ['a${B}c${B}', { B: '-' }, 'a-c-'], ['$5 and ${A', { A: '1' }, '$5 and ${A'], ['no vars', {}, 'no vars']],
    jsSol: `const open = '$' + '{';
let out = '', i = 0;
while (i < text.length) {
  const s = text.indexOf(open, i);
  if (s < 0) break;
  const e = text.indexOf('}', s);
  if (e < 0) break;
  out += text.slice(i, s);
  const inner = text.slice(s + 2, e);
  const d = inner.indexOf(':-');
  const name = d >= 0 ? inner.slice(0, d) : inner;
  const fallback = d >= 0 ? inner.slice(d + 2) : '';
  const v = env[name];
  out += (v === undefined || v === '') ? fallback : String(v);
  i = e + 1;
}
return out + text.slice(i);`,
    pySol: `open_ = '$' + '{'
out = ''
i = 0
while i < len(text):
    s = text.find(open_, i)
    if s < 0:
        break
    e = text.find('}', s)
    if e < 0:
        break
    out += text[i:s]
    inner = text[s + 2:e]
    d = inner.find(':-')
    name = inner[:d] if d >= 0 else inner
    fallback = inner[d + 2:] if d >= 0 else ''
    v = env.get(name)
    out += fallback if (v is None or v == '') else str(v)
    i = e + 1
return out + text[i:]`,
    hint: 'Loop: find the next “${”, then the “}”. Copy the text before it, then the value (or fallback).' });

  A({ title: 'Join URL path pieces', js: 'joinPath', py: 'join_path', params: 'a, b',
    idea: 'Gluing a base URL to a path is a classic source of bugs: <code>http://x/api/</code> + <code>/v1</code> gives a double slash and <code>http://x/api</code> + <code>v1</code> loses a slash entirely. A good join leaves <b>exactly one</b> slash between the two parts.',
    ex: '<code>a/</code> + <code>/b</code> → <code>a/b</code>',
    warn: 'Only touch the slash at the join, not slashes elsewhere (like in <code>http://</code>).',
    key: 'Trim one side’s slashes, then add one back.',
    task: 'return <code>a</code> and <code>b</code> joined with exactly one “/” between them.',
    t: [['a', 'b', 'a/b'], ['a/', 'b', 'a/b'], ['a', '/b', 'a/b'], ['a/', '/b', 'a/b'], ['http://h/api/', '/v1/users', 'http://h/api/v1/users']],
    jsSol: `let x = a, y = b;
while (x.endsWith('/')) x = x.slice(0, -1);
while (y.startsWith('/')) y = y.slice(1);
return x + '/' + y;`,
    pySol: `return a.rstrip('/') + '/' + b.lstrip('/')`,
    hint: 'Remove trailing slashes from a, leading slashes from b, then put one “/” between.' });

  A({ title: 'Parse a query string', js: 'parseQuery', py: 'parse_query', params: 'qs',
    idea: 'After the “?” in a URL come <code>key=value</code> pairs separated by <code>&amp;</code>. A key can repeat (<code>a=1&amp;a=2</code>), so keep a <b>list</b> of values for each key. In query strings <code>+</code> means a space and <code>%20</code> is a space too (<code>%XX</code> is a byte in hex). A key with no “=” has an empty value. Only split on the <i>first</i> “=”.',
    ex: '<code>q=hello%20world&amp;x=a+b</code> → q: [“hello world”], x: [“a b”]',
    warn: 'A leading “?” is not part of the first key.',
    key: 'Split on “&”, then on the first “=”; decode each piece.',
    task: 'return an object mapping each key to the list of its decoded values.',
    t: [['a=1&b=2', { a: ['1'], b: ['2'] }], ['a=1&a=2', { a: ['1', '2'] }], ['q=hello%20world&x=a+b', { q: ['hello world'], x: ['a b'] }], ['', {}], ['flag', { flag: [''] }], ['a=1=2', { a: ['1=2'] }], ['?z=9', { z: ['9'] }]],
    jsSol: `if (qs.startsWith('?')) qs = qs.slice(1);
const dec = s => decodeURIComponent(s.split('+').join(' '));
const out = {};
for (const pair of qs.split('&')) {
  if (!pair) continue;
  const e = pair.indexOf('=');
  const k = dec(e < 0 ? pair : pair.slice(0, e));
  const v = e < 0 ? '' : dec(pair.slice(e + 1));
  (out[k] = out[k] || []).push(v);
}
return out;`,
    pySol: `from urllib.parse import unquote
if qs.startswith('?'):
    qs = qs[1:]
def dec(s):
    return unquote(s.replace('+', ' '))
out = {}
for pair in qs.split('&'):
    if not pair:
        continue
    e = pair.find('=')
    k = dec(pair if e < 0 else pair[:e])
    v = '' if e < 0 else dec(pair[e + 1:])
    out.setdefault(k, []).append(v)
return out`,
    hint: 'For each pair, split at the first “=”. Replace “+” with space, then percent-decode.' });

  A({ title: 'Build a query string', js: 'buildQuery', py: 'build_query', params: 'obj',
    idea: 'The reverse job: turn an object into <code>key=value&amp;key=value</code>. Sort the keys so the same data always makes the same URL (good for caching and signatures). A list value repeats the key. Every key and value must be <b>percent-encoded</b> so characters like <code>&amp;</code>, <code>=</code> and spaces cannot break the string.',
    ex: '{q: “hello world”, t: [“x”, “y”]} → <code>q=hello%20world&amp;t=x&amp;t=y</code>',
    warn: 'Encode the pieces, not the “=” and “&amp;” you add yourself.',
    key: 'Sort keys, encode, join with “&”.',
    task: 'return the query string (no leading “?”). An empty object gives an empty string.',
    t: [[{ b: 2, a: 1 }, 'a=1&b=2'], [{ q: 'hello world' }, 'q=hello%20world'], [{ t: ['x', 'y'] }, 't=x&t=y'], [{}, ''], [{ a: '1&2' }, 'a=1%262']],
    jsSol: `const parts = [];
for (const k of Object.keys(obj).sort()) {
  const vals = Array.isArray(obj[k]) ? obj[k] : [obj[k]];
  for (const v of vals) parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(String(v)));
}
return parts.join('&');`,
    pySol: `from urllib.parse import quote
parts = []
for k in sorted(obj.keys()):
    vals = obj[k] if isinstance(obj[k], list) else [obj[k]]
    for v in vals:
        parts.append(quote(str(k), safe='') + '=' + quote(str(v), safe=''))
return '&'.join(parts)`,
    hint: 'For each sorted key, wrap a non-list value in a list, then add an encoded key=value for each item.' });

  A({ title: 'Longest common subsequence (diff)', js: 'lcsLength', py: 'lcs_length', params: 'a, b',
    idea: 'How does <code>git diff</code> decide which lines changed? It finds the <b>longest common subsequence</b> (LCS): the longest run of items that appear in both texts in the same order (not necessarily next to each other). Everything else is an addition or deletion. A table of size (len a + 1) × (len b + 1) solves it: if the current items match, take the diagonal + 1, otherwise take the larger of up and left.',
    ex: 'LCS of <code>AGGTAB</code> and <code>GXTXAYB</code> is <code>GTAB</code>: length 4',
    warn: 'A subsequence is not a substring: the letters may have gaps.',
    key: 'Dynamic programming: table[i][j] from table[i-1][j-1], [i-1][j], [i][j-1].',
    task: 'return the length of the longest common subsequence of strings <code>a</code> and <code>b</code>.',
    t: [['ABCBDAB', 'BDCABA', 4], ['', 'abc', 0], ['abc', 'abc', 3], ['abc', 'def', 0], ['AGGTAB', 'GXTXAYB', 4]],
    jsSol: `const t = [];
for (let i = 0; i <= a.length; i++) t.push(new Array(b.length + 1).fill(0));
for (let i = 1; i <= a.length; i++) {
  for (let j = 1; j <= b.length; j++) {
    t[i][j] = a[i - 1] === b[j - 1] ? t[i - 1][j - 1] + 1 : Math.max(t[i - 1][j], t[i][j - 1]);
  }
}
return t[a.length][b.length];`,
    pySol: `t = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
for i in range(1, len(a) + 1):
    for j in range(1, len(b) + 1):
        if a[i - 1] == b[j - 1]:
            t[i][j] = t[i - 1][j - 1] + 1
        else:
            t[i][j] = max(t[i - 1][j], t[i][j - 1])
return t[len(a)][len(b)]`,
    hint: 'Fill a grid of zeros. Equal letters: diagonal + 1. Otherwise the bigger of the cell above and the cell to the left.' });

  A({ title: 'Command palette fuzzy match', js: 'subsequenceMatch', py: 'subsequence_match', params: 'query, text',
    idea: 'Editors such as VS Code and this one let you type <code>gp</code> and find “<b>g</b>it <b>p</b>ush”. This <b>fuzzy match</b> checks that the query letters appear in the text <b>in order</b>, but not necessarily next to each other, ignoring case. An empty query matches everything.',
    ex: '<code>gp</code> matches “git push”; <code>gpl</code> does not',
    warn: 'Order matters: <code>cba</code> does not match “abc”.',
    key: 'Walk the text once, advancing in the query when letters match.',
    task: 'return true if every letter of <code>query</code> appears in <code>text</code> in order (case-insensitive).',
    t: [['gp', 'git push', true], ['gpl', 'git push', false], ['', 'x', true], ['abc', 'aXbXc', true], ['cba', 'abc', false], ['GIT', 'git status', true]],
    jsSol: `const q = query.toLowerCase(), t = text.toLowerCase();
let i = 0;
for (const c of t) { if (i < q.length && c === q[i]) i++; }
return i === q.length;`,
    pySol: `q = query.lower()
t = text.lower()
i = 0
for c in t:
    if i < len(q) and c == q[i]:
        i += 1
return i == len(q)`,
    hint: 'Keep an index into the query. Advance it each time the current text letter equals the next query letter.' });

  A({ title: 'Merge overlapping time windows', js: 'mergeIntervals', py: 'merge_intervals', params: 'intervals',
    idea: 'Two outages that overlap are really one outage. Maintenance windows, meeting rooms and cache ranges all need <b>interval merging</b>: sort the intervals by start, then sweep; if the next interval starts at or before the end of the current one, extend the current one, otherwise begin a new one. Touching intervals (<code>[1,4]</code> and <code>[4,5]</code>) merge.',
    ex: '[[1,3],[2,6],[8,10]] → [[1,6],[8,10]]',
    warn: 'The input may be in any order; sort first.',
    key: 'Sort by start, then extend or start a new interval.',
    task: 'return the merged list of <code>[start, end]</code> pairs, sorted.',
    t: [[[[1, 3], [2, 6], [8, 10]], [[1, 6], [8, 10]]], [[[1, 4], [4, 5]], [[1, 5]]], [[], []], [[[5, 6], [1, 2]], [[1, 2], [5, 6]]], [[[1, 10], [2, 3], [4, 5]], [[1, 10]]]],
    jsSol: `const sorted = intervals.map(p => [p[0], p[1]]).sort((x, y) => x[0] - y[0]);
const out = [];
for (const p of sorted) {
  if (out.length && p[0] <= out[out.length - 1][1]) out[out.length - 1][1] = Math.max(out[out.length - 1][1], p[1]);
  else out.push(p);
}
return out;`,
    pySol: `srt = sorted([[p[0], p[1]] for p in intervals], key=lambda p: p[0])
out = []
for p in srt:
    if out and p[0] <= out[-1][1]:
        out[-1][1] = max(out[-1][1], p[1])
    else:
        out.append(p)
return out`,
    hint: 'Sort by start. Compare each interval’s start with the end of the last merged one.' });

  A({ title: 'Top N most frequent items', js: 'topN', py: 'top_n', params: 'items, n',
    idea: 'Which pages get the most hits? Which error appears most? Counting and ranking is the heart of log analysis. Count each distinct item, sort by count (highest first), break ties <b>alphabetically</b> so the result is stable, and keep the first <code>n</code>.',
    ex: '[a, b, a, c, b, a] with n=2 → [a, b]',
    warn: 'If fewer than n distinct items exist, return them all.',
    key: 'Count, sort by (−count, name), slice.',
    task: 'return the list of the <code>n</code> most frequent items, most frequent first.',
    t: [[['a', 'b', 'a', 'c', 'b', 'a'], 2, ['a', 'b']], [['x', 'y'], 5, ['x', 'y']], [[], 3, []], [['b', 'a'], 1, ['a']], [['err', 'ok', 'ok', 'err', 'warn'], 2, ['err', 'ok']]],
    jsSol: `const c = {};
for (const x of items) c[x] = (c[x] || 0) + 1;
return Object.keys(c).sort((p, q) => c[q] - c[p] || (p < q ? -1 : p > q ? 1 : 0)).slice(0, n);`,
    pySol: `c = {}
for x in items:
    c[x] = c.get(x, 0) + 1
return sorted(c.keys(), key=lambda k: (-c[k], k))[:n]`,
    hint: 'Build a count dictionary, sort the keys by count descending then name, and take the first n.' });
})();
