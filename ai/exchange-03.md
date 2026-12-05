---
id: 3
date: 2026-11-30
tool: Claude 
model: Claude Sonnet 5.5
stage: testing
---
## Prompt summary
I ran the site on a local server and sent Claude screenshots of the site in several languages and a terminal log with 404 errors, then asked it to collect my screenshots in a folder with clear names.

## Exact prompt
The main messages sent by the author (copied from the chat):

1. [attached: 8 screenshots of the site in all languages] everything is working correctly, and so are all languages.
2. [attached: terminal log of `python -m http.server 8080` with lines such as `GET /index.html HTTP/1.1 404`]
3. [attached: 3 more screenshots] make me a folder with all the screenshots and their names as you said

## Complete response
Condensed account of what Claude answered (not word for word):

- **To message 1:** Claude looked at the screenshots, confirmed that the pages and the language buttons worked, and named the screenshots that were still needed as evidence for the report.
- **To message 2:** Claude explained that the 404 lines mean the server was started in a folder without `index.html`, and told me to start `python -m http.server 8080` inside the folder that contains `index.html`.
- **To message 3:** Claude renamed the screenshots with clear names and put them into one folder (`first_output_screenshots.zip`).

## Output used
The folder of named screenshots (`docs/evidence/first_output_screenshots.zip`) and the explanation of the 404 lines: the server had been started in the wrong folder, so it did not see `index.html`.

## Problems found
The first 404 log came from starting the server in a folder without `index.html`.

## Changes made
I restarted the server inside the folder that contains `index.html`.

## Verification sources
The terminal log and my own look at the pages.