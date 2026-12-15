# Peregrin3 workflow films

The first three homepage films use two connected Tierra scenes. The first connects the records and reveals the existing dashboard. The second follows the decision alongside four messages. The CPA film follows a single client file. All four include the same free offer. The CPA film introduces the standard P flight after the offer. These are fictional demonstrations.

| Story | What goes wrong | What changes |
| --- | --- | --- |
| Logistics | T-17 could leave Waco empty | Compare the available dry van at 2 PM to the $425 pickup at 3 PM. Call Luis before booking. |
| Dealership | T-218 sold Friday but stayed online | Replay the sale. Retain the deal, retire the listing and reply to the saved inquiry. |
| Auction arrival | C-231 is on the lot and nobody has told the detailer | Scan the bill, check in the car, notify detailing and then photography, publish the listing and select a marketing channel. |
| CPA office | Ana sent her ID by text and her W-2 by email | Sort the documents into one file, review and export it, receive confirmation, send an invoice and let Ana choose follow-up services. |

The five-second films use the same projection, landscape and route drawing. Dispatch compares the times. Accounting links Ana’s vehicle with a June renewal. Contractors match approved tile work to its invoice. The optional homepage handoff links a quote to its signed change and adds a line on the invoice. Its localized captions stay in HTML.

## Video signature

Reserve the last three seconds of every finished film for the approved P flight. The shared renderer embeds `signature/signature.html` with its Manrope font, isolated from the story styling and driven by the same GSAP clock. The copper falcon follows the P. Only the completed mark and lowercase **peregrin3.com** remain on the dark background through the last frame. Keep the offer, contact information and disclosures earlier. The original five-second in-page illustrations are background elements.

For a new film or a fresh export, set `signatureSeconds` to 3 in both language entries so the clickable offer ends with the offer artwork. Check frame zero and the first second of each encoded MP4 with a centered play button and a phone crop. Play the closing seconds and decode the last frame at each delivery size. Check that the P finishes tracing, the domain is legible and neither fades out.

## Source and export

Use Node with Playwright, Chrome, Sharp and GSAP, plus FFmpeg. Set `ANATOMY_KIT` to the kit directory described in the [instrument notes](../../.agents/skills/peregrin3-visual-pages/references/instrument.md). Set `FFMPEG_PATH` when needed. All tools run at build time. No scene library loads in the browser on the published site.

- The editable models are in `../instrument/parts.mjs` and `tierra/objects.mjs`. The dashboard instrument keeps its own finishes.
- `tierra/sierra.cjs` draws the atmospheric artwork. `tierra/film.cjs` and `tierra/conversation.cjs` define the two chapters. `tierra/boards/` contains localized dashboard crops. Keep them separate from the movie posters.
- `series.json` owns the language pairs, story order and chapter markers. The original Tierra films use chapter starts at 0, 7, 10 and 22 seconds. Their four messages enter at 10, 13, 16 and 19 seconds. Check that the GSAP timing matches the markers when changing duration.
- `tierra/short.cjs` creates the five-second studies. The handoff reserves space for page captions on the left. Industry cards are text-free frames from the final illustration.
- The renderer writes HyperFrames-compatible HTML and local assets into a temporary review directory. Set `TIERRA_REVIEW` to keep them together. It seeks the paused GSAP timeline in Chrome and pipes frames to FFmpeg at 24 fps. Reading holds reuse identical frames. The site only needs the encoded MP4 and WebP files.

Run from the checkout root.

```sh
node home/films/render-series.cjs --proof
node home/films/render-series.cjs broker
node home/films/render-series.cjs dealer
node home/films/render-series.cjs auction
node home/films/render-series.cjs cpa
node home/films/render-series.cjs --thumbnails
node home/films/render-series.cjs --short
python -B home/build.py
python -B home/verify_showcase.py
python -B home/verify.py
```

Use a single key such as `es-dealer-mobile` for a targeted export. Add `--proof` to review stills without replacing site assets. Check the encoded movies in Chrome, including full and limited color range handling. Desktop films are 1280×664 and portrait films are 800×1000. The homepage also supports `?story=dealer#stories` to review a specific example.

For another opportunity, start with a real business decision and use fictional sample records. Adapt the objects, connecting paths, timing and conversation together. Add the new slug to the renderer only after it has its own scene and matching interactive exercise. Keep reduced-motion posters and the transcript useful on their own.

## CPA office

Open `?story=cpa#stories` to watch or `es/?story=cpa#how` to try the Spanish walkthrough. The 40-second film uses a folder, client record and outgoing mail as its visual thread. In `cpa/`, edit the illustration and localized text in `film.cjs`, the paper and ink styling in `film.css` and the transitions in `motion.js`. Use `node home/films/render-series.cjs cpa --proof` to check stills before exporting.

Keep the fictional client record and chapter markers (0, 11, 22, 33 seconds) aligned across both languages in `series.json`. The offer runs from 33 to 37 seconds, then the P flight runs until 40 seconds. The confirmation comes from the tax preparation software. A request for loan information is optional and separate from quarterly email preferences. The exercise uses local state and makes no external submissions.

## Auction arrival

Open `?story=auction#stories` or `es/?story=auction#how` to try the arrival scenario. The sample VIN lookup provides year, make and model. Stock number, verified mileage, approved price and photo count come from the fictional dealership record in `series.json`. Keep that record identical across languages. The website stays unpublished until the photo task finishes. The interactive exercise can simulate either social network, both together or a Google ad. No real data leaves the example.

The composition in `tierra/auction.cjs` builds its inventory panel directly from the stock record. The renderer exports a still of the panel for each size and locale. Use `node home/films/render-series.cjs auction --thumbnails` to rebuild only the Civic illustration.
