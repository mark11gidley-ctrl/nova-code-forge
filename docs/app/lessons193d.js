/* ===================== Cybersecurity practice V (Nova Code Forge 19.3) =====================
   Four more tracks x 8 problems (32 problems = 64 JavaScript + Python lessons): Password & Auth Defense, Network Protocol Parsing,
   Cloud & Config Audit, Incident Triage. All on made-up data; nothing touches a network or a real system. */
Object.assign(window.PRACTICE_TIPS, {
  'Password & Auth Defense': { js: '<p>Good authentication code is strict and boring: check length first, rate-limit attempts, never reveal which part of a login was wrong, and compare secrets safely. These lessons practise the small checks around that.</p>', py: '<p>Good authentication code is strict and boring: check length first, rate-limit attempts, never reveal which part of a login was wrong, and compare secrets safely. These lessons practise the small checks around that.</p>' },
  'Network Protocol Parsing': { js: '<p>Defenders read protocols as plain text and bit fields: MAC addresses, request lines, query strings, DNS names, TCP flags, checksums. Parse strictly and return <code>null</code> for anything malformed.</p>', py: '<p>Defenders read protocols as plain text and bit fields: MAC addresses, request lines, query strings, DNS names, TCP flags, checksums. Parse strictly and return <code>None</code> for anything malformed.</p>' },
  'Cloud & Config Audit': { js: '<p>Most cloud breaches are <b>misconfiguration</b>: public storage, wildcard permissions, old keys, unencrypted disks. Audits are loops over lists of settings that report what breaks the rule.</p>', py: '<p>Most cloud breaches are <b>misconfiguration</b>: public storage, wildcard permissions, old keys, unencrypted disks. Audits are loops over lists of settings that report what breaks the rule.</p>' },
  'Incident Triage': { js: '<p>Triage turns many alerts into a short, ordered list: score them, merge duplicates, group by host, and escalate what is confirmed and important. Keep rules simple and explainable.</p>', py: '<p>Triage turns many alerts into a short, ordered list: score them, merge duplicates, group by host, and escalate what is confirmed and important. Keep rules simple and explainable.</p>' },
});

addProblems('Password & Auth Defense', [
  ['passwordPolicyOk', 'pw', 'true if the password has at least 12 characters AND contains a lowercase letter, an uppercase letter and a digit.', [['Correct1Horse9', true], ['short1A', false], ['alllowercase12345', false], ['NoDigitsHereAtAll', false]],
    String.raw`return pw.length >= 12 && /[a-z]/.test(pw) && /[A-Z]/.test(pw) && /[0-9]/.test(pw);`,
    String.raw`import re
return len(pw) >= 12 and re.search(r"[a-z]", pw) is not None and re.search(r"[A-Z]", pw) is not None and re.search(r"[0-9]", pw) is not None`, 'Length first, then one test per character class. (Modern guidance favours length over composition rules.)'],
  ['onCommonList', 'pw, common', 'true if the password (ignoring case) appears in the list of common passwords.', [['Password1', ['password1', '123456'], true], ['xk29!Lm', ['password1'], false], ['', [], false]],
    String.raw`return common.map(p => p.toLowerCase()).includes(pw.toLowerCase());`,
    String.raw`return pw.lower() in [p.lower() for p in common]`, 'Real systems check against large breached-password lists.'],
  ['attemptsLeft', 'failed, maximum', 'how many login attempts remain before lock-out (never below 0)?', [[0, 5, 5], [3, 5, 2], [9, 5, 0]],
    String.raw`return Math.max(0, maximum - failed);`, String.raw`return max(0, maximum - failed)`, 'Subtract, but clamp at zero.'],
  ['looksLikeOtp', 'code', 'true if the text is exactly six digits (a typical one-time code).', [['123456', true], ['12345', false], ['12a456', false], ['1234567', false]],
    String.raw`return /^\d{6}$/.test(code);`, String.raw`import re
return re.fullmatch(r"\d{6}", code) is not None`, 'Anchor the pattern with ^ and $ so extra characters fail.'],
  ['hasTripleRepeat', 'pw', 'true if any character appears three or more times in a row (like "aaa").', [['password', false], ['paaassword', true], ['abc111', true], ['', false]],
    String.raw`return /(.)\1\1/.test(pw);`, String.raw`import re
return re.search(r"(.)\1\1", pw) is not None`, 'A back-reference \\1 matches the same character again.'],
  ['strengthLabel', 'bits', 'entropy bits → label: below 28 "very weak", below 36 "weak", below 60 "fair", below 80 "strong", otherwise "very strong".', [[10, 'very weak'], [30, 'weak'], [50, 'fair'], [70, 'strong'], [90, 'very strong'], [28, 'weak']],
    String.raw`return bits < 28 ? 'very weak' : bits < 36 ? 'weak' : bits < 60 ? 'fair' : bits < 80 ? 'strong' : 'very strong';`,
    String.raw`return "very weak" if bits < 28 else "weak" if bits < 36 else "fair" if bits < 60 else "strong" if bits < 80 else "very strong"`, 'Check the thresholds in order.'],
  ['hideEmail', 'email', 'mask the local part: keep its first character, replace the rest with "*" (same length), keep the domain. "alice@example.com" → "a****@example.com".', [['alice@example.com', 'a****@example.com'], ['bo@x.io', 'b*@x.io'], ['z@y.com', 'z@y.com']],
    String.raw`const [local, domain] = email.split('@');
return local[0] + '*'.repeat(local.length - 1) + '@' + domain;`,
    String.raw`local, domain = email.split("@")
return local[0] + "*" * (len(local) - 1) + "@" + domain`, 'Masked emails appear in “we sent a code to…” screens without leaking the address.'],
  ['rateLimitAllows', 'times, now, limit, window', 'times are earlier request times (seconds). Allow the new request at time now only if fewer than limit requests happened in the last window seconds (times greater than now − window).', [[[1, 2, 3], 4, 5, 10, true], [[1, 2, 3, 4, 5], 6, 5, 10, false], [[1, 2, 3, 4, 5], 20, 5, 10, true], [[], 1, 1, 5, true]],
    String.raw`return times.filter(t => t > now - window).length < limit;`,
    String.raw`return sum(1 for t in times if t > now - window) < limit`, 'Count only the recent requests.'],
]);

