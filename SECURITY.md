# Security audit — Nova Code Forge 26.0 (first published in 16.0)

Scope: `main.js` (Electron main process), `preload.js` (the `window.desktop` bridge), the `forge://` protocol, the renderer code in `app/` (HTML injection paths, plugin loader, preview frames), build scripts, dependencies and a secrets scan.

Nova Code Forge is a code editor, so by design the editor page can read and write files and run programs. The audit therefore focuses on **keeping untrusted content away from that power**.

## What was already good
- `contextIsolation: true`, `nodeIntegration: false`; the preload exposes a fixed list of functions, not raw `ipcRenderer`.
- `forge://ws/` (the open folder) and `forge://app/` block `..` path traversal.
- Previews (HTML, Markdown, playground) run in `sandbox` iframes without `allow-same-origin`, so they cannot reach the editor or `window.desktop`.
- Every dynamic file name, path and label inserted with `innerHTML` goes through `esc()`.
- `shell.openExternal` only accepts `http(s)` URLs; navigation away from `forge://app/` is blocked.
- Deleting uses the Recycle Bin (`trashItem`), not a hard delete. Plugin ids are validated before install. The code has no committed secrets.

## Findings and fixes
| # | Severity | Finding | Status |
|---|---|---|---|
| 1 | Medium | IPC handlers did not check who was calling. Any frame that ever got the bridge could use file and process channels. | **Fixed**: every `ipcMain.handle/on` now rejects senders that are not `forge://app/`. |
| 2 | Medium | The renderer was not sandboxed (`sandbox` off). | **Fixed**: `sandbox: true`, `webSecurity`, `allowRunningInsecureContent: false`, `webviewTag: false`; webviews cannot be attached. |
| 3 | Medium | `shell.openPath` would launch any file, including programs and scripts. | **Fixed**: refuses `.exe .bat .cmd .ps1 .vbs .msi .lnk .jar .sh .app .desktop` and similar. |
| 4 | Low | No permission policy (camera, location, notifications could be requested by previews). | **Fixed**: all denied; only the editor may use the clipboard. |
| 5 | Low | The Markdown tool tried to sanitise HTML with regular expressions (bypassable with `<img/onerror=…>`), inside the editor page. | **Fixed**: output now renders in a fully sandboxed iframe with scripts disabled. |
| 6 | Low | No Content-Security-Policy. | **Partly fixed**: `object-src 'none'; base-uri 'self'; frame-ancestors 'none'` on the editor. A strict `script-src` is not possible yet because Monaco and the editor use inline scripts and `eval`; this is a known limit. |

## Also reviewed (17.0)
- **Chrome extension:** Manifest V3 with only `storage`, `unlimitedStorage` and `contextMenus`; the app runs in a sandboxed page, with no host permissions and no remote code. Nothing to change.
- **Web/PWA build:** the service worker caches only same-origin files; no secrets, tokens or analytics are included. The online version runs entirely in the visitor's browser.
- **Secrets scan:** no keys, tokens or private keys found in source, scaffolds or docs.
- **New 17.0 code:** the security tools only read text typed or pasted by the user and render results with `textContent`; no network calls.

## Also reviewed (19.1: Lua)
- **Lua engine:** Fengari 0.1.4 (MIT), a Lua 5.3 virtual machine written in JavaScript, bundled in `app/vendor/`. It runs inside the page (no native code, no processes). Lesson code is run with the `io` library and `os.execute/exit/remove/rename/getenv/tmpname`, `dofile`, `loadfile` and `package.loadlib`, `require` and any `js` bridge removed (verified: `require("js")` fails), and an instruction-count hook aborts runs that take longer than 3 seconds. Fengari has no file or network access in the browser. The engine loads only when a Lua lesson is first checked.
- **Residual note:** a Lua lesson runs on the editor page's thread, so a very heavy script could briefly slow the page until the time limit stops it; it cannot reach the `window.desktop` bridge except through objects the page passes in (none are passed).

## Accepted risks (by design)
- **File and process access.** `fs:*`, `proc:*` and `sql:query` accept any path or command from the editor page. That is what a code editor and terminal are. The protection is that only the editor page can call them (finding 1) and untrusted content is sandboxed.
- **Plugins are fully trusted.** A plugin runs inside the editor with the whole `window.desktop` API. The install dialog warns about this; only install plugins you have read.
- **HTTP client** can reach localhost and private addresses, because developers need that. Do not paste requests you do not understand.
- **Integrated terminal** on Windows uses PowerShell with `-ExecutionPolicy Bypass` so student scripts run; it runs only commands the user types.

## Dependencies
- `npm audit --omit=dev`: **0 vulnerabilities** (the app has no runtime dependencies).
- **Electron upgraded 33 → 45.6.0 (Chromium 156) in 18.0.** This clears the high-severity Electron advisories reported in 16.0. The renderer sandbox, IPC sender checks and permission lockdown were re-tested on the new engine.
- Remaining `npm audit` items (moderate/high) are transitive dependencies of the **build tooling** (`minimatch`, `tar` inside electron-builder). They run only on the maintainer's machine while packaging, process the project's own files, and are not shipped inside the app. They will be cleared as electron-builder updates them.

