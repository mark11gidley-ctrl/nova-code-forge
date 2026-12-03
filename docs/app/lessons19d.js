/* ===================== Cybersecurity practice II (Nova Code Forge 19.0) =====================
   Three more tracks of defensive coding exercises on made-up data: Cybersecurity II, Cryptography Practice, Log Forensics.
   Nothing here touches a network or a real system. */
Object.assign(window.PRACTICE_TIPS, {
  'Cybersecurity II': { js: '<p>These problems mirror everyday defender chores: validating addresses and names, ranking severity, and refusing unsafe input. Be strict: reject anything that is not clearly valid.</p>', py: '<p>Python’s <code>re.fullmatch</code>, <code>str.isdigit</code> and <code>math</code> cover most of these. Be strict: reject anything that is not clearly valid.</p>' },
  'Cryptography Practice': { js: '<p>You are building the toy versions of real ideas (modular maths, classic ciphers, hashes) to understand how they work. <b>Never use toy code to protect real data</b>: use a vetted library.</p>', py: '<p>Python’s built-in <code>pow(base, exp, mod)</code> does modular exponentiation, but here you write it yourself to see how it works. Never use toy code to protect real data: use a vetted library.</p>' },
  'Log Forensics': { js: '<p>Investigation is counting, grouping and ordering. Parse each line carefully (split on spaces or quotes), build a small dictionary, then sort for a stable answer.</p>', py: '<p>Use <code>str.split</code>, dictionaries and <code>sorted</code>. Parse each line carefully and sort results so the answer is stable.</p>' },
});

