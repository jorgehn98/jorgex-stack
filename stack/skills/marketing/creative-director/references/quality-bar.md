# Quality bar

Evaluate a direction, prototype or deliverable against its brief. A piece does not pass merely because it is technically correct.

## Review a representative sample

Choose the sample that can expose the concept's main risks; reuse valid existing evidence instead of re-reviewing unchanged areas.

- **Web**: the defining viewport and interaction, narrow and wide layouts, realistic content lengths, reduced-motion where motion matters.
- **Video**: full playback plus frames around key beats, transitions and text, **with audio when present**.
- **Fixed graphic**: the piece at its real viewing size and in its destination context.
- **3D**: the defining view/interaction, target-device conditions, and the fallback when nonessential graphics fail.

Collect findings in one pass, prioritize what compromises the brief, correct as one batch, then re-check only changed areas and their dependencies. No fixed review count; bound cost, time and retries by the project's rules or the user's choice: new material defects need another check; cosmetic polishing is not a completion criterion. Record what was inspected, the finding and the remaining limit in the existing delivery/checkpoint, not in a new panel, backlog or ledger.

## Two axes

Review the **creative** axis (direction, coherence, hierarchy, rhythm, legibility, emotion) and the **technical** axis (viability, performance, accessibility, compatibility, export, cost). Either can pass while the other fails. Report evidence, not opinions about your own work.

## Fresh eyes

Your reading of your own work is the least reliable. When the piece is substantial and the runtime offers a fresh reviewer, and the user has authorized one, hand it the brief and the renders and ask what fails against the brief, not whether it is good; keep your reasoning out of the handover. Otherwise run the pass adversarially in writing: name three ways the piece could be wrong, then look for each in the render.

## Look at the render

Judge the picture, not the code. If a problem is visible in the render, it is real. Make each look separately, skip those the medium does not need, and check the [generic tells](good-design.md) as part of it.

1. **One second, then five.** Glance away: what did you see? One answer, not "a website". Then as a stranger: what is this, who is it for, what next?
2. **Squint.** Two or three large masses with clear size differences. Many similar small masses mean nothing leads. One dominant focus, with a secondary path when the composition needs one; the dominant entry has at least two of scale, weight, space, tracking and alignment pushing the same way.
3. **Cover the logo.** Could this belong to a competitor or another industry? Does the idea reach the end or turn into stock blocks?
4. **Edges.** Count distinct left edges of text. Two or three reused on purpose is composed; six means things were placed one at a time.
5. **Space.** Related things close, unrelated far. Is each gap a rest or a [hole](good-design.md)? Do margins match?
6. **Type.** Decisive jump from body to headline? Too many close sizes, orphans, bad breaks, display tracking so tight letters touch, headings nearly as large as the hero?
7. **Colour.** Name the proportions. An accent everywhere means nothing.
8. **Images.** Each doing a job? Crops and light belong together, or a stock mix?
9. **Sameness.** One word per section or scene layout. The same word three times is the template showing.
10. **Narrow viewport.** A composition of its own, or the wide one squeezed?
11. **Fullness.** Each screen or frame composed, or an unfinished wireframe? A single motif filling the screen with nothing to read is also a hole.
12. **Substance.** Everything the brief asked for, delivered completely and at a readable size?
13. **Collisions.** Does anything cover a headline, statement or button at any scroll position or timestamp?

**Name findings as a designer would:** "the supporting paragraph starts 40 px left of the headline's edge", "this is the third split in a row". "Could be more polished" is not a finding. Write each round in the same shape: what you saw in one second, the idea in one sentence, layout words by section, top three problems with where each shows and its fix.

**Fix in this order; later items cannot rescue earlier ones:** idea, hierarchy, composition, typography, imagery, colour, detail, motion. When removing something leaves a gap, close it, enlarge what remains or let a picture or field of colour take it; do not refill it with an ornament. Name each library's job in one sentence; if two share a job, justify or simplify. When an effect looks unnecessary, compare with and without it; remove it only if clarity or coherence improves.

## Web checks

Look at about 1440, 768 and 390 px, on the production build, not only a dev server (minifiers change what ships). Confirm the declared typefaces actually loaded. Also: visible keyboard focus, designed reduced-motion and loading states, content still reachable if Canvas/WebGL fails, animation not harming scroll/input, 3D/media lazy-loaded, real data lengths not breaking the composition.

Defects on any web surface, product UI included:

- **Horizontal scroll**: find the element wider than the viewport.
- **Broken image; clip without a poster**: every picture loads; no empty box before playback.
- **Covered text**: large text hidden at any scroll position, above all with pins and fixed navigation.
- **Clipped text**: ascenders/descenders cut by tight leading or line masks.
- **Contrast**: body 4.5:1, large text 3:1 on flat ground; over photos or video check each frame.
- **Text too small**: reading text under about 13 px (11 px in dense product UI).
- **Font not loaded**: declared family rendering in its fallback, so screenshots are not the design.
- **Reveal never fired**: blank band or hidden content, also under reduced motion.

On marketing and expressive pages also look for the following. A brand or chosen [composition family](composition-families.md) can break them on purpose if the reason is stated and the first screen still says what this is. Product screens use [product UI](product-ui.md) instead.

- **Empty first paint**: headline not legible in about the first second (preloader or gate).
- **Blank stretch**: nothing over about half a screen.
- **Unequal frame**: left/right margins differ, header on another inset, text within about 16 px of the edge (12 px on a phone).
- **Empty half**: a text section leaving one half or the middle third empty.
- **No title**: no visible `h1` on the first screen, several `h1`, a bare name that never says what this is, or a text section with no heading.
- **No focal point**: first screen with neither a large headline nor a picture holding about a third of it.
- **Sliver overflow**: a display line overrunning the far edge by a few pixels.
- **Long pin**: the same large text held for three screens or more.

## Video checks

Full playback with audio. Sample overflow, clipping and text contrast at several timestamps, not one. Check the first seconds hook for the platform, one idea per scene, on-screen copy readable for its duration, voice not masked by motion or mix, end card/CTA held long enough, the message surviving sound-off where the destination autoplays muted, loops joining without a hitch, no accidental blank or duplicate frames, a stable deterministic re-render, correct codec/container/resolution/fps, and compression not destroying fine lines, gradients or text. For programmatic video, also: measure frame-to-frame change to catch stretches that look animated but are static; export a contact sheet around each transition at full frame rate; for chained clips compare the last frame of one with the first of the next. See [video programmatic](video-programmatic.md).

## Fixed-graphic and 3D checks

Fixed graphics: message and eye order clear, copy exact, crop preserves meaning, readable at actual size, dimensions/alpha/colour suit the destination, fonts and assets licensed. Explanatory figures: see [explanatory figures](explanatory-figures.md).

3D: intentional camera/lens, no default orbit/spin unless appropriate, geometry/texture/postprocessing cost fits the target, fallback when 3D is nonessential. See [3D shaders](3d-shaders.md).
