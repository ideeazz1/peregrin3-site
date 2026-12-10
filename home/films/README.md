# Hero film direction

Both films are silent, five-second motion studies, using original AI-generated scenes, animated camera moves and bilingual titles. The truck positions, load and tax client are illustrative.

## Opening film · Why drive home empty?

A dry van unloads in Waco and heads home to Dallas. A customer needs a 3 PM pickup going the same way. The dispatcher makes the call. The first shot establishes the empty trailer, the second shows the route in the context of a fictional 200-truck Texas fleet, and the last holds on the decision. The example represents a potential match to verify.

Render both languages and static posters with `python -B home/films/render_dispatch.py`. It reuses the existing film renderer and the new illustrative yard scene. The bilingual Ana film remains available to play in the tax preparation example.

## Tax preparation film · Beyond the transaction

The retention hook is the truck visible through the office window before its significance is explained. The payoff is a specific next conversation for an existing client. The following frame answers a natural question: how did those two pieces of information get connected?

| Time | Picture | English | Español |
| --- | --- | --- | --- |
| 0.00–1.45 s | Ana at a multiservice tax office. A white delivery truck is already in view. | Ana came in for taxes. | Ana vino por sus impuestos. |
| 1.45–2.95 s | Cut in on the truck. Its registration has a deadline. | Her delivery truck / Registration due in June. | Su camión de reparto / El registro vence en junio. |
| 2.95–5.00 s | Return to the desk. A copper line joins the tax visit and renewal on a task slip. Hold on the decision. | Ask Ana about renewing. | Pregúntale si quiere renovar. |

**Direction for a live-action or generated-footage pass**

> Film one five-second, silent 4:3 story inside an independent Texas tax office. At the opening, Ana slides a closed tax folder across the desk. Her plain white delivery truck is visible through the window. At 1.45 seconds, cut on the advisor’s glance to that same truck. At 2.95 seconds, return to the desk as the advisor places a clean follow-up card beside the folder. Hold it steady through the cut. Use natural afternoon light, copper and warm sand details, relaxed performances and a consistent vehicle and wardrobe. Keep the bottom third clear for the bilingual titles in the table. Create the footage without generated lettering, dialogue, logos, actual client records or a completed sale. Add type in post.

The checked-in media is ready to serve. To rerender locally, install Pillow, fonttools, brotli and imageio-ffmpeg and run `python home/films/render_ana.py`. The program uses the original scene in `home/assets/ana-office.webp` and the existing Outfit font. It writes an H.264 MP4 and a complete static poster for each language.

## Next four production conversations

| Frame | Action to film | Reason to stay for the following frame | Evidence that could support a sale |
| --- | --- | --- | --- |
| Keep your software | Connect the Waco unload in the dispatch board to a 3 PM pickup in a shipper’s email. | Who else is due? | A walkthrough using the owner’s permitted tools and the time it takes today to assemble one complete file. |
| Revenue intelligence | An owner with one call slot reviews a list and picks the client whose deadline is earliest. Show the date and service history behind the choice. | What would the first working version include? | Compare flagged needs with the owner’s judgment and track which eligible clients accept a service. |
| First custom system | Follow one pending renewal through assignment, a missing-document exception and handoff to a trained colleague. Keep the offer terms legible beside the film. | Could Ivan build the idea I have in mind? | Let a second person complete a handoff. Record missing steps and repeat questions during a pilot. |
| Idea accelerator | An owner sketches a quote builder with Ivan and changes one quantity on a working prototype. The total changes on screen. | What else in my business could work this way? | Show a real working interaction or clearly identified prototype. Agree on the next implementation step. |

Frames 2–5 retain their existing animated illustrations while video direction is reviewed one story at a time.
