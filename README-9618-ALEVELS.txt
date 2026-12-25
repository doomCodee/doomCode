doomCode — Combined O Level / IGCSE and AS & A Level practice build

Practice navigation
- There is one Practise page with a qualification switch for O Levels / IGCSE
  (2210 / 0478) and A Levels (9618). There is no separate A Levels nav tab.
- The O Level / IGCSE builder has hierarchical topic and subtopic checkboxes.
  Selecting a parent topic selects all its subtopics; individual selections
  filter the available question pool.
- The A Level builder uses the supplied 2027–2029 9618 syllabus and includes
  only Paper 1 (sections 1–8) and Paper 3 (sections 13–20), with year, session,
  variant, topic and subtopic filters.

A Level question bank
- 181 question records and 362 individually paired question / mark-scheme
  WebP assets.
- Included sessions: May / June 2025, October / November 2025, and
  May / June 2026, with variants 1, 2 and 3 where supplied.
- Question and mark-scheme images are stored in alevel-papers/.

Deployment
1. Extract this ZIP.
2. Copy all files and folders from the extracted directory into the root of
   the existing doomCode repository, replacing the previous versions.
3. Commit and push the changes so Cloudflare Pages can redeploy the site.

Do not upload only index.html: the question-bank JavaScript files and the
alevel-papers/ image folder are required for all questions to load.
