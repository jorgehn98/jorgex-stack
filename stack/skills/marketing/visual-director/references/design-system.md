# Palette, typography, layout and motion system

Use when there is no locked brand system, or when an existing one must be translated into motion, video or fixed graphics. Dose expression by type: a marketing page or campaign can carry a strong voice and a defining moment; a product UI needs a restrained, consistent system where density, legibility and component states come first (see [frontend routing](frontend-routing.md), [product UI](product-ui.md)).

## Palette

Choose colour from the subject and desired perception: dominant material/world, temperature, energy, trust level. Build roles, not a pile of hex: `background`, `surface`, `text-primary`, `text-muted`, `accent-primary`, optional `accent-secondary`; semantic success/warning/error/info only when the interface needs them. Prefer perceptual ramps (OKLCH). Test real combinations (text on background, overlays on imagery or video, hover/focus, dark/light scenes, compression), not isolated swatches.

- **Accent budget:** a ground holds 70-90% of the surface, the accent under about 5% of any screen and in about two visible places; at five places it no longer means "here". Do not add accents because the palette feels empty.
- **Neutrals:** pure black and white as the only extremes read as undesigned; tint neutrals toward the brand hue. In dark themes prefer solid borders over translucent ones.
- **Surfaces:** a small lightness step separates a panel; if it does not read, add padding before a second tone. Do not nest panels.
- **Fields of colour:** meet the neighbour with a hard edge, give each its own assigned ink, and let neighbours differ in lightness as well as hue or the page vibrates. Order them like chapters.
- **Dark themes:** tinted dark ground with a soft ink, depth from surface steps rather than glow. Check muted text at 4.5:1, where dark pages usually fail. Light on dark looks heavier: drop a weight or open the leading.
- **Contrast:** 4.5:1 body, 3:1 display and large figures. Recalculate when lowering text opacity. Hover and focus raise contrast, never lower it.

## Typography

Decide what the type must communicate, then choose faces: one family when its range covers the system, or two with clearly different roles. Specify family, role, weight range, width, line-height, tracking, casing, alignment and responsive scaling; for variable fonts only the axes needed; plan fallback metrics and `font-display`; mind weight and privacy of hosted fonts.

Starting numbers (a brand system overrides):

- **Scale:** on expressive work two or three sizes do the visible work, five is a ceiling, far apart rather than a graded ladder; display at about 4x body or more on desktop. Product UI needs about six. No more than three sizes above the fold. If two sizes look alike, make them the same.
- **Text:** lines of about 45-75 characters, leading about 1.45-1.6, no justified body on the web, no centred paragraph over three lines. Secondary text is the same face in a softer ink, not thinner or under about 13 px (product UI has its own floor).
- **Display:** tracking tighter as size grows (about -0.02 to -0.05 em), leading about 0.85-1.05. All caps: about +0.06 to +0.1 em at text size, 0 to +0.03 em at display size.

Hierarchy comes from scale, weight, space, tracking and alignment together, not size alone. Web typesetting: [web craft](web-craft.md).

## Layout, shape and material

Define maximum content width, grid, alignment bias, spacing rhythm, density, small-screen edge behaviour and overlap rules. Do not centre everything by default: alignment is voice. Choose deliberately corner radii, borders (semantic vs decorative), shadows, depth, surfaces and line style; one radius on every element weakens hierarchy.

## Motion tokens

Define a small vocabulary: `micro` (state feedback), `ui` (panels, menus, reorders), `reveal` (entrance), `hero` (signature moment), `camera` (large spatial movement), each with duration range, easing/spring character, distance/scale limits, stagger, blur/opacity policy and whether overshoot is allowed. Tokens must not all share one duration and ease. Ranges, easing and limits, and reduced motion: [motion graphics](motion-graphics.md).

## Extracting a kit from a live site

When the brand exists only as a live site, derive it by measuring: every value recorded must trace to a stylesheet, token, computed style or asset you inspected. Assign measured colours to roles (background, surface, foreground, muted, border, accent, secondary accent); the most frequent near-white or near-black is usually the background, the most frequent saturated colour the accent. Keep several logo candidates and let the user choose. If the typeface is proprietary, record the real family plus the closest available substitute, marked as a stand-in. If an anti-bot wall blocks inspection, stop and ask; do not bypass it. Record the result as **observed** in the [design record](design-record.md).

## Accessibility, video and fixed graphics

Keep visible keyboard focus; decorative canvas/3D must never make core content inaccessible. Video: account for viewing distance and phone-size playback, safe areas when the platform requires them, minimum readable hold time, motion blur and compression, footage brightness behind text, caption contrast. Fixed graphics: actual-size readability, print/alpha/colour-space needs of the destination, and self-contained slides.

## Responsive and format adaptation

Define how the system adapts across breakpoints, aspect ratios and formats. State the few rules that must stay constant and where each format may recompose; a system that pins every value cannot adapt, while one that leaves alignment and density undecided drifts.

## Brand precedence

A supplied brand system wins over these defaults unless the user explicitly asks for a reinterpretation. For an audiovisual piece, a closed sheet for its surface (from `audiovisual-brand`) is that brand system: keep to it rather than redefining the surface from one piece. A working direction is provisional and does not overwrite an existing kit. Exact values have one owner (code, tokens or master file); this reference explains intent and does not duplicate values. See [design record](design-record.md).
