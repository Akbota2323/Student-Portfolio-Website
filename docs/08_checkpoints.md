# Supervision checkpoints


## 01 Requirements
Done. I gave Claude my facts and we listed pages, languages and what must not be published. I decided to include the school, university, subjects, projects, skills, hobbies and plans, and to leave out phone, address, grades, documents and olympiad names I could not prove. Result: `docs/01_requirements.md`, `docs/02_content_privacy.md`. Date: 30.11.2026.

## 02 Design
Done. Pages, menu and language switcher were planned before the Bolt prompt. Later, after seeing the first result, I compared a minimal redesign with the original look and chose to keep the original. Result: `docs/03_design.md`, decision 4. Date: 04.12.2026.

## 03 Prototype
Done. I reviewed the first Bolt output (screenshots of the site in several languages) and sent the project to Claude for an audit. I found that translations did not apply and that outside files were loaded; both were fixed before moving on. Result: `docs/05_ai_review.md`, `docs/evidence/first_output_bolt.zip`. Date: 30.11.2026.

## 04 Quality
Done for automated checks, finished for manual testing. Automated checks were run on 04.12.2026 (see `docs/04_testing.md`). Manual testing with another person: classmate 04.12.2026.

## 05 Launch
In progress. The site was uploaded to InfinityFree on 04.12.2026 and opens over HTTPS (see `docs/06_deployment.md`). Still to do: test the hosted site in Kazakh and Russian on desktop and mobile, then create tag `v1.0`. 04.12.2026
