# doomCode

Stop scrolling. Start coding. An endless Windows XP style feed of Computer Science practice for Cambridge O Level 2210, IGCSE 0478 and AS & A Level 9618.

- **Welcome page:** filter by subject, syllabus code (2210, 0478, 9618 AS, 9618 A2), topic (the numbered syllabus topics for the codes you pick), difficulty and question type. Skip the filters to get everything. Choices are remembered, and the Filters button reopens them.
- **Multiple choice:** theory, pseudocode tracing (O Level, GCSE, AS) and Python (A2), with hints, an XP error dialog and an error log.
- **Match the columns:** pair terms with descriptions, as in Cambridge past papers.
- **Python challenges (A2):** write code and run it in the browser with Pyodide. The first run downloads the Python engine.
- **Shortcuts:** press 1 to 4 to answer, and N or J for the next question.

The questions are original practice questions written in the style of the Cambridge syllabuses. They are not copied from past papers, so check anything important against your own syllabus.

## Run locally
Open `index.html`, or run `python3 -m http.server` in this folder.

## Deploy
Push the folder to GitHub, then create a Cloudflare Pages project from the repo with no build command and `/` as the output directory.

## Add questions
- `bank.js`: the syllabus question bank. Each line is one question with its topic, syllabus codes and difficulty, and the comment at the top explains the format.
- `bank2.js`: the second batch of questions (same format), plus extra Python challenges.
- `questions.js`: the first batch of theory, pseudocode and match questions (same format).
- `app.js`: the Python quiz questions (`QS`) and Python challenges (`CT`).