addProblems('Cybersecurity II', [
  ['luhnCheck', 'number', 'check a card-style number with the Luhn algorithm. Ignore anything that is not a digit; fewer than 2 digits is false. From the right, double every second digit (subtract 9 if over 9), add everything, and the total must end in 0.', [['4111 1111 1111 1111', true], ['4111 1111 1111 1112', false], ['79927398713', true], ['79927398710', false], ['0', false], ['', false]], String.raw`const d = number.replace(/[^0-9]/g, "");
if (d.length < 2) return false;
let sum = 0, alt = false;
for (let i = d.length - 1; i >= 0; i--) {
  let n = +d[i];
  if (alt) { n *= 2; if (n > 9) n -= 9; }
  sum += n;
  alt = !alt;
}
return sum % 10 === 0;`, String.raw`d = [int(c) for c in number if "0" <= c <= "9"]
if len(d) < 2:
    return False
total = 0
alt = False
for n in reversed(d):
    if alt:
        n *= 2
        if n > 9:
            n -= 9
    total += n
    alt = not alt
return total % 10 == 0`, 'Walk from the right and flip a switch each digit. Luhn catches typing mistakes; it is not security.'],
  ['entropyBits', 'length, pool', 'estimate password strength in bits: length × log2(pool size), rounded DOWN to a whole number. (8, 26) gives 37.', [[8, 26, 37], [12, 94, 78], [10, 2, 10], [0, 26, 0], [16, 62, 95]], String.raw`return Math.floor(length * Math.log2(pool));`, String.raw`import math
return math.floor(length * math.log2(pool))`, 'Each extra bit doubles the guesses needed. Length helps more than fancy symbols.'],
  ['portService', 'port', 'name the usual service for a TCP port: 21 ftp, 22 ssh, 23 telnet, 25 smtp, 53 dns, 80 http, 110 pop3, 143 imap, 443 https, 445 smb, 3306 mysql, 3389 rdp. Anything else is "unknown".', [[22, 'ssh'], [443, 'https'], [3389, 'rdp'], [9999, 'unknown'], [53, 'dns'], [445, 'smb']], String.raw`const t = {21: "ftp", 22: "ssh", 23: "telnet", 25: "smtp", 53: "dns", 80: "http", 110: "pop3", 143: "imap", 443: "https", 445: "smb", 3306: "mysql", 3389: "rdp"};
return t[port] || "unknown";`, String.raw`t = {21: "ftp", 22: "ssh", 23: "telnet", 25: "smtp", 53: "dns", 80: "http", 110: "pop3", 143: "imap", 443: "https", 445: "smb", 3306: "mysql", 3389: "rdp"}
return t.get(port, "unknown")`, 'A lookup table is the clearest tool. Remember: a port number only suggests the service, it does not prove it.'],
  ['isPrivateIp', 'ip', 'is this IPv4 address private/loopback? True for 10.x.x.x, 127.x.x.x, 172.16.x.x–172.31.x.x and 192.168.x.x.', [['10.1.2.3', true], ['172.16.0.1', true], ['172.32.0.1', false], ['172.15.255.255', false], ['192.168.1.1', true], ['8.8.8.8', false], ['127.0.0.1', true]], String.raw`const p = ip.split(".").map(Number);
return p[0] === 10 || p[0] === 127 || (p[0] === 172 && p[1] >= 16 && p[1] <= 31) || (p[0] === 192 && p[1] === 168);`, String.raw`p = [int(x) for x in ip.split(".")]
return p[0] == 10 or p[0] == 127 or (p[0] == 172 and 16 <= p[1] <= 31) or (p[0] == 192 and p[1] == 168)`, 'Split into numbers and test the first one or two. Note 172.16–172.31 is only part of 172.x.'],
  ['subnetHosts', 'prefix', 'usable host addresses in an IPv4 network with this prefix length: 2^(32−prefix) − 2. Special cases: /31 gives 2 and /32 gives 1.', [[24, 254], [30, 2], [31, 2], [32, 1], [16, 65534], [8, 16777214]], String.raw`if (prefix === 32) return 1;
if (prefix === 31) return 2;
return 2 ** (32 - prefix) - 2;`, String.raw`if prefix == 32:
    return 1
if prefix == 31:
    return 2
return 2 ** (32 - prefix) - 2`, 'Subtract 2 for the network and broadcast addresses, except in the two special cases.'],
  ['isValidIpv4', 'ip', 'is this a valid dotted IPv4 address? Exactly four parts, each a whole number 0–255 with no leading zeros ("01" is invalid) and no other characters.', [['192.168.1.1', true], ['256.1.1.1', false], ['1.2.3', false], ['01.2.3.4', false], ['a.b.c.d', false], ['0.0.0.0', true], ['1.2.3.4.5', false]], String.raw`const parts = ip.split(".");
return parts.length === 4 && parts.every(p => /^(0|[1-9][0-9]{0,2})$/.test(p) && +p <= 255);`, String.raw`import re
parts = ip.split(".")
return len(parts) == 4 and all(re.fullmatch(r"0|[1-9][0-9]{0,2}", p) is not None and int(p) <= 255 for p in parts)`, 'Check the shape with a pattern first, then the range. Strict parsing avoids parser-confusion tricks.'],
  ['maskEmail', 'email', 'hide most of the name part of an email: keep the first character, replace the rest of the name with "*", keep "@domain". If there is no "@" (or the name is empty) return it unchanged.', [['alice@example.com', 'a****@example.com'], ['bo@x.org', 'b*@x.org'], ['a@b.c', 'a@b.c'], ['noatsign', 'noatsign']], String.raw`const i = email.indexOf("@");
if (i < 1) return email;
return email[0] + "*".repeat(i - 1) + email.slice(i);`, String.raw`i = email.find("@")
if i < 1:
    return email
return email[0] + "*" * (i - 1) + email[i:]`, 'Find the @ and build the result from three parts. Masking limits what appears in logs and screens.'],
  ['cvssRating', 'score', 'turn a CVSS score into its severity name: 0 "none", 0.1–3.9 "low", 4.0–6.9 "medium", 7.0–8.9 "high", 9.0–10 "critical".', [[0, 'none'], [0.1, 'low'], [3.9, 'low'], [4, 'medium'], [6.9, 'medium'], [7, 'high'], [8.9, 'high'], [9, 'critical'], [10, 'critical']], String.raw`if (score === 0) return "none";
if (score < 4) return "low";
if (score < 7) return "medium";
if (score < 9) return "high";
return "critical";`, String.raw`if score == 0:
    return "none"
if score < 4:
    return "low"
if score < 7:
    return "medium"
if score < 9:
    return "high"
return "critical"`, 'Check the smallest band first and fall through. CVSS ranks severity; real priority also depends on exposure and exploitation.'],
  ['hasSqlMeta', 's', 'a naive filter: return true if the text contains a single quote, "--", ";" or "/*". (This shows why filtering is weak: the real fix is parameterised queries.)', [['bob', false], ["' OR 1=1", true], ['a--b', true], ['x;y', true], ['ok/*', true], ["O'Brien", true]], String.raw`return s.includes("'") || s.includes("--") || s.includes(";") || s.includes("/*");`, String.raw`return "'" in s or "--" in s or ";" in s or "/*" in s`, 'Notice that O’Brien is blocked even though it is innocent. Block-lists are blunt; use parameterised queries instead.'],
  ['validUsername', 'name', 'allow-list check: a username is valid if it is 3 to 16 characters, starts with a lowercase letter, and uses only lowercase letters, digits and underscores.', [['alice_1', true], ['Al', false], ['1abc', false], ['abc', true], ['abcdefghijklmnop', true], ['abcdefghijklmnopq', false], ['ab-c', false], ['ab c', false]], String.raw`return /^[a-z][a-z0-9_]{2,15}$/.test(name);`, String.raw`import re
return re.fullmatch(r"[a-z][a-z0-9_]{2,15}", name) is not None`, 'State exactly what is allowed and reject the rest.'],
]);

