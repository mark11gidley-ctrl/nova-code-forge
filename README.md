<p align="center">
  <img src="docs/banner.svg" alt="Nova Code Forge — a desktop code editor with a built-in coding school" width="100%">
</p>

<p align="center">
  <a href="https://github.com/mark11gidley-ctrl/nova-code-forge/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/mark11gidley-ctrl/nova-code-forge?style=for-the-badge&color=ff5a14&label=download"></a>
  <img alt="Windows, macOS, Linux" src="https://img.shields.io/badge/platforms-Windows%20%7C%20macOS%20%7C%20Linux-2b2622?style=for-the-badge">
  <img alt="2,968 lessons" src="https://img.shields.io/badge/lessons-2%2C968-ffb627?style=for-the-badge">
  <img alt="Works offline" src="https://img.shields.io/badge/works-offline-2fbf71?style=for-the-badge">
  <a href="https://github.com/mark11gidley-ctrl/nova-code-forge/releases"><img alt="Total downloads" src="https://img.shields.io/github/downloads/mark11gidley-ctrl/nova-code-forge/total?style=for-the-badge&color=7cc4ff"></a>
</p>

<p align="center">
  <b>Write code and learn to code in the same place.</b><br>
  A fast desktop editor built on the same engine as VS Code, with a full coding school inside it:<br>
  2,968 lessons in JavaScript and Python, a debugger, 93 developer tools, 151 guides and plugins.
</p>

<p align="center">
  <a href="https://mark11gidley-ctrl.github.io/nova-code-forge/"><b>🌐 Website &amp; download page</b></a> ·
  <a href="#-download">Download</a> ·
  <a href="#-features">Features</a> ·
  <a href="#-learn-to-code">Learn to code</a> ·
  <a href="#-plugins">Plugins</a> ·
  <a href="#%EF%B8%8F-keyboard-shortcuts">Shortcuts</a> ·
  <a href="#-faq">FAQ</a>
</p>

---

## ⬇ Download

