# Peregrin3 visual toolkit — Codex handoff

Prepared 2026-12-15. This is a preparation-only branch; no website files, existing skills, deployment configuration or runtime dependencies have been changed.

## Objective

Enhance the live https://peregrin3.com experience, not redesign it. Preserve the approved homepage, bilingual storytelling carousel, working interactive examples, existing product integrations, offer, logo, and visual identity. Use the new resources only where they improve comprehension, sophistication or consistency. Produce a reviewable isolated concept first; do not merge or deploy.

Creative direction: industrial editorial / boutique technology. Real denim, sand, stone and graphite textures; brushed copper details; photorealistic and precise technical objects; quiet interface chrome; restrained motion with physical weight. Keep the current design tokens in `home/home.css` (carbon #23272B, copper #D99065, sand #DDD3C8, mist #F3F0EB, Outfit and Inter). Do not switch fonts, color palette, navigational structure or hero solely because a skill proposes another look.

## Current implementation — read before changing

The current production repo is static GitHub Pages (HTML/CSS/JavaScript, with Python regeneration and browser/video tools), not an app built on React.

- `home/README.md` — current homepage, source paths, build and QA.
- `.agents/skills/peregrin3-story-carousel/SKILL.md` — the existing, approved reusable story workflow. Use it whenever extending a carousel example; do not replace it with another story workflow.
- `home/build.py`, `home/home.css`, `home/home.js` — bilingual shared page source and styling.
- `home/showcase.js`, `home/showcase.css` — interactive local industry exercises and player.
- `home/films/series.json`, `home/films/render-series.cjs`, `home/films/README.md` — production film templates, timing and rendering.
- `home/command_center.py`, `home/assets/` — dashboard source, approved media, fonts and textures.
- `home/verify_showcase.py`, `home/verify.py` — existing QA.

The latest homepage already includes logistics and dealership films, an interactive exercise, fleet dashboard and connected-platform story. Preserve those assets and interactions. Do not render full existing film series for an isolated experiment.

## Tools ready to evaluate

The following upstream sources and install routes were checked. Install only missing capabilities into a project-scoped experimental checkout or separate creative working folder; inspect their upstream instructions and licenses first. Select Codex in the skill picker (or use the documented agent option); restart Codex if a new skill is not discovered. Record exactly which tooling was actually used and its resolved revision/package version in the handoff. Avoid global installations, paid services, generated hooks, new workflows or dependency migrations without explicit approval.

### First priority — three creative tools

| Tool | Verified source / setup | Use |
| --- | --- | --- |
| Anatomy | [Source and installation](https://github.com/wheresryan22/anatomy): `npx skills add wheresryan22/anatomy -a codex` | Create original isometric mechanical metaphors; use `$anatomy` after installation. |
| HyperFrames | [Codex setup](https://github.com/heygen-com/hyperframes/blob/main/docs/guides/with-codex.mdx): `npx skills add heygen-com/hyperframes` (select Core Skills + Codex); `npx hyperframes doctor` | Editable HTML-based motion design and deterministic MP4. Requires Node 22.19+ and FFmpeg. Render using `npx hyperframes render --output final.mp4` in its composition directory. |
| GSAP | [Official skills](https://github.com/greensock/gsap-skills): `npx skills add greensock/gsap-skills -a codex`; [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) | One purposeful, lightweight sequence on scroll; use vanilla JavaScript integration, not a framework migration. Add the runtime only when necessary; pin the tested version and keep a reduced-motion alternative. |

### Supporting toolkit — install/use selectively

| Tool | Verified source / setup | Appropriate use |
| --- | --- | --- |
| Hairline | [Source](https://github.com/lucasmarkes/hairline): `npx skills add lucasmarkes/hairline -a codex`; optional runtime `@lucasmarkes/hairline` | Lightweight responsive line figures and interactive visual metaphors. |
| Hallmark | [Source](https://github.com/Nutlope/hallmark): `npx skills add nutlope/hallmark -a codex` | Design discipline; review existing style, no random redesign. |
| Unslop | [Source](https://github.com/heydamir/unslop/tree/main/skills/unslop): Codex skill installer or project-scoped copy of the upstream skill | Scoped critique and polishing, respect current layout and credits (CC BY 4.0). |
| Impeccable | [Source](https://github.com/pbakaus/impeccable), [docs](https://impeccable.style/docs): `npx impeccable install` (choose Codex/project; decline the optional hook for this experiment) | Optional critique and refinement; pick either this or Unslop rather than duplicating reviews. |
| LottieFiles Motion Design | [Source](https://github.com/LottieFiles/motion-design-skill): `npx skills add LottieFiles/motion-design-skill -a codex` | Timing, easing and motion choreography. Use the skill only; Creator MCP is optional and not authorized for paid usage. |
| React Flow | [Official docs](https://reactflow.dev/), [source](https://github.com/xyflow/xyflow): `npm install @xyflow/react` only in a separate React-based prototype | Workflow/relationship graph for a complex interactive tool; don't port the static website to React. Keep standard attribution. |
| Astryx | [Source](https://github.com/meta/astryx), [core setup](https://github.com/meta/astryx/blob/main/packages/core/README.md) | React 19+ design system for future dashboards/client rooms or isolated components, not a requirement for this static marketing site. Avoid its init rewriting project instructions. |
| 21st.dev | [Install guide](https://github.com/21st-dev/magic-mcp/blob/main/llms-install.md): `npx @21st-dev/cli@latest init --client codex` if needed | Component discovery and references; requires a signed-in account. No paid retrieval, hosted generation or subscription without approval. |
| Remotion | [Skills](https://www.remotion.dev/docs/agents/skills): `npx skills add remotion-dev/skills`; [license](https://www.remotion.dev/docs/license/faq) | Optional alternative for video templates built on React, when HyperFrames or the existing renderer is unsuitable. Confirm free-license eligibility for the use case before use. |

## First proof of concept

Build one memorable, small, standalone visual treatment that fits within the current brand: a connected business as a carefully machined instrument.

- Start from one familiar business moment in the current logistics story (a truck returns empty while a matching shipment exists).
- Show separate records as graphite plates. A copper connection joins the shipment, truck and availability record; the path resolves into a concise, recognizable dispatch decision. The next meaningful action is the owner's confirmation, not invisible automatic execution.
- Use Anatomy or Hairline to model the mechanism. Use GSAP only if the sequence benefits from scroll or timeline control. Use HyperFrames to produce an optional silent 8–12-second loop from the same original composition; preserve editable source and a still fallback.
- Use real texture and deliberate negative space rather than gratuitous effects, neon, random particles, excessive text or dense standalone diagrams. Keep the approved falcon mark and typography. No real client data or real external actions. Demonstration content is visibly illustrative.
- Show the metaphor alongside the existing practical product story; one should strengthen the other, not replace it.

Review the actual current page before deciding placement. Prepare a side-by-side before/after desktop and mobile preview and a short MP4 or live illustration link. Keep all existing production files unchanged in the first proof of concept; further integration is a separate explicit decision.

## Build and validation when integration is authorized

Use the existing source and regeneration commands: `python -B home/build.py`, `python -B home/verify_showcase.py`, `python -B home/verify.py`. Test 320, 390, 768 and 1440 px, both English and Spanish, keyboard access and reduced motion. Retain current navigation, CTA, offer, transcripts, film chapter controls, play/pause/replay, download, interactive demo state, and product links. Verify generated files and compare existing captures. Keep runtime and media size reasonable, lazy-load when practical, include static fallbacks.

## Return to Ivan

1. Which tools were actually installed and used, which were unnecessary, and any remaining permissions or install blockers.
2. One working preview (not screenshots alone), before/after captures, and editable visual source.
3. A short recommendation of precisely what to integrate and what will remain unchanged.

No merge, live deployment, automatic external messages, real data, paid generation, new automation or subscription is included in this preparation.
