// Concept quizzes, part 10 (Nova Code Forge 17.0): cybersecurity. Same format as quizzes9.js.
(() => {
  const Q = (id, title, intro, qs) => LESSONS.push({ id: 'quiz-' + id, track: 'Concept Quizzes', title, guide: true, quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: `<p>${intro}</p><p class="info">Answer every question, then press <b>Check answers</b>. Get them all right to complete the quiz.</p>` });
  Q('sec-basics', 'Quiz: Security basics', 'Core ideas every developer needs.', [
    ['The three goals in the CIA triad are…', ['Confidentiality, Integrity, Availability', 'Control, Identity, Access', 'Crypto, Input, Authentication', 'Cost, Impact, Audit'], 0, 'Keep data secret, correct and available.'],
    ['What does “least privilege” mean?', ['Give every account admin rights', 'Give each account only the access it needs', 'Use the shortest password', 'Disable logging'], 1, 'It limits what a stolen account or buggy program can do.'],
    ['Which is the safest way to store a password?', ['Plain text', 'Base64', 'A slow salted hash (argon2, bcrypt)', 'MD5'], 2, 'Slow, salted hashes make bulk guessing expensive.'],
    ['Multi-factor authentication helps because…', ['it removes passwords', 'a stolen password alone is not enough', 'it speeds up logins', 'it encrypts the disk'], 1, 'The attacker also needs your second factor.'],
    ['Why must servers check permissions themselves?', ['Browsers cannot show buttons', 'Anything in the browser can be changed by the user', 'It saves bandwidth', 'It is optional'], 1, 'Client-side checks are only convenience; the server is the authority.'],
  ]);
  Q('sec-web-attacks', 'Quiz: Web vulnerabilities', 'Spot the flaw and the fix.', [
    ['A search box shows your text on the page and runs it as script. This is…', ['SQL injection', 'XSS', 'CSRF', 'DDoS'], 1, 'Output was not escaped. Use textContent or escape HTML.'],
    ['The fix for SQL injection is…', ['parameterised queries', 'longer table names', 'hiding errors only', 'a bigger server'], 0, 'Placeholders keep input as data.'],
    ['Changing /order/12 to /order/13 and seeing someone else’s order is…', ['phishing', 'broken access control', 'clickjacking', 'a timing attack'], 1, 'The server must check ownership of every record.'],
    ['“../../etc/passwd” in a file name is a…', ['path traversal attempt', 'valid file name', 'DNS query', 'CSRF token'], 0, 'Normalise the path and make sure it stays in the allowed folder.'],
    ['A redirect parameter should be allowed only if…', ['it starts with http', 'it matches an allow-list of known destinations', 'it is short', 'it has no dots'], 1, 'Open redirects help phishing; allow-list the targets.'],
  ]);
  Q('sec-crypto', 'Quiz: Cryptography basics', 'Encoding, hashing and encryption.', [
    ['Which of these provides NO secrecy?', ['AES', 'Base64', 'RSA', 'ChaCha20'], 1, 'Base64 is an encoding that anyone can reverse.'],
    ['A hash function is…', ['reversible with a key', 'one-way and fixed-length', 'a way to compress files', 'the same as encryption'], 1, 'You cannot get the input back from a good hash.'],
    ['Why is MD5 a poor choice for security?', ['It is too slow', 'Collisions can be made on purpose and it is very fast to brute-force', 'It needs a key', 'It only works on text'], 1, 'It is broken for security use. Use SHA-256 or better; for passwords argon2/bcrypt.'],
    ['Random tokens for logins should come from…', ['Math.random()', 'the current time', 'a cryptographically secure generator', 'the username'], 2, 'Predictable tokens can be guessed. Use secrets (Python) or crypto.randomBytes (Node).'],
    ['Asymmetric crypto uses…', ['one shared key', 'a public and private key pair', 'no keys', 'a salt only'], 1, 'The public key can be shared; the private key stays secret.'],
  ]);
  Q('sec-ethics-law', 'Quiz: Ethics, law and practice', 'Do the right thing.', [
    ['You may test a system when…', ['it looks vulnerable', 'you own it or have written permission', 'you use a VPN', 'it is a small business'], 1, 'Permission and scope make testing legal.'],
    ['You find a real flaw in a website by accident. You should…', ['test it deeper', 'stop and report it privately to the owner', 'post it on social media', 'sell it'], 1, 'Responsible disclosure keeps users safe while it is fixed.'],
    ['The deliverable of a penetration test is…', ['access to the system', 'a clear report with fixes', 'a list of user data', 'a screenshot'], 1, 'The aim is a safer system.'],
    ['Which is a legal practice environment?', ['An unknown company’s server', 'A CTF or your own vulnerable lab', 'A school network', 'Public Wi-Fi'], 1, 'Use platforms and labs built for practice.'],
    ['A good phishing defence is…', ['clicking links quickly', 'verifying requests through another channel', 'using the same password everywhere', 'turning off updates'], 1, 'Slow down and verify.'],
  ]);
})();
