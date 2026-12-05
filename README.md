# Behrad Zangi — CLARITY V30

A quieter, more focused version of NEXUS, built on the working V29 site.

## Design changes
- Fewer main navigation choices (About, Experience, Expertise, Insights); contact is a dedicated button.
- Simplified hero: one clear positioning statement and one digital globe. Removed four floating orbital text chips.
- Easier to scan: calmer background, larger whitespace, two-column expertise cards, accessible expandable career timeline.
- Homepage now prioritizes an introduction, experience, expertise and contacting Behrad. Detailed CV and Economic Intelligence are one click away.
- No overlapping fixed Portfolio Guide; it is now an optional contact-section button.
- Preserves English/Persian translation, résumé, case studies, publications, FX dashboard and LinkedIn contact.

## Publish
Upload **all extracted contents** of this folder to the repository root, then Commit. The file names `site-v30.css` and `site-v30.js` deliberately differ from V29 to avoid cached layout styles. Old unused files can be deleted later.

## Notes
The FX dashboard uses daily reference data (not live market trading prices). The site is static and needs no backend. Test both languages and mobile before relying on the live deployment.


## V31: Refined globe

The hero illustration is now an interactive geographic globe with subtle land-map dots, limited decorative international data routes, atmospheric glow, and reduced visual noise. Drag horizontally to rotate. Respects the Reduce Motion system preference and the website's motion toggle. Land shapes come from the Natural Earth public-domain low-resolution dataset; route lines are decorative and are not statements about professional clients or operations.


## V32 — Career Orbit
Interactive navigation around the globe: About, Career, Expertise, Opportunities and Contact. On narrow screens the orbit becomes a two-column grid; all links work without JavaScript. Choosing a collaboration topic prepares a bilingual email via the visitor's default email app. No data are submitted to a server. Visual motion respects reduced-motion settings. Base: Clarity V31.

Deploy: upload the *contents* of this package into the root of your GitHub Pages repository. CSS/JS are versioned to avoid stale-cache conflicts. If the repository contains superseded files, remove those manually after confirming deployment.
