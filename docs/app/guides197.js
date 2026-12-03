window.GUIDES.push({ id: 'nova-cloud', cat: 'Tools', title: 'Nova Cloud: accounts and sync across devices', html: `
<p>Nova Cloud keeps your learner profiles in sync between computers. <b>You run the server</b> — nothing is hosted for you, and no account with us exists. The server is one file (<code>cloud/server.mjs</code>, Node 18+, no dependencies).</p>
<h3>Quick start (this PC)</h3>
<pre><code>node cloud/server.mjs        # http://localhost:8787</code></pre>
<p>In the app: 🏅 Account Center → <b>☁ Cloud</b> → “Use this PC” → choose a username and a password of 10+ characters → <b>Create account</b>.</p>
<h3>Sync</h3>
<ul><li><b>Auto-sync</b> saves when something changed (checked every 2 minutes, and when you close the app). When you start the app and the cloud copy is newer you are asked before anything is replaced.</li>
<li>On a second device, sign in and press <b>Load into this profile</b>, or <b>Add as new profile</b> to keep both.</li>
<li>Loading always saves a restore point first (Account Center → Backups).</li></ul>
<h3>End-to-end encryption</h3>
<p>Tick <b>Encrypt before upload</b> and choose a passphrase. Progress is encrypted on your device (AES-256-GCM); the server stores only unreadable data and cannot recover the passphrase. Lose it and the cloud copy cannot be opened — keep your local data or a backup file.</p>
<h3>Putting it online</h3>
<p>The app only talks to <code>https://</code> servers (plain http works for localhost). The <code>cloud/</code> folder has a Dockerfile, docker-compose with Caddy (automatic HTTPS), Render and Fly.io files and a systemd unit; see <code>cloud/README.md</code>. Set <code>ALLOW_SIGNUP=false</code> once your people have accounts.</p>
<h3>Safety</h3>
<ul><li>Passwords: scrypt with a per-user salt. Sign-in tokens: random, stored hashed, valid 30 days, revoked on sign-out or password change.</li><li>Rate limits and a temporary lock after repeated wrong passwords. Limits: 20 profiles, 8 MB each, 50 MB per account.</li><li>Back up the server’s data folder.</li></ul>
` });
(() => { const order = [...new Set(window.GUIDES.map(g => g.cat))]; window.GUIDES.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); })();
