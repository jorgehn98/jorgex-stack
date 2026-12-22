# Review

Read before showing any render, prototype or deliverable. A piece does not pass because it is technically correct. Review the **creative** axis (direction, hierarchy, rhythm, legibility, emotion) and the **technical** axis (performance, accessibility, compatibility, export) separately: either can pass while the other fails.

## Look at the render

Judge the picture, not the code. If a problem is visible in the render, it is real. Make each look separately; skip those the medium does not need.

1. **One second, then five.** Glance away: what did you see? One answer, not "a website". Then as a stranger: what is this, who is it for, what next?
2. **Squint.** Two or three large masses with clear size differences. Many similar small ones mean nothing leads.
3. **Cover the logo.** Could this belong to a competitor? Does the idea reach the end or turn into stock blocks?
4. **Tells.** Check it against the [registry](direction.md) and the defaults this piece excluded.
5. **Edges.** Count the distinct left edges of text. Two or three reused on purpose is composed; six means things were placed one at a time.
6. **Space.** Is each gap a rest or a [hole](direction.md)? Do margins match?
7. **Type.** A decisive jump from body to headline? Orphans, bad breaks, letters touching, too many close sizes?
8. **Colour and images.** An accent everywhere means nothing. Is each picture doing a job, and do crops and light belong together?
9. **Sameness.** One word per section or scene layout (list, split, statement, full-bleed, mosaic, table, strip, pinned, grid). The same word three times is the template showing.
10. **Narrow viewport or other formats.** A composition of its own, or the wide one squeezed?
11. **Substance.** Everything the brief asked for, complete and readable? Any invented proof?
12. **Collisions.** Does anything cover a headline, statement or button at any scroll position or timestamp?

**Name findings as a designer would:** "the supporting paragraph starts 40 px left of the headline's edge", "this is the third split in a row". "Could be more polished" is not a finding. Write each round the same way: what you saw in one second, the idea in one sentence, layout words by section, and up to three main problems, only real ones, with where each shows and its fix.

**Fix in this order; later items cannot rescue earlier ones:** idea, hierarchy, composition, typography, imagery, colour, detail, motion. When removing something leaves a gap, close it or enlarge what remains; do not refill it with an ornament.

Collect findings in one pass, correct them as one batch, then re-check only what changed and what depends on it. A new material defect needs another look; cosmetic polishing is not a completion criterion.

**Fresh eyes.** Your reading of your own work is the least reliable. On a substantial piece, if the user has authorized a separate reviewer, hand it the brief and the renders without your reasoning, and ask what fails against the brief, not whether it is good. Otherwise name three ways the piece could be wrong and look for each in the render.

## Web and product UI

Look at about 1440, 768 and 390 px on the production build, not only a dev server: minifiers change what ships.

- **Horizontal scroll**: find the element wider than the viewport.
- **Font not loaded**: the declared family rendering in its fallback, so the screenshot is not the design.
- **Reveal never fired**: blank band or hidden content, also under reduced motion or a script failure.
- **Covered or clipped text**: pins and fixed navigation over text; descenders cut by tight leading or line masks.
- **Broken image, or a clip without a poster.**
- **Contrast**: body 4.5:1, large text 3:1; over photos or video, check each frame.
- **Text too small**: reading text under about 13 px (11 in dense product UI); touch targets under 44 px.
- **Keyboard**: visible focus in a logical order, `Escape` closes, reduced motion looks finished.

On marketing and expressive pages also look for these. A brand or a composition family can break one on purpose if the reason is stated and the first screen still says what this is.

- **Empty first paint**: headline not legible in about the first second.
- **No title or focal point**: no `h1` that says what this is; neither a large headline nor a leading picture.
- **Blank stretch or empty half**: nothing over about half a screen, or a text section leaving one half empty.
- **Unequal frame**: left and right margins differ, the header on another inset, text against the edge.
- **Sliver overflow**: a display line overrunning the far edge by a few pixels.
- **Long pin**: the same large text held for three screens or more.

## Video

Play it whole, with audio, on the destination or at its size. If you cannot play or hear it, the check is pending, not passed.

- The hook lands in the first seconds, one idea per scene, on-screen text held long enough to read, the end card too, and the message survives sound-off where the destination autoplays muted.
- Voice not masked, captions in sync at start, middle and end, inside safe areas and legible on a phone.
- Sample overflow, clipping and contrast at several timestamps. Measure frame-to-frame change to catch stretches that look animated but are static.
- A contact sheet around each transition at full frame rate. For chained clips compare the last frame of one with the first of the next. Loops join without a hitch.
- No blank or duplicate frames, a stable re-render, the requested codec, resolution and fps, and compression not destroying lines, gradients or text.

## Fixed graphics

- Judge it at its real size and distance: a thumbnail beside others, a poster at scale, a slide on its screen.
- **Recompose for each format, do not rescale**: reposition, re-crop and rebalance.
- Copy exact to the character, and no crop that changes the meaning. A fixed slide shows what matters without interaction.
- Fonts and assets licensed; dimensions, alpha and colour profile suit the destination. For print, confirm profile, bleed and separation first.
- Text that must be exact is authored (SVG or layout), not generated.
