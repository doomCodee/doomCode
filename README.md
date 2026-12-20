# doomCode Papers

Windows XP-styled Cambridge computer science practice (O Level 2210 / IGCSE 0478 / AS & A Level 9618).
Tabs: Practice, Create Drill, Analytics, Library, About us.

## How it works
- Ships with a small set of original sample questions so it works on first load.
- **Library > import** lets a student load their *own* topical PDFs. The page cuts each question and its mark scheme into images **inside the browser** and stores them in IndexedDB on that device. Nothing is uploaded anywhere.
- Students answer on paper, reveal the mark scheme, and self-mark.

## Run locally
The importer needs a web server (it will not work from file://):

    python3 -m http.server 8000

then open http://localhost:8000

## Deploy
GitHub Pages or Cloudflare Pages: static site, no build step, publish the repo root.

## Copyright
Do not commit Cambridge past papers or mark schemes to a public repo. The site is designed so students import their own copies privately.
