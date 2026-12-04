/* ===================== Cloud and DevOps Labs, part 2 (Nova Code Forge 23.0) =====================
   Deploy ordering, network safety, feature flags, routing and four reliability building blocks. JavaScript AND Python, tested. */
(() => {
  const F = window.__F199;
  const A = o => F(Object.assign({ track: 'Cloud and DevOps Labs', pre: 'cl-' }, o));
  const sk = (name, jsBody, pyBody) => ({ js: 'class ' + name + ' {\n' + jsBody + '}\n', py: 'class ' + name + ':\n' + pyBody });

  A({ title: 'Deploy order (dependency sort)', js: 'deployOrder', py: 'deploy_order', params: 'deps',
    idea: 'Services depend on each other: the web app needs the API, the API needs the database. Infrastructure tools (Terraform, Kubernetes operators, build systems) must start things in an order where every dependency comes first. This is a <b>topological sort</b>. Count how many unmet dependencies each service has; repeatedly start a service with none left, then reduce the count of everything that waits for it. If you run out of startable services while some remain, there is a <b>cycle</b> and no valid order exists. Choose alphabetically among ready services so the result is predictable.',
    ex: 'web needs api, api needs db → <code>[db, api, web]</code>; a needs b and b needs a → no order (null)',
    warn: 'A dependency that is never listed as a key still has to be started (it has no dependencies of its own).',
    key: 'Start anything with zero unmet dependencies; a leftover means a cycle.',
    task: 'return the list of all services in a valid start order (smallest name first among ready ones), or null/None if there is a cycle. <code>deps</code> maps service → list of services it needs.',
    t: [[{ web: ['api'], api: ['db'], db: [] }, ['db', 'api', 'web']], [{ a: [], b: [] }, ['a', 'b']], [{ a: ['b'], b: ['a'] }, null], [{ app: ['db', 'cache'], db: [], cache: [] }, ['cache', 'db', 'app']], [{ x: ['y'] }, ['y', 'x']], [{}, []]],
    jsSol: `const need = {};
const users = {};
for (const k of Object.keys(deps)) {
  if (!(k in need)) need[k] = 0;
  for (const d of deps[k]) {
    if (!(d in need)) need[d] = 0;
    need[k] += 1;
    (users[d] = users[d] || []).push(k);
  }
}
const done = new Set(), out = [];
while (out.length < Object.keys(need).length) {
  const ready = Object.keys(need).filter(k => !done.has(k) && need[k] === 0).sort();
  if (!ready.length) return null;
  const k = ready[0];
  done.add(k);
  out.push(k);
  for (const u of users[k] || []) need[u] -= 1;
}
return out;`,
    pySol: `need = {}
users = {}
for k in deps:
    need.setdefault(k, 0)
    for d in deps[k]:
        need.setdefault(d, 0)
        need[k] += 1
        users.setdefault(d, []).append(k)
done = set()
out = []
while len(out) < len(need):
    ready = sorted(k for k in need if k not in done and need[k] == 0)
    if not ready:
        return None
    k = ready[0]
    done.add(k)
    out.append(k)
    for u in users.get(k, []):
        need[u] -= 1
return out`,
    hint: 'Count unmet dependencies per service. Repeat: take the smallest name with count 0, then lower the count of services that needed it. No candidate before everything is placed = cycle.' });

  A({ title: 'Private IP check (SSRF defence)', js: 'isPrivateIp', py: 'is_private_ip', params: 'ip',
    idea: 'When a server fetches a URL for a user (webhooks, previews, importers), an attacker may point it at <b>internal</b> addresses to reach services that were never meant to be public. This is <b>SSRF</b> (server-side request forgery), and in the cloud the prize is the metadata address <code>169.254.169.254</code>, which can hand out credentials. A first defence is to refuse private ranges: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code> (172.16–172.31), <code>192.168.0.0/16</code>, loopback <code>127.0.0.0/8</code> and link-local <code>169.254.0.0/16</code>. Parse the four numbers strictly: anything that is not a clean IPv4 address is not “private” here (return false).',
    ex: '<code>172.16.0.1</code> → true; <code>172.32.0.1</code> → false; <code>169.254.169.254</code> → true',
    warn: 'Real defences also resolve the name first and re-check the resulting address, and block redirects to private addresses.',
    key: 'Check the first one or two numbers against the ranges.',
    task: 'return true if the dotted IPv4 address is in a private, loopback or link-local range; false for public or invalid input.',
    t: [['10.1.2.3', true], ['172.16.0.1', true], ['172.31.255.255', true], ['172.32.0.1', false], ['192.168.1.1', true], ['8.8.8.8', false], ['169.254.169.254', true], ['127.0.0.1', true], ['abc', false], ['1.2.3', false], ['300.1.1.1', false]],
    jsSol: `const parts = ip.split('.');
if (parts.length !== 4) return false;
const n = [];
for (const p of parts) {
  if (p === '' || p.length > 3) return false;
  for (const ch of p) if (ch < '0' || ch > '9') return false;
  const v = Number(p);
  if (v > 255) return false;
  n.push(v);
}
const a = n[0], b = n[1];
return a === 10 || a === 127 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 169 && b === 254);`,
    pySol: `parts = ip.split('.')
if len(parts) != 4:
    return False
n = []
for p in parts:
    if p == '' or len(p) > 3 or not p.isdigit():
        return False
    v = int(p)
    if v > 255:
        return False
    n.append(v)
a, b = n[0], n[1]
return a == 10 or a == 127 or (a == 172 and 16 <= b <= 31) or (a == 192 and b == 168) or (a == 169 and b == 254)`,
    hint: 'Split on dots, check every part is 0–255 digits, then compare the first number (and second for 172, 192, 169).' });

  A({ title: 'Feature flag with percentage rollout', js: 'flagEnabled', py: 'flag_enabled', params: 'flag, userId',
    idea: '<b>Feature flags</b> let you ship code turned off, then enable it for some users: the safest way to release in the cloud. A flag has an <code>enabled</code> master switch, an <code>allow</code> list of user ids who always get it, and a <code>percent</code> rollout. For the percentage you need the <i>same</i> user to get the same answer every time, so derive a bucket from the user id (here: sum of character codes mod 100) and enable when <code>bucket &lt; percent</code>. If the master switch is off, nobody gets the feature — not even the allow list.',
    ex: 'user “ab”: 97 + 98 = 195 → bucket 95; enabled at percent 96, not at 95',
    warn: 'Random numbers would flip a user in and out on every request. Use a stable bucket.',
    key: 'master switch → allow list → stable bucket &lt; percent',
    task: 'return true if the flag is on for <code>userId</code>. <code>flag</code> is <code>{enabled, allow, percent}</code>.',
    t: [[{ enabled: true, allow: [], percent: 100 }, 'x', true], [{ enabled: false, allow: ['bob'], percent: 100 }, 'bob', false], [{ enabled: true, allow: ['bob'], percent: 0 }, 'bob', true], [{ enabled: true, allow: [], percent: 0 }, 'x', false], [{ enabled: true, allow: [], percent: 96 }, 'ab', true], [{ enabled: true, allow: [], percent: 95 }, 'ab', false]],
    jsSol: `if (!flag.enabled) return false;
if (flag.allow.includes(userId)) return true;
let sum = 0;
for (const ch of userId) sum += ch.charCodeAt(0);
return sum % 100 < flag.percent;`,
    pySol: `if not flag['enabled']:
    return False
if user_id in flag['allow']:
    return True
total = sum(ord(ch) for ch in user_id)
return total % 100 < flag['percent']`,
    hint: 'Return false if not enabled; true if in allow; otherwise (sum of char codes) % 100 < percent.' });

  A({ title: 'API gateway route matching', js: 'matchRoute', py: 'match_route', params: 'routes, path',
    idea: 'An <b>API gateway</b> or web framework maps a request path to a handler using patterns such as <code>/users/:id/posts/:pid</code>. A segment starting with <code>:</code> captures that part of the path as a parameter. Split pattern and path on <code>/</code> (ignoring empty pieces, so a trailing slash is harmless); they match when they have the same number of segments and every fixed segment is equal. The first matching route wins. This is the heart of Express, Flask, FastAPI and cloud gateways.',
    ex: '<code>/users/:id</code> matches <code>/users/7</code> with id = “7”',
    warn: 'Captured values are strings. Order matters: put specific routes before general ones.',
    key: 'Same length, fixed parts equal, “:x” parts captured.',
    task: 'return <code>{route, params}</code> for the first route that matches <code>path</code>, or null/None if none do.',
    t: [[['/users/:id', '/users/:id/posts/:pid'], '/users/7/posts/9', { route: '/users/:id/posts/:pid', params: { id: '7', pid: '9' } }], [['/users/:id'], '/users/7/', { route: '/users/:id', params: { id: '7' } }], [['/users/:id'], '/x', null], [['/health', '/:name'], '/health', { route: '/health', params: {} }], [['/a/:x/c'], '/a/b/d', null], [[], '/', null]],
    jsSol: `const segs = s => s.split('/').filter(Boolean);
const ps = segs(path);
for (const route of routes) {
  const rs = segs(route);
  if (rs.length !== ps.length) continue;
  const params = {};
  let ok = true;
  for (let i = 0; i < rs.length; i++) {
    if (rs[i][0] === ':') params[rs[i].slice(1)] = ps[i];
    else if (rs[i] !== ps[i]) { ok = false; break; }
  }
  if (ok) return { route, params };
}
return null;`,
    pySol: `def segs(s):
    return [x for x in s.split('/') if x]
ps = segs(path)
for route in routes:
    rs = segs(route)
    if len(rs) != len(ps):
        continue
    params = {}
    ok = True
    for i in range(len(rs)):
        if rs[i][0] == ':':
            params[rs[i][1:]] = ps[i]
        elif rs[i] != ps[i]:
            ok = False
            break
    if ok:
        return {'route': route, 'params': params}
return None`,
    hint: 'Split both on "/" dropping empty pieces. For each route compare lengths, then each segment: ":" captures, otherwise must be equal.' });

  A({ title: 'Token bucket rate limiter', js: 'TokenBucket', py: 'TokenBucket', params: '', cls: 'TokenBucket',
    idea: 'APIs protect themselves with <b>rate limits</b>. The <b>token bucket</b> allows short bursts but caps the average rate: the bucket holds up to <code>capacity</code> tokens and refills at <code>refillPerSec</code> tokens per second. Each request takes one token; with no token the request is rejected (HTTP 429). Instead of a timer, compute the refill lazily: when a request arrives, add <code>(now − last) × rate</code> tokens (never above capacity) and remember <code>now</code>. The bucket starts full.',
    ex: 'capacity 2, rate 1/s: three calls at time 0 → true, true, false; at time 1 one token is back',
    warn: 'Cap the tokens at capacity after refilling. Time values are plain numbers of seconds.',
    key: 'Refill lazily from elapsed time, then spend one token.',
    task: '<code>new TokenBucket(capacity, refillPerSec)</code>; <code>allow(now)</code> returns true (and spends a token) or false.',
    starters: sk('TokenBucket', '  constructor(capacity, refillPerSec) {\n    // your code here\n  }\n  allow(now) {}\n', '    def __init__(self, capacity, refill_per_sec):\n        pass  # your code here\n\n    def allow(self, now):\n        pass\n'),
    t: [{ js: '(t => [t.allow(0), t.allow(0), t.allow(0), t.allow(1), t.allow(1), t.allow(10)])(new TokenBucket(2, 1))', py: '(lambda t: [t.allow(0), t.allow(0), t.allow(0), t.allow(1), t.allow(1), t.allow(10)])(TokenBucket(2, 1))', expect: [true, true, false, true, false, true] },
      { js: '(t => [t.allow(5), t.allow(5), t.allow(6), t.allow(6)])(new TokenBucket(1, 1))', py: '(lambda t: [t.allow(5), t.allow(5), t.allow(6), t.allow(6)])(TokenBucket(1, 1))', expect: [true, false, true, false] }],
    jsSol: `class TokenBucket {
  constructor(capacity, refillPerSec) {
    this.cap = capacity;
    this.rate = refillPerSec;
    this.tokens = capacity;
    this.last = null;
  }
  allow(now) {
    if (this.last !== null) this.tokens = Math.min(this.cap, this.tokens + (now - this.last) * this.rate);
    this.last = now;
    if (this.tokens >= 1) { this.tokens -= 1; return true; }
    return false;
  }
}`,
    pySol: `class TokenBucket:
    def __init__(self, capacity, refill_per_sec):
        self.cap = capacity
        self.rate = refill_per_sec
        self.tokens = capacity
        self.last = None

    def allow(self, now):
        if self.last is not None:
            self.tokens = min(self.cap, self.tokens + (now - self.last) * self.rate)
        self.last = now
        if self.tokens >= 1:
            self.tokens -= 1
            return True
        return False`,
    hint: 'Keep tokens and the last time. On each call add elapsed*rate (cap it), update last, then spend one if you have at least 1.' });

  A({ title: 'Circuit breaker', js: 'CircuitBreaker', py: 'CircuitBreaker', params: '', cls: 'CircuitBreaker',
    idea: 'When a dependency is failing, hammering it makes things worse. A <b>circuit breaker</b> stops calling it for a while. It has three states. <b>Closed</b>: calls pass; count consecutive failures, and at <code>threshold</code> failures switch to <b>open</b> and remember the time. <b>Open</b>: refuse calls until <code>cooldown</code> seconds have passed, then switch to <b>half-open</b> and allow one trial call. <b>Half-open</b>: if the trial succeeds go back to closed (failures reset); if it fails go open again with a fresh time. A success while closed also resets the failure count.',
    ex: 'threshold 2, cooldown 10: two failures open it; calls are refused until 10 seconds later',
    warn: '<code>allow(now)</code> only asks permission; <code>record(ok, now)</code> reports how the call went.',
    key: 'closed → open at N failures → half-open after the cooldown → closed on success.',
    task: '<code>new CircuitBreaker(threshold, cooldown)</code>; <code>allow(now)</code> returns true/false; <code>record(ok, now)</code> returns nothing.',
    starters: sk('CircuitBreaker', '  constructor(threshold, cooldown) {\n    // your code here\n  }\n  allow(now) {}\n  record(ok, now) {}\n', '    def __init__(self, threshold, cooldown):\n        pass  # your code here\n\n    def allow(self, now):\n        pass\n\n    def record(self, ok, now):\n        pass\n'),
    t: [{ js: '(c => [c.allow(0), c.record(false, 0), c.allow(1), c.record(false, 1), c.allow(5), c.allow(11), c.record(false, 11), c.allow(12), c.allow(21), c.record(true, 21), c.allow(22)])(new CircuitBreaker(2, 10))', py: '(lambda c: [c.allow(0), c.record(False, 0), c.allow(1), c.record(False, 1), c.allow(5), c.allow(11), c.record(False, 11), c.allow(12), c.allow(21), c.record(True, 21), c.allow(22)])(CircuitBreaker(2, 10))', expect: [true, null, true, null, false, true, null, false, true, null, true] },
      { js: '(c => [c.record(false, 0), c.record(true, 1), c.record(false, 2), c.allow(3)])(new CircuitBreaker(2, 5))', py: '(lambda c: [c.record(False, 0), c.record(True, 1), c.record(False, 2), c.allow(3)])(CircuitBreaker(2, 5))', expect: [null, null, null, true] }],
    jsSol: `class CircuitBreaker {
  constructor(threshold, cooldown) {
    this.threshold = threshold;
    this.cooldown = cooldown;
    this.state = 'closed';
    this.fails = 0;
    this.openedAt = 0;
  }
  allow(now) {
    if (this.state === 'open') {
      if (now - this.openedAt >= this.cooldown) { this.state = 'half'; return true; }
      return false;
    }
    return true;
  }
  record(ok, now) {
    if (ok) { this.state = 'closed'; this.fails = 0; return; }
    if (this.state === 'half') { this.state = 'open'; this.openedAt = now; return; }
    this.fails += 1;
    if (this.fails >= this.threshold) { this.state = 'open'; this.openedAt = now; }
  }
}`,
    pySol: `class CircuitBreaker:
    def __init__(self, threshold, cooldown):
        self.threshold = threshold
        self.cooldown = cooldown
        self.state = 'closed'
        self.fails = 0
        self.opened_at = 0

    def allow(self, now):
        if self.state == 'open':
            if now - self.opened_at >= self.cooldown:
                self.state = 'half'
                return True
            return False
        return True

    def record(self, ok, now):
        if ok:
            self.state = 'closed'
            self.fails = 0
            return
        if self.state == 'half':
            self.state = 'open'
            self.opened_at = now
            return
        self.fails += 1
        if self.fails >= self.threshold:
            self.state = 'open'
            self.opened_at = now`,
    hint: 'Store state, failure count and the time it opened. allow(): when open and the cooldown has passed, go half-open and return true. record(): success closes; failure in half-open reopens; failures in closed count up to the threshold.' });

  A({ title: 'LRU cache', js: 'LruCache', py: 'LruCache', params: '', cls: 'LruCache',
    idea: 'A cache has limited room, so it must decide what to throw away. <b>LRU</b> (least recently used) evicts the item you have not touched for the longest time. It is behind CPU caches, database buffer pools, CDNs and Redis eviction. Both <code>get</code> and <code>put</code> count as a “use”. Keep the items in order from oldest to newest use: on every use move the key to the newest end; when the size exceeds the capacity remove the oldest. A hash map that remembers insertion order (JavaScript <code>Map</code>, Python <code>dict</code>) does the job.',
    ex: 'capacity 2: put 1, put 2, get 1, put 3 → key 2 is evicted (1 was used more recently)',
    warn: 'Updating an existing key also refreshes its position. <code>get</code> of a missing key returns −1.',
    key: 'Move to the newest end on every use; drop from the oldest end when full.',
    task: '<code>new LruCache(capacity)</code>; <code>get(key)</code> returns the value or −1; <code>put(key, value)</code> stores it (returns nothing).',
    starters: sk('LruCache', '  constructor(capacity) {\n    // your code here\n  }\n  get(key) {}\n  put(key, value) {}\n', '    def __init__(self, capacity):\n        pass  # your code here\n\n    def get(self, key):\n        pass\n\n    def put(self, key, value):\n        pass\n'),
    t: [{ js: '(c => [c.put(1, 1), c.put(2, 2), c.get(1), c.put(3, 3), c.get(2), c.put(4, 4), c.get(1), c.get(3), c.get(4)])(new LruCache(2))', py: '(lambda c: [c.put(1, 1), c.put(2, 2), c.get(1), c.put(3, 3), c.get(2), c.put(4, 4), c.get(1), c.get(3), c.get(4)])(LruCache(2))', expect: [null, null, 1, null, -1, null, -1, 3, 4] },
      { js: '(c => [c.put(1, 1), c.put(1, 9), c.get(1), c.put(2, 2), c.get(1)])(new LruCache(1))', py: '(lambda c: [c.put(1, 1), c.put(1, 9), c.get(1), c.put(2, 2), c.get(1)])(LruCache(1))', expect: [null, null, 9, null, -1] }],
    jsSol: `class LruCache {
  constructor(capacity) {
    this.cap = capacity;
    this.m = new Map();
  }
  get(key) {
    if (!this.m.has(key)) return -1;
    const v = this.m.get(key);
    this.m.delete(key);
    this.m.set(key, v);
    return v;
  }
  put(key, value) {
    if (this.m.has(key)) this.m.delete(key);
    this.m.set(key, value);
    if (this.m.size > this.cap) this.m.delete(this.m.keys().next().value);
  }
}`,
    pySol: `class LruCache:
    def __init__(self, capacity):
        self.cap = capacity
        self.m = {}

    def get(self, key):
        if key not in self.m:
            return -1
        v = self.m.pop(key)
        self.m[key] = v
        return v

    def put(self, key, value):
        if key in self.m:
            del self.m[key]
        self.m[key] = value
        if len(self.m) > self.cap:
            del self.m[next(iter(self.m))]`,
    hint: 'Use an insertion-ordered map. On get/put delete the key and set it again (it becomes newest). If size exceeds capacity delete the first key.' });

  A({ title: 'Message queue with visibility timeout', js: 'MessageQueue', py: 'MessageQueue', params: '', cls: 'MessageQueue',
    idea: 'Cloud queues (Amazon SQS, Azure Queue, Pub/Sub) decouple services and absorb spikes. They give <b>at-least-once</b> delivery using a <b>visibility timeout</b>: when a worker receives a message the queue hides it for <code>visibility</code> seconds. If the worker finishes it calls <code>delete</code>; if it crashes the message becomes visible again and another worker retries. Each message has an id (1, 2, 3…), a body and a time when it is next visible (initially 0). <code>receive(now)</code> returns the oldest message that is visible (<code>visibleAt ≤ now</code>) and hides it.',
    ex: 'visibility 30: receive at 0 → message 1; receive at 2 → message 2; at 30 message 1 is back',
    warn: 'Workers must be <b>idempotent</b>: the same message can arrive twice. <code>delete</code> returns whether the id existed.',
    key: 'receive hides a message temporarily; delete removes it for good.',
    task: '<code>new MessageQueue(visibility)</code>; <code>send(body)</code> returns the new id; <code>receive(now)</code> returns <code>[id, body]</code> or null; <code>delete(id)</code> returns true/false.',
    starters: sk('MessageQueue', '  constructor(visibility) {\n    // your code here\n  }\n  send(body) {}\n  receive(now) {}\n  delete(id) {}\n', '    def __init__(self, visibility):\n        pass  # your code here\n\n    def send(self, body):\n        pass\n\n    def receive(self, now):\n        pass\n\n    def delete(self, id):\n        pass\n'),
    t: [{ js: '(q => [q.send("a"), q.send("b"), q.receive(0), q.receive(1), q.receive(2), q.receive(30), q.delete(1), q.delete(1), q.receive(31), q.receive(40)])(new MessageQueue(30))', py: '(lambda q: [q.send("a"), q.send("b"), q.receive(0), q.receive(1), q.receive(2), q.receive(30), q.delete(1), q.delete(1), q.receive(31), q.receive(40)])(MessageQueue(30))', expect: [1, 2, [1, 'a'], [2, 'b'], null, [1, 'a'], true, false, [2, 'b'], null] }],
    jsSol: `class MessageQueue {
  constructor(visibility) {
    this.vis = visibility;
    this.items = [];
    this.next = 1;
  }
  send(body) {
    const id = this.next++;
    this.items.push({ id, body, at: 0 });
    return id;
  }
  receive(now) {
    for (const m of this.items) {
      if (m.at <= now) { m.at = now + this.vis; return [m.id, m.body]; }
    }
    return null;
  }
  delete(id) {
    const i = this.items.findIndex(m => m.id === id);
    if (i < 0) return false;
    this.items.splice(i, 1);
    return true;
  }
}`,
    pySol: `class MessageQueue:
    def __init__(self, visibility):
        self.vis = visibility
        self.items = []
        self.next = 1

    def send(self, body):
        i = self.next
        self.next += 1
        self.items.append({'id': i, 'body': body, 'at': 0})
        return i

    def receive(self, now):
        for m in self.items:
            if m['at'] <= now:
                m['at'] = now + self.vis
                return [m['id'], m['body']]
        return None

    def delete(self, id):
        for i, m in enumerate(self.items):
            if m['id'] == id:
                del self.items[i]
                return True
        return False`,
    hint: 'Keep a list of messages with id, body and visible-at time. receive: first one with at <= now, set at = now + visibility. delete: remove by id.' });
})();
