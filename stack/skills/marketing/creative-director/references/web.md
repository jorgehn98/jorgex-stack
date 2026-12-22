# Web

For pages and interactive experiences, once the direction exists. Screens people work in follow [product UI](product-ui.md); a page can contain both. Numbers are starting points; brand and brief override them. Award sites break usability on purpose: do not copy their preloaders, gates, tiny text or hidden navigation.

## The first screen

A stranger can say within five seconds what this is, who it is for and what to do next.

- One `h1` that says what this is. If it is a name or a figure of speech, the line right below says it plainly, shown together with it and not held back by animation.
- One dominant element: a large headline or a leading picture ([imagery](imagery.md)).
- No preloader or gate: the message is legible in the first frame.

Two reading speeds: a path that lets a visitor understand without being pushed, and one that acts. Motion, autoplay and scroll never take control away from someone reading.

## Headlines

Two lines or fewer at every width. About 32 characters survive a phone at a confident size; past about 42 you are writing a sentence, so move the rest to the supporting line instead of shrinking it. A long statement is a `<p>` at moderate size, not a headline. Author the break where it matters and check it at 390 and 1440 px; a line meant to fill the width is sized by measurement, not by eye.

## Frame and sections

- Equal left and right margins at every width, and navigation on the same inset. Asymmetry lives inside the frame, never in it.
- Two or three left edges per page, reused on purpose.
- Clearly more distance between sections than inside them. Full-height only for sections that fill the screen, with `svh` or `dvh`.
- The order of the argument is the order of the page: each section is a claim with its proof. A section with no claim is filler.
- Neighbouring sections do not share a layout; a repeated module is for archives (work, menu, agenda).
- Keep the idea to the last pixel: if the page is a menu, its prices are menu lines. The footer is a designed close, not a sitemap.
- Navigation is small furniture and never covers content at any scroll position.

**The phone is a second composition:** rewrite line breaks, re-crop pictures to portrait, keep irregularity through alternating widths. A row that scrolls sideways shows a deliberately cut card, and never holds the only copy of an action.

## States and fallback

- Never present a fake success state as the product's live result, even in a demo with simulated data. Conversion is a hypothesis with a metric, not a guarantee.
- Preserve the project's back/forward routing.
- Test a very long title, a very large list, zero and one item, slow loading and missing images.
- Start with composition, type, CSS and SVG. Add a library, Canvas or 3D only for what simpler layers cannot do. A default orbit-spin or floating object is not a concept.
- Decorative canvas or 3D has a static fallback, loads lazily, stops offscreen and never holds or blocks core content. Interactive 3D has real controls and a fallback. Measure it on the target device.

## Implementation traps

- Hide content for a reveal only under `html.js` and `prefers-reduced-motion: no-preference`, so a script failure leaves it visible. Fire once with `IntersectionObserver`.
- Hover effects go behind `(hover: hover) and (pointer: fine)`. Do not change weight on hover: it reflows.
- Menus and dialogs grow from their trigger at a scale of about 0.95-0.98, never 0.
- Line masks clip descenders: add `padding-bottom: .08em` with a matching negative margin. Check collisions under 1.0 leading.
- `animation-timeline: view()` takes the nearest scroller, and `overflow: hidden` creates one, so a framed image never animates. Use `overflow: clip` or name the timeline on the section.
- Scroll-linked motion is linear: the scroll is the easing.
- A figure that counts up keeps the real number in the text for assistive technology.
- View Transitions do not apply `prefers-reduced-motion` by themselves.
- The load sequence ends in about 1.2 s with four elements at most.
- Round or diagonal initials (O, C, A, T, W) look indented in large headlines: pull them about 0.05 em left.
- `tabular-nums` for prices and tables, real quotation marks, a non-breaking space between number and unit.

## Scroll scenes

A scene is a tall section with a sticky stage and a timeline tied to scroll. It does not capture the wheel, and it ends. Use one only when scroll genuinely carries the story; a fade-up or small parallax is not a scene.

- Fill it from the subject: pictures of one family, short phrases one at a time. If pictures are missing, do not pad.
- Title, phrase and action are legible at progress 0.
- A finished still is what reduced motion, a script failure and some phones see. Each scene has a phone plan.
- More than two held steps need a plain count ("2 of 4"), and inactive items stay readable: at 10-15% opacity they look like text that vanished. Put a quiet section between two scenes.
- Check contact frames at 0, 10 … 100% on desktop, phone and reduced motion: one clear thing to look at, nothing jumping, blank or crossing the text.
