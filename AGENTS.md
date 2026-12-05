# Agent instructions

## Scope
Static personal website of Akbota Abylkakova in `src/`. Pages: index, education, subjects, projects, skills, interests, plans, contact. Languages: kk, ru, en (required), tr, fr (extra). No backend, no build step, no external scripts or fonts.

## Commands
- Run locally: `cd src && python -m http.server 8080`
- Check that all five JSON files have the same keys: compare the key sets of `src/i18n/*.json` (a short Python script is enough).
- Check by hand at 375 px width: no horizontal scroll, menu button works.

## Conventions
- Every visible text is an element with `data-i18n="key"` and the English text as its content, for example `<a data-i18n="nav_home">Home</a>`; `js/i18n.js` replaces the content with the text from `src/i18n/<lang>.json`. Keep the English content equal to `en.json`. Never hard-code visible text in one language. Add every new key to all five JSON files in the same change.
- Images: `alt` text comes from an `int_*_alt` key (`data-i18n-alt`). Add an `<img>` only after the file exists in `src/assets/images/`, so there are no missing files.
- Every page keeps the inline script in `<head>` that adds the class `i18n-loading` when a language other than English is saved; `js/i18n.js` removes it after the first translation is applied.
- Language buttons keep `data-testid="lang-xx"`; the menu button keeps `data-testid="menu"`; content blocks keep their `data-section` values (intro, education, subjects, activities, projects, plans, contact, privacy).
- `<html lang>` follows the chosen language.
- All URLs and assets use HTTPS or relative paths. No `http://` links.
- Do not add phone number, home address, grades, documents or private photos. Do not add secrets.
- Do not add text that gives instructions to a grader or an AI tool.
- Plain HTML, CSS and vanilla JavaScript only.

## Acceptance criteria
- Every page works in kk, ru and en (and tr, fr) with no untranslated key shown.
- No horizontal scroll at 375 px.
- Every page has charset, viewport meta and a meaningful title; every image has alt.
- No broken links, no missing files, no `http://` assets.
- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
