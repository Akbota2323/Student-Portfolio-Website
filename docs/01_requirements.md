# Requirements baseline

## Target audience
- Primary: KBTU lecturers and the course grader who open the site to learn who the student is and what she has done.
- Secondary: classmates, future employers and internship recruiters in Kazakhstan, who read Russian, Kazakh or English.
- Readers use phones and laptops, often on mobile internet, and do not log in.

## User goals
- Quickly understand who Akbota is: studies, school background, current subjects.
- See study projects and skills.
- Read the site in the language they prefer (kk, ru, en; tr and fr as extras).
- Find a safe way to contact her (university e-mail, GitHub).
- The owner wants a calm, readable site that she can update by editing text in JSON files.

## Scope
In scope: eight static pages (Home, Education, Subjects, Projects, Skills, Interests, Plans, Contact); five languages; language buttons on every page with the choice remembered; responsive layout including 375 px; a privacy note on the Contact page; deployment on free InfinityFree hosting with HTTPS; automated and manual tests; this repository and its documents.

## Constraints
- Individual work, vibe-coded; first version generated with Bolt.new (free plan with a monthly token limit), later edits with Claude.
- Free hosting only; no purchase of hosting, domain or subscription.
- No build step: plain HTML, CSS, JavaScript so that files can be uploaded to `htdocs`.
- Public repository: no secrets, no private data (no phone, address, grades, documents, private photos).
- Deadline: Sunday 6 December 2026, 23:59 (UTC+5).
- Languages required: Kazakh, Russian, English.

## Risks
- Bolt token limit stops generation early (seen during work; mitigated by continuing the work with Claude).
- AI-written translations may contain mistakes, especially Turkish and French (mitigation: short simple sentences, proofreading by the author, limitation stated in `submission.json`).
- AI invents facts about the author (mitigation: every sentence checked against what the author wrote; gold medal and other claims come only from her own statements).
- Oversharing personal data (mitigation: see `02_content_privacy.md`).
- Free hosting limits (no custom headers, possible downtime) (mitigation: static files, test after upload).
- Missing image files cause broken pages (mitigation: no `<img>` before the file exists).

## Exclusions
Login, user accounts, contact form, comments, database, analytics, cookies, paid services, photos of other people, grades and documents.

## Backlog and iterations
Full list with IDs: `docs/requirements.csv`.

- Iteration 1 (Bolt.new, first version): pages, navigation, language switching in kk/ru/en, basic layout, contact page.
- Iteration 2 (Claude review and fixes): translation loader bug fixed, tr and fr added, content corrections (years, current subjects and electives, volunteering, travel and cooking texts), removal of fonts and files loaded from other sites, markers for automated checks (`data-testid`, `data-section`).
- Iteration 3 (before release): photos on the Interests page, deployment to InfinityFree, tests on the hosted site on desktop and mobile, final proofreading of kk, tr, fr.
