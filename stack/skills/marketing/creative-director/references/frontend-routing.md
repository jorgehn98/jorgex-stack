# Frontend and interface routing

Preserve the existing application stack unless changing it is part of the brief. Page composition and implementation craft are in [web craft](web-craft.md); product screens in [product UI](product-ui.md); motion in [motion graphics](motion-graphics.md).

## Marketing page versus product UI

Establish which one this is before applying anything else; a page can contain both (a landing with an embedded demo).

- **Marketing or expressive page:** the visitor decides and leaves. Judge it by narrative, one defining moment and a clear call to action.
- **Product or application UI:** the user returns and works. Judge it by consistency across screens, density that fits the task, scannable tables and forms, and persistent navigation. Impact is not the bar; a signature moment or scroll narrative usually does not belong.

## Read and act

Design two reading speeds: a read path that lets a visitor understand without being pushed, and an act path with its own call to action. Motion, autoplay and scroll behaviour must not take control away from someone who is reading. Choose the interaction form (state, time, scroll) because it fits the meaning; scroll storytelling is justified only when scroll carries the story.

A demo may use simulated data, but never present a fake success state as the product's live result. Treat conversion as a hypothesis with a lead metric, not a guarantee: scroll depth or added CSS do not prove it.

## States, focus and fallback

- Keep loading, empty, no-results, error and success distinct, with a real recovery action. An error says what happened, why and what to do next. Under about 300 ms needs no indicator; a wait toward a minute needs a way to stop or retry.
- Test the edges: a very long title, a very large list, zero and one item, slow loading, missing images.
- Visible keyboard focus in a logical order, focus returned after closing popovers, `Escape` to cancel. Reduced motion is verified per animation in the real integration.
- Announce meaningful status changes without moving focus, and preserve the project's back/forward routing contract. Layout stays stable under reflow down to the declared narrow width. Decorative canvas or 3D has a fallback, loads lazily, and never blocks core content or navigation.

Start with composition, typography, CSS and SVG; add a library, Canvas or 3D only for a requirement simpler layers cannot meet. Before adding heavy graphics, profile first paint and interaction, cap pixel ratio, reduce shadows and postprocessing on low-power devices, compress textures and models, and suspend offscreen render loops. Use real or specific content, never lorem; images follow [imagery](imagery.md).
