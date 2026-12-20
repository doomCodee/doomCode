# doomCode

**Stop scrolling. Start coding.**

A free, Windows XP-inspired Cambridge Computer Science practice site. The public build ships with its question bank as static website assets, so visitors can practise immediately without uploading PDFs or importing files.

## Run locally

1. Extract this folder.
2. Double-click **Run doomCode Papers.bat**.
3. Keep the server window open; the site opens at `http://localhost:8000`.

Alternatively, run `python -m http.server 8000` in this folder and visit that address.

## Included question bank

- A2 Computer Science Paper 3, Chapters 13–20.
- 269 question groups with 645 hosted page images.
- Question pages and marking pages are displayed separately in the drill player.
- For questions without an individual marking-page assignment, the player offers the chapter marking pages with a clear warning that they are not matched to that question.

**Content-quality note:** the source books are scanned. Question boundaries are detected from printed question labels, while question/mark-scheme splits are provisional and have not been manually verified for every record. See `QUESTION-BANK-NOTES.md`.

O Level / IGCSE Paper 1 and Paper 2, and AS Paper 1 and Paper 2, are not yet included as individual question records in this release.

## Features

- Practice by level, paper and topic.
- Create custom drills with topic, count, order and timer filters.
- Question player with Next/Previous, mark-scheme reveal and self-marking (Got it / Partly / Missed).
- Flag questions and retry missed or flagged items.
- Analytics for accuracy, time, weak topics and drill history.
- Windows XP-inspired desktop window, tabs and taskbar.

Student attempts, flags, drill presets and analytics are stored locally in each visitor's browser. The hosted question bank is read-only static content. This site is not affiliated with Cambridge University Press & Assessment.