## Reporting
Found something? Open a GitHub issue (for anything low-risk) or use GitHub's private vulnerability reporting on the repository.

## Also reviewed (19.2: levels)
The level filters and badges only read lesson metadata and write one small setting (`fc.lvFilter`); all lesson text is inserted through the existing escaped renderers. The 120 new lessons are static data run by the existing sandboxed runners (JS worker, Python, Fengari for Lua, sqlite for SQL).

## 26.0: SQL playground and more cheat sheets

- 26.0 adds 15 labs and 20 cheat sheets (static text) and a **SQL playground**: a small in-memory SELECT engine that runs only on the user’s computer. It does not connect to any database and makes no network requests. Tables are whatever the user pastes into the dialog; nothing is saved.
- No other feature changed. The network features remain those listed under 25.0 and 23.0, each started by the user.
- The Developer Mode lock remains a **local convenience lock, not a security boundary**.

## 25.0: more tools, library, and public-GitHub checks

- 25.0 adds lessons, quizzes, guides, glossary terms, 23 more toolbox tools, 24 more cheat sheets and 21 more config generators. **These run on the user’s computer and make no network requests.**
- **New network features (all started by the user, public GitHub API only):** *Repository health check* and *Release tracker* read public repository data from `api.github.com` (no token is sent; GitHub allows 60 requests an hour without one). *Share a snippet as a Gist link* only copies text and opens gist.github.com in the browser; the app uploads nothing.
- The tracker saves the list of repository names the user typed in local storage. Nothing else is stored or sent.
- There is still no server of ours. The Developer Mode lock remains a **local convenience lock, not a security boundary**.

## 24.0: Developer Mode tools, library and snippet vault

- 24.0 adds lessons, quizzes, guides and glossary terms, 37 more toolbox tools, a Reference Library (static cheat sheets), a Snippet Vault and 36 more config generators. **All of these run on the user’s computer and make no network requests.** The only network features remain the ones from 23.0 (GitHub console, Gist sync, status checker and DNS lookup), each started by the user.
- **Snippet Vault:** snippets are stored in local storage on that computer and are included in Gist sync if the user turns sync on. The dialog tells users not to store passwords or keys in snippets; the app does not scan them.
- **TOTP, JWT and password tools** compute everything locally. The dialogs warn users not to paste real production secrets into any tool.
- The Developer Mode lock is unchanged: a **local convenience lock, not a security boundary**.

## 23.0: cloud lessons, Developer Mode and online tools

- 23.0 adds lessons, quizzes, guides and glossary terms, plus a **Developer Mode** with network-capable tools: a GitHub console, Gist sync, saved API requests, a URL status checker and a DNS lookup. Nothing runs automatically; every request is started by the user.
- **Developer Mode password:** chosen by the user in the app and never stored. Only a random salt and a PBKDF2-SHA-256 hash (200,000 rounds) are kept in local storage, with growing delays after wrong guesses and an automatic lock after 30 idle minutes. This is a **local convenience lock, not a security boundary**: anyone with access to the browser storage on that computer can reset it.
- **GitHub token:** if the user chooses to enter one, it is kept in local storage on that computer only (lightly obscured, **not encrypted**) and sent only to api.github.com. The documentation tells users to use a fine-grained token with minimum scopes and an expiry, and offers a Forget button and a reset command.
- **Gist sync** uploads study progress (completed lessons, notes, review state, exam scores) to a secret gist on the user’s own GitHub account. Settings, AI keys and the GitHub token are excluded. Pulling asks before overwriting local progress.
- **Share links** put compressed code in the link itself (nothing is uploaded) and show shared code for review before anything is opened; shared code is never run automatically.
- The **DNS lookup** sends the typed name to cloudflare-dns.com, and the **status checker** requests only URLs the user types. Both are described in the dialog.
- All displayed values from the network and from shared links are HTML-escaped before display.

## 22.0: lessons, quizzes and study tools

- 22.0 adds lessons, quizzes, guides, glossary terms, learning paths and three small dialogs (full mock exam, milestones with a printable certificate, capstone checklists). It adds no new permissions, no new network access and no new plugin API.
- The only new data stored is capstone checkbox state, exam scores and missed-question counts, in the app’s local storage on the user’s own computer. Nothing is sent anywhere.
- The certificate is built in a new browser window from the user’s own typed name (HTML-escaped) and local progress; it is not an accredited qualification.
- The security-lab lessons teach defence only and run in the same lesson sandbox as before.

## 21.0: lessons, knowledge bases and study tools

- 21.0 adds lessons, quizzes, guides, a glossary, learning paths and eight small dialogs (glossary search, flashcards, exam mode, skill check, weak-spot review, skill profile, daily challenge, study planner). It adds no new permissions, no new network access and no new plugin API.
- The only data the new dialogs store is study progress (flashcard boxes, exam scores, missed-question counts, a daily-challenge streak), in the app’s local storage on the user’s own computer. Nothing is sent anywhere.
- Lesson code runs in the same sandbox as before. Question and glossary text is inserted into dialogs from the app’s own bundled data, not from outside sources.

