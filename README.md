# TSIS #01 personal website

Personal multilingual website of a 3rd-year Information Systems student at KBTU. The first version was generated with Bolt.new (vibe coding); later changes and the engineering documents were prepared with Claude. Every AI exchange is recorded in `ai/`.

## Student
- Name: Abylkakova Akbota
- Student ID: 24B031599
- Course: Software Engineering, TSIS #01 (KBTU)

## Links
- Website: see `submission.json` (`site_url`, HTTPS, InfinityFree)
- Repository: https://github.com/Akbota2323/tsis01-24B031599
- Vibe-coding project (Bolt.new): https://student-portfolio-we-zl5f.bolt.host
- Release tag: `v1.0`

## Scope
Eight static pages (Home, Education, Subjects, Projects, Skills, Interests, Plans, Contact) in five languages: Kazakh, Russian and English (required) and Turkish and French (extra). No login, no forms, no database, no server code. The language is chosen with buttons and remembered in the browser (`localStorage`, key `portfolio-lang`).

Out of scope: user accounts, comments, contact form, analytics, cookies.

## How to run
The site is plain HTML, CSS and JavaScript with no build step.

```bash
cd src
python -m http.server 8080
# open http://localhost:8080/index.html
```
Opening `index.html` directly from the disk shows only English; other languages do not work, because the browser blocks `fetch` of the JSON files; use a local server or the hosted site.

To deploy, upload the contents of `src/` into `htdocs/` on the hosting (see `docs/06_deployment.md`).

## Repository map
| Path | Content |
| --- | --- |
| `src/` | website files exactly as uploaded to `htdocs` |
| `src/i18n/*.json` | translations (kk, ru, en, tr, fr), same keys in every file |
| `docs/01_requirements.md` ... `08_checkpoints.md` | engineering documents T1-T8 |
| `docs/requirements.csv`, `docs/tests.csv` | requirements and tests |
| `docs/diagrams/` | Mermaid sources: use case, sequence, component, sitemap, wireframes |
| `docs/evidence/` | initial prompt, first output, screenshots |
| `ai/` | records of AI exchanges |
| `submission/` | files for the course submission |

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
