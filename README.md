# doomCode

Stop scrolling. Start coding. An endless Windows XP style feed of Python quiz questions and coding challenges.

- **Quiz cards:** multiple choice, with hints, an XP error dialog on wrong answers, and an error log to review mistakes.
- **Challenge cards:** write Python in the editor and run it in your browser (Pyodide). The first run downloads the Python engine.
- **Progress:** XP, streak and error logs are stored in your browser (localStorage).

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder.

## Deploy
1. Push this folder to a GitHub repository.
2. In Cloudflare, go to Workers & Pages, create a Pages project and connect the repo.
3. Leave the build command empty and set the output directory to `/`.

## Add questions
Quiz questions live in the `QS` array and challenges in the `CT` array in `app.js`.
