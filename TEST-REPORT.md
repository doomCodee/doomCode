# doomCode mark-scheme matching fix — test report

## Changes

- Removed the player’s topic/chapter fallback that collected all mark-scheme images from every question in the same topic.
- The player now renders only `msImages` explicitly attached to the current record.
- Cards without a verified mark-scheme association show an explicit unavailable message; no unrelated answer pages are substituted.
- Added six cropped answer images for three checked page cards:
  - O Level / IGCSE Paper 1: M/J 24/P12/Q3.
  - O Level / IGCSE Paper 2: M/J 24/P22/Q1, Q3 and Q4/a.
  - AS Paper 2: M/J 23/P21/Q7/a and M/J 23/P23/Q7/a.
- AS Paper 1 full-paper cards continue to use exact full-paper pairs by syllabus code and session where supplied.
- Existing A2 Paper 3 page associations remain; the chapter-wide fallback has been removed.

## Validation

- All five question-bank JSON files parse.
- All question IDs are unique across the combined banks.
- Every image path still referenced by the question-bank JSON exists.
- All six cropped answer images exist and were visually inspected; each contains only the referenced answer block.
- `js/player.js`, `js/core.js`, `js/syllabus.js` and `js/views.js` pass JavaScript syntax checks.
- ZIP integrity check passed after packaging.

## Coverage limitation

The remaining O Level / IGCSE and AS Paper 2 answer sections were source topic ranges, not per-question matches. Those ranges are intentionally no longer displayed until each question reference can be paired with and cropped from its answer block. AS Paper 1 topical records without exact matches are treated the same way. This avoids presenting a whole marking scheme as the answer to an individual question.
