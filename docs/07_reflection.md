# Reflection (400-600 words)


## From first prompt to launch
I started by reading the assignment and listing what I wanted to say about myself: school, university, subjects, projects, skills, hobbies and plans. I gave this information to Claude, which helped me turn it into a plan and a long prompt for Bolt.new. Bolt produced the first version of the site with eight pages and a language switcher. I did not use it as it was. The free Bolt plan has a limited number of tokens, and during the work I saw a token-limit warning, so I decided to make further changes only with Claude, which could change the files directly. I also wanted to keep the design I already liked, so when Claude offered a more minimal redesign I rejected it and we restored the original look.

## What I verified
The most important thing was that the language buttons really worked. In the first version the pages showed internal keys instead of text, so the site looked finished but was not. I found the reason with Claude: the loader read the key from the wrong place. After the fix I looked at the pages myself in Kazakh, Russian and English and the automated checks confirmed all five languages on all eight pages. I also checked every fact in the texts against what I wrote myself. For example, I removed a sentence that suggested I know Turkish and French, because I only added those languages to the site, and I corrected the school and university years. I removed Google Fonts and other outside files so that the site does not load anything from third parties, and I searched the code for secrets and personal data. I did not publish my phone number, address, grades or documents. Manual testing with another person: classmate tested everything on her phone and checked all the languages and buttons and eventually said that everything was working.

## Remaining limitations
The Interests page has no photos yet, because I have not chosen which of my own photos I am comfortable publishing; I did not leave empty photo places, because they would be missing files. The Turkish and French texts were prepared with AI help. There is no contact form, only an e-mail link and a GitHub link. In Russian and Kazakh the menu can wrap to two lines on medium screens. 

## Next improvement
I would ask someone who speaks Turkish and French to read those pages, and make the menu look better in the longer languages. If I build another site I would write down the exact first prompt and take screenshots at once, because it is much harder to collect this evidence later. Working with AI was fast, but the real work was reading the result, testing it and deciding what to keep.
