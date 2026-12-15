# Tierra workflow films

The homepage carousel shows two connected scenes for each incident. The first connects the records and reveals the existing dashboard. The second follows the decision alongside the four messages. Both finish with the Peregrin3 mark and the same free offer. These are fictional demonstrations.

| Story | What goes wrong | What changes |
| --- | --- | --- |
| Logistics | T-17 could leave Waco empty | Compare the available dry van at 2 PM to the $425 pickup at 3 PM. Call Luis before booking. |
| Dealership | T-218 sold Friday but stayed online | Replay the sale. Retain the deal, retire the listing and reply to the saved inquiry. |
| Auction arrival | C-231 is on the lot and nobody has told the detailer | Scan the bill, check in the car, notify detailing and then photography, publish the listing and select a marketing channel. |

The five-second films use the same projection, landscape and route drawing. Dispatch compares the times. Accounting links Ana’s vehicle with a June renewal. Contractors match approved tile work to its invoice. The optional homepage handoff links a quote to its signed change and adds a line on the invoice. Its localized captions stay in HTML.

## Source and export

Use Node with Playwright, Chrome, Sharp and GSAP, plus FFmpeg. Set `ANATOMY_KIT` to the kit directory described in the [instrument notes](../../.agents/skills/peregrin3-visual-pages/references/instrument.md). Set `FFMPEG_PATH` when needed. All tools run at build time. No scene library loads in the browser on the published site.

- The editable models are in `../instrument/parts.mjs` and `tierra/objects.mjs`. The dashboard instrument keeps its own finishes.
- `tierra/sierra.cjs` draws the atmospheric artwork. `tierra/film.cjs` and `tierra/conversation.cjs` define the two chapters. `tierra/boards/` contains localized dashboard crops. Keep them separate from the movie posters.
- `series.json` owns the language pairs, story order and chapter markers. The chapter starts are 0, 7, 10 and 22 seconds. The four messages enter at 10, 13, 16 and 19 seconds. Check that the GSAP timing matches the markers when changing duration.
- `tierra/short.cjs` creates the five-second studies. The handoff reserves space for page captions on the left. Industry cards are text-free frames from the final illustration.
- The renderer writes HyperFrames-compatible HTML and local assets into a temporary review directory. Set `TIERRA_REVIEW` to keep them together. It seeks the paused GSAP timeline in Chrome and pipes frames to FFmpeg at 24 fps. Reading holds reuse identical frames. The site only needs the encoded MP4 and WebP files.

Run from the checkout root.

```sh
node home/films/render-series.cjs --proof
node home/films/render-series.cjs broker
node home/films/render-series.cjs dealer
node home/films/render-series.cjs auction
node home/films/render-series.cjs --thumbnails
node home/films/render-series.cjs --short
python -B home/build.py
python -B home/verify_showcase.py
python -B home/verify.py
```

Use a single key such as `es-dealer-mobile` for a targeted export. Add `--proof` to review stills without replacing site assets. Check the encoded movies in Chrome, including full and limited color range handling. Desktop films are 1280×664 and portrait films are 800×1000. The homepage also supports `?story=dealer#stories` to review a specific example.

For another opportunity, start with a real business decision and use fictional sample records. Adapt the objects, connecting paths, timing and conversation together. Add the new slug to the renderer only after it has its own scene and matching interactive exercise. Keep reduced-motion posters and the transcript useful on their own.

## Auction arrival

Open `?story=auction#stories` or `es/?story=auction#how` to try the arrival scenario. The sample VIN lookup provides year, make and model. Stock number, verified mileage, approved price and photo count come from the fictional dealership record in `series.json`. Keep that record identical across languages. The website stays unpublished until the photo task finishes. The interactive exercise can simulate either social network, both together or a Google ad. No real data leaves the example.

The composition in `tierra/auction.cjs` builds its inventory panel directly from the stock record. The renderer exports a still of the panel for each size and locale. Use `node home/films/render-series.cjs auction --thumbnails` to rebuild only the Civic illustration.
