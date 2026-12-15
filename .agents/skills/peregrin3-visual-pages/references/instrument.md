# Dispatch instrument reference

The browser and export share one scene. Keep any new industry's content, geometry and handlers independent of T-17. Use the existing page generator and build a separate scenario module when the record types or control flow differ.

| Source | Responsibility |
| --- | --- |
| `home/build.py` | Localized markup, static fallback, disclosure and asset prefix |
| `home/instrument/model.mjs` → `assembly.svg` | Anatomy isometric drawing, graphite chassis, copper channels, stepped plate groups and dial |
| `home/instrument/story.js` and `story.css` | Bilingual copy, responsive stage and paused GSAP timeline |
| `home/instrument/live.js` and `dashboard.css` | Load on demand, playback, reduced motion, review handoff, fleet meter and route |
| `home/command_center.py` and `home/home.js` | Fleet records, dashboard navigation, selection, confirmation and undo |
| `home/instrument/film.cjs` | Editable local HyperFrames shot with the same SVG, copy, animation and typefaces |

For T-17 the four beats start at 0, 2.45, 4.95 and 7.6 seconds and finish at 11. Luis is free in Waco at 2 PM with an empty dry van headed to Dallas. Pickup is at 3 PM. The shipper offers $425. The match is a suggestion. Review selects T-17, opens the terms and leaves the decision pending. The capacity bar represents 18 in transit and 6 available out of 24. The visible table is a four-record sample.

### Reproducing the artwork

Use an isolated creative tools folder for optional build dependencies. For ordinary page edits use the checked-in SVG. The reference toolchain used Node 24.22.1 and the [Anatomy kit](https://github.com/wheresryan22/anatomy/tree/1482e8469b0a9e0d8cc18ea2740a01423d29ae80/kit). Set `ANATOMY_KIT` to that checkout's kit directory, then run `node model.mjs` from `home/instrument/`. Check the silhouette, face order, contact points, dial and margins while plates move. Keep SVG IDs and selectors in sync. Namespace them before placing multiple instruments on one page.

### Exporting a short film

Use the [GSAP timeline guidance](https://github.com/greensock/gsap-skills/tree/aed9cfd3277740755f6bfc1155c7aa645403b760) and [HyperFrames core](https://github.com/heygen-com/hyperframes/tree/3b13ee8c26e23c803dec9952694b0cca7886d187/skills/hyperframes) when a render is requested. The reference uses GSAP 3.15.1, Sharp 0.35.6, HyperFrames 0.10.45, Chrome, FFmpeg and FFprobe. Keep the pinned browser version and integrity hash paired. Use the existing local toolchain when available.

1. Expose GSAP and Sharp to Node through the isolated module path. In `home/instrument/`, run `node film.cjs <absolute-empty-output-directory> en` or `es`. The builder also regenerates the deterministic grain texture. Review any change to it.
2. In the output directory run the local HyperFrames CLI with `doctor`, `lint`, then `render --workers 1 --low-memory-mode --fps 24 --no-browser-gpu --output dispatch.mp4`. Use explicit `HYPERFRAMES_FFMPEG_PATH` and `HYPERFRAMES_FFPROBE_PATH` if the binaries are outside PATH.
3. Check the first frame, each change and the final hold. The reference export is a silent 1280×720 H.264 video with 264 frames. The interactive page does not need this file to play. Keep review exports out of production unless explicitly requested.
