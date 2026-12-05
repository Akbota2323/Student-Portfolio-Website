# Akbota Abylkakova — Personal Portfolio

A clean, static personal portfolio for **Akbota Abylkakova**, a 3rd-year Information Systems student at KBTU (Kazakh-British Technical University), Almaty.

Built with **plain HTML, CSS and vanilla JavaScript only** — no frameworks, no build step, no backend, no database. Upload the files to any static host and it works.

## Features

- 8 pages, all sharing one header and footer.
- Full site translation in 5 languages: Kazakh (kk), Russian (ru), English (en), Turkish (tr), French (fr).
- Language switcher (KK | RU | EN | TR | FR) in the header of every page; the choice is saved in the browser (localStorage) and English is the default. Switching keeps the visitor on the same page.
- Per-page `<title>` and meta description in each language.
- Responsive from 360 px wide, with a hamburger menu on small screens.
- Accessibility: semantic HTML, one `h1` per page, skip link, visible focus states, keyboard-friendly navigation.
- Subtle fade-in on scroll and hover effects; all disabled when the visitor prefers reduced motion.
- No cookies and no personal data: the only thing stored is the chosen language, in the visitor's browser.

## Structure

```
├── index.html          # Home: intro, language selector, buttons to Projects and Contact
├── education.html      # KBTU, Naimanbai secondary school, olympiads, leadership
├── subjects.html       # Completed subjects with one-line descriptions
├── projects.html       # 4 course projects (descriptions only, no links)
├── skills.html         # Skills as tags, grouped by category
├── interests.html      # Interests, extracurricular activities, achievements
├── plans.html          # Plans after KBTU
├── contact.html        # Email (mailto), GitHub, privacy statement
├── css/
│   └── style.css       # All styles, commented
├── js/
│   ├── i18n.js         # Loads translations, applies them, saves the language choice
│   └── main.js         # Hamburger menu, current-page highlight, scroll reveal
├── i18n/
│   ├── kk.json         # Kazakh texts
│   ├── ru.json         # Russian texts
│   ├── en.json         # English texts
│   ├── tr.json         # Turkish texts
│   └── fr.json         # French texts
└── assets/
    └── favicon.svg
```

## Pages

1. **index.html** — short introduction, language selector, buttons to Projects and Contact.
2. **education.html** — KBTU (Information Systems); Naimanbai secondary school, gold medal; olympiads in informatics, mathematics and Russian language, including a republican olympiad; leadership in school projects.
3. **subjects.html** — completed subjects with one-line descriptions.
4. **projects.html** — OOP student assessment app, AlmatyGo, Smart Campus, Gym Booking System.
5. **skills.html** — tags grouped by category; no invented levels.
6. **interests.html** — reading, cooking, theatre, travelling; Jyly Jurek volunteering; KBTU student events; gold medal and olympiads.
7. **plans.html** — master's degree, academic mobility, continued learning.
8. **contact.html** — email a_abylkakova@kbtu.kz, GitHub (Akbota2323 / Botaa), privacy statement. No contact form.

## Run locally

The site is plain static files. Either open `index.html` directly in a browser, or serve the folder (translations are loaded with `fetch`, which needs a web server):

```bash
# any of these, from the project root:
python3 -m http.server 8080
npx serve .
```

Then open http://localhost:8080.

## Deploy to a static host

Upload the whole folder to any static host — GitHub Pages, Netlify, Vercel, Cloudflare Pages or classic shared hosting. No build step is needed.

- **GitHub Pages**: push the folder to a repository, then enable Pages for the branch (Settings → Pages).
- **Netlify / Vercel / Cloudflare Pages**: drag-and-drop the folder or connect the repository; leave the build command empty and the publish directory as the root.

## Add a language

1. Copy `i18n/en.json` to `i18n/<code>.json` (e.g. `de.json`) and translate the values. Keep the keys unchanged; proper names (project names, KBTU, "Jyly Jurek", "Гауһартас") stay as they are.
2. In every `*.html` file, add a button inside the `.lang-switch` group:
   `<button class="lang-switch__btn" type="button" data-lang="de">DE</button>`
3. In `js/i18n.js`, add the code to the `LANGS` array.

## Notes

- UTF-8 everywhere; all pages support Kazakh (ә, ғ, қ, ң, ө, ұ, ү, һ, і), Turkish (ç, ğ, ı, İ, ö, ş, ü) and French (é, è, ê, à, ç, œ) letters.
- Content and presentation are separated: all visible texts live in `i18n/*.json`, all styles in `css/style.css`.