addProblems('Network Protocol Parsing', [
  ['cleanMac', 's', 'accept a MAC written like "AA-BB-CC-DD-EE-FF" or "aa:bb:cc:dd:ee:ff" and return it lower-case with colons; return null if it is not six hex pairs.', [['AA-BB-CC-DD-EE-FF', 'aa:bb:cc:dd:ee:ff'], ['aa:bb:cc:dd:ee:ff', 'aa:bb:cc:dd:ee:ff'], ['aa:bb:cc', null], ['gg:bb:cc:dd:ee:ff', null]],
    String.raw`if (!/^([0-9a-fA-F]{2}[-:]){5}[0-9a-fA-F]{2}$/.test(s)) return null;
return s.toLowerCase().replace(/-/g, ':');`,
    String.raw`import re
if not re.fullmatch(r"([0-9a-fA-F]{2}[-:]){5}[0-9a-fA-F]{2}", s):
    return None
return s.lower().replace("-", ":")`, 'Validate strictly first, then normalise.'],
  ['isPrivateIpv4', 'ip', 'true for private ranges: 10.x.x.x, 172.16.x.x–172.31.x.x, 192.168.x.x.', [['10.1.2.3', true], ['172.20.0.1', true], ['172.32.0.1', false], ['192.168.0.9', true], ['8.8.8.8', false]],
    String.raw`const [a, b] = ip.split('.').map(Number);
return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);`,
    String.raw`a, b = [int(x) for x in ip.split(".")][:2]
return a == 10 or (a == 172 and 16 <= b <= 31) or (a == 192 and b == 168)`, 'Only the first two numbers matter.'],
  ['parseRequestLine', 'line', 'split "GET /a?b=1 HTTP/1.1" into [method, path, version] (just the parts). Return null unless there are exactly three parts.', [['GET /a?b=1 HTTP/1.1', ['GET', '/a?b=1', 'HTTP/1.1']], ['GET /', null], ['POST /login HTTP/1.0', ['POST', '/login', 'HTTP/1.0']]],
    String.raw`const p = line.split(' ');
return p.length === 3 ? p : null;`,
    String.raw`p = line.split(" ")
return p if len(p) == 3 else None`, 'Strict parsing rejects malformed requests instead of guessing.'],
  ['decodeQueryString', 'qs', 'parse "a=1&b=hello%20x" into an object/dict, decoding %XX and treating "+" as a space. Empty text → {}.', [['a=1&b=hello%20x', { a: '1', b: 'hello x' }], ['q=a+b', { q: 'a b' }], ['', {}]],
    String.raw`const out = {};
for (const part of qs.split('&')) {
  if (!part) continue;
  const i = part.indexOf('=');
  const k = i < 0 ? part : part.slice(0, i), v = i < 0 ? '' : part.slice(i + 1);
  out[decodeURIComponent(k.replace(/\+/g, ' '))] = decodeURIComponent(v.replace(/\+/g, ' '));
}
return out;`,
    String.raw`from urllib.parse import unquote_plus
out = {}
for part in qs.split("&"):
    if not part:
        continue
    k, _, v = part.partition("=")
    out[unquote_plus(k)] = unquote_plus(v)
return out`, 'Decode after splitting, so an encoded “&” cannot split a value.'],
  ['validDnsName', 'name', 'true if every dot-separated label is 1–63 characters of a–z, 0–9 or "-" (not starting or ending with "-") and the whole name is at most 253 characters. Compare case-insensitively.', [['example.com', true], ['-bad.com', false], ['a..b', false], ['EXAMPLE.org', true], ['good-name.io', true]],
    String.raw`if (!name || name.length > 253) return false;
return name.toLowerCase().split('.').every(l => /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/.test(l));`,
    String.raw`import re
if not name or len(name) > 253:
    return False
return all(re.fullmatch(r"[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?", l) is not None for l in name.lower().split("."))`, 'Test each label on its own.'],
  ['tcpFlagNames', 'flags', 'decode a TCP flags number into names in this order: FIN=1, SYN=2, RST=4, PSH=8, ACK=16, URG=32. 18 → ["SYN","ACK"].', [[2, ['SYN']], [18, ['SYN', 'ACK']], [0, []], [41, ['FIN', 'PSH', 'URG']]],
    String.raw`const names = ['FIN', 'SYN', 'RST', 'PSH', 'ACK', 'URG'];
return names.filter((n, i) => flags & (1 << i));`,
    String.raw`names = ["FIN", "SYN", "RST", "PSH", "ACK", "URG"]
return [n for i, n in enumerate(names) if flags & (1 << i)]`, 'Each flag is one bit; test it with &.'],
  ['internetChecksum', 'data', 'the 16-bit Internet checksum of a list of bytes: add the bytes as big-endian 16-bit words (pad a final odd byte with 0), fold any carry back in, then invert (bitwise NOT, 16 bits).', [[[0, 1, 0, 2], 65532], [[255, 255], 0], [[1], 65279], [[], 65535]],
    String.raw`let sum = 0;
for (let i = 0; i < data.length; i += 2) sum += (data[i] << 8) + (data[i + 1] || 0);
while (sum > 0xffff) sum = (sum & 0xffff) + (sum >> 16);
return ~sum & 0xffff;`,
    String.raw`total = 0
for i in range(0, len(data), 2):
    total += (data[i] << 8) + (data[i + 1] if i + 1 < len(data) else 0)
while total > 0xFFFF:
    total = (total & 0xFFFF) + (total >> 16)
return ~total & 0xFFFF`, 'IP, TCP and UDP use this ones-complement sum to catch corruption.'],
  ['prefixToMask', 'prefix', 'turn a CIDR prefix length (0–32) into a dotted netmask: 24 → "255.255.255.0".', [[24, '255.255.255.0'], [0, '0.0.0.0'], [32, '255.255.255.255'], [20, '255.255.240.0']],
    String.raw`const out = [];
for (let i = 0; i < 4; i++) {
  const bits = Math.max(0, Math.min(8, prefix - 8 * i));
  out.push((256 - Math.pow(2, 8 - bits)) % 256);
}
return out.join('.');`,
    String.raw`out = []
for i in range(4):
    bits = max(0, min(8, prefix - 8 * i))
    out.append(256 - 2 ** (8 - bits) if bits else 0)
return ".".join(str(x) for x in out)`, 'Each of the four numbers has 0–8 leading one-bits.'],
]);