addProblems('Cryptography Practice', [
  ['rotThirteen', 'text', 'apply ROT13: rotate each letter 13 places, keep case, leave other characters alone. Applying it twice returns the original.', [['Hello', 'Uryyb'], ['Uryyb', 'Hello'], ['abc xyz!', 'nop klm!'], ['', '']], String.raw`let out = "";
for (const ch of text) {
  const c = ch.charCodeAt(0);
  if (c >= 65 && c <= 90) out += String.fromCharCode((c - 65 + 13) % 26 + 65);
  else if (c >= 97 && c <= 122) out += String.fromCharCode((c - 97 + 13) % 26 + 97);
  else out += ch;
}
return out;`, String.raw`out = ""
for ch in text:
    if "A" <= ch <= "Z":
        out += chr((ord(ch) - 65 + 13) % 26 + 65)
    elif "a" <= ch <= "z":
        out += chr((ord(ch) - 97 + 13) % 26 + 97)
    else:
        out += ch
return out`, 'ROT13 is its own inverse because 13 + 13 = 26. It is obfuscation, not security.'],
  ['vigenereDecrypt', 'text, key', 'decrypt a Vigenère cipher. text and key are UPPERCASE letters; each letter is shifted back by the matching key letter (A=0). Characters that are not A–Z are kept and do not use up a key letter.', [['LXFOPVEFRNHR', 'LEMON', 'ATTACKATDAWN'], ['B-B', 'B', 'A-A'], ['', 'KEY', '']], String.raw`let out = "", k = 0;
for (const ch of text) {
  const c = ch.charCodeAt(0);
  if (c >= 65 && c <= 90) {
    const s = key.charCodeAt(k % key.length) - 65;
    out += String.fromCharCode((c - 65 - s + 26) % 26 + 65);
    k++;
  } else out += ch;
}
return out;`, String.raw`out = ""
k = 0
for ch in text:
    if "A" <= ch <= "Z":
        s = ord(key[k % len(key)]) - 65
        out += chr((ord(ch) - 65 - s) % 26 + 65)
        k += 1
    else:
        out += ch
return out`, 'A repeating key makes frequency counting harder than Caesar, but Vigenère is still breakable. It is a stepping stone to modern ciphers.'],
  ['powerMod', 'base, exp, mod', 'compute base^exp mod mod by repeated squaring (do not build the huge number first). (4, 13, 497) gives 445.', [[4, 13, 497, 445], [2, 10, 1000, 24], [3, 0, 7, 1], [5, 3, 13, 8], [7, 128, 13, 3], [9, 5, 1, 0]], String.raw`let result = 1 % mod;
let b = base % mod;
let e = exp;
while (e > 0) {
  if (e % 2 === 1) result = (result * b) % mod;
  b = (b * b) % mod;
  e = Math.floor(e / 2);
}
return result;`, String.raw`result = 1 % mod
b = base % mod
e = exp
while e > 0:
    if e % 2 == 1:
        result = (result * b) % mod
    b = (b * b) % mod
    e //= 2
return result`, 'Square the base each step and multiply into the result when the current bit of exp is 1. This is the core of RSA and Diffie–Hellman.'],
  ['cryptoGcd', 'a, b', 'greatest common divisor with Euclid’s algorithm: repeat (a, b) = (b, a mod b) until b is 0.', [[12, 18, 6], [17, 5, 1], [0, 5, 5], [100, 75, 25], [7, 0, 7]], String.raw`while (b !== 0) { [a, b] = [b, a % b]; }
return a;`, String.raw`while b != 0:
    a, b = b, a % b
return a`, 'RSA needs numbers that share no factor (gcd = 1).'],
  ['inverseMod', 'a, m', 'find the smallest x from 1 to m−1 where (a × x) mod m = 1, or -1 if none exists. (3, 11) gives 4 because 3×4 = 12 ≡ 1.', [[3, 11, 4], [10, 17, 12], [7, 26, 15], [2, 4, -1], [1, 5, 1]], String.raw`for (let x = 1; x < m; x++) if ((a * x) % m === 1) return x;
return -1;`, String.raw`for x in range(1, m):
    if (a * x) % m == 1:
        return x
return -1`, 'The modular inverse is how RSA turns a public exponent into a private one. Real code uses the extended Euclidean algorithm instead of searching.'],
  ['dhSharedSecret', 'g, p, a, b', 'toy Diffie–Hellman: Alice has secret a, Bob has secret b. Bob publishes B = g^b mod p; Alice computes the shared secret B^a mod p. Return it.', [[5, 23, 6, 15, 2], [5, 23, 4, 3, 18], [2, 11, 3, 4, 4]], String.raw`const pw = (base, e, m) => { let r = 1 % m; base %= m; while (e > 0) { if (e % 2 === 1) r = (r * base) % m; base = (base * base) % m; e = Math.floor(e / 2); } return r; };
return pw(pw(g, b, p), a, p);`, String.raw`def pw(base, e, m):
    r = 1 % m
    base %= m
    while e > 0:
        if e % 2 == 1:
            r = (r * base) % m
        base = (base * base) % m
        e //= 2
    return r
return pw(pw(g, b, p), a, p)`, 'Both sides reach g^(ab) mod p without ever sending a or b. With tiny numbers it is breakable; real groups use huge primes or elliptic curves.'],
  ['djb2Hash', 'text', 'a tiny non-cryptographic hash (djb2): start with 5381, and for each character set h = h × 33 + code, keeping only the lowest 32 bits (mod 2^32).', [['', 5381], ['a', 177670], ['ab', 5863208], ['abc', 193485963], ['abcd', 2090069583]], String.raw`let h = 5381;
for (const ch of text) h = (h * 33 + ch.charCodeAt(0)) % 4294967296;
return h;`, String.raw`h = 5381
for ch in text:
    h = (h * 33 + ord(ch)) % 4294967296
return h`, 'Hash tables use quick hashes like this; they are NOT safe for passwords or signatures.'],
  ['popcountXor', 'a, b', 'Hamming distance of two non-negative integers: how many bits differ (count the 1s in a XOR b).', [[0, 0, 0], [1, 2, 2], [255, 0, 8], [5, 3, 2], [7, 7, 0]], String.raw`let x = a ^ b, c = 0;
while (x > 0) { c += x & 1; x = x >>> 1; }
return c;`, String.raw`return bin(a ^ b).count("1")`, 'XOR gives 1 exactly where bits differ. A good hash flips about half the bits when one input bit changes.'],
  ['topLetter', 'text', 'frequency analysis: return the most common letter in the text (ignore case and non-letters; return lowercase). On a tie pick the alphabetically first. No letters gives "".', [['Hello World', 'l'], ['abab', 'a'], ['', ''], ['123', ''], ['Zzz yy', 'z']], String.raw`const n = {};
for (const ch of text.toLowerCase()) if (ch >= "a" && ch <= "z") n[ch] = (n[ch] || 0) + 1;
let best = "", bc = 0;
for (const ch of Object.keys(n).sort()) if (n[ch] > bc) { best = ch; bc = n[ch]; }
return best;`, String.raw`n = {}
for ch in text.lower():
    if "a" <= ch <= "z":
        n[ch] = n.get(ch, 0) + 1
best = ""
bc = 0
for ch in sorted(n):
    if n[ch] > bc:
        best = ch
        bc = n[ch]
return best`, 'Letters in real language are not evenly used; that is how simple substitution ciphers are broken.'],
  ['isPrimeNumber', 'n', 'is n a prime number? Primes are whole numbers above 1 with no divisors other than 1 and themselves. Test divisors up to the square root.', [[2, true], [1, false], [0, false], [97, true], [100, false], [7919, true]], String.raw`if (n < 2) return false;
for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
return true;`, String.raw`if n < 2:
    return False
i = 2
while i * i <= n:
    if n % i == 0:
        return False
    i += 1
return True`, 'Testing up to the square root is enough. RSA uses primes hundreds of digits long, found with faster probabilistic tests.'],
  ['base64Encode', 'text', 'encode plain ASCII text as Base64: "Hello" becomes "SGVsbG8=". (An encoding, not encryption.)', [['Hello', 'SGVsbG8='], ['', ''], ['abc', 'YWJj'], ['Security', 'U2VjdXJpdHk=']], String.raw`return btoa(text);`, String.raw`import base64
return base64.b64encode(text.encode("ascii")).decode("ascii")`, 'Base64 makes binary safe to put in text. Anyone can reverse it.'],
]);

