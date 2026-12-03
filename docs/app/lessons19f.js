/* ===================== Cybersecurity practice III (Nova Code Forge 19.1) =====================
   Three more tracks: Network Defense, Secure Input, CTF Warmups. All on made-up data; nothing touches a network or a real system. */
Object.assign(window.PRACTICE_TIPS, {
  'Network Defense': { js: '<p>Defenders turn addresses, ports and log lines into numbers and counts. Parse carefully, work with integers (an IPv4 address is just a 32-bit number), and sort results so the answer is stable.</p>', py: '<p>The <code>ipaddress</code> module does this for real; here you build the pieces yourself to see how they work. Parse carefully and sort results so the answer is stable.</p>' },
  'Secure Input': { js: '<p>Treat all input as hostile. Decide exactly what is allowed, check it on the server, and refuse (or safely encode) everything else. Never try to “repair” dangerous input quietly.</p>', py: '<p>Use <code>re.fullmatch</code> and explicit checks. Decide exactly what is allowed and refuse everything else; never try to “repair” dangerous input quietly.</p>' },
  'CTF Warmups': { js: '<p>Capture-the-flag puzzles reward small tools: decode, convert, extract. Write each step as its own tiny function and test it on the examples before using it on real puzzles.</p>', py: '<p>Python is the CTF favourite: <code>bytes.fromhex</code>, <code>int(x, 2)</code>, <code>bin()</code>, <code>re</code> and <code>urllib.parse</code> do most of the work. Test on the examples first.</p>' },
});

