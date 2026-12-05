# Behrad Zangi — NEXUS V29 (layout recovery)

This package fixes the broken V28 layout shown in screenshots: overlapping header links, collapsed experience rows and a misleading zero achievement count.

## What was changed
- Unified original V28 base styles and NEXUS theme into **site-v29.css**.
- Uses new filenames for CSS and JS to avoid browser/GitHub Pages stale-cache mismatches.
- Hardened desktop, laptop and mobile layouts and hamburger navigation.
- The 1,500+ verified career highlight remains readable even if animations cannot load.
- Preserves English/Persian translation, rotating globe, careers, case studies, résumé, insights, market dashboard and contact links.

## Publishing
1. Back up your GitHub repository or save the current state via GitHub commit history.
2. Extract ZIP; upload ALL files directly to repository root, not inside a folder.
3. Commit changes on `main`; GitHub Pages should serve index.html from repository root.
4. Check the home page and resume, cases, insights and intelligence pages in both languages and on mobile.
5. Older unused CSS/JS files may remain in GitHub. They will not be referenced by this version; delete separately if desired.

Note: automated browser rendering was restricted in the authoring environment; source structure and JS syntax were checked, but final deployment must be checked in a real browser.
