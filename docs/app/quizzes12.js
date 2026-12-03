// Concept quizzes, part 12 (Nova Code Forge 19.1): methodology, cloud, malware concepts, social engineering, Windows/AD, OWASP, tools & terms. Same format as quizzes11.js.
(() => {
  const Q = (id, title, intro, qs) => LESSONS.push({ id: 'quiz-' + id, track: 'Concept Quizzes', title, guide: true, quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: `<p>${intro}</p><p class="info">Answer every question, then press <b>Check answers</b>. Get them all right to complete the quiz.</p>` });
  Q('sec-method', 'Quiz: Ethical hacking methodology', 'Phases, scope and reporting.', [
    ['Which comes first in a professional test?', ['Exploitation', 'Planning and scoping with written permission', 'Reporting', 'Cleanup'], 1, 'Authorisation and scope come before any testing.'],
    ['Passive reconnaissance means…', ['scanning ports', 'using public information without touching the target', 'guessing passwords', 'phishing staff'], 1, 'Certificate logs, DNS records, public code.'],
    ['A scanner finding should be…', ['reported as is', 'verified before it is reported', 'deleted', 'sold'], 1, 'Remove false positives first.'],
    ['What is the safest proof of impact?', ['Download all data', 'The smallest harmless evidence', 'Delete a record', 'Lock accounts'], 1, 'Prove it without causing harm.'],
    ['After finding a bug on a site you do not own, the right step is…', ['post it online', 'report it privately to the owner', 'exploit it more', 'ignore it forever'], 1, 'Coordinated disclosure.'],
    ['Where is it legal to practise?', ['Any public site', 'Your own lab or a CTF platform', 'Your workplace without asking', 'Your neighbour’s router'], 1, 'Use targets built for learning.'],
  ]);
  Q('sec-cloud', 'Quiz: Cloud security', 'Shared responsibility, IAM and storage.', [
    ['In the shared responsibility model the customer always secures…', ['the data centre', 'their data, identities and configuration', 'the hypervisor', 'the power supply'], 1, 'The provider secures the cloud; you secure what you put in it.'],
    ['Best practice for cloud access keys is…', ['long-lived keys in code', 'roles with short-lived credentials', 'sharing one key', 'no MFA'], 1, 'Short-lived tokens limit damage.'],
    ['A public storage bucket by mistake is a…', ['misconfiguration', 'hardware fault', 'feature', 'DDoS'], 0, 'A leading cause of data leaks.'],
    ['Databases should be in…', ['public subnets', 'private subnets', 'the browser', 'a USB drive'], 1, 'No direct internet route.'],
    ['Why scan infrastructure-as-code?', ['To catch insecure settings before deployment', 'To make it slower', 'To avoid backups', 'No reason'], 0, 'Shift security left.'],
  ]);
  Q('sec-malware', 'Quiz: Malware concepts', 'Types, analysis and defence.', [
    ['Malware that spreads by itself across networks is a…', ['virus', 'worm', 'trojan', 'adware'], 1, 'Worms are self-propagating.'],
    ['Static analysis means…', ['running the sample', 'examining a file without running it', 'sending it to friends', 'deleting it'], 1, 'Hashes, strings and headers.'],
    ['Why use an isolated VM for analysis?', ['It is faster', 'To contain the sample and revert with snapshots', 'To hide it from antivirus', 'It is required by law'], 1, 'Containment protects real systems.'],
    ['What is an IOC?', ['An indicator of compromise such as a hash or domain', 'A coding style', 'A cable', 'A password rule'], 0, 'Used to block and hunt.'],
    ['Best protection against ransomware damage?', ['Immutable offline tested backups', 'More wallpapers', 'Bigger disks', 'Hoping'], 0, 'You can restore without paying.'],
  ]);
  Q('sec-social', 'Quiz: Social engineering', 'Spotting and stopping manipulation.', [
    ['Which is typical of social engineering?', ['Urgency and pressure', 'A clear process', 'Slow replies', 'Plain greetings'], 0, 'Pressure reduces careful thinking.'],
    ['BEC (business email compromise) is stopped best by…', ['trusting the email', 'a call-back to a known number and two approvers', 'replying quickly', 'forwarding it'], 1, 'Independent verification.'],
    ['Tailgating is…', ['following someone through a secure door', 'a type of cable', 'a coding style', 'a VPN'], 0, 'Entering without your own badge.'],
    ['A found USB drive should be…', ['plugged in', 'given to the security team', 'taken home', 'copied'], 1, 'It may be bait.'],
    ['A family code word protects against…', ['voice-clone scams', 'slow Wi-Fi', 'ads', 'updates'], 0, 'Agree it in advance.'],
  ]);
  Q('sec-windows-ad', 'Quiz: Windows and Active Directory', 'Event logs, AD and hardening.', [
    ['Event ID 4625 in the Windows Security log is…', ['a failed logon', 'a successful logon', 'a process start', 'a shutdown'], 0, '4624 is success; 4625 is failure.'],
    ['What does LAPS do?', ['Rotates unique local admin passwords per computer', 'Speeds up Wi-Fi', 'Blocks email', 'Backs up AD'], 0, 'One stolen password no longer works everywhere.'],
    ['Why separate Tier 0 admin accounts?', ['Credentials on workstations can be stolen', 'Looks tidy', 'Licensing', 'Faster login'], 0, 'Keep top credentials off weak machines.'],
    ['Password spraying…', ['tries one common password across many accounts', 'tries many passwords on one account', 'cleans disks', 'encrypts files'], 0, 'It avoids lockouts.'],
    ['Sysmon is used for…', ['detailed endpoint logging', 'video editing', 'printing', 'backups'], 0, 'Process, network and file events.'],
  ]);
  Q('sec-owasp-top', 'Quiz: OWASP Top 10 ideas', 'Match the weakness to the defence.', [
    ['Broken access control is defended by…', ['server-side checks for every request', 'hiding buttons', 'longer URLs', 'dark mode'], 0, 'Deny by default.'],
    ['Cryptographic failures include…', ['storing passwords with MD5 or in plain text', 'using TLS 1.3', 'using argon2id', 'using a password manager'], 0, 'Use strong, standard algorithms.'],
    ['Injection is prevented by…', ['parameterised queries and safe APIs', 'hiding errors only', 'blocking quotes only', 'bigger servers'], 0, 'Separate data from commands.'],
    ['Vulnerable and outdated components are handled by…', ['regular updates and dependency scanning', 'never updating', 'copying code', 'disabling alerts'], 0, 'Known flaws have fixes.'],
    ['Logging and monitoring failures mean…', ['attacks go unnoticed', 'pages are slow', 'colours clash', 'fonts break'], 0, 'You cannot respond to what you cannot see.'],
  ]);
  Q('sec-tools-terms', 'Quiz: Security tools and terms', 'What each tool is for.', [
    ['nmap is used to…', ['discover hosts and open ports (on authorised targets)', 'edit video', 'compress files', 'encrypt disks'], 0, 'Only scan what you may.'],
    ['Wireshark…', ['captures and analyses network packets', 'writes code', 'cracks nothing', 'sends email'], 0, 'A packet analyser.'],
    ['A SIEM is…', ['a log collection and correlation system', 'a router', 'a virus', 'a laptop'], 0, 'Central search and alerts.'],
    ['YARA rules match…', ['file patterns in malware research', 'Wi-Fi names', 'fonts', 'colours'], 0, 'Pattern matching for files.'],
    ['A honeypot is…', ['a decoy system that attracts and records attackers', 'a cooking pot', 'a firewall', 'an antivirus'], 0, 'It gives early warning.'],
  ]);
  Q('sec-privacy-law', 'Quiz: Privacy, risk and compliance', 'Rules and risk language.', [
    ['Risk is often expressed as…', ['likelihood × impact', 'age × size', 'speed only', 'cost only'], 0, 'Both matter.'],
    ['GDPR is a…', ['European data-protection law', 'virus', 'protocol', 'programming language'], 0, 'It sets rules for personal data.'],
    ['Data minimisation means…', ['collect and keep only what you need', 'collect everything', 'sell data', 'hide data from yourself'], 0, 'Data you do not store cannot leak.'],
    ['Breach notification laws…', ['require telling regulators or people within a deadline', 'forbid reporting', 'apply to no one', 'only apply to banks'], 0, 'Many laws set deadlines.'],
    ['Compliance is…', ['a minimum baseline, not proof of security', 'a guarantee', 'optional', 'a firewall'], 0, 'Passing an audit does not stop attackers.'],
  ]);
})();