addProblems('Network Defense', [
  ['cidrSize', 'cidr', 'how many addresses are in an IPv4 network written like "10.0.0.0/24"? That is 2^(32 − prefix).', [['10.0.0.0/24', 256], ['1.2.3.4/32', 1], ['172.16.0.0/16', 65536], ['0.0.0.0/0', 4294967296], ['192.168.1.0/30', 4]], String.raw`const bits = parseInt(cidr.split("/")[1], 10);
return 2 ** (32 - bits);`, String.raw`bits = int(cidr.split("/")[1])
return 2 ** (32 - bits)`, 'Each missing prefix bit doubles the number of addresses.'],
  ['ipToInt', 'ip', 'turn a dotted IPv4 address into its single number: each part is a base-256 digit. "1.2.3.4" is 16909060.', [['0.0.0.0', 0], ['1.2.3.4', 16909060], ['255.255.255.255', 4294967295], ['192.168.0.1', 3232235521]], String.raw`return ip.split(".").reduce((x, p) => x * 256 + Number(p), 0);`, String.raw`x = 0
for p in ip.split("."):
    x = x * 256 + int(p)
return x`, 'Multiply by 256 and add the next part, four times. Firewalls and routers compare addresses as numbers.'],
  ['networkAddress', 'ip, prefix', 'return the network address of an IPv4 address for a given prefix length: keep the first prefix bits and zero the rest. ("192.168.1.77", 24) gives "192.168.1.0".', [['192.168.1.77', 24, '192.168.1.0'], ['10.20.30.40', 8, '10.0.0.0'], ['172.16.5.9', 20, '172.16.0.0'], ['1.2.3.4', 32, '1.2.3.4'], ['1.2.3.4', 0, '0.0.0.0']], String.raw`let n = ip.split(".").reduce((x, p) => x * 256 + Number(p), 0);
const size = 2 ** (32 - prefix);
n = Math.floor(n / size) * size;
const out = [];
for (let i = 0; i < 4; i++) { out.unshift(n % 256); n = Math.floor(n / 256); }
return out.join(".");`, String.raw`n = 0
for p in ip.split("."):
    n = n * 256 + int(p)
size = 2 ** (32 - prefix)
n = n // size * size
out = []
for i in range(4):
    out.insert(0, str(n % 256))
    n //= 256
return ".".join(out)`, 'Round the number down to a multiple of the network size, then split it back into four parts.'],
  ['firewallAllows', 'rules, port', 'first-match firewall: each rule is "allow 80", "deny 22" or "allow *" (any port). The first rule that matches the port decides. If no rule matches, deny (return false).', [[['deny 22', 'allow 22', 'allow 80'], 22, false], [['deny 22', 'allow 22', 'allow 80'], 80, true], [['allow 80'], 8080, false], [['allow *'], 1234, true], [[], 80, false]], String.raw`for (const r of rules) {
  const [action, p] = r.split(" ");
  if (p === "*" || Number(p) === port) return action === "allow";
}
return false;`, String.raw`for r in rules:
    action, p = r.split(" ")
    if p == "*" or int(p) == port:
        return action == "allow"
return False`, 'Order matters: put specific denies before broad allows. “Default deny” is the safe fallback.'],
  ['portScanSources', 'events, limit', 'events are strings like "1.2.3.4 80" (source address, destination port). Return the sorted addresses that touched at least limit DIFFERENT ports (a sign of port scanning).', [[['a 1', 'a 2', 'a 3', 'b 80', 'b 80', 'b 80'], 3, ['a']], [[], 2, []], [['x 1', 'x 1', 'x 2'], 2, ['x']], [['x 1', 'y 2'], 2, []]], String.raw`const ports = {};
for (const e of events) {
  const [ip, port] = e.split(" ");
  (ports[ip] = ports[ip] || new Set()).add(port);
}
return Object.keys(ports).filter(ip => ports[ip].size >= limit).sort();`, String.raw`ports = {}
for e in events:
    ip, port = e.split(" ")
    ports.setdefault(ip, set()).add(port)
return sorted(ip for ip in ports if len(ports[ip]) >= limit)`, 'A set counts distinct ports. One host hitting many ports quickly is a classic scan signature.'],
  ['synImbalance', 'lines, limit', 'lines are "SYN ip" (connection started) or "ACK ip" (handshake completed). Return the sorted addresses where SYN count minus ACK count is at least limit (half-open connections suggest a SYN flood).', [[['SYN a', 'SYN a', 'SYN a', 'ACK a', 'SYN b', 'ACK b'], 2, ['a']], [[], 1, []], [['ACK x'], 1, []], [['SYN z', 'SYN z'], 2, ['z']]], String.raw`const d = {};
for (const line of lines) {
  const [t, ip] = line.split(" ");
  d[ip] = (d[ip] || 0) + (t === "SYN" ? 1 : -1);
}
return Object.keys(d).filter(ip => d[ip] >= limit).sort();`, String.raw`d = {}
for line in lines:
    t, ip = line.split(" ")
    d[ip] = d.get(ip, 0) + (1 if t == "SYN" else -1)
return sorted(ip for ip in d if d[ip] >= limit)`, 'Keep one running balance per address. Real defences use SYN cookies and rate limits.'],
  ['dnsLongLabel', 'domain, limit', 'DNS tunnelling hides data inside very long names. Return true if any dot-separated label of the domain is longer than limit characters.', [['www.example.com', 10, false], ['aGVsbG8gd29ybGQgdGhpcyBpcyBkYXRh.evil.com', 20, true], ['a.b.c', 1, false], ['', 5, false]], String.raw`return domain.split(".").some(label => label.length > limit);`, String.raw`return any(len(label) > limit for label in domain.split("."))`, 'Normal labels are short words. Long random-looking labels are worth an alert.'],
  ['connectionsByPort', 'lines', 'lines look like "10.0.0.5:443". Return [port, count] pairs (port as a number) sorted by count (highest first), then by port (lowest first).', [[['a:80', 'b:443', 'c:80', 'd:22', 'e:443', 'f:80'], [[80, 3], [443, 2], [22, 1]]], [[], []], [['x:9', 'y:8'], [[8, 1], [9, 1]]]], String.raw`const n = {};
for (const line of lines) {
  const port = Number(line.slice(line.lastIndexOf(":") + 1));
  n[port] = (n[port] || 0) + 1;
}
return Object.entries(n).map(([p, c]) => [Number(p), c]).sort((a, b) => b[1] - a[1] || a[0] - b[0]);`, String.raw`n = {}
for line in lines:
    port = int(line[line.rfind(":") + 1:])
    n[port] = n.get(port, 0) + 1
return [[p, c] for p, c in sorted(n.items(), key=lambda kv: (-kv[1], kv[0]))]`, 'Use the LAST colon so IPv6-style text would still work. Counting by port shows what the network is really used for.'],
  ['normalizeMac', 'mac', 'turn a MAC address into lowercase colon form "aa:bb:cc:dd:ee:ff". Accept separators ":" "-" or "." (Cisco style "aabb.ccdd.eeff"). If after removing separators it is not exactly 12 hex digits, return "invalid".', [['AA-BB-CC-DD-EE-FF', 'aa:bb:cc:dd:ee:ff'], ['aabb.ccdd.eeff', 'aa:bb:cc:dd:ee:ff'], ['00:1A:2b:3C:4d:5E', '00:1a:2b:3c:4d:5e'], ['aa:bb:cc', 'invalid'], ['zz:bb:cc:dd:ee:ff', 'invalid']], String.raw`const h = mac.replace(/[-:.]/g, "").toLowerCase();
if (!/^[0-9a-f]{12}$/.test(h)) return "invalid";
return h.match(/../g).join(":");`, String.raw`import re
h = re.sub(r"[-:.]", "", mac).lower()
if re.fullmatch(r"[0-9a-f]{12}", h) is None:
    return "invalid"
return ":".join(h[i:i + 2] for i in range(0, 12, 2))`, 'Normalise first, validate second, format last. Normalising makes lookups and comparisons reliable.'],
  ['tlsVersionOk', 'version', 'is a TLS/SSL protocol name acceptable today? Only "TLSv1.2" and "TLSv1.3" are. "SSLv3", "TLSv1.0", "TLSv1.1" and anything else are not.', [['TLSv1.3', true], ['TLSv1.2', true], ['TLSv1.1', false], ['TLSv1.0', false], ['SSLv3', false], ['', false]], String.raw`return version === "TLSv1.2" || version === "TLSv1.3";`, String.raw`return version in ("TLSv1.2", "TLSv1.3")`, 'Allow-list the good versions instead of block-listing the bad. Old versions have known attacks.'],
]);

