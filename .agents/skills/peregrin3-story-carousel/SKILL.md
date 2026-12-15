---
name: peregrin3-story-carousel
description: Add or revise an industry scenario in the Peregrin3 homepage carousel, including the dashboard, bilingual message film, interactive example and branded free offer. Use when Ivan wants another example in the same format.
---

Work in the current `ideeazz1/peregrin3-site` checkout. Find the production template in `home/films/series.json` and `home/films/render-series.cjs`. Use the homepage source over the earlier standalone sample. Keep unrelated pages and the existing examples intact.

## Write the scene

- Ask what happened the last time the business had this problem if no specific incident can be inferred. Use fictional details. Pick one ordinary moment someone would recognize, a visible cost or inconvenience, and a specific task that would have prevented it.
- Give the customer or owner a line they could actually say. Keep it short enough for two lines. Explain the situation in a sentence. Avoid promises of increased revenue, invented testimonials and stock AI slogans.
- Show how the outcome changes. Use four short, timed messages from identifiable participants. Show the record or alert that connects them, then a person acting on the information. Keep names, times, prices, IDs and the ending consistent across the dashboard, captions, transcript and interactive demo.
- End with the supplied Peregrin3 falcon logo and the same free offer in both languages. The package includes a custom business database, five automations and a one-hour on-site consultation. Keep Ivan’s portrait out of the spot and contact section. Change the offer only on explicit direction.

## Produce

1. Append matching items in the same order to both `en.items` and `es.items`. Use a lowercase slug and plain text, with only intentional `<br>` breaks for the quote and fix. `alert` is the zero-based index of the system message. Localize for a Spanish-speaking business owner. Use `broker` and `dealer` as the worked examples.
2. Supply `home/assets/<image>.webp` for the situation and tab thumbnail. Keep the subject to the right, the left side quiet for white copy and a natural warm light. Check the portrait crop.
3. Prepare the four localized dashboard posters in `home/assets/` using the layout and controls from `home/command_center.py` and the textile stage from `home/home.css`. Use the existing broker posters as references. Keep the charcoal rail, pale panels, copper selection, actual mark, Outfit headings, Inter text and fictional demo label. Show the record central to the story. Reflow the dashboard on phones. Save `<lang>-<slug>.webp` at 1280×664 and `<lang>-<slug>-mobile.webp` at 800×1000 for en and es.
4. Register the exercise in the `examples` map of `home/showcase.js`. Reuse its action, step, reset, simulation and language helpers. Put a meaningful action and its visible consequence first. Use local sample data. Avoid real customer submissions or credit checks. Add an end-to-end branch for the action in `home/verify_showcase.py`.
5. With Node, Playwright, Chrome and FFmpeg available, run `node home/films/render-series.cjs <slug>` from the repo root. Set FFMPEG_PATH if needed. Only omit the slug for a deliberate full-series render. The shared renderer owns the 28-second silent MP4, mobile layout, type, 0.4-second fades, logo and ad. Dashboard at 0s, situation at 4s, messages at 9/12/15/18s, free offer at 22s. Review the frames printed by the renderer. Shorten copy before changing the layout.
6. Run `python -B home/build.py`. This regenerates the English and Spanish pages from shared sources. Review the diff for unrelated changes. Keep new outputs scoped to the intended scenarios.

## Verify

Run `python -B home/verify_showcase.py` and `python -B home/verify.py` with Python Playwright, Chrome and Pillow. The latter writes review captures. Check at 320, 390, 768 and 1440 pixels. Confirm autoplay, manual selection, poster, chapter seeking, pause, reduced motion, download, transcript and contact link, plus no state loss or layout overflow as scenarios change. Confirm each actual encoded file ends in the branded offer. Compare existing files for unintended drift.

Use the user's requested review or release scope. A reusable skill alone does not authorize publishing. For an authorized release, verify the live localized HTML and media against the approved build. Provide real clickable links.
