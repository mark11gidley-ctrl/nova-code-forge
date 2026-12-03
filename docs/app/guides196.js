window.GUIDES.push({ id: 'accounts-backups', cat: 'Tools', title: 'Profiles, PINs and encrypted backups', html: `
<p>Nova Code Forge keeps learner progress in <b>profiles</b>. Everything stays on your device unless you export it or sync to a server you run yourself.</p>
<h3>Account Center</h3>
<p>Press the 🏅 button next to your profile name in the lesson list (or F1 → “Account: Account Center”). Tabs: <b>Overview</b> (level, XP, 26-week heat-map, study time), <b>Badges</b> (24 extras), <b>Security</b>, <b>Backups</b>, <b>Activity</b> and a local <b>Leaderboard</b>.</p>
<h3>PINs, recovery and auto-lock</h3>
<ul><li>A PIN keeps casual users out of a profile on this device. It is <b>not encryption</b>.</li>
<li>When you set a PIN you get a <b>recovery code</b> — shown once. Write it down; it is the only way to remove a forgotten PIN.</li>
<li>Five wrong PINs lock the profile for 30 seconds, doubling with each further miss (up to an hour). The Activity tab shows wrong tries.</li>
<li><b>Auto-lock</b> (Security tab) locks a PIN-protected profile after the idle minutes you choose.</li></ul>
<h3>Backups you can trust</h3>
<ul><li><b>Encrypted backup</b>: choose a passphrase (8+ characters). The file uses AES-256-GCM with a key derived by PBKDF2 (250,000 rounds). Without the passphrase nobody can read it — including us — so keep it safe.</li>
<li>Restoring creates new profiles named “… (restored)”; nothing is overwritten.</li>
<li><b>Restore points</b>: one automatic snapshot a day (the last 5) of the active profile. Restoring first saves your current state as another restore point.</li></ul>
<h3>When something looks wrong</h3>
<p>F1 → “Help: Diagnostics &amp; Storage” shows recent errors, storage use and a data-health check, and can copy a report to paste into a bug report. Nothing is sent anywhere automatically.</p>
<h3>Accessibility</h3>
<p>Dialogs keep keyboard focus inside and give it back when closed; icon-only buttons have names for screen readers; F1 → “Accessibility: Toggle High Contrast” raises contrast and focus outlines; the app respects your system’s reduced-motion setting.</p>
` });
(() => { const order = [...new Set(window.GUIDES.map(g => g.cat))]; window.GUIDES.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); })();
