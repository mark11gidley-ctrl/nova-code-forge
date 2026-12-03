// Concept quizzes, part 13 (Nova Code Forge 19.3): web testing, incident response, cryptography, secure coding, SOC, bug bounty, plus extras. Same format as quizzes12.js.
(() => {
  const Q = (id, title, intro, qs) => LESSONS.push({ id: 'quiz-' + id, track: 'Concept Quizzes', title, guide: true, quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: `<p>${intro}</p><p class="info">Answer every question, then press <b>Check answers</b>. Get them all right to complete the quiz.</p>` });
  Q('webtest-lab', 'Quiz: Web app testing in a lab', 'Labs, proxies, access control and reporting.', [
    ['Safest place to practise web attacks?', ['A stranger’s site', 'Your own local lab or an invited platform', 'A bank', 'A government site'], 1, 'Only systems you own or that invite testing.'],
    ['IDOR is mainly fixed by…', ['Server-side ownership checks', 'Hiding the URL', 'Longer IDs only', 'A faster server'], 0, 'Authorise every object access on the server.'],
    ['Which cookie flag blocks script access?', ['HttpOnly', 'Path', 'Domain', 'Expires'], 0, 'HttpOnly hides it from JavaScript.'],
    ['A report’s “steps to reproduce” are for…', ['The owner to confirm the bug', 'Decoration', 'The attacker', 'Legal threats'], 0, 'They make the bug verifiable.'],
    ['Harmless proof of XSS in a lab?', ['A marker or alert on your own page', 'Stealing real sessions', 'Deleting data', 'Mass mailing'], 0, 'Prove it without harm.']]);
  Q('ir-practice', 'Quiz: Incident response in practice', 'Lifecycle, evidence, containment and review.', [
    ['Which is collected first (most volatile)?', ['Disk image', 'Memory', 'Backup tape', 'Archive'], 1, 'RAM is lost at power-off.'],
    ['Why hash an evidence image?', ['Prove it has not changed', 'Shrink it', 'Encrypt it', 'Hide it'], 0, 'Matching hash = integrity.'],
    ['After containing a breach, passwords to reset are…', ['Those the attacker could have seen', 'None', 'Only the guest’s', 'Only admins’'], 0, 'Assume exposure.'],
    ['A blameless post-incident review aims to…', ['Improve processes', 'Punish', 'Hide', 'Delay'], 0, 'People report early when not blamed.'],
    ['Time to detect and time to contain are…', ['Response metrics', 'Colours', 'Fonts', 'Brands'], 0, 'They show how fast you act.']]);
  Q('crypto-practice', 'Quiz: Cryptography in practice', 'Modes, hashing, signatures, TLS and keys.', [
    ['Which mode leaks patterns?', ['ECB', 'GCM', 'CCM', 'ChaCha20-Poly1305'], 0, 'ECB encrypts equal blocks identically.'],
    ['Best password storage?', ['Argon2id with salt', 'MD5', 'Plain text', 'Base64'], 0, 'Slow, salted, memory-hard.'],
    ['A signature is created with…', ['The private key', 'The public key', 'A salt', 'A nonce'], 0, 'Only the key owner can sign.'],
    ['Forward secrecy protects…', ['Past sessions if a long-term key later leaks', 'Nothing', 'Only email', 'Only disks'], 0, 'Ephemeral session keys.'],
    ['Never reuse which value with the same key in GCM?', ['Nonce', 'Plaintext', 'Filename', 'Port'], 0, 'Nonce reuse can break confidentiality and authenticity.'],
    ['Where should keys be stored?', ['Secrets manager / HSM', 'Source code', 'Chat', 'README'], 0, 'Controlled, audited storage.']]);
  Q('secure-code', 'Quiz: Secure coding', 'Validation, authorisation, secrets and dependencies.', [
    ['Safer validation approach?', ['Allow-list', 'Block-list', 'None', 'Client-only'], 0, 'Define what is valid.'],
    ['Best SQL defence?', ['Parameterised queries', 'Escaping by hand', 'Hiding errors', 'Short names'], 0, 'Separate data from code.'],
    ['A secret was committed. Do…', ['Rotate it', 'Ignore it', 'Rename it', 'Hide the repo'], 0, 'Treat it as exposed.'],
    ['Fail securely means…', ['Errors deny access', 'Errors allow all', 'Errors are secret', 'Errors reboot'], 0, 'Defaults must be safe.'],
    ['Typosquatting targets…', ['Package names', 'Keyboards', 'Monitors', 'Routers'], 0, 'Look-alike package names.'],
    ['Authorisation must be checked…', ['On the server every request', 'Once', 'In CSS', 'In the logo'], 0, 'UI hiding is not security.']]);
  Q('soc-basics', 'Quiz: SOC fundamentals', 'SIEM, triage, ATT&CK and detections.', [
    ['SIEM stands for…', ['Security information and event management', 'Simple internet email', 'Safe IP engine', 'None'], 0, 'It collects and correlates security data.'],
    ['A false positive is…', ['An alert for harmless activity', 'A missed attack', 'A fast scan', 'A patch'], 0, 'The rule fired wrongly.'],
    ['ATT&CK tactics describe…', ['Attacker goals', 'File sizes', 'Fonts', 'Cables'], 0, 'Tactics = why; techniques = how.'],
    ['Alert fatigue is reduced by…', ['Tuning noisy rules', 'Ignoring alerts', 'More alerts', 'Fewer logs'], 0, 'Tune and remove noise.'],
    ['Sigma rules are for…', ['Log detections', 'Photos', 'Passwords', 'Music'], 0, 'A portable rule format for logs.']]);
  Q('bounty-ethics', 'Quiz: Bug bounty and disclosure', 'Law, scope, reports and coordinated disclosure.', [
    ['Permission to test comes from…', ['The programme policy / written authorisation', 'Good intentions', 'A guess', 'Luck'], 0, 'Written scope defines legality.'],
    ['Typical out-of-scope item…', ['Denial-of-service tests', 'The listed app', 'The listed API', 'The listed domain'], 0, 'DoS is nearly always banned.'],
    ['security.txt is found at…', ['/.well-known/security.txt', '/robots.png', '/index.exe', '/admin'], 0, 'A standard contact location.'],
    ['After proving impact you should…', ['Stop and report', 'Take all data', 'Post publicly', 'Sell'], 0, 'Minimal harm.'],
    ['CVE is…', ['A public vulnerability identifier', 'A language', 'A tool brand', 'A fine'], 0, 'It names a specific flaw.']]);
  Q('cvss-risk', 'Quiz: Scoring and risk', 'CVSS, risk matrices and prioritisation.', [
    ['CVSS 9.0–10.0 is rated…', ['Critical', 'Low', 'Medium', 'None'], 0, 'Critical band.'],
    ['Risk is often…', ['Likelihood × impact', 'Colour × size', 'Age × speed', 'Name × port'], 0, 'The classic matrix.'],
    ['A scope change (S:C) in CVSS means…', ['Impact crosses a security boundary', 'A new cable', 'A different font', 'Nothing'], 0, 'It raises the score.'],
    ['Fix first…', ['High impact, easily exploited findings', 'The prettiest', 'The oldest', 'Random'], 0, 'Prioritise by risk.'],
    ['An SLA for critical fixes is typically…', ['Days, not months', 'Years', 'Never', 'Decades'], 0, 'Critical issues are fixed fast.']]);
  Q('log-analysis', 'Quiz: Reading logs like a defender', 'Patterns that point to attacks.', [
    ['Many FAILs then an OK from one IP suggests…', ['A guessed password', 'A reboot', 'A printer', 'A cable fault'], 0, 'Possible brute-force success.'],
    ['"../" in a request path is…', ['Path traversal probing', 'A smiley', 'A comment', 'Normal'], 0, 'Attempt to leave the web root.'],
    ['Why sync clocks across systems?', ['Order events correctly', 'Look nice', 'Save power', 'No reason'], 0, 'Timelines need a common time base.'],
    ['Rare values in logs can be…', ['Interesting outliers', 'Always errors', 'Always safe', 'Ignored'], 0, 'Long-tail analysis finds oddities.'],
    ['Logs should be…', ['Forwarded off the host', 'Kept only locally', 'Deleted daily', 'Printed'], 0, 'Attackers delete local logs.']]);
  Q('recon-scope', 'Quiz: Recon, scope and scanning', 'Staying in scope and reading scan results.', [
    ['Before scanning anything you check…', ['The written scope', 'The weather', 'Your mood', 'The date only'], 0, 'Only in-scope targets.'],
    ['A /24 network has how many addresses?', ['256', '24', '65536', '1024'], 0, '2^8.'],
    ['An open port 23 usually indicates…', ['Telnet (unencrypted)', 'HTTPS', 'DNS', 'SSH'], 0, 'Telnet should not be exposed.'],
    ['A banner leaks…', ['Software and version', 'Passwords', 'Disks', 'Nothing'], 0, 'Attackers match versions to known bugs.'],
    ['Passive recon means…', ['Using public data without touching the target', 'Heavy scanning', 'Phishing', 'Brute force'], 0, 'No direct interaction.']]);
  Q('web-hardening', 'Quiz: Web hardening', 'Headers, cookies and TLS.', [
    ['CSP mainly helps against…', ['XSS', 'Disk failure', 'Slow DNS', 'Spam'], 0, 'It limits script sources.'],
    ['HSTS makes browsers…', ['Use HTTPS only for the site', 'Cache images', 'Block ads', 'Skip cookies'], 0, 'Prevents downgrade.'],
    ['SameSite cookies reduce…', ['CSRF', 'Latency', 'Storage', 'Fonts'], 0, 'Cross-site requests lose cookies.'],
    ['CORS should allow…', ['Specific trusted origins', 'Everything with credentials', 'null', 'Any'], 0, 'Allow-list.'],
    ['Disabling certificate checks is…', ['A vulnerability', 'A feature', 'Required', 'Faster and safe'], 0, 'It enables man-in-the-middle.']]);
  Q('forensics-files', 'Quiz: File and malware analysis concepts', 'Magic numbers, hashes and indicators.', [
    ['PNG files start with…', ['89 50 4E 47', '4D 5A', '25 50 44 46', '50 4B'], 0, 'PNG magic bytes.'],
    ['MZ (4D 5A) marks…', ['Windows executables', 'PDF', 'ZIP', 'JPEG'], 0, 'DOS/PE headers.'],
    ['Defanging a URL means…', ['Making it unclickable for safe sharing', 'Attacking it', 'Shortening it', 'Encrypting it'], 0, 'hxxp and [.] notation.'],
    ['SHA-256 hashes are how long in hex?', ['64 characters', '32', '40', '128'], 0, '256 bits = 64 hex digits.'],
    ['An IOC is…', ['Evidence of compromise like an IP or hash', 'A cable type', 'A font', 'A patch'], 0, 'Indicator of compromise.']]);
  Q('auth-defense', 'Quiz: Authentication defence', 'Passwords, MFA and sessions.', [
    ['Best second factor?', ['Hardware key / authenticator app', 'SMS only', 'Security question', 'Nothing'], 0, 'Phishing-resistant factors are strongest.'],
    ['Rate limiting protects against…', ['Online guessing', 'Disk full', 'Overheating', 'Typos'], 0, 'It slows brute force.'],
    ['Session IDs should be…', ['Long and random', 'Sequential', 'Your name', 'Short'], 0, 'Guessing must be infeasible.'],
    ['Password length vs complexity rules…', ['Length matters most', 'Symbols matter most', 'Neither', 'Both irrelevant'], 0, 'Long passphrases beat short complex ones.'],
    ['Password managers help by…', ['Unique strong passwords per site', 'Sharing passwords', 'Weakening them', 'Nothing'], 0, 'Unique passwords limit damage from breaches.']]);
  Q('cloud-config', 'Quiz: Cloud configuration basics', 'Misconfiguration and least privilege.', [
    ['Public storage buckets are…', ['A common leak source', 'Always safe', 'Required', 'Encrypted by magic'], 0, 'Check access settings.'],
    ['Least privilege means…', ['Only needed permissions', 'Admin for all', 'No logins', 'Shared accounts'], 0, 'Limit blast radius.'],
    ['Cloud audit logs should be…', ['Enabled and monitored', 'Disabled', 'Public', 'Deleted'], 0, 'They show who did what.'],
    ['Access keys in code are…', ['A leak risk', 'Best practice', 'Required', 'Harmless'], 0, 'Use roles and secrets managers.'],
    ['Shared responsibility means…', ['Provider secures the cloud, you secure what you put in it', 'Provider does everything', 'You do nothing', 'Nobody'], 0, 'Both sides have duties.']]);
})();