addProblems('Secure Input', [
  ['stripControlChars', 's', 'remove control characters (character codes 0–31 and 127) from the text. These can hide text, fake log lines or break parsers.', [['a\u0000b', 'ab'], ['line1\nline2', 'line1line2'], ['ok', 'ok'], ['\u0007\u007f', ''], ['', '']], String.raw`let out = "";
for (const ch of s) { const c = ch.charCodeAt(0); if (c >= 32 && c !== 127) out += ch; }
return out;`, String.raw`return "".join(ch for ch in s if ord(ch) >= 32 and ord(ch) != 127)`, 'Filter each character by its code. Newlines in user input are how log-forging works.'],
  ['isSafeFilename', 'name', 'allow-list check for an uploaded file name: 1–64 characters from letters, digits, dot, underscore and hyphen; must not start with "." and must not contain "..".', [['report.pdf', true], ['.htaccess', false], ['a..b', false], ['my file.txt', false], ['../x', false], ['', false], ['ok_name-1.txt', true]], String.raw`return /^[A-Za-z0-9_-][A-Za-z0-9._-]{0,63}$/.test(name) && !name.includes("..");`, String.raw`import re
return re.fullmatch(r"[A-Za-z0-9_-][A-Za-z0-9._-]{0,63}", name) is not None and ".." not in name`, 'Say exactly what is allowed. Better still, ignore the user’s name and store the file under a random one.'],
  ['clampInt', 's, lo, hi', 'parse text that must be a whole number (optional leading "-", digits only). Return it limited to the range lo..hi. If it is not a whole number, return "invalid".', [['5', 1, 10, 5], ['50', 1, 10, 10], ['-3', 1, 10, 1], ['abc', 1, 10, 'invalid'], ['', 1, 10, 'invalid'], ['3.5', 1, 10, 'invalid']], String.raw`if (!/^-?[0-9]+$/.test(s)) return "invalid";
return Math.min(hi, Math.max(lo, parseInt(s, 10)));`, String.raw`import re
if re.fullmatch(r"-?[0-9]+", s) is None:
    return "invalid"
return min(hi, max(lo, int(s)))`, 'Check the format before converting, then enforce the range. Unchecked numbers cause overflows and logic bugs.'],
  ['shellQuote', 's', 'quote text safely as ONE shell word: wrap it in single quotes, and replace each single quote inside it with \'\\\'\' (close quote, escaped quote, reopen). "it\'s" becomes \'it\'\\\'\'s\'. (Better still: never build shell commands from user text; pass arguments as a list.)', [['abc', "'abc'"], ["it's", "'it'\\''s'"], ['', "''"], ['a b; rm', "'a b; rm'"]], String.raw`return "'" + s.split("'").join("'\\''") + "'";`, String.raw`return "'" + s.replace("'", "'\\''") + "'"`, 'Inside single quotes the shell treats everything as plain text, except the quote itself.'],
  ['normalizeEmail', 'email', 'trim and lowercase an email address. It is valid only if it has exactly one "@", a non-empty part before it, and a domain that contains a "." which is not the first or last character of the domain. Otherwise return "invalid".', [['  Bob@Example.COM ', 'bob@example.com'], ['a@b.co', 'a@b.co'], ['no-at.com', 'invalid'], ['a@@b.com', 'invalid'], ['@b.com', 'invalid'], ['a@.com', 'invalid'], ['a@b.', 'invalid'], ['a@b', 'invalid']], String.raw`const e = email.trim().toLowerCase();
const parts = e.split("@");
if (parts.length !== 2 || !parts[0]) return "invalid";
const d = parts[1];
if (!d.includes(".") || d.startsWith(".") || d.endsWith(".")) return "invalid";
return e;`, String.raw`e = email.strip().lower()
parts = e.split("@")
if len(parts) != 2 or not parts[0]:
    return "invalid"
d = parts[1]
if "." not in d or d.startswith(".") or d.endswith("."):
    return "invalid"
return e`, 'Real email validation is looser than you think; the only true test is sending a confirmation message.'],
  ['isCssHexColor', 's', 'is the text a CSS hex colour: "#" followed by exactly 3 or exactly 6 hex digits (upper or lower case)?', [['#fff', true], ['#A1b2C3', true], ['#ffff', false], ['fff', false], ['#ggg', false], ['', false]], String.raw`return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(s);`, String.raw`import re
return re.fullmatch(r"#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})", s) is not None`, 'A strict pattern keeps unexpected text out of your style sheets and pages.'],
  ['hostAllowed', 'host, allowed', 'is a host name on the allow-list? It is allowed if it equals an allowed name or is a subdomain of one (ends with "." + name). Compare ignoring case. "evilexample.com" must NOT match "example.com".', [['example.com', ['example.com'], true], ['api.example.com', ['example.com'], true], ['evilexample.com', ['example.com'], false], ['EXAMPLE.com', ['example.com'], true], ['example.com.evil.io', ['example.com'], false], ['a.com', [], false]], String.raw`const h = host.toLowerCase();
return allowed.some(a => { a = a.toLowerCase(); return h === a || h.endsWith("." + a); });`, String.raw`h = host.lower()
return any(h == a.lower() or h.endswith("." + a.lower()) for a in allowed)`, 'The dot in "." + name is what stops evilexample.com. This mistake causes real open-redirect and SSRF bugs.'],
  ['cleanHeaderValue', 'v', 'prevent HTTP header injection: remove every carriage return (\\r) and line feed (\\n) from the value.', [['hello', 'hello'], ['a\r\nSet-Cookie: x=1', 'aSet-Cookie: x=1'], ['\n\n', ''], ['', '']], String.raw`return v.replace(/[\r\n]/g, "");`, String.raw`return v.replace("\r", "").replace("\n", "")`, 'A newline inside a header value lets an attacker add headers of their own.'],
  ['safeJoin', 'base, name', 'build a file path by adding one name to a base folder: return base + "/" + name, unless the name contains "/" or "\\" or ".." (or is empty), then return "invalid".', [['/srv/files', 'a.txt', '/srv/files/a.txt'], ['/srv/files', '../etc/passwd', 'invalid'], ['/srv/files', 'a/b', 'invalid'], ['/srv/files', 'a\\b', 'invalid'], ['/srv/files', '', 'invalid'], ['/x', 'ok..txt', 'invalid']], String.raw`if (!name || name.includes("/") || name.includes("\\") || name.includes("..")) return "invalid";
return base + "/" + name;`, String.raw`if not name or "/" in name or "\\" in name or ".." in name:
    return "invalid"
return base + "/" + name`, 'Refuse anything that could climb out of the folder. Also resolve and re-check the final path in real code.'],
  ['passwordPolicyFails', 'pw', 'check a password against a policy and return the list of failed rule names in this order: "length" (fewer than 12 characters), "lower", "upper", "digit", "symbol" (no non-alphanumeric character). An empty list means it passes.', [['Abcdefghij1!', []], ['abc', ['length', 'upper', 'digit', 'symbol']], ['ABCDEFGHIJKL', ['lower', 'digit', 'symbol']], ['abcdefghijkl', ['upper', 'digit', 'symbol']], ['Abcdefghijk1', ['symbol']]], String.raw`const f = [];
if (pw.length < 12) f.push("length");
if (!/[a-z]/.test(pw)) f.push("lower");
if (!/[A-Z]/.test(pw)) f.push("upper");
if (!/[0-9]/.test(pw)) f.push("digit");
if (!/[^a-zA-Z0-9]/.test(pw)) f.push("symbol");
return f;`, String.raw`f = []
if len(pw) < 12:
    f.append("length")
if not any("a" <= c <= "z" for c in pw):
    f.append("lower")
if not any("A" <= c <= "Z" for c in pw):
    f.append("upper")
if not any("0" <= c <= "9" for c in pw):
    f.append("digit")
if not any(not c.isalnum() for c in pw):
    f.append("symbol")
return f`, 'Telling users which rule failed is friendlier. Modern advice (NIST) favours length and a banned-password list over forced symbol rules.'],
]);

