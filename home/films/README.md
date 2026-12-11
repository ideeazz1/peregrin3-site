# Five-second business films

These silent studies use original AI-generated illustrative scenes, camera moves and editorial cuts. Each follows one decision. No customer data or testimonials appear.

| Placement | Opening | Turn | Payoff |
| --- | --- | --- | --- |
| Optional homepage handoff | A customer changes an order. | Bring the signed change and original quote together. | The teammate billing the order knows what to invoice. |
| Transportation | A dry van unloads in Waco. | An existing shipper has a 3 PM pickup on the Dallas return route. | The dispatcher has a specific match to check. |
| Accounting & Tax | Ana visits a tax office, her truck visible through the window. | The truck registration comes due in June. | Ask Ana whether she would like help renewing. |
| Builders & Contractors | A homeowner requests more tile. | The owner approves the scope change. | The office can review the approved change for the invoice. |

The platform film is one shared wide MP4 with localized HTML titles, a photo fallback and a text equivalent. It plays once when the visitor opens the handoff disclosure and the film is in view. Each industry page has a manually playable English or Spanish MP4, localized titles embedded in the image and a localized still. The accompanying page describes the situation, decision and intended measure.

## Editorial review

These are subjective attention scores for a first-time visitor watching without sound. The commercial test is whether the owner recognizes a costly decision and wants to try it with their own records. No visitor or purchase-intent measurements have been collected.

| Film | Attention | What earns the next few seconds | What an owner could test |
| --- | --- | --- | --- |
| Handoff film | 7/10 | A changed order raises a familiar question about what billing sees. The wide team shot needs the titles to carry the story. | Can a second teammate invoice correctly using the signed change? |
| Transportation | 9/10 | The empty trailer creates an immediate question about the return trip. The pickup provides a concrete answer. | How many suggested return loads can dispatch book? |
| Accounting & Tax | 8/10 | The truck at the tax office is a visual clue. The renewal gives the preparer a reason to call. | How many agreed follow-ups happen before their deadline? |
| Builders & Contractors | 8/10 | An extra tile selection feels minor until the office has to bill it. | Which approved extras were still missing at closeout? |

## Rebuild media

Install Pillow, fonttools, brotli and imageio-ffmpeg. From the repo root run the renderer for the scene being edited.

| Command | Source assets in `home/assets/` | Output |
| --- | --- | --- |
| `python -B home/films/render_platform.py` | `platform-studio.webp`, `builder-kitchen.webp` | Platform film and both contractor films/posters |
| `python -B home/films/render_dispatch.py` | `dispatch-yard.webp` | Both dispatcher films/posters |
| `python -B home/films/render_ana.py` | `ana-office.webp` | Both tax films/posters |

The renderers use the checked-in Outfit font and encode H.264 MP4s. Preserve the final decision long enough to read it and keep all localized titles inside the mobile frame.
