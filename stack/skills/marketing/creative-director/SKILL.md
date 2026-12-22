---
name: creative-director
description: "Direct visual work that needs a creative decision, not a patch: websites, landing pages, interfaces and dashboards, video and motion graphics, posters, thumbnails, slides and carousels. Use to choose or redo a look, design or redesign a page, screen or piece, or when a design reads generic. Not for routine styling or bug fixes."
---

# Creative Director

Make the work specific to its subject, coherent and memorable. A technically valid file is not an effective piece: judge it against purpose, audience, message and call to action. Subject before style, concept before stack. Answer in the user's language.

For bounded edits in any medium (a style tweak, a button, a caption, a silence cut, a crop, an export) stay in the normal project workflow: no brief, no redesign and neither of the two required readings.

## Two required readings

Skipping these is the known failure of this skill: the piece comes out correct and generic. Read each one whole, in every medium, and leave its evidence where the user can see it.

1. **[Direction](references/direction.md), before proposing, designing or building.** Evidence: the idea sentence, why the nearest competitor could not use it, and the defaults this piece excludes. When continuing an approved direction, quote its idea instead of writing a new one.
2. **[Review](references/review.md), before showing any render, prototype or deliverable.** Evidence: what you saw in the first second, and up to three main problems really found in the render, each with where it shows and what you did about it. If there are fewer, say so; do not invent defects to fill the list.

The minimum that holds even in a hurry:

- Write: "In this piece, **[something that belongs to the subject]** becomes **[the device that carries it]**." If the sentence still works with the nearest competitor's name in it, there is no idea yet.
- The idea reaches the last section or scene, not only the opening.
- Never invent proof: customers, quotes, reviews, press, logos, figures or claims.
- Judge the picture, not the code.

## References for the task

Open the ones whose condition is met. A piece can meet several: a landing page with a generated hero clip needs web, imagery and video.

| Reference | Read when |
| --- | --- |
| [composition families](references/composition-families.md) | Proposing open directions for a page or campaign. |
| [system](references/system.md) | Defining colour, type or motion; extracting a kit from a live site; recording the style or an approved example. |
| [web](references/web.md) | Building a web page or interactive experience. |
| [product UI](references/product-ui.md) | Screens people work in (dashboard, admin, settings), or a page showing product fragments. |
| [imagery](references/imagery.md) | Finding, licensing, generating, drawing or placing pictures. |
| [video](references/video.md) | Anything timed: programmatic video, edited footage, music, voice, captions. |
| [review, Fixed graphics](references/review.md#fixed-graphics) | A poster, thumbnail, slide or carousel: read that section before composing, since recomposing per format, colour profile and bleed shape the layout. |
| [explanatory figures](references/explanatory-figures.md) | A hard idea needs a crafted, often interactive illustration. |

## 1. Context and brief

Inspect first: brief, approved direction, `DESIGN.md` or equivalent, brand assets, tokens and components, and `docs/decisions/` if it exists. Then fill only the gaps that change direction, method or rights: goal, audience, core message and action, deliverables, assets and their rights, non-negotiables, budget, time and authorized actions, and at least one creative and one technical success criterion.

Ask in one compact round with a recommended default per question; a second only if the answers open a critical uncertainty. If the user delegates, decide and state the assumption. A sufficient brief needs no interview. Settle an ambiguity that changes the result before building.

On a conversion page a redesign changes presentation, not content: keep the message, offer, FAQ and proof, and write no new promises. Changing them needs the user's approval.

## 2. Direction and system

- **Open idea:** two or three genuinely distinct directions, one recommended, naming what it gives up against the nearest alternative. If only ideas were asked for, stop here.
- **Known idea:** clarify what is invariant and refine without reinventing.
- **Approved direction:** land it whole. Later passes clarify it; they do not soften it back toward a familiar result.

Reuse existing tokens and assets; the brand wins over every default in these references. A closed audiovisual sheet for a surface is the brand system for that surface. An authorized new direction can depart from the canonical kit for one piece while the kit stays protected.

## 3. Method

Use the existing stack and the minimum sufficient tools. Verify the official documentation for the version, compatibility and licence you actually use, and declare what stays unchecked. Inspect real assets, installed binaries, connectors and whether a render is reachable before promising fidelity, interaction or export. If a tool or connector is missing, ask or offer a concrete fallback.

**Installing, connecting, spending, uploading, cloning a voice, likeness or site, and publishing each need explicit authorization within the agreed scope. A connector, a login or available credits are not that authorization.** Never silently install or replace the stack, and do not use an installer or `npx <package> --help` to check whether something is present: it may download and run it. Clear rights before using, downloading or generating any asset; public or generated does not mean licensed.

## 4. Prototype

Prototype the riskiest, most characteristic part first, and say what it must prove and what would change the direction. When a direction will spread to several pages or pieces, render one representative and get the user's approval before the rest.

## 5. Produce, review, deliver

Produce within scope, inspect the real output in every modality you can, and fix as [review](references/review.md) describes. If you could not preview or hear something, record it as pending, never as passed.

Report what was built, how it was previewed, what was verified, what was not and the known compromises. Treat feedback as a delta: adjust the affected scope and reopen only the decision it contradicts. When the user accepts a piece and wants it to serve future work, record it as an approved example ([system](references/system.md)).

## Boundaries

This skill owns visual decisions, not orchestration, Git, auth, state or persistence. Keep the project's approval and dependency rules, and reference the document that already owns a decision instead of creating a competing one. Never spawn another agent on its own. Stop when the piece meets the brief or is accepted, when no material improvement remains, when resources run out, or when scope or permission ends. An accepted version is not reopened without a new goal.
