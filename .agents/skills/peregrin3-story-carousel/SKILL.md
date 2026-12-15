---
name: peregrin3-story-carousel
description: Add or revise an industry scenario in the Peregrin3 homepage carousel, including the dashboard, bilingual message film, interactive example and branded free offer. Use when Ivan wants another example in the same format.
---

Work in the current `ideeazz1/peregrin3-site` checkout. Find the production template in `home/films/series.json` and `home/films/render-series.cjs`. Use the homepage source over the earlier standalone sample. Keep unrelated pages and the existing examples intact.

## Write the scene

- Ask what happened the last time the business had this problem if no specific incident can be inferred. Use fictional details. Pick one ordinary moment someone would recognize, a visible cost or inconvenience, and a specific task that would have prevented it.
- Give the customer or owner a line they could actually say. Keep it short enough for two lines. Explain the situation in a sentence. Avoid promises of increased revenue, invented testimonials and stock AI slogans.
- Show how the outcome changes. Use four short, timed messages from identifiable participants. Show the record or alert that connects them, then a person acting on the information. Keep names, times, prices, IDs and the ending consistent across the dashboard, captions, transcript and interactive demo.
- Show the free offer before the signature in both languages. The package includes a custom business database, five automations and a one-hour on-site consultation. Keep Ivan’s portrait out of the spot and contact section. Change the offer only on explicit direction.
- Reserve the final three seconds of every finished film for the [Peregrin3 signature](../../../home/films/README.md#video-signature). The copper falcon traces the P, then the completed mark and lowercase **peregrin3.com** hold together on one clean frame. Use the shared renderer in every language and format. Set `signatureSeconds` to 3 for both localized entries so the offer link ends before the flight.

## Produce

1. Append matching items in the same order to both `en.items` and `es.items`. Use a lowercase slug and plain text, with only intentional `<br>` breaks for the quote and fix. `alert` is the zero-based index of the system message. Localize for a Spanish-speaking business owner. Use `broker` and `dealer` as the worked examples.
2. Use the [Tierra film source](../../../home/films/README.md) for both illustrated moments. Show how the records connect, then let the visitor see the decision change a listing, request or invoice. Show the actual objects on warm ivory with restrained Sierra contours, indigo details and copper paths. Each path must represent a real relationship. Avoid synthetic photography, portraits and textile textures. Generate matching WebP illustrations for the tabs and fallback listing.
3. Supply the matching desktop and portrait dashboard crops in `home/films/tierra/boards/` in English and Spanish. Keep the real dashboard typography, palette and state. Match the highlight to the record. The renderer produces the localized posters from the complete workflow illustration. Use 1280×664 for desktop and 800×1000 for mobile.
4. Register the exercise in the `examples` map of `home/showcase.js`. Reuse its action, step, reset, simulation and language helpers. Put a meaningful action and its visible consequence first. Use local sample data. Avoid real customer submissions or credit checks. Add an end-to-end branch for the action in `home/verify_showcase.py`.
5. With Node, Playwright, Chrome and FFmpeg available, run `node home/films/render-series.cjs <slug>` from the repo root. Set FFMPEG_PATH if needed. Only omit the slug for a deliberate full-series render. The shared renderer owns the 28-second silent MP4, mobile layout, type, 0.4-second fades, logo and ad. Illustrated workflow at 0s, dashboard at 7s, decision and messages at 10/13/16/19s, free offer at 22s. Use the Node build dependencies in the film notes. Review with --proof before encoding. Review the frames printed by the renderer. Shorten copy before changing the layout.
6. Run `python -B home/build.py`. This regenerates the English and Spanish pages from shared sources. Review the diff for unrelated changes. Keep new outputs scoped to the intended scenarios.

## Verify

Run `python -B home/verify_showcase.py` and `python -B home/verify.py` with Python Playwright, Chrome and Pillow. The latter writes review captures. Check at 320, 390, 768 and 1440 pixels. Confirm autoplay, manual selection, poster, chapter seeking, pause, reduced motion, download, transcript and contact link, plus no state loss or layout overflow as scenarios change. Inspect the opening second and play the closing seconds of each encoded file. Decode its final frame and verify the P and domain remain visible without a fade. Compare existing files for unintended drift.

Use the user's requested review or release scope. A reusable skill alone does not authorize publishing. For an authorized release, verify the live localized HTML and media against the approved build. Provide real clickable links.
