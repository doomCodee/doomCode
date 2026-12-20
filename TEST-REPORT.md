# doomCode UI improvement — test report

## Changes
- Expanded the desktop app window to a responsive maximum width of 1540px (96vw), with a taller workspace.
- Fixed selected-chip state: `aria-pressed` is now emitted as the explicit strings `true` and `false`. Previously it was emitted as an empty attribute, so the selected-state CSS never matched.
- Selected options now have a strong blue outline, a checkmark, and a focus-visible outline for keyboard users.
- Reworked the Create Drill introduction, availability summary, numbered step labels, section cards, settings controls, and start-drill action area.
- Made the question availability label reflect the selected level.

## Checks
- `node --check` passed for `js/core.js`, `js/player.js`, and `js/views.js`.
- Question bank JSON parses; 269 records and 645 image files are present.
- All question and mark-scheme image references resolve to files in the package.
- ZIP integrity test passed.

## Content scope
This package retains the existing A2 Paper 3 question bank. It does not add the outstanding O Level / IGCSE or AS Paper 1–2 content. Question/mark-scheme pairings remain provisional where previously noted.

## Welcome tab and usability polish
- Renamed the main navigation tab from Practice to Welcome (the internal route key remains `practice` to preserve existing navigation and saved state compatibility).
- Updated the Start menu label automatically through the shared tab definition.
- Updated stale in-app references to Practice home / choosing topics in Practice.
- Added responsive horizontal tab scrolling, clearer active-tab indication, consistent focus visibility, reduced-motion support, mobile touch sizing, and general layout safeguards.
- Validation: JavaScript syntax and question-bank/image reference checks performed; no live browser automation performed.
