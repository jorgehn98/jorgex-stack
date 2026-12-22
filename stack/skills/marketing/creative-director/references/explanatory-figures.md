# Explanatory figures

For making a technical or abstract idea understandable through a crafted, often interactive illustration. A method, not a style: isometric, flat, cutaway or typographic. If a plain diagram, chart or screenshot answers the question, use that. A still often teaches as well as an animation; animate when the viewer must follow a change.

## The object is the explanation

Do not draw boxes, arrows and labels. Invent a real, well-made physical object whose working **is** the concept, and say in one sentence what moves and what that motion means. A cache key that skips work when nothing changed is a pin-tumbler lock (the plug turns only when every pin matches); seven render targets with different bytes per texel are a chest of drawers, each as deep as its bytes.

Avoid **too abstract** (stacked plates that read as nothing) and **too flat** (one slab with a few lines, nothing to discover). Take a reference's finish, never its object.

## Truth first

Collect the real numbers and behaviour before drawing: sizes, counts, thresholds, curves. Keep the model in one small pure module and drive both the readout and the moving parts from it, so the figure cannot show a number its mechanism does not produce.

## Size it before building

- **Figure**: one mechanism, a few dozen parts, SVG. Build it.
- **Hero**: a dense object, several shader layers or one 3D subject. Say it is a long job, then build it unless the user wants something quick.
- **Epic**: a whole vehicle, plant or system. Give the estimate, propose a Hero that keeps the core of the idea, and build the Epic only if the user chooses it.

Have something viewable early and deepen it.

## Method

- Author it as code that writes SVG from a parts list, in the existing stack; do not install a figure kit. Draw back to front, splitting a part that wraps another into rear and front. Filled solids, not wireframes.
- Detail belongs to the mechanism, never noise. Tone carries hierarchy: base quiet, subject strongest, exactly one lit accent for the part to watch.
- Words stay out of the drawing: figure number, short title, interaction hint and live readout frame it.
- Motion is calm, responds to pointer and keyboard, pauses offscreen and stills under reduced motion.
- A shader only for what lines cannot draw (fire, water, light), with the drawing readable without it. Design the light theme for paper instead of inverting the dark one.

## Verify

At 1x it reads as one clear object; zoomed in, every region still has something true to find. Check 390 px, both themes, reduced motion, the no-WebGL fallback, and that every line ends on a surface, another line or a terminal dot. Then [review](review.md).
