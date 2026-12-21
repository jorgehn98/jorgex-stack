# Handoff to production

This skill writes the style; production skills make the pieces. Keep the two as separate steps even when one agent does both: define with this skill, then produce by reading the sheet.

## Production skills

1. **Find them**: the skills, agent profiles and automations that produce images and video for this brand.
2. **If one exists, update it when a surface closes.** It points to `audiovisual/README.md` and the sheets and holds only procedure and paths ("What a production procedure covers"). Copy no style values into it: a rule in two places drifts apart. Replace any style rule the sheet now owns with a pointer.
3. **If none exists, propose creating one** and let the user decide; do not write a production procedure into this skill or the sheets.
4. **Automations** that commission or publish pieces are paused while their surface is redone and re-pointed to the new sheet when it closes. Tell their owner.

## Studio agents

A studio may serve several brands and stay brand-agnostic: generic skills and tools, per-brand assets, style read from the brand's sheet through the path in the brief. A brief names the surface, links its sheet, brings the inputs the sheet requires, the delivery path and who checks it. Record who tells the studio when a rule changes.

## Production kit

The approved reusable material, gathered in one place during consolidation: templates, composition code, lettering, sounds, backgrounds and approved references, each by its role.

- Agree with the user what it must cover and whether it is built whole or in stages. Write down what it is not for and the route those pieces take.
- Keep any kit built earlier frozen until consolidation: a kit built before the surfaces close fixes choices that are still moving.
- Decisions taken while building it go back to the sheets. Trust it only after a real piece.

When pieces are built in code and repeat elements, the kit becomes a library or a small engine:

- Start from a baseline: reproduce the approved code-built pieces identically before changing anything, and record how each reference hash was computed so it can be recomputed.
- It holds tools and objects, not finished layouts or stories, which would bring back identical pieces. Fix a common canvas and scale; the same input always gives the same frame.
- Test its checks with wrong deliveries on purpose (a check that passes an empty file protects nothing), and make sure the regression set contains an input that exercises the code that changed.

### Auditing a kit that already exists

- Follow links, not names. A shared engine or a regression baseline can live in a folder named like a test and be reached through symlinks or paths inside scripts. Resolve them before any rename, move or cleanup.
- Verify a regression claim on disk by hashing the files, not by counting log lines.
- If a studio's build sheet has become the only style record, split it surface by surface as each brand sheet is written (until then it is the only record): decisions, fixed and varying values, references and who may appear go to the brand's sheets; APIs, recipes, commands and measurements stay with the studio, linked from the sheet. A user's choice inside a technical file is a decision; a measurement taken from a test is a reference until the user chooses it.

## When another session builds the engine

If the user has the engine built by a session of their own, the kit step becomes a handoff:

- Freeze the kit and ask its owner for a read-only inventory: code and dependencies by resolved path, which approved pieces it still regenerates and how that is measured.
- If the user has a previous engine, read it and the prompt that commissioned it: they show what the user values and how the prompt was built.
- Write the prompt last, from the files as they are after the cleanup, understood without the conversation: what is asked, what to read first, the approved catalogue, the user's binding decisions in their words, what is different for this brand, what is pending or not confirmed, what the builder may do before its plan is approved, and a one-page plan as first deliverable. Name open decisions (surfaces without a kit, link or copy assets) instead of choosing silently.
- Say which brand files the engine may pin (record their hash and fail when they change). Normative sheets may be pinned, ignoring tracking keys such as `validated` and `updated`; living documents (logs, README, working notes) are provenance only, never pass or fail. Otherwise the first ordinary edit of a record blocks production or breaks parity.
- Check every path, quote and count in the prompt with a script, then have the kit's owner read it for technical facts and a context-free agent read it cold for ambiguities, before delivering it.

## Accepting an engine another session built

The builder's summary is a claim, not evidence. Read-only:

- Fix the state: commit, clean tree, the kit's hashes, and that protected trees and scheduled posts did not change.
- Re-run its checks, then check what they stand on: a check against a baseline the builder also wrote proves consistency, not truth.
- Read each headline number as a sentence and say what it measures. Say what nobody has heard, watched or tried on the real platform, and that sample pieces are not for publication.
- Switch consumers family by family, each after its own approved real piece; activating a route is not validating a sheet. Keep a way back for what version control does not cover (wrapper scripts, links, scheduled jobs).

## What a production procedure covers

For example, for "edit this video for YouTube and make its cover":

1. Identify the surfaces: horizontal video and YouTube thumbnail.
2. Check their state in `audiovisual/README.md`. If either is not `closed`, say so before producing and offer to close it with this skill. If a sheet is `validated: no`, follow it and report what it lacked.
3. Load `foundations.md`, both sheets and their approved and rejected references.
4. Check the inputs each sheet requires and ask only for what is missing.
5. Use the template for each surface; AI only where the sheet allows it, from the canonical references.
6. Read the rotation log, choose what varies, and write the log afterwards.
7. Run each sheet's checklist and the export checks as a separate pass, by another reviewer when one is available.
8. Check sound and motion with whatever the model can perceive, and ask the user to listen or watch on a phone for the rest.
9. Deliver at the sheet's path and name, and report what is done, what is unverified and what waits on the user.

If production meets a decision the sheet does not cover, it goes back to this skill to be decided and recorded, not improvised in the piece.