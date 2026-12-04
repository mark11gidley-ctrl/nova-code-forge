/* ===================== Cloud and Dev Labs II, part 1: networks, containers, scaling (Nova Code Forge 24.0) =====================
   JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const A = o => F(Object.assign({ track: 'Cloud and DevOps Labs', pre: 'cl-' }, o));

  A({ title: 'IPv4 address to integer', js: 'ipToInt', py: 'ip_to_int', params: 'ip',
    idea: 'An IPv4 address such as <code>192.168.0.1</code> is really one 32-bit number written as four bytes. Firewalls, routers and databases of network ranges compare addresses as <b>integers</b>, because a range of addresses is then just a range of numbers. Each dotted part is one “digit” in base 256.',
    ex: '<code>0.0.1.0</code> = 256; <code>1.0.0.0</code> = 16777216',
    warn: 'Do not use bit shifts in JavaScript: they work on signed 32-bit numbers and give negative results for addresses above 127.x.x.x. Multiply by 256 instead.',
    key: 'Fold left: total = total * 256 + part.',
    task: 'return the integer value of the dotted IPv4 address <code>ip</code>.',
    t: [['192.168.0.1', 3232235521], ['0.0.0.0', 0], ['255.255.255.255', 4294967295], ['10.0.0.1', 167772161], ['1.2.3.4', 16909060], ['0.0.1.0', 256]],
    jsSol: `return ip.split('.').reduce((a, x) => a * 256 + Number(x), 0);`,
    pySol: `n = 0
for x in ip.split('.'):
    n = n * 256 + int(x)
return n`,
    hint: 'Start at 0. For each part: total = total * 256 + part.' });

  A({ title: 'Is this IP inside the CIDR block?', js: 'ipInCidr', py: 'ip_in_cidr', params: 'ip, cidr',
    idea: 'A <b>CIDR block</b> like <code>10.0.0.0/8</code> names every address that shares its first 8 bits. Security groups, VPC route tables and allow-lists all answer the question “is this address inside that block?”. Convert both addresses to integers; the block holds <code>2^(32 - bits)</code> addresses, so two addresses are in the same block when they fall in the same bucket of that size.',
    ex: '<code>192.168.1.77</code> is in <code>192.168.1.0/24</code>; <code>172.32.0.1</code> is NOT in <code>172.16.0.0/12</code>',
    warn: '<code>/32</code> is a single address and <code>/0</code> is everything.',
    key: 'Same bucket: floor(ip / size) equals floor(network / size).',
    task: 'return true if <code>ip</code> lies inside <code>cidr</code> (written <code>a.b.c.d/bits</code>).',
    t: [['10.1.2.3', '10.0.0.0/8', true], ['11.0.0.1', '10.0.0.0/8', false], ['192.168.1.77', '192.168.1.0/24', true], ['192.168.2.1', '192.168.1.0/24', false], ['172.16.5.5', '172.16.0.0/12', true], ['172.32.0.1', '172.16.0.0/12', false], ['1.2.3.4', '0.0.0.0/0', true], ['8.8.8.8', '8.8.8.8/32', true], ['8.8.8.9', '8.8.8.8/32', false]],
    jsSol: `const toInt = s => s.split('.').reduce((a, x) => a * 256 + Number(x), 0);
const parts = cidr.split('/');
const size = Math.pow(2, 32 - Number(parts[1]));
return Math.floor(toInt(ip) / size) === Math.floor(toInt(parts[0]) / size);`,
    pySol: `def to_int(s):
    n = 0
    for x in s.split('.'):
        n = n * 256 + int(x)
    return n
net, bits = cidr.split('/')
size = 2 ** (32 - int(bits))
return to_int(ip) // size == to_int(net) // size`,
    hint: 'Compare ip // size with network // size, where size = 2 ** (32 - bits).' });

  A({ title: 'Parse a size like 1.5GB', js: 'parseBytes', py: 'parse_bytes', params: 's',
    idea: 'Configuration files and CLIs accept sizes as text: <code>512MB</code>, <code>2GiB</code>, <code>10</code>. There are two families. <b>Decimal</b> units (KB, MB, GB, TB) are powers of 1000; <b>binary</b> units (KiB, MiB, GiB, TiB) are powers of 1024. No unit means bytes. Convert to a whole number of bytes.',
    ex: '<code>1KB</code> = 1000 but <code>1KiB</code> = 1024; <code>1.5GB</code> = 1500000000',
    warn: 'Ignore case and spaces: <code>3 mb</code> is 3000000.',
    key: 'Split the number from the unit, then multiply by the unit’s size.',
    task: 'return the number of bytes (a whole number) described by <code>s</code>.',
    t: [['10', 10], ['1KB', 1000], ['1.5GB', 1500000000], ['2KiB', 2048], ['1 MiB', 1048576], ['3 mb', 3000000], ['0.5KiB', 512], ['1TB', 1000000000000], ['  7 B ', 7]],
    jsSol: `s = s.trim();
let i = 0;
while (i < s.length && '0123456789.'.includes(s[i])) i++;
const num = Number(s.slice(0, i));
const unit = s.slice(i).trim().toLowerCase();
const mult = { '': 1, b: 1, kb: 1000, mb: 1000000, gb: 1000000000, tb: 1000000000000, kib: 1024, mib: 1048576, gib: 1073741824, tib: 1099511627776 };
return Math.round(num * mult[unit]);`,
    pySol: `s = s.strip()
i = 0
while i < len(s) and s[i] in '0123456789.':
    i += 1
num = float(s[:i])
unit = s[i:].strip().lower()
mult = {'': 1, 'b': 1, 'kb': 1000, 'mb': 1000000, 'gb': 1000000000, 'tb': 1000000000000, 'kib': 1024, 'mib': 1048576, 'gib': 1073741824, 'tib': 1099511627776}
return int(round(num * mult[unit]))`,
    hint: 'Walk i forward while the character is a digit or a dot. The rest is the unit.' });

  A({ title: 'Exponential backoff schedule', js: 'backoffDelays', py: 'backoff_delays', params: 'base, factor, cap, n',
    idea: 'When a call to a remote service fails, retrying at once makes an overloaded service worse. <b>Exponential backoff</b> waits longer after each failure: <code>base</code>, <code>base×factor</code>, <code>base×factor²</code> … but never longer than a <b>cap</b>. Real clients add random “jitter” on top so that thousands of clients do not retry in lockstep.',
    ex: 'base 100, factor 2, cap 1000: 100, 200, 400, 800, 1000, 1000',
    warn: 'Apply the cap to every delay, not just the last.',
    key: 'delay i = min(cap, base * factor ** i).',
    task: 'return a list of the first <code>n</code> delays (in milliseconds).',
    t: [[100, 2, 1000, 6, [100, 200, 400, 800, 1000, 1000]], [1, 3, 100, 4, [1, 3, 9, 27]], [50, 2, 60, 3, [50, 60, 60]], [10, 1, 100, 3, [10, 10, 10]], [5, 2, 100, 0, []]],
    jsSol: `const out = [];
for (let i = 0; i < n; i++) out.push(Math.min(cap, base * Math.pow(factor, i)));
return out;`,
    pySol: `out = []
for i in range(n):
    out.append(min(cap, base * factor ** i))
return out`,
    hint: 'Loop i from 0 to n-1 and push min(cap, base * factor ** i).' });

  A({ title: 'Compare two versions', js: 'semverCompare', py: 'semver_compare', params: 'a, b',
    idea: 'Package managers constantly ask “which version is newer?”. Compare <code>MAJOR.MINOR.PATCH</code> as <b>numbers</b>, left to right (1.10.0 is newer than 1.9.0). A version with a <b>pre-release</b> tag (<code>1.0.0-rc.1</code>) is older than the same version without one. Two pre-release tags are compared as text.',
    ex: '<code>1.0.0-rc.1</code> &lt; <code>1.0.0</code>; <code>1.0.0-alpha</code> &lt; <code>1.0.0-beta</code>',
    warn: 'Comparing version text directly gets 1.10.0 wrong.',
    key: 'Numbers first; then “has pre-release” sorts lower.',
    task: 'return -1 if <code>a</code> is older than <code>b</code>, 1 if newer, 0 if equal.',
    t: [['1.2.3', '1.2.4', -1], ['1.10.0', '1.9.0', 1], ['2.0.0', '2.0.0', 0], ['1.0.0-rc.1', '1.0.0', -1], ['1.0.0', '1.0.0-beta', 1], ['1.0.0-alpha', '1.0.0-beta', -1], ['0.9.9', '1.0.0', -1], ['1.0.0-rc.1', '1.0.0-rc.1', 0]],
    jsSol: `const split = v => { const i = v.indexOf('-'); return i < 0 ? [v, ''] : [v.slice(0, i), v.slice(i + 1)]; };
const [am, ap] = split(a), [bm, bp] = split(b);
const x = am.split('.').map(Number), y = bm.split('.').map(Number);
for (let i = 0; i < 3; i++) { if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1; }
if (ap === bp) return 0;
if (ap === '') return 1;
if (bp === '') return -1;
return ap < bp ? -1 : 1;`,
    pySol: `def split(v):
    i = v.find('-')
    return (v, '') if i < 0 else (v[:i], v[i + 1:])
am, ap = split(a)
bm, bp = split(b)
x = [int(p) for p in am.split('.')]
y = [int(p) for p in bm.split('.')]
for i in range(3):
    if x[i] != y[i]:
        return -1 if x[i] < y[i] else 1
if ap == bp:
    return 0
if ap == '':
    return 1
if bp == '':
    return -1
return -1 if ap < bp else 1`,
    hint: 'Split off anything after the first “-”. Compare the three numbers; if all equal, compare the pre-release parts (empty means a full release, which is newer).' });

  A({ title: 'Parse a container image reference', js: 'parseImage', py: 'parse_image', params: 'ref',
    idea: 'Every container image is named <code>[registry/]repository[:tag]</code>. If the first part contains a dot or a colon (or is <code>localhost</code>) it is a <b>registry</b> host; otherwise the registry is Docker Hub (<code>docker.io</code>). A missing tag means <code>latest</code>. Official Docker Hub images live under <code>library/</code>.',
    ex: '<code>nginx</code> → docker.io, library/nginx, latest. <code>ghcr.io/org/app:1.2</code> → ghcr.io, org/app, 1.2',
    warn: 'A colon in the first part (<code>localhost:5000</code>) is a port, not a tag.',
    key: 'Decide the registry first, then look for a tag in what is left.',
    task: 'return an object with <code>registry</code>, <code>repo</code> and <code>tag</code> for the image <code>ref</code>.',
    t: [['nginx', { registry: 'docker.io', repo: 'library/nginx', tag: 'latest' }], ['nginx:1.25', { registry: 'docker.io', repo: 'library/nginx', tag: '1.25' }], ['user/app:2', { registry: 'docker.io', repo: 'user/app', tag: '2' }], ['ghcr.io/org/app:1.2', { registry: 'ghcr.io', repo: 'org/app', tag: '1.2' }], ['localhost:5000/app', { registry: 'localhost:5000', repo: 'app', tag: 'latest' }], ['registry.example.com:8443/team/svc/api:v3', { registry: 'registry.example.com:8443', repo: 'team/svc/api', tag: 'v3' }]],
    jsSol: `const parts = ref.split('/');
let registry = 'docker.io';
if (parts.length > 1 && (parts[0].includes('.') || parts[0].includes(':') || parts[0] === 'localhost')) registry = parts.shift();
let repo = parts.join('/');
let tag = 'latest';
const c = repo.lastIndexOf(':');
if (c >= 0) { tag = repo.slice(c + 1); repo = repo.slice(0, c); }
if (registry === 'docker.io' && !repo.includes('/')) repo = 'library/' + repo;
return { registry, repo, tag };`,
    pySol: `parts = ref.split('/')
registry = 'docker.io'
if len(parts) > 1 and ('.' in parts[0] or ':' in parts[0] or parts[0] == 'localhost'):
    registry = parts.pop(0)
repo = '/'.join(parts)
tag = 'latest'
c = repo.rfind(':')
if c >= 0:
    tag = repo[c + 1:]
    repo = repo[:c]
if registry == 'docker.io' and '/' not in repo:
    repo = 'library/' + repo
return {'registry': registry, 'repo': repo, 'tag': tag}`,
    hint: 'Take the first path part as the registry only if it has a dot, a colon or is localhost. Then split a tag off the end of what remains.' });

  A({ title: 'Kubernetes memory quantity', js: 'k8sMemory', py: 'k8s_memory', params: 's',
    idea: 'Kubernetes writes memory as a number with an optional suffix. <b>Binary</b> suffixes are powers of 1024: <code>Ki</code>, <code>Mi</code>, <code>Gi</code>, <code>Ti</code>. <b>Decimal</b> suffixes are powers of 1000: <code>k</code>, <code>M</code>, <code>G</code>, <code>T</code>. No suffix means bytes. Getting these wrong by 4.8% (Gi vs G) is a classic cause of out-of-memory kills.',
    ex: '<code>128Mi</code> = 134217728 bytes; <code>500M</code> = 500000000',
    warn: '<code>Mi</code> (mebibyte) and <code>M</code> (megabyte) are different sizes.',
    key: 'Match the suffix exactly, case-sensitive.',
    task: 'return the number of bytes in the quantity <code>s</code> (whole numbers only).',
    t: [['128Mi', 134217728], ['1Gi', 1073741824], ['500M', 500000000], ['2G', 2000000000], ['1024', 1024], ['64Ki', 65536], ['1Ti', 1099511627776], ['512k', 512000]],
    jsSol: `let i = 0;
while (i < s.length && '0123456789'.includes(s[i])) i++;
const mult = { '': 1, Ki: 1024, Mi: 1048576, Gi: 1073741824, Ti: 1099511627776, k: 1000, K: 1000, M: 1000000, G: 1000000000, T: 1000000000000 };
return Number(s.slice(0, i)) * mult[s.slice(i)];`,
    pySol: `i = 0
while i < len(s) and s[i] in '0123456789':
    i += 1
mult = {'': 1, 'Ki': 1024, 'Mi': 1048576, 'Gi': 1073741824, 'Ti': 1099511627776, 'k': 1000, 'K': 1000, 'M': 1000000, 'G': 1000000000, 'T': 1000000000000}
return int(s[:i]) * mult[s[i:]]`,
    hint: 'Digits first, suffix after. Look the suffix up in a table.' });

  A({ title: 'Kubernetes CPU quantity', js: 'k8sCpu', py: 'k8s_cpu', params: 's',
    idea: 'Kubernetes measures CPU in cores, written either as a decimal (<code>0.5</code>, <code>2</code>) or in <b>millicores</b> with an <code>m</code> suffix (<code>500m</code>). One core is 1000 millicores. Scheduling and autoscaling compare these numbers, so convert everything to millicores.',
    ex: '<code>250m</code> = 250; <code>0.25</code> = 250; <code>2</code> = 2000',
    warn: 'Round to a whole number of millicores.',
    key: 'If it ends in “m” it is already millicores; otherwise multiply by 1000.',
    task: 'return the CPU quantity <code>s</code> as a whole number of millicores.',
    t: [['500m', 500], ['2', 2000], ['0.25', 250], ['1.5', 1500], ['100m', 100], ['4', 4000]],
    jsSol: `if (s.endsWith('m')) return Number(s.slice(0, -1));
return Math.round(Number(s) * 1000);`,
    pySol: `if s.endswith('m'):
    return int(s[:-1])
return int(round(float(s) * 1000))`,
    hint: 'Strip a trailing “m”, otherwise multiply by 1000.' });

  A({ title: 'Autoscaler: desired replicas', js: 'desiredReplicas', py: 'desired_replicas', params: 'current, utilization, target, minReplicas, maxReplicas',
    idea: 'The Kubernetes <b>Horizontal Pod Autoscaler</b> adds or removes copies of a service so average load stays near a target. Its core rule: <code>desired = ceil(current × utilization ÷ target)</code>, then clamp the answer between a minimum and a maximum. If four pods run at 90% CPU and the target is 50%, you need ceil(4 × 90 ÷ 50) = 8 pods.',
    ex: '4 pods, 90% used, target 50% → 8; 10 pods at 10% used, min 3 → 3',
    warn: 'Always round <b>up</b> (a fraction of a pod is a whole pod), then clamp.',
    key: 'ceil(current * utilization / target), then min/max.',
    task: 'return the desired replica count.',
    t: [[4, 90, 50, 1, 10, 8], [3, 50, 50, 1, 10, 3], [2, 100, 50, 1, 10, 4], [10, 20, 50, 3, 10, 4], [10, 10, 50, 3, 10, 3], [8, 200, 50, 1, 20, 20], [1, 0, 50, 1, 5, 1]],
    jsSol: `const d = Math.ceil(current * utilization / target);
return Math.max(minReplicas, Math.min(maxReplicas, d));`,
    pySol: `d = -(-(current * utilization) // target)
return max(min_replicas, min(max_replicas, d))`,
    hint: 'Compute the ceiling of current * utilization / target, then clamp with max(min, min(max, value)).' });

  A({ title: 'Service startup order', js: 'startupOrder', py: 'startup_order', params: 'deps',
    idea: 'In a compose file or a deployment pipeline some services must start before others: the web app needs the API, the API needs the database. This is a <b>topological sort</b>. Repeatedly take a service whose dependencies have all started. When several are ready, pick the alphabetically first so the answer is predictable. If a <b>cycle</b> makes it impossible, return an empty list.',
    ex: '{web:[api,cache], api:[db], db:[], cache:[]} → cache, db, api, web',
    warn: 'A cycle (a needs b, b needs a) has no valid order.',
    key: 'Repeat: choose the smallest name whose dependencies are all done.',
    task: 'return the list of service names in a valid start order, or an empty list if there is a cycle. <code>deps</code> maps each service to the list of services it needs.',
    t: [[{ web: ['api', 'cache'], api: ['db'], db: [], cache: [] }, ['cache', 'db', 'api', 'web']], [{ a: [] }, ['a']], [{}, []], [{ a: ['b'], b: ['a'] }, []], [{ x: ['y'], y: [], z: ['y'] }, ['y', 'x', 'z']]],
    jsSol: `const done = [];
const left = Object.keys(deps);
while (left.length) {
  const ready = left.filter(n => deps[n].every(d => done.includes(d))).sort();
  if (!ready.length) return [];
  done.push(ready[0]);
  left.splice(left.indexOf(ready[0]), 1);
}
return done;`,
    pySol: `done = []
left = list(deps.keys())
while left:
    ready = sorted([n for n in left if all(d in done for d in deps[n])])
    if not ready:
        return []
    done.append(ready[0])
    left.remove(ready[0])
return done`,
    hint: 'Loop: find all services whose dependencies are in done, take the alphabetically first. If none are ready, there is a cycle.' });

  A({ title: 'Infrastructure plan: create, update, delete', js: 'planChanges', py: 'plan_changes', params: 'current, desired',
    idea: 'Tools such as Terraform compare what <b>exists</b> with what you <b>want</b>, then print a plan: things to create, update or destroy. Both states are maps of name to settings. A name only in <code>desired</code> is created; only in <code>current</code> is deleted; in both with a different value is updated.',
    ex: 'current {a:1,b:2}, desired {b:3,c:4} → create [c], update [b], delete [a]',
    warn: 'Sort each list so the plan is stable and easy to review.',
    key: 'Three set comparisons over the names.',
    task: 'return an object with sorted lists <code>create</code>, <code>update</code> and <code>delete</code>.',
    t: [[{ a: 1, b: 2 }, { b: 3, c: 4 }, { create: ['c'], update: ['b'], delete: ['a'] }], [{}, { x: 1 }, { create: ['x'], update: [], delete: [] }], [{ a: 1 }, { a: 1 }, { create: [], update: [], delete: [] }], [{ a: 'x', b: 'y' }, {}, { create: [], update: [], delete: ['a', 'b'] }]],
    jsSol: `const c = Object.keys(desired).filter(k => !(k in current)).sort();
const d = Object.keys(current).filter(k => !(k in desired)).sort();
const u = Object.keys(desired).filter(k => k in current && current[k] !== desired[k]).sort();
return { create: c, update: u, delete: d };`,
    pySol: `c = sorted([k for k in desired if k not in current])
d = sorted([k for k in current if k not in desired])
u = sorted([k for k in desired if k in current and current[k] != desired[k]])
return {'create': c, 'update': u, 'delete': d}`,
    hint: 'Create = in desired not current. Delete = in current not desired. Update = in both, different value.' });

  A({ title: 'Parse a database URL', js: 'parseDbUrl', py: 'parse_db_url', params: 'url',
    idea: 'Cloud platforms hand your app a single connection string such as <code>postgres://user:pw@host:5432/dbname?sslmode=require</code>. Split it into <b>scheme</b>, <b>user</b>, <b>password</b>, <b>host</b>, <b>port</b> and <b>database</b>. If the port is missing use the usual default for the scheme: postgres 5432, mysql 3306, redis 6379, mongodb 27017 (otherwise 0).',
    ex: '<code>mysql://root@localhost/shop</code> → user root, no password, port 3306, db shop',
    warn: 'Ignore anything after “?”. The user and password part is optional.',
    key: 'Peel it from the outside in: scheme, query, credentials, path.',
    task: 'return an object with <code>scheme, user, password, host, port, db</code> (port is a number; missing parts are empty strings).',
    t: [['postgres://user:pw@db.example.com:5433/app?sslmode=require', { scheme: 'postgres', user: 'user', password: 'pw', host: 'db.example.com', port: 5433, db: 'app' }], ['mysql://root@localhost/shop', { scheme: 'mysql', user: 'root', password: '', host: 'localhost', port: 3306, db: 'shop' }], ['redis://cache:6379/0', { scheme: 'redis', user: '', password: '', host: 'cache', port: 6379, db: '0' }], ['mongodb://a:b@h1', { scheme: 'mongodb', user: 'a', password: 'b', host: 'h1', port: 27017, db: '' }], ['custom://h:1', { scheme: 'custom', user: '', password: '', host: 'h', port: 1, db: '' }]],
    jsSol: `const i = url.indexOf('://');
const scheme = url.slice(0, i);
let rest = url.slice(i + 3);
const q = rest.indexOf('?');
if (q >= 0) rest = rest.slice(0, q);
let user = '', password = '';
const at = rest.lastIndexOf('@');
if (at >= 0) {
  const cred = rest.slice(0, at);
  rest = rest.slice(at + 1);
  const c = cred.indexOf(':');
  if (c >= 0) { user = cred.slice(0, c); password = cred.slice(c + 1); } else user = cred;
}
let db = '';
const sl = rest.indexOf('/');
if (sl >= 0) { db = rest.slice(sl + 1); rest = rest.slice(0, sl); }
const defaults = { postgres: 5432, postgresql: 5432, mysql: 3306, redis: 6379, mongodb: 27017 };
let host = rest, port = defaults[scheme] || 0;
const pc = rest.lastIndexOf(':');
if (pc >= 0) { host = rest.slice(0, pc); port = Number(rest.slice(pc + 1)); }
return { scheme, user, password, host, port, db };`,
    pySol: `i = url.index('://')
scheme = url[:i]
rest = url[i + 3:]
q = rest.find('?')
if q >= 0:
    rest = rest[:q]
user = ''
password = ''
at = rest.rfind('@')
if at >= 0:
    cred = rest[:at]
    rest = rest[at + 1:]
    c = cred.find(':')
    if c >= 0:
        user = cred[:c]
        password = cred[c + 1:]
    else:
        user = cred
db = ''
sl = rest.find('/')
if sl >= 0:
    db = rest[sl + 1:]
    rest = rest[:sl]
defaults = {'postgres': 5432, 'postgresql': 5432, 'mysql': 3306, 'redis': 6379, 'mongodb': 27017}
host = rest
port = defaults.get(scheme, 0)
pc = rest.rfind(':')
if pc >= 0:
    host = rest[:pc]
    port = int(rest[pc + 1:])
return {'scheme': scheme, 'user': user, 'password': password, 'host': host, 'port': port, 'db': db}`,
    hint: 'Cut off the scheme, drop the query, split credentials at the last “@”, split the path at the first “/”, then look for a port after the last “:”.' });

  A({ title: 'Spot anomalies with z-scores', js: 'zScoreAnomalies', py: 'z_score_anomalies', params: 'values, threshold',
    idea: 'Monitoring tools flag odd readings by asking “how many standard deviations from normal is this?”. That number is the <b>z-score</b>: <code>(value − mean) ÷ standard deviation</code>. Use the <b>population</b> standard deviation (divide by n). A reading is an anomaly when its absolute z-score is <b>greater than</b> the threshold. If every value is identical there is nothing unusual.',
    ex: 'nine 10s and one 100: the 100 has z = 3.0',
    warn: 'A standard deviation of 0 would divide by zero: return an empty list.',
    key: 'mean, standard deviation, then test |z| > threshold.',
    task: 'return the list of <b>indexes</b> whose absolute z-score is greater than <code>threshold</code>.',
    t: [[[10, 10, 10, 10, 10, 10, 10, 10, 10, 100], 2.5, [9]], [[10, 10, 10, 10, 10, 10, 10, 10, 10, 100], 3, []], [[5, 5, 5], 1, []], [[1, 2, 3, 4, 5], 1.4, [0, 4]], [[], 2, []], [[0, 0, 0, 0, 10, 0, 0, 0, 0, 0], 2, [4]]],
    jsSol: `const n = values.length;
if (!n) return [];
const mean = values.reduce((a, b) => a + b, 0) / n;
const sd = Math.sqrt(values.reduce((a, b) => a + (b - mean) * (b - mean), 0) / n);
if (sd === 0) return [];
const out = [];
values.forEach((v, i) => { if (Math.abs(v - mean) / sd > threshold) out.push(i); });
return out;`,
    pySol: `import math
n = len(values)
if n == 0:
    return []
mean = sum(values) / n
sd = math.sqrt(sum((v - mean) * (v - mean) for v in values) / n)
if sd == 0:
    return []
return [i for i, v in enumerate(values) if abs(v - mean) / sd > threshold]`,
    hint: 'Compute mean and population standard deviation, then collect indexes where abs(v - mean) / sd > threshold.' });

  A({ title: 'Parse a Prometheus metric line', js: 'parseMetric', py: 'parse_metric', params: 'line',
    idea: '<b>Prometheus</b> exposes metrics as plain text lines: <code>name{label="value",…} number</code>. The label block is optional. Monitoring agents scrape and parse thousands of these every few seconds. Return the metric name, a map of its labels, and the numeric value.',
    ex: '<code>http_requests_total{method="GET",code="200"} 1027</code>',
    warn: 'Label values are quoted; remove the quotes. (Assume values contain no commas.)',
    key: 'Name is before “{” (or the first space); value is after the last space.',
    task: 'return an object with <code>name</code>, <code>labels</code> (an object) and <code>value</code> (a number).',
    t: [['http_requests_total{method="GET",code="200"} 1027', { name: 'http_requests_total', labels: { method: 'GET', code: '200' }, value: 1027 }], ['up 1', { name: 'up', labels: {}, value: 1 }], ['latency_seconds 0.25', { name: 'latency_seconds', labels: {}, value: 0.25 }], ['cpu{core="0"} 12.5', { name: 'cpu', labels: { core: '0' }, value: 12.5 }]],
    jsSol: `line = line.trim();
const sp = line.lastIndexOf(' ');
const value = Number(line.slice(sp + 1));
const head = line.slice(0, sp);
const b = head.indexOf('{');
if (b < 0) return { name: head, labels: {}, value };
const labels = {};
const inner = head.slice(b + 1, head.lastIndexOf('}'));
if (inner) inner.split(',').forEach(p => {
  const e = p.indexOf('=');
  labels[p.slice(0, e).trim()] = p.slice(e + 1).trim().slice(1, -1);
});
return { name: head.slice(0, b), labels, value };`,
    pySol: `line = line.strip()
sp = line.rfind(' ')
v = float(line[sp + 1:])
value = int(v) if v == int(v) else v
head = line[:sp]
b = head.find('{')
if b < 0:
    return {'name': head, 'labels': {}, 'value': value}
labels = {}
inner = head[b + 1:head.rfind('}')]
if inner:
    for p in inner.split(','):
        e = p.find('=')
        labels[p[:e].strip()] = p[e + 1:].strip()[1:-1]
return {'name': head[:b], 'labels': labels, 'value': value}`,
    hint: 'The value is after the last space. If there is a “{”, split the labels on commas and remove the quotes from each value.' });

  A({ title: 'Kubernetes label selector', js: 'selectorMatches', py: 'selector_matches', params: 'selector, labels',
    idea: 'Kubernetes connects things by <b>labels</b>: a Service finds its pods, a Deployment manages its pods, and <code>kubectl get pods -l app=web</code> filters them. A selector is a comma-separated list of conditions that must <i>all</i> hold: <code>key=value</code>, <code>key!=value</code>, <code>key</code> (label exists) and <code>!key</code> (label absent). An empty selector matches everything.',
    ex: '<code>app=web,tier!=db</code> matches {app:web, tier:fe} but not {app:web, tier:db}',
    warn: '<code>tier!=db</code> also matches pods that have no tier label at all.',
    key: 'Every condition must pass.',
    task: 'return true if <code>labels</code> satisfy every condition in <code>selector</code>.',
    t: [['app=web', { app: 'web' }, true], ['app=web', { app: 'api' }, false], ['app=web,tier!=db', { app: 'web', tier: 'fe' }, true], ['app=web,tier!=db', { app: 'web', tier: 'db' }, false], ['env', { env: 'x' }, true], ['env', {}, false], ['!env', {}, true], ['!env', { env: 'p' }, false], ['', { a: '1' }, true], ['tier!=db', {}, true]],
    jsSol: `if (!selector.trim()) return true;
return selector.split(',').every(raw => {
  const c = raw.trim();
  if (c.includes('!=')) { const [k, v] = c.split('!='); return labels[k] !== v; }
  if (c.includes('=')) { const [k, v] = c.split('='); return labels[k] === v; }
  if (c[0] === '!') return !(c.slice(1) in labels);
  return c in labels;
});`,
    pySol: `if not selector.strip():
    return True
for raw in selector.split(','):
    c = raw.strip()
    if '!=' in c:
        k, v = c.split('!=')
        ok = labels.get(k) != v
    elif '=' in c:
        k, v = c.split('=')
        ok = labels.get(k) == v
    elif c[0] == '!':
        ok = c[1:] not in labels
    else:
        ok = c in labels
    if not ok:
        return False
return True`,
    hint: 'Check “!=” before “=”. Handle a leading “!” and a bare key last.' });

  A({ title: 'Wildcard (glob) matching', js: 'globMatch', py: 'glob_match', params: 'pattern, text',
    idea: '<b>Globs</b> are the simple wildcard patterns used in <code>.gitignore</code>, shell commands, CI path filters and cloud bucket rules. <code>*</code> matches any run of characters (even none) and <code>?</code> matches exactly one character. Everything else must match itself. A neat way to do it without recursion: walk both strings; when you meet a <code>*</code> remember where it was, and if a later mismatch happens, back up and let that star swallow one more character.',
    ex: '<code>*.js</code> matches app.js but not app.jsx; <code>a?c</code> matches abc but not ac',
    warn: 'Check for <code>*</code> in the <i>pattern</i> before comparing characters, so a literal * in the text is treated as ordinary text.',
    key: 'Remember the last star; on mismatch, retry with the star eating one more character.',
    task: 'return true if the whole <code>text</code> matches <code>pattern</code>.',
    t: [['*.js', 'app.js', true], ['*.js', 'app.jsx', false], ['a?c', 'abc', true], ['a?c', 'ac', false], ['*', '', true], ['', '', true], ['a*b*c', 'aXXbYYc', true], ['a*b*c', 'aXXbYY', false], ['**/test*', 'x/test1', true], ['*.tar.gz', 'x.tar.gz', true], ['src/*.py', 'src/a.py', true]],
    jsSol: `let p = 0, t = 0, star = -1, mark = 0;
while (t < text.length) {
  if (p < pattern.length && pattern[p] === '*') { star = p; mark = t; p++; }
  else if (p < pattern.length && (pattern[p] === '?' || pattern[p] === text[t])) { p++; t++; }
  else if (star >= 0) { p = star + 1; mark++; t = mark; }
  else return false;
}
while (p < pattern.length && pattern[p] === '*') p++;
return p === pattern.length;`,
    pySol: `p = 0
t = 0
star = -1
mark = 0
while t < len(text):
    if p < len(pattern) and pattern[p] == '*':
        star = p
        mark = t
        p += 1
    elif p < len(pattern) and (pattern[p] == '?' or pattern[p] == text[t]):
        p += 1
        t += 1
    elif star >= 0:
        p = star + 1
        mark += 1
        t = mark
    else:
        return False
while p < len(pattern) and pattern[p] == '*':
    p += 1
return p == len(pattern)`,
    hint: 'Two pointers p and t. Keep star and mark. When stuck, move p back to star+1 and advance mark by one.' });
})();
