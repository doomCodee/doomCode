# doomCode Papers

A Windows XP-inspired Cambridge Computer Science drill website. This continues the supplied modular Claude project structure: the drill player, views, core app and importer remain separate modules. The original supplied files are preserved in `claude-original/`.

## Run

1. Extract `doomcode-papers-app.zip`.
2. Double-click **Run doomCode Papers.bat**.
3. Keep the server window open; the site opens at `http://localhost:8000`.

Alternatively, run `python -m http.server 8000` in this folder and visit that address.

The PDF engine is loaded from Mozilla PDF.js CDN, so importing PDFs requires an internet connection. Question images, mark schemes, flags and analytics are stored locally in your browser. Nothing is uploaded.

## Included source material

The app bundle includes A2 Paper 3 Chapters 13–16 in `source-pdfs/`. Open Library and click **Import supplied A2 Paper 3 · Chapters 13–16** to import them.

The other four topical PDFs are supplied in two companion archives:
- `doomcode-o-level-source-pdfs.zip` — O Level/IGCSE Paper 1 and Paper 2.
- `doomcode-a-level-source-pdfs.zip` — AS/A Level Paper 1 and Paper 2.

Extract either companion archive into this app folder; each archive writes its PDFs into the existing `source-pdfs/` folder.

## Importer coverage (important)

Automatic question/mark-scheme extraction currently supports the A2 Paper 3 chapter-topical layout (Chapters 13–20). The O Level/IGCSE and AS/A Level Paper 1/2 PDFs are included as source material, but their different layouts still need dedicated import handlers before they can become drill cards. The site does not guess question/mark-scheme pairings.

## Features

- Practice by level, paper and topic.
- Create custom drills with topic, count, order and timer filters.
- One-question-at-a-time player with Next/Prev, revealable mark scheme and self-marking (Got it / Partly / Missed).
- Flag questions and retry missed or flagged items.
- Analytics for accuracy, time, weak topics and drill history.
- XP-style desktop window, tabs and taskbar.

The sample-question switch is off by default. Samples are original examples, not Cambridge questions. This site is not affiliated with Cambridge.
