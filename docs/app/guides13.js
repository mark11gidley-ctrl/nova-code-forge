// Cybersecurity guides, part 2 (Nova Code Forge 19.0). Defensive and legal-practice focused. Same shape as guides12.js.
window.GUIDES.push(
{ id: 'sec-common-ports', cat: 'Cybersecurity', title: 'Cheat sheet: common ports and what they mean', html: `
<p>A port number suggests a service; it does not prove it. Defenders use this list to spot things that should not be open.</p>
<table><tr><th>Port</th><th>Service</th><th>Security note</th></tr>
<tr><td>20/21</td><td>FTP</td><td>Plain text. Use SFTP or FTPS.</td></tr>
<tr><td>22</td><td>SSH</td><td>Use keys, disable password login, limit who can reach it.</td></tr>
<tr><td>23</td><td>Telnet</td><td>Plain text: replace with SSH.</td></tr>
<tr><td>25 / 465 / 587</td><td>SMTP</td><td>Mail; require authentication and TLS.</td></tr>
<tr><td>53</td><td>DNS</td><td>UDP and TCP; watch for odd queries.</td></tr>
<tr><td>67/68</td><td>DHCP</td><td>Hands out addresses; rogue servers are a risk.</td></tr>
<tr><td>80 / 443</td><td>HTTP / HTTPS</td><td>Redirect 80 to 443.</td></tr>
<tr><td>110 / 143 / 993 / 995</td><td>POP3 / IMAP</td><td>Prefer the TLS ports 993 and 995.</td></tr>
<tr><td>123</td><td>NTP</td><td>Keep clocks right; do not expose openly.</td></tr>
<tr><td>135 / 139 / 445</td><td>Windows RPC / SMB</td><td>Never expose to the internet.</td></tr>
<tr><td>389 / 636</td><td>LDAP / LDAPS</td><td>Directory; use 636.</td></tr>
<tr><td>1433 / 3306 / 5432</td><td>SQL Server / MySQL / PostgreSQL</td><td>Databases should not be internet-facing.</td></tr>
<tr><td>3389</td><td>RDP</td><td>A top ransomware entry point: use a VPN and MFA.</td></tr>
<tr><td>5900</td><td>VNC</td><td>Remote desktop; often weak or unauthenticated.</td></tr>
<tr><td>6379 / 27017 / 9200</td><td>Redis / MongoDB / Elasticsearch</td><td>Frequent accidental exposure; require authentication.</td></tr></table>
<p class="info">Only scan networks you own or have written permission to test.</p>` },
{ id: 'sec-linux-commands', cat: 'Cybersecurity', title: 'Cheat sheet: Linux commands for defenders', html: `
<h3>Look around</h3><ul><li><code>whoami</code>, <code>id</code>, <code>last</code>, <code>w</code>: who is here and who logged in</li><li><code>ps aux</code>, <code>top</code>: running processes</li><li><code>ss -tulpn</code>: listening ports and the programs behind them</li><li><code>systemctl list-units --type=service</code>: services</li><li><code>crontab -l</code>, <code>ls /etc/cron*</code>: scheduled jobs (a common persistence spot)</li></ul>
<h3>Find things</h3><ul><li><code>find / -perm -4000 -type f 2>/dev/null</code>: SUID programs to review</li><li><code>find /home -mtime -1</code>: files changed in the last day</li><li><code>grep -ri "password" /etc 2>/dev/null</code>: risky text in config</li></ul>
<h3>Logs</h3><ul><li><code>journalctl -u ssh --since "1 hour ago"</code></li><li><code>grep "Failed password" /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -rn | head</code>: top guessing sources</li></ul>
<h3>Integrity</h3><ul><li><code>sha256sum file</code> and <code>sha256sum -c list.txt</code></li><li><code>stat file</code>, <code>ls -l</code>: owner, mode, times</li></ul>
<p class="info">Practise in a VM you own. Never run commands from the internet that you do not understand.</p>` },
{ id: 'sec-wireshark-filters', cat: 'Cybersecurity', title: 'Cheat sheet: reading traffic in Wireshark', html: `
<p>Capture only on networks you own or are allowed to monitor. Capture files can contain passwords and private data: store them carefully.</p>
<h3>Display filters</h3><ul><li><code>ip.addr == 10.0.0.5</code>: traffic to or from a host</li><li><code>tcp.port == 443</code> or <code>udp.port == 53</code></li><li><code>dns</code>, <code>http</code>, <code>tls.handshake</code></li><li><code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code>: new connection attempts (a burst can be a scan)</li><li><code>http.request.method == "POST"</code></li><li><code>frame contains "password"</code>: shows why plain-text protocols are dangerous</li></ul>
<h3>What to look for</h3><ul><li>Many SYNs to many ports from one host: scanning</li><li>Regular small connections to one address: beaconing</li><li>Long, random-looking DNS names: possible tunnelling</li><li>Large outbound transfers at odd hours</li><li>Plain-text logins (FTP, Telnet, HTTP): fix by encrypting</li></ul>
<p>Use <b>Follow TCP Stream</b> to read a whole conversation, and <b>Statistics → Conversations</b> to see who talks the most.</p>` },
{ id: 'sec-ctf-categories', cat: 'Cybersecurity', title: 'CTF guide: categories and how to start', html: `
<p>A <b>Capture The Flag</b> is a legal game: you solve challenges on purpose-built targets and submit a “flag” (a secret string).</p>
<h3>Common categories</h3><ul><li><b>Web:</b> find flaws in a practice web app (inputs, cookies, access control)</li><li><b>Crypto:</b> break or reason about weak ciphers and bad key use</li><li><b>Forensics:</b> files, images, packet captures, memory images</li><li><b>Reverse engineering:</b> work out what a program does</li><li><b>Pwn (binary exploitation):</b> memory bugs in practice programs</li><li><b>OSINT:</b> research from public sources, in the game’s scope</li><li><b>Misc:</b> puzzles, scripting, logic</li></ul>
<h3>Where to begin</h3><ul><li><b>picoCTF</b> (made for beginners, always open)</li><li><b>OverTheWire Bandit</b> (learn the Linux shell by playing)</li><li><b>TryHackMe</b> and <b>Hack The Box</b> (guided labs and rooms)</li><li><b>OWASP Juice Shop</b> and <b>DVWA</b> (run them yourself)</li></ul>
<h3>Habits that help</h3><ul><li>Keep notes: what you tried and why</li><li>Learn to script small tools (Python, shell)</li><li>Read write-ups <i>after</i> you have tried</li><li>Follow each event’s rules and never attack the platform itself</li></ul>` },
{ id: 'sec-pentest-report', cat: 'Cybersecurity', title: 'Template: a penetration-test report', html: `
<p>The report is the product. A clear one gets problems fixed.</p>
<h3>Structure</h3><ol><li><b>Executive summary</b>: one page, no jargon. What was tested, the overall risk, the top three actions.</li><li><b>Scope and method</b>: systems, dates, rules of engagement, what was <i>not</i> tested.</li><li><b>Findings</b> (one section each, most severe first).</li><li><b>Positive observations</b>: what was done well.</li><li><b>Appendix</b>: tools, raw evidence, glossary.</li></ol>
<h3>One finding</h3><ul><li><b>Title</b> and <b>severity</b> (impact × likelihood, with the reason)</li><li><b>Affected</b>: where exactly</li><li><b>Description</b>: what is wrong and why it matters</li><li><b>Steps to reproduce</b>: so the team can see it themselves</li><li><b>Evidence</b>: screenshots or output (with secrets removed)</li><li><b>Fix</b>: specific and testable</li><li><b>References</b>: CWE, OWASP, vendor advice</li></ul>
<p class="info">Write for the person who has to fix it, and keep the tone factual and respectful.</p>` },
{ id: 'sec-mitre-attack', cat: 'Cybersecurity', title: 'MITRE ATT&CK: a plain-English tour', html: `
<p>ATT&amp;CK is a public knowledge base of how real attackers behave. It organises behaviour into <b>tactics</b> (the goal) and <b>techniques</b> (the method).</p>
<table><tr><th>Tactic</th><th>Goal</th><th>Defender thought</th></tr>
<tr><td>Initial Access</td><td>Get in</td><td>Phishing, exposed services, stolen accounts: MFA, patching, email filtering</td></tr>
<tr><td>Execution</td><td>Run code</td><td>Application control, script logging</td></tr>
<tr><td>Persistence</td><td>Stay in</td><td>Watch startup items, services, scheduled tasks</td></tr>
<tr><td>Privilege Escalation</td><td>Get more rights</td><td>Least privilege, patching</td></tr>
<tr><td>Defence Evasion</td><td>Avoid detection</td><td>Tamper protection, log forwarding</td></tr>
<tr><td>Credential Access</td><td>Steal logins</td><td>MFA, credential guard, unique passwords</td></tr>
<tr><td>Discovery</td><td>Learn the network</td><td>Alert on unusual enumeration</td></tr>
<tr><td>Lateral Movement</td><td>Spread</td><td>Segmentation, restrict admin protocols</td></tr>
<tr><td>Collection / Exfiltration</td><td>Gather and steal data</td><td>Data-loss monitoring, egress limits</td></tr>
<tr><td>Impact</td><td>Damage</td><td>Offline backups, recovery drills</td></tr></table>
<p>Use it to ask: <i>“For each stage, would we notice?”</i> Gaps in the answer are your roadmap.</p>` },
{ id: 'sec-glossary', cat: 'Cybersecurity', title: 'Security glossary (A to Z)', html: `
<dl>
<dt>Attack surface</dt><dd>Everything an attacker could try to reach: ports, pages, accounts, people.</dd>
<dt>Authentication / Authorisation</dt><dd>Proving who you are / deciding what you may do.</dd>
<dt>Botnet</dt><dd>A network of hijacked devices controlled by an attacker.</dd>
<dt>CVE</dt><dd>A public id for a known vulnerability, such as CVE-2021-44228.</dd>
<dt>Exploit</dt><dd>Code or steps that take advantage of a vulnerability.</dd>
<dt>Hash</dt><dd>A one-way fingerprint of data.</dd>
<dt>IOC</dt><dd>Indicator of compromise: a clue such as a bad domain or file hash.</dd>
<dt>Least privilege</dt><dd>Give only the access needed.</dd>
<dt>Lateral movement</dt><dd>Hopping from one compromised system to others.</dd>
<dt>MFA</dt><dd>Multi-factor authentication: more than a password.</dd>
<dt>Payload</dt><dd>The harmful part of an attack, or the data in a packet.</dd>
<dt>Phishing</dt><dd>Tricking people into giving secrets or running things.</dd>
<dt>Red / Blue / Purple team</dt><dd>Attackers (authorised) / defenders / both working together.</dd>
<dt>Risk</dt><dd>Likelihood × impact.</dd>
<dt>Salt</dt><dd>A random value added before hashing a password.</dd>
<dt>SIEM</dt><dd>A system that collects and analyses logs.</dd>
<dt>Social engineering</dt><dd>Manipulating people rather than computers.</dd>
<dt>Threat model</dt><dd>A structured look at what could go wrong and how to prevent it.</dd>
<dt>Vulnerability</dt><dd>A weakness that could be misused.</dd>
<dt>Zero-day</dt><dd>A flaw with no fix available yet.</dd>
</dl>` },
{ id: 'sec-osint-legal', cat: 'Cybersecurity', title: 'OSINT: researching openly and legally', html: `
<p><b>Open-source intelligence</b> means learning from information that is legally public. Defenders use it to see what an organisation (or they themselves) reveal.</p>
<h3>Good uses</h3><ul><li>Check what <b>your own</b> company or family exposes: staff names, exposed documents, leaked passwords (haveibeenpwned.com)</li><li>Verify a suspicious domain: WHOIS, certificate transparency, URL scanners</li><li>Research a threat: public reports, vendor advisories, CVE entries</li><li>Compete in OSINT CTFs that are designed for it</li></ul>
<h3>Lines not to cross</h3><ul><li>Do not log in to anything or guess passwords</li><li>Do not stalk, dox or harass individuals; respect privacy laws</li><li>Do not use social engineering without written permission</li><li>Follow a platform’s terms of service and the engagement scope</li></ul>
<h3>Habits</h3><ul><li>Record sources and dates</li><li>Cross-check claims: one source is a lead, not a fact</li><li>Protect what you collect and delete what you do not need</li></ul>` },
{ id: 'sec-threat-modeling', cat: 'Cybersecurity', title: 'Threat modelling in 30 minutes', html: `
<p>Threat modelling means thinking like a careful pessimist <i>before</i> building. Answer four questions: <b>What are we building? What can go wrong? What will we do about it? Did we do a good job?</b></p>
<h3>Steps</h3><ol><li>Draw a simple data-flow diagram: users, services, databases, and the arrows between them. Mark <b>trust boundaries</b> (where data crosses from less to more trusted).</li><li>For each arrow and box, ask <b>STRIDE</b>: <b>S</b>poofing, <b>T</b>ampering, <b>R</b>epudiation, <b>I</b>nformation disclosure, <b>D</b>enial of service, <b>E</b>levation of privilege.</li><li>List threats and score by impact and likelihood.</li><li>Pick a response for each: prevent, detect, reduce or accept (with an owner).</li><li>Write them as tasks and tests; revisit when the design changes.</li></ol>
<h3>Example: a login form</h3><ul><li>Spoofing: someone guesses passwords. Response: rate limit and MFA</li><li>Tampering: an attacker edits a hidden field. Response: validate on the server</li><li>Information disclosure: errors reveal which emails exist. Response: generic messages</li></ul>` },
{ id: 'sec-career-paths', cat: 'Cybersecurity', title: 'Cybersecurity careers and certifications', html: `
<p>Security is a wide field. Pick a direction, build skills in labs, and prove them with projects.</p>
<h3>Roles</h3><ul><li><b>SOC analyst</b>: monitors alerts and investigates</li><li><b>Incident responder / forensic analyst</b>: handles breaches</li><li><b>Penetration tester / red team</b>: authorised attacks that find weaknesses</li><li><b>Application security engineer</b>: secure design, code review, testing</li><li><b>Security engineer / cloud security</b>: builds and hardens systems</li><li><b>GRC</b> (governance, risk, compliance): policies and audits</li></ul>
<h3>Skills first</h3><ol><li>Networking, Linux, Windows basics</li><li>One scripting language (Python)</li><li>Web basics and the OWASP Top 10</li><li>Practice: CTFs, home lab, write-ups, a small blog or GitHub</li></ol>
<h3>Entry certifications (optional)</h3><ul><li>CompTIA Security+ (fundamentals)</li><li>Google Cybersecurity Certificate, ISC2 CC (entry level)</li><li>eJPT / PNPT / OSCP (practical pentesting, later)</li><li>BTL1 / CySA+ (blue team)</li></ul>
<p class="info">Always stay inside the law and your authorisation. A clean record matters as much as skills.</p>` }
);
