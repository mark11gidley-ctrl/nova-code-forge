/* ===================== Developer toolbox, extra tools (Nova Code Forge 23.0) =====================
   Loaded BEFORE dev230.js. Each tool is [name, group, fn(input) -> string | {label: value}]; fn may be async. All run locally. */
window.DEV230_MORE_TOOLS = ({ enc, dec, hex, b64, esc }) => {
  const words = s => s.replace(/([a-z0-9])([A-Z])/g, '$1 $2').split(/[^A-Za-z0-9]+/).filter(Boolean).map(w => w.toLowerCase());
  const cap = w => w[0].toUpperCase() + w.slice(1);
  const csvParse = text => {
    const rows = []; let row = [], f = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(f); f = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(f); f = ''; rows.push(row); row = []; }
      else f += c;
    }
    if (f !== '' || row.length) { row.push(f); rows.push(row); }
    return rows.filter(r => !(r.length === 1 && r[0] === ''));
  };
  const csvCell = v => { const s = v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const yamlScalar = v => {
    const t = String(v), ch = t[0];
    if (t === '' || /^(true|false|null|yes|no|~)$/i.test(t) || !isNaN(Number(t)) || /^[\s\-?:,\[\]{}#&*!|>'"%@`]/.test(ch) || /: |\s#|\s$/.test(t) || t.includes('\n')) return JSON.stringify(t);
    return t;
  };
  const toYaml = (v, ind = 0) => {
    const pad = '  '.repeat(ind);
    if (Array.isArray(v)) return v.length ? v.map(x => (x !== null && typeof x === 'object') ? pad + '-\n' + toYaml(x, ind + 1) : pad + '- ' + (x === null ? 'null' : typeof x === 'string' ? yamlScalar(x) : String(x))).join('\n') : pad + '[]';
    if (v !== null && typeof v === 'object') { const ks = Object.keys(v); return ks.length ? ks.map(k => { const x = v[k]; return (x !== null && typeof x === 'object' && (Array.isArray(x) ? x.length : Object.keys(x).length)) ? pad + k + ':\n' + toYaml(x, ind + 1) : pad + k + ': ' + (x === null ? 'null' : Array.isArray(x) ? '[]' : typeof x === 'object' ? '{}' : typeof x === 'string' ? yamlScalar(x) : String(x)); }).join('\n') : pad + '{}'; }
    return pad + String(v);
  };
  const yamlParse = text => {
    const root = {}, stack = [[-1, root]];
    const scalar = v => { if (v === 'true') return true; if (v === 'false') return false; if (v === 'null' || v === '~') return null; if (v !== '' && !isNaN(Number(v))) return Number(v); if (v.length >= 2 && (v[0] === '"' || v[0] === "'") && v[v.length - 1] === v[0]) return v.slice(1, -1); return v; };
    for (const raw of text.split('\n')) {
      const line = raw.trim(); if (!line || line[0] === '#') continue;
      if (line[0] === '-') throw new Error('Lists are not supported by this small parser');
      const indent = raw.length - raw.trimStart().length, i = line.indexOf(':'); if (i < 0) throw new Error('Not key: value → ' + line);
      const key = line.slice(0, i).trim(), val = line.slice(i + 1).trim();
      while (stack[stack.length - 1][0] >= indent) stack.pop();
      const parent = stack[stack.length - 1][1];
      if (val === '') { const c = {}; parent[key] = c; stack.push([indent, c]); } else parent[key] = scalar(val);
    }
    return root;
  };
  const rgbToHsl = (r, g, b) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, s = 0; const l = (mx + mn) / 2; if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [Math.round(h), Math.round(s * 100), Math.round(l * 100)]; };
  const hslToRgb = (h, s, l) => { s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return [Math.round(255 * f(0)), Math.round(255 * f(8)), Math.round(255 * f(4))]; };
  const PORTS = [[20, 'FTP data'], [21, 'FTP'], [22, 'SSH / SFTP'], [23, 'Telnet (insecure)'], [25, 'SMTP'], [53, 'DNS'], [67, 'DHCP'], [80, 'HTTP'], [110, 'POP3'], [123, 'NTP'], [143, 'IMAP'], [161, 'SNMP'], [389, 'LDAP'], [443, 'HTTPS'], [465, 'SMTPS'], [587, 'SMTP submission'], [636, 'LDAPS'], [993, 'IMAPS'], [995, 'POP3S'], [1433, 'SQL Server'], [1521, 'Oracle DB'], [2049, 'NFS'], [2375, 'Docker API (unencrypted)'], [2379, 'etcd'], [3000, 'Dev servers (Node, Grafana)'], [3306, 'MySQL / MariaDB'], [3389, 'RDP'], [5432, 'PostgreSQL'], [5672, 'RabbitMQ (AMQP)'], [5900, 'VNC'], [6379, 'Redis'], [6443, 'Kubernetes API'], [8080, 'Alternative HTTP'], [8443, 'Alternative HTTPS'], [9090, 'Prometheus'], [9092, 'Kafka'], [9200, 'Elasticsearch'], [11211, 'Memcached'], [27017, 'MongoDB']];
  const dockerLint = text => {
    const f = []; const lines = text.replace(/\\\n/g, ' ').split('\n').map(l => l.trim()).filter(l => l && l[0] !== '#');
    let hasUser = false, hasHealth = false, n = 0;
    for (const l of lines) {
      n++; const sp = l.indexOf(' '), ins = (sp < 0 ? l : l.slice(0, sp)).toUpperCase(), arg = sp < 0 ? '' : l.slice(sp + 1);
      if (ins === 'FROM') { const img = arg.split(/\s+/)[0]; if (img !== 'scratch' && !img.startsWith('$') && (!img.includes(':') || img.endsWith(':latest')) && !img.includes('@sha256')) f.push('FROM ' + img + ': pin a version tag (avoid :latest) so builds are repeatable'); }
      if (ins === 'USER') hasUser = true;
      if (ins === 'HEALTHCHECK') hasHealth = true;
      if (ins === 'ADD' && !/^https?:|\.(tar|tgz|gz|xz)\b/.test(arg)) f.push('ADD: use COPY unless you need URL download or auto-extract');
      if (/apt-get install/.test(arg) && !/(^|\s)-y\b|--yes|-qq/.test(arg)) f.push('apt-get install needs -y (the build cannot answer prompts)');
      if (/apt-get install/.test(arg) && !/rm -rf \/var\/lib\/apt\/lists/.test(arg)) f.push('apt-get: clean /var/lib/apt/lists in the same RUN to keep the image small');
      if ((ins === 'ENV' || ins === 'ARG') && /(PASSWORD|SECRET|TOKEN|API_?KEY)/i.test(arg.split(/[=\s]/)[0])) f.push(ins + ' ' + arg.split(/[=\s]/)[0] + ': secrets in the image are readable by anyone who pulls it; use build secrets or runtime configuration');
      if (/(curl|wget)[^|]*\|\s*(ba)?sh/.test(arg)) f.push('Piping a download into a shell runs unverified code; download, verify a checksum, then run');
      if (ins === 'RUN' && /\bsudo\b/.test(arg)) f.push('sudo is not needed inside a Dockerfile');
    }
    if (!hasUser) f.push('No USER instruction: the container runs as root. Add a non-root user.');
    if (!hasHealth) f.push('(info) No HEALTHCHECK: orchestrators cannot tell when the app is unhealthy unless they use their own probes.');
    return f.length ? f : ['No problems found by these basic checks.'];
  };
  const k8sLint = text => {
    const f = [];
    for (const m of text.matchAll(/image:\s*["']?([^\s"']+)/g)) { const img = m[1]; if (!img.includes('@sha256') && (!/:[^/]+$/.test(img) || img.endsWith(':latest'))) f.push('image ' + img + ': pin a version tag or digest, not :latest'); }
    if (/kind:\s*(Deployment|StatefulSet|DaemonSet|Pod|Job|CronJob)/.test(text)) {
      if (!/resources:/.test(text)) f.push('No resources: set CPU/memory requests and limits');
      if (!/readinessProbe:/.test(text)) f.push('No readinessProbe: traffic may reach pods that are not ready');
      if (!/livenessProbe:/.test(text)) f.push('No livenessProbe: stuck containers are not restarted');
      if (!/securityContext:/.test(text)) f.push('No securityContext: consider runAsNonRoot, readOnlyRootFilesystem and dropping capabilities');
    }
    if (/privileged:\s*true/.test(text)) f.push('privileged: true gives the container nearly full host access');
    if (/hostNetwork:\s*true/.test(text)) f.push('hostNetwork: true bypasses pod network isolation');
    if (/allowPrivilegeEscalation:\s*true/.test(text)) f.push('allowPrivilegeEscalation: true; set it to false');
    if (/kind:\s*Secret/.test(text) && /\n\s+(password|token|key)\s*:\s*\S/i.test(text)) f.push('Secret values committed in a manifest are readable by anyone with repository access; use a secret manager or sealed secrets');
    return f.length ? f : ['No problems found by these basic checks.'];
  };
  const SQLKW = ['select', 'from', 'where', 'group by', 'order by', 'having', 'limit', 'offset', 'insert into', 'values', 'update', 'set', 'delete from', 'left join', 'right join', 'inner join', 'full join', 'join', 'on', 'and', 'or', 'not', 'in', 'is', 'null', 'as', 'distinct', 'union all', 'union', 'create table', 'alter table', 'drop table', 'between', 'like', 'case', 'when', 'then', 'else', 'end', 'asc', 'desc', 'count', 'sum', 'avg', 'min', 'max'];
  const BREAK = ['from', 'where', 'group by', 'order by', 'having', 'limit', 'offset', 'left join', 'right join', 'inner join', 'full join', 'join', 'union all', 'union', 'values', 'set'];
  const sqlFormat = sql => {
    const parts = sql.split(/('(?:[^']|'')*')/); // keep quoted strings untouched
    let out = parts.map((p, i) => { if (i % 2) return p; let s = p.replace(/\s+/g, ' '); for (const k of SQLKW.slice().sort((a, b) => b.length - a.length)) s = s.replace(new RegExp('\\b' + k.replace(' ', '\\s+') + '\\b', 'gi'), k.toUpperCase()); return s; }).join('');
    for (const k of BREAK) out = out.replace(new RegExp('\\s+(' + k.toUpperCase().replace(' ', '\\s+') + ')\\b', 'g'), '\n$1');
    return out.trim();
  };
  const toBase = s => { s = s.trim().replace(/_/g, ''); let n; if (/^0x/i.test(s)) n = BigInt(s); else if (/^0b/i.test(s)) n = BigInt(s); else if (/^0o/i.test(s)) n = BigInt(s); else if (/^[0-9]+$/.test(s)) n = BigInt(s); else throw new Error('Enter a number: 255, 0xFF, 0b1010 or 0o17'); return { Decimal: n.toString(10), Hex: '0x' + n.toString(16).toUpperCase(), Binary: '0b' + n.toString(2), Octal: '0o' + n.toString(8) }; };
  const unitConv = s => { const m = s.trim().match(/^([\d.]+)\s*(b|kb|mb|gb|tb|kib|mib|gib|tib)?$/i); if (!m) throw new Error('Enter a size such as 1536, 1.5 MB or 2 GiB'); const u = (m[2] || 'b').toLowerCase(), bin = u.endsWith('ib') || !u.endsWith('b') || u === 'b', pw = { b: 0, k: 1, m: 2, g: 3, t: 4 }[u[0]]; const bytes = +m[1] * (u.includes('i') ? 1024 : 1000) ** pw; const fmt = (b, base) => { const U = base === 1024 ? ['B', 'KiB', 'MiB', 'GiB', 'TiB'] : ['B', 'KB', 'MB', 'GB', 'TB']; let v = b, i = 0; while (v >= base && i < 4) { v /= base; i++; } return (Math.round(v * 100) / 100) + ' ' + U[i]; }; return { Bytes: String(Math.round(bytes)), 'Binary units (1024)': fmt(bytes, 1024), 'Decimal units (1000)': fmt(bytes, 1000), note: 'KB, MB… are taken as powers of 1000; KiB, MiB… as powers of 1024.' }; };
  const durTool = s => { s = s.trim(); const mult = { d: 86400, h: 3600, m: 60, s: 1 }; let total = 0; if (/^\d+$/.test(s)) total = +s; else { let num = ''; if (!s) throw new Error('Enter seconds or a duration like 1h30m15s'); for (const ch of s) { if (/\d/.test(ch)) num += ch; else if (mult[ch] && num) { total += +num * mult[ch]; num = ''; } else throw new Error('Use digits followed by d, h, m or s'); } if (num) throw new Error('Every number needs a unit'); } const d = Math.floor(total / 86400), h = Math.floor(total % 86400 / 3600), m = Math.floor(total % 3600 / 60), sec = total % 60; return { Seconds: total, Readable: [d && d + 'd', h && h + 'h', m && m + 'm', (sec || !total) && sec + 's'].filter(Boolean).join(' '), Minutes: +(total / 60).toFixed(2), Hours: +(total / 3600).toFixed(3) }; };
  return [
    ['Case converter', 'Text', v => { const w = words(v); if (!w.length) throw new Error('Type some words'); return { camelCase: w[0] + w.slice(1).map(cap).join(''), PascalCase: w.map(cap).join(''), snake_case: w.join('_'), 'kebab-case': w.join('-'), CONSTANT_CASE: w.join('_').toUpperCase(), 'Title Case': w.map(cap).join(' ') }; }],
    ['Slugify', 'Text', v => ({ Slug: words(v.normalize('NFKD').replace(/[̀-ͯ]/g, '')).join('-') })],
    ['Text statistics', 'Text', v => { const w = v.trim() ? v.trim().split(/\s+/) : []; return { Characters: v.length, Bytes: enc.encode(v).length, Words: w.length, Lines: v ? v.split('\n').length : 0, 'Unique words': new Set(w.map(x => x.toLowerCase())).size }; }],
    ['Sort and dedupe lines', 'Text', v => { const L = v.split('\n'); return { Sorted: L.slice().sort().join('\n'), 'Sorted, unique': [...new Set(L)].sort().join('\n'), Reversed: L.slice().reverse().join('\n') }; }],
    ['HTML entities', 'Text', v => { const t = document.createElement('textarea'); t.innerHTML = v; return { Encoded: v.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])), Decoded: t.value }; }],
    ['JSON string escape', 'Text', v => { let un = '(not a JSON string)'; try { const p = JSON.parse(v.trim()); if (typeof p === 'string') un = p; } catch { } return { Escaped: JSON.stringify(v), Unescaped: un }; }],
    ['Number bases', 'Number', toBase],
    ['Size units (bytes, KB, MiB…)', 'Number', unitConv],
    ['Duration (1h30m ⇄ seconds)', 'Time', durTool],
    ['HMAC-SHA256 (key, then message)', 'Security', async v => { const i = v.indexOf('\n'); if (i < 0) throw new Error('First line: key. Next lines: message'); const k = await crypto.subtle.importKey('raw', enc.encode(v.slice(0, i)), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']); const sig = new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(v.slice(i + 1)))); return { Hex: hex(sig), Base64: b64(sig) }; }],
    ['Regex tester (/pattern/flags, then text)', 'Text', v => { const i = v.indexOf('\n'); if (i < 0) throw new Error('First line: /pattern/flags (or just the pattern). Next lines: the text to test'); const head = v.slice(0, i).trim(), m = head.match(/^\/(.*)\/([a-z]*)$/s), src = m ? m[1] : head, fl = (m ? m[2] : '').replace('g', '') + 'g', text = v.slice(i + 1); if (text.length > 20000) throw new Error('Keep the test text under 20,000 characters (some patterns are very slow)'); const re = new RegExp(src, fl), out = []; let c = 0; for (const x of text.matchAll(re)) { if (++c > 50) break; out.push('#' + c + ' at ' + x.index + ': ' + JSON.stringify(x[0]) + (x.length > 1 ? '  groups: ' + JSON.stringify(x.slice(1)) : '')); } return { Matches: c ? out.join('\n') : 'No matches', Pattern: '/' + src + '/' + fl }; }],
    ['JSON → CSV', 'Data', v => { const a = JSON.parse(v); if (!Array.isArray(a)) throw new Error('Give a JSON array of objects'); const ks = [...new Set(a.flatMap(o => Object.keys(o)))]; return { CSV: [ks.map(csvCell).join(','), ...a.map(o => ks.map(k => csvCell(o[k])).join(','))].join('\n') }; }],
    ['CSV → JSON', 'Data', v => { const r = csvParse(v); if (r.length < 2) throw new Error('Needs a header row and at least one data row'); const h = r[0]; return { JSON: JSON.stringify(r.slice(1).map(row => Object.fromEntries(h.map((k, i) => [k, row[i] ?? '']))), null, 2) }; }],
    ['YAML (simple) → JSON', 'Data', v => ({ JSON: JSON.stringify(yamlParse(v), null, 2) })],
    ['JSON → YAML', 'Data', v => ({ YAML: toYaml(JSON.parse(v)) })],
    ['Color converter', 'Design', v => { v = v.trim().toLowerCase(); let r, g, b, m; if ((m = v.match(/^#?([0-9a-f]{3})$/))) [r, g, b] = [...m[1]].map(x => parseInt(x + x, 16)); else if ((m = v.match(/^#?([0-9a-f]{6})$/))) [r, g, b] = [0, 2, 4].map(i => parseInt(m[1].slice(i, i + 2), 16)); else if ((m = v.match(/^rgb\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)\s*\)$/))) [r, g, b] = m.slice(1).map(Number); else if ((m = v.match(/^hsl\(\s*(\d+)[ ,]+(\d+)%?[ ,]+(\d+)%?\s*\)$/))) [r, g, b] = hslToRgb(+m[1], +m[2], +m[3]); else throw new Error('Use #1a2b3c, rgb(26, 43, 60) or hsl(210, 40%, 17%)'); const [h, s, l] = rgbToHsl(r, g, b), lum = [r, g, b].map(x => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }), L = .2126 * lum[0] + .7152 * lum[1] + .0722 * lum[2], cw = 1.05 / (L + .05), cb = (L + .05) / .05; return { Hex: '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join(''), RGB: `rgb(${r}, ${g}, ${b})`, HSL: `hsl(${h}, ${s}%, ${l}%)`, 'Contrast with white': cw.toFixed(2) + ':1 ' + (cw >= 4.5 ? '(passes AA for body text)' : '(fails AA for body text)'), 'Contrast with black': cb.toFixed(2) + ':1 ' + (cb >= 4.5 ? '(passes AA)' : '(fails AA)') }; }],
    ['Common ports', 'Network', v => { const q = v.trim().toLowerCase(); const hit = PORTS.filter(p => !q || String(p[0]) === q || p[1].toLowerCase().includes(q)); return hit.length ? Object.fromEntries(hit.map(p => [String(p[0]), p[1]])) : { Result: 'Not in this short list' }; }],
    ['Dockerfile lint', 'Config', v => ({ Findings: dockerLint(v).map((x, i) => (i + 1) + '. ' + x).join('\n') })],
    ['Kubernetes manifest lint', 'Config', v => ({ Findings: k8sLint(v).map((x, i) => (i + 1) + '. ' + x).join('\n') })],
    ['SQL formatter (basic)', 'Data', v => ({ SQL: sqlFormat(v) })]
  ];
};
