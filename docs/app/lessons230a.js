/* ===================== Cloud and DevOps Labs, part 1 (Nova Code Forge 23.0) =====================
   Small tools that cloud and operations engineers really write. JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const A = o => F(Object.assign({ track: 'Cloud and DevOps Labs', pre: 'cl-' }, o));

  A({ title: 'Cron expression matcher', js: 'cronMatches', py: 'cron_matches', params: 'expr, minute, hour, dom, month, dow',
    idea: 'Schedulers in every cloud (Linux cron, Kubernetes CronJobs, GitHub Actions, AWS EventBridge) use five-field <b>cron</b> expressions: <code>minute hour day-of-month month day-of-week</code>. Each field is a comma-separated list of parts. A part is <code>*</code> (every value), a number, a range <code>a-b</code>, or any of those with a step <code>/n</code> (<code>*/15</code> = every 15th, <code>10-30/10</code> = 10, 20, 30). A field matches when <i>any</i> part matches. Check all five fields against the given time.',
    ex: '<code>*/15 * * * *</code> matches minute 30 but not minute 31; <code>0 9 * * 1-5</code> = 09:00 on weekdays',
    warn: 'Ranges are inclusive. A bare number with a step (<code>5/10</code>) means “from 5 to the maximum, every 10”. Real cron has a special OR rule for day-of-month and day-of-week; here require every field to match.',
    key: 'Every field must match; a field matches if any comma part matches.',
    task: 'return true if the five-field cron expression <code>expr</code> fires at the given time. Value limits: minute 0–59, hour 0–23, dom 1–31, month 1–12, dow 0–6.',
    t: [['*/15 * * * *', 30, 10, 1, 1, 1, true], ['*/15 * * * *', 31, 10, 1, 1, 1, false], ['0 9 * * 1-5', 0, 9, 3, 5, 3, true], ['0 9 * * 1-5', 0, 9, 3, 5, 6, false], ['0,30 8-10 * * *', 30, 9, 2, 2, 2, true], ['5 4 * * *', 5, 4, 9, 9, 0, true], ['10-30/10 * * * *', 20, 0, 1, 1, 0, true], ['10-30/10 * * * *', 25, 0, 1, 1, 0, false], ['* * 1 1 *', 59, 23, 1, 1, 4, true], ['0 0 29 2 *', 0, 0, 28, 2, 1, false]],
    jsSol: `const vals = [minute, hour, dom, month, dow];
const rng = [[0, 59], [0, 23], [1, 31], [1, 12], [0, 6]];
const f = expr.split(' ').filter(Boolean);
if (f.length !== 5) return false;
return f.every((field, i) => {
  const lo = rng[i][0], hi = rng[i][1], v = vals[i];
  return field.split(',').some(part => {
    const bits = part.split('/');
    const step = bits.length > 1 ? Number(bits[1]) : 1;
    let a, b;
    if (bits[0] === '*') { a = lo; b = hi; }
    else if (bits[0].includes('-')) { const r = bits[0].split('-'); a = Number(r[0]); b = Number(r[1]); }
    else { a = Number(bits[0]); b = step > 1 ? hi : a; }
    return v >= a && v <= b && (v - a) % step === 0;
  });
});`,
    pySol: `vals = [minute, hour, dom, month, dow]
rng = [(0, 59), (0, 23), (1, 31), (1, 12), (0, 6)]
f = expr.split()
if len(f) != 5:
    return False
for i, field in enumerate(f):
    lo, hi = rng[i]
    v = vals[i]
    ok = False
    for part in field.split(','):
        bits = part.split('/')
        step = int(bits[1]) if len(bits) > 1 else 1
        if bits[0] == '*':
            a, b = lo, hi
        elif '-' in bits[0]:
            a, b = [int(x) for x in bits[0].split('-')]
        else:
            a = int(bits[0])
            b = hi if step > 1 else a
        if a <= v <= b and (v - a) % step == 0:
            ok = True
    if not ok:
        return False
return True`,
    hint: 'For each field, split on commas. Each part gives a range [a, b] and a step; the value must lie in the range and be a multiple of step from a.' });

  A({ title: 'Semantic version bump', js: 'semverBump', py: 'semver_bump', params: 'version, kind',
    idea: '<b>Semantic versioning</b> writes versions as <code>MAJOR.MINOR.PATCH</code>. Bump <b>patch</b> for bug fixes, <b>minor</b> for new backwards-compatible features and <b>major</b> for breaking changes. Bumping a level resets every level to its right to zero. Package managers and release pipelines use this to decide which updates are safe to take automatically.',
    ex: '<code>1.4.2</code> + minor → <code>1.5.0</code>; + major → <code>2.0.0</code>; + patch → <code>1.4.3</code>',
    warn: 'Compare numbers as numbers, not text: 1.10.0 is newer than 1.9.0.',
    key: 'Raise one part, zero the parts after it.',
    task: 'return the next version string after bumping <code>kind</code> (“major”, “minor” or “patch”).',
    t: [['1.4.2', 'patch', '1.4.3'], ['1.4.2', 'minor', '1.5.0'], ['1.4.2', 'major', '2.0.0'], ['0.0.9', 'patch', '0.0.10'], ['9.9.9', 'major', '10.0.0'], ['2.0.0', 'minor', '2.1.0']],
    jsSol: `const p = version.split('.').map(Number);
if (kind === 'major') return (p[0] + 1) + '.0.0';
if (kind === 'minor') return p[0] + '.' + (p[1] + 1) + '.0';
return p[0] + '.' + p[1] + '.' + (p[2] + 1);`,
    pySol: `p = [int(x) for x in version.split('.')]
if kind == 'major':
    return str(p[0] + 1) + '.0.0'
if kind == 'minor':
    return str(p[0]) + '.' + str(p[1] + 1) + '.0'
return str(p[0]) + '.' + str(p[1]) + '.' + str(p[2] + 1)`,
    hint: 'Split on dots, convert to numbers, raise the chosen part and set the later parts to 0.' });

  A({ title: 'Parse a .env file', js: 'parseEnv', py: 'parse_env', params: 'text',
    idea: 'Cloud apps follow the <b>twelve-factor</b> idea: configuration lives in <b>environment variables</b>, not in code. Local development often keeps them in a <code>.env</code> file of <code>KEY=VALUE</code> lines. Rules: ignore blank lines and lines starting with <code>#</code>; split at the <i>first</i> <code>=</code> (values may contain more); trim spaces; remove one pair of matching quotes around a value; skip lines with no <code>=</code>.',
    ex: '<code>B="hello world"</code> → <code>{B: "hello world"}</code>; <code>D=a=b</code> → <code>{D: "a=b"}</code>',
    warn: 'Never commit a real .env file with secrets to a repository. Commit a <code>.env.example</code> without secret values.',
    key: 'Split at the first equals sign only.',
    task: 'return an object/dict of the settings in <code>text</code>.',
    t: [['A=1\n# comment\n\nB="hello world"\nC=\'x\'\nD=a=b\nbad', { A: '1', B: 'hello world', C: 'x', D: 'a=b' }], ['', {}], ['  KEY = value  ', { KEY: 'value' }], ['E=', { E: '' }], ['Q="open', { Q: '"open' }]],
    jsSol: `const out = {};
for (const raw of text.split('\\n')) {
  const line = raw.trim();
  if (!line || line[0] === '#') continue;
  const i = line.indexOf('=');
  if (i < 0) continue;
  const key = line.slice(0, i).trim();
  let val = line.slice(i + 1).trim();
  if (val.length >= 2 && (val[0] === '"' || val[0] === "'") && val[val.length - 1] === val[0]) val = val.slice(1, -1);
  out[key] = val;
}
return out;`,
    pySol: `out = {}
for raw in text.split('\\n'):
    line = raw.strip()
    if not line or line[0] == '#':
        continue
    i = line.find('=')
    if i < 0:
        continue
    key = line[:i].strip()
    val = line[i + 1:].strip()
    if len(val) >= 2 and val[0] in '"\\'' and val[-1] == val[0]:
        val = val[1:-1]
    out[key] = val
return out`,
    hint: 'Loop over lines, skip empty and # lines, use indexOf/find of the first "=", then strip quotes only when both ends match.' });

  A({ title: 'Render a template', js: 'renderTemplate', py: 'render_template', params: 'tpl, vars',
    idea: 'Config files, emails, Kubernetes manifests and infrastructure-as-code all use <b>templates</b>: text with <code>{{ name }}</code> holes filled from variables. You can write a renderer without regular expressions: find <code>{{</code>, find the next <code>}}</code>, trim the name between them, append the variable (or nothing if missing), and continue after the closing braces. If an opening <code>{{</code> never closes, keep the rest of the text unchanged.',
    ex: '<code>Hello {{ name }}</code> with name = Ana → <code>Hello Ana</code>',
    warn: 'Templates that insert user data into HTML must escape it, or you create an XSS hole.',
    key: 'Alternate between copying text and replacing a hole.',
    task: 'return <code>tpl</code> with every <code>{{ key }}</code> replaced by the string form of <code>vars[key]</code>, or by an empty string when the key is missing.',
    t: [['Hello {{ name }}, you have {{n}} items', { name: 'Ana', n: 3 }, 'Hello Ana, you have 3 items'], ['{{a}}{{b}}', { a: 'x' }, 'x'], ['no vars', {}, 'no vars'], ['open {{ x', { x: 1 }, 'open {{ x'], ['{{ toString }}', {}, '']],
    jsSol: `let out = '', i = 0;
while (true) {
  const s = tpl.indexOf('{{', i);
  if (s < 0) { out += tpl.slice(i); break; }
  const e = tpl.indexOf('}}', s + 2);
  if (e < 0) { out += tpl.slice(i); break; }
  out += tpl.slice(i, s);
  const k = tpl.slice(s + 2, e).trim();
  if (Object.prototype.hasOwnProperty.call(vars, k)) out += String(vars[k]);
  i = e + 2;
}
return out;`,
    pySol: `out = ''
i = 0
while True:
    s = tpl.find('{{', i)
    if s < 0:
        out += tpl[i:]
        break
    e = tpl.find('}}', s + 2)
    if e < 0:
        out += tpl[i:]
        break
    out += tpl[i:s]
    k = tpl[s + 2:e].strip()
    if k in vars:
        out += str(vars[k])
    i = e + 2
return out`,
    hint: 'Use indexOf/find for "{{" starting at i, then for "}}". Append the text before the hole, then the variable.' });

  A({ title: 'How many addresses in a CIDR block?', js: 'cidrSize', py: 'cidr_size',  params: 'cidr',
    idea: 'Cloud networks (AWS VPCs, Azure vnets, Kubernetes pod ranges) are described in <b>CIDR notation</b>: <code>10.0.0.0/24</code>. The number after the slash is how many of the 32 bits are fixed as the network part; the remaining bits are free for hosts. So a block with prefix <code>p</code> contains <code>2^(32 − p)</code> addresses. A /24 has 256, a /16 has 65,536, a /32 is a single address. Cloud providers reserve a few addresses in each subnet, so usable space is slightly smaller.',
    ex: '<code>10.0.0.0/24</code> → 256 · <code>192.168.0.0/16</code> → 65,536 · <code>1.2.3.4/32</code> → 1',
    warn: 'A <i>bigger</i> prefix number means a <i>smaller</i> block.',
    key: 'addresses = 2 ** (32 − prefix)',
    task: 'return the number of addresses in the IPv4 CIDR block (for example <code>"10.0.0.0/24"</code>).',
    t: [['10.0.0.0/24', 256], ['192.168.0.0/16', 65536], ['1.2.3.4/32', 1], ['0.0.0.0/0', 4294967296], ['172.16.0.0/12', 1048576], ['10.1.0.0/28', 16]],
    jsSol: `const p = Number(cidr.split('/')[1]);
return 2 ** (32 - p);`,
    pySol: `p = int(cidr.split('/')[1])
return 2 ** (32 - p)`,
    hint: 'Read the number after "/" and return 2 to the power of (32 minus it).' });

  A({ title: 'Smooth weighted round robin', js: 'weightedRoundRobin', py: 'weighted_round_robin', params: 'weights, n',
    idea: 'A load balancer must spread requests over servers of different strength. <b>Smooth weighted round robin</b> (used by nginx) does it without long bursts to one server. Keep a running <code>current</code> score per server (all start at 0). For each request: add each server’s weight to its current; pick the server with the highest current (the first one on ties); subtract the <i>total</i> of all weights from the picked server’s current. Over any full cycle each server is picked exactly in proportion to its weight, interleaved.',
    ex: 'weights a:5, b:1, c:1 for 7 requests → a a b a c a a',
    warn: 'Add weights to <i>every</i> server before choosing, then subtract the total from the winner only.',
    key: 'add weights → pick max → subtract total from the winner.',
    task: 'return a list of the first <code>n</code> chosen server names. <code>weights</code> maps name → positive integer; on ties pick the earliest name in the object/dict order.',
    t: [[{ a: 5, b: 1, c: 1 }, 7, ['a', 'a', 'b', 'a', 'c', 'a', 'a']], [{ x: 1, y: 1 }, 4, ['x', 'y', 'x', 'y']], [{ solo: 3 }, 3, ['solo', 'solo', 'solo']], [{ a: 2, b: 1 }, 6, ['a', 'b', 'a', 'a', 'b', 'a']], [{ a: 1 }, 0, []]],
    jsSol: `const names = Object.keys(weights);
const total = names.reduce((s, k) => s + weights[k], 0);
const cur = {};
for (const k of names) cur[k] = 0;
const out = [];
for (let i = 0; i < n; i++) {
  let best = null;
  for (const k of names) {
    cur[k] += weights[k];
    if (best === null || cur[k] > cur[best]) best = k;
  }
  cur[best] -= total;
  out.push(best);
}
return out;`,
    pySol: `names = list(weights.keys())
total = sum(weights.values())
cur = {k: 0 for k in names}
out = []
for _ in range(n):
    best = None
    for k in names:
        cur[k] += weights[k]
        if best is None or cur[k] > cur[best]:
            best = k
    cur[best] -= total
    out.append(best)
return out`,
    hint: 'Per request: add every weight to its current, choose the largest current (first wins ties), subtract the total from that one.' });

  A({ title: 'Error budget left (SLOs)', js: 'errorBudgetLeft', py: 'error_budget_left', params: 'slo, total, failed',
    idea: 'A <b>service level objective</b> (SLO) is a reliability promise, such as “99.9% of requests succeed”. The part you are <i>allowed</i> to fail is the <b>error budget</b>: <code>total × (100 − slo) / 100</code> requests. Teams spend the budget on risky releases; when it is used up they slow down and fix reliability. The budget left is the allowance minus the failures so far, and it can go negative.',
    ex: '99.9% of 1,000,000 requests allows 1,000 failures; after 250 failures 750 remain',
    warn: 'The SLO is a percentage like 99.9, not a fraction like 0.999. Round the result to a whole number of requests.',
    key: 'allowed = total × (100 − slo) / 100; left = allowed − failed.',
    task: 'return the whole number of failed requests still allowed (negative if the budget is overspent).',
    t: [[99.9, 1000000, 250, 750], [99, 10000, 100, 0], [99.9, 1000000, 1200, -200], [99.99, 1000000, 0, 100], [90, 1000, 40, 60]],
    jsSol: `return Math.round(total * (100 - slo) / 100 - failed);`,
    pySol: `return int(round(total * (100 - slo) / 100 - failed))`,
    hint: 'Allowed failures = total times (100 minus slo) divided by 100. Subtract the failures so far and round.' });

  A({ title: 'Percentile (nearest rank)', js: 'percentile', py: 'percentile', params: 'values, p',
    idea: 'Averages hide pain. Operations teams watch <b>percentiles</b> of latency: p50 is the median, <b>p95</b> means 95% of requests were at least that fast, p99 shows the slow tail. The <b>nearest-rank</b> method: sort the values; the rank is <code>ceil(p × n / 100)</code> (at least 1); the answer is the value at that rank (counting from 1).',
    ex: '[15, 20, 35, 40, 50] at p30 → rank ceil(1.5) = 2 → 20',
    warn: 'Sort a copy, ascending. Rank counts from 1, so use rank − 1 as the index.',
    key: 'rank = max(1, ceil(p × n / 100))',
    task: 'return the p-th percentile of <code>values</code> by nearest rank (values is not empty, 0 ≤ p ≤ 100).',
    t: [[[15, 20, 35, 40, 50], 30, 20], [[15, 20, 35, 40, 50], 40, 20], [[15, 20, 35, 40, 50], 50, 35], [[15, 20, 35, 40, 50], 100, 50], [[7], 99, 7], [[50, 15, 40, 20, 35], 0, 15], [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], 95, 19]],
    jsSol: `const s = values.slice().sort((a, b) => a - b);
const rank = Math.max(1, Math.ceil(p * s.length / 100));
return s[rank - 1];`,
    pySol: `import math
s = sorted(values)
rank = max(1, math.ceil(p * len(s) / 100))
return s[rank - 1]`,
    hint: 'Sort ascending, compute rank = ceil(p * n / 100) with a minimum of 1, return the item at index rank - 1.' });

  A({ title: 'Parse Cache-Control', js: 'parseCacheControl', py: 'parse_cache_control', params: 'header',
    idea: 'The HTTP <code>Cache-Control</code> header tells browsers and CDNs how to cache a response: <code>public, max-age=3600</code>. Directives are comma-separated, case-insensitive, and either a bare flag (<code>no-store</code>) or <code>name=value</code>. Parse it into an object where flags are <code>true</code>, numeric values become numbers and other values stay text. Getting caching right is the cheapest performance and cost win in cloud systems.',
    ex: '<code>public, max-age=3600</code> → <code>{public: true, "max-age": 3600}</code>',
    warn: 'Trim spaces around each directive and lower-case the names.',
    key: 'flag → true; name=number → number.',
    task: 'return an object/dict of the directives in <code>header</code>.',
    t: [['public, max-age=3600', { public: true, 'max-age': 3600 }], ['no-store', { 'no-store': true }], ['Private,max-age=0, Must-Revalidate', { private: true, 'max-age': 0, 'must-revalidate': true }], ['', {}], ['s-maxage=60, stale-while-revalidate=30', { 's-maxage': 60, 'stale-while-revalidate': 30 }]],
    jsSol: `const out = {};
for (const raw of header.split(',')) {
  const d = raw.trim().toLowerCase();
  if (!d) continue;
  const i = d.indexOf('=');
  if (i < 0) { out[d] = true; continue; }
  const k = d.slice(0, i).trim(), v = d.slice(i + 1).trim();
  out[k] = v !== '' && !isNaN(Number(v)) ? Number(v) : v;
}
return out;`,
    pySol: `out = {}
for raw in header.split(','):
    d = raw.strip().lower()
    if not d:
        continue
    i = d.find('=')
    if i < 0:
        out[d] = True
        continue
    k = d[:i].strip()
    v = d[i + 1:].strip()
    out[k] = int(v) if v.isdigit() else v
return out`,
    hint: 'Split on commas, trim and lower-case. Without "=" store true; otherwise store the number (if all digits) or the text.' });

  A({ title: 'Parse a log line', js: 'parseLogLine', py: 'parse_log_line', params: 'line',
    idea: 'Logs are the first thing you read in an incident, and tools turn lines into fields. This format is <code>TIMESTAMP LEVEL [service] message</code>. Split off the timestamp and level by the first two spaces, require the level to be one of DEBUG, INFO, WARN or ERROR, then expect the service in square brackets followed by the message. Return <code>null</code>/<code>None</code> for anything that does not fit. Structured logs (JSON) are easier still, but you will meet plain lines for years.',
    ex: '<code>2026-12-03T10:00:00Z ERROR [api] db timeout</code> → level ERROR, service api, msg “db timeout”',
    warn: 'The message may contain spaces and brackets; only the first bracket pair is the service.',
    key: 'Find two spaces, check the level, read the [service], keep the rest as the message.',
    task: 'return <code>{ts, level, service, msg}</code> or null if the line is invalid.',
    t: [['2026-12-03T10:00:00Z ERROR [api] db timeout after 30s', { ts: '2026-12-03T10:00:00Z', level: 'ERROR', service: 'api', msg: 'db timeout after 30s' }], ['garbage', null], ['2026-12-03T10:00:01Z TRACE [x] m', null], ['2026-12-03T10:00:02Z INFO no brackets', null], ['t INFO [web] user [42] logged in', { ts: 't', level: 'INFO', service: 'web', msg: 'user [42] logged in' }], ['t WARN [db]', { ts: 't', level: 'WARN', service: 'db', msg: '' }]],
    jsSol: `const i1 = line.indexOf(' ');
if (i1 < 0) return null;
const i2 = line.indexOf(' ', i1 + 1);
if (i2 < 0) return null;
const ts = line.slice(0, i1), level = line.slice(i1 + 1, i2), rest = line.slice(i2 + 1);
if (!['DEBUG', 'INFO', 'WARN', 'ERROR'].includes(level)) return null;
if (rest[0] !== '[') return null;
const j = rest.indexOf(']');
if (j < 0) return null;
return { ts, level, service: rest.slice(1, j), msg: rest.slice(j + 1).trim() };`,
    pySol: `i1 = line.find(' ')
if i1 < 0:
    return None
i2 = line.find(' ', i1 + 1)
if i2 < 0:
    return None
ts, level, rest = line[:i1], line[i1 + 1:i2], line[i2 + 1:]
if level not in ('DEBUG', 'INFO', 'WARN', 'ERROR'):
    return None
if not rest.startswith('['):
    return None
j = rest.find(']')
if j < 0:
    return None
return {'ts': ts, 'level': level, 'service': rest[1:j], 'msg': rest[j + 1:].strip()}`,
    hint: 'Use indexOf/find for the first two spaces, check the level list, then find the first "]" for the service.' });

  A({ title: 'Diff two JSON objects', js: 'jsonDiff', py: 'json_diff', params: 'a, b',
    idea: 'Configuration drift, API contract changes and “what did this deploy change?” all come down to comparing two objects. For the top-level keys: <b>added</b> keys are only in <code>b</code>, <b>removed</b> keys are only in <code>a</code>, and <b>changed</b> keys are in both but with different values (compare nested values deeply). Return each list sorted alphabetically so results are stable and easy to read in a review.',
    ex: '<code>{a:1, b:2}</code> vs <code>{b:3, c:4}</code> → added [c], removed [a], changed [b]',
    warn: 'Nested objects and lists count as changed if anything inside differs.',
    key: 'Three sorted lists of keys: added, removed, changed.',
    task: 'return <code>{added, removed, changed}</code>, each a sorted list of top-level keys.',
    t: [[{ a: 1, b: 2 }, { b: 3, c: 4 }, { added: ['c'], removed: ['a'], changed: ['b'] }], [{}, {}, { added: [], removed: [], changed: [] }], [{ x: { y: 1 } }, { x: { y: 1 } }, { added: [], removed: [], changed: [] }], [{ x: [1, 2] }, { x: [1, 3] }, { added: [], removed: [], changed: ['x'] }], [{ z: 1, a: 1 }, { z: 1, a: 1, m: 0, b: 0 }, { added: ['b', 'm'], removed: [], changed: [] }]],
    jsSol: `const added = [], removed = [], changed = [];
for (const k of Object.keys(b)) if (!(k in a)) added.push(k);
for (const k of Object.keys(a)) {
  if (!(k in b)) removed.push(k);
  else if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) changed.push(k);
}
return { added: added.sort(), removed: removed.sort(), changed: changed.sort() };`,
    pySol: `added = sorted(k for k in b if k not in a)
removed = sorted(k for k in a if k not in b)
changed = sorted(k for k in a if k in b and a[k] != b[k])
return {'added': added, 'removed': removed, 'changed': changed}`,
    hint: 'Keys only in b are added, only in a are removed, in both but unequal are changed. Sort each list.' });

  A({ title: 'Read a Dockerfile', js: 'parseDockerfile', py: 'parse_dockerfile', params: 'text',
    idea: 'A <b>Dockerfile</b> is the recipe for a container image: one instruction per line (<code>FROM</code>, <code>RUN</code>, <code>COPY</code>, <code>CMD</code>…). Parsing one is a good small-parser exercise: skip blank lines and <code>#</code> comments; a line ending in a backslash continues on the next line, so join them with a single space; the first word is the instruction (upper-case it) and the rest is its arguments. Tools that lint or scan images start exactly this way.',
    ex: '<code>RUN apt-get update \\</code> + <code>&amp;&amp; apt-get install -y curl</code> → one RUN instruction',
    warn: 'Remove the trailing backslash before joining. Comments inside a continued instruction are ignored in real Docker; you may ignore that case here.',
    key: 'Join continuation lines first, then split instruction from arguments.',
    task: 'return a list of <code>[INSTRUCTION, arguments]</code> pairs. Arguments are the text after the first space, trimmed (empty text if none).',
    t: [['# base\nFROM node:20\n\nRUN apt-get update \\\n && apt-get install -y curl\nCMD ["node","app.js"]', [['FROM', 'node:20'], ['RUN', 'apt-get update && apt-get install -y curl'], ['CMD', '["node","app.js"]']]], ['', []], ['from alpine\nexpose 8080', [['FROM', 'alpine'], ['EXPOSE', '8080']]], ['WORKDIR /app', [['WORKDIR', '/app']]], ['ENV A=1 \\\n B=2', [['ENV', 'A=1 B=2']]]],
    jsSol: `const BS = String.fromCharCode(92);
const lines = [];
let cur = null;
for (const raw of text.split('\\n')) {
  const line = raw.trim();
  if (cur === null) {
    if (!line || line[0] === '#') continue;
    cur = '';
  }
  if (line.endsWith(BS)) { cur = (cur + ' ' + line.slice(0, -1).trim()).trim(); continue; }
  cur = (cur + ' ' + line).trim();
  lines.push(cur);
  cur = null;
}
if (cur !== null && cur) lines.push(cur);
return lines.map(l => {
  const i = l.indexOf(' ');
  return i < 0 ? [l.toUpperCase(), ''] : [l.slice(0, i).toUpperCase(), l.slice(i + 1).trim()];
});`,
    pySol: `BS = chr(92)
lines = []
cur = None
for raw in text.split('\\n'):
    line = raw.strip()
    if cur is None:
        if not line or line[0] == '#':
            continue
        cur = ''
    if line.endswith(BS):
        cur = (cur + ' ' + line[:-1].strip()).strip()
        continue
    cur = (cur + ' ' + line).strip()
    lines.append(cur)
    cur = None
if cur:
    lines.append(cur)
out = []
for l in lines:
    i = l.find(' ')
    out.append([l.upper(), ''] if i < 0 else [l[:i].upper(), l[i + 1:].strip()])
return out`,
    hint: 'Build each logical line: while a line ends with a backslash, drop it and keep appending. Then split at the first space.' });
})();
