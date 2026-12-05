# Behrad Zangi — NEXUS V28

An executive intelligence personal website, redesigned with an interactive dotted 3D globe instead of any portrait, logo, or static hero image. Includes EN/FA switch, career experience, economic insights, business advisory, selected work, reference FX dashboard, and direct contact.

## Deployment

Upload all files and folders from this directory into the **root** of the `behradzangi.github.io` GitHub repository on branch `main`; commit changes. Remove legacy image files if desired. GitHub Pages should publish from `main / (root)`.

## Important

- No API secrets, back end, or build tools needed. Reference exchange rates rely on the public Frankfurter API and may be unavailable due to connectivity. They are **not live trading quotes**.
- Click FA / EN for RTL Persian and English. Mobile menu collapses under 920 px.
- Globe rotates and responds to pointer drag. Devices requesting reduced motion receive a static globe.
- No photograph, person, personal monogram, or logo is in the hero.
- The independent Website Portfolio Guide is a local FAQ, not a generative AI assistant.
- Use `python -m http.server 8000` and open `http://localhost:8000` for local preview.
