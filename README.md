# 🐍 Python Quest

An interactive, game-style Python course: **Levels 1-10: 45 topics, 1387 bite-sized notes, 360 quiz questions**, runnable code in the browser, boss battles, flashcards, XP, ranks and streaks. From your first `print()` to metaclasses and memory internals.

Pure static site (HTML + CSS + vanilla JS). No build step, no server, no framework.

## Put it online in 3 steps (GitHub Pages)

1. Create a new GitHub repository and push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "Python Quest"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. On GitHub open **Settings → Pages**. Under **Build and deployment** choose **Deploy from a branch**, pick branch **main** and folder **/ (root)**, then Save.
3. After a minute your site is live at `https://<you>.github.io/<repo>/`.

> Prefer GitHub Actions? Choose **GitHub Actions** as the Pages source instead; `.github/workflows/pages.yml` is included and deploys on every push.

## Run it on your computer

Browsers block `fetch()` on `file://`, so serve the folder:

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Folder structure

```
python-quest/
├── index.html              the single page that boots the app
├── 404.html                friendly fallback
├── assets/
│   ├── css/                fonts.css · base.css (tokens, shell) · components.css · pages.css
│   ├── js/                 main.js (router, search, timer) · store.js (XP, streaks, badges)
│   │   │                   data.js · util.js · md.js (markdown + runnable code) · runner.js · pyworker.js
│   │   └── pages/          home · browse (map/level/topic) · reader · quiz · cards · play · me
│   ├── fonts/              self-hosted Fredoka, Nunito, JetBrains Mono
│   ├── vendor/             marked, highlight.js
│   └── img/                favicon
├── content/                ★ the course itself - plain Markdown you can edit
│   ├── guide/how-to-study.md
│   └── level-01-foundations/
│       ├── level.json      world name, emoji, colour, objectives
│       ├── extras/         cheatsheet.md · project.md
│       └── 01-python-introduction-and-environment/
│           ├── topic.json  intro + note order
│           ├── quiz.json   topic quiz
│           └── 01-what-is-python.md ...
├── data/                   generated indexes (curriculum, search, flashcards)
└── tools/build.py          regenerates data/ after you edit content/
```

## Editing the course

Every note is a Markdown file in `content/`. After adding, renaming or editing notes run:

```bash
python tools/build.py
```

This rebuilds `data/curriculum.json`, `data/search-index.json` and `data/cards.json` and warns about broken links. To add a note, create the `.md` file, list its file name in the topic's `topic.json`, and re-run the builder.

Note format: front matter (`title`, `type`, `level`, `topic`) then `## 1. What is it?` … `## 10. Related concepts` sections. A bold sentence right after `## 1.` becomes the flashcard and glossary definition. Callouts start a blockquote with 💡 **Tip:**, ⚠️ **Watch out:**, 🧠 **Remember:**, 🎯 **Real world:** or 🐍 **Fun fact:**.

Quiz format (`quiz.json`): `{"questions":[{"kind":"concept|output|bug","q":"…","code":"…","options":[4 strings],"answer":0,"explain":"…"}]}`.

## Notes on running code

`▶ Run` buttons use [Pyodide](https://pyodide.org) (Python 3.12 compiled to WebAssembly), loaded from the jsDelivr CDN the first time you press Run (about 10 MB, then cached). Code runs in a Web Worker, so you can stop a runaway loop. Threads, processes, sockets and your local files aren't available in a browser; those examples are marked **💻 run locally**.

## Where your progress lives

In your browser's `localStorage` (key `pyquest.v1`). Use **Trophies → Export backup** to move it between devices.

## Credits

Curriculum structure and Levels 01-05 study notes come from the *Core Python* vault supplied with this project. Levels 06-010 notes, all quizzes, the study guide and the website were written for Python Quest. Libraries: marked (MIT), highlight.js (BSD-3), Pyodide (MPL-2.0). Fonts: Fredoka, Nunito, JetBrains Mono (SIL OFL).

## Adding more levels later

Add `content/level-010-.../level.json`, plus topic folders with `topic.json`, notes and an optional `quiz.json`, following the Levels 1-10 layout. Then run `python tools/build.py` to regenerate `data/`, and commit. Notes you want to announce before they are written can be marked `soon: 1` in their frontmatter, and they show as "coming soon".
