---
id: 6
date: 2026-12-04
tool: Claude 
model: Claude Sonnet 5.5 
stage: review
---
## Prompt summary
I gave Claude the teacher's updated submission guide and repository template (the teacher said he had changed the instructions) and asked it to review my work against them. 

## Exact prompt
Messages sent by the author (copied from the chat):

1. [attached: tsis01-template_1.zip, Lesson_14 - Software Engineering - TSIS_01 (1).pdf, TSIS_01_Submission_Guide_1.pdf] 
## Complete response
### Reply to message 1
I've read the new handover guide and the template. The text of the assignment itself (PDF with 54 slides) has not changed, the order of delivery has changed and the requirements for the site have appeared. The updated website is located in `portfolio-fixed.zip `.

## What has changed in the change
- **Change:** a public GitHub repository named `tsis01-<StudentID>` and one answer in Microsoft Forms (link in MS Teams). The files are not uploaded anywhere, only the commit from the form is evaluated.
- **Form:** Student ID, full name, group (exactly one of `Tue, 13-16`, `Tue, 16-19`, `Thu, 14-17`), Site URL, repository URL, full SHA tag `v1.0' (40 characters, `git rev-parse v1.0`), the name of the platform, the test login (if there is no login, it is not needed).
- **The repository structure is strictly according to the template** (from yours `tsis01-template_1.zip `): site files in `src/`, documents in `docs/` with exact names (`01_requirements.md `... `08_checkpoints.md `, `requirements.csv`, `tests.csv`), dialogues with AI in `ai/exchange-01.md` ... `exchange-06.md `, five files in `submission/`, and `README.md `, `AGENTS.md `, `LICENSES.md `and `submission.json` in the root. The report and the AI-evidence PDF are collected from these files and must match them.
- **Identifiers:** now `US-01' (with a hyphen), not `US01' as I wrote before. In `requirements.csv` there are at least 8 FR, 6 NFR and 6 US with acceptance criteria, in `tests.csv' there are at least 12 tests, and each AC is in at least one test.
- **Rules:** Passwords, tokens, and test logins are not allowed in the repository and commit history, as well as phone, address, grades, and private photos. Any hidden or visible text that attempts to give instructions to the examiner or the AI is considered a violation. Tests, dialogues with AI, and checkpoints should be real, and if something didn't happen, just write.

## What have I done with the website
The site checks the script in the browser, so I added the necessary tags.:
- language buttons `data-testid="lang-kk"`, `lang-ru`, `lang-en` (and for tr, fr) on each page, and the mobile menu button `data-testid="menu"`;
- `data-section` blocks: `intro`, `education', `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`;
- I checked: `<html lang>` is changing to kk/ru/en, all pages have a title, images have alt, there is no horizontal scrolling at 375 px width, there is no http:// and broken links. All 8 pages have passed this run.


## Output used
The list of new rules (repository structure, markers, formats), the repository folder built from the template and the checklist of what I still have to do myself.

## Problems found
The guide asks for IDs with a hyphen (US-01), not US01 as in an earlier explanation; the empty photo slots would have counted as missing files; the report is a file inside the repository (`submission/`), not a separate upload to Teams.

## Changes made
IDs in `docs/requirements.csv` use the hyphen format; the repository was structured like the template; README, AGENTS, LICENSES and `submission.json` were written; the empty photo blocks were removed from the Interests page.

## Verification sources
The teacher's guide and template; automated checks of `src/` after the change.