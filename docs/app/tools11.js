// Cybersecurity tools (Nova Code Forge 17.0). Same shape as tools.js. All work on text you type; nothing touches a network.
(() => {
  const $ = (root, s) => root.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const live = (root, fn) => { const upd = () => { try { fn(); } catch (e) { const o = root.querySelector('.out1'); if (o) o.textContent = '✖ ' + e.message; } }; root.querySelectorAll('input,select,textarea').forEach(i => (i.oninput = upd)); upd(); };

  window.FORGE_TOOLS.push(
    { id: 'pwentropy', name: 'Password entropy & crack-time estimate', icon: '🔑', desc: 'See how strong a password is, in bits, and how long a fast attacker would need. Runs only in this window; nothing is sent anywhere.',
      html: `<div class="row"><input class="pw" type="text" placeholder="type a test password (do not use a real one)" style="width:100%"></div><pre class="out1" style="white-space:pre-wrap"></pre>`,
      init(root) {
        const COMMON = ['password', '123456', '12345678', 'qwerty', 'abc123', 'letmein', 'admin', 'welcome', 'iloveyou', 'monkey', 'dragon', 'football', 'password1', '111111'];
        const dur = s => { if (s < 1) return 'instantly'; const u = [['year', 31557600], ['day', 86400], ['hour', 3600], ['minute', 60], ['second', 1]]; if (s > 31557600 * 1e9) return 'longer than the age of the universe'; for (const [n, v] of u) if (s >= v) { const x = s / v; return (x >= 100 ? Math.round(x).toLocaleString() : x.toFixed(1)) + ' ' + n + (x >= 2 ? 's' : ''); } return 'instantly'; };
        live(root, () => {
          const p = $(root, '.pw').value; if (!p) { $(root, '.out1').textContent = 'Type a password above.'; return; }
          let pool = 0; if (/[a-z]/.test(p)) pool += 26; if (/[A-Z]/.test(p)) pool += 26; if (/[0-9]/.test(p)) pool += 10; if (/[^a-zA-Z0-9]/.test(p)) pool += 32;
          const bits = p.length * Math.log2(pool), common = COMMON.includes(p.toLowerCase());
          const guessesPerSec = 1e10, secs = common ? 0 : Math.pow(2, bits) / 2 / guessesPerSec;
          const verdict = common ? 'VERY WEAK: on every common-password list' : bits < 40 ? 'weak' : bits < 60 ? 'fair' : bits < 80 ? 'good' : 'strong';
          const notes = []; if (p.length < 12) notes.push('Use 12+ characters, or a passphrase of 4+ random words.'); if (/(.)\1\1/.test(p)) notes.push('Repeated characters are guessable.'); if (/^[a-z]+$/i.test(p)) notes.push('Letters only: add length rather than symbols.'); if (/(123|abc|qwe|password)/i.test(p)) notes.push('Contains a common pattern.');
          $(root, '.out1').textContent = `Length ${p.length}, character pool ${pool}\nEntropy ≈ ${bits.toFixed(1)} bits (an upper bound: it assumes truly random characters)\nVerdict: ${verdict}\nOffline guessing at 10 billion/s (fast hash, GPU rig): ~${dur(secs)}\n(A slow hash like argon2 or bcrypt makes each guess thousands of times more expensive.)\n\n${notes.join('\n') || 'No obvious patterns found.'}`;
        });
      } },
    { id: 'secheaders', name: 'HTTP security headers checker', icon: '🛡️', desc: 'Paste the response headers from a site you own and see which protective headers are missing and what to add.',
      html: `<p class="info">Copy the headers from your browser’s developer tools (Network tab) or from <code>curl -I https://your-site</code>. Only check sites you own or are allowed to test.</p><textarea class="src" rows="8" style="width:100%;font-family:monospace" placeholder="HTTP/2 200&#10;content-type: text/html&#10;strict-transport-security: max-age=31536000"></textarea><pre class="out1" style="white-space:pre-wrap"></pre>`,
      init(root) {
        const CHECKS = [
          ['strict-transport-security', 'Forces HTTPS for future visits.', 'Strict-Transport-Security: max-age=31536000; includeSubDomains'],
          ['content-security-policy', 'Limits where scripts and content may load from (blocks most XSS).', "Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'"],
          ['x-content-type-options', 'Stops the browser guessing file types.', 'X-Content-Type-Options: nosniff'],
          ['x-frame-options', 'Stops other sites framing yours (clickjacking). CSP frame-ancestors also works.', 'X-Frame-Options: DENY'],
          ['referrer-policy', 'Limits what URL data is sent to other sites.', 'Referrer-Policy: strict-origin-when-cross-origin'],
          ['permissions-policy', 'Turns off browser features you do not use (camera, location...).', 'Permissions-Policy: camera=(), microphone=(), geolocation=()'],
        ];
        live(root, () => {
          const txt = $(root, '.src').value.trim(); if (!txt) { $(root, '.out1').textContent = 'Paste headers above.'; return; }
          const h = {}; for (const line of txt.split('\n')) { const i = line.indexOf(':'); if (i > 0) h[line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim(); }
          let score = 0, out = [];
          for (const [k, why, fix] of CHECKS) { if (h[k]) { score++; out.push(`✅ ${k}: ${h[k]}`); } else out.push(`⬜ ${k} missing: ${why}\n     add: ${fix}`); }
          const leaks = ['server', 'x-powered-by', 'x-aspnet-version'].filter(k => h[k] && /\d/.test(h[k]));
          leaks.forEach(k => out.push(`⚠️ ${k}: ${h[k]} reveals software and version. Remove or hide it.`));
          const sc = h['set-cookie']; if (sc && !/httponly/i.test(sc)) out.push('⚠️ Set-Cookie without HttpOnly (scripts can read it).'); if (sc && !/secure/i.test(sc)) out.push('⚠️ Set-Cookie without Secure (can travel over HTTP).'); if (sc && !/samesite/i.test(sc)) out.push('⚠️ Set-Cookie without SameSite (CSRF risk).');
          $(root, '.out1').textContent = `Score: ${score}/${CHECKS.length}\n\n` + out.join('\n');
        });
      } },
    { id: 'cidrcalc', name: 'IPv4 / CIDR subnet calculator', icon: '🌐', desc: 'Type 192.168.1.10/24 and see the network, mask, range and host count. Check whether an address is inside.',
      html: `<div class="row"><label>CIDR <input class="c" value="192.168.1.10/24" style="width:170px"></label><label>Is this IP inside? <input class="t" value="192.168.1.200" style="width:150px"></label></div><pre class="out1" style="white-space:pre-wrap"></pre>`,
      init(root) {
        const num = a => { const p = a.trim().split('.'); if (p.length !== 4 || p.some(x => !/^\d{1,3}$/.test(x) || +x > 255)) throw new Error('Not a valid IPv4 address: ' + a); return p.reduce((x, y) => x * 256 + (+y), 0); };
        const str = n => [n / 16777216 >>> 0, (n / 65536) % 256 >>> 0, (n / 256) % 256 >>> 0, n % 256].join('.');
        live(root, () => {
          const [ip, bitsS] = $(root, '.c').value.trim().split('/'), bits = +bitsS; if (!(bits >= 0 && bits <= 32) || bitsS === undefined) throw new Error('Write it like 10.0.0.5/24 (prefix 0–32).');
          const size = 2 ** (32 - bits), n = num(ip), base = Math.floor(n / size) * size, last = base + size - 1;
          const kind = /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip) ? 'private (RFC 1918)' : /^127\./.test(ip) ? 'loopback' : /^169\.254\./.test(ip) ? 'link-local' : 'public';
          let t = ''; const tv = $(root, '.t').value.trim(); if (tv) { const x = num(tv); t = `\n\n${tv} is ${x >= base && x <= last ? 'INSIDE' : 'outside'} this network.`; }
          $(root, '.out1').textContent = `Network:   ${str(base)}/${bits}\nMask:      ${str(size === 1 ? 4294967295 : 4294967296 - size)}\nFirst–last: ${str(base)} – ${str(last)}\nAddresses: ${size.toLocaleString()}${bits <= 30 ? `  (usable hosts ${(size - 2).toLocaleString()})` : ''}\nAddress type: ${kind}` + t;
        });
      } },
    { id: 'ctfdecode', name: 'CTF decoder (Base64, hex, Caesar, XOR…)', icon: '🧩', desc: 'Paste an encoded puzzle and see it decoded many ways, including every Caesar shift. For CTF games and learning.',
      html: `<textarea class="src" rows="3" style="width:100%;font-family:monospace">Uryyb, Jbeyq! Gur synt vf va gur ybtf.</textarea><pre class="out1" style="white-space:pre-wrap"></pre>`,
      init(root) {
        const printable = s => s.length > 0 && [...s].every(c => c.charCodeAt(0) >= 32 && c.charCodeAt(0) < 127 || '\n\t'.includes(c));
        const caesar = (t, k) => t.replace(/[a-z]/gi, c => { const b = c <= 'Z' ? 65 : 97; return String.fromCharCode((c.charCodeAt(0) - b + k) % 26 + b); });
        live(root, () => {
          const s = $(root, '.src').value.trim(); if (!s) { $(root, '.out1').textContent = 'Paste something above.'; return; }
          const out = [];
          if (/^[A-Za-z0-9+/=\s]+$/.test(s) && s.replace(/\s/g, '').length % 4 === 0) { try { const d = atob(s.replace(/\s/g, '')); if (printable(d)) out.push('Base64 → ' + d); } catch {} }
          if (/^([0-9a-fA-F]{2}\s*)+$/.test(s)) { const d = s.replace(/\s/g, '').match(/../g).map(h => String.fromCharCode(parseInt(h, 16))).join(''); if (printable(d)) out.push('Hex → ' + d); }
          if (/^[01\s]+$/.test(s) && s.replace(/\s/g, '').length % 8 === 0) { const d = s.replace(/\s/g, '').match(/.{8}/g).map(b => String.fromCharCode(parseInt(b, 2))).join(''); if (printable(d)) out.push('Binary → ' + d); }
          if (/%[0-9a-f]{2}/i.test(s)) { try { out.push('URL-decoded → ' + decodeURIComponent(s)); } catch {} }
          out.push('Reversed → ' + [...s].reverse().join(''));
          out.push('ROT13 → ' + caesar(s, 13));
          if (/[a-z]/i.test(s)) { out.push('\nAll Caesar shifts (look for the one that reads as English):'); for (let k = 1; k < 26; k++) out.push(String(k).padStart(2) + ': ' + caesar(s, k)); }
          out.push('\nHint: if one result looks like gibberish, try decoding it again; puzzles often stack encodings.');
          $(root, '.out1').textContent = out.join('\n');
        });
      } },
    { id: 'authlog', name: 'Auth log analyser (brute-force finder)', icon: '📜', desc: 'Paste login log lines and find addresses with many failures, the way a defender spots password guessing.',
      html: `<div class="row"><label>Flag addresses with at least <input class="n" type="number" value="3" min="1" style="width:60px"> failures</label></div><textarea class="src" rows="8" style="width:100%;font-family:monospace">2026-12-01 10:00:01 FAIL admin 203.0.113.7
2026-12-01 10:00:03 FAIL root 203.0.113.7
2026-12-01 10:00:05 FAIL admin 203.0.113.7
2026-12-01 10:02:10 OK ada 198.51.100.4
2026-12-01 10:03:00 FAIL ada 198.51.100.4</textarea><pre class="out1" style="white-space:pre-wrap"></pre>`,
      init(root) {
        live(root, () => {
          const lim = +$(root, '.n').value || 1, f = {}, users = {}, ok = {};
          for (const line of $(root, '.src').value.split('\n')) { const m = line.match(/\b(FAIL|FAILED|OK|SUCCESS)\b\s+(\S+)\s+(\d{1,3}(?:\.\d{1,3}){3})/i); if (!m) continue; const ip = m[3]; if (/^F/i.test(m[1])) { f[ip] = (f[ip] || 0) + 1; (users[ip] ||= new Set()).add(m[2]); } else ok[ip] = (ok[ip] || 0) + 1; }
          const rows = Object.entries(f).sort((a, b) => b[1] - a[1]); if (!rows.length) { $(root, '.out1').textContent = 'No failed logins found. Lines should look like: FAIL username 1.2.3.4'; return; }
          $(root, '.out1').textContent = rows.map(([ip, n]) => `${n >= lim ? '🚩' : '  '} ${ip.padEnd(16)} ${n} failures, ${users[ip].size} usernames tried${ok[ip] ? `, then ${ok[ip]} success(es): check this account!` : ''}`).join('\n') + `\n\nDefences: rate-limit logins, lock or slow down after repeated failures, require MFA, and alert on a success that follows many failures.`;
        });
      } },
  );
})();
