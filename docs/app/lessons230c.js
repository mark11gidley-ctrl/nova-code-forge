/* ===================== Cloud and DevOps Labs, part 3 (Nova Code Forge 23.0) =====================
   Distributed-systems building blocks, metrics, config handling and units. JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const A = o => F(Object.assign({ track: 'Cloud and DevOps Labs', pre: 'cl-' }, o));

  A({ title: 'Sliding-window rate limit', js: 'slidingWindowAllow', py: 'sliding_window_allow', params: 'timestamps, now, limit, windowSec',
    idea: 'A simple, fair <b>rate limit</b> counts the requests in the <i>last N seconds</i> instead of in fixed clock minutes (which allow a double burst at the boundary). Keep the timestamps of earlier requests; a new request at <code>now</code> is allowed when fewer than <code>limit</code> of them fall in the window <code>(now − windowSec, now]</code>. The start of the window is excluded: a request exactly <code>windowSec</code> old has expired. Real systems store the timestamps in Redis and drop old ones.',
    ex: '[1, 2, 3], now 4, limit 3, window 10 → 3 in the window → blocked',
    warn: 'The window is open at the old end and closed at <code>now</code>.',
    key: 'count t with now − window &lt; t ≤ now; allow if count &lt; limit.',
    task: 'return true if a request at <code>now</code> is allowed.',
    t: [[[1, 2, 3], 4, 3, 10, false], [[1, 2], 4, 3, 10, true], [[1, 2, 3], 12, 3, 10, true], [[], 5, 1, 5, true], [[5], 10, 1, 5, true], [[6], 10, 1, 5, false]],
    jsSol: `let c = 0;
for (const t of timestamps) if (t > now - windowSec && t <= now) c++;
return c < limit;`,
    pySol: `c = 0
for t in timestamps:
    if now - window_sec < t <= now:
        c += 1
return c < limit`,
    hint: 'Count timestamps with now - window < t <= now; return count < limit.' });

  A({ title: 'Consistent hashing', js: 'consistentHashPick', py: 'consistent_hash_pick', params: 'nodes, key',
    idea: 'Caches and databases spread keys over servers. With <code>hash(key) % N</code>, adding one server moves almost every key. <b>Consistent hashing</b> places servers on a circle (the <b>ring</b>) and gives each key to the first server point at or after the key’s position, wrapping round at the end. Adding or removing a server only moves the keys next to it. Each server gets several points (<b>virtual nodes</b>) to even out the load. Here every server has 3 points, hashed from <code>name#0</code>, <code>name#1</code>, <code>name#2</code>. Use this hash: start with <code>x = 7</code>; for each character code <code>c</code>: <code>x = ((x XOR c) × 48271) mod 2147483647</code>.',
    ex: 'with servers a, b: key “charlie” goes to b; add server c and it moves to c — most other keys stay put',
    warn: 'Sort ring points by hash (ties by server name). If the key’s hash is beyond the last point, wrap to the first.',
    key: 'first ring point ≥ hash(key), else the first point.',
    task: 'return the server name that owns <code>key</code>, or null/None if there are no servers.',
    t: [[['server-a', 'server-b', 'server-c'], 'charlie', 'server-c'], [['server-a', 'server-b'], 'charlie', 'server-b'], [['server-a', 'server-b', 'server-c'], 'alpha', 'server-b'], [['server-a', 'server-b'], 'alpha', 'server-b'], [['server-a', 'server-b', 'server-c'], 'bravo', 'server-a'], [[], 'q', null], [['solo'], 'k', 'solo']],
    jsSol: `if (!nodes.length) return null;
const h = s => { let x = 7; for (const ch of s) x = ((x ^ ch.charCodeAt(0)) * 48271) % 2147483647; return x; };
const ring = [];
for (const n of nodes) for (let i = 0; i < 3; i++) ring.push([h(n + '#' + i), n]);
ring.sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0));
const k = h(key);
for (const p of ring) if (p[0] >= k) return p[1];
return ring[0][1];`,
    pySol: `if not nodes:
    return None
def h(s):
    x = 7
    for ch in s:
        x = ((x ^ ord(ch)) * 48271) % 2147483647
    return x
ring = []
for n in nodes:
    for i in range(3):
        ring.append((h(n + '#' + str(i)), n))
ring.sort()
k = h(key)
for p in ring:
    if p[0] >= k:
        return p[1]
return ring[0][1]`,
    hint: 'Build the 3-points-per-server ring with the given hash, sort it, and take the first point whose hash is >= the key hash (else the first).' });

  A({ title: 'Compare vector clocks', js: 'vectorClockCompare', py: 'vector_clock_compare', params: 'a, b',
    idea: 'In a distributed system there is no single clock, so “which happened first?” needs care. A <b>vector clock</b> keeps a counter per node (<code>{x: 2, y: 1}</code>). Clock A <b>happened before</b> B when every counter in A is ≤ the same counter in B (a missing counter counts as 0) and they are not equal. If each is ahead on a different node, the events are <b>concurrent</b>: neither knew of the other, and a conflict must be merged (this is how Dynamo-style stores detect conflicting writes).',
    ex: '{x:1} vs {y:1} → concurrent; {x:1} vs {x:2} → before',
    warn: 'Check both directions; missing keys are zero.',
    key: 'before = all ≤ and not equal; concurrent = neither dominates.',
    task: 'return “equal”, “before” (a happened before b), “after” or “concurrent”.',
    t: [[{ x: 1 }, { x: 1 }, 'equal'], [{ x: 1 }, { x: 2 }, 'before'], [{ x: 2, y: 1 }, { x: 1 }, 'after'], [{ x: 1 }, { y: 1 }, 'concurrent'], [{}, { x: 1 }, 'before'], [{}, {}, 'equal'], [{ x: 2, y: 1 }, { x: 1, y: 2 }, 'concurrent']],
    jsSol: `const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
let le = true, ge = true;
for (const k of keys) {
  const x = a[k] || 0, y = b[k] || 0;
  if (x > y) le = false;
  if (x < y) ge = false;
}
if (le && ge) return 'equal';
if (le) return 'before';
if (ge) return 'after';
return 'concurrent';`,
    pySol: `keys = set(a) | set(b)
le = True
ge = True
for k in keys:
    x = a.get(k, 0)
    y = b.get(k, 0)
    if x > y:
        le = False
    if x < y:
        ge = False
if le and ge:
    return 'equal'
if le:
    return 'before'
if ge:
    return 'after'
return 'concurrent'`,
    hint: 'Track whether a <= b everywhere and whether a >= b everywhere (missing = 0). Both = equal; neither = concurrent.' });

  A({ title: 'Quorum reads and writes', js: 'quorumOk', py: 'quorum_ok', params: 'n, w, r',
    idea: 'Replicated stores (Cassandra, Dynamo, many databases) keep <code>n</code> copies. A write succeeds when <code>w</code> replicas confirm it; a read asks <code>r</code> replicas. If <code>w + r &gt; n</code> every read set overlaps every write set, so a read sees the latest write: <b>strong consistency</b>. If also <code>2 × w &gt; n</code>, two writes can never succeed on disjoint groups, so conflicting writes are prevented. Lower <code>w</code> or <code>r</code> gives speed and availability but risks stale reads.',
    ex: 'n=3, w=2, r=2 → strong and safe writes; n=3, w=1, r=1 → neither',
    warn: 'The tests are strict inequalities.',
    key: 'strong: w + r &gt; n · safe: 2w &gt; n',
    task: 'return <code>{strong, safe}</code> (both booleans).',
    t: [[3, 2, 2, { strong: true, safe: true }], [3, 1, 1, { strong: false, safe: false }], [5, 3, 3, { strong: true, safe: true }], [5, 2, 4, { strong: true, safe: false }], [4, 2, 2, { strong: false, safe: false }]],
    jsSol: `return { strong: w + r > n, safe: 2 * w > n };`,
    pySol: `return {'strong': w + r > n, 'safe': 2 * w > n}`,
    hint: 'strong is w + r > n; safe is 2 * w > n.' });

  A({ title: 'Canary rollout plan', js: 'canarySteps', py: 'canary_steps', params: 'start, factor',
    idea: 'A <b>canary release</b> sends a small share of traffic to the new version and widens it step by step while monitoring errors. A common plan multiplies the percentage each step. Starting at <code>start</code> percent, multiply by <code>factor</code> until you would reach 100 or more, then finish with exactly 100. If any step looks bad you stop and roll back; the smaller the first step, the smaller the damage.',
    ex: 'start 1, factor 2 → 1, 2, 4, 8, 16, 32, 64, 100',
    warn: 'The last step is always exactly 100, never a number above it.',
    key: 'multiply while below 100, then add 100.',
    task: 'return the list of percentages (start ≥ 1, factor ≥ 2).',
    t: [[1, 2, [1, 2, 4, 8, 16, 32, 64, 100]], [5, 3, [5, 15, 45, 100]], [50, 2, [50, 100]], [100, 2, [100]], [10, 10, [10, 100]]],
    jsSol: `const out = [];
let p = start;
while (p < 100) { out.push(p); p *= factor; }
out.push(100);
return out;`,
    pySol: `out = []
p = start
while p < 100:
    out.append(p)
    p *= factor
out.append(100)
return out`,
    hint: 'Loop while p < 100, adding p and multiplying; finally add 100.' });

  A({ title: 'Exponential moving average', js: 'ewma', py: 'ewma', params: 'values, alpha',
    idea: 'Raw metrics jump around. An <b>exponentially weighted moving average</b> smooths them while still reacting to change: the first value is kept; each next value is <code>alpha × new + (1 − alpha) × previous average</code>. A bigger alpha follows the data more closely; a smaller alpha is smoother. Load balancers use it for latency, Linux uses it for the load average, and monitoring uses it to smooth noisy graphs. Round each result to 3 decimals.',
    ex: '[10, 20, 30] with alpha 0.5 → 10, 15, 22.5',
    warn: 'Start with the first value itself, not zero.',
    key: 'avg = alpha × x + (1 − alpha) × avg',
    task: 'return the list of smoothed values, each rounded to 3 decimals (whole numbers stay whole).',
    t: [[[10, 20, 30], 0.5, [10, 15, 22.5]], [[4], 0.3, [4]], [[10, 0], 0.25, [10, 7.5]], [[100, 200], 0.1, [100, 110]], [[], 0.5, []]],
    jsSol: `const out = [];
let avg = null;
for (const v of values) {
  avg = avg === null ? v : alpha * v + (1 - alpha) * avg;
  out.push(Math.round(avg * 1000) / 1000);
}
return out;`,
    pySol: `out = []
avg = None
for v in values:
    avg = v if avg is None else alpha * v + (1 - alpha) * avg
    r = round(avg, 3)
    out.append(int(r) if r == int(r) else r)
return out`,
    hint: 'Keep avg; the first value starts it; then avg = alpha*v + (1-alpha)*avg. Round to 3 decimals.' });

  A({ title: 'Apdex score', js: 'apdex', py: 'apdex', params: 'times, t',
    idea: '<b>Apdex</b> turns response times into one satisfaction score between 0 and 1. Pick a target time <code>t</code>. Requests at or under <code>t</code> are <i>satisfied</i>; those over <code>t</code> but at or under <code>4t</code> are <i>tolerating</i> (count half); slower ones are <i>frustrated</i> (count zero). Score = (satisfied + tolerating ÷ 2) ÷ total. Dashboards use it because an average hides how many users had a bad time. With no requests, return 1.',
    ex: 'times [100, 200, 300, 500, 1500], t = 300 → (3 + 1/2) ÷ 5 = 0.7',
    warn: 'Boundaries are inclusive: exactly t is satisfied and exactly 4t is tolerating.',
    key: '(satisfied + tolerating / 2) / total, rounded to 2 decimals.',
    task: 'return the Apdex score rounded to 2 decimals (whole numbers stay whole).',
    t: [[[100, 200, 300, 500, 1500], 300, 0.7], [[1, 1], 1, 1], [[10, 10], 1, 0], [[], 1, 1], [[4, 2], 1, 0.5]],
    jsSol: `if (!times.length) return 1;
let s = 0, tol = 0;
for (const x of times) { if (x <= t) s++; else if (x <= 4 * t) tol++; }
return Math.round(100 * (s + tol / 2) / times.length) / 100;`,
    pySol: `if not times:
    return 1
s = 0
tol = 0
for x in times:
    if x <= t:
        s += 1
    elif x <= 4 * t:
        tol += 1
r = round((s + tol / 2) / len(times), 2)
return int(r) if r == int(r) else r`,
    hint: 'Count satisfied (<= t) and tolerating (<= 4t), then (satisfied + tolerating/2) / total.' });

  A({ title: 'Total downtime from outages', js: 'downtimeMinutes', py: 'downtime_minutes', params: 'intervals',
    idea: 'To report uptime you add up outage lengths, but outages <b>overlap</b> (two alerts for the same incident) and must not be counted twice. Sort the intervals by start, then merge: if the next one starts at or before the current end, extend the end; otherwise close the current one and start a new one. Add the lengths of the merged intervals. This <b>merge intervals</b> pattern is everywhere: calendars, logs, billing.',
    ex: '[0,10] and [5,15] overlap → one outage of 15 minutes',
    warn: 'Touching intervals ([0,5] and [5,10]) merge. Do not change the caller’s list order.',
    key: 'sort by start, merge overlaps, sum lengths.',
    task: 'return the total minutes covered by the union of the [start, end] intervals.',
    t: [[[[0, 10], [5, 15]], 15], [[[0, 5], [10, 20]], 15], [[], 0], [[[3, 4], [0, 10]], 10], [[[0, 5], [5, 10]], 10], [[[0, 100], [10, 20], [30, 40]], 100]],
    jsSol: `const s = intervals.map(x => [x[0], x[1]]).sort((a, b) => a[0] - b[0]);
let total = 0, cs = null, ce = null;
for (const [a, b] of s) {
  if (cs === null) { cs = a; ce = b; }
  else if (a <= ce) ce = Math.max(ce, b);
  else { total += ce - cs; cs = a; ce = b; }
}
if (cs !== null) total += ce - cs;
return total;`,
    pySol: `s = sorted([x[0], x[1]] for x in intervals)
total = 0
cs = None
ce = None
for a, b in s:
    if cs is None:
        cs, ce = a, b
    elif a <= ce:
        ce = max(ce, b)
    else:
        total += ce - cs
        cs, ce = a, b
if cs is not None:
    total += ce - cs
return total`,
    hint: 'Sort by start. Keep a current [start, end]; extend it when the next interval overlaps, otherwise add its length and start a new one.' });

  A({ title: 'Does a version satisfy a range?', js: 'semverSatisfies', py: 'semver_satisfies', params: 'version, rng',
    idea: 'Package managers (npm, pip, Cargo) pick versions that satisfy <b>ranges</b>. <code>^1.2.0</code> means “compatible”: at least 1.2.0 and the same major version. <code>~1.2.3</code> means “patch updates only”: at least 1.2.3 and the same major and minor. <code>&gt;=1.0.0</code> is a plain minimum, <code>1.1.1</code> an exact match and <code>*</code> anything. Compare versions part by part as <i>numbers</i>. (Real npm treats 0.x specially; here use the simple rules.)',
    ex: '1.4.2 satisfies ^1.2.0; 2.0.0 does not; 1.3.0 does not satisfy ~1.2.3',
    warn: 'Both the minimum and the “same major/minor” checks must pass.',
    key: 'compare as number triples; ^ = same major, ~ = same major and minor.',
    task: 'return true if <code>version</code> satisfies <code>rng</code> (forms: ^x.y.z, ~x.y.z, &gt;=x.y.z, x.y.z, *).',
    t: [['1.4.2', '^1.2.0', true], ['2.0.0', '^1.2.0', false], ['1.2.9', '~1.2.3', true], ['1.3.0', '~1.2.3', false], ['1.0.0', '>=1.0.0', true], ['0.9.0', '>=1.0.0', false], ['1.1.1', '1.1.1', true], ['3.3.3', '*', true], ['1.1.0', '^1.2.0', false], ['1.10.0', '>=1.9.0', true]],
    jsSol: `if (rng === '*') return true;
const P = s => s.split('.').map(Number);
const cmp = (x, y) => { for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1; return 0; };
const v = P(version);
const op = rng[0] === '^' || rng[0] === '~' ? rng[0] : rng.startsWith('>=') ? '>=' : '=';
const r = P(op === '=' ? rng : rng.slice(op.length));
if (op === '=') return cmp(v, r) === 0;
if (cmp(v, r) < 0) return false;
if (op === '>=') return true;
if (v[0] !== r[0]) return false;
return op === '^' ? true : v[1] === r[1];`,
    pySol: `if rng == '*':
    return True
P = lambda s: [int(x) for x in s.split('.')]
v = P(version)
if rng[0] in '^~':
    op = rng[0]
elif rng.startswith('>='):
    op = '>='
else:
    op = '='
r = P(rng if op == '=' else rng[len(op):])
if op == '=':
    return v == r
if v < r:
    return False
if op == '>=':
    return True
if v[0] != r[0]:
    return False
return True if op == '^' else v[1] == r[1]`,
    hint: 'Parse into [major, minor, patch] lists and compare as lists. ^ needs v >= r and equal majors; ~ also needs equal minors.' });

  A({ title: 'Validate a config against a schema', js: 'validateConfig', py: 'validate_config', params: 'schema, obj',
    idea: 'Bad configuration is a leading cause of outages, so tools validate it before deploying (JSON Schema, Kubernetes admission checks, CI linters). Here a schema maps each key to a type: <code>"string"</code>, <code>"number"</code> or <code>"boolean"</code>; a trailing <code>?</code> makes the key optional (<code>"boolean?"</code>). Report every problem as text: <code>key: required</code> for a missing required key, <code>key: expected TYPE</code> for the wrong type, and <code>key: unknown</code> for a key the schema does not mention. Return the problems sorted; an empty list means valid.',
    ex: 'schema {port: number} with object {port: "80"} → ["port: expected number"]',
    warn: 'In Python a boolean is also an int: <code>True</code> must not count as a number.',
    key: 'required / expected TYPE / unknown, sorted.',
    task: 'return the sorted list of problem strings.',
    t: [[{ port: 'number', host: 'string', debug: 'boolean?' }, { port: 80, host: 'a' }, []], [{ port: 'number' }, {}, ['port: required']], [{ port: 'number' }, { port: '80' }, ['port: expected number']], [{ a: 'string' }, { a: 'x', b: 1 }, ['b: unknown']], [{ b: 'string', a: 'number' }, {}, ['a: required', 'b: required']], [{ d: 'boolean?' }, { d: 1 }, ['d: expected boolean']], [{ n: 'number' }, { n: true }, ['n: expected number']]],
    jsSol: `const errs = [];
for (const k of Object.keys(schema)) {
  let ty = schema[k];
  const opt = ty.endsWith('?');
  if (opt) ty = ty.slice(0, -1);
  if (!(k in obj)) { if (!opt) errs.push(k + ': required'); continue; }
  if (typeof obj[k] !== ty) errs.push(k + ': expected ' + ty);
}
for (const k of Object.keys(obj)) if (!(k in schema)) errs.push(k + ': unknown');
return errs.sort();`,
    pySol: `errs = []
for k in schema:
    ty = schema[k]
    opt = ty.endswith('?')
    if opt:
        ty = ty[:-1]
    if k not in obj:
        if not opt:
            errs.append(k + ': required')
        continue
    v = obj[k]
    if ty == 'number':
        ok = isinstance(v, (int, float)) and not isinstance(v, bool)
    elif ty == 'boolean':
        ok = isinstance(v, bool)
    else:
        ok = isinstance(v, str)
    if not ok:
        errs.append(k + ': expected ' + ty)
for k in obj:
    if k not in schema:
        errs.append(k + ': unknown')
return sorted(errs)`,
    hint: 'Check each schema key (required, then type), then each object key not in the schema. Sort the messages.' });

  A({ title: 'Parse simple YAML', js: 'parseYamlLite', py: 'parse_yaml_lite', params: 'text',
    idea: 'Kubernetes, GitHub Actions, Docker Compose and Ansible all use <b>YAML</b>, where <i>indentation is the structure</i>. A tiny subset is easy to parse: lines of <code>key: value</code>; a line <code>key:</code> with nothing after the colon starts a nested map made of the more-indented lines below. Keep a <b>stack</b> of (indent, map): for each line, pop maps whose indent is at or beyond this line’s indent, then add to the map on top. Scalars: <code>true</code>/<code>false</code> become booleans, whole numbers become numbers, quoted text loses its quotes, anything else stays text. Skip blank lines and <code>#</code> comments.',
    ex: '<code>db:</code> then <code>  host: x</code> → <code>{db: {host: "x"}}</code>',
    warn: 'This ignores lists, multi-line strings and anchors; real YAML needs a real parser library.',
    key: 'A stack of (indent, map) mirrors the nesting.',
    task: 'return the nested object/dict described by <code>text</code>.',
    t: [['name: app\nport: 80\ndebug: true\ndb:\n  host: x\n  pool:\n    size: 5\nlast: "q"', { name: 'app', port: 80, debug: true, db: { host: 'x', pool: { size: 5 } }, last: 'q' }], ['', {}], ['a: 1\n# c\n\nb: no', { a: 1, b: 'no' }], ['x:\n  y: false\nz: -3', { x: { y: false }, z: -3 }]],
    jsSol: `const root = {};
const stack = [[-1, root]];
const scalar = v => {
  if (v === 'true') return true;
  if (v === 'false') return false;
  const body = v[0] === '-' ? v.slice(1) : v;
  if (body !== '' && [...body].every(ch => ch >= '0' && ch <= '9')) return Number(v);
  if (v.length >= 2 && (v[0] === '"' || v[0] === "'") && v[v.length - 1] === v[0]) return v.slice(1, -1);
  return v;
};
for (const raw of text.split('\\n')) {
  const line = raw.trim();
  if (!line || line[0] === '#') continue;
  const indent = raw.length - raw.trimStart().length;
  const i = line.indexOf(':');
  if (i < 0) continue;
  const key = line.slice(0, i).trim(), val = line.slice(i + 1).trim();
  while (stack[stack.length - 1][0] >= indent) stack.pop();
  const parent = stack[stack.length - 1][1];
  if (val === '') { const child = {}; parent[key] = child; stack.push([indent, child]); }
  else parent[key] = scalar(val);
}
return root;`,
    pySol: `root = {}
stack = [(-1, root)]
def scalar(v):
    if v == 'true':
        return True
    if v == 'false':
        return False
    body = v[1:] if v[0] == '-' else v
    if body != '' and body.isdigit():
        return int(v)
    if len(v) >= 2 and v[0] in '"\\'' and v[-1] == v[0]:
        return v[1:-1]
    return v
for raw in text.split('\\n'):
    line = raw.strip()
    if not line or line[0] == '#':
        continue
    indent = len(raw) - len(raw.lstrip())
    i = line.find(':')
    if i < 0:
        continue
    key = line[:i].strip()
    val = line[i + 1:].strip()
    while stack[-1][0] >= indent:
        stack.pop()
    parent = stack[-1][1]
    if val == '':
        child = {}
        parent[key] = child
        stack.append((indent, child))
    else:
        parent[key] = scalar(val)
return root`,
    hint: 'Use a stack of (indent, dict). Pop while the top indent >= this line’s indent. "key:" with no value creates and pushes a child dict.' });

  A({ title: 'Histogram buckets (Prometheus style)', js: 'histogramBuckets', py: 'histogram_buckets', params: 'values, bounds',
    idea: 'Metrics systems like Prometheus store latency as a <b>histogram</b> with <i>cumulative</i> buckets: each bucket <code>le=b</code> (“less than or equal to b”) counts every observation ≤ b, so counts only grow from bucket to bucket, and a final <code>+Inf</code> bucket equals the total. From these you can estimate percentiles without keeping every sample, and you can add histograms from many servers. Return the counts for each bound in order, then the total.',
    ex: 'values [0.1, 0.4, 0.6, 2], bounds [0.5, 1] → [2, 3, 4]',
    warn: 'Cumulative means a value is counted in every larger bucket too.',
    key: 'count(v ≤ bound) for each bound, then count of all.',
    task: 'return the list of cumulative counts, one per bound, followed by the total count.',
    t: [[[0.1, 0.4, 0.6, 2], [0.5, 1], [2, 3, 4]], [[], [1, 2], [0, 0, 0]], [[5], [1], [0, 1]], [[1, 1, 1], [1], [3, 3]], [[0.2, 0.9], [0.1, 0.5, 1, 5], [0, 1, 2, 2, 2]]],
    jsSol: `const out = bounds.map(b => values.filter(v => v <= b).length);
out.push(values.length);
return out;`,
    pySol: `out = [len([v for v in values if v <= b]) for b in bounds]
out.append(len(values))
return out`,
    hint: 'For each bound count values <= bound; then append the number of all values.' });

  A({ title: 'Tiered cloud pricing', js: 'billEstimate', py: 'bill_estimate', params: 'usage, tiers',
    idea: 'Cloud bills use <b>tiers</b>: the first units are priced one way, the next another (volume discounts and free allowances). A tier is <code>[upTo, centsPerUnit]</code> where <code>upTo</code> is the <i>cumulative</i> limit of that tier (<code>null</code> = no limit, for the last tier). Units fill the tiers in order. Work in whole <b>cents</b> to avoid floating-point errors with money.',
    ex: '150 units with tiers [[100, 10], [null, 5]] → 100×10 + 50×5 = 1250 cents',
    warn: 'The limits are cumulative: [[100, 0], [200, 2]] means units 101–200 cost 2 each.',
    key: 'per tier: units = min(remaining, upTo − already used) × price.',
    task: 'return the total cost in cents.',
    t: [[150, [[100, 10], [null, 5]], 1250], [50, [[100, 10], [null, 5]], 500], [0, [[100, 10], [null, 5]], 0], [250, [[100, 0], [200, 2], [null, 1]], 250], [100, [[100, 3]], 300]],
    jsSol: `let used = 0, cost = 0;
for (const [upTo, price] of tiers) {
  const cap = upTo === null ? usage : Math.min(upTo, usage);
  const units = Math.max(0, cap - used);
  cost += units * price;
  used += units;
}
return cost;`,
    pySol: `used = 0
cost = 0
for up_to, price in tiers:
    cap = usage if up_to is None else min(up_to, usage)
    units = max(0, cap - used)
    cost += units * price
    used += units
return cost`,
    hint: 'Walk the tiers keeping how many units are already billed. Each tier bills min(upTo, usage) minus used, times its price.' });

  A({ title: 'Merge configuration layers', js: 'mergeConfigs', py: 'merge_configs', params: 'base, override',
    idea: 'Real deployments layer configuration: defaults, then the environment (staging or production), then local overrides (Helm values, Kustomize overlays, Spring profiles). The rule is a <b>deep merge</b>: where both sides have an object under the same key, merge them key by key; for anything else (numbers, text, lists, null) the override simply replaces the base. Return a new object and do not change the inputs.',
    ex: '{b: {c: 2, d: 3}} + {b: {c: 9}} → {b: {c: 9, d: 3}}',
    warn: 'Lists are replaced, not joined.',
    key: 'both objects → recurse; otherwise the override wins.',
    task: 'return the merged object.',
    t: [[{ a: 1, b: { c: 2, d: 3 } }, { b: { c: 9 }, e: 5 }, { a: 1, b: { c: 9, d: 3 }, e: 5 }], [{ a: [1, 2] }, { a: [3] }, { a: [3] }], [{}, { x: 1 }, { x: 1 }], [{ a: { b: 1 } }, { a: null }, { a: null }], [{ a: { b: 1 } }, { a: { c: 2 } }, { a: { b: 1, c: 2 } }]],
    jsSol: `const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const out = {};
for (const k of Object.keys(base)) out[k] = base[k];
for (const k of Object.keys(override)) {
  out[k] = isObj(out[k]) && isObj(override[k]) ? mergeConfigs(out[k], override[k]) : override[k];
}
return out;`,
    pySol: `out = dict(base)
for k, v in override.items():
    if isinstance(out.get(k), dict) and isinstance(v, dict):
        out[k] = merge_configs(out[k], v)
    else:
        out[k] = v
return out`,
    hint: 'Copy base, then for each override key: if both values are objects merge them recursively, else take the override.' });

  A({ title: 'Parse a duration like 1h30m', js: 'parseDuration', py: 'parse_duration', params: 's',
    idea: 'Timeouts, TTLs and schedules are written as durations such as <code>1h30m15s</code>, <code>90s</code> or <code>2d</code> (Prometheus, Go, Kubernetes, Terraform). Units: <code>d</code> = 86,400 s, <code>h</code> = 3,600 s, <code>m</code> = 60 s, <code>s</code> = 1 s. Read a run of digits, then one unit letter, add its seconds, and repeat. A number with no unit, an unknown unit, or an empty string is invalid and returns null/None.',
    ex: '<code>1h30m15s</code> → 5415 seconds',
    warn: 'Every number must be followed by a unit.',
    key: 'digits then unit, repeated; anything else is invalid.',
    task: 'return the total seconds, or null/None for invalid input.',
    t: [['1h30m15s', 5415], ['90s', 90], ['2d', 172800], ['', null], ['5x', null], ['10', null], ['m', null], ['1d1s', 86401]],
    jsSol: `if (!s) return null;
const mult = { d: 86400, h: 3600, m: 60, s: 1 };
let total = 0, num = '';
for (const ch of s) {
  if (ch >= '0' && ch <= '9') num += ch;
  else if (mult[ch] !== undefined && num !== '') { total += Number(num) * mult[ch]; num = ''; }
  else return null;
}
return num === '' ? total : null;`,
    pySol: `if not s:
    return None
mult = {'d': 86400, 'h': 3600, 'm': 60, 's': 1}
total = 0
num = ''
for ch in s:
    if ch.isdigit():
        num += ch
    elif ch in mult and num != '':
        total += int(num) * mult[ch]
        num = ''
    else:
        return None
return total if num == '' else None`,
    hint: 'Collect digits; on a unit letter add number * seconds and clear. Invalid letter, missing number or leftover digits means null.' });

  A({ title: 'Human-readable bytes', js: 'humanBytes', py: 'human_bytes', params: 'n',
    idea: 'Dashboards and CLIs show sizes as <code>1.5 KB</code> instead of <code>1536</code>. Divide by 1024 until the number is below 1024 (units B, KB, MB, GB, TB), round to one decimal, and drop a trailing <code>.0</code>. Plain bytes are shown as whole numbers. (Storage vendors often use 1000, while operating systems use 1024; here use 1024.)',
    ex: '1536 → “1.5 KB”; 1048576 → “1 MB”; 1023 → “1023 B”',
    warn: 'Stop at TB. Bytes never get a decimal.',
    key: 'divide by 1024 per step; one decimal; no “.0”.',
    task: 'return the text for a non-negative integer number of bytes.',
    t: [[0, '0 B'], [1023, '1023 B'], [1024, '1 KB'], [1536, '1.5 KB'], [1048576, '1 MB'], [5368709120, '5 GB'], [1100, '1.1 KB'], [1099511627776, '1 TB']],
    jsSol: `const units = ['B', 'KB', 'MB', 'GB', 'TB'];
let v = n, i = 0;
while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
if (i === 0) return n + ' B';
return String(Math.round(v * 10) / 10) + ' ' + units[i];`,
    pySol: `units = ['B', 'KB', 'MB', 'GB', 'TB']
v = n
i = 0
while v >= 1024 and i < len(units) - 1:
    v /= 1024
    i += 1
if i == 0:
    return str(n) + ' B'
r = round(v, 1)
s = str(int(r)) if r == int(r) else str(r)
return s + ' ' + units[i]`,
    hint: 'Divide by 1024 while >= 1024 and a bigger unit exists. Round to 1 decimal and print without a trailing .0.' });
})();
