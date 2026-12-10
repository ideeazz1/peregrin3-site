# Homepage handoff

The first story introduces the offer in one screen. Peregrin3 builds systems around the tools a small business already uses. The opening follows a fictional Texas dispatcher finding a possible return load from Waco to Dallas. The audience links also open the tax-preparation and residential-remodeling examples.

The first story now plays a silent five-second film in the selected language. Each carousel frame previews the question answered by the following story. See the [film source and production brief](films/README.md).

## Review captures

| Language | Desktop at 1440 px | Mobile at 390 px | All five stories |
| --- | --- | --- | --- |
| English | [First screen](review/en-desktop.webp) · [Full page](review/en-desktop-full.webp) | [First screen](review/en-mobile.webp) · [Full page](review/en-mobile-full.webp) | [Story board](review/en-stories.webp) |
| Español | [Primera pantalla](review/es-desktop.webp) · [Página completa](review/es-desktop-full.webp) | [Primera pantalla](review/es-mobile.webp) · [Página completa](review/es-mobile-full.webp) | [Cinco historias](review/es-stories.webp) |

## Editing and verification

Edit the bilingual copy and shared HTML in `home/build.py`. Run `python home/build.py` to regenerate the committed English and Spanish HTML. GitHub Pages serves those files directly. The production site requires no Python, framework, package installation or build service.

`home/home.css` contains the palette, layout and short animations. `home/home.js` controls the stories, industry examples and comparison. Each language has a shareable URL and a reciprocal language link. With JavaScript disabled, every story, comparison and industry example is readable.

The carousel advances every five seconds. Hovering suspends the timer. Keyboard focus and manual story selection stop rotation until the visitor presses Play. Reduced motion disables autoplay and animation. Tabs in the background and offscreen heroes suspend the timer. The four capability icons light up in sequence once, when the section enters the viewport.

For local review, run `python -m http.server 8000` in the repo root. For the optional browser checks, install Python Playwright and Pillow, use an installed Google Chrome and run `python home/verify.py`. The script starts its own loopback server, exercises both languages at four widths, and regenerates the review images. It checks the carousel, motion preferences, links, no-JavaScript reading, seven industry choices, seven expandable explanations, and both comparison states.

The homepage preserves the existing contact mailbox, legacy section anchors and production Plausible loader. Plausible loads only on the production domain. Product links and the login go to the canonical live destinations, including when opened from a review copy. The homepage makes no API requests for client information.

## Offer and Client Room audit

- The starter offer matches the redesign brief and Ivan’s December 1 campaign description of a custom database, five automations and a one-hour how-to session. Pricing, dates, availability and eligibility are omitted. The inquiry button opens an email, and Ivan reviews scope before a build.
- Both Client Login links open the existing public sign-in page at `/private/login.html`. The form posts to the configured site-gate login endpoint and defaults back to the homepage after a successful sign-in. The existing route and public endpoint configuration were reachable. Authenticated access was not tested with a client account.
- The public site contains no implemented collaborative room route. The project notebook is labeled as a concept. Bids, document review, Google Drive uploads, messaging, progress tracking, an assistant and shared planning would require a separately implemented and authorized workspace. Its preview uses static sample content.
- Industry stories illustrate possible integrations. Actual implementations depend on data access, consent and applicable rules. The page suggests measuring time spent reconstructing a file and renewals reviewed before deadline. It makes no revenue or engagement-price claim.
- Nido, JobSwoop and Bid Flight use real screenshots from their public routes. The cards open those products and preserve their own branding, integrations and workflows. Verification stopped before authentication or submission.

## Source assets

The optimized WebP files, locally served fonts and font licenses are in `home/assets/`. The product stills were captured in Chrome from the original product pages at a 1200 × 760 viewport with reduced motion and no submitted forms. Ivan’s portrait comes from the public homepage of [IvanADiaz.com](https://ivanadiaz.com/). The header bird adapts the falcon silhouette in the repository’s existing brand assets.

| Story | Photograph |
| --- | --- |
| Empty return trip | Original illustrative truck-yard scene, a schematic Texas map with 200 sample truck markers and a Waco-to-Dallas return load. See [film direction](films/README.md). |
| The intelligence layer | [Pexels photo 3184306](https://www.pexels.com/photo/3184306/) |
| Revenue intelligence | [Pexels photo 7821702](https://www.pexels.com/photo/7821702/) |
| Featured promotion | [Pexels photo 7681091](https://www.pexels.com/photo/7681091/) |
| Idea accelerator | [Pexels photo 3184292](https://www.pexels.com/photo/3184292/) |

The Latin variable fonts for Outfit and Inter come from the Fontsource distributions under the SIL Open Font License. The photographic subjects illustrate business settings. They do not represent customers or endorsements.

## Release

The review branch targets main. Ivan must review the preview before a merge that would trigger the existing GitHub Pages production deployment.
