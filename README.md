# doomCode Papers
A local-first Cambridge Computer Science practice website with a Windows XP-inspired interface.

## Run it
1. Extract the ZIP.
2. Open a terminal in this folder.
3. Run `python -m http.server 8000` (or use VS Code Live Server).
4. Visit `http://localhost:8000` in Chrome or Edge.

PDF.js is loaded from a CDN, so an internet connection is needed to render PDFs. The PDFs, question pairings and analytics are stored locally in your browser using IndexedDB. They are not uploaded to a server.

## Included source PDFs
The `source-pdfs` folder contains the topical PDFs supplied for this build. Import the PDFs from that folder using **Question library → Import Cambridge topical PDFs**. After import, open a document and manually pair each question page with its matching mark-scheme page. This is deliberate: these scanned packs use different page layouts, so automatic pairing could silently show the wrong answer.

## Current features
- Windows XP-inspired desktop UI and mobile-responsive layout
- Dashboard, Practice, Create Drills, Question Library, Analytics, About Us
- PDF import and in-browser page rendering
- Manual question / mark-scheme page pairing, preserving diagrams and original formatting
- Random/custom drills, self-marking, flags, and local analytics
- Local-only IndexedDB storage

## Notes
- This is version 1.0. The source PDFs are included but must be imported into the browser library once.
- No OCR is performed. Question text and diagrams remain as original PDF page images.
- Keep your original PDFs as backups; clearing browser site data may erase the imported library and analytics.
