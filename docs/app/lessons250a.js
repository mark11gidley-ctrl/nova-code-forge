/* ===================== Systems and Security Labs, part 1 (Nova Code Forge 25.0) =====================
   Protocols, networks and web security. JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const A = o => F(Object.assign({ track: 'Systems and Security Labs', pre: 'ss-' }, o));
  const T1 = 'x.eyJzdWIiOiIxIiwiYWRtaW4iOnRydWV9.y', T2 = 'h.eyJhIjoiYiJ9.s', T3 = 'a.eyJuIjo0Mn0.b';

  A({ title: 'TCP connection states', js: 'tcpFinalState', py: 'tcp_final_state', params: 'events',
    idea: 'Every TCP connection moves through <b>states</b>. A client that connects sends a SYN, then receives SYN-ACK and is <b>ESTABLISHED</b>. A server listens, gets a SYN, replies, and becomes established when the final ACK arrives. Closing is another small dance. Here is the simplified table you will code:<br><code>CLOSED</code>: listen → LISTEN, connect → SYN_SENT · <code>LISTEN</code>: syn → SYN_RECEIVED · <code>SYN_SENT</code>: syn_ack → ESTABLISHED · <code>SYN_RECEIVED</code>: ack → ESTABLISHED · <code>ESTABLISHED</code>: close → FIN_WAIT, fin → CLOSE_WAIT · <code>FIN_WAIT</code>: ack → CLOSED · <code>CLOSE_WAIT</code>: close → CLOSED. Network tools such as <code>ss</code> show these exact names.',
    ex: 'connect, syn_ack → ESTABLISHED. An event that does not belong to the current state is an error.',
    warn: 'Start in CLOSED. Return “ERROR” as soon as an event is not allowed.',
    key: 'A dictionary of dictionaries is a state machine.',
    task: 'return the final state after applying the list of <code>events</code> in order, or “ERROR”.',
    t: [[['connect', 'syn_ack'], 'ESTABLISHED'], [['listen', 'syn', 'ack'], 'ESTABLISHED'], [['connect', 'syn_ack', 'close', 'ack'], 'CLOSED'], [['connect', 'syn_ack', 'fin', 'close'], 'CLOSED'], [['syn'], 'ERROR'], [[], 'CLOSED']],
    jsSol: `const table = {
  CLOSED: { listen: 'LISTEN', connect: 'SYN_SENT' },
  LISTEN: { syn: 'SYN_RECEIVED' },
  SYN_SENT: { syn_ack: 'ESTABLISHED' },
  SYN_RECEIVED: { ack: 'ESTABLISHED' },
  ESTABLISHED: { close: 'FIN_WAIT', fin: 'CLOSE_WAIT' },
  FIN_WAIT: { ack: 'CLOSED' },
  CLOSE_WAIT: { close: 'CLOSED' }
};
let state = 'CLOSED';
for (const e of events) {
  const next = table[state][e];
  if (!next) return 'ERROR';
  state = next;
}
return state;`,
    pySol: `table = {
    'CLOSED': {'listen': 'LISTEN', 'connect': 'SYN_SENT'},
    'LISTEN': {'syn': 'SYN_RECEIVED'},
    'SYN_SENT': {'syn_ack': 'ESTABLISHED'},
    'SYN_RECEIVED': {'ack': 'ESTABLISHED'},
    'ESTABLISHED': {'close': 'FIN_WAIT', 'fin': 'CLOSE_WAIT'},
    'FIN_WAIT': {'ack': 'CLOSED'},
    'CLOSE_WAIT': {'close': 'CLOSED'}
}
state = 'CLOSED'
for e in events:
    nxt = table[state].get(e)
    if not nxt:
        return 'ERROR'
    state = nxt
return state`,
    hint: 'Look the next state up in table[state][event]. Stop with “ERROR” if it does not exist.' });

  A({ title: 'Follow DNS aliases (CNAME chain)', js: 'dnsResolve', py: 'dns_resolve', params: 'records, name',
    idea: 'A <b>CNAME</b> record makes one name an alias of another; an <b>A</b> record gives the final IP address. To resolve a name, keep following CNAMEs until you reach an A record. Real resolvers give up after a few hops to avoid <b>loops</b> (a → b → a). Here, stop after 8 hops. Records are <code>name → [type, value]</code>.',
    ex: 'www → CNAME app → CNAME lb → A 10.0.0.5, so www resolves to 10.0.0.5',
    warn: 'A missing name or a loop returns an empty string.',
    key: 'Loop with a hop counter; stop at an A record.',
    task: 'return the IP address for <code>name</code>, or an empty string.',
    t: [[{ www: ['CNAME', 'app'], app: ['CNAME', 'lb'], lb: ['A', '10.0.0.5'] }, 'www', '10.0.0.5'], [{ a: ['A', '1.2.3.4'] }, 'a', '1.2.3.4'], [{ a: ['A', '1.2.3.4'] }, 'zzz', ''], [{ a: ['CNAME', 'b'], b: ['CNAME', 'a'] }, 'a', ''], [{ a: ['CNAME', 'gone'] }, 'a', '']],
    jsSol: `let cur = name;
for (let hop = 0; hop < 8; hop++) {
  const rec = records[cur];
  if (!rec) return '';
  if (rec[0] === 'A') return rec[1];
  cur = rec[1];
}
return '';`,
    pySol: `cur = name
for hop in range(8):
    rec = records.get(cur)
    if not rec:
        return ''
    if rec[0] == 'A':
        return rec[1]
    cur = rec[1]
return ''`,
    hint: 'Up to 8 times: look up the name. A → return the value. CNAME → continue with its target.' });

  A({ title: 'Build a cache key with Vary', js: 'cacheKey', py: 'cache_key', params: 'method, url, headers, vary',
    idea: 'A CDN or browser cache must not give one user’s version of a page to another. The <code>Vary</code> response header lists request headers (such as <code>Accept-Language</code> or <code>Accept-Encoding</code>) that change the answer, so they become <b>part of the cache key</b>. Header names are case-insensitive. The key is the upper-case method, a space, the URL, then for each varied header (names in lowercase, sorted) <code>|name=value</code>, using an empty value if the request lacks it.',
    ex: 'GET /a with Vary: Accept-Language, Accept-Encoding → <code>GET /a|accept-encoding=gzip|accept-language=en</code>',
    warn: 'Look header values up ignoring case.',
    key: 'Method + URL + sorted lowercase varied headers.',
    task: 'return the cache key text.',
    t: [['get', '/a', {}, [], 'GET /a'], ['GET', '/a', { 'Accept-Language': 'en', 'accept-encoding': 'gzip' }, ['Accept-Language', 'Accept-Encoding'], 'GET /a|accept-encoding=gzip|accept-language=en'], ['GET', '/a', {}, ['Accept-Language'], 'GET /a|accept-language='], ['post', '/x?y=1', { Cookie: 'k=v' }, ['cookie'], 'POST /x?y=1|cookie=k=v']],
    jsSol: `const lower = {};
for (const k of Object.keys(headers)) lower[k.toLowerCase()] = headers[k];
const names = vary.map(v => v.toLowerCase()).sort();
let key = method.toUpperCase() + ' ' + url;
for (const n of names) key += '|' + n + '=' + (n in lower ? lower[n] : '');
return key;`,
    pySol: `lower = {k.lower(): v for k, v in headers.items()}
names = sorted([v.lower() for v in vary])
key = method.upper() + ' ' + url
for n in names:
    key += '|' + n + '=' + lower.get(n, '')
return key`,
    hint: 'Lowercase all header names first. Sort the varied names. Add |name=value for each.' });

  A({ title: 'Pick a shard with a string hash', js: 'hashPartition', py: 'hash_partition', params: 'key, n',
    idea: 'Databases and queues spread data over <code>n</code> partitions by <b>hashing</b> the key: the same key always lands in the same partition. A classic simple hash is <b>djb2</b>: start with 5381; for each character set <code>h = (h × 33 + code) mod 2³²</code>. The partition is <code>h mod n</code>. (Production systems use stronger hashes, but this shows the idea.)',
    ex: 'the key “a” gives hash 177670, which is partition 6 of 8',
    warn: 'Keep the hash below 4294967296 at every step so JavaScript and Python agree.',
    key: 'Fold the characters into a number, then take the remainder.',
    task: 'return the partition number (0 to n−1) for <code>key</code>.',
    t: [['user:1', 8, 7], ['user:2', 8, 0], ['order:99', 8, 5], ['a', 8, 6], ['', 8, 5], ['anything', 1, 0]],
    jsSol: `let h = 5381;
for (const c of key) h = (h * 33 + c.charCodeAt(0)) % 4294967296;
return h % n;`,
    pySol: `h = 5381
for c in key:
    h = (h * 33 + ord(c)) % 4294967296
return h % n`,
    hint: 'h starts at 5381. For each character: h = (h * 33 + code) % 4294967296. Answer h % n.' });

  A({ title: 'Internet checksum (16-bit)', js: 'internetChecksum', py: 'internet_checksum', params: 'data',
    idea: 'IP, TCP and UDP headers carry a <b>checksum</b> so damaged packets are noticed. The algorithm (RFC 1071): read the bytes as 16-bit big-endian words (a missing last byte counts as 0), add them up, <b>fold</b> any overflow above 16 bits back into the low bits until it fits, then flip all bits (one’s complement). The receiver adds everything including the checksum and expects all ones.',
    ex: 'bytes [255, 255] sum to 65535; flipped, the checksum is 0',
    warn: 'Fold with <code>(s &amp; 65535) + (s &gt;&gt; 16)</code> until the sum is at most 65535.',
    key: 'Add 16-bit words, fold the carries, invert.',
    task: 'return the 16-bit checksum (a whole number 0–65535) of the list of byte values <code>data</code>.',
    t: [[[69, 0, 0, 28], 47843], [[1, 2, 3], 64509], [[], 65535], [[255, 255], 0]],
    jsSol: `let s = 0;
for (let i = 0; i < data.length; i += 2) s += data[i] * 256 + (i + 1 < data.length ? data[i + 1] : 0);
while (s > 65535) s = (s & 65535) + Math.floor(s / 65536);
return 65535 - s;`,
    pySol: `s = 0
for i in range(0, len(data), 2):
    s += data[i] * 256 + (data[i + 1] if i + 1 < len(data) else 0)
while s > 65535:
    s = (s & 65535) + (s >> 16)
return 65535 - s`,
    hint: 'Sum pairs of bytes (first × 256 + second). Fold carries. The answer is 65535 minus the folded sum.' });

  A({ title: 'XOR “encryption” (and why it is weak)', js: 'xorHex', py: 'xor_hex', params: 'text, key',
    idea: 'XOR-ing each character with a repeating key looks like encryption but is <b>trivially breakable</b>: the key repeats, patterns leak, and anyone who knows part of the text recovers the key. It is a good way to see how a cipher works (and why you should never invent your own). Output the result as lowercase hex, two digits per character.',
    ex: '“hello” with key “k” → <code>030e070704</code>',
    warn: 'Use real, reviewed cryptography (AES-GCM, ChaCha20) in real software.',
    key: 'code(text[i]) XOR code(key[i mod key length]), written in hex.',
    task: 'return the hex string of the XOR result.',
    t: [['hello', 'k', '030e070704'], ['AB', 'xyz', '393b'], ['', 'k', '']],
    jsSol: `let out = '';
for (let i = 0; i < text.length; i++) out += (text.charCodeAt(i) ^ key.charCodeAt(i % key.length)).toString(16).padStart(2, '0');
return out;`,
    pySol: `out = ''
for i in range(len(text)):
    out += format(ord(text[i]) ^ ord(key[i % len(key)]), '02x')
return out`,
    hint: 'XOR the two character codes, convert to hex and pad to two digits.' });

  A({ title: 'Parse a raw HTTP request', js: 'parseHttpRequest', py: 'parse_http_request', params: 'raw',
    idea: 'Every web request is plain text: a <b>request line</b> (<code>METHOD /path HTTP/1.1</code>), then <b>headers</b> (<code>Name: value</code>), then a blank line, then an optional <b>body</b>. Servers and proxies parse exactly this. Header names are case-insensitive, so store them in lowercase and trim the values. Tolerate <code>\\r\\n</code> line ends.',
    ex: '<code>POST /items HTTP/1.1</code> + headers + blank line + <code>{"a":1}</code>',
    warn: 'The body starts after the first blank line and may itself contain newlines.',
    key: 'Split the head from the body at the first blank line.',
    task: 'return an object with <code>method</code>, <code>path</code>, <code>version</code>, <code>headers</code> (lowercase names) and <code>body</code>.',
    t: [['POST /api/items?x=1 HTTP/1.1\nHost: example.com\nContent-Type: application/json\n\n{"a":1}', { method: 'POST', path: '/api/items?x=1', version: 'HTTP/1.1', headers: { host: 'example.com', 'content-type': 'application/json' }, body: '{"a":1}' }], ['GET / HTTP/1.1\nHost: a.b', { method: 'GET', path: '/', version: 'HTTP/1.1', headers: { host: 'a.b' }, body: '' }], ['PUT /x HTTP/1.0\nX-Note:   spaced out  \n\nline1\nline2', { method: 'PUT', path: '/x', version: 'HTTP/1.0', headers: { 'x-note': 'spaced out' }, body: 'line1\nline2' }]],
    jsSol: `const CR = String.fromCharCode(13);
const text = raw.split(CR).join('');
const i = text.indexOf('\\n\\n');
const head = i < 0 ? text : text.slice(0, i);
const body = i < 0 ? '' : text.slice(i + 2);
const lines = head.split('\\n');
const [method, path, version] = lines[0].split(' ');
const headers = {};
for (const line of lines.slice(1)) {
  const c = line.indexOf(':');
  if (c > 0) headers[line.slice(0, c).trim().toLowerCase()] = line.slice(c + 1).trim();
}
return { method, path, version, headers, body };`,
    pySol: `text = raw.replace(chr(13), '')
i = text.find('\\n\\n')
head = text if i < 0 else text[:i]
body = '' if i < 0 else text[i + 2:]
lines = head.split('\\n')
method, path, version = lines[0].split(' ')
headers = {}
for line in lines[1:]:
    c = line.find(':')
    if c > 0:
        headers[line[:c].strip().lower()] = line[c + 1:].strip()
return {'method': method, 'path': path, 'version': version, 'headers': headers, 'body': body}`,
    hint: 'Remove carriage returns, split at the first blank line (two newlines), then read the first line and the header lines.' });

  A({ title: 'Parse a Set-Cookie header', js: 'parseSetCookie', py: 'parse_set_cookie', params: 'header',
    idea: 'A server stores a cookie with <code>Set-Cookie: name=value; Attribute; Attribute=value</code>. The first part is the cookie itself (the value may contain “=”). The rest are <b>attributes</b> such as <code>Path=/</code>, <code>Max-Age=3600</code>, <code>SameSite=Lax</code> and <b>flags</b> with no value such as <code>HttpOnly</code> and <code>Secure</code>. Security reviews check for these flags. Store attribute and flag names in lowercase.',
    ex: '<code>id=abc; Path=/; HttpOnly; Secure</code> → name id, attrs {path:/}, flags [httponly, secure]',
    warn: 'Only split the first part at the first “=”.',
    key: 'Split on “;”, then each piece on “=”.',
    task: 'return an object with <code>name</code>, <code>value</code>, <code>attrs</code> (lowercase names) and <code>flags</code> (a list, in order).',
    t: [['id=abc123; Path=/; HttpOnly; Secure; Max-Age=3600; SameSite=Lax', { name: 'id', value: 'abc123', attrs: { path: '/', 'max-age': '3600', samesite: 'Lax' }, flags: ['httponly', 'secure'] }], ['a=b', { name: 'a', value: 'b', attrs: {}, flags: [] }], ['token=x=y; secure', { name: 'token', value: 'x=y', attrs: {}, flags: ['secure'] }]],
    jsSol: `const parts = header.split(';').map(p => p.trim()).filter(Boolean);
const first = parts[0], e = first.indexOf('=');
const out = { name: first.slice(0, e), value: first.slice(e + 1), attrs: {}, flags: [] };
for (const p of parts.slice(1)) {
  const k = p.indexOf('=');
  if (k < 0) out.flags.push(p.toLowerCase());
  else out.attrs[p.slice(0, k).trim().toLowerCase()] = p.slice(k + 1).trim();
}
return out;`,
    pySol: `parts = [p.strip() for p in header.split(';') if p.strip()]
first = parts[0]
e = first.find('=')
out = {'name': first[:e], 'value': first[e + 1:], 'attrs': {}, 'flags': []}
for p in parts[1:]:
    k = p.find('=')
    if k < 0:
        out['flags'].append(p.lower())
    else:
        out['attrs'][p[:k].strip().lower()] = p[k + 1:].strip()
return out`,
    hint: 'First piece is name=value (split at the first “=”). For the others: no “=” means a flag, otherwise an attribute.' });

  A({ title: 'Constant-time string comparison', js: 'constantTimeEquals', py: 'constant_time_equals', params: 'a, b',
    idea: 'Comparing a secret token with <code>===</code> stops at the <b>first different character</b>, so an attacker who can measure tiny timing differences can guess the secret one character at a time (a <b>timing attack</b>). Secure code compares every character and accumulates the differences, so the time does not depend on where the strings differ. Real libraries provide this (<code>crypto.timingSafeEqual</code>, <code>hmac.compare_digest</code>); writing it once shows how it works.',
    ex: '“secret” equals “secret”; “secret” does not equal “secreT”',
    warn: 'Return false right away if the lengths differ (the length is not secret here).',
    key: 'OR together the XOR of every pair of codes; equal only if the result is 0.',
    task: 'return true if the strings are equal, using a loop that never exits early on a mismatch.',
    t: [['secret', 'secret', true], ['secret', 'secreT', false], ['abc', 'abcd', false], ['', '', true], ['token-123', 'token-124', false]],
    jsSol: `if (a.length !== b.length) return false;
let diff = 0;
for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
return diff === 0;`,
    pySol: `if len(a) != len(b):
    return False
diff = 0
for i in range(len(a)):
    diff |= ord(a[i]) ^ ord(b[i])
return diff == 0`,
    hint: 'diff starts at 0; for every position do diff |= code(a[i]) ^ code(b[i]). Equal when diff is still 0.' });

  A({ title: 'Check a password against a policy', js: 'passwordPolicy', py: 'password_policy', params: 'pw',
    idea: 'Sign-up forms tell users what is missing from a password. This policy has five rules, checked in this order: <b>length</b> (at least 12 characters), <b>upper</b> (an upper-case letter), <b>lower</b>, <b>digit</b>, <b>symbol</b> (anything that is not a letter or digit). Modern advice (NIST) favours length and checking against lists of breached passwords over forced symbols, but policies like this are still common.',
    ex: '“Short1!” fails only “length”',
    warn: 'Return the names of the rules that FAIL, in the order above.',
    key: 'Test each rule separately.',
    task: 'return the list of failed rule names (empty if the password passes).',
    t: [['Short1!', ['length']], ['alllowercase123', ['upper', 'symbol']], ['LongEnoughPassw0rd!', []], ['', ['length', 'upper', 'lower', 'digit', 'symbol']], ['ABCDEFGHIJKLMNOP', ['lower', 'digit', 'symbol']]],
    jsSol: `const failed = [];
const has = f => [...pw].some(f);
if (pw.length < 12) failed.push('length');
if (!has(c => c >= 'A' && c <= 'Z')) failed.push('upper');
if (!has(c => c >= 'a' && c <= 'z')) failed.push('lower');
if (!has(c => c >= '0' && c <= '9')) failed.push('digit');
if (!has(c => !((c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9')))) failed.push('symbol');
return failed;`,
    pySol: `failed = []
def has(f):
    return any(f(c) for c in pw)
if len(pw) < 12:
    failed.append('length')
if not has(lambda c: 'A' <= c <= 'Z'):
    failed.append('upper')
if not has(lambda c: 'a' <= c <= 'z'):
    failed.append('lower')
if not has(lambda c: '0' <= c <= '9'):
    failed.append('digit')
if not has(lambda c: not (('A' <= c <= 'Z') or ('a' <= c <= 'z') or ('0' <= c <= '9'))):
    failed.append('symbol')
return failed`,
    hint: 'Write one small test per rule and append its name to the list when the test fails.' });

  A({ title: 'Read a JWT payload (without trusting it)', js: 'jwtPayload', py: 'jwt_payload', params: 'token',
    idea: 'A <b>JWT</b> has three Base64URL parts joined by dots: <code>header.payload.signature</code>. The payload is plain JSON that <i>anyone</i> can decode: the signature only proves it was not changed. Decoding is useful for debugging, but <b>never trust a decoded payload</b> until the signature has been verified. Base64URL uses <code>-</code> and <code>_</code> instead of <code>+</code> and <code>/</code> and drops the <code>=</code> padding.',
    ex: 'the middle part <code>eyJhIjoiYiJ9</code> decodes to {"a":"b"}',
    warn: 'Restore the padding before decoding.',
    key: 'Take the second part, fix the alphabet and padding, decode, parse JSON.',
    task: 'return the payload as an object.',
    t: [[T1, { sub: '1', admin: true }], [T2, { a: 'b' }], [T3, { n: 42 }]],
    jsSol: `let p = token.split('.')[1].split('-').join('+').split('_').join('/');
while (p.length % 4 !== 0) p += '=';
return JSON.parse(atob(p));`,
    pySol: `import base64, json
p = token.split('.')[1]
p += '=' * (-len(p) % 4)
return json.loads(base64.urlsafe_b64decode(p).decode('utf-8'))`,
    hint: 'Take part 2, turn - into + and _ into /, add = until the length is a multiple of 4, Base64-decode, then JSON.parse.' });

  A({ title: 'Expand an IPv6 address', js: 'expandIpv6', py: 'expand_ipv6', params: 'addr',
    idea: 'An IPv6 address has eight 16-bit groups written in hex. To shorten it, leading zeros in a group are dropped and <b>one</b> run of all-zero groups is replaced by <code>::</code>. Logs, firewalls and comparisons need the <b>full form</b>: eight groups of exactly four lowercase hex digits. Find the <code>::</code>, count how many groups are missing, and fill them with <code>0000</code>.',
    ex: '<code>2001:db8::1</code> → <code>2001:0db8:0000:0000:0000:0000:0000:0001</code>',
    warn: '<code>::</code> alone is all zeros; <code>::1</code> is the loopback address.',
    key: 'Split at “::”, pad the middle with zero groups.',
    task: 'return the full eight-group lowercase form.',
    t: [['2001:db8::1', '2001:0db8:0000:0000:0000:0000:0000:0001'], ['::1', '0000:0000:0000:0000:0000:0000:0000:0001'], ['::', '0000:0000:0000:0000:0000:0000:0000:0000'], ['FE80::1:2', 'fe80:0000:0000:0000:0000:0000:0001:0002'], ['1:2:3:4:5:6:7:8', '0001:0002:0003:0004:0005:0006:0007:0008']],
    jsSol: `let groups;
if (addr.includes('::')) {
  const [left, right] = addr.split('::');
  const l = left ? left.split(':') : [], r = right ? right.split(':') : [];
  groups = [...l, ...new Array(8 - l.length - r.length).fill('0'), ...r];
} else groups = addr.split(':');
return groups.map(g => g.toLowerCase().padStart(4, '0')).join(':');`,
    pySol: `if '::' in addr:
    left, right = addr.split('::')
    l = left.split(':') if left else []
    r = right.split(':') if right else []
    groups = l + ['0'] * (8 - len(l) - len(r)) + r
else:
    groups = addr.split(':')
return ':'.join(g.lower().rjust(4, '0') for g in groups)`,
    hint: 'If there is a “::”, split into left and right groups and put (8 − count) zero groups between them. Then pad every group to 4 digits.' });

  A({ title: 'Do two CIDR blocks overlap?', js: 'subnetOverlap', py: 'subnet_overlap', params: 'a, b',
    idea: 'When you connect two cloud networks (<b>peering</b>) or add a VPN, their address ranges must <b>not overlap</b>, or traffic cannot be routed. A CIDR block is a continuous range of addresses from its first to its last. Two ranges overlap when each starts no later than the other ends.',
    ex: '<code>10.0.0.0/8</code> and <code>10.1.0.0/16</code> overlap; <code>10.0.0.0/25</code> and <code>10.0.0.128/25</code> do not',
    warn: 'First address of a block = network number; last = first + size − 1.',
    key: 'startA ≤ endB and startB ≤ endA.',
    task: 'return true if the two CIDR blocks share at least one address.',
    t: [['10.0.0.0/8', '10.1.0.0/16', true], ['10.0.0.0/24', '10.0.1.0/24', false], ['192.168.0.0/16', '192.168.5.0/24', true], ['0.0.0.0/0', '8.8.8.8/32', true], ['10.0.0.0/25', '10.0.0.128/25', false], ['10.0.0.0/24', '10.0.0.0/24', true]],
    jsSol: `const range = c => {
  const [net, bits] = c.split('/');
  const size = Math.pow(2, 32 - Number(bits));
  const n = net.split('.').reduce((acc, x) => acc * 256 + Number(x), 0);
  const start = Math.floor(n / size) * size;
  return [start, start + size - 1];
};
const [s1, e1] = range(a), [s2, e2] = range(b);
return s1 <= e2 && s2 <= e1;`,
    pySol: `def rng(c):
    net, bits = c.split('/')
    size = 2 ** (32 - int(bits))
    n = 0
    for x in net.split('.'):
        n = n * 256 + int(x)
    start = n // size * size
    return start, start + size - 1
s1, e1 = rng(a)
s2, e2 = rng(b)
return s1 <= e2 and s2 <= e1`,
    hint: 'Turn each block into (start, end) numbers, then test s1 <= e2 and s2 <= e1.' });

  A({ title: 'Expand a port list', js: 'parsePortList', py: 'parse_port_list', params: 'spec',
    idea: 'Firewall rules and scanners accept port lists such as <code>80,443,8000-8002</code>. Expand it into every individual port, sorted, with no duplicates. Empty text means no ports.',
    ex: '<code>80,443,8000-8002</code> → [80, 443, 8000, 8001, 8002]',
    warn: 'A range includes both ends. Skip empty pieces.',
    key: 'Split on commas; split ranges on “-”.',
    task: 'return a sorted list of unique port numbers.',
    t: [['80,443,8000-8002', [80, 443, 8000, 8001, 8002]], ['22', [22]], ['', []], ['5-7,6-8', [5, 6, 7, 8]], ['443,80,443', [80, 443]]],
    jsSol: `const ports = new Set();
for (const part of spec.split(',')) {
  const p = part.trim();
  if (!p) continue;
  if (p.includes('-')) {
    const [a, b] = p.split('-').map(Number);
    for (let i = a; i <= b; i++) ports.add(i);
  } else ports.add(Number(p));
}
return [...ports].sort((x, y) => x - y);`,
    pySol: `ports = set()
for part in spec.split(','):
    p = part.strip()
    if not p:
        continue
    if '-' in p:
        a, b = [int(x) for x in p.split('-')]
        for i in range(a, b + 1):
            ports.add(i)
    else:
        ports.add(int(p))
return sorted(ports)`,
    hint: 'Collect ports in a set so duplicates vanish; for “a-b” add every number from a to b.' });
})();