addProblems('CTF Warmups', [
  ['binToText', 'bits', 'decode binary text: groups of 8 bits separated by spaces, each group one ASCII character. "01001000 01101001" is "Hi". Empty text gives "".', [['01001000 01101001', 'Hi'], ['', ''], ['01000001', 'A'], ['01100011 01110100 01100110', 'ctf']], String.raw`if (!bits.trim()) return "";
return bits.trim().split(/ +/).map(b => String.fromCharCode(parseInt(b, 2))).join("");`, String.raw`if not bits.strip():
    return ""
return "".join(chr(int(b, 2)) for b in bits.split())`, 'Convert each group with base 2, then to a character.'],
  ['textToHex', 'text', 'write each character of the text as two lowercase hex digits (its ASCII code). "Hi" becomes "4869".', [['Hi', '4869'], ['', ''], ['A', '41'], ['flag', '666c6167']], String.raw`let out = "";
for (const ch of text) out += ch.charCodeAt(0).toString(16).padStart(2, "0");
return out;`, String.raw`return "".join(format(ord(ch), "02x") for ch in text)`, 'Pad to two digits so “a” (0x0a) does not become one digit.'],
  ['atbashCipher', 'text', 'Atbash: swap each letter with its mirror (A↔Z, B↔Y … and a↔z). Keep case and leave other characters alone. "Hello" becomes "Svool".', [['Hello', 'Svool'], ['abc', 'zyx'], ['Svool', 'Hello'], ['A-Z!', 'Z-A!'], ['', '']], String.raw`let out = "";
for (const ch of text) {
  const c = ch.charCodeAt(0);
  if (c >= 65 && c <= 90) out += String.fromCharCode(90 - (c - 65));
  else if (c >= 97 && c <= 122) out += String.fromCharCode(122 - (c - 97));
  else out += ch;
}
return out;`, String.raw`out = ""
for ch in text:
    if "A" <= ch <= "Z":
        out += chr(90 - (ord(ch) - 65))
    elif "a" <= ch <= "z":
        out += chr(122 - (ord(ch) - 97))
    else:
        out += ch
return out`, 'Distance from the start of the alphabet becomes distance from the end. Applying it twice gives the original.'],
  ['morseDecode', 'code', 'decode Morse code for letters: letters are separated by single spaces and words by " / ". "... --- ..." is "SOS"; "... --- ... / .-" is "SOS A". Use A–Z only. Empty text gives "".', [['... --- ...', 'SOS'], ['... --- ... / .-', 'SOS A'], ['', ''], ['-.-. - ..-.', 'CTF']], String.raw`const T = {".-":"A","-...":"B","-.-.":"C","-..":"D",".":"E","..-.":"F","--.":"G","....":"H","..":"I",".---":"J","-.-":"K",".-..":"L","--":"M","-.":"N","---":"O",".--.":"P","--.-":"Q",".-.":"R","...":"S","-":"T","..-":"U","...-":"V",".--":"W","-..-":"X","-.--":"Y","--..":"Z"};
if (!code.trim()) return "";
return code.trim().split(" / ").map(w => w.split(" ").map(c => T[c] || "?").join("")).join(" ");`, String.raw`T = {".-":"A","-...":"B","-.-.":"C","-..":"D",".":"E","..-.":"F","--.":"G","....":"H","..":"I",".---":"J","-.-":"K",".-..":"L","--":"M","-.":"N","---":"O",".--.":"P","--.-":"Q",".-.":"R","...":"S","-":"T","..-":"U","...-":"V",".--":"W","-..-":"X","-.--":"Y","--..":"Z"}
if not code.strip():
    return ""
return " ".join("".join(T.get(c, "?") for c in w.split(" ")) for w in code.strip().split(" / "))`, 'Split into words, then letters, then look each letter up in a table.'],
  ['findFlag', 'text', 'extract the first flag of the form flag{...} (any characters except "}" inside the braces) from a block of text. Return "" if there is none.', [['noise flag{abc_123} more flag{second}', 'flag{abc_123}'], ['nothing here', ''], ['flag{} x', 'flag{}'], ['xflag{ok}', 'flag{ok}']], String.raw`const m = /flag\{[^}]*\}/.exec(text);
return m ? m[0] : "";`, String.raw`import re
m = re.search(r"flag\{[^}]*\}", text)
return m.group(0) if m else ""`, 'A regular expression is the CTF player’s search tool. Learn it well.'],
  ['urlDecodeText', 's', 'decode URL percent-encoding: each "%XX" is the character with that hex code ("a%20b" is "a b", "%41%42" is "AB"). Other text stays as it is. Only valid, ASCII examples are tested.', [['a%20b', 'a b'], ['%41%42', 'AB'], ['plain', 'plain'], ['', ''], ['100%25', '100%']], String.raw`return decodeURIComponent(s);`, String.raw`from urllib.parse import unquote
return unquote(s)`, 'Percent-encoding is how special characters travel inside URLs. Attackers use it to hide payloads.'],
  ['hexToDecimal', 'hex', 'convert a hex number (no prefix) to a normal number. "ff" is 255, "10" is 16.', [['ff', 255], ['10', 16], ['0', 0], ['7fffffff', 2147483647], ['A', 10]], String.raw`return parseInt(hex, 16);`, String.raw`return int(hex, 16)`, 'Each hex digit is a base-16 digit. Both parseInt and int take the base as a second argument.'],
  ['xorHexStrings', 'a, b', 'XOR two hex strings of the same length digit by digit and return the result as lowercase hex. ("00", "ff") gives "ff". Empty strings give "".', [['00', 'ff', 'ff'], ['', '', ''], ['1c0111001f010100061a024b53535009181c', '686974207468652062756c6c277320657965', '746865206b696420646f6e277420706c6179'], ['ab', 'ab', '00']], String.raw`let out = "";
for (let i = 0; i < a.length; i++) out += (parseInt(a[i], 16) ^ parseInt(b[i], 16)).toString(16);
return out;`, String.raw`return "".join(format(int(x, 16) ^ int(y, 16), "x") for x, y in zip(a, b))`, 'XOR each pair of hex digits (4 bits at a time). This is a classic first cryptography puzzle.'],
  ['looksBase64', 's', 'does the text look like Base64? It must be non-empty, only use letters, digits, "+" and "/" followed by at most two "=" at the very end, and its length must be a multiple of 4.', [['SGVsbG8=', true], ['abc', false], ['YWJj', true], ['', false], ['a===', false], ['ab=c', false]], String.raw`return s.length > 0 && s.length % 4 === 0 && /^[A-Za-z0-9+/]*={0,2}$/.test(s);`, String.raw`import re
return len(s) > 0 and len(s) % 4 == 0 and re.fullmatch(r"[A-Za-z0-9+/]*={0,2}", s) is not None`, 'In a CTF, a string ending in “=” is often Base64. Looking right does not prove it is.'],
  ['reverseEachWord', 'text', 'reverse the letters of each word but keep the words in order (words are separated by single spaces). "olleH dlroW" becomes "Hello World".', [['olleH dlroW', 'Hello World'], ['abc', 'cba'], ['', ''], ['a bc def', 'a cb fed']], String.raw`return text.split(" ").map(w => w.split("").reverse().join("")).join(" ");`, String.raw`return " ".join(w[::-1] for w in text.split(" "))`, 'Split on spaces, reverse each piece, join again.'],
]);
