# Handoff to production

This skill writes the style; production skills make the pieces. Keep the two as separate steps even when one agent does both.

## Production skills

- **Find them**: the skills, agent profiles and automations that produce images and video for this brand.
- **When a surface closes, the production skill points to `audiovisual/README.md` and the sheet**, and holds only procedure and paths. Copy no style values into it, and replace any style rule the sheet now owns with a pointer.
- **If none exists, propose creating one** and let the user decide; do not write a production procedure into this skill or the sheets.
- **Automations** that commission or publish pieces are paused while their surface is redone and re-pointed when it closes. Tell their owner.
- **A studio that serves several brands** stays brand-agnostic and reads the style from the sheet named in the brief. The brief names the surface, links its sheet, and brings its inputs, delivery path and who checks it. Record who tells the studio when a rule changes.

## Production kit

The approved reusable material gathered in one place during consolidation: templates, composition code, lettering, sounds, backgrounds and approved references, each by its role, on final paths recorded in the README.

- **Template or kit.** The template of one surface is updated when that surface closes. A kit shared by several surfaces is built at consolidation, and one built earlier stays frozen until then, because it fixes choices that are still moving; meanwhile the sheet wins, and what the kit still has to change is noted beside its path in the README.
- Agree with the user what it covers, whether it is built whole or in stages, and which route the pieces it does not cover take.
- Decisions taken while building it go back to the sheets. Trust it only after a real piece.
- If it becomes a code library or engine, it holds tools and objects, not finished layouts, which would bring back identical pieces. First reproduce the approved pieces identically and record how each reference hash was computed; then test its checks with wrong deliveries on purpose, since a check that passes an empty file protects nothing.

**Auditing a kit that already exists**

- Follow links, not names: a shared engine or a regression baseline can live in a folder named like a test and be reached through symlinks or paths inside scripts. Resolve them before any rename, move or cleanup.
- Verify a regression claim by hashing the files, not by counting log lines.
- If a studio's build sheet is the only style record, split it surface by surface as each brand sheet is written. Decisions, fixed and varying values, references and who may appear go to the sheets; APIs, recipes, commands and measurements stay with the studio, linked. A measurement taken from a test is a reference until the user chooses it.

## When another session builds or continues

Write its brief last, from the files as they are after the cleanup, understood without the conversation: the state of each surface, what to read first, who builds and who only uses the kit, paths nobody touches, known failures and open defects, the user's binding decisions in their words, what is pending, what it may do before its plan is approved, and where the full conversation can be read. Name open decisions instead of choosing silently. Check every path, quote and count, and have the kit's owner read it for facts and a reader without context look for ambiguities.

The builder's summary is a claim, not evidence. Accepting an engine is read-only: confirm the commit, that protected folders and scheduled posts did not change, and re-run its checks; a check against a baseline the builder also wrote proves consistency, not truth. Say what nobody has heard, watched or tried on the real platform. An engine may pin the sheets by hash, ignoring `validated` and `updated`, but never living documents such as logs or the README, or the first ordinary edit blocks production. Switch consumers family by family, each after its own approved real piece, with a way back.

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
