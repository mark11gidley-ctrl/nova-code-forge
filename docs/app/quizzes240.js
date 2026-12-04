/* ===================== Engineering Concepts V: infrastructure, data and protocols (Nova Code Forge 24.0) ===================== */
(() => {
  const M = (id, title, teach, qs) => LESSONS.push({ id: 'ec-' + id, track: 'Engineering Concepts', title, guide: true,
    quiz: qs.map(([q, options, answer, why], i) => { const r = (i * 3 + id.length) % options.length; return { q, options: options.map((_, k) => options[(k - r + options.length) % options.length]), answer: (answer + r) % options.length, why }; }),
    body: `${teach}<p class="info">Answer every question, then press <b>Check answers</b>. Get them all right to complete the lesson. Wrong answers explain themselves, so read them.</p>` });

  M('terraform-basics', 'Terraform and infrastructure as code in practice', `
<p><b>Terraform</b> describes cloud resources in files and makes reality match them. The loop is <code>init</code> (download providers), <code>plan</code> (show what would change) and <code>apply</code> (do it).</p>
<ul><li>The <b>state</b> file records which real resources belong to your config. Keep it in a <b>remote backend</b> with locking so two people cannot apply at once. It can hold secrets: protect it.</li><li><b>Variables</b> make a config reusable; <b>outputs</b> expose values; <b>modules</b> package a group of resources.</li><li>Always read the plan. A change to a name or an immutable field can mean <i>destroy and recreate</i>.</li><li><b>Drift</b> is when someone changes a resource by hand; the next plan shows the difference.</li></ul>`, [
    ['What does terraform plan do?', ['Shows the changes it would make without making them', 'Deploys immediately', 'Deletes the state file', 'Formats the code'], 0, 'Plan is a safe preview; apply makes the changes.'],
    ['Why use a remote backend with locking for state?', ['Teams share one state and cannot apply at the same time', 'It makes plans faster', 'It removes the need for providers', 'It encrypts your code'], 0, 'Concurrent applies could corrupt state.'],
    ['What is configuration drift?', ['Real resources changed outside the code', 'A slow network', 'A syntax error', 'An unused variable'], 0, 'A plan reveals the difference between code and reality.'],
    ['What is a module?', ['A reusable package of resources', 'A cloud region', 'A kind of secret', 'A state backup'], 0, 'Modules let you reuse and standardise infrastructure.'],
    ['Why is the state file sensitive?', ['It can contain secret values and resource details', 'It is very large', 'It is written in binary', 'It holds the source code'], 0, 'Treat state like a secret: restrict access and encrypt it.']]);

  M('helm-packaging', 'Helm, Kustomize and packaging Kubernetes apps', `
<p>Raw Kubernetes YAML repeats itself across environments. Two tools tame that.</p>
<ul><li><b>Helm</b> packages manifests as a <b>chart</b> with templates and a <code>values.yaml</code>. Each install is a named <b>release</b> that can be upgraded and <b>rolled back</b>.</li><li><b>Kustomize</b> keeps plain YAML and applies <b>overlays</b> (patches) per environment, built into <code>kubectl apply -k</code>.</li><li>Use <code>helm template</code> or <code>helm diff</code> to see the final YAML before installing.</li><li>Keep environment differences (replicas, hostnames) in values or overlays, never copy-pasted manifests.</li></ul>`, [
    ['What is a Helm release?', ['A named installed instance of a chart', 'A Docker image tag', 'A git branch', 'A Kubernetes node'], 0, 'You can upgrade or roll back a release.'],
    ['What does Kustomize use instead of templates?', ['Overlays that patch plain YAML', 'A scripting language', 'Docker layers', 'Environment variables only'], 0, 'Base manifests stay valid YAML; overlays change them per environment.'],
    ['Where do you put per-environment differences in Helm?', ['In values files', 'In the Dockerfile', 'In the chart name', 'In the node labels'], 0, 'Values override defaults without editing templates.'],
    ['What lets you see the generated YAML before installing?', ['helm template', 'helm rollback', 'kubectl delete', 'docker build'], 0, 'Rendering locally catches mistakes early.'],
    ['What command undoes a bad Helm upgrade?', ['helm rollback', 'helm lint', 'helm search', 'helm pull'], 0, 'Releases keep revision history.']]);

  M('service-mesh', 'Service meshes and sidecars', `
<p>In a microservice system, every service needs retries, timeouts, encryption and metrics. A <b>service mesh</b> moves this into the infrastructure instead of every codebase.</p>
<ul><li>A <b>sidecar proxy</b> (such as Envoy) runs beside each pod and handles its network traffic. A <b>control plane</b> configures all proxies.</li><li>Features: automatic <b>mTLS</b> between services, <b>traffic splitting</b> for canaries, retries and circuit breaking, and detailed request metrics and traces.</li><li>Cost: more moving parts, extra latency and memory per pod. Do not adopt a mesh for three services.</li></ul>`, [
    ['What is a sidecar proxy?', ['A helper container that handles a pod’s network traffic', 'A backup database', 'A load test tool', 'A type of firewall appliance'], 0, 'The application code stays unaware of it.'],
    ['What does a mesh typically provide automatically?', ['Mutual TLS between services', 'Source code review', 'Database schema changes', 'DNS registration'], 0, 'Encrypted, authenticated service-to-service traffic.'],
    ['What configures the proxies in a mesh?', ['The control plane', 'The container image', 'The browser', 'Each developer by hand'], 0, 'The control plane pushes policy to every proxy.'],
    ['Which is a real downside of a mesh?', ['Added complexity and resource use', 'It forbids HTTPS', 'It needs a mainframe', 'It cannot do metrics'], 0, 'Small systems rarely need one.'],
    ['How can a mesh help a canary release?', ['By splitting traffic by percentage', 'By editing the code', 'By deleting old pods', 'By increasing disk size'], 0, 'Send a small share of requests to the new version.']]);

  M('serverless-functions', 'Serverless functions and their limits', `
<p><b>Serverless</b> (functions as a service, such as AWS Lambda or Cloud Functions) runs your code only when an event arrives and bills per execution time. There are still servers, you just do not manage them.</p>
<ul><li>Great for spiky or rare work: webhooks, image resizing, scheduled jobs, glue between services.</li><li><b>Cold start</b>: the first call after idle time is slower while the runtime starts.</li><li>Limits: maximum run time, memory, payload size and <b>concurrency</b>. Functions must be <b>stateless</b>: keep state in a database or storage.</li><li>Make handlers <b>idempotent</b>; events can be delivered more than once.</li><li>Constant heavy load is often cheaper on plain servers or containers.</li></ul>`, [
    ['What is a cold start?', ['Extra delay when a function runs after being idle', 'A frozen database', 'A failed deployment', 'Low disk space'], 0, 'The platform must start a fresh runtime.'],
    ['Why should serverless handlers be idempotent?', ['Events can be delivered more than once', 'They run on one CPU', 'They are free', 'They cannot read files'], 0, 'Repeating an event must not double charge or double send.'],
    ['Where should a function keep state between calls?', ['In a database or object storage', 'In a global variable', 'In its log file', 'In memory on the same instance'], 0, 'Instances come and go; local memory is not reliable.'],
    ['Which workload suits serverless best?', ['Occasional or spiky event processing', 'A 24/7 high-traffic game server', 'A long video render', 'A database server'], 0, 'You pay only when it runs.'],
    ['Which is a typical serverless limit?', ['A maximum execution time', 'No network access', 'Only one language', 'No logging'], 0, 'Long jobs need other tools.']]);

  M('api-gateway', 'API gateways and edge services', `
<p>An <b>API gateway</b> sits in front of your services and is the single door for clients.</p>
<ul><li>Handles <b>authentication</b>, <b>rate limiting</b>, request routing, TLS, caching and request/response transformation in one place.</li><li>Gives clients <b>one stable address</b> while services behind it move or change.</li><li><b>Backend for frontend (BFF)</b>: a gateway tailored to one client type, such as mobile.</li><li>Risk: it becomes a bottleneck and single point of failure unless run redundantly, and business logic must not leak into it.</li><li>A <b>CDN</b> or edge function can serve cached or computed answers near the user.</li></ul>`, [
    ['What is a main job of an API gateway?', ['One entry point that handles auth, routing and limits', 'Storing all data', 'Compiling code', 'Replacing DNS'], 0, 'Shared concerns live in one place.'],
    ['What is a BFF?', ['A gateway made for one kind of client', 'A backup file format', 'A database index', 'A DNS record'], 0, 'It shapes data for that client, e.g. mobile.'],
    ['What risk does a gateway add if run as a single copy?', ['A single point of failure', 'Slower typing', 'Larger images', 'Weaker passwords'], 0, 'Run several copies behind a load balancer.'],
    ['Where should business rules live?', ['In the services, not the gateway', 'Only in the gateway', 'In the CDN', 'In DNS'], 0, 'A smart gateway becomes a hard-to-change monolith.'],
    ['Why do clients like a gateway?', ['A stable address while services change', 'It removes HTTPS', 'It deletes logs', 'It gives free hosting'], 0, 'Backends can move without clients noticing.']]);

  M('message-brokers', 'Kafka, RabbitMQ and queues compared', `
<p>Message systems let services talk without waiting for each other.</p>
<ul><li>A <b>queue</b> (RabbitMQ, SQS) delivers each message to <b>one</b> consumer, then removes it: good for work distribution.</li><li>A <b>log or topic</b> (Kafka) keeps messages in order for a retention period; many consumers each read at their <b>own offset</b> and can <b>replay</b>.</li><li><b>Pub/sub</b> sends a copy to every subscriber.</li><li><b>At-least-once</b> delivery is common, so consumers must be idempotent. A <b>dead-letter queue</b> catches messages that keep failing.</li><li>Ordering is usually guaranteed only <i>within a partition</i> or key, not across a whole topic.</li></ul>`, [
    ['How does a queue differ from a Kafka-style log?', ['A queue message goes to one consumer; a log can be re-read by many', 'They are identical', 'A log deletes messages instantly', 'A queue needs no consumers'], 0, 'Logs support replay and independent consumers.'],
    ['What is a dead-letter queue?', ['A place for messages that repeatedly fail', 'A backup of all messages', 'A queue for old users', 'A deleted topic'], 0, 'It lets you inspect failures without blocking the main flow.'],
    ['What does at-least-once delivery require of consumers?', ['Idempotent handling', 'Faster disks', 'Larger messages', 'Private networks'], 0, 'Duplicates will occur.'],
    ['What is a consumer offset?', ['Its position in the log', 'The message size', 'A network port', 'A retry delay'], 0, 'Each consumer remembers how far it has read.'],
    ['Where is ordering normally guaranteed?', ['Within a partition or key', 'Across the whole system', 'Never', 'Only for empty messages'], 0, 'Use the same key to keep related events in order.']]);

  M('nosql-types', 'The four kinds of NoSQL databases', `
<p>“NoSQL” covers several designs, each good at something different.</p>
<ul><li><b>Key-value</b> (Redis, DynamoDB): get or put a value by key. Very fast; great for caches and sessions.</li><li><b>Document</b> (MongoDB, Firestore): store JSON-like documents; flexible shape, good for content and catalogues.</li><li><b>Wide-column</b> (Cassandra): huge write volumes spread over many machines; you design tables around your queries.</li><li><b>Graph</b> (Neo4j): relationships are first-class; good for social networks and recommendations.</li><li>Many NoSQL systems trade some consistency for availability and scale (see CAP). Choose by your <b>access pattern</b>, not fashion.</li></ul>`, [
    ['Which type fits a shopping-cart session cache?', ['Key-value', 'Graph', 'Wide-column', 'Spreadsheet'], 0, 'Fast get and put by key.'],
    ['Which type models “friends of friends” best?', ['Graph', 'Key-value', 'Document', 'Log files'], 0, 'Traversing relationships is what graph databases do.'],
    ['What is a document database good at?', ['Flexible JSON-like records', 'Strict joins across hundreds of tables', 'Binary video only', 'Replacing DNS'], 0, 'The shape can differ between documents.'],
    ['How do you design Cassandra tables?', ['Around the queries you will run', 'Around normalised entities', 'Randomly', 'One table for everything'], 0, 'Query-first modelling.'],
    ['What should drive your database choice?', ['Your access pattern', 'The newest logo', 'Whatever is cheapest', 'The team’s favourite colour'], 0, 'Start from how the data will be read and written.']]);

  M('sql-joins-indexes', 'SQL joins and indexes', `
<p>Relational databases answer questions by combining tables.</p>
<ul><li><b>INNER JOIN</b>: only rows with a match on both sides. <b>LEFT JOIN</b>: every row from the left table, with NULLs where no match exists. <b>FULL OUTER</b> keeps unmatched rows from both.</li><li>An <b>index</b> is a sorted structure (usually a B-tree) that lets the database find rows without reading the whole table. Indexes speed up reads and slow down writes a little, and use space.</li><li>Index the columns you filter, join and sort on. <code>EXPLAIN</code> shows whether a query uses one.</li><li>Functions on a column (<code>WHERE lower(email) = …</code>) can prevent the index from being used.</li><li><b>Transactions</b> make several changes succeed or fail together (ACID).</li></ul>`, [
    ['What does a LEFT JOIN keep?', ['All rows from the left table', 'Only matching rows', 'Only unmatched rows', 'No rows'], 0, 'Unmatched right-side columns are NULL.'],
    ['What is an index for?', ['Finding rows without scanning the whole table', 'Encrypting data', 'Backing up data', 'Renaming columns'], 0, 'It works like a book’s index.'],
    ['What is the cost of too many indexes?', ['Slower writes and more storage', 'Wrong answers', 'Broken joins', 'Lost tables'], 0, 'Every write must update every index.'],
    ['Which command shows the query plan?', ['EXPLAIN', 'DROP', 'GRANT', 'TRUNCATE'], 0, 'It reveals scans, index use and join order.'],
    ['Why can WHERE lower(email) = … ignore a plain email index?', ['The function changes the indexed value', 'Indexes only work on numbers', 'lower() is illegal', 'Emails are too long'], 0, 'Use a functional index or store a normalised column.']]);

  M('git-advanced', 'Advanced Git: rebase, reflog and bisect', `
<p>Beyond add, commit and push:</p>
<ul><li><b>Merge</b> joins histories with a merge commit; <b>rebase</b> replays your commits on top of another branch for a straight line. Never rebase commits others already have.</li><li><b>reflog</b> records where HEAD has been, so “lost” commits after a bad reset can usually be recovered.</li><li><code>git bisect</code> binary-searches history to find the commit that introduced a bug.</li><li><code>git stash</code> shelves uncommitted work. <code>git cherry-pick</code> copies one commit. <code>git revert</code> makes a new commit that undoes an old one (safe for shared branches).</li><li><code>--force-with-lease</code> is a safer forced push than <code>--force</code>.</li></ul>`, [
    ['What does git bisect do?', ['Binary-searches history for the commit that broke something', 'Splits a file', 'Deletes old branches', 'Compresses the repo'], 0, 'You mark commits good or bad.'],
    ['Which command can rescue a commit after a bad reset?', ['git reflog', 'git clean', 'git blame', 'git tag'], 0, 'The reflog lists where HEAD pointed.'],
    ['Which is the safe way to undo a commit already pushed to a shared branch?', ['git revert', 'git reset --hard then force push', 'Delete the repository', 'git rebase everyone'], 0, 'Revert adds a new commit and rewrites nothing.'],
    ['When should you avoid rebasing?', ['On commits other people already pulled', 'On your own local branch', 'Before opening a pull request', 'When you want a linear history'], 0, 'Rewriting shared history breaks everyone else’s copies.'],
    ['What does git stash do?', ['Shelves uncommitted changes for later', 'Uploads to the cloud', 'Deletes untracked files', 'Signs a commit'], 0, 'Pop it to get the work back.']]);

  M('regex-essentials', 'Regular expressions essentials', `
<p>A <b>regular expression</b> describes a text pattern.</p>
<ul><li>Literals match themselves. <code>.</code> is any character; <code>\\d</code> a digit; <code>\\w</code> a word character; <code>\\s</code> whitespace.</li><li>Quantifiers: <code>*</code> zero or more, <code>+</code> one or more, <code>?</code> optional, <code>{2,4}</code> a range. They are <b>greedy</b>; add <code>?</code> to make them lazy.</li><li><code>^</code> and <code>$</code> anchor to the start and end. <code>[abc]</code> is a set; <code>(…)</code> groups and captures; <code>|</code> means or.</li><li><b>Catastrophic backtracking</b>: patterns like <code>(a+)+$</code> can take forever on bad input, a real denial-of-service risk.</li><li>Do not parse HTML or validate full email addresses with regex alone.</li></ul>`, [
    ['What does the + quantifier mean?', ['One or more', 'Zero or more', 'Exactly one', 'Optional'], 0, '“a+” matches a, aa, aaa…'],
    ['What do ^ and $ do?', ['Anchor to the start and end of the text', 'Match digits', 'Group text', 'Mean “or”'], 0, 'Without anchors a pattern can match anywhere inside the text.'],
    ['What is a greedy quantifier?', ['It matches as much as it can', 'It matches nothing', 'It is case-insensitive', 'It needs a group'], 0, 'Adding ? makes it match as little as possible.'],
    ['What is catastrophic backtracking?', ['A pattern that takes exponential time on some inputs', 'A syntax error', 'A missing anchor', 'A failed capture'], 0, 'Attackers can exploit it (ReDoS).'],
    ['What does (…) do?', ['Groups and captures part of the match', 'Comments the pattern', 'Negates a set', 'Repeats the match'], 0, 'Captured text can be reused.']]);

  M('bash-scripting', 'Bash scripting habits that prevent disasters', `
<p>Shell scripts glue the cloud together, and small mistakes there can be destructive.</p>
<ul><li>Start with <code>set -euo pipefail</code>: stop on errors, on unset variables, and on failures inside pipes.</li><li><b>Quote variables</b>: <code>"$file"</code>, never bare <code>$file</code>, or spaces split it into pieces. An empty unquoted variable in <code>rm -rf $DIR/</code> can delete far too much.</li><li>Use <code>[[ … ]]</code> for tests, <code>$(…)</code> for command substitution, and <code>trap</code> to clean up temp files.</li><li>Exit codes: 0 is success, anything else is failure; check them.</li><li>Run <code>shellcheck</code> on every script. For anything complex, switch to Python.</li></ul>`, [
    ['What does set -e do?', ['Stops the script when a command fails', 'Prints variables', 'Enables colour', 'Deletes temp files'], 0, 'Combined with -u and pipefail it catches many silent bugs.'],
    ['Why quote "$file"?', ['Spaces would otherwise split it into several words', 'It makes it faster', 'Quotes encrypt values', 'It is a comment'], 0, 'Unquoted expansion causes word splitting and globbing.'],
    ['What does exit code 0 mean?', ['Success', 'Failure', 'Timeout', 'Permission denied'], 0, 'Every other value signals an error.'],
    ['What does trap help with?', ['Running cleanup when the script exits', 'Catching network packets', 'Compressing files', 'Parsing JSON'], 0, 'For example removing temporary directories.'],
    ['Which tool lints shell scripts?', ['shellcheck', 'make', 'grep', 'cron'], 0, 'It finds quoting and portability mistakes.']]);

  M('python-packaging', 'Python environments and packaging', `
<p>“It works on my machine” is usually an environment problem.</p>
<ul><li>A <b>virtual environment</b> (<code>python -m venv .venv</code>) gives each project its own packages, so projects do not clash.</li><li><code>pip install</code> installs packages; pin exact versions in a <b>lock</b> or requirements file for reproducible builds. Tools such as <code>uv</code>, Poetry and pip-tools help.</li><li><code>pyproject.toml</code> is the modern place for project metadata, dependencies and tool settings.</li><li>Never install into the system Python; never commit <code>.venv</code>.</li><li>Check packages before installing: typo-squatting (a look-alike name) is a real supply-chain attack.</li></ul>`, [
    ['What does a virtual environment do?', ['Isolates a project’s packages', 'Speeds up Python', 'Compiles code to C', 'Hosts websites'], 0, 'Each project gets its own versions.'],
    ['Why pin exact dependency versions?', ['Builds become reproducible', 'Files get smaller', 'Python runs faster', 'It avoids tests'], 0, 'Otherwise a new release can silently change behaviour.'],
    ['Which file holds modern Python project metadata?', ['pyproject.toml', 'package.json', 'Makefile', 'Dockerfile'], 0, 'It also configures tools like linters.'],
    ['What is typo-squatting?', ['A malicious package with a look-alike name', 'A keyboard bug', 'A slow install', 'A merge conflict'], 0, 'Double-check the name before installing.'],
    ['Should .venv be committed to git?', ['No, it is rebuilt from the dependency file', 'Yes, always', 'Only on Mondays', 'Only for private repos'], 0, 'It is large and machine-specific.']]);

  M('node-ecosystem', 'The Node.js and npm ecosystem', `
<p>Node.js runs JavaScript outside the browser; <b>npm</b> is its package manager.</p>
<ul><li><code>package.json</code> lists dependencies; <code>package-lock.json</code> locks the exact versions. Use <code>npm ci</code> in pipelines for a clean, reproducible install.</li><li><b>dependencies</b> are needed at runtime; <b>devDependencies</b> only for building and testing.</li><li><code>npm audit</code> reports known vulnerabilities. A huge dependency tree is a large attack surface (the “left-pad” and malicious-package incidents).</li><li><b>Semantic version ranges</b>: <code>^1.2.3</code> allows minor and patch updates; <code>~1.2.3</code> only patches.</li><li>Run install scripts with care; review before adding unfamiliar packages.</li></ul>`, [
    ['Which command gives a clean reproducible install in CI?', ['npm ci', 'npm start', 'npm publish', 'npm init'], 0, 'It installs exactly what the lock file says.'],
    ['What does ^1.2.3 allow?', ['Minor and patch updates (1.x.x)', 'Only 1.2.3', 'Any major version', 'Only patches'], 0, 'Breaking changes stay out.'],
    ['What is package-lock.json for?', ['Locking exact versions', 'Storing passwords', 'Listing scripts', 'Caching images'], 0, 'Everyone gets the same tree.'],
    ['What does npm audit do?', ['Reports known vulnerabilities in dependencies', 'Deletes unused code', 'Runs tests', 'Formats files'], 0, 'Review findings; not all are exploitable.'],
    ['Which dependencies are only for building and testing?', ['devDependencies', 'dependencies', 'peerDependencies only', 'None'], 0, 'They are left out of production installs.']]);

  M('testing-pyramid', 'The testing pyramid and what to test', `
<p>Tests are a safety net. The classic shape is a <b>pyramid</b>:</p>
<ul><li><b>Unit tests</b> (many): small, fast, test one function in isolation.</li><li><b>Integration tests</b> (some): check that parts work together, such as code with a real database.</li><li><b>End-to-end tests</b> (few): drive the whole system like a user; slow and fragile, so keep them to critical journeys.</li><li>Good tests are <b>deterministic</b> (no randomness, real clocks or network), <b>independent</b> and named for the behaviour they protect. A flaky test teaches people to ignore failures.</li><li><b>Mocks</b> replace slow or external parts; over-mocking tests the mock, not the code. <b>Test-driven development</b> writes the failing test first.</li></ul>`, [
    ['Which tests should you have the most of?', ['Unit tests', 'End-to-end tests', 'Manual tests', 'Load tests'], 0, 'They are fast and pinpoint failures.'],
    ['Why are flaky tests harmful?', ['People learn to ignore red builds', 'They run too fast', 'They use too little memory', 'They cannot be fixed'], 0, 'Fix or quarantine them quickly.'],
    ['What is an integration test?', ['Checks several parts working together', 'Tests one function alone', 'Checks the colours', 'Measures memory'], 0, 'For example the app talking to a test database.'],
    ['What is the risk of over-mocking?', ['You test the mock instead of real behaviour', 'Tests run too slowly', 'The code gets longer', 'Nothing'], 0, 'Mock only what is slow or external.'],
    ['What does TDD start with?', ['A failing test', 'A deployment', 'A code review', 'A database'], 0, 'Red, green, refactor.']]);

  M('design-patterns', 'Common design patterns', `
<p>Design patterns are named solutions to recurring problems.</p>
<ul><li><b>Factory</b>: a function that creates objects so callers do not choose the exact class.</li><li><b>Singleton</b>: exactly one instance (use sparingly; it is global state).</li><li><b>Observer</b> (events, pub/sub): objects subscribe and are told when something changes.</li><li><b>Strategy</b>: swap an algorithm (such as a sorting or pricing rule) behind one interface.</li><li><b>Adapter</b>: wraps an incompatible interface so it fits. <b>Decorator</b>: adds behaviour by wrapping.</li><li><b>Dependency injection</b>: pass collaborators in instead of creating them inside, which makes testing easy. Do not force a pattern where a simple function will do.</li></ul>`, [
    ['What problem does Observer solve?', ['Telling many listeners when something changes', 'Sorting data', 'Encrypting files', 'Building images'], 0, 'It is the basis of event systems.'],
    ['What is dependency injection?', ['Passing collaborators in rather than creating them inside', 'Installing packages', 'Injecting SQL', 'A kind of virus scan'], 0, 'It lets tests supply fakes.'],
    ['What does Strategy let you do?', ['Swap an algorithm behind one interface', 'Delete a class', 'Create threads', 'Cache pages'], 0, 'Different pricing rules, for example.'],
    ['What does an Adapter do?', ['Makes an incompatible interface fit', 'Adds a database', 'Speeds up loops', 'Compresses data'], 0, 'Useful around third-party libraries.'],
    ['Why use Singleton sparingly?', ['It is hidden global state that is hard to test', 'It uses too much disk', 'It is illegal in Python', 'It cannot be created'], 0, 'Prefer passing the object in.']]);

  M('microservices-vs-monolith', 'Microservices versus the monolith', `
<p>A <b>monolith</b> is one deployable application; <b>microservices</b> split a system into small services that deploy independently.</p>
<ul><li>Monolith strengths: simple to build, test and debug; one deployment; fast in-process calls. A <b>modular monolith</b> keeps clear internal boundaries.</li><li>Microservices strengths: teams deploy and scale parts independently; failures can be isolated; different technologies per service.</li><li>Microservices costs: network calls fail and are slow, distributed data is hard (no easy transactions), many deployments, tracing and testing are harder.</li><li>Most teams should <b>start with a well-structured monolith</b> and split only when a real pain (team size, scaling hot spots) appears.</li></ul>`, [
    ['What is a modular monolith?', ['One deployable app with strong internal boundaries', 'Many tiny servers', 'A type of container', 'A database backup'], 0, 'It keeps simplicity while preparing for a future split.'],
    ['What new problem do microservices add?', ['Network failures and distributed data', 'Syntax errors', 'Slower typing', 'Larger fonts'], 0, 'Calls between services can fail or be slow.'],
    ['When is splitting into services most justified?', ['When teams or scaling hot spots genuinely need independence', 'Always at the start', 'Never', 'When the code is short'], 0, 'Do not pay the cost before you feel the pain.'],
    ['Why is a transaction across two services hard?', ['Each has its own database', 'SQL forbids it', 'It needs a mainframe', 'Networks are encrypted'], 0, 'You need patterns such as sagas or eventual consistency.'],
    ['Which is a monolith advantage?', ['Simple debugging and one deployment', 'Independent scaling of every part', 'Language freedom per team', 'No coupling at all'], 0, 'Everything runs in one process.']]);

  M('http-status-codes', 'HTTP status codes and methods', `
<p>Status codes tell a client what happened.</p>
<ul><li><b>2xx</b> success: 200 OK, 201 Created, 204 No Content. <b>3xx</b> redirect: 301 permanent, 302/307 temporary, 304 Not Modified.</li><li><b>4xx</b> the client’s fault: 400 bad request, 401 not authenticated, 403 not allowed, 404 not found, 409 conflict, 422 invalid content, 429 too many requests.</li><li><b>5xx</b> the server’s fault: 500 error, 502 bad gateway, 503 unavailable, 504 gateway timeout.</li><li>Methods: <b>GET</b> reads (safe), <b>POST</b> creates, <b>PUT</b> replaces, <b>PATCH</b> changes part, <b>DELETE</b> removes. GET, PUT and DELETE are <b>idempotent</b> (repeating them has the same effect as once).</li></ul>`, [
    ['What is the difference between 401 and 403?', ['401: not signed in; 403: signed in but not allowed', 'They are identical', '401: server error; 403: redirect', '401: not found; 403: too large'], 0, 'Authentication versus authorisation.'],
    ['Which code means too many requests?', ['429', '404', '301', '502'], 0, 'Send Retry-After to say when to try again.'],
    ['Which family means the server failed?', ['5xx', '2xx', '3xx', '4xx'], 0, '502, 503 and 504 often point at a gateway or overloaded service.'],
    ['Which method is NOT idempotent?', ['POST', 'GET', 'PUT', 'DELETE'], 0, 'Posting twice can create two items.'],
    ['What does 304 mean?', ['Not modified, use your cached copy', 'Page moved forever', 'Created', 'Forbidden'], 0, 'It saves bandwidth with ETag or Last-Modified.']]);

  M('websockets-sse', 'WebSockets, SSE and long polling', `
<p>Plain HTTP is request and response. For live updates there are options.</p>
<ul><li><b>Polling</b>: ask again every few seconds. Simple, wasteful.</li><li><b>Long polling</b>: the server holds the request open until it has news.</li><li><b>Server-Sent Events (SSE)</b>: one-way stream from server to browser over HTTP, with automatic reconnect. Ideal for notifications and live feeds.</li><li><b>WebSockets</b>: one persistent two-way connection. Best for chat, games and collaboration.</li><li>All keep connections open, so servers need to handle many at once, and load balancers need suitable timeouts. Always plan for <b>reconnects</b> and missed messages.</li></ul>`, [
    ['Which technology is one-way from server to browser?', ['Server-Sent Events', 'WebSockets', 'FTP', 'DNS'], 0, 'SSE is simple and reconnects by itself.'],
    ['Which fits a real-time chat best?', ['WebSockets', 'Polling once a day', 'Email', 'RSS'], 0, 'Both sides can send at any time.'],
    ['What is long polling?', ['The server holds the request until it has data', 'A slow DNS lookup', 'A very long URL', 'A cron job'], 0, 'It reduces empty responses.'],
    ['What must a live client always handle?', ['Reconnecting and catching up on missed messages', 'Printing', 'Compiling', 'Changing the font'], 0, 'Connections drop on phones and Wi-Fi all the time.'],
    ['What is a cost of many open connections?', ['Server memory and file descriptors', 'Bigger images', 'Slower typing', 'More colours'], 0, 'Plan capacity and timeouts.']]);

  M('auth-sessions-jwt', 'Sessions, cookies and JWTs', `
<p>HTTP forgets you between requests, so apps remember logins in one of two ways.</p>
<ul><li><b>Server sessions</b>: the server stores your state and gives the browser a random <b>session ID</b> in a cookie. Easy to revoke.</li><li><b>JWT</b> (JSON Web Token): a signed token that carries claims (user id, expiry). The server verifies the signature without a lookup, but a stolen token works until it expires, so keep lifetimes short and use refresh tokens.</li><li>A JWT is <b>signed, not encrypted</b>: anyone can read its contents. Never put secrets inside.</li><li>Cookie flags: <code>HttpOnly</code> (scripts cannot read it), <code>Secure</code> (HTTPS only), <code>SameSite</code> (limits cross-site sending, helping against CSRF).</li><li>Always verify the algorithm and the signature, expiry and audience.</li></ul>`, [
    ['Is the content of a standard JWT secret?', ['No, it is only signed so anyone can read it', 'Yes, always encrypted', 'Only in Chrome', 'Only for admins'], 0, 'Do not store passwords in it.'],
    ['What does the HttpOnly cookie flag do?', ['Stops page scripts from reading the cookie', 'Forces HTTP', 'Deletes the cookie daily', 'Encrypts it'], 0, 'It limits damage from cross-site scripting.'],
    ['What is a downside of JWTs?', ['Hard to revoke before they expire', 'They need a database lookup every time', 'They are too short', 'They cannot carry a user id'], 0, 'Use short lifetimes.'],
    ['What does SameSite help prevent?', ['Cross-site request forgery', 'Slow pages', 'DNS spoofing', 'Disk errors'], 0, 'The browser limits when it sends the cookie across sites.'],
    ['What must you check when verifying a JWT?', ['Signature, expiry and audience', 'Only the colour', 'Only its length', 'Nothing'], 0, 'Reject tokens that fail any check.']]);

  M('owasp-secure-coding', 'Secure coding: the OWASP essentials', `
<p>Most breaches use well-known mistakes. The <b>OWASP Top 10</b> lists them.</p>
<ul><li><b>Injection</b> (SQL, command): never build queries from user text; use <b>parameterised queries</b>.</li><li><b>Broken access control</b>: always check that <i>this user</i> may touch <i>this object</i> on the server.</li><li><b>XSS</b>: escape output; use a Content-Security-Policy. <b>CSRF</b>: SameSite cookies and tokens.</li><li><b>Sensitive data exposure</b>: HTTPS, hashed passwords (bcrypt, scrypt or Argon2), no secrets in code or logs.</li><li><b>Vulnerable components</b>: keep dependencies updated. <b>Security misconfiguration</b>: remove default passwords and debug pages.</li><li>Validate input on the server; treat everything from the client as untrusted.</li></ul>`, [
    ['What is the right defence against SQL injection?', ['Parameterised queries', 'Hiding the form', 'Longer passwords', 'Bigger servers'], 0, 'Data is kept separate from the query text.'],
    ['What is broken access control?', ['A user can reach data or actions they should not', 'A weak Wi-Fi password', 'A slow query', 'A missing image'], 0, 'Check ownership on every request.'],
    ['How should passwords be stored?', ['Hashed with a slow algorithm such as bcrypt or Argon2', 'In plain text', 'Encrypted with a shared key in code', 'In the URL'], 0, 'Slow hashes make guessing expensive.'],
    ['What reduces cross-site scripting?', ['Escaping output and a Content-Security-Policy', 'Using bigger fonts', 'Disabling cookies for everyone', 'Using GET only'], 0, 'Treat user text as data, never as HTML.'],
    ['Where must input validation happen?', ['On the server', 'Only in the browser', 'Nowhere', 'Only in the database'], 0, 'Browser checks can be skipped by an attacker.']]);

  M('cloud-networking', 'Cloud networking: VPCs, subnets and gateways', `
<p>Cloud networks are virtual, but follow the same ideas as real ones.</p>
<ul><li>A <b>VPC</b> is your private network in the cloud, with a CIDR range. It is split into <b>subnets</b>, usually one per availability zone.</li><li><b>Public subnets</b> have a route to an <b>internet gateway</b>; <b>private subnets</b> do not. Put databases and internal services in private subnets.</li><li>A <b>NAT gateway</b> lets private machines make outbound requests without being reachable from the internet.</li><li><b>Security groups</b> are stateful firewalls on each instance; <b>network ACLs</b> are stateless rules on a subnet.</li><li><b>Peering</b> or a <b>transit gateway</b> connects networks; a <b>VPN</b> or private link connects to offices. CIDR ranges that overlap cannot be peered.</li></ul>`, [
    ['Where should a database normally live?', ['In a private subnet', 'In a public subnet open to the world', 'On the internet gateway', 'Inside DNS'], 0, 'No direct route from the internet.'],
    ['What does a NAT gateway do?', ['Lets private machines reach the internet outbound', 'Encrypts the disk', 'Hosts websites', 'Sets passwords'], 0, 'Inbound connections from the internet are not allowed.'],
    ['What is a security group?', ['A stateful firewall attached to instances', 'A user group', 'A billing alert', 'A DNS zone'], 0, 'Replies to allowed traffic are automatically allowed.'],
    ['Why must peered VPC ranges not overlap?', ['Routing would be ambiguous', 'It costs more', 'DNS breaks', 'It is slower'], 0, 'Plan CIDRs before you build.'],
    ['What makes a subnet public?', ['A route to an internet gateway', 'Its name', 'The number of servers', 'The colour in the console'], 0, 'Routing, not naming, decides.']]);

  M('cloud-storage-types', 'Object, block and file storage', `
<p>Clouds offer three kinds of storage.</p>
<ul><li><b>Object storage</b> (S3, Cloud Storage, Blob): store files as objects in flat buckets, accessed over HTTP. Cheap, nearly unlimited, great for backups, images, logs and static sites. Not a normal disk: objects are replaced whole.</li><li><b>Block storage</b> (EBS, persistent disks): a virtual hard drive attached to one machine. Fast; used for databases and operating systems.</li><li><b>File storage</b> (EFS, NFS, Azure Files): a shared folder many machines mount at once.</li><li><b>Storage classes</b> trade price against access speed: hot, infrequent, archive. <b>Lifecycle rules</b> move or delete old objects automatically. Enable <b>versioning</b> to recover from deletions.</li></ul>`, [
    ['Which storage suits a database’s disk?', ['Block storage', 'Object storage', 'Email', 'DNS'], 0, 'Low-latency reads and writes to a drive.'],
    ['Which suits hosting millions of images cheaply?', ['Object storage', 'Block storage', 'RAM', 'A CD'], 0, 'Flat, cheap and served over HTTP.'],
    ['What is a shared folder many servers mount?', ['File storage', 'Object storage', 'Block storage', 'Cache'], 0, 'NFS-style access.'],
    ['What do lifecycle rules do?', ['Move or delete objects automatically as they age', 'Encrypt traffic', 'Restart servers', 'Rename buckets'], 0, 'They save money on old data.'],
    ['What does versioning protect against?', ['Accidental overwrite or deletion', 'Network lag', 'Hot CPUs', 'DNS errors'], 0, 'Old versions can be restored.']]);

  M('iac-secrets-gitops', 'GitOps and managing secrets', `
<p><b>GitOps</b> makes git the source of truth for what runs. A tool (Argo CD, Flux) watches the repository and makes the cluster match it; changes happen through pull requests, giving review, history and easy rollback.</p>
<ul><li>You never <code>kubectl apply</code> by hand in production; if reality drifts, the controller corrects it.</li><li><b>Secrets must not live in git as plain text.</b> Options: a secret manager (Vault, cloud KMS) referenced at runtime; <b>sealed or encrypted secrets</b> (SOPS, Sealed Secrets) safe to commit; or an operator that syncs from the manager.</li><li>Rotate secrets and give each service its own least-privilege credential.</li><li>Scan commits for leaked keys (secret scanning) and rotate immediately if one leaks, even after deleting it from history.</li></ul>`, [
    ['What is the source of truth in GitOps?', ['A git repository', 'A person’s memory', 'The production server', 'A spreadsheet'], 0, 'The cluster is made to match it.'],
    ['What should you do if a key is committed by mistake?', ['Rotate it immediately', 'Ignore it if the commit is old', 'Delete the file only', 'Tell nobody'], 0, 'History and forks may keep copies.'],
    ['Which is a safe way to keep secrets with your code?', ['Encrypt them (for example SOPS) or reference a secret manager', 'Plain text in a private repo', 'In the README', 'In a public gist'], 0, 'Encrypted values are safe to commit.'],
    ['What does the GitOps controller do on drift?', ['Corrects the cluster back to the repo state', 'Deletes the repo', 'Pauses forever', 'Emails the CEO'], 0, 'Manual changes get reverted.'],
    ['Why give each service its own credential?', ['Least privilege and easier revocation', 'Fewer files', 'Faster logins', 'It is required by Git'], 0, 'One leak does not expose everything.']]);

  M('cloud-cost-finops', 'FinOps: controlling cloud spend', `
<p>The cloud makes spending easy and invisible. <b>FinOps</b> brings engineers and finance together to manage it.</p>
<ul><li><b>Tag</b> every resource (team, project, environment) so costs can be allocated. Untagged spend is unexplained spend.</li><li>Set <b>budgets and alerts</b> before you need them.</li><li><b>Right-size</b>: most servers are far bigger than their load. Turn off dev and test environments out of hours.</li><li>Commit for discounts: <b>reserved instances or savings plans</b> for steady load; <b>spot or preemptible</b> instances (up to ~70–90% cheaper) for interruptible work.</li><li>Hidden costs: <b>data egress</b> (traffic leaving the cloud), idle load balancers, unattached disks, old snapshots, and logs kept forever.</li></ul>`, [
    ['Why tag resources?', ['To allocate and understand costs', 'To make them faster', 'To encrypt them', 'To rename regions'], 0, 'You cannot manage what you cannot attribute.'],
    ['Which instances are cheap but can be taken away?', ['Spot or preemptible', 'Reserved', 'On-demand', 'Dedicated hosts'], 0, 'Use them for fault-tolerant batch work.'],
    ['What is egress?', ['Data leaving the cloud provider’s network', 'A login', 'A backup', 'A region name'], 0, 'It is often billed per GB.'],
    ['What is right-sizing?', ['Matching machine size to real load', 'Buying the biggest machine', 'Removing tags', 'Adding replicas'], 0, 'Check CPU and memory utilisation.'],
    ['Which is a common hidden waste?', ['Unattached disks and idle load balancers', 'Short variable names', 'Small images', 'Open tickets'], 0, 'Review and delete regularly.']]);

  M('big-o-data-structures', 'Big-O and choosing data structures', `
<p><b>Big-O</b> describes how work grows as input grows.</p>
<ul><li><b>O(1)</b> constant (array index, hash lookup average). <b>O(log n)</b> halves the problem each step (binary search). <b>O(n)</b> one pass. <b>O(n log n)</b> good sorting. <b>O(n²)</b> nested loops: fine for 100 items, painful for a million.</li><li><b>Array/list</b>: fast by index, slow to insert in the middle. <b>Hash map/set</b>: fast lookup, no order. <b>Stack</b> (last in, first out) and <b>queue</b> (first in, first out). <b>Heap</b>: fast min or max. <b>Tree</b>: ordered data with log n search. <b>Graph</b>: networks of links.</li><li>Choosing a hash set to test “have I seen this?” often turns an O(n²) loop into O(n).</li></ul>`, [
    ['What is binary search’s complexity?', ['O(log n)', 'O(n)', 'O(n²)', 'O(1)'], 0, 'Each step halves the range.'],
    ['Which structure gives fast average lookup by key?', ['Hash map', 'Linked list', 'Stack', 'Queue'], 0, 'Average O(1).'],
    ['What do two nested loops over n items usually cost?', ['O(n²)', 'O(1)', 'O(log n)', 'O(n)'], 0, 'Work grows with the square of n.'],
    ['Which structure is last-in, first-out?', ['Stack', 'Queue', 'Heap', 'Hash set'], 0, 'Like a pile of plates.'],
    ['How can a set speed up duplicate detection?', ['Constant-time “seen before?” checks', 'It sorts the data', 'It compresses data', 'It deletes duplicates automatically'], 0, 'One pass with a set is O(n).']]);
})();
