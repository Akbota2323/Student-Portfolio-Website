---
id: 1
date: 2026-11-29
tool: Claude 
model: Claude Sonnet 5.5
stage: planning
---
## Prompt summary
I attached the TSIS #01 assignment PDF and asked what I had to do. Then I answered Claude's questions about myself (school, subjects, projects, skills, hobbies, plans, languages) so that the content of the site could be planned.

## Exact prompt
Messages sent by the author, in order (copied from the chat):

1. 1. I graduated with a gold medal in my last school and participated in many Olympiads (computer science, mathematics, Russian). She also participated in the republican Olympiad . She was a leader in many projects. My hobbies in school days were watching movies, but nowadays I like to read various books and cook. 2. Here are some examples that I gave in the 5th session.Projects from CHINA, first of all, on the PLO, we had a project like wsp as an appendix to the description and all the data of the KBTU application, as well as a web development project for the Almaty Travel and Booking System, smart campus software and the BIS 3 gym booking system.something on GitHub.
2. 1.Naimanbai secondary school 2. I don't remember the name of the specific Olympiads anymore, I still have my diplomas at home 3. I think there are enough descriptions 4. a_abylkakova@kbtu.kz 5. I love fiction and romance.My favorite book is the Kazakh book Gaukhartas, I also went to the theater.Another hobby is going to theaters. I went to all the popular theaters. Why it appeared is because there were no popular theaters in our city, and as soon as I came to Almaty, I fell in love with theaters. In cooking, I like to make dishes from different countries.
3. I want to study for a master's degree after graduating from KBTU, and during my master's degree I want to study academic mobility. I want to study more in my field. 2. The same story that I wrote. I'll also add traveling to my hobby. I really like to travel.
4. add more languages Turkish and French
5. 1.C++,Python,Java,SQL,JavaScript,Postman,Computer Network and etc.2. Yes, I was a participant in the Zhyly Zhurek volunteering, and since the first one I have been going to student events.


## Complete response
1. Content (what I already have)
School: graduation with a gold medal, Olympiads in computer science, mathematics and the Russian language, the Republican Olympiad, the role of a leader in many projects.
Hobbies: currently reading books and cooking. The films relate to school days, they can be mentioned briefly.
Items (according to your table): Programming Principles 1 and 2, Calculus, Linear Algebra, Discrete Structures, Statistics, Databases, Algorithms and Data Structures, Computer Architecture, Web Development, IT Infrastructure and Computer Networks, OOP and Design, Software Engineering, Fundamentals of Business for IS, Fundamentals of IS, Cyber Security Fundamentals. We are currently in the 5th semester, so we do not include the subjects of the 6th semester in the "studied" ones.
Projects:
OOP: University assessment and data System (in the WSP style);
Web Development: AlmatyGo Travel&Booking System;
Software Engineering: Smart Campus;
BIS: Gym Booking System.
Contacts: email and GitHub.
What needs to be clarified
The name of the school. It is required for the "Education" section, but it is up to you to publish it or not.
Specific Olympiads. Achievements require names and results (place, year), otherwise there will be a general text. Don't write something that didn't happen: false statements get a lower score.
Links to project repositories. Do I need to post the code publicly, or will there be enough descriptions?
Mail. It is better to publish your work address (for example, university address) rather than your main personal address.
Books and cooking. Do you want to add which genres or books you like? This will make the Interests section more lively.

Answer this, and I'll put together the complete T1 (requirements, user stories, backlog) and T2 (content inventory and data classification) sections.
2. Thanks, that's enough for T1 and T2. Below are the prepared sections for the report.

T2:
Data classification Data Status Comment
First and last name publicly in the form in which you are ready to show them.
KBTU, Information Systems, 3rd year public	
Naimanbai secondary school, gold medal publicly (confirm that you agree)	We call the school by its name only, without an address.
Olympiads (computer science, mathematics, Russian, republican) are publicly, in a general formulation without places and names, there are no diplomas yet. We don't write fictional results.
The list of subjects studied is publicly available only for subjects from semesters 1-4. There are no ratings
Projects (OOP, AlmatyGo, Smart Campus, Gym Booking) are publicly available as descriptions without code and links to private repositories
Hobbies (books, theaters, cooking) in public	
Email a_abylkakova@kbtu.kz is publicly a university address, not a personal one
GitHub is public only if there is no personal data or private repositories in the profile.
Phone number, home address, grades, certificates, documents are not published by the assignment requirement
Photo undefined if you add your own photo, indicate that it is yours. Photos of other people with permission only

