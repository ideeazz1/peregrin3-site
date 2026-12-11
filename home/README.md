# Connected-platform homepage

The bilingual homepage leads with a fixed platform promise and one action, “Explore your industry.” A five-second silent film follows an order change from the customer to the teammate preparing the invoice. Seven expandable capabilities describe what a tailored platform can do. Transportation, Accounting & Tax, and Builders & Contractors share a reusable Space layout with a film, possible inputs, an owner decision and a way to measure the result.

## Review captures

| Language | 1440 px desktop | 390 px mobile | Industry films |
| --- | --- | --- | --- |
| English | [First screen](review/en-desktop.webp) · [Full page](review/en-desktop-full.webp) | [First screen](review/en-mobile.webp) · [Full page](review/en-mobile-full.webp) | [Three Spaces](review/en-stories.webp) |
| Español | [Primera pantalla](review/es-desktop.webp) · [Página completa](review/es-desktop-full.webp) | [Primera pantalla](review/es-mobile.webp) · [Página completa](review/es-mobile-full.webp) | [Tres espacios](review/es-stories.webp) |

## Editing and local review

1. Edit shared page markup and bilingual copy in `home/build.py`. Edit the capabilities and industry records in `home/spaces.py`. Run `python -B home/build.py` from the repository root to regenerate the two homepages and six Space pages.
2. Run `python -m http.server 8000` and open `http://localhost:8000/` or `http://localhost:8000/es/`. The committed HTML, CSS, JavaScript and media are the served files.
3. With Python Playwright, Pillow and Google Chrome installed, run `python -B home/verify.py` to exercise both languages at 320, 390, 768 and 1440 px and regenerate the captures. Checks cover navigation, product destinations, the comparison, disclosures, static reading, playback and reduced-motion behavior.

`home/home.css` owns the shared typography and layouts. `home/home.js` manages hero playback and the before-and-after control. The opening film plays once in view with pause and replay. Reduced motion defaults to a still and offers manual play. The three industry films use native manual playback. Login, language navigation, capability disclosures and Space pages work with JavaScript disabled.

## What is available today?

| Area | Scope |
| --- | --- |
| Client Login | Existing public sign-in at `/private/login.html` uses the configured site-gate endpoint. Authenticated access requires a client account and was outside preview testing. |
| Client Room | The notebook uses fictional public sample content. Bids, document review, Drive uploads, project progress, messaging, assistant and shared planning are proposed workspace capabilities. |
| Platform and industry Spaces | Visitor-facing explanations and playable demonstrations. Customer-specific connectors, permissions, matching and workflows need implementation. [Research and proposed pilot measures](industry-research.md) |
| Working with Ivan | Contact opens the established email channel. The starter offer follows Ivan’s brief and campaign description of a custom database, five automated workflows and a one-hour session. Scope is confirmed by inquiry. |
| Products | Nido, JobSwoop and Bid Flight use screenshots of their actual public pages and link to their existing live routes. Their branding, integrations and forms remain in their own products. No client records or submissions were used. |

## Assets and release

The original photographic studies, finished films, product captures, local Outfit and Inter fonts, and font licenses live in `home/assets/`. Ivan’s portrait comes from [IvanADiaz.com](https://ivanadiaz.com/). The header bird adapts an existing brand silhouette. Product stills were captured at a 1200 × 760 viewport. [Film sources and rendering](films/README.md)

The branch retains the production-only Plausible loader. The PR preview reads the branch files. Merging to the production branch would trigger the existing Pages workflow and is a separate release decision.
