# Fixed graphics routing

Use for a non-temporal, non-interactive piece: poster, banner, social thumbnail, illustration or static slide. Excludes a full identity system and advanced prepress unless asked.

## Message, eye order and composition

Start from the single message and the order the eye should move. Layout and margins by hierarchy, not uniform scale; type sized to the real content with legible body, coherent leading and bounded line length; imagery chosen for the subject with deliberate crop (sourcing and treatment in [imagery](imagery.md)).

Judge at the **actual viewing size and distance**: a thumbnail small and short, a poster at scale, a slide on the destination screen. The copy must be exact: every character, name and figure. A crop must not remove context that changes the meaning.

## Recompose, do not rescale

Rebuild the layout for each aspect ratio and target: reposition, re-crop and re-balance type and image. A uniform upscale of one master is not a new variant.

## Authoring and assets

- **SVG** for crisp vectors, diagrams, line art and text that must stay exact; **raster** when photographic texture is the point.
- For text, labels or geometry that must be exact, prefer controlled authoring. Authorized generation for UI mockups, labels or shapes needs real QA of the result; do not promise prompt fidelity or exact text.
- Confirm rights, fonts, alpha and color profile against the real destination before exporting; a default editor font does not imply a free license.

## Variants

For a poster or thumbnail, produce compositional crop variants anchored to the approved subject and copy, not a grid of near-identical options. For a slide, choose the chart type from the data and hierarchy and review at destination size. Keep diagram geometry separate from illustration; a crafted explanatory object is in [explanatory figures](explanatory-figures.md).

## Fixed slide vs interactive

A **fixed** export shows the necessary information without interaction. If the slide must time itself or allow navigation, treat it as an interactive piece with an explicit contract (reading time and navigation stated, nothing essential lost in a static export) and route to [frontend routing](frontend-routing.md).

## Delivery

Export the accepted master with exact copy, correct dimensions, alpha and color for each destination. If the destination needs prepress, confirm the specific profile, bleed and separation first. Reuse the project-owned tokens (roles in [design system](design-system.md), ownership in [design record](design-record.md)); motion for a piece that moves is designed separately.