Content Inventory (sources and owners):

the texts are in three languages: the author writes, the translations are checked manually;
icons and fonts: only with open licenses, the license of each is recorded;
Photos: only your own, the rest of the images are generated or licensed.

Contact without unnecessary details: university email and link to GitHub.

T2: A brief risk assessment
Oversharing: Only the agreed list above is published, and it is checked again before launching.
Copyright: only your photos and content are used, or resources with an open license are used, and sources are recorded.
False claims: AI can "embellish" the text, so every achievement is checked against reality (especially the Olympics).
Generation bias: AI-generated texts are manually proofread and edited.
Account security: the site is static, without login and without passwords, the hosting uses a strong password and the password is not published anywhere.
T1: backlog (priorities and iterations)

Iteration 1 (MVP): FR-01, FR-02, FR-08 (language), FR-07 (contacts and privacy), NFR-01, NFR-03.
Iteration 2: FR-03 (subjects), FR-04 (hobbies and achievements), FR-05 (projects), FR-06 (plans), NFR-06 (performance), Animations (optional).


For the rest of the user stories (US02–US06) and their Given/When/Then criteria (AC-02 et seq.), use a sample from my last post.

For the next steps, you need to
Plans for the future. In one or two phrases: where do you want to go after KBTU? (QA, development, master's degree, something else?) Without this, the FR-06 section is empty.
What do you want to write in the section about theaters. I will put my story (that there were no theaters in your city, but you fell in love with them in Almaty) into a short text in three languages.

When you send the plans, we'll move on to T3: sitemap, wireframe, and UML diagrams in Mermaid. I can also assemble the T1+T2 report into a document.
3. T3: Architecture
Type: static website (HTML + CSS + JavaScript), without a server and database. Hosting on InfinityFree.
Structure: one page per section, shared header, footer and language switch.
Navigation: menu at the top (burger menu on the phone), language selection button is visible on each page.
Language switching: the texts are in kk.json, ru.json, en.json, and i18n.js inserts them into the page, updates the lang and the tab title.
Storage: The selected language is stored in localStorage, personal data is not stored.
T3: two design solutions and trade-offs
Static website instead of PHP/CMS. Pros: easier, faster, safer (no database and no login), easy to host on free hosting. Minus: there is no server form, so the contact is via mail and GitHub.
Translations in JSON and substitution via JS, not three copies of pages. Pros: one template and a single structure, easier to maintain. Cons: dependence on JS and worse indexing by search engines. This is offset by the correct lang and metadata.

Reuse: if you use fonts, icons, or CSS frameworks (Bootstrap, etc.), enter the name and license of each in the report.

Texts of the "About me" section

Plans

KK: After KBTU, I plan to enroll in the master's program, and during the master's program, I will undergo academic mobility abroad. I want to study as much as possible in my industry.
RU: After graduating from KBTU, I plan to enroll in a master's degree, and during my studies, I will undergo academic mobility. I want to study more in my industry.
EN: After KBTU, I plan to pursue a master's degree and take part in an academic mobility program during it. I want to keep learning more in my field.

Theaters

EN: There were no popular plays staged in my hometown. When I came to Almaty, I fell in love with the theater and went to most of the famous theaters.
EN: Popular plays were not staged in my hometown. After moving to Almaty, I fell in love with theatre and visited many of the well-known ones.
KK: Menin kalamda tanymal performance by koylmaytyn. Almatyga kelgennen keyin theaters zhaksy korip kettim zhane koptegen tanymal theaters bardim.

(Here I wrote "most" because "all" sounds like an exaggeration. If you really were in all of them, correct me.)

Travel: RU: "I really love traveling." EN: "I really love traveling." KK: "Sayahattaudy ote zhaksy koremin."

Check the Kazakh texts yourself or ask a familiar speaker. The task requires self-verification of translations.

Further

The next step according to the plan, T4: I will make an exact first prompt for Bolt.new with requirements, structure and content, and you will insert it and save the result. To do?

## Output used
The explanation of the assignment, the list of eight pages, the idea of five languages and the content plan that became `docs/01_requirements.md`, `docs/02_content_privacy.md` and `docs/03_design.md`.

## Problems found
Claude's drafts contained statements the author had not made; the author removed everything she had not told Claude herself. The names of the olympiads were not known (message 5), so they were left out. The name of the volunteering organisation was later corrected to "Zhyly Zhurek".

## Changes made
Content was limited to the author's own statements; the drafts were shortened and edited by the author.

## Verification sources
The author's own information and the assignment PDF.