## 20.0: lessons and local tools

- 20.0 adds lessons, quizzes, guides, learning paths and six small dialogs (dashboard, mock-interview timer, pattern chooser, hiring checklist, frame-budget calculator, cheat sheet). It adds no new permissions, no new network access and no new plugin API.
- The only data the new dialogs store is the hiring-checklist ticks, in the app’s local storage on the user’s own computer.
- Lesson code runs in the same sandbox as before. The security-related lessons are defensive (rate limiting, hashing, input validation).

## 19.9.1: fixes and reference tools

- 19.9.1 corrects one quiz question, adds translations and two cheat-sheet dialogs. It adds no new permissions, no new network access and no new plugin API.
- The local app server now answers a missing file with a plain 404 instead of an unhandled error. The Linux tar.gz keeps its executable permissions.

## 19.9: lessons only

- 19.9 adds lessons, quizzes, drills, guides and learning paths. It adds no new permissions, no new network access and no new plugin API. Lesson code runs in the same sandbox as before.
- The security lessons added are defensive (input validation, parameterised queries, password hashing, secret handling).

## 19.8: default cloud server and new tools

- The app can fetch a small public file (`cloud.json`) from the project site to pre-fill a default Nova Cloud server. It is fetched only when you open the Cloud tab, contains only a web address, and you can type any other server instead. Nothing is uploaded until you sign in.
- The default server is a Cloudflare Worker (`cloud/worker/worker.mjs`, the same API as `cloud/server.mjs`): PBKDF2-SHA-256 password hashes with per-user salts, hashed revocable session tokens, rate limits and quotas. Use end-to-end encryption if you do not want the server to be able to read your progress.
- New plugins request no file, terminal or network permissions. New tools (hash, password generator, regex tester) run on your device with the browser’s built-in crypto.

## 19.7: Nova Cloud

- Optional and self-hosted: the app talks only to the server address you enter, and only over https (or localhost). Nothing is sent anywhere by default.
- Server (`cloud/server.mjs`): scrypt password hashes with per-user salts, 256-bit random session tokens stored only as SHA-256 and revocable (sign-out, password change), per-IP and per-name rate limits with temporary lock-out, request size limits, per-account quotas (20 profiles, 8 MB each, 50 MB total), profile ids restricted to `[\w-]`, files written atomically, no cookies (bearer tokens, so no CSRF), 21 automated checks in `cloud/test.mjs`.
- Optional end-to-end encryption in the app (AES-256-GCM, PBKDF2-SHA-256 250,000 rounds): the passphrase never leaves the device, so the server stores only ciphertext.
- The session token is kept in the browser’s local storage on your device; sign out to remove it. Run the server behind HTTPS; passwords travel in the request body.
- 19.6.1 fixed PIN, rename and backup passphrase dialogs that silently failed in the desktop app (Electron has no `prompt()`).

## 19.6: accounts and backups

- PINs are salted SHA-256 hashes and still only deter casual access on a shared device; they are not encryption. Five wrong tries now lock a profile (30 s, doubling, max 1 h), a one-time recovery code is stored hashed, and an optional idle auto-lock re-locks the profile. The lock screen ignores Esc and outside clicks.
- Backups are encrypted in the browser with AES-256-GCM; the key comes from your passphrase through PBKDF2-SHA-256 (250,000 rounds). The passphrase is never stored or sent. Restoring creates new profiles and never overwrites existing ones.
- The activity log and restore points stay in this device’s local storage. The sync server (optional, self-hosted) now binds to 127.0.0.1 by default.
- Plugins gained `workspace.list/exists/open`, all behind the declared `files` permission.

## 19.5: plugins, languages and code-scanning fixes

- Every CodeQL and AI-scan finding on the web app was fixed: user-controlled text is escaped before it reaches the page (about 20 places) and tool string handling was tightened. The vendored `marked.umd.js` alerts are third-party code.
- Plugins can now declare `permissions` (files, terminal, network, clipboard) and the API enforces them. `forge.http.fetch` allows only https (or localhost) and requires the network permission. Plugins without the field keep full access and are labelled “Full access”.
- The language layer only swaps text nodes and attributes from fixed dictionaries; it never evaluates strings.

## Also reviewed (19.4: learning hub)
- The hub, paths and study guides are static data and UI that read lesson metadata and per-profile counters in localStorage; they make no network requests and run no user code.

## Also reviewed (19.3: accounts)
- Profiles are namespaced copies of learning keys in localStorage; a PIN is a salted SHA-256 convenience lock, not encryption (stated in the UI).
- Sync talks only to the URL the user enters (https, or http for localhost), with a bearer token stored locally; nothing is sent unless Push/Pull is pressed. Imported/pulled data is filtered to the known learning keys and size-capped before it is written.
- `scripts/sync-server.mjs`: zero dependencies, constant-time token check, id allow-list, 8 MB body cap.
- The 160 new JavaScript/Python, 40 Lua and 8 course lessons are static data run by the existing sandboxed runners.
