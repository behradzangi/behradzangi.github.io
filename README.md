# Behrad Zangi — Global Markets Edition

Full bilingual static portfolio with a **faceless**, **logo-free hero illustration** depicting the global economy. English/Persian toggle, responsive navigation and animated orbital display.

## Deploy
Upload the **contents** of this folder to the root of your GitHub Pages repository (not the ZIP and not the enclosing folder). GitHub Pages should use `main` / `/(root)`.

**Important:** uploading a new version does not automatically delete files that existed in older versions. Remove unused legacy files separately if desired.

## Contents
`index.html`, `styles.css`, `script.js`, `intelligence.html`, `intelligence.js`, `resume.html`, `cases.html`, `insights.html`, `assets/global-intelligence.webp`, `robots.txt`, `sitemap.xml`.

## Notes
- No face or personal monogram appears in the main hero illustration. The header wordmark BZ is kept from the site's established navigation.
- Historical and latest FX rates are requested from Frankfurter's no-key API, **not real-time market quotes**. If offline or blocked, the site shows an error rather than invented data.
- The Portfolio guide answers a few prewritten questions and is not an AI assistant.
- No API keys, paid services or build tools required.
- The language selection persists locally. A reduced-motion button and the device's motion preference are supported.
- Article dates reflect drafting for this version on 5 Dec 2026. Do not present them as published elsewhere.
- If you prefer **only to replace the hero image in an older V26** rather than deploy this complete build, replace the image used by its portrait `<img>` in that version and keep CSS `object-fit:cover; border-radius:50%`. The exact portrait filename in V26 is not available here, so no automatic overwrite can be guaranteed.
