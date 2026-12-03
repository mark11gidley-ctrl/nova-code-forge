// Security and account guides (Nova Code Forge 19.3). Loaded after guides15.js.
window.GUIDES.push(
{ id: 'accounts-profiles', cat: 'Learning', title: 'Profiles & sync: how accounts work', html: `
<p>Nova Code Forge accounts are <b>local profiles</b>: each learner on a device gets their own lesson progress, XP, streaks, reviews and saved lesson code. Open <b>F1 → Account: Profiles &amp; Sync…</b> or the profile button at the top of the lesson list.</p>
<ul><li><b>Switch</b> saves the current profile and reloads with the other one.</li><li><b>PIN</b> (optional, 4+ characters) keeps casual users out of a profile on this device. It is a convenience lock, <b>not encryption</b> — anyone with access to the computer’s files can still read the data.</li><li><b>Export / Import</b> moves a profile as a <code>.json</code> file (backup, or another computer).</li><li>Settings, themes and your project files are shared by all profiles.</li></ul>
<h3>Sync to your own server</h3><p>Optional. Run <code>node scripts/sync-server.mjs</code> on a machine you control (set <code>TOKEN</code>, serve over HTTPS), enter its URL and token, then <b>Push</b> or <b>Pull</b> the active profile. Nothing is ever sent anywhere unless you press those buttons, and only to the address you typed. Pull replaces the profile on this device after you confirm.</p>` },
{ id: 'cvss-guide', cat: 'Cybersecurity', title: 'CVSS v3.1 scoring, step by step', html: `
<p>CVSS turns a vulnerability description into a 0–10 score. The <b>base</b> vector has eight parts:</p>
<table><tr><th>Metric</th><th>Values</th></tr><tr><td>AV attack vector</td><td>N network · A adjacent · L local · P physical</td></tr><tr><td>AC complexity</td><td>L low · H high</td></tr><tr><td>PR privileges required</td><td>N none · L low · H high</td></tr><tr><td>UI user interaction</td><td>N none · R required</td></tr><tr><td>S scope</td><td>U unchanged · C changed</td></tr><tr><td>C / I / A impact</td><td>H high · L low · N none</td></tr></table>
<pre>AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H  → 9.8 Critical
AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:L/A:N  → 6.1 Medium (classic reflected XSS)</pre>
<p>Ratings: 0 None · 0.1–3.9 Low · 4.0–6.9 Medium · 7.0–8.9 High · 9.0–10 Critical. Use the score <b>and</b> real context (is the asset exposed? is there a fix?) to prioritise. The <b>Risk &amp; Reporting</b> practice track has you implement the formula.</p>` },
{ id: 'log-forensics-patterns', cat: 'Cybersecurity', title: 'Log patterns that point to attacks', html: `
<ul><li><b>Many failures from one address, then a success</b> — password guessing that worked.</li><li><b>One account, many source addresses</b> — password spraying or credential stuffing.</li><li><b>Requests with <code>../</code>, <code>%2e%2e</code>, <code>/etc/passwd</code>, <code>union select</code></b> — probing for path traversal and injection.</li><li><b>Sudden large transfers</b> from one host — possible data exfiltration.</li><li><b>Logins at odd hours or odd places</b> — compare with the user’s normal.</li><li><b>Rare values</b> (unusual process or user agent) — long-tail analysis.</li><li><b>Gaps in logs</b> — an attacker may have cleared them, or a sensor broke.</li></ul>
<p>Method: normalise times to UTC, group by user/host/address, count, then read the surrounding lines. The <b>Log Forensics</b> practice track builds these checks.</p>` },
{ id: 'web-hardening-checklist', cat: 'Cybersecurity', title: 'Web app hardening checklist', html: `
<ul><li><b>HTTPS everywhere</b> + HSTS; renew certificates automatically.</li><li><b>Cookies:</b> <code>Secure; HttpOnly; SameSite=Lax</code> (or Strict).</li><li><b>Headers:</b> Content-Security-Policy, X-Content-Type-Options: nosniff, Referrer-Policy, frame-ancestors / X-Frame-Options.</li><li><b>Input:</b> allow-list validation on the server; parameterised queries; output encoding.</li><li><b>Auth:</b> Argon2id/bcrypt, MFA, rate limiting, generic login errors, short-lived single-use reset links.</li><li><b>Access control:</b> check role AND ownership on every request.</li><li><b>CORS:</b> exact origins only.</li><li><b>Redirects:</b> local paths only.</li><li><b>Errors:</b> generic to users, detailed in logs; debug off.</li><li><b>Secrets:</b> never in code; rotate; scan commits.</li><li><b>Dependencies:</b> lock files, audits, updates.</li></ul>` },
{ id: 'crypto-dos-donts', cat: 'Cybersecurity', title: 'Cryptography do’s and don’ts', html: `
<table><tr><th>Do</th><th>Don’t</th></tr>
<tr><td>Use a vetted library and its high-level API</td><td>Invent your own cipher or protocol</td></tr>
<tr><td>AES-GCM or ChaCha20-Poly1305 with a unique nonce</td><td>ECB mode, or reuse a nonce</td></tr>
<tr><td>Argon2id / bcrypt / scrypt for passwords</td><td>MD5, SHA-1 or plain SHA-256 for passwords</td></tr>
<tr><td>HMAC to authenticate messages</td><td><code>hash(key + message)</code></td></tr>
<tr><td>OS secure random for keys, tokens, nonces</td><td><code>Math.random()</code> or the clock</td></tr>
<tr><td>TLS 1.2+/1.3 with certificate verification</td><td>Disable verification “just for testing”</td></tr>
<tr><td>Keys in a secrets manager/HSM, rotated</td><td>Keys in source code or chat</td></tr></table>` },
{ id: 'ethical-hacking-rules', cat: 'Cybersecurity', title: 'Rules of engagement: the ethical hacker’s checklist', html: `
<ol><li><b>Written permission</b> from someone who may give it. No permission, no test.</li><li><b>Scope</b> in writing: hosts, addresses, apps, dates, hours, allowed methods, banned actions. Check every target against it first.</li><li><b>Emergency contact</b> on both sides; a way to stop immediately.</li><li><b>Minimal harm:</b> no denial of service, no destroying or keeping real data, no pivoting outside scope.</li><li><b>Protect data</b> you see: redact, store securely, delete when agreed.</li><li><b>Report</b> clearly, with reproducible steps, impact and fixes; retest after fixes.</li><li><b>Disclose</b> responsibly; never sell or leak findings.</li><li>If something goes wrong (outage, unexpected data), <b>stop and tell the client</b> at once.</li></ol>` },
{ id: 'soc-playbook-starter', cat: 'Cybersecurity', title: 'SOC playbook starter: suspicious login alert', html: `
<ol><li><b>Scope the alert:</b> user, source IP, time, application, success or failure.</li><li><b>Is it normal?</b> Compare with the user’s usual places, devices and hours; check travel or VPN.</li><li><b>Enrich:</b> reputation of the IP, recent password reset, new MFA device, other alerts for the same user/host.</li><li><b>Decide:</b> benign (note why), suspicious (contact the user through a trusted channel), or confirmed (go to containment).</li><li><b>Contain:</b> revoke sessions and tokens, reset the password, require MFA re-enrolment, block the IP if justified.</li><li><b>Hunt:</b> look for the same IP or technique on other accounts; check mailbox rules and OAuth app grants.</li><li><b>Document</b> evidence, decisions and times in the ticket; tune the rule if it was noisy.</li></ol>` },
{ id: 'incident-comms-template', cat: 'Cybersecurity', title: 'Incident update template', html: `
<pre><b>Status:</b> Investigating | Contained | Recovering | Resolved
<b>What happened (known facts):</b>
<b>What we do not know yet:</b>
<b>Impact:</b> systems, data, people affected
<b>What we have done:</b>
<b>What we are doing next (owner, time):</b>
<b>What you need to do:</b>
<b>Next update at:</b></pre>
<p>Keep it short, factual and regular. Separate facts from guesses, never blame individuals in public updates, and agree beforehand who may speak to customers, regulators and the press.</p>` },
);