addProblems('Cloud & Config Audit', [
  ['isOverbroad', 'policy', 'a permission policy {actions: [...], resources: [...]} is over-broad if any action is exactly "*" or any resource is exactly "*".', [[{ actions: ['*'], resources: ['x'] }, true], [{ actions: ['s3:Get'], resources: ['*'] }, true], [{ actions: ['s3:Get'], resources: ['arn:b/*'] }, false]],
    String.raw`return policy.actions.includes('*') || policy.resources.includes('*');`,
    String.raw`return "*" in policy["actions"] or "*" in policy["resources"]`, 'Least privilege: grant only the actions and resources needed.'],
  ['publicBuckets', 'buckets', 'buckets are {name, public} objects. Return the sorted names of the public ones.', [[[{ name: 'logs', public: false }, { name: 'site', public: true }, { name: 'backup', public: true }], ['backup', 'site']], [[], []]],
    String.raw`return buckets.filter(b => b.public).map(b => b.name).sort();`,
    String.raw`return sorted(b["name"] for b in buckets if b["public"])`, 'Public storage is a classic data-leak cause.'],
  ['openToWorld', 'rules', 'firewall rules are {port, cidr}. Return the sorted unique ports open to "0.0.0.0/0".', [[[{ port: 22, cidr: '0.0.0.0/0' }, { port: 443, cidr: '0.0.0.0/0' }, { port: 22, cidr: '10.0.0.0/8' }, { port: 443, cidr: '0.0.0.0/0' }], [22, 443]], [[], []]],
    String.raw`return [...new Set(rules.filter(r => r.cidr === '0.0.0.0/0').map(r => r.port))].sort((a, b) => a - b);`,
    String.raw`return sorted({r["port"] for r in rules if r["cidr"] == "0.0.0.0/0"})`, 'Management ports like 22 and 3389 should rarely face the whole internet.'],
  ['staleKeys', 'keys, maxdays', 'keys are {id, age} (age in days). Return the sorted ids of keys older than maxdays (rotate them).', [[[{ id: 'k2', age: 100 }, { id: 'k1', age: 400 }, { id: 'k3', age: 30 }], 90, ['k1', 'k2']], [[], 90, []]],
    String.raw`return keys.filter(k => k.age > maxdays).map(k => k.id).sort();`,
    String.raw`return sorted(k["id"] for k in keys if k["age"] > maxdays)`, 'Old access keys are more likely to have leaked.'],
  ['missingTags', 'resources, required', 'resources are {id, tags: [...]}. Return the sorted ids of resources missing ANY of the required tags.', [[[{ id: 'a', tags: ['owner', 'env'] }, { id: 'b', tags: ['owner'] }, { id: 'c', tags: [] }], ['owner', 'env'], ['b', 'c']], [[], ['x'], []]],
    String.raw`return resources.filter(r => !required.every(t => r.tags.includes(t))).map(r => r.id).sort();`,
    String.raw`return sorted(r["id"] for r in resources if not all(t in r["tags"] for t in required))`, 'Tags tell you who owns a resource when something goes wrong.'],
  ['unencryptedVolumes', 'volumes', 'volumes are {id, encrypted}. Return the sorted ids that are NOT encrypted.', [[[{ id: 'v2', encrypted: false }, { id: 'v1', encrypted: false }, { id: 'v3', encrypted: true }], ['v1', 'v2']], [[], []]],
    String.raw`return volumes.filter(v => !v.encrypted).map(v => v.id).sort();`,
    String.raw`return sorted(v["id"] for v in volumes if not v["encrypted"])`, 'Encryption at rest is a cheap baseline control.'],
  ['leakedSecretNames', 'lines', 'lines look like "NAME=value". Return, in order, the NAMEs that contain SECRET, PASSWORD, TOKEN or KEY (any case) AND have a non-empty value — secrets that should not sit in a config file.', [[['APP_NAME=shop', 'DB_PASSWORD=hunter2', 'API_KEY=', 'GITHUB_TOKEN=abc'], ['DB_PASSWORD', 'GITHUB_TOKEN']], [[], []]],
    String.raw`const out = [];
for (const l of lines) {
  const i = l.indexOf('=');
  const name = l.slice(0, i), value = l.slice(i + 1);
  if (value && /secret|password|token|key/i.test(name)) out.push(name);
}
return out;`,
    String.raw`import re
out = []
for l in lines:
    name, _, value = l.partition("=")
    if value and re.search(r"secret|password|token|key", name, re.I):
        out.append(name)
return out`, 'Secrets belong in a secrets manager, not in files that get committed.'],
  ['configDrift', 'expected, actual', 'both are objects of setting → value. Return the sorted setting names whose value differs or is missing in actual (extra keys in actual are ignored).', [[{ tls: '1.3', debug: false, port: 443 }, { tls: '1.2', debug: false }, ['port', 'tls']], [{}, { a: 1 }, []]],
    String.raw`return Object.keys(expected).filter(k => !(k in actual) || actual[k] !== expected[k]).sort();`,
    String.raw`return sorted(k for k in expected if k not in actual or actual[k] != expected[k])`, 'Drift detection compares the intended state with reality.'],
]);

