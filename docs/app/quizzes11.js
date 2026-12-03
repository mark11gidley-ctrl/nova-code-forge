// Concept quizzes, part 11 (Nova Code Forge 19.0): networking, Linux, web security, secure coding, crypto, blue team, DFIR, ethics. Same format as quizzes10.js.
(() => {
  const Q = (id, title, intro, qs) => LESSONS.push({ id: 'quiz-' + id, track: 'Concept Quizzes', title, guide: true, quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: `<p>${intro}</p><p class="info">Answer every question, then press <b>Check answers</b>. Get them all right to complete the quiz.</p>` });
  Q('sec-network', 'Quiz: Networking for security', 'Ports, protocols and traffic.', [
    ['Which protocol turns names like example.com into IP addresses?', ['DHCP', 'DNS', 'ARP', 'ICMP'], 1, 'DNS is the internet’s phone book.'],
    ['Which port does HTTPS use by default?', ['21', '80', '443', '3389'], 2, '443 is the default for TLS web traffic.'],
    ['A /24 network has how many usable host addresses?', ['24', '254', '256', '65534'], 1, '2^8 = 256, minus network and broadcast.'],
    ['ARP maps…', ['names to IPs', 'IP addresses to MAC addresses on a local network', 'ports to services', 'users to groups'], 1, 'It works inside one local network.'],
    ['An IPS differs from an IDS because it…', ['only logs', 'can block traffic as well as detect it', 'encrypts traffic', 'has no rules'], 1, 'Intrusion Prevention actively stops matched traffic.'],
    ['Which is a private (non-routable) range?', ['8.8.8.0/24', '192.168.0.0/16', '1.1.1.0/24', '100.0.0.0/8'], 1, '10/8, 172.16/12 and 192.168/16 are private.'],
  ]);
  Q('sec-linux', 'Quiz: Linux for security', 'The command line defenders live in.', [
    ['What does chmod 600 file allow?', ['everyone read/write', 'owner read/write only', 'owner execute only', 'nobody access'], 1, '6 = read+write for the owner; 0 for group and others.'],
    ['Which command shows failed SSH logins fastest in a log file?', ['grep "Failed password" auth.log', 'ls auth.log', 'cd auth.log', 'touch auth.log'], 0, 'grep filters lines that match.'],
    ['What does sort | uniq -c do?', ['deletes duplicates silently', 'counts how many times each line appears', 'sorts by size', 'encrypts lines'], 1, 'It gives a frequency table.'],
    ['Which file lists the user accounts on Linux?', ['/etc/passwd', '/var/run', '/bin/ls', '/proc/net'], 0, 'Passwords themselves are hashed in /etc/shadow.'],
    ['SSH key login is safer than passwords because…', ['keys cannot be copied', 'there is no password to guess over the network', 'keys are shorter', 'it needs no server'], 1, 'The private key never leaves your machine.'],
  ]);
  Q('sec-web', 'Quiz: Web application security', 'Injection, XSS, sessions and access control.', [
    ['Best defence against SQL injection?', ['Blacklisting quotes', 'Parameterised queries', 'Hiding the database', 'Longer passwords'], 1, 'Placeholders keep data separate from commands.'],
    ['Which output method is safest for untrusted text in the page?', ['innerHTML', 'document.write', 'textContent', 'eval'], 2, 'textContent never parses HTML.'],
    ['Changing /orders/17 to /orders/18 shows another user’s order. This is…', ['XSS', 'IDOR / broken access control', 'CSRF', 'a firewall'], 1, 'The server forgot the ownership check.'],
    ['What does the SameSite cookie attribute help against?', ['SQL injection', 'CSRF', 'buffer overflows', 'DNS poisoning'], 1, 'It limits cookies being sent on cross-site requests.'],
    ['SSRF means…', ['a server fetching attacker-chosen URLs', 'a stolen session', 'a slow server', 'a signed request'], 0, 'The server can be pointed at internal resources.'],
    ['Where must authorisation be enforced?', ['In JavaScript only', 'On the server for every request', 'In the CSS', 'In the URL'], 1, 'Client-side checks can be bypassed.'],
  ]);
  Q('sec-securecode', 'Quiz: Secure coding', 'Habits that prevent vulnerabilities.', [
    ['Why prefer allow-list validation?', ['It is shorter', 'Anything not explicitly allowed is rejected', 'It is faster', 'It hides errors'], 1, 'You cannot list every bad input.'],
    ['A secret was committed to Git. What first?', ['Delete the file', 'Revoke and rotate it', 'Rename the repo', 'Ignore it'], 1, 'History and copies keep the old value.'],
    ['Which should never appear in logs?', ['timestamps', 'passwords and tokens', 'status codes', 'usernames of failed logins'], 1, 'Logs are widely readable.'],
    ['A lock file (package-lock.json) is for…', ['hiding code', 'repeatable builds with pinned versions', 'encryption', 'speed'], 1, 'You get exactly the versions you reviewed.'],
    ['Safest approach to memory bugs in new code?', ['A memory-safe language', 'More comments', 'Short names', 'Disable warnings'], 0, 'Whole bug classes disappear.'],
  ]);
  Q('sec-crypto2', 'Quiz: Cryptography', 'Ciphers, hashes, keys and certificates.', [
    ['Which is best for storing passwords?', ['SHA-256 alone', 'MD5', 'argon2id with a salt', 'Base64'], 2, 'Slow, salted, memory-hard.'],
    ['AES mode to avoid because it leaks patterns?', ['GCM', 'ECB', 'CCM', 'ChaCha20-Poly1305'], 1, 'Equal blocks encrypt to equal blocks.'],
    ['A digital signature proves…', ['secrecy only', 'who signed and that data is unchanged', 'speed', 'compression'], 1, 'It is made with the private key.'],
    ['Why use a secure random generator for tokens?', ['It is faster', 'Predictable tokens can be guessed', 'It is shorter', 'No reason'], 1, 'Math.random() is not for secrets.'],
    ['TLS uses asymmetric crypto mainly to…', ['encrypt all data', 'authenticate and agree a key for fast symmetric encryption', 'compress pages', 'hide IPs'], 1, 'Then symmetric crypto protects the bulk traffic.'],
    ['The padlock in the browser means…', ['the site is safe', 'the connection to that domain is encrypted', 'no malware', 'the owner is a real company'], 1, 'Scam sites can have padlocks too.'],
  ]);
  Q('sec-blueteam', 'Quiz: Blue team and SOC', 'Detection, hardening and threat intelligence.', [
    ['A SIEM mainly…', ['collects and correlates logs', 'blocks ports only', 'stores backups', 'writes code'], 0, 'Central log search and alerting.'],
    ['What is a false negative?', ['A harmless alert', 'A real attack that raised no alert', 'A rule typo', 'A slow query'], 1, 'The dangerous kind of detection error.'],
    ['MITRE ATT&CK is…', ['a firewall product', 'a catalogue of attacker tactics and techniques', 'a password list', 'a programming language'], 1, 'Defenders map detections to it.'],
    ['Best protection against ransomware damage?', ['Hope', 'Tested offline backups', 'More monitors', 'Longer passwords only'], 1, 'You can restore without paying.'],
    ['DMARC helps…', ['block spoofed mail from your domain', 'encrypt disks', 'speed up DNS', 'patch servers'], 0, 'It builds on SPF and DKIM.'],
  ]);
  Q('sec-dfir', 'Quiz: Forensics and incident response', 'Evidence, timelines and containment.', [
    ['Which evidence is most volatile?', ['Hard-disk files', 'RAM', 'Backups', 'Paper'], 1, 'Capture memory first.'],
    ['Chain of custody records…', ['file sizes', 'who handled the evidence and when', 'passwords', 'IP ranges'], 1, 'It shows nothing was tampered with.'],
    ['Why hash a disk image?', ['To compress it', 'To prove it did not change', 'To encrypt it', 'To rename it'], 1, 'Matching hashes show integrity.'],
    ['NIST’s first incident-response phase is…', ['Containment', 'Preparation', 'Eradication', 'Lessons learned'], 1, 'Be ready before it happens.'],
    ['Persistence means…', ['a stable network', 'the attacker keeps access after a reboot', 'long passwords', 'fast backups'], 1, 'It must be found and removed.'],
    ['A blameless post-mortem asks…', ['Who is at fault?', 'What in our system allowed this?', 'How to hide it?', 'Who to fire?'], 1, 'People report honestly when blame is off the table.'],
  ]);
  Q('sec-ethics', 'Quiz: Ethics and the law', 'Staying on the right side of the line.', [
    ['May you scan a website you do not own “just to look”?', ['Yes, if it is public', 'No, only with permission', 'Yes, if it is small', 'Yes, at night'], 1, 'Unauthorised scanning can be a crime.'],
    ['What defines what you may test in a pentest?', ['Your curiosity', 'The written scope and rules of engagement', 'The tool you have', 'The time of day'], 1, 'Stay inside scope.'],
    ['You find a vulnerability on a real site by accident. Best action?', ['Post it online', 'Report it privately to the owner or their disclosure programme', 'Exploit it to prove it', 'Sell it'], 1, 'Responsible disclosure protects users.'],
    ['Which is a legal practice target?', ['A random company server', 'Your own VM or a CTF platform', 'Your school network', 'A neighbour’s router'], 1, 'Use labs built for learning.'],
    ['A bug bounty programme allows you to test…', ['anything', 'only what its rules list as in scope', 'any website that pays', 'other users’ accounts'], 1, 'Read the programme policy first.'],
  ]);
  Q('sec-attacks', 'Quiz: Recognising common attacks', 'Names and how to defend.', [
    ['An email urging you to log in via a link to “verify” is…', ['Phishing', 'Ransomware', 'SQL injection', 'Port scanning'], 0, 'Go to the site by typing the address instead.'],
    ['Credential stuffing uses…', ['leaked passwords from other sites', 'zero-day exploits', 'physical access', 'DNS spoofing'], 0, 'Unique passwords and MFA defeat it.'],
    ['A DDoS attack aims to…', ['steal passwords', 'overwhelm a service so it is unavailable', 'read email', 'encrypt files'], 1, 'It attacks availability.'],
    ['Ransomware…', ['encrypts files and demands payment', 'speeds up PCs', 'is a backup tool', 'is a firewall'], 0, 'Backups and patching are the defence.'],
    ['A man-in-the-middle attack is blunted by…', ['TLS with certificate checks', 'longer URLs', 'dark mode', 'bigger screens'], 0, 'Verified HTTPS makes tampering detectable.'],
  ]);
  Q('sec-hygiene', 'Quiz: Personal security hygiene', 'Habits that protect you.', [
    ['Best way to handle many accounts?', ['Reuse one strong password', 'A password manager with unique passwords', 'Write on a sticky note', 'Use pet names'], 1, 'Unique passwords limit breach damage.'],
    ['Safest second factor?', ['SMS code', 'Security key / passkey', 'Security question', 'Email link'], 1, 'Phishing-resistant.'],
    ['Public Wi-Fi is OK for banking if…', ['it has a password', 'you use HTTPS sites (and ideally a VPN)', 'it is in a cafe', 'it is fast'], 1, 'Encryption protects you on untrusted networks.'],
    ['You get an unexpected “your parcel is held” text with a link. You…', ['click it', 'ignore it and check the carrier’s real site', 'forward it', 'reply with details'], 1, 'Smishing imitates delivery services.'],
    ['Updates matter because…', ['they change colours', 'they fix known vulnerabilities', 'they slow devices', 'they are optional'], 1, 'Most attacks use flaws that already have a fix.'],
  ]);
})();
