# doomCode expanded bank — test report

## Content and asset checks

- JSON parses successfully for all five bank files: A2 P3, O Level / IGCSE P1, O Level / IGCSE P2, AS P1 and AS P2.
- 269 existing A2 P3 records retained; 306 O Level / IGCSE P1 cards; 346 O Level / IGCSE P2 cards; 147 AS P1 cards; and 337 AS P2 cards. Total: 1,405 hosted practice items.
- All new-bank image paths resolve to local static assets: 479 O Level / IGCSE P1 pages, 507 O Level / IGCSE P2 pages, 783 AS P1 pages and 592 AS P2 pages (2,361 unique pages).
- All question IDs are unique within each bank. All AS P1 full-paper records are separated by code/session; 17 have exact matching official mark schemes and 2 do not.
- Bank manifest generated at `question-bank/bank-manifest.json`.

## Application checks

- `js/core.js`, `js/syllabus.js`, `js/player.js` and `js/views.js` pass Node syntax checks.
- Loader fetches the five hosted JSON bank files automatically and merges them with any existing browser-imported records and optional sample questions.
- O Level / IGCSE and AS topic IDs used in the bank are present in the syllabus map, including mixed past-paper topics.
- Hosted card titles now use their source question/page label. Mark-scheme headings and notes use per-record metadata.
- Missing AS P1 full-paper schemes are explicitly identified; the player does not substitute another AS P1 paper's scheme.
- Welcome, Create Drill, Analytics, mark-scheme reveal and the three-way self-marking system are retained.

## Content limitations

- The O Level / IGCSE and AS Paper 2 source PDFs are scanned topical books. Their records are page-based cards, with the relevant topic/subtopic answer section attached; the answer pages are not manually matched to each individual printed question.
- AS Paper 1 topical groups have topic-level answer-page references, not guaranteed question-by-question matches. Official full-paper pairs are matched by exact paper code and session where supplied.
- Fourteen AS Paper 2 selected past-paper extracts do not have individual paper-specific mark schemes in the supplied source workbook.
- Existing A2 P3 question/mark-scheme grouping remains provisional and is documented in `QUESTION-BANK-NOTES.md`.

The static asset and syntax checks are automated. A production Cloudflare Pages deployment cannot be tested from this local package; verify the deployed website after uploading.
- Package contains 3,024 files including 3,006 page images. Largest individual file is under 1 MiB, well below Cloudflare Pages' current 25 MiB per-file asset limit. The file count is below the current Free plan site limit of 20,000 assets. Use the Git-connected deployment rather than dashboard drag-and-drop, which has a 1,000-file limit. See Cloudflare Pages limits and Direct Upload documentation.
- Interactive browser automation was not completed for this expanded-bank build because the execution environment blocked both local HTTP and file-URL navigation. Static data, asset-path, JavaScript syntax and ZIP checks passed; confirm the end-to-end drill flow after deployment.
