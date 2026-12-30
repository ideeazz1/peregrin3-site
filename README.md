# peregrin3-site

Public GitHub Pages source for **peregrin3.com** — the Peregrine consulting brand
domain, separate from Ivan's personal site (`ivanadiaz.com`, repo
`ideeazz1/ivanAdiaz-site`) and separate from the private consulting-brain repo
(`ideeazz1/peregrin3`, not public).

## Homepage review

Draft PR #16 contains the connected-platform homepage in English and Spanish. See the [homepage handoff](home/README.md) for desktop and mobile captures, regeneration and the Client Room audit.

## Site paths

| Path | Content |
|---|---|
| `/`, `/es/` | Bilingual connected-platform homepage with a five-second introduction, seven capabilities, a Client Room concept and links to working products. |
| `/spaces/{industry}/`, `/es/spaces/{industry}/` | Draft Space pages for transportation, accounting and tax, and builders and contractors. Each has a localized film, example decision and pilot measure. |
| `/process/` | Peregrine method / five-stage process page (concept archive, moved from `ivanadiaz.com/peregrin3/process/`) |
| `/pulse/` | Peregrine platform hypothesis page (concept archive, moved from `ivanadiaz.com/peregrin3/pulse/`) |
| `/dmdickason/`, `/dmdickason2/`, `/dmdickason-observation/` | Client research/proposal pages for dmDickason Personnel Services — unlisted (`noindex`), open to anyone with the link, no login gate |
| `/jobswoop/` | JobSwoop full-time and internship intake. Existing `database2-api` integration, fields, verification, and user data are preserved. |
| `/nido/` | Bilingual Nido Tax Services landing page (Spanish first). Signature hero: "Es tiempo." with a rotating second line, beside an SVG film (`film.js`) where tax papers become a nest, three golden eggs appear and a falcon takes flight. Five-situation document checklist below. |
| `/bid-flight/` | Bid Flight (local government bids for small businesses), English and Spanish. Signature hero: "Bids are live. / Hay contratos." with a rotating second line, beside an SVG film (`film.js`): the falcon spots a bid over city hall, a school and the county building, locks on, flies the P path and wins the contract. Language follows the browser, with a toggle (`app.js`). |
| `/social/` | Posted social videos with their Instagram covers. One folder feeds the "Latest videos" carousel on this homepage and on `ivanadiaz.com/about/` and `ivanadiaz.com/experience/`. Add one with `social/add.py`; see [social/README.md](social/README.md). |
| `/watch/customer-scout/` | Shared watch page for the weekly client email. Plays the general, fictional-data video. Unlisted (`noindex`), open to anyone with the link. Never put a named client's version here. `social-cover.jpg` is the Instagram and LinkedIn cover. |
| `/red-river-cafe/` | Sample website for Red River Cafe, Austin, English and Spanish. Unlisted (`noindex`) and labeled as a sample. `menu.js` holds the menu and prices, `social.js` the Instagram posts, `art.js` the drawings, `store.js` the demo state, kept in the visitor's browser only. Dish photos load from Unsplash. |
| `/red-river-cafe/owner/` | Sample owner dashboard for the same demo. All business numbers are generated in `owner/data.js`; only the Instagram figures are real. No sign-in, so never put real business data here. |
| `/red-river-cafe/demo/` | The website and the dashboard side by side. |
| `/v/{code}/` | Private film pages for clients. Unlisted (`noindex`), random code, linked nowhere, taken down after 30 days. Visits and plays are counted by `config/film-tracking.js`. |
| `/privacy/` | How film views are counted, with a button to turn counting off for that browser. English and Spanish. |
| `/resume-recruiter/` | Legacy entry forwards to `/jobswoop/`, preserving query parameters and fragments. Legacy `thanks.html` forwards to the corresponding new confirmation page. |

## Notes for future edits

- `/process/` and `/pulse/` still show a "Concept archive" banner — left as-is per Ivan's instruction; not the current Peregrine offer.
- The `dmdickason*` pages originally included a client-side login gate (`/private/site-gate.js`) — intentionally removed here since these are meant to be openly viewable via unlisted link, not login-gated. `noindex, nofollow` meta tags were kept.
- `jobswoop/recruit.js` deliberately ignores the backend's `confirmationPage` field and redirects to `/jobswoop/thanks.html` — the backend's value is tied to the old `ivanadiaz.com/peregrine-recruit` location. The legacy script remains available for cached pages.
- `config/plausible.js` is a domain-specific copy of the one in `ivanAdiaz-site` (`data-domain` changed to `peregrin3.com`) — keep them in sync manually if the loader logic changes upstream.

## Film page tracking

A film page includes `<script defer src="/config/film-tracking.js"></script>` and the one-line notice that links `/privacy/`. The script loads the shared container (GTM-5HBT4J94) and pushes `film_visit`, `film_play`, `film_sound_on`, `film_25`, `film_50`, `film_75` and `film_finish`, each with `film_code`.

- Films start by themselves, silent. `film_play` therefore isn't a click. `film_sound_on` and the shares are the real signs of someone watching.
- Tag Manager needs one trigger (Custom Event, regex `^film_`) and one tag (Google Analytics: GA4 Event, name `{{Event}}`, the property's measurement ID) for these to reach a report. In GA4, read them by page path and event name.
- Don't add Clarity to film pages: it records the page, which shows the client's business name.
- Never put a client's name or email address in an event.
- To leave your own visits out, press the button on `/privacy/` once in each browser you use.

## JobSwoop migration — 2026-11-15

- JobSwoop is the primary brand; Peregrin3 is a subtle attribution. Shared styling covers intake and confirmation. The social preview and canonical URL point to the new location.
- Hosting and the backend are unchanged. Live API challenge/CORS checks accept `https://peregrin3.com`.
- **Redirect limitation:** GitHub Pages serves the old HTML with HTTP 200. Its script uses `location.replace` to automatically forward visitors, preserving query strings and anchors. This is **not an HTTP 301**. A server/proxy rule is needed for the requested true 301; do not claim this requirement is complete. No DNS/hosting migration or new paid service was introduced.
- Existing Pages automatically normalizes `/jobswoop` to `/jobswoop/`; that trailing-slash redirect is separate from the unresolved old-to-new HTTP 301.
- Browser verification covers both tracks, required fields, upload size validation, payloads and confirmation routing, recoverable API errors, legacy query/anchor links, and 320px/390px mobile layouts. Submission responses are mocked to avoid creating applicant records or sending emails. Downstream job matching and delivery were not triggered by these checks.

## JobSwoop hero film — 2026-12-09

- `/jobswoop/` hero plays a one-time 19-second animation beside the headline (`hero-film.js`, `hero-film.css`): scan company sites → match → lock on → six-card application package → email → the bird flies the P path and lands as the existing hero mark.
- The static `svg.hero-p-mark` stays in the HTML and is the final frame. Without JS, or with reduced motion, the page shows the static mark as before.
- Below 900px the film plays after the buttons so the call to action stays on the first screen.
- Company, role, people and counts in the film are illustrative sample content.
- Debug: `heroFilm.seek(12)` in the console jumps to a moment.
