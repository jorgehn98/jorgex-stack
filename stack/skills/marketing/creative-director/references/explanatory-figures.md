# Explanatory figures

Use when the piece must make a technical or abstract idea understandable through a crafted, often interactive illustration (docs, article, landing section, talk). It is a method, not a style: isometric, flat, cutaway or typographic. If a plain diagram, chart or screenshot answers the question, use that; a metaphor earns its cost only when the idea is hard to see. Not for exact data charts, people or maps: see [graphic routing](graphic-routing.md).

## The object is the explanation

Do not draw boxes, arrows and labels. Invent a real, well-made physical object whose working **is** the concept, and say in one sentence what moves and what that motion means. Examples: a cache key that skips work when nothing changed is a pin-tumbler lock (the plug turns only when every pin matches); seven render targets with different bytes per texel are a chest of drawers, each as deep as its bytes.

Avoid **too abstract** (stacked plates or labelled boxes that read as nothing) and **too flat** (one slab with a few lines, nothing to discover). Take a reference's finish, never its object.

## Truth first

Collect the real numbers and behavior before drawing: sizes, counts, thresholds, curves. Every readout, motion and caption must be true. Keep the model in one small pure module and drive the readout and the moving parts from it, so the figure cannot show a number its mechanism does not produce.

## Size it before building

State size and cost first, and propose a reduced version instead of silently starting something huge.

- **Figure**: one mechanism, a few dozen parts, SVG, at most one shader layer. Build it.
- **Hero**: a dense object, several shader layers or one 3D subject. Say it is a long job, then build it unless the user wants something quick.
- **Epic**: a whole vehicle, plant or system. Give the estimate, propose a Hero that keeps the core of the idea, and build the Epic only if the user chooses it.

Have something viewable early and deepen it.

## Method

- Author it as code that writes SVG (or the project's component framework) from a parts list; compute geometry once and rebuild only changing shapes per frame.
- Group the parts (base, structure, mechanism, controls, the one subject); detail must belong to the mechanism, never be noise. Draw back to front, splitting any part that wraps another into rear and front shapes; filled solids, not wireframes. Use the existing stack: do not require or install a figure kit.
- Tone carries hierarchy: base quiet, structure mid, subject strongest, exactly one lit accent for the part to watch. Use color only when color is the subject.
- Frame it: figure number, short title, interaction hint and live readout, with words kept out of the drawing.
- Motion is calm and time-based, responds to pointer and keyboard, pauses offscreen and stills under reduced motion.
- A shader (fire, water, light, steam) only for what lines cannot draw. Keep the drawing readable without it, ease every uniform with an attack and a decay, and design the light theme for paper instead of darkening the dark-theme colors.

## Verify

Two readings: at 1x it reads as one clear object; zoomed in, every region still has something true to find, and a bare face is unfinished work. Also check about 390 px, both themes, reduced motion, the no-WebGL fallback, and that every line ends on a surface, another line or a terminal dot. Inspect real renders; a source read is not a visual pass. See [quality bar](quality-bar.md).
