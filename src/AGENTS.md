# AGENTS.md — project guide for agents

## Scope

Static personal portfolio for Akbota Abylkakova, 3rd-year Information Systems student at KBTU, Almaty. Plain HTML + CSS + vanilla JS only. **No frameworks, no build step, no backend, no database, no extra packages.** The deliverable is a folder of static files uploadable to any free shared host.

## Commands

```bash
# serve locally (fetch() for translations requires a web server)
python3 -m http.server 8080
# then open http://localhost:8080
```

There is no build or test command. Verify changes by serving and checking pages, and validate JSON with a parser when editing `i18n/*.json`.

## Structure

- `*.html` — 8 pages: `index`, `education`, `subjects`, `projects`, `skills`, `interests`, `plans`, `contact`. All share the same `<header>` (nav + language switcher) and `<footer>`.
- `css/style.css` — the only stylesheet; 8px spacing scale, calm blue palette, reveal animation with `prefers-reduced-motion` support.
- `js/i18n.js` — translation loader (`data-i18n` elements, per-page `<title>` and meta description via `title_<page>` / `meta_<page>` keys, `<html lang>`, localStorage).
- `js/main.js` — hamburger menu, current-page highlight, scroll reveal.
- `i18n/{kk,ru,en,tr,fr}.json` — all texts. Content lives here, never hardcoded in HTML except proper names.
- `assets/` — favicon and other static assets.

## Conventions

### Naming

- Files and folders: lowercase, no spaces.
- i18n keys: `snake_case`, prefixed by page (`nav_`, `home_`, `edu_`, `sub_`, `prj_`, `skl_`, `int_`, `pln_`, `cnt_`, `footer_`) plus shared keys (`skip_link`, `menu`, `language`).
- Language codes: `kk`, `ru`, `en`, `tr`, `fr`.

### i18n rules

- Every page's title key is `title_<page>` and meta description `meta_<page>` (page name without `.html`; home uses `title_index` / `meta_index`).
- All five language files must contain **exactly the same set of keys** — no partial translations.
- Do not translate proper names: project names (AlmatyGo, Smart Campus, Gym Booking System), the school name, KBTU, "Jyly Jurek", and the book title "Гауһартас".
- Encode Kazakh `ә ғ қ ң ө ұ ү һ і`, Turkish `ç ğ ı İ ö ş ü` and French accented letters directly in UTF-8 (ensure files are saved as UTF-8 without BOM).
- To add a language: new `i18n/<code>.json` with identical keys, a button in every `.lang-switch` group, and the code added to `LANGS` in `js/i18n.js`.
- New UI text: add `data-i18n="key"` in HTML and the key to **all five** JSON files in the same change.

### HTML/CSS

- Semantic markup: `header`, `nav`, `main`, `footer`; exactly one `h1` per page.
- Every `<img>` needs `alt`; decorative elements `aria-hidden="true"`.
- Keep the skip link, focus-visible states and keyboard operability intact.
- Responsive from 360 px; the mobile menu is the hamburger (`#nav-toggle` + `#nav-menu`).

## Acceptance criteria

1. Site works from any static host with no build step.
2. All 8 pages render correctly; header/footer identical across pages; nav highlights the current page.
3. All 5 languages are complete for every page (titles, meta descriptions, nav, body, buttons); switching language stays on the same page; choice persists after reload; default is English.
4. Special letters (Kazakh, Turkish, French) render correctly everywhere, including JSON-loaded text.
5. Responsive at 360 px; hamburger menu works; keyboard navigation and skip link work.
6. Animations are disabled under `prefers-reduced-motion: reduce`.
7. `python3 -m json.tool i18n/*.json` passes for all language files; key sets are identical across files.

## Privacy rules (hard requirements)

- **Never include**: phone number, home address, grades, documents, certificates, or any invented facts, awards, skills, tools, levels, dates, roles or competition placements not explicitly listed in the project scope.
- The site publishes only public information, collects no personal data and has no cookies besides saving the chosen language in the browser (localStorage key `portfolio-lang`).
- No contact form. Contact is the `mailto:` link and the GitHub link only.
- No placeholder text ("Lorem ipsum" or similar).
