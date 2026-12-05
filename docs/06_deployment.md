# Deployment and launch
Deployed and verified on 2026-12-04

## Hosting platforms (all must use HTTPS)
- InfinityFree free hosting (free subdomain, free SSL certificate), HTTPS.
- GitHub (public repository), HTTPS.
- Bolt.new (first version and project link), HTTPS: https://student-portfolio-we-zl5f.bolt.host

No hosting, domain or subscription is bought.

## Public URL
https://akbota-portfolio.free.nf/ (same value in `submission.json` `site_url`, `submission/04_Demo.txt` and the form)

## Release tag
`v1.0`, created after `submission.json` is committed. The full 40-character SHA is given in the submission form and is printed by `git rev-parse v1.0`.

## Launch date
2026-12-04

## Screenshots
- `docs/evidence/deploy_home_en_desktop.png`: home page in English on desktop, `https://akbota-portfolio.free.nf/index.html` in the address bar
- `docs/evidence/deploy_console_no_issues.png`: browser console on the hosted site, "No issues"
- `docs/evidence/deploy_projects_en_mobile.png`: Projects page in English on a phone
- `docs/evidence/deploy_interests_tr_mobile.png`: Interests page in Turkish on a phone
- `docs/evidence/deploy_home_ru_desktop.png`: home page in Russian on desktop, language button RU active
- `docs/evidence/deploy_home_kk_desktop.png`: home page in Kazakh on desktop, language button KK active

## Checks on hosted site
Repeat on the hosted URL, not on localhost: open every page; switch KK, RU, EN, TR, FR; reload; open the menu at 375 px; look at the browser console for 404 or mixed-content errors; check that no page shows a raw key. Record the results as new rows in `docs/tests.csv`.

Done on 2026-12-04 by the author: home page in English on desktop over HTTPS, browser console shows no issues, Projects (English) and Interests (Turkish) open correctly on a phone (tests T-14 to T-16). On 2026-12-04 the author opened the home page in Russian and in Kazakh on the hosted site on desktop: the texts, the menu and the language buttons are translated, no raw keys are shown. On 2026-12-04 the author also checked the hosted site on a phone: Kazakh and Russian display correctly, all 8 pages open, the mobile menu opens and closes, and no raw keys are shown.

## Hosting limitations
- Files are uploaded to `htdocs` (contents of `src/`, not the folder `src` itself).
- Free plan: possible short downtime, no control over server headers, and the hosting may show an error page or ads in some cases; the site is static, so nothing else depends on the server.
- JSON files must be uploaded with the `i18n` folder, otherwise translations do not load.
- Uploads are done by hand through the hosting file manager or FTP; credentials are kept only by the author and never committed.