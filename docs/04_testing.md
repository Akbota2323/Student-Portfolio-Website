# Testing, security and quality

## Automated checks
Run on 2026-12-04 against the final contents of `src/`, served locally with `python -m http.server 8765`. The scripts were run by Claude in its workspace and the author reviewed the results. The scripts are not part of the site and are not in `src/`.

1. **Browser check (Playwright, Chromium)**, 1280 px and 375 px, all 8 pages: click KK, RU and EN through the `data-testid` buttons and read `<html lang>`; check that the title is not a raw key; check that every image has `alt`; look for `http://` in `src` and `href`; log failed requests and responses with status 400 or higher. Result: `problems: 0`.
2. **Translation check (jsdom)**: load each of 8 pages in each of 5 languages with the language stored in `localStorage`, run `js/i18n.js` and look for text that is still a raw key (such as `nav_home`), a wrong `html lang` or a raw `title_` key. Result: `bad pages: 0` (40 combinations).
3. **Key consistency**: a Python script compares the key sets of `src/i18n/kk|ru|en|tr|fr.json` and reports empty values and long strings identical to English. Result: same keys everywhere, no empty values; the only identical string is the French `title_contact` ("Contact" is the same word).
4. **Acceptance-criteria checks** (Playwright): years on the Education page in en, ru and kk; number of project cards; contact links and absence of a phone-like number; list of subjects; menu and horizontal scroll at 375 px; language kept after reload. All results are in `docs/tests.csv` (T-01 to T-13). Checks on the hosted site are T-14 to T-17, the manual test is T-18 to T-20.

## Manual user testing
Manual test with another person, done on the hosted site `https://akbota-portfolio.free.nf/`:

- **Tester:** a classmate.
- **Date:** 2026-12-04.
- **Device and browser:** iPhone 15 Pro, Safari.
- **Tasks:** the tester opened the hosted site on her phone, went through the whole site, switched between the languages and pressed all the buttons.
- **Result:** everything worked; the tester reported no problems.
- **What the tester found confusing:** nothing was reported.
- **What was changed afterwards:** nothing was changed because of this test. The short flash of raw keys on a phone was found separately by the author on her own phone the same evening and is listed in the defects table below.
- **Evidence:** the tester's verbal report to the author; there is no screenshot from the tester's phone. Recorded in `docs/tests.csv` as T-18, T-19 and T-20.

## Defects and corrections
| Defect | How it was found | Correction |
| --- | --- | --- |
| In the first Bolt version the page showed raw keys instead of text, because `js/i18n.js` read the key from an attribute value while the HTML put the key inside the element | Screenshot of the first Bolt version on 2026-11-30 (`docs/evidence/first_output_screenshot.png`, keys such as `nav_home` and `home_h1` shown on the page); then reading the Bolt project files and running the jsdom check | `js/i18n.js` now reads the key from the attribute value, from `data-key` or from the element text; verified by check 2 |
| Google Fonts, `bolt.new` Open Graph images and Vite leftover files were loaded or shipped | Reviewing the files of the first output | Removed; the site uses system fonts only; check 1 shows no external requests |
| Wrong claim that the author speaks Turkish and French | Reading the generated texts | Text changed to "Site languages: this site is available in ..." and the limitation recorded in `submission.json` |
| Two menu items called "Projets" in French | Reading the French file | "Plans" renamed to "Perspectives" in French |
| Empty photo slots on the Interests page asked for files that did not exist (would count as missing files) | Local server log and automated check | Photo blocks removed; an `<img>` is added only after the file exists |
| On a phone, raw keys (such as `prj_h1`) were visible for about a second before the text appeared on the hosted site | Author opened the hosted site on her phone (2026-12-04) | The English text is now written in the HTML itself (key in `data-i18n`, English as content), so raw keys cannot appear; if another language is saved, the page stays hidden until that language is applied (class `i18n-loading`, 3-second safety timeout); verified with a slowed and a blocked JSON file (T-17) |
| Gold-medal fact on the Home page, no years on Education, current subjects missing | Author's review | Fact removed from Home; years added; block for the 5th semester added |

## HTTPS, input validation, secrets, authentication, failure handling, backup
- **HTTPS:** the hosted site must open with `https://` (InfinityFree free SSL); all links in the code are relative or `https://`. Verified on 2026-12-04: the hosted site opens at `https://akbota-portfolio.free.nf/index.html` and the browser console shows no issues (tests T-14, T-15).
- **Input validation:** the site has no forms, search or URL parameters, so there is no user input to validate.
- **Secrets:** no keys, tokens or passwords are used or stored; search of `src/` found nothing (T-12); the hosting password is not written anywhere in the repository.
- **Authentication:** none; `has_auth` is false in `submission.json`.
- **Failure handling:** if a JSON file cannot be loaded, `i18n.js` falls back to English; if `localStorage` is blocked the default language is used.
- **Backup:** the full site and documents are in the public GitHub repository; the Bolt project is a second copy.
