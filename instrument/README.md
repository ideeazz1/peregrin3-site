# Back to Dallas empty?

[Open the interactive comparison](https://htmlpreview.github.io/?https://raw.githubusercontent.com/ideeazz1/peregrin3-site/prototype/dispatch-instrument/instrument/index.html) · [Watch or download the 11-second film](https://raw.githubusercontent.com/ideeazz1/peregrin3-site/prototype/dispatch-instrument/instrument/dispatch.mp4) · [Original brief](https://github.com/ideeazz1/peregrin3-site/blob/082dbdb2e4691b22b6d572399044883c861ccb53/home/visual-toolkit-handoff.md)

Try the truck, pallet and clock. The controls below the illustration also work by keyboard. **Review the load** selects T-17 and opens the existing sample terms. Only **Confirm sample load** changes the booking. The example uses fictional records and never contacts a carrier.

Choose **Dashboard** in the viewer for a direct comparison. **Before** is the previously reviewed build at [3fabc9d](https://github.com/ideeazz1/peregrin3-site/tree/3fabc9d02847e5f5292a714e22c589c90b3fe446). **After** adds this isolated study. Switching versions or languages resets the viewer. The interactive story supports English and Spanish. The exported film is English.

## Dashboard comparison

| Original corduroy · 1440px | Graphite · 1440px |
| --- | --- |
| [![Original dashboard](review/1440-base.png)](review/1440-base.png) | [![New dashboard](review/1440-alt.png)](review/1440-alt.png) |

| Original corduroy · 390px | Graphite · 390px |
| --- | --- |
| [![Original mobile](review/390-base.png)](review/390-base.png) | [![New mobile](review/390-alt.png)](review/390-alt.png) |

## Story in context

![The T-17 dispatch instrument](review/1440-story.png)

[View the phone frame](review/390-story.png)

**Recommendation.** Keep the graphite surface and capacity indicator in the optional fleet demo. Put this one short sequence directly above the working board, within that same disclosure. Let visitors inspect the reason for the match, then decide. Preserve the current hero carousel, both original films, photography, navigation, demo handlers, offer and login. Only the comparison viewer opens the disclosure automatically. The original production files are unchanged. The viewer itself is disposable.

## Editing the study

The files in this directory are a review sandbox. Serve the repository root over HTTP and open `/instrument/`. The viewer uses the existing English and Spanish pages from the parent folder and adds the experiment in an iframe. It loads the tested GSAP core from jsDelivr with a pinned hash. If GSAP is unavailable, the assembled figure remains and the records can be read manually.

- [Mechanical plan](DESIGN.md) and [model.mjs](model.mjs) define the isometric geometry. Set `ANATOMY_KIT` to the Anatomy checkout's kit directory and run `node model.mjs` here to rebuild [assembly.svg](assembly.svg).
- [story.js](story.js) owns the bilingual script, four timings and GSAP animation. [story.css](story.css) owns composition and type. [live.js](live.js) handles playback, reduced motion, and the existing dashboard. [dashboard.css](dashboard.css) scopes the new surface and data treatments.
- [film.cjs](film.cjs) prepares a local, independent HyperFrames composition and generates the seeded graphite grain. With GSAP and Sharp available on the local Node module path, run `node film.cjs <empty-folder> en` here. For a Spanish export use `es`. Run the pinned HyperFrames CLI in that folder with `render --workers 1 --low-memory-mode --fps 24 --no-browser-gpu --output dispatch.mp4`. Set `HYPERFRAMES_FFMPEG_PATH` and `HYPERFRAMES_FFPROBE_PATH` to the local executables if needed. The review encode is H.264, silent, 1280×720, 264 frames, 11 seconds. Lint reported one advisory about splitting the single scene into nested compositions. The single scene keeps the same timeline as the browser.
- [verify.cjs](verify.cjs) runs with Node, Playwright, Sharp and Chrome. Start the local server on port 8167 from the repository root, then run `node instrument/verify.cjs`. Captures go to a temporary folder. Browser checks covered 320, 390, 768 and 1440px in both languages, reduced motion, keyboard selections, record switching, confirmation, undo and the rendered clip. The remote reader was separately tested at 390px and 1440px, including a full motion run on desktop.

## Tool record

All tool preparation was confined to a local working directory. No production package manifest, global plugin, workflow or subscription was added.

| Source | Use |
| --- | --- |
| [Anatomy 1482e84](https://github.com/wheresryan22/anatomy/tree/1482e8469b0a9e0d8cc18ea2740a01423d29ae80) · MIT | Project skill and isometric kit. Projection, metal plates, bezel, fasteners and clock geometry. Original Peregrin3 model. |
| [HyperFrames skills 3b13ee8](https://github.com/heygen-com/hyperframes/tree/3b13ee8c26e23c803dec9952694b0cca7886d187/skills) · Apache 2.0 | Core and CLI references, local hyperframes 0.10.45 for render and lint. |
| [GSAP skills aed9cfd](https://github.com/greensock/gsap-skills/tree/aed9cfd3277740755f6bfc1155c7aa645403b760) · MIT | Core, timeline and performance guidance. GSAP runtime 3.15.1 under its own [standard license](https://gsap.com/standard-license/). Native IntersectionObserver pauses offscreen. |
| Local rendering and checks | Node 24.22.1, npm 12.2.3, FFmpeg 9.0.2, @ffprobe-installer/win32-x64 5.1.0, Sharp 0.35.6, Playwright 1.62.1, installed Chrome. |

The toolkit handoff's optional React tools, hosted generators, other motion engines and ScrollTrigger were unnecessary. The extra art, CSS and scripts live entirely under `instrument/`. No production integration has been authorized.
