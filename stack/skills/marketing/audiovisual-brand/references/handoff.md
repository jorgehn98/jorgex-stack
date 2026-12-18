# Handoff to production

This skill writes the style; production skills make the pieces. Keep the two as separate steps even when one agent does both: define with this skill, then produce by reading the sheet.

## Production skills

1. **Find them.** Look for the skills, agent profiles and automations that produce images and video for this brand (an image production skill, a video production skill, a studio agent with its own generic skills, scheduled jobs that commission pieces).
2. **If one exists, update it when a surface closes.** It should point to `audiovisual/README.md` and to the sheets, and contain only procedure and paths: the steps in "What a production procedure covers" below. Copy no style values into it: a rule in two places drifts apart. Remove from it any style rule that the sheet now owns and leave a pointer instead.
3. **If none exists, propose creating one** for the surfaces just closed and let the user decide; do not write a production procedure into this skill or into the sheets.
4. **Automations** that commission or publish pieces (scheduled jobs, task cards) are paused while their surface is being redone and re-pointed to the new sheet when it closes. Tell their owner.

## Studio agents

A production studio may be shared by several brands and stay brand-agnostic: generic skills and tools, brand assets in a per-brand folder, and style read from the brand's sheet through the path in the brief. Respect that: the studio keeps templates and per-brand assets, and briefs carry the sheet path instead of pasting rules.

A brief for a piece names the surface and, when the brand has more than one style, the style, links its sheet, and brings what the sheet requires as input (footage, script or topic, title, voice or not), the delivery path and who checks it. Record who tells the studio when a rule changes, so the studio does not keep producing from a stale sheet.

## Production kit

The approved reusable material, gathered in one place by the consolidation phase. For most brands it is a folder with an index: templates, drawing or composition code, lettering, sounds, backgrounds and approved references, each by its role.

For any kit:

- Agree with the user what it must cover (every closed surface and format, and new pieces that are not copies of approved ones) and whether it is built whole or in stages.
- Keep any kit or library built earlier frozen until the consolidation phase: a kit built before the surfaces close fixes choices that are still moving.
- Write down what it is not for and the route those pieces take, for example generated video for complex action.
- Decisions taken while building it go back to the sheets, not only to working notes.
- Trust it only after a real piece.

When pieces are built in code and repeat elements, the kit becomes a library or a small engine:

- Start from a baseline: reproduce the code-built approved pieces identically before changing anything.
- It holds drawing tools and objects (lettering, materials, transitions, sounds), not finished layouts, shot orders or stories, which would bring back identical pieces.
- Fix a common canvas and scale before it grows. Each object offers variants of shape and material, not only of size and position, and the same input always gives the same frame.
- Check parity with the approved originals by running its control script, and test its checks with wrong deliveries on purpose: a check that passes an empty file protects nothing.

## What a production procedure covers

For example, for "edit this video for YouTube and make its cover":

1. Identify the surfaces: horizontal video and YouTube thumbnail.
2. Open `audiovisual/README.md` and check their state. If either is not `closed`, say so before producing and do not invent the style: offer to close it with this skill. If a sheet is `validated: no`, follow it and report what it lacked; once the piece is approved, the gaps are recorded and `validated: yes` is set with this skill, not by production.
3. Load `foundations.md`, both sheets, and their approved and rejected references (`campaign-*` examples are context, not rules).
4. Check the inputs each sheet requires and ask only for what is missing.
5. Use the template for each surface; AI only where the sheet allows it, from the canonical references.
6. Read the rotation log, choose what varies, and write the log afterwards.
7. Run each sheet's checklist and the export checks as a separate pass, by another reviewer when one is available: crop, platform specs, legibility, and that what is reported matches what was made.
8. Check sound and motion with whatever the model can perceive, and ask the user to listen or watch on a phone for what it cannot.
9. Deliver at the sheet's path and name, and report what is done, what is unverified and what waits on the user.

If production meets a decision the sheet does not cover, it goes back to this skill to be decided and recorded, not improvised in the piece.