# doomCode

**Stop scrolling. Start coding.**

A free, Windows XP-inspired Cambridge Computer Science practice site. The public build ships with its question bank as static website assets, so visitors can practise immediately without uploading PDFs or importing files.

## Run locally

1. Extract this folder.
2. Double-click **Run doomCode Papers.bat**.
3. Keep the server window open; the site opens at `http://localhost:8000`.

Alternatively, run `python -m http.server 8000` in this folder and visit that address.

## Included question bank

- O Level / IGCSE Paper 1: 306 page-based practice cards.
- O Level / IGCSE Paper 2: 346 page-based practice cards.
- AS Paper 1: 128 topical groups and 19 full past-paper cards (17 exact paper-code/session mark-scheme pairs).
- AS Paper 2: 323 topical page cards and 14 selected past-paper extracts.
- A2 Paper 3, Chapters 13–20: 269 question groups.
- **1,405 hosted practice items in total.** All new question and answer page images are included in the package. Visitors do not need to upload PDFs.

**Content-quality note:** most newly added source books are scanned topical workbooks. O Level / IGCSE and AS Paper 2 cards display a page of questions with its topic answer section, rather than a verified one-to-one mark-scheme pairing for each printed question. AS Paper 1 full-paper pairs are matched by exact syllabus code and exam session where available; two full papers have no matching scheme in the supplied source. Read `QUESTION-BANK-NOTES.md` for details. The older A2 P3 pairings remain provisional.

## Features

- Quick topic-based drills by level, paper and topic.
- Create custom drills with topic, count, order and timer filters.
- Welcome page explaining the site's features and how to navigate it.
- Question player with Next/Previous, mark-scheme reveal and self-marking (Correct / Partially correct / Incorrect). Marking choices save immediately and feed into Analytics.
- Flag questions and retry missed or flagged items.
- Analytics for accuracy, time, weak topics and drill history.
- Windows XP-inspired desktop window, tabs and taskbar.

Student attempts, flags, drill presets and analytics are stored locally in each visitor's browser. The hosted question bank is read-only static content. This site is not affiliated with Cambridge University Press & Assessment.

## Deploying an expanded bank build

Extract the ZIP and copy the **contents** of the extracted folder into the root of your GitHub repository. Do not commit the ZIP archive itself. Push through GitHub so the connected Cloudflare Pages Git deployment can publish the full asset set. This package contains about 3,024 site files; avoid the Cloudflare dashboard drag-and-drop uploader, which currently has a lower file-count limit than Git-connected/Wrangler deployments.


## Mark-scheme matching behavior

The question player displays only mark-scheme image segments explicitly linked to the current card. It no longer falls back to every answer page from the same topic or chapter. When no exact match is recorded, a clear message is shown instead of unrelated marking pages. Some scanned topical answer sections still need one-to-one reference matching and cropping; those are deliberately suppressed rather than misrepresented.
