# Recording the visual system

Use only when visual decisions need a durable, reusable record. `DESIGN.md` is a convention, not a mandatory artifact. This file is the only owner of style memory.

## Reuse the existing owner

Inspect the project's design docs, tokens, brand sources, master files and approved direction. If one already owns the visual decisions, update or reference it instead of creating another; a one-off exploration can stay in the reply. Read before extending; update only the changed visual contract with its rationale and supersede outdated decisions clearly. Do not keep a visual plan and a design record as competing specs, and do not turn the record into a task board.

## One home per datum

Exact values live in the source the project already chose: code, token library, a master file such as Figma. The record explains intent and never becomes a second copy of the values. Code does not always win over tokens or a design file: the canonical source is the owner the project established, and disagreements are surfaced, not silently resolved. History lives in Git, not in a duplicate ledger; no per-pixel provenance or hashes for ordinary creative choices. Test results and implementation status stay in their existing owner.

## States

Mark consequential details:

- **Observed**: read from an identified token, stylesheet, approved asset or inspected render; name the source. A screenshot shows appearance, not an exact font, token or timing.
- **Inferred**: an interpretation of hierarchy, mood or behavior; state the uncertainty that matters.
- **Declared**: stated by the user; preserve literally when it matters.
- **Proposed**: a new choice to validate, not yet a fact.
- **Approved**: the user approved it or delegated that decision explicitly.

Keep artistic approval separate from pending technical verification: a decision can be approved while its technical or audiovisual check is pending, with the pending owner recorded separately. A missing verification owner does not demote an approved decision to proposed.

## Contents

Include only what the deliverable needs: intention, audience and defining idea; redesign boundary (preserve/reinterpret/unresolved); colours by role with exact values only when known or proposed; type roles and fallbacks; layout, spacing, density, surfaces, imagery; motion/camera limits; responsive, reduced-motion and format adaptations; asset sources and licensing; intentional exceptions and unresolved decisions. For video add framing, legibility/hold time and audio relationships.

## Sufficiency test

Sufficient when another agent could build the first artifact without asking: what surface it is, what is preserved, what must not be copied, which rules are binding, what would fail review.

## Style memory: provisional vs canonical

Working directions and iteration tokens are provisional and stay out of the canonical kit. When the user accepts a final piece **and asks for it to serve future work**, record an **approved example** with its scope (values, roles, composition, image/motion/audio, assets and rights, link to the real version); this is automatic with that acceptance, no extra ceremony.

A campaign example is not an identity norm. Promoting it to a general identity rule needs explicit authorization or delegation (the same acceptance can serve if the user asked for a brand change); otherwise it stays recorded with its scope and the canonical rules are unchanged. If the brand keeps an audiovisual system with one sheet per surface (`audiovisual-brand`), record the approved audiovisual example in that surface's references (`campaign-*` when it is not meant as a rule); promoting it to a rule or changing a closed surface goes through `audiovisual-brand`.

A newly authorized direction may break the canonical kit for one piece while the kit stays protected. Update the canonical only through explicit approval or delegation, keeping the previous version available through history.