Grab the file for your computer from the **[download page](https://mark11gidley-ctrl.github.io/nova-code-forge/)** (it picks your system for you) or the **[latest release](https://github.com/mark11gidley-ctrl/nova-code-forge/releases/latest)**:

| System | File | Notes |
|---|---|---|
| 🪟 **Windows 10 / 11** | [`NovaCodeForge-Setup-19.3.0.exe`](https://github.com/mark11gidley-ctrl/nova-code-forge/releases/download/v19.3.0/NovaCodeForge-Setup-19.3.0.exe) | **Recommended.** Installer with Start menu entry, desktop shortcut and uninstaller. No admin rights needed. |
| 🪟 Windows (portable) | [`NovaCodeForge-19.3.0-portable.exe`](https://github.com/mark11gidley-ctrl/nova-code-forge/releases/download/v19.3.0/NovaCodeForge-19.3.0-portable.exe) | Runs from any folder or USB stick. |
| 🍎 **macOS** (Apple Silicon: M1 and newer) | [`NovaCodeForge-19.3.0-mac-arm64.zip`](https://github.com/mark11gidley-ctrl/nova-code-forge/releases/download/v19.3.0/NovaCodeForge-19.3.0-mac-arm64.zip) | Unzip, drag to Applications. |
| 🍎 macOS (Intel) | [`NovaCodeForge-19.3.0-mac-x64.zip`](https://github.com/mark11gidley-ctrl/nova-code-forge/releases/download/v19.3.0/NovaCodeForge-19.3.0-mac-x64.zip) | |
| 🐧 **Linux** (any distro) | [`NovaCodeForge-19.3.0-linux-x86_64.AppImage`](https://github.com/mark11gidley-ctrl/nova-code-forge/releases/download/v19.3.0/NovaCodeForge-19.3.0-linux-x86_64.AppImage) | One file — make it executable and run it. |
| 🐧 Debian / Ubuntu / Mint | [`NovaCodeForge-19.3.0-linux-amd64.deb`](https://github.com/mark11gidley-ctrl/nova-code-forge/releases/download/v19.3.0/NovaCodeForge-19.3.0-linux-amd64.deb) | `sudo apt install ./NovaCodeForge-19.3.0-linux-amd64.deb` |
| 🐧 Linux archive | [`NovaCodeForge-19.3.0-linux-x64.tar.gz`](https://github.com/mark11gidley-ctrl/nova-code-forge/releases/download/v19.3.0/NovaCodeForge-19.3.0-linux-x64.tar.gz) | Extract and run `./nova-code-forge`. |
| 🌐 **Chrome / Edge extension** | [`NovaCodeForge-Chrome-19.3.0.zip`](https://github.com/mark11gidley-ctrl/nova-code-forge/releases/download/v19.3.0/NovaCodeForge-Chrome-19.3.0.zip) | The editor and JavaScript lessons in your browser. See below. |

🌐 **No install?** Use the **[web version](https://mark11gidley-ctrl.github.io/nova-code-forge/app/index.html)** in any browser (works on phones and tablets too; use your browser's menu → *Install app* to add it to your home screen). It has the lessons, editor, tools and Smart Tutor; Python lessons, the terminal and Git need the desktop app.

<details>
<summary><b>First launch: “Windows protected your PC” / “app is damaged”?</b></summary>

The builds are not code-signed yet, so your system warns you the first time.

- **Windows:** on the SmartScreen box choose **More info → Run anyway**.
- **macOS:** right-click the app → **Open** → **Open**. If macOS says the app is damaged, run this once in Terminal, then open it again:
  ```bash
  xattr -cr "/Applications/Nova Code Forge.app"
  ```
- **Linux AppImage:** `chmod +x NovaCodeForge-*.AppImage`, then run it. If it won’t start, install FUSE: `sudo apt install libfuse2`.

To check a download is genuine, compare its SHA-256 with the one GitHub shows next to each file on the release page:
`Get-FileHash file` (Windows) · `shasum -a 256 file` (macOS) · `sha256sum file` (Linux).
</details>

<details>
<summary><b>🌐 Install the Chrome / Edge extension</b></summary>

1. Unzip `NovaCodeForge-Chrome-19.3.0.zip`.
2. Open `chrome://extensions` (or `edge://extensions`) and turn on **Developer mode**.
3. Click **Load unpacked** and choose the unzipped folder.
4. Click the toolbar icon (or press **Alt+Shift+N**) to open Nova Code Forge in a tab. Right-click selected text on any page → **Send selection to Nova Code Forge**.

Your files, progress and settings are saved in the browser. The extension runs the editor, JavaScript lessons, quizzes, tools, guides and playground. **Python lessons, the debugger, terminal, Git and plugins need the desktop app.**
</details>

**Optional extras:** Python lessons and the Python debugger need [Python 3](https://www.python.org/downloads/) (found automatically: `py -3` on Windows, `python3` elsewhere). Running `.js` files outside the lessons needs [Node.js](https://nodejs.org/). Everything else works out of the box.

---

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 🖊️ A real code editor
- The **Monaco** engine from VS Code: IntelliSense, multi-cursor, minimap, folding, find & replace across files
- **Run any file** with F5 — JavaScript, Python, HTML (live preview), shell scripts, Go, Ruby and more
- Built-in **terminal** (PowerShell on Windows, your shell on macOS/Linux)
- **Git**: stage, commit, branch, stash, blame, file history, diffs
- **Prettier** formatting and **Emmet**
- Split view, tabs you can pin, bookmarks, local history, clipboard history
- 10 colour themes, a **theme maker**, zen mode, presentation mode
- 170 settings and fully custom keyboard shortcuts

</td>
<td width="50%" valign="top">

### 🐞 Debug and understand
- A **debugger for JavaScript and Python**: breakpoints, step over/into/out, variables, watch, call stack
- **Explain My Code** reads your code line by line in plain English
- **Learning hovers** explain keywords like `map`, `range` or `await` when you hover
- **Error explainer** turns scary messages into plain language
- Sorting **algorithm visualizer** with comparison and swap counts
- **Outline** view and current symbol in the status bar

</td>
</tr>
<tr>
<td valign="top">

### 🧰 93 developer tools
JSON formatter and tree viewer · regex tester, explainer and library · Base64 · URL · hashes and HMAC · UUIDs · passwords · colours, palettes and contrast · timestamps and time zones · cron builder · subnet calculator · JWT decoder · CSV ↔ JSON ↔ Markdown · SQL formatter · JSON → TypeScript/Python types · Git command finder · test-data generator · and more.

Plus an **HTTP client** (like a mini Postman), a **SQLite browser**, and a live **HTML/CSS/JS playground**.

</td>
<td valign="top">

### 🗂️ Stay organised
- **To-do list** and **notes** for every project
- **Coding-time tracker** in the status bar
- **Code snapshots**: turn code into a shareable image
- TODO / FIXME highlighting
- Markdown preview, table of contents, word count and reading time
- Export and import all your progress

</td>
</tr>
</table>

---

## 🎓 Learn to code

The learning area turns the editor into a school. Every lesson has instructions, a starter file, hints, a solution and **automatic tests** that check your code when you press **F5**.

| | |
|---|---|
| 📚 **2,968 lessons** in **187 tracks** | Foundations, Modern JavaScript, Python, SQL, then practice tracks from Strings and Loops to Graphs, Dynamic Programming, Linked Lists, Statistics and Interview Classics |
| 🔁 **Every problem in two languages** | Solve it in JavaScript, then in Python (or the other way round) and compare |
| 🗺️ **9 learning paths** | JavaScript from zero · Python from zero · Web developer · Data & SQL · Interview prep · Algorithms · Maths & science · Games & puzzles · Concepts |
| 🧠 **51 quizzes** | Including “Predict the output” and “Spot the bug” drills |
| 🔁 **Spaced review** | Solved lessons come back after 1, 3, 7, 14, 30 and 60 days so you remember them |
| 🐛 **Debugging Drills** | 24 find-and-fix lessons (12 common bugs × JavaScript and Python) |
| 🧭 **Help under every lesson** | Difficulty and time estimate, concepts-used hint, line-by-line solution explanation, try-your-own-input, solve it in the other language |
| ⏱️ **Timed challenges** | Race the clock; best times are saved |
| 🎮 **Learning games** | Binary Blitz · Spot the Big-O · Bug Spotter |
| 🃏 **Flashcards & typing practice** | Spaced-repetition cards and code typing drills |
| 📊 **Progress dashboard** | Activity heatmap, XP, levels, streaks, 20 achievements |
| 📜 **Certificates** | A certificate image for every finished track or path |
| 📖 **151 guides & an 88-term glossary** | Cheat sheets for JS, Python, TypeScript, SQL, Git, Docker, C#, Java, Go, Rust and more |

> **Tip:** press **Ctrl+Alt+Y** for learning paths, **Ctrl+Alt+Q** to find any lesson, and **F5** to check your answer.

---

## 🧩 Plugins

Extend Nova Code Forge the way you extend VS Code. A plugin is a folder with two files:

```text
my-plugin/
├── plugin.json   { "id": "my-plugin", "name": "My Plugin", "version": "1.0.0", "main": "main.js" }
└── main.js
```

```js
// main.js — `forge` is the plugin API
forge.commands.register("Insert today's date", () => {
  forge.editor.insert(new Date().toISOString().slice(0, 10));
}, "Ctrl+Alt+Shift+D");

const words = forge.statusBar.add("0 words");
forge.editor.onDidChange(() => words.set((forge.editor.getText().match(/\S+/g) || []).length + " words"));
```

Plugins can add **commands, keyboard shortcuts, sidebar panels, status-bar items, tools, autocomplete and hover help**, read and change the open file, react to saves and edits, store their own settings, work with project files and run terminal commands.

- Open the **🧩 Plugins** view to install, enable, disable, reload and remove plugins. No restart needed.
- **Browse gallery** has 11 example plugins to install in one click: Hello World, Word Goal, Emoji Picker, JavaScript Snippets, Focus Panel, TODO Counter, Slug & ID Tool.
- **New plugin…** creates a working starter you can edit right away.
- The full API reference is in **Guides → “Writing plugins”**.

> ⚠️ Plugins run with the same access as the app (your files and terminal), just like VS Code extensions. Only install plugins from people you trust.

---

## ⌨️ Keyboard shortcuts

On macOS use **Cmd** wherever it says Ctrl. Press **F1** to search every one of the 300+ commands.

| Shortcut | Action | Shortcut | Action |
|---|---|---|---|
| **F1** | Command palette | **F5** | Run file / check lesson |
| **Ctrl+P** | Go to file | **F6** / **F9** | Start debugging / breakpoint |
| **Ctrl+Shift+F** | Search in files | **F10 / F11** | Step over / into |
| **Ctrl+`** | Terminal | **Ctrl+Shift+Enter** | Run selection |
| **Ctrl+\\** | Split editor | **Ctrl+Alt+Q** | Find a lesson |
| **Ctrl+Alt+Y** | Learning paths | **Ctrl+Alt+D** | Progress dashboard |
| **Ctrl+Alt+C** | Timed challenge | **Ctrl+Alt+A** | Cheat sheet for this language |
| **Ctrl+Alt+U** | Web playground | **Ctrl+Alt+I** | Code snapshot |
| **Ctrl+Alt+Shift+E** | Explain my code | **Ctrl+Alt+Shift+R** | Review due lessons |

---

## 🔒 Privacy

- **Works offline.** Lessons are checked on your own computer.
- **No account, no sign-in, no tracking, no telemetry.**
- Your files, progress and statistics stay on your computer. The only network requests are the ones you make yourself (the HTTP client, or code you run).

---

## 🗓️ Version history

| Version | Highlights |
|---|---|
| **19.3** | 👤 Accounts: local profiles, PIN, export/import, self-hosted sync · 🛡️ 261 new cybersecurity lessons (10 tracks · 40 Lua · 8 courses · 13 quizzes) |
| **19.2** | 🎚️ Five difficulty levels · level/language filters · 120 new lessons (JS, Python, Lua, SQL × 5 levels) · 6 guides |
| **19.1** | 🌙 Run real Lua in lessons: 128 problems · 2 courses · 8 quizzes · 10 guides · 5 more security courses · 30 problems |
| **19.0** | 🎓 Lessons and cybersecurity: 7 courses (46 lessons) · 31 practice problems · 10 quizzes · 10 guides |
| **18.0** | ⚙️ Electron 45 (Chromium 156) |
| **17.0** | 🛡️ Cybersecurity and ethical hacking: course · 17 practice problems · 5 tools · 8 guides · 4 quizzes · audit extended |
| **16.0** | 🔒 Quality and security: cheat-proof SQL checks · more tests · better quiz explanations · security audit ([SECURITY.md](SECURITY.md)) · sandboxed, hardened app |
| **15.0** | ✨ Modern interface · 5 new themes · smooth animations · 6 more tested starters (18) · balanced quiz answers · App Blueprint · UI component gallery · schema designer · design tokens · 3 guides |
| **14.0** | 🏗️ App building: 12 tested starter apps (Ctrl+Alt+B) · project files · health check · ship checklist · 4 tools · 8 guides · App Building course |
| **13.0** | 🔎 Go to Lesson (Ctrl+Alt+G) · 📝 lesson notes · 🚩 flags · resume last lesson · 6 algorithm/number tools · 48 practice lessons · 4 quizzes · 4 guides |
| **12.0** | 🤖 Survey release: Smart Tutor (failed-check diagnosis, offline Q&A, optional AI with your own key) · 9 subject courses · 6 project tutorials · 30-day interview plan · 🎤 mock interview · 🌐 installable web version |
| **11.0** | 🎓 Learning quality: 2,900 extra edge-case checks · 24 Debugging Drills · difficulty & time estimates · concepts-used hints · explain-the-solution · try-your-own-input · Next-up suggestions · 4 visual tools · 6 learning guides |
| **10.0** | 2,968 lessons · Shortcut Trainer · Weekly Report · Lesson Roulette · Reading Mode · 6 tools · 6 guides · 4 more plugins |
| **9.0** | 🌐 Chrome / Edge extension · 2,968 lessons · Today's Plan · Search Everything · Skill Map · Snippet Library · 6 tools · 7 guides |
| **8.1** | 🧩 Plugins: plugin API, Plugins view, 11 example plugins |
| **8.0** | 2,968 lessons · Explain My Code · spaced review · certificates · Bug Spotter · study planner · TODO highlighting · 10 tools · 10 guides |
| **7.0** | Windows, macOS and Linux builds with a real installer · web playground · code snapshots · learning games · coding-time tracker · theme maker |
| **6.0** | Learning paths · timed challenges · progress dashboard · learning hovers · glossary · sorting visualizer |
| **5.0** | To-do list · notes · flashcards · typing practice · clipboard history · JSON/CSV viewers · Git file history |
| **4.0** | HTTP client · SQLite browser · outline · error explainer · quizzes |
| **3.0** | Prettier · Emmet · local history · Git branches and staging · themes · XP and achievements |
| **2.0** | JavaScript and Python debugger · tools · guides · 500+ lessons |
| **1.0** | Editor · terminal · Git · run any language · first lessons |

Full notes for each version are on the **[releases page](https://github.com/mark11gidley-ctrl/nova-code-forge/releases)**. The app was called *Forge Code* before 7.0.1; updating keeps your settings and progress.

---

## ❓ FAQ

<details><summary><b>Is it free?</b></summary>

Yes. Download it and use it.
</details>

<details><summary><b>Do I need to know how to code?</b></summary>

No. Start with the **JavaScript from zero** or **Python from zero** learning path (Ctrl+Alt+Y). Each lesson explains one idea, gives you a hint if you get stuck, and checks your answer.
</details>

<details><summary><b>Do I need to install Python or Node.js?</b></summary>

JavaScript lessons run without anything extra. Python lessons need Python 3, and running your own `.js` files needs Node.js. The app finds them automatically once installed.
</details>

<details><summary><b>Will updating lose my progress?</b></summary>

No. Run the new installer over the old version. Your settings, lessons and progress are kept, and you can also export them (F1 → “Learn: Export Progress”).
</details>

<details><summary><b>Can I use my VS Code extensions?</b></summary>

Not directly: Nova Code Forge has its own, simpler plugin system (see Plugins above). Most small extensions are easy to rewrite, because the API is a single `forge` object.
</details>

<details><summary><b>Where is the source code?</b></summary>

This repository hosts the releases. The source isn’t published here yet.
</details>

<details><summary><b>I found a bug / I have an idea</b></summary>

Please [open an issue](https://github.com/mark11gidley-ctrl/nova-code-forge/issues) with what you did, what you expected, and your operating system.
</details>

---

<p align="center">
  Built with <a href="https://www.electronjs.org/">Electron</a>, the <a href="https://microsoft.github.io/monaco-editor/">Monaco editor</a>, <a href="https://prettier.io/">Prettier</a>, <a href="https://marked.js.org/">marked</a> and <a href="https://github.com/troy351/emmet-monaco-es">emmet-monaco-es</a>.<br>
  <sub>Nova Code Forge is not affiliated with Microsoft or Visual Studio Code.</sub>
</p>

## Third-party
- **Fengari** (Lua 5.3 in JavaScript), MIT licence, bundled in `app/vendor/` to run the Lua lessons. See `app/vendor/LICENSE-fengari.txt`.
