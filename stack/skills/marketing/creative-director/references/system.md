# System and record

A supplied brand system wins over everything here. These are the choices that go wrong by default when there is none.

## Colour and type

- **Roles, then values.** An accent covers under about 5% of a screen in about two places; at five it no longer means "here". Do not add accents because the palette feels empty.
- Tint neutrals toward the brand hue. Do not nest panels; if a surface step does not read, add padding before a second tone.
- **Fields of colour** meet with a hard edge, each with its own assigned ink, and neighbours differ in lightness as well as hue or they vibrate.
- **Dark grounds:** depth from surface steps, not glow. Light text looks heavier: drop a weight or open the leading. Muted text is where contrast usually fails.
- **Sizes far apart.** On expressive work two or three sizes do the visible work, five is the ceiling and display is about 4x body or more. Product UI needs about six. If two sizes look alike, make them the same.
- Display tracking tightens as size grows without letters touching; all caps at text size opens. Secondary text is the same face in a softer ink, not thinner or tiny.
- One radius on everything weakens hierarchy. Do not centre everything by default.
- Test colour and type on the real combination: text over imagery, compressed video, phone size.

State the few rules that stay constant across formats and where each format may recompose. A system that pins every value cannot adapt; one that leaves alignment and density undecided drifts.

## Motion

- **Frequency decides:** once per visit can take its time; many times per visit stays fast and small; actions repeated all day or driven by keyboard do not animate.
- Every major animation has a job (orientation, causality, hierarchy, continuity, explanation, emotion). "It looks nice" is valid only for the signature moment.
- **Sameness is the tell.** Vary ease, duration and entrance by role; let the slowest scene run several times slower than the fastest; leave stillness after motion. Overshoot implies play: use it only when that is the character.
- What moves first reads as most important: stagger by importance, not DOM order. **The whole stagger stays under about 500 ms**, so the step shrinks as items grow: 50-100 ms up to about five items, less or in groups beyond that.
- Starting ranges: 100-200 ms feedback, 150-300 ms menus, 250-450 ms dialogs and view changes, 500-900 ms hero reveals. Leaving takes about 70% of arriving.
- No more than three flashes per second; automatic motion over 5 s can be paused, stopped or hidden.
- **Reduced motion** removes travel, scale, parallax and autoplay, and keeps feedback and hierarchy. It is the finished state and must look designed, not disabled.
- One owner per property, one clock, and no second engine where the project already has one.

## Extracting a kit from a live site

Every recorded value traces to a stylesheet, token, computed style or asset you inspected. Keep several logo candidates and let the user choose. For a proprietary typeface record the real family plus the closest substitute, marked as a stand-in. If an anti-bot wall blocks inspection, stop and ask; do not bypass it.

## Recording the system

Record only when decisions must last; a one-off exploration can stay in the reply. `DESIGN.md` is a convention, not a mandatory artifact.

- **Reuse the owner.** If a design document, token library or master file already owns the decisions, update or reference it. Exact values live in the source the project chose; the record explains intent and never becomes a second copy. Surface disagreements between sources instead of resolving them silently.
- **Mark consequential details** as observed (name the source; a screenshot shows appearance, not an exact font or token), inferred, declared by the user, proposed or approved. Artistic approval and technical verification are separate: one can be done while the other is pending.
- It is sufficient when another agent could build the first artifact without asking: what is preserved, which rules bind, what must not be copied, what would fail review.

**Approved examples.** Working directions stay out of the canonical kit. When the user accepts a final piece and asks for it to serve future work, record it with its scope, values, assets and rights, and a link to the real version. An example is not an identity norm: promoting it to a rule needs the user's explicit approval or delegation, keeping the previous version available.

If the brand keeps an audiovisual system with one sheet per surface, the example goes in that surface's references (`campaign-*` when it is not meant as a rule), and changing a closed surface goes through that system.