addProblems('Incident Triage', [
  ['alertPriority', 'severity, criticality', 'severity (1–5) × asset criticality (1–3) = score. 12 or more → "P1", 8–11 → "P2", 4–7 → "P3", otherwise "P4".', [[5, 3, 'P1'], [4, 2, 'P2'], [2, 3, 'P3'], [1, 1, 'P4'], [3, 3, 'P2']],
    String.raw`const s = severity * criticality;
return s >= 12 ? 'P1' : s >= 8 ? 'P2' : s >= 4 ? 'P3' : 'P4';`,
    String.raw`s = severity * criticality
return "P1" if s >= 12 else "P2" if s >= 8 else "P3" if s >= 4 else "P4"`, 'The same alert matters more on a critical server.'],
  ['uniqueAlertCount', 'alerts', 'alerts are [rule, host] pairs. How many DIFFERENT (rule, host) combinations are there?', [[[['bruteforce', 'a'], ['bruteforce', 'a'], ['malware', 'a'], ['bruteforce', 'b']], 3], [[], 0]],
    String.raw`return new Set(alerts.map(a => a[0] + '|' + a[1])).size;`,
    String.raw`return len({(a[0], a[1]) for a in alerts})`, 'Collapse duplicates so analysts see each problem once.'],
  ['noisyHosts', 'alerts', 'alerts are [host, rule] pairs. Return the sorted hosts that triggered at least three DIFFERENT rules.', [[[['h1', 'a'], ['h1', 'b'], ['h1', 'c'], ['h2', 'a'], ['h2', 'a'], ['h2', 'b']], ['h1']], [[], []]],
    String.raw`const m = {};
for (const [h, r] of alerts) (m[h] = m[h] || new Set()).add(r);
return Object.keys(m).filter(h => m[h].size >= 3).sort();`,
    String.raw`m = {}
for h, r in alerts:
    m.setdefault(h, set()).add(r)
return sorted(h for h in m if len(m[h]) >= 3)`, 'Many different alerts on one host suggest a real intrusion rather than noise.'],
  ['meanTimeToDetect', 'incidents', 'incidents are [start, detected] times in minutes. Return the average of (detected − start) rounded to 1 decimal; 0 for an empty list.', [[[[0, 10], [5, 20], [0, 5]], 10], [[], 0], [[[0, 3], [0, 4]], 3.5]],
    String.raw`if (!incidents.length) return 0;
const total = incidents.reduce((a, [s, d]) => a + (d - s), 0);
return Math.round(total / incidents.length * 10) / 10;`,
    String.raw`if not incidents:
    return 0
total = sum(d - s for s, d in incidents)
return round(total / len(incidents), 1)`, 'MTTD is a headline response metric.'],
  ['shouldEscalate', 'severity, critical, confirmed', 'escalate to a human lead only if the alert is confirmed AND (severity is 4 or more OR the asset is critical).', [[5, false, true, true], [2, true, true, true], [2, false, true, false], [5, true, false, false]],
    String.raw`return confirmed && (severity >= 4 || critical);`,
    String.raw`return confirmed and (severity >= 4 or critical)`, 'Unconfirmed alerts are investigated first, not escalated.'],
  ['blocklistHits', 'seen, blocklist', 'return the sorted, unique addresses in seen that also appear in blocklist.', [[['1.1.1.1', '9.9.9.9', '1.1.1.1', '8.8.8.8'], ['9.9.9.9', '1.1.1.1'], ['1.1.1.1', '9.9.9.9']], [[], ['1.1.1.1'], []]],
    String.raw`const b = new Set(blocklist);
return [...new Set(seen.filter(ip => b.has(ip)))].sort();`,
    String.raw`b = set(blocklist)
return sorted({ip for ip in seen if ip in b})`, 'Sets make “is it on the list?” fast.'],
  ['phishVerdict', 'email', 'count how many of these words appear in the email text (any case): urgent, verify, password, suspended, click. Three or more → "phish", otherwise "ok".', [['URGENT: verify your password now', 'phish'], ['Lunch at noon?', 'ok'], ['Please click the link', 'ok'], ['Your account is suspended, click to verify', 'phish']],
    String.raw`const t = email.toLowerCase();
const n = ['urgent', 'verify', 'password', 'suspended', 'click'].filter(w => t.includes(w)).length;
return n >= 3 ? 'phish' : 'ok';`,
    String.raw`t = email.lower()
n = sum(1 for w in ("urgent", "verify", "password", "suspended", "click") if w in t)
return "phish" if n >= 3 else "ok"`, 'Real filters use many signals; urgency plus a credential request is the classic combination.'],
  ['eventsInOrder', 'events', 'events are ["HH:MM", text] pairs in any order. Return the texts ordered by time (earliest first).', [[[['10:05', 'b'], ['09:59', 'a'], ['23:00', 'c']], ['a', 'b', 'c']], [[], []]],
    String.raw`return [...events].sort((x, y) => (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0)).map(e => e[1]);`,
    String.raw`return [e[1] for e in sorted(events, key=lambda e: e[0])]`, 'Zero-padded times sort correctly as text.'],
]);
