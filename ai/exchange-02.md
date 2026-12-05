---
id: 2
date: 2026-11-30
tool: Bolt.new
model: Not shown by Bolt
stage: implementation
---
## Prompt summary
I asked Claude to write a prompt for Bolt (first an updated prompt, then a final one), and sent that prompt to Bolt.new to generate the first version of the site: eight pages, five languages (kk, ru, en, tr, fr) with JSON translations, a language switcher, a mobile menu and a privacy note, with no outside services.

## Exact prompt
Requests to Claude for the prompt (copied from the chat):

1. Build a personal portfolio website for a university student. Use plain HTML, CSS and vanilla JavaScript only (no React, no backend, no database, no build step), so that the output is a static site that can be uploaded to a free shared host. Do not add unnecessary packages.

OWNER
Abylkakova Akbota, 3rd-year Information Systems student at KBTU (Kazakh-British Technical University), Almaty.

LANGUAGES
Kazakh (kk), Russian (ru), English (en), Turkish (tr), French (fr). Kazakh, Russian and English are the primary languages and must be complete; Turkish and French must also be complete for every page, not partially translated. All text lives in five files: i18n/kk.json, i18n/ru.json, i18n/en.json, i18n/tr.json, i18n/fr.json (navigation, buttons, headings, body text, page titles, meta descriptions, alt texts). A small i18n.js loads the JSON, fills elements marked with data-i18n attributes, sets <html lang>, updates document.title, and saves the choice in localStorage. A language switcher (KK | RU | EN | TR | FR) must be visible in the header of EVERY page, keep the visitor on the same page after switching, and default to English. Use UTF-8 everywhere and make sure special letters render correctly: Kazakh (ә, ғ, қ, ң, ө, ұ, ү, һ, і), Turkish (ç, ğ, ı, İ, ö, ş, ü) and French (é, è, ê, à, ç, œ). On mobile the switcher must still fit in the header (use a compact dropdown if needed). Do not translate proper names: project names, the school name, KBTU and the book title "Гауһартас" stay as they are.

PAGES (separate HTML files, shared header/footer)
1. index.html: short introduction, language selector, buttons to Projects and Contact.
2. education.html: KBTU, major Information Systems; previous school: Naimanbai secondary school, graduated with a gold medal; took part in olympiads in informatics, mathematics and Russian language, including a republican olympiad; often a leader in school projects.
3. subjects.html: completed subjects with one-line accurate descriptions: Programming Principles 1 and 2, Calculus 1 and 2, Linear Algebra, Discrete Structures, Statistics, Databases, Algorithms and Data Structures, Computer Architecture, Web Development, IT Infrastructure and Computer Networks, Object-Oriented Programming and Design.
4. projects.html: four projects as cards, descriptions only, no links: (a) OOP course: a student assessment and university data app in the style of a university portal; (b) Web Development: AlmatyGo, a travel and booking system; (c) Software Engineering: Smart Campus, a room availability checker; (d) BIS: Gym Booking System. Do not invent technologies, features or results that are not listed here.
5. interests.html: reading books (loves fantasy and melodrama; favourite book is the Kazakh book "Гауһартас"); cooking dishes from different countries (dislikes typical everyday dishes); theatre (hometown did not stage popular plays, after moving to Almaty she fell in love with theatre and visited many well-known theatres); travelling (loves it). Achievements: gold medal, olympiads.
6. plans.html: after KBTU, pursue a master's degree and take part in an academic mobility program during it; wants to keep learning more in her field.
7. contact.html: email a_abylkakova@kbtu.kz as a mailto link, GitHub link (https://github.com/Akbota2323), and a short privacy statement saying that the site publishes only public information, collects no personal data and has no cookies besides saving the chosen language in the browser. No contact form.

DO NOT include: phone number, home address, grades, documents, certificates, or any invented facts, awards or places in competitions. No placeholder text like "Lorem ipsum".

DESIGN
Clean, modern, restrained style (reference: simple personal sites like karpathy.ai). Calm colour palette, readable font that supports Latin, Cyrillic, Kazakh and Turkish letters, sufficient contrast. Light subtle animations (fade-in on scroll, hover effects) that respect prefers-reduced-motion.

NON-FUNCTIONAL REQUIREMENTS
- Responsive, works from 360 px width (mobile menu with a hamburger button).
- Accessibility: semantic HTML (header, nav, main, footer), one h1 per page, alt text for every image, visible focus states, keyboard navigation, skip link.
- Meaningful <title> and meta description per page and per language.
- All five languages must have identical page structure and terminology.
- Performance: small files, no heavy libraries.
- Maintainability: content separated from presentation, clear folder structure (css/, js/, i18n/, assets/), commented code.

ALSO CREATE
- README.md: project description, structure, how to run locally, how to add a language, how to deploy to a static host.
- AGENTS.md: project scope, commands, conventions (naming, i18n rules, how to add texts), acceptance criteria, and the privacy rules above.

The exact prompt that was sent to Bolt.new is saved without changes in `docs/evidence/initial_prompt.md`.



## Complete response
Bolt.new answered by generating the project and showing its step-by-step "Thoughts" log in the Bolt chat. The generated project is saved as `docs/evidence/first_output_bolt.zip` (package-lock.json removed) and, as the first commit of this repository, in the folder that was later renamed `src/`. 
I'll build this static portfolio site. First, let me check the existing project setup.


3
0123456789
actions taken
I'll build the full static portfolio now. Let me first get a suitable portrait photo.


pexels_search
Photo service is unavailable, so I'll use a tasteful monogram avatar instead. Now writing the core files.


write_file
Now the other seven pages.


7
0123456789
actions taken
Pages done. Now the styles and scripts.


4
0123456789
actions taken
Now the five translation files. First a small tweak to the i18n script so each page gets its own title/meta keys.


2
0123456789
actions taken
Let me remove the two duplicate unused keys from the English file, then write the remaining four languages.


6
0123456789
actions taken
Now the documentation files, then I'll validate everything.


2
0123456789
actions taken
Now I'll validate: JSON syntax, key consistency across all five languages, and that every data-i18n key used in HTML exists in the translations.



## Output used
The generated project: eight HTML pages, `css/style.css`, `js/i18n.js`, `js/main.js` and five JSON files.

## Problems found
Translations did not apply and raw keys were shown on the pages (screenshot `docs/evidence/first_output_screenshot.png`, 2026-11-30); Google Fonts, `bolt.new` images and Vite leftover files were included; a token warning appeared in Bolt.

## Changes made
Nothing was changed inside Bolt. The generated project was exported and fixed in exchanges 4 and 5.

## Verification sources
Opened the site locally and compared it with the prompt.
