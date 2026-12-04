window.GUIDES.push(
{ id: 'dev-tour-240', cat: 'Learn', title: 'Developer Mode tour: toolbox, library, vault and generators', html: `
<p>Developer Mode is a password-protected set of tools for working developers. Open it with any <i>Dev:</i> command and create a password the first time. It is a local convenience lock, not strong security.</p>
<h3>What is inside</h3>
<ul><li><b>Toolbox (77 tools):</b> encoders, hashes and HMAC, JWT builder and decoder, TOTP codes, UUIDs and passwords, regex tester, cron explainer, CIDR and subnet calculators, timestamps and time zones, diff, JSON/YAML/CSV/.env converters, unit converter, Dockerfile and Kubernetes lint, SQL formatter and more.</li><li><b>Reference Library:</b> 38 searchable cheat sheets (Git, Docker, kubectl, Linux, SQL, regex, HTTP, security, cloud CLIs, incident response).</li><li><b>Snippet Vault:</b> save, tag and search code you reuse. Export and import as JSON. Included in Gist sync.</li><li><b>Config generators (46):</b> Docker, Kubernetes, Terraform, GitHub Actions, GitLab CI, nginx, Caddy, Prometheus, systemd and project files.</li><li><b>API collections, GitHub console, Gist sync, status check and DNS lookup.</b></li></ul>
<h3>Good habits</h3><ul><li>Never paste real production secrets into any tool, even local ones.</li><li>Read generated config before using it; it is a starting point.</li><li>Use a fine-grained GitHub token with an expiry.</li></ul>
` },
{ id: 'terraform-first-240', cat: 'Learn', title: 'Your first Terraform project', html: `
<p>Terraform makes real infrastructure match files you can review.</p>
<ol><li>Install Terraform and sign in to your cloud with a role or SSO profile (not long-lived keys).</li><li>Generate a starter with <i>Dev: Config Generators → Terraform: provider and remote backend skeleton</i>. Create the state bucket first and turn on versioning and encryption.</li><li>Add one small resource, for example <i>Terraform: private versioned S3 bucket</i>.</li><li><code>terraform init</code>, then <code>terraform fmt</code> and <code>terraform validate</code>.</li><li><code>terraform plan -out=tfplan</code>. <b>Read the plan.</b> Look for “destroy” and “replace”.</li><li><code>terraform apply tfplan</code>. Commit the code (never the state file or secrets).</li></ol>
<h3>Rules that save you</h3><ul><li>One state per environment; remote state with locking.</li><li>Pin provider versions. Use variables, not copy-paste.</li><li>Run plan in the pull request; apply from the pipeline after review.</li><li>Tag everything. Delete test infrastructure the same day (<code>terraform destroy</code>).</li></ul>
` },
{ id: 'monitoring-first-240', cat: 'Learn', title: 'Monitoring and alerting that does not wake you for nothing', html: `
<p>Monitoring answers “is it working?” and “why not?”.</p>
<h3>What to measure first</h3><ul><li>The four <b>golden signals</b>: latency, traffic, errors, saturation (CPU, memory, disk, queue depth).</li><li>The user’s view: can they sign in, search, pay?</li></ul>
<h3>Alert on symptoms, not causes</h3><ul><li>Page a human only for something users feel and that needs action <i>now</i>: high error rate, slow responses, an almost full disk that will run out soon.</li><li>Everything else is a ticket or a dashboard. Every alert needs a runbook link and an owner.</li><li>Alert on <b>burn rate</b> of your error budget rather than single spikes.</li><li>If an alert fires and nobody acts, delete or fix it.</li></ul>
<p>See <i>Dev: Config Generators → Prometheus alert rules</i> for a starting set, and the lab <i>Parse a Prometheus metric line</i>.</p>
` },
{ id: 'git-workflow-240', cat: 'Learn', title: 'Team Git workflows: trunk-based versus branching', html: `
<p>A workflow is an agreement about how code reaches production.</p>
<ul><li><b>Trunk-based:</b> everyone merges small changes to <code>main</code> at least daily, behind feature flags. Needs good tests and a fast pipeline. Best for continuous delivery.</li><li><b>GitHub flow:</b> short-lived branch → pull request → review → merge to main → deploy. Simple and a good default.</li><li><b>Git flow:</b> long-lived develop and release branches. Heavy; suits packaged software with scheduled releases.</li></ul>
<h3>Pull-request habits</h3><ul><li>Small changes (under ~400 lines) get reviewed well; huge ones get rubber-stamped.</li><li>Write what and <i>why</i>; link the issue; list how you tested.</li><li>Use conventional commits so releases and changelogs can be automatic.</li><li>Protect main: required checks, required review, no force pushes.</li></ul>
<p>Practise with the labs <i>Parse a conventional commit</i> and <i>Choose the next release bump</i>.</p>
` },
{ id: 'debug-prod-240', cat: 'Learn', title: 'Debugging production safely', html: `
<p>Production is where real users are, so careful beats clever.</p>
<ol><li><b>Look before you touch.</b> Check dashboards, recent deploys and logs. Most outages follow a change.</li><li><b>Reproduce elsewhere</b> (staging, a local copy) if you can.</li><li><b>Use read-only tools first:</b> logs, metrics, traces, <code>kubectl describe</code>, <code>EXPLAIN</code>.</li><li><b>Change one thing at a time</b> and write down what you changed.</li><li><b>Prefer reversible fixes:</b> roll back, flip a feature flag, scale up.</li><li><b>Never debug with real customer data</b> in public places (chat, screenshots, pastes).</li><li><b>After the fix:</b> add a test and an alert so it cannot happen silently again.</li></ol>
<p>Dangerous habits: editing live files by hand, running unreviewed SQL on production, turning off a security control “just for a minute”.</p>
` },
{ id: 'db-migrations-240', cat: 'Learn', title: 'Safe database migrations', html: `
<p>Changing a database while the app is running is where many outages start.</p>
<ul><li>Keep migrations as <b>versioned scripts</b> in git; run them from the pipeline, never by hand.</li><li><b>Expand and contract:</b> first add the new column (nullable), deploy code that writes both, backfill old rows in small batches, switch reads, and only later drop the old column.</li><li>Avoid long locks: adding an index or a default to a huge table can block writes. Use your database’s concurrent or online options.</li><li>Every migration should be <b>backward compatible</b> with the previous app version, because during a rolling deploy both versions run at once.</li><li><b>Back up</b> first and test the restore. Rehearse on a copy of production data.</li></ul>
<p>Never rename a column in one step; add the new name, move the data, then remove the old one.</p>
` },
{ id: 'secrets-240', cat: 'Learn', title: 'Managing secrets in apps and pipelines', html: `
<p>A secret is anything that grants access: passwords, API keys, tokens, private keys.</p>
<ul><li><b>Never in git.</b> Add <code>.env</code> to <code>.gitignore</code>; commit a <code>.env.example</code> instead (see the generator).</li><li><b>Inject at runtime</b> from the platform’s secret store or a secret manager; do not bake into images.</li><li><b>Prefer identities over keys:</b> cloud roles and OIDC federation give short-lived credentials with nothing to leak.</li><li>Give each service its own credential with least privilege; rotate on a schedule and immediately after any leak.</li><li>Mask secrets in logs; scan commits for them. If one leaks, <b>rotate first</b>, clean history second.</li><li>In pipelines, expose secrets only to the jobs that need them and never to builds from forks.</li></ul>
<p>Practise: <i>Mask a secret for logs</i>, <i>Find leaked AWS access keys</i>, <i>Secrets due for rotation</i>.</p>
` },
{ id: 'load-testing-240', cat: 'Learn', title: 'Load testing basics', html: `
<p>A load test shows what happens <i>before</i> your users do it for you.</p>
<ol><li>Decide the question: “Can we handle 500 requests a second with 95% under 300 ms?”</li><li>Test a copy of production, not production, with realistic data and a realistic mix of requests.</li><li>Ramp up gradually; watch the golden signals and the database, not only the web servers.</li><li>Find the first bottleneck (often the database, a connection pool or one slow query), fix it, repeat.</li><li>Measure <b>percentiles</b> (p95, p99), not averages: averages hide the slow tail.</li><li>Also test failure: kill an instance during the test.</li></ol>
<p>Tools: k6, Locust, JMeter, wrk, hey. Lab: <i>Peak requests per second</i> and <i>Percentile</i>.</p>
` },
{ id: 'release-checklist-240', cat: 'Learn', title: 'A release checklist you can reuse', html: `
<ul><li>☐ All tests and the pipeline are green on the exact commit being released.</li><li>☐ Version bumped (semantic versioning) and changelog written.</li><li>☐ Database migrations are backward compatible and rehearsed.</li><li>☐ Feature flags default to safe values.</li><li>☐ Dashboards and alerts are in place for the new feature.</li><li>☐ A rollback plan is written: what to flip, who does it, how long it takes.</li><li>☐ Release at a calm time, not Friday evening; someone is watching.</li><li>☐ Deploy gradually (canary or rolling) and watch error rate and latency.</li><li>☐ Tag the release, publish notes, tell support what changed.</li><li>☐ After a day: remove dead flags, close the tickets, note what you learned.</li></ul>
` },
{ id: 'web-perf-240', cat: 'Learn', title: 'Web performance basics', html: `
<p>Fast pages feel better and keep users. Focus on what users see.</p>
<ul><li><b>Measure first</b> with the browser’s Performance tab or Lighthouse. Watch Largest Contentful Paint (when the main content shows), Interaction to Next Paint (how responsive clicks are) and Cumulative Layout Shift (things jumping around).</li><li><b>Send less:</b> compress (gzip or brotli), minify, remove unused code, use modern image formats (WebP, AVIF) at the right size.</li><li><b>Cache well:</b> long cache times for fingerprinted files (<code>app.3f9a1.js</code>), short or revalidation for HTML. Put a CDN in front.</li><li><b>Load less at the start:</b> lazy-load images below the fold, defer non-critical scripts.</li><li><b>Reduce round trips:</b> HTTP/2 or 3, fewer third-party scripts, preconnect to important origins.</li><li><b>Fix the backend too:</b> slow queries and N+1 problems often matter more than front-end tweaks.</li></ul>
` },
{ id: 'oncall-240', cat: 'Learn', title: 'Being on call without burning out', html: `
<p>On call means being the first responder for a system’s problems outside working hours.</p>
<ul><li><b>Before your shift:</b> check access works (VPN, cloud login, pager), read recent incidents and handover notes, know where the runbooks are.</li><li><b>During:</b> acknowledge quickly; follow the runbook; escalate early when stuck (it is not a failure); write down what you do.</li><li><b>After:</b> hand over clearly; turn each noisy alert into a fix or deletion; take compensating rest.</li><li><b>Teams:</b> a fair rotation (no one on call two weeks in a row), a healthy page budget (a few pages a shift at most), and time reserved to fix what pages you.</li></ul>
<p>Alerts that wake people for nothing destroy trust. Treat noisy alerts as bugs.</p>
` }
);