addProblems('Log Forensics', [
  ['failedByUser', 'lines', 'lines look like "alice FAIL" or "bob OK". Return [user, count] pairs for users with FAIL lines, sorted by count (highest first) and then name.', [[['alice FAIL', 'bob FAIL', 'alice FAIL', 'bob OK'], [['alice', 2], ['bob', 1]]], [[], []], [['z FAIL', 'a FAIL'], [['a', 1], ['z', 1]]], [['x OK'], []]], String.raw`const n = {};
for (const line of lines) {
  const [user, res] = line.split(" ");
  if (res === "FAIL") n[user] = (n[user] || 0) + 1;
}
return Object.entries(n).sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1));`, String.raw`n = {}
for line in lines:
    user, res = line.split(" ")
    if res == "FAIL":
        n[user] = n.get(user, 0) + 1
return [[k, v] for k, v in sorted(n.items(), key=lambda kv: (-kv[1], kv[0]))]`, 'Count, then sort with a tie-break so the answer is always in the same order.'],
  ['takeoverSuspects', 'lines, limit', 'lines are "FAIL ip" or "OK ip" in time order. An address is a suspected takeover if it had at least limit FAILs BEFORE its first OK. Return those addresses sorted. (Ignore everything after the first OK.)', [[['FAIL a', 'FAIL a', 'OK a', 'FAIL b', 'OK b'], 2, ['a']], [['OK a', 'FAIL a', 'FAIL a'], 2, []], [[], 1, []], [['FAIL x', 'FAIL x', 'FAIL x'], 2, []]], String.raw`const fails = {}, done = {}, hit = [];
for (const line of lines) {
  const [s, ip] = line.split(" ");
  if (done[ip]) continue;
  if (s === "FAIL") fails[ip] = (fails[ip] || 0) + 1;
  else { done[ip] = true; if ((fails[ip] || 0) >= limit) hit.push(ip); }
}
return hit.sort();`, String.raw`fails = {}
done = set()
hit = []
for line in lines:
    s, ip = line.split(" ")
    if ip in done:
        continue
    if s == "FAIL":
        fails[ip] = fails.get(ip, 0) + 1
    else:
        done.add(ip)
        if fails.get(ip, 0) >= limit:
            hit.append(ip)
return sorted(hit)`, 'Many failures followed by a success is the classic brute-force-worked pattern. Order matters, so process the log line by line.'],
  ['offHoursUsers', 'lines', 'lines look like "HH:MM user". Return the sorted, unique users who logged in off hours: before 06:00 or from 22:00 onward.', [[['03:15 al', '12:00 bo', '23:59 cy', '05:59 al', '06:00 di', '22:00 ed'], ['al', 'cy', 'ed']], [[], []]], String.raw`const out = new Set();
for (const line of lines) {
  const [t, user] = line.split(" ");
  const h = +t.split(":")[0];
  if (h < 6 || h >= 22) out.add(user);
}
return [...out].sort();`, String.raw`out = set()
for line in lines:
    t, user = line.split(" ")
    h = int(t.split(":")[0])
    if h < 6 or h >= 22:
        out.add(user)
return sorted(out)`, 'A set removes duplicates. Odd-hour access is a starting clue, not proof.'],
  ['statusCode', 'line', 'read one web-server access-log line like: 1.2.3.4 - - [10/Oct/2024:13:55:36 +0000] "GET /index.html HTTP/1.1" 404 512. Return the status code (404) as a number, or -1 if the line has no quoted request.', [['1.2.3.4 - - [10/Oct/2024:13:55:36 +0000] "GET /index.html HTTP/1.1" 404 512', 404], ['5.6.7.8 - - [x] "POST /login HTTP/1.1" 200 12', 200], ['garbage', -1]], String.raw`const parts = line.split('"');
if (parts.length < 3) return -1;
const code = parseInt(parts[2].trim().split(" ")[0], 10);
return Number.isNaN(code) ? -1 : code;`, String.raw`parts = line.split('"')
if len(parts) < 3:
    return -1
tok = parts[2].strip().split(" ")[0]
return int(tok) if tok.isdigit() else -1`, 'The request sits between the quotes, so the status is the first token after the second quote.'],
  ['statusClassCounts', 'codes', 'count HTTP status codes by class and return [count of 2xx, 3xx, 4xx, 5xx]. Codes outside 200–599 are ignored.', [[[200, 204, 404, 500, 503, 301], [2, 1, 1, 2]], [[], [0, 0, 0, 0]], [[100, 200], [1, 0, 0, 0]], [[404, 404, 403], [0, 0, 3, 0]]], String.raw`const out = [0, 0, 0, 0];
for (const c of codes) if (c >= 200 && c <= 599) out[Math.floor(c / 100) - 2]++;
return out;`, String.raw`out = [0, 0, 0, 0]
for c in codes:
    if 200 <= c <= 599:
        out[c // 100 - 2] += 1
return out`, 'A sudden pile of 404s can mean scanning; a pile of 401/403 can mean guessing; 5xx can mean something broke.'],
  ['invalidUsers', 'lines', 'SSH logs include lines like "Invalid user admin from 1.1.1.1". Return the sorted, unique user names from those lines only (ignore all other lines).', [[['Invalid user admin from 1.1.1.1', 'Accepted password for bob', 'Invalid user root from 2.2.2.2', 'Invalid user admin from 3.3.3.3'], ['admin', 'root']], [[], []]], String.raw`const out = new Set();
for (const line of lines) {
  const p = line.split(" ");
  if (p[0] === "Invalid" && p[1] === "user") out.add(p[2]);
}
return [...out].sort();`, String.raw`out = set()
for line in lines:
    p = line.split(" ")
    if len(p) > 2 and p[0] == "Invalid" and p[1] == "user":
        out.add(p[2])
return sorted(out)`, 'Guessed names like admin, root and test show up when someone is probing. Common names are good words for an alert rule.'],
  ['impossibleTravel', 'events', 'events are [minute, country] pairs in time order for one account. Count adjacent pairs where the country changed in less than 60 minutes (physically impossible travel).', [[[[0, 'US'], [30, 'RU'], [200, 'US']], 1], [[[0, 'US'], [10, 'US']], 0], [[[0, 'US'], [59, 'DE'], [100, 'FR']], 2], [[], 0], [[[0, 'US'], [60, 'DE']], 0]], String.raw`let n = 0;
for (let i = 1; i < events.length; i++) {
  if (events[i][1] !== events[i - 1][1] && events[i][0] - events[i - 1][0] < 60) n++;
}
return n;`, String.raw`n = 0
for i in range(1, len(events)):
    if events[i][1] != events[i - 1][1] and events[i][0] - events[i - 1][0] < 60:
        n += 1
return n`, 'Compare each event with the one before it. VPNs cause false positives, so alerts need a human look.'],
  ['beaconInterval', 'times', 'malware often calls home on a schedule. Given connection times (seconds, ascending), if there are at least 3 and every gap between them is equal, return that gap; otherwise return -1.', [[[10, 20, 30, 40], 10], [[1, 2, 4], -1], [[5, 5, 5], 0], [[1, 2], -1], [[0, 60, 120], 60]], String.raw`if (times.length < 3) return -1;
const gap = times[1] - times[0];
for (let i = 2; i < times.length; i++) if (times[i] - times[i - 1] !== gap) return -1;
return gap;`, String.raw`if len(times) < 3:
    return -1
gap = times[1] - times[0]
for i in range(2, len(times)):
    if times[i] - times[i - 1] != gap:
        return -1
return gap`, 'Perfectly regular traffic is unusual for humans. Real malware adds random “jitter”, so analysts look for near-regular patterns.'],
  ['extractIps', 'text', 'pull every IPv4-looking address (four groups of 1–3 digits separated by dots) out of a block of text. Return them in order of first appearance, without repeats.', [['from 1.2.3.4 and 5.6.7.8, again 1.2.3.4', ['1.2.3.4', '5.6.7.8']], ['none', []], ['10.0.0.1', ['10.0.0.1']]], String.raw`const m = text.match(/[0-9]{1,3}(?:\.[0-9]{1,3}){3}/g) || [];
return [...new Set(m)];`, String.raw`import re
m = re.findall(r"[0-9]{1,3}(?:\.[0-9]{1,3}){3}", text)
return list(dict.fromkeys(m))`, 'A regular expression finds them; a set or dict keeps only the first occurrence. Always validate before trusting a match.'],
  ['flagLargeTransfers', 'sizes, factor', 'possible data theft: return the positions (0-based, ascending) of transfers bigger than factor × the average size.', [[[10, 10, 10, 100], 2, [3]], [[5, 5, 5], 1.5, []], [[], 2, []], [[1, 2, 3, 4, 50], 3, [4]]], String.raw`if (!sizes.length) return [];
const avg = sizes.reduce((a, b) => a + b, 0) / sizes.length;
const out = [];
sizes.forEach((s, i) => { if (s > factor * avg) out.push(i); });
return out;`, String.raw`if not sizes:
    return []
avg = sum(sizes) / len(sizes)
return [i for i, s in enumerate(sizes) if s > factor * avg]`, 'Compare each value with the average. One huge outbound transfer is worth a look; one outlier can also inflate the average.'],
]);
