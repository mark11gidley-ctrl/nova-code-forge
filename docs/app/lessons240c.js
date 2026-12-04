/* ===================== Cloud and Dev Labs II, part 3: firewalls, storage, backups, availability (Nova Code Forge 24.0) =====================
   JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const A = o => F(Object.assign({ track: 'Cloud and DevOps Labs', pre: 'cl-' }, o));
  const R1 = [['allow', '10.0.0.0/8', 22], ['deny', '10.0.5.0/24', 0], ['allow', '0.0.0.0/0', 443]];

  A({ title: 'Firewall rules: first match wins', js: 'aclAllow', py: 'acl_allow', params: 'rules, ip, port',
    idea: 'Cloud firewalls, network ACLs and proxies check a connection against a <b>list of rules in order</b>. The <b>first rule that matches</b> decides; if no rule matches the connection is <b>denied</b> (“default deny”, the safe choice). A rule is <code>[action, cidr, port]</code> where port 0 means any port. Rule order matters: a broad <i>allow</i> placed above a narrow <i>deny</i> hides it.',
    ex: 'rules: allow 10.0.0.0/8 port 22; deny 10.0.5.0/24 any → 10.0.5.9 on port 80 is denied, on port 22 is allowed (first rule matches first)',
    warn: 'No match at all means “deny”.',
    key: 'Walk the rules in order; return at the first rule whose CIDR and port both match.',
    task: 'return “allow” or “deny” for a connection from <code>ip</code> to <code>port</code>.',
    t: [[R1, '10.1.1.1', 22, 'allow'], [R1, '10.0.5.9', 80, 'deny'], [R1, '8.8.8.8', 443, 'allow'], [R1, '8.8.8.8', 22, 'deny'], [R1, '10.0.5.9', 22, 'allow'], [[], '1.1.1.1', 80, 'deny']],
    jsSol: `const toInt = s => s.split('.').reduce((a, x) => a * 256 + Number(x), 0);
for (const [action, cidr, p] of rules) {
  const [net, bits] = cidr.split('/');
  const size = Math.pow(2, 32 - Number(bits));
  const inside = Math.floor(toInt(ip) / size) === Math.floor(toInt(net) / size);
  if (inside && (p === 0 || p === port)) return action;
}
return 'deny';`,
    pySol: `def to_int(s):
    n = 0
    for x in s.split('.'):
        n = n * 256 + int(x)
    return n
for action, cidr, p in rules:
    net, bits = cidr.split('/')
    size = 2 ** (32 - int(bits))
    inside = to_int(ip) // size == to_int(net) // size
    if inside and (p == 0 or p == port):
        return action
return 'deny'`,
    hint: 'Loop through the rules; the first one where the ip is in the CIDR and the port matches (or is 0) gives the answer.' });

  A({ title: 'Split a network into subnets', js: 'subnetSplit', py: 'subnet_split', params: 'cidr, newBits',
    idea: 'When you design a cloud network (a <b>VPC</b>) you carve a big block into smaller <b>subnets</b>: one per availability zone, one public, one private. Borrowing <code>newBits</code> more bits for the network part cuts a block into <code>2^newBits</code> equal pieces. Each piece has <code>2^(32 - newPrefix)</code> addresses, and they follow each other without gaps.',
    ex: '<code>10.0.0.0/24</code> into 4 parts → /26 blocks starting at .0, .64, .128, .192',
    warn: 'Convert the address to a number, add multiples of the block size, then convert back to dotted form.',
    key: 'start + i * size, written back as four bytes.',
    task: 'return the list of subnet CIDR strings in order.',
    t: [['10.0.0.0/24', 2, ['10.0.0.0/26', '10.0.0.64/26', '10.0.0.128/26', '10.0.0.192/26']], ['192.168.0.0/16', 1, ['192.168.0.0/17', '192.168.128.0/17']], ['10.0.0.0/30', 0, ['10.0.0.0/30']], ['172.16.0.0/20', 2, ['172.16.0.0/22', '172.16.4.0/22', '172.16.8.0/22', '172.16.12.0/22']]],
    jsSol: `const [net, bits] = cidr.split('/');
const base = net.split('.').reduce((a, x) => a * 256 + Number(x), 0);
const prefix = Number(bits) + newBits;
const size = Math.pow(2, 32 - prefix);
const out = [];
for (let i = 0; i < Math.pow(2, newBits); i++) {
  const n = base + i * size;
  out.push([Math.floor(n / 16777216) % 256, Math.floor(n / 65536) % 256, Math.floor(n / 256) % 256, n % 256].join('.') + '/' + prefix);
}
return out;`,
    pySol: `net, bits = cidr.split('/')
base = 0
for x in net.split('.'):
    base = base * 256 + int(x)
prefix = int(bits) + new_bits
size = 2 ** (32 - prefix)
out = []
for i in range(2 ** new_bits):
    n = base + i * size
    out.append('.'.join([str(n // 16777216 % 256), str(n // 65536 % 256), str(n // 256 % 256), str(n % 256)]) + '/' + str(prefix))
return out`,
    hint: 'prefix = bits + newBits; size = 2 ** (32 - prefix). Subnet i starts at base + i * size.' });

  A({ title: 'SLA percentage to allowed downtime', js: 'slaDowntime', py: 'sla_downtime', params: 'percent',
    idea: 'An <b>SLA</b> or <b>SLO</b> such as “99.9% uptime” sounds strict, but how much downtime does it allow? Take a 30-day month: 30 × 24 × 60 = 43,200 minutes. Allowed downtime is the unavailable fraction of that: <code>43200 × (100 − percent) ÷ 100</code>. Each extra “nine” divides the budget by ten.',
    ex: '99.9% → 43.2 minutes a month; 99.99% → 4.32 minutes',
    warn: 'Round to two decimal places.',
    key: '43,200 minutes × the unavailable share.',
    task: 'return the allowed downtime in minutes for a 30-day month, rounded to 2 decimals.',
    t: [[99.9, 43.2], [99.99, 4.32], [99, 432], [99.5, 216], [100, 0], [99.999, 0.43]],
    jsSol: `return Math.round(43200 * (100 - percent) / 100 * 100) / 100;`,
    pySol: `r = round(43200 * (100 - percent) / 100, 2)
return int(r) if r == int(r) else r`,
    hint: 'minutes = 43200 * (100 - percent) / 100, then round to 2 decimals.' });

  const K = ['a.txt', 'img/1.png', 'img/2.png', 'docs/x/y.md', 'docs/z.md'];
  A({ title: 'List a “folder” in object storage', js: 'listPrefixes', py: 'list_prefixes', params: 'keys, prefix',
    idea: 'Object stores such as S3 have no real folders: a bucket is a flat list of keys like <code>docs/x/y.md</code>. A “folder view” is made by <b>prefix and delimiter</b>: for a prefix, keys with no further “/” after it are <b>files</b>, and keys that continue past a “/” are grouped into <b>folders</b> (common prefixes, ending in “/”). Return both lists sorted, with no duplicate folders.',
    ex: 'prefix “docs/”: files [docs/z.md], folders [docs/x/]',
    warn: 'Keys that do not start with the prefix are ignored.',
    key: 'Look at the rest of the key after the prefix: is there a “/” in it?',
    task: 'return an object with sorted lists <code>files</code> and <code>folders</code>.',
    t: [[K, '', { files: ['a.txt'], folders: ['docs/', 'img/'] }], [K, 'docs/', { files: ['docs/z.md'], folders: ['docs/x/'] }], [K, 'img/', { files: ['img/1.png', 'img/2.png'], folders: [] }], [K, 'nope/', { files: [], folders: [] }], [[], '', { files: [], folders: [] }]],
    jsSol: `const files = [], folders = new Set();
for (const k of keys) {
  if (!k.startsWith(prefix)) continue;
  const rest = k.slice(prefix.length);
  const i = rest.indexOf('/');
  if (i < 0) files.push(k); else folders.add(prefix + rest.slice(0, i + 1));
}
return { files: files.sort(), folders: [...folders].sort() };`,
    pySol: `files = []
folders = set()
for k in keys:
    if not k.startswith(prefix):
        continue
    rest = k[len(prefix):]
    i = rest.find('/')
    if i < 0:
        files.append(k)
    else:
        folders.add(prefix + rest[:i + 1])
return {'files': sorted(files), 'folders': sorted(folders)}`,
    hint: 'Strip the prefix; if the remainder has no “/” it is a file, otherwise record prefix + everything up to and including the first “/”.' });

  A({ title: 'Which backups to keep', js: 'keepBackups', py: 'keep_backups', params: 'days, daily, weekly',
    idea: 'Keeping every backup forever is expensive; keeping too few is dangerous. A common <b>retention policy</b>: keep the newest <code>daily</code> backups, plus <b>one per week</b> (the newest backup of that week) for the <code>weekly</code> most recent older weeks. Backups are numbered by day; week number is <code>day ÷ 7</code> (whole part).',
    ex: 'days 1–20, daily 3, weekly 2 → keep 13, 17, 18, 19, 20',
    warn: 'The weekly picks only come from backups that were not already kept as daily ones.',
    key: 'Newest N first; then the newest of each remaining week.',
    task: 'return the sorted (ascending) list of day numbers to keep.',
    t: [[[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], 3, 2, [13, 17, 18, 19, 20]], [[5, 6, 7, 8, 9, 10], 2, 1, [8, 9, 10]], [[], 3, 2, []], [[3], 5, 0, [3]], [[1, 2, 3], 1, 0, [3]], [[10, 3, 9, 1], 1, 2, [3, 9, 10]]],
    jsSol: `const desc = [...new Set(days)].sort((a, b) => b - a);
const keep = desc.slice(0, daily);
const weeks = [];
for (const d of desc.slice(daily)) {
  const w = Math.floor(d / 7);
  if (!weeks.includes(w) && weeks.length < weekly) { weeks.push(w); keep.push(d); }
}
return keep.sort((a, b) => a - b);`,
    pySol: `desc = sorted(set(days), reverse=True)
keep = desc[:daily]
weeks = []
for d in desc[daily:]:
    w = d // 7
    if w not in weeks and len(weeks) < weekly:
        weeks.append(w)
        keep.append(d)
return sorted(keep)`,
    hint: 'Sort newest first. Take the first daily. Then go through the rest; keep a day if its week is new and you have fewer than weekly weeks.' });

  A({ title: 'Availability of serial and parallel systems', js: 'compositeAvailability', py: 'composite_availability', params: 'kind, values',
    idea: 'If your app needs the load balancer <b>and</b> the app server <b>and</b> the database, they are in <b>series</b>: the whole works only when every part works, so you <b>multiply</b> availabilities (0.99 × 0.99 = 0.9801, worse than either!). If you run redundant copies and any one is enough, they are in <b>parallel</b>: the whole fails only when every copy fails, so availability is <code>1 − (1−a₁)(1−a₂)…</code>. This is why redundancy beats buying a slightly better single server.',
    ex: 'serial [0.99, 0.99] → 0.9801; parallel [0.9, 0.9] → 0.99',
    warn: 'Round the answer to 6 decimal places.',
    key: 'Serial: product. Parallel: one minus the product of the failure chances.',
    task: 'return the combined availability (between 0 and 1), rounded to 6 decimals. <code>kind</code> is “serial” or “parallel”.',
    t: [['serial', [0.99, 0.99], 0.9801], ['parallel', [0.9, 0.9], 0.99], ['serial', [1, 0.5], 0.5], ['parallel', [0.5], 0.5], ['serial', [], 1], ['parallel', [0.99, 0.99, 0.99], 0.999999]],
    jsSol: `let r;
if (kind === 'serial') r = values.reduce((a, v) => a * v, 1);
else r = 1 - values.reduce((a, v) => a * (1 - v), 1);
return Math.round(r * 1000000) / 1000000;`,
    pySol: `if kind == 'serial':
    r = 1
    for v in values:
        r *= v
else:
    f = 1
    for v in values:
        f *= (1 - v)
    r = 1 - f
r = round(r, 6)
return int(r) if r == int(r) else r`,
    hint: 'Serial multiplies the values. Parallel multiplies (1 - value) and subtracts from 1.' });

  const I = [['small', 1, 2, 10], ['medium', 2, 4, 20], ['big', 8, 32, 80], ['cpuopt', 4, 4, 35], ['memopt', 2, 16, 30]];
  A({ title: 'Pick the cheapest instance that fits', js: 'cheapestInstance', py: 'cheapest_instance', params: 'instances, cpu, mem',
    idea: 'Cloud providers sell machines in fixed sizes. Given what your app needs (<code>cpu</code> cores and <code>mem</code> GB of memory), pick the <b>cheapest</b> machine that has <b>at least</b> both. Each machine is <code>[name, cpu, mem, price]</code>. If two cost the same choose the alphabetically first name; if none fit return an empty string.',
    ex: 'needing 3 cores and 2 GB → the 4-core machine at 35 beats the 8-core at 80',
    warn: 'Check both CPU and memory; a cheap machine with enough CPU but too little RAM does not fit.',
    key: 'Filter, then take the minimum by (price, name).',
    task: 'return the name of the best machine, or an empty string.',
    t: [[I, 2, 4, 'medium'], [I, 3, 2, 'cpuopt'], [I, 1, 8, 'memopt'], [I, 16, 1, ''], [I, 1, 1, 'small'], [[['b', 1, 1, 5], ['a', 1, 1, 5]], 1, 1, 'a']],
    jsSol: `const ok = instances.filter(m => m[1] >= cpu && m[2] >= mem);
if (!ok.length) return '';
ok.sort((x, y) => x[3] - y[3] || (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0));
return ok[0][0];`,
    pySol: `ok = [m for m in instances if m[1] >= cpu and m[2] >= mem]
if not ok:
    return ''
ok.sort(key=lambda m: (m[3], m[0]))
return ok[0][0]`,
    hint: 'Keep only machines with enough CPU and memory, sort by price then name, return the first name.' });

  A({ title: 'Secrets due for rotation', js: 'secretsDue', py: 'secrets_due', params: 'secrets, now, maxAge',
    idea: 'API keys and passwords should be <b>rotated</b> (replaced) regularly, so a leaked old key stops working. A secrets inventory lists each secret and the day it was created. A secret is <b>due</b> when its age (<code>now − created</code>) is at least the maximum allowed age.',
    ex: 'now 100, max age 60: a secret created on day 10 (age 90) is due; one created on day 50 (age 50) is not',
    warn: '“At least” means an age exactly equal to the limit is due.',
    key: 'age = now - created; due if age >= maxAge.',
    task: 'return the alphabetically sorted names of secrets that are due. Each secret is <code>[name, createdDay]</code>.',
    t: [[[['db', 10], ['api', 50], ['aws', 90]], 100, 60, ['db']], [[['db', 10], ['api', 50], ['aws', 90]], 100, 50, ['api', 'db']], [[], 10, 5, []], [[['x', 0]], 0, 0, ['x']]],
    jsSol: `return secrets.filter(s => now - s[1] >= maxAge).map(s => s[0]).sort();`,
    pySol: `return sorted([s[0] for s in secrets if now - s[1] >= max_age])`,
    hint: 'Filter secrets by now - created >= maxAge, then sort the names.' });

  A({ title: 'Parse an AWS ARN', js: 'parseArn', py: 'parse_arn', params: 'arn',
    idea: 'Every AWS resource has an <b>ARN</b> (Amazon Resource Name): <code>arn:partition:service:region:account:resource</code>. Policies, logs and error messages are full of them. Some services leave the region or account empty (S3 buckets have neither). The <b>resource</b> part may itself contain colons and slashes, so everything after the fifth colon belongs to it.',
    ex: '<code>arn:aws:iam::123456789012:role/Admin</code> → service iam, region empty, account 123456789012, resource role/Admin',
    warn: 'Return an empty object if the text is not an ARN (it must start with “arn:” and have at least 6 parts).',
    key: 'Split on colons, but glue the tail back together.',
    task: 'return an object with <code>partition, service, region, account, resource</code>.',
    t: [['arn:aws:s3:::my-bucket/key', { partition: 'aws', service: 's3', region: '', account: '', resource: 'my-bucket/key' }], ['arn:aws:iam::123456789012:role/Admin', { partition: 'aws', service: 'iam', region: '', account: '123456789012', resource: 'role/Admin' }], ['arn:aws:lambda:us-east-1:123456789012:function:my-fn', { partition: 'aws', service: 'lambda', region: 'us-east-1', account: '123456789012', resource: 'function:my-fn' }], ['nope', {}]],
    jsSol: `const p = arn.split(':');
if (p[0] !== 'arn' || p.length < 6) return {};
return { partition: p[1], service: p[2], region: p[3], account: p[4], resource: p.slice(5).join(':') };`,
    pySol: `p = arn.split(':')
if p[0] != 'arn' or len(p) < 6:
    return {}
return {'partition': p[1], 'service': p[2], 'region': p[3], 'account': p[4], 'resource': ':'.join(p[5:])}`,
    hint: 'Split on “:”. The first five fields are fixed; join the rest back with “:”.' });

  A({ title: 'Parse Docker port mappings', js: 'parsePorts', py: 'parse_ports', params: 'specs',
    idea: 'In Docker and compose files, <code>ports:</code> entries connect the host to a container: <code>"8080:80"</code> (host port 8080 → container port 80), <code>"127.0.0.1:5432:5432"</code> (only reachable from this machine) and <code>"3000"</code> (container port 3000, host port chosen randomly). Binding to <code>127.0.0.1</code> instead of all interfaces is an easy security win.',
    ex: '“127.0.0.1:5432:5432” → ip 127.0.0.1, host 5432, container 5432',
    warn: 'With a single number the host port is unknown: use 0. Ports are numbers.',
    key: 'The number of colons tells you which fields are present.',
    task: 'return a list of objects <code>{ip, host, container}</code> (ip is an empty string when not given).',
    t: [[['8080:80'], [{ ip: '', host: 8080, container: 80 }]], [['127.0.0.1:5432:5432'], [{ ip: '127.0.0.1', host: 5432, container: 5432 }]], [['3000'], [{ ip: '', host: 0, container: 3000 }]], [['80:80', '443:8443'], [{ ip: '', host: 80, container: 80 }, { ip: '', host: 443, container: 8443 }]], [[], []]],
    jsSol: `return specs.map(s => {
  const p = s.split(':');
  if (p.length === 1) return { ip: '', host: 0, container: Number(p[0]) };
  if (p.length === 2) return { ip: '', host: Number(p[0]), container: Number(p[1]) };
  return { ip: p[0], host: Number(p[1]), container: Number(p[2]) };
});`,
    pySol: `out = []
for s in specs:
    p = s.split(':')
    if len(p) == 1:
        out.append({'ip': '', 'host': 0, 'container': int(p[0])})
    elif len(p) == 2:
        out.append({'ip': '', 'host': int(p[0]), 'container': int(p[1])})
    else:
        out.append({'ip': p[0], 'host': int(p[1]), 'container': int(p[2])})
return out`,
    hint: 'Split each spec on “:”. One part = container only; two = host and container; three = ip, host, container.' });
})();
