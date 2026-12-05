# Initial prompt (exact text sent to Bolt.new)

Build a personal portfolio website for a university student. Use plain HTML, CSS and vanilla JavaScript only (no React, no backend, no database, no build step), so that the output is a static site that can be uploaded to a free shared host. Do not add unnecessary packages.

OWNER
Abylkakova Akbota , 3rd-year Information Systems student at KBTU (Kazakh-British Technical University), Almaty.

LANGUAGES
Kazakh (kk), Russian (ru), English (en), Turkish (tr), French (fr). Kazakh, Russian and English are the primary languages; Turkish and French are additional languages, but all five must be complete for every page, not partially translated. All text lives in five files: i18n/kk.json, i18n/ru.json, i18n/en.json, i18n/tr.json, i18n/fr.json (navigation, buttons, headings, body text, validation or error messages, page titles, meta descriptions, alt texts). A small i18n.js loads the JSON, fills elements marked with data-i18n attributes, sets <html lang>, updates document.title and meta description, and saves the choice in localStorage. A language switcher (KK | RU | EN | TR | FR) must be visible in the header of EVERY page, keep the visitor on the same page after switching, and default to English. Use UTF-8 everywhere and make sure special letters render correctly: Kazakh (ә, ғ, қ, ң, ө, ұ, ү, һ, і), Turkish (ç, ğ, ı, İ, ö, ş, ü) and French (é, è, ê, à, ç, œ). On mobile the switcher must still fit in the header (use a compact dropdown if needed). Do not translate proper names: project names, the school name, KBTU, "Jyly Jurek" and the book title "Гауһартас" stay as they are.

PAGES (separate HTML files, shared header and footer)
1. index.html: short introduction, language selector, buttons to Projects and Contact.
2. education.html: KBTU, major Information Systems; previous school: Naimanbai secondary school, graduated with a gold medal; took part in olympiads in informatics, mathematics and Russian language, including a republican olympiad; often a leader in school projects.
3. subjects.html: completed subjects with one-line accurate descriptions: Programming Principles 1 and 2, Calculus 1 and 2, Linear Algebra, Discrete Structures, Statistics, Databases, Algorithms and Data Structures, Computer Architecture, Web Development, IT Infrastructure and Computer Networks, Object-Oriented Programming and Design.
4. projects.html: four projects as cards, descriptions only, no links: (a) OOP course: a student assessment and university data app in the style of a university portal; (b) Web Development: AlmatyGo, a travel and booking system; (c) Software Engineering: Smart Campus, a room availability checker; (d) BIS: Gym Booking System. Do not invent technologies, features or results that are not listed here.
5. skills.html: skills grouped by category, shown as simple tags (no percentage bars or invented proficiency levels). Programming languages: C++, Python, Java, JavaScript. Programming concepts: programming fundamentals, object-oriented programming and design, algorithms and data structures. Databases: SQL, relational databases. Web: HTML, CSS, JavaScript. Networking: computer networks, IT infrastructure. Tools: Postman. Computer science foundations: computer architecture. Mathematics: calculus, linear algebra, discrete structures, statistics. Currently studying (5th semester): software engineering, cybersecurity fundamentals, basics of information systems. Do not add any skills, tools or levels that are not listed here.
6. interests.html (title: Interests and activities): reading books (loves fantasy and melodrama; favourite book is the Kazakh book "Гауһартас"); cooking dishes from different countries (dislikes typical everyday dishes); theatre (hometown did not stage popular plays, after moving to Almaty she fell in love with theatre and visited many well-known theatres); travelling (loves it). Extracurricular activities: volunteer participant in the "Jyly Jurek" volunteering initiative; regularly attends student events at KBTU since the first year. Achievements: gold medal, olympiads. Do not invent dates, roles or results for any activity.
7. plans.html: after KBTU, pursue a master's degree and take part in an academic mobility program during it; wants to keep learning more in her field.
8. contact.html: email a_abylkakova@kbtu.kz as a mailto link, GitHub link Akbota2323 (Botaa), and a short privacy statement saying that the site publishes only public information, collects no personal data and has no cookies besides saving the chosen language in the browser. No contact form.

DO NOT include: phone number, home address, grades, documents, certificates, or any invented facts, awards, skills or places in competitions. No placeholder text like "Lorem ipsum".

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
- README.md: project description, structure, list of all pages, how to run locally, how to add a language, how to deploy to a static host.
- AGENTS.md: project scope, commands, conventions (naming, i18n rules, how to add texts), acceptance criteria, and the privacy rules above.


Platform: Bolt.new (free plan). First usable output: `first_output_bolt.zip` in this folder (the project files as downloaded from Bolt before any manual or Claude edits; `package-lock.json` removed to save space). Screenshots of the first output: add as `first_output_*.png` in this folder.
