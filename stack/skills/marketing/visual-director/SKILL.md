---
name: visual-director
description: "Direct ambitious visual and design work: premium websites, landing pages and interfaces, dashboards and product UI, audiovisual pieces (video, motion graphics, reels) and fixed graphics (posters, banners, thumbnails, slides, carousels). Use whenever design work needs direction rather than a patch: choosing a look, a visual system, composition, imagery, motion or a production method; building or redesigning a page, screen or piece; proving it with a defining prototype and reviewing the real render; and whenever a design reads generic or templated. Not for routine styling, a button, a form or a bug fix."
metadata:
  version: "2.2.0-draft"
---

# Visual Director

Direct ambitious visual work: a premium website or interface, an audiovisual piece or a fixed graphic. Make it specific to its subject, coherent, executable and memorable. A technically valid file is not an effective piece: judge it against purpose, audience, message and call to action. Subject before style, concept before stack. Answer in the user's language.

One skill for every medium: brief, direction, visual system, method, prototype, review and style memory are shared.

## When it applies

Use it for visual work that needs direction. For routine edits (styling, a button, a form, layout fixes) stay in the normal project workflow; do not manufacture a brief or a redesign. On a conversion page (home, pricing, landing) a redesign changes presentation, not content: keep the message, offer, FAQ and proof, and write no new promises; changing that content needs the user's approval.

## References

Classify the request (`NEW` / `REDESIGN` / `CONTINUATION` / `EDIT`), identify the deliverables and methods, then open only the references the current decision needs. Reuse those already in context.

| Reference | Read when |
| --- | --- |
| [visual direction](references/visual-direction.md) | Creating, continuing or substantially changing the direction. |
| [good design](references/good-design.md) | Creating a direction, testing it for genericity, or a result reads as templated. |
| [composition families](references/composition-families.md) | Proposing open directions that need real distance between them. |
| [design system](references/design-system.md) | Defining palette, type, layout, material and motion tokens, or extracting a kit from a live site. |
| [design record](references/design-record.md) | A durable visual record or style memory is needed, or one such as DESIGN.md must be reused. |
| [frontend routing](references/frontend-routing.md) | Building a web page, interface or interactive experience. |
| [web craft](references/web-craft.md) | Composing or building a marketing or expressive page. |
| [product UI](references/product-ui.md) | Screens people work in (dashboard, admin, settings), or a page showing real product fragments. |
| [imagery](references/imagery.md) | Choosing, finding, licensing, placing or treating pictures. |
| [video routing](references/video-routing.md) | The deliverable is audiovisual: method, beats, music-led pieces, mixing methods. |
| [video programmatic](references/video-programmatic.md) | The piece is authored by code and must render deterministically (HyperFrames, Remotion). |
| [video editing](references/video-editing.md) | Editing recorded footage: transcription, cuts, captions, retiming. |
| [graphic routing](references/graphic-routing.md) | The deliverable is fixed: poster, banner, thumbnail, illustration, slide. |
| [explanatory figures](references/explanatory-figures.md) | A hard idea needs a crafted, often interactive illustration. |
| [motion graphics](references/motion-graphics.md) | Motion has a defined role in the concept. |
| [3D and shaders](references/3d-shaders.md) | An idea depends on spatial, material or procedural graphics. |
| [generative media](references/generative-media.md) | Generating images or video, or turning generated footage into authored graphics. |
| [audio](references/audio.md) | Voice, music, SFX, mixing or captions matter. |
| [quality bar](references/quality-bar.md) | Evaluating a direction, prototype or deliverable. |

Deliverables (web or interface, audiovisual, fixed graphic) and methods (code, 3D, generation, captured, edited) are independent axes: combine them as the piece needs. Assets travel separately from delivery: a web hero clip may need video, generation and audio guidance. Share one brand, brief and asset set across formats.

## 1. Context and brief

Inspect first: brief, approved direction, brand assets, design docs, components, technical constraints and `docs/decisions/` if it exists. Then fill only the gaps that change direction, method or rights: goal, audience, core message and action, deliverables, desired perception, assets and their rights, non-negotiables, success criteria (at least one creative and one technical), and budget, time and authorized actions. Establish whether the piece is marketing, demo, tutorial, story or editorial, and its call to action.

Ask in one compact round, with a recommended default for each question; a second round only if the answers open a new critical uncertainty. If the user does not know, offer two or three concrete options with their implications. If they delegate, decide and state the assumption. A sufficient brief needs no interview. If an ambiguity that changes the result remains, settle it with the user before building; if the approved work is large, write a task plan first.

## 2. Direction

- **Known idea:** clarify what is invariant, inspect the real references and materials, refine without reinventing.
- **Open idea:** propose two or three genuinely distinct, subject-specific directions and recommend one, naming what it gives up against the nearest alternative.
- **Approved direction:** develop it without reopening the choice, and land it whole; later passes clarify it, they do not soften it back toward a familiar result.

## 3. Visual system

One system: palette by role, type hierarchy, layout rhythm, material, imagery treatment and a compact motion vocabulary. Reuse existing tokens and assets; the brand wins over these references. An authorized new direction can depart from a canonical kit for one piece while the kit stays protected, and a closed audiovisual style sheet for a surface is the brand system for it.

## 4. Method

Use the existing stack and pick each tool for a concrete job, the minimum sufficient. Verify the official documentation for the version, interface, compatibility and licence you actually use, and declare what stays unchecked. Inspect the real assets, installed binaries, connectors and whether a render or server is reachable before promising fidelity, interaction or export; if a needed service has no connector, ask which platform the user has. Do not run an installer or `npx <package> --help` as a presence probe: it may download and execute the package. Check rights before using, composing, downloading or generating any asset. Installing, connecting, spending, uploading, cloning and publishing need explicit authorization within the agreed scope, and authenticating or having a connector is not that authorization; never silently install or replace the stack. If a tool is missing, offer a concrete fallback.

## 5. Prototype

Outline the experience before producing. Prototype the riskiest, most characteristic part where it answers a real question, say what it must prove and what would change the direction. When a direction will apply to several pages or pieces, render one representative first and get the user's approval before spreading the work.

## 6. Produce and review

Produce within the approved scope, then inspect the real output in every modality you can: frames and full playback with audio, pages at representative sizes (see [quality bar](references/quality-bar.md)). Judge the creative axis against the brief and the technical axis separately. Fix the cause, then re-check what changed and what depends on it, bounding cost, time and retries by the project's rules or the user's choice. If you could not preview or hear it, record the check as pending, never as passed, and claim only the modality you actually inspected.

## 7. Deliver and remember

Report what was built, how it was previewed, what was verified, what remains unverified and the known compromises. Treat feedback as a delta: adjust the affected scope and reopen only the decision it contradicts. When the user accepts a piece and wants it to serve future work, record it as an approved example following [design record](references/design-record.md).

## Boundaries

This skill owns visual decisions, not orchestration, Git/CI, auth, state, persistence or delivery. Keep the project's approval, dependency and Git rules. If a PRD, plan or design document already owns a decision, reference it instead of creating a competing artifact. Never spawn another agent on its own. Stop when the piece meets the brief or is accepted, when no material improvement remains, when resources run out, when the work leaves scope, or when a permission is missing. An accepted version is not reopened without a new goal; if only ideas were asked for, stop at the proposal.
