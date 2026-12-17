# Homepage

Since the December 2026 redesign, `/` and `/es/` are rendered by `home/intelligent.py` with `home/v2/v2.css` and `home/v2/v2.js`. There are five sections: a dark hero with the P signature, the launch film, three steps (Map, Build, Ask), an interactive "Try it" console with three fictional industry examples, and the founding-client offer with a booking form that composes an email to Ivan. Run `python -B home/intelligent.py` from the repository root. The six industry Space pages (`/spaces/<slug>/` and `/es/spaces/<slug>/`) are rendered by `home/space_pages.py` with `home/v2/space.css` and `home/v2/space.js`. Each shows one fictional business: a 21-second film that ends on the falcon swoop, a full dashboard, five workflow automations, the tools it connects and what to measure. Films are `home/v2/space-<build|transport|tax>-<en|es>.mp4`, made with the Peregrin3 motion kit. Run `python -B home/space_pages.py`. The earlier connected-platform homepage notes below describe the previous version and the Space pages.

## Previous connected-platform homepage

The bilingual homepage offers a free business database, five automations and a one-hour on-site consultation. Its carousel plays the logistics and dealership films with transcripts, scene controls and interactive local exercises. The logo closes both films and the consultation section. See the [reusable story workflow](../.agents/skills/peregrin3-story-carousel/SKILL.md). The full fleet dashboard is available below the exercise. The optional Montemayor Trucking, LLC fleet demo shows the truck, shipment and clock on a graphite stage. The review action opens the T-17 record and leaves booking to the visitor. The [Tierra films](films/README.md) show each workflow, the dashboard and a second illustrated sequence alongside the messages. See the [visual page skill](../.agents/skills/peregrin3-visual-pages/SKILL.md) for the shared design and editable source. Select a fictional truck owner to see the linked Cloud Room and registry records. The four-step example follows T-17 from an empty trailer in Waco to a dispatcher’s confirmation. Existing clients can follow the real sign-in link. A separate five-second handoff film is available beneath the sample. Seven expandable capabilities describe what a tailored platform can do. Transportation, Accounting & Tax, and Builders & Contractors share a reusable Space layout with a film, possible inputs, an owner decision and a way to measure the result.

## Current homepage review captures

| Language | 1440 px desktop | 390 px mobile | Industry Space pages |
| --- | --- | --- | --- |
| English | [Hero](review/en-desktop.webp) · [Full homepage](review/en-desktop-full.webp) | [Hero](review/en-mobile.webp) · [Full homepage](review/en-mobile-full.webp) | [Three Spaces](review/en-stories.webp) |
| Español | [Portada](review/es-desktop.webp) · [Página completa](review/es-desktop-full.webp) | [Portada](review/es-mobile.webp) · [Página completa](review/es-mobile-full.webp) | [Tres espacios](review/es-stories.webp) |

The homepage captures show the final reduced-motion states. The full pages include the launch film, three illustrative samples at `#samples` (electrical, tax, kitchen), the three steps, the interactive example and the booking form.

## Editing and local review

1. Run `python -B home/intelligent.py` for the two homepages. Run `python -B home/build.py` for the six Space pages.
2. Run `python -m http.server 8000` and open [English](http://localhost:8000/) or [Spanish](http://localhost:8000/es/).
3. With Python Playwright, Pillow and Google Chrome installed, run `python -B home/verify.py` to check both languages at 320, 390, 768 and 1440 px and regenerate these captures. The verifier exercises navigation, all four videos, sound, tab and keyboard interaction, form validation, reduced motion, static text and the Space pages. It intercepts the booking link locally so the mail client stays closed.

## Earlier homepage implementation

`home/home.css` owns the shared typography and layouts. `home/home.js` manages hero playback and the before-and-after control. Opening the handoff disclosure brings the supporting film into view with pause and replay. Reduced motion defaults to a still and offers manual play. The three industry films use native manual playback. Login, language navigation, capability disclosures and Space pages work with JavaScript disabled.

## What is available today?

| Area | Scope |
| --- | --- |
| Client Login | The header, dashboard sample and lower Client Login button open the public [Cloud Room sign-in](https://peregrin3-client-rooms.fly.dev/rooms/). First-time users follow their own invitation. Verification covered the public sign-in form. |
| Client Room | The notebook uses fictional public sample content. Bids, document review, Drive uploads, project progress, messaging, assistant and shared planning are proposed workspace capabilities. |
| Platform and industry Spaces | Visitor-facing explanations and playable demonstrations. Customer-specific connectors, permissions, matching and workflows need implementation. [Research and proposed pilot measures](industry-research.md) |
| Working with Ivan | Contact opens the established email channel. The free package includes a custom database, five automations and a one-hour on-site consultation. |
| Products | Nido, JobSwoop and Bid Flight use screenshots of their actual public pages and link to their existing live routes. Their branding, integrations and forms remain in their own products. No client records or submissions were used. |

## Command center source

Edit the fleet records, Spanish copy and four panel bodies in `home/command_center.py`. All sample counts and identities are fictional. The workflow runs once as it enters view, with a static sequence for reduced motion. Selecting a truck changes only the two related record panels. The demo does not connect to a fleet system or send dispatch instructions.

The shared presentation classes are `.space-stage`, `.command-center`, `.cc-heading`, `.cc-grid` and `.cc-panel`. A future Space can supply its own panel bodies within this shell. The stage owns `--space-backdrop`; the interface itself contains no background photography. The denim treatment uses Ivan’s original `home/assets/denim-swatch.jpg`. A new stage skin can substitute a desert or architectural image with the default cover sizing.

The header stays at the top on both homepages and the six industry pages. Its background is 95% opaque with a 5 px backdrop blur. [Light and dark scroll preview](review/header-scroll.webp) Set `data-header-tone="carbon"` or `"sand"` on a dark or sand section. Light sections default to mist, and a measured header height keeps anchored content visible.

The accented hero line shares the lower Client Login button’s soft copper (#D99065). The four inner dashboard panels use 4 px corners. Product cards, framed media and other rounded surfaces use 4 pt (about 5.3 px). The sidebar switches between overview, fleet, Cloud Room, registry and dispatch. On smaller screens the Menu button opens these destinations. In Dispatch, a visitor can review T-17’s proposed return load and confirm or undo it locally. Reloading resets the sample. Action buttons and the app window use 5 pt (about 6.7 px). The layout takes inspiration from the framed product interface on [Harvey’s homepage](https://www.harvey.ai/).

## Assets and release

The original photographic studies, finished films, product captures, local Outfit and Inter fonts, and font licenses live in `home/assets/`. The header bird adapts an existing brand silhouette. Product stills were captured at a 1200 × 760 viewport. [Film sources and rendering](films/README.md)

The branch retains the production-only Plausible loader. The PR preview reads the branch files. Merging to the production branch would trigger the existing Pages workflow and is a separate release decision.
