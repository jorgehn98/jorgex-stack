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

### Auditing a kit that already exists

- **Follow links, not names.** A shared engine can live in a folder named like a test (`*-test`, `*-v1`) and reach the surfaces through relative symlinks (`assets/engine.js -> ../../<other-composition>/assets/engine.js`). Resolve every symlink under the production folders (`readlink -f`, `Path.resolve()`) and map which surface points into which composition before proposing a rename, move or cleanup: renaming the "test" folder silently breaks every linked surface. Rename once, in consolidation, together with every consumer and its regression.
- **Control baselines count as kit inputs even under output trees.** A parity script reads its reference files from the delivery or renders tree (`renders/.../tests/<date>-<series>/`). Before moving or deleting anything under such a folder, grep the regression scripts, skills and scheduled jobs for the exact path; copy those baselines into the kit's control originals, repoint the scripts and prove byte parity before the originals move. A scratch folder with a test-like name can also be read by a scheduler.
- **Re-read a regression claim against disk, read-only.** A log saying "N identical" is verified by hashing the surviving files against the published originals (sha256 for byte identity, or the pixel digest recorded in a CSV when the log stores only that) and checking that the baseline folders it names still exist. Counting log lines is not verification; when only a pixel digest matches, call it pixel-identical, not byte-identical. A hash over a file manifest depends on how its lines were sorted, and sorting depends on the locale: record the exact command and `LC_ALL` next to every reference hash, and when one does not reproduce, rerun it under that locale before suspecting the files.
- **Make sure the corpus exercises the changed branch.** Before a pass means the change is covered, grep the regression specs for an input that triggers the changed code path (for example the punctuation or accent the new layout code treats). If no historical spec contains it, the pass proves no regression but not that the new path works: name the gap and add a boundary case to the kit's controls.

### Splitting a studio sheet that became the style authority

A studio that has long produced for a brand often keeps one build sheet (sprites, palette, interface texts, fonts, measurements, history) acting as the only style record. Split it; never move it whole into the brand or leave it as the authority.

- The brand sheet (per surface or in foundations) takes the decisions, the fixed and varying values, the approved and rejected references, and who may appear. The studio keeps the build notes: APIs, coordinates, generation recipes, commands, measurements, comparisons and history, linked from the sheet.
- A user's instruction or choice is a decision even when it sits inside a technical file (voices and cast chosen, one delivery style always, banned colours): migrate it. Measurements, loudness targets, BPM, match ratios and character judged from a test are references or a proposal, not a preference, until the user chooses them.
- The general identity (palette, logo, typefaces) stays linked to its owner (`DESIGN.md`, brand kit); do not restate it in foundations. If two files claim style authority (the studio rules README and the build sheet), split both or one keeps overriding the other.
- Freeze the build sheet and the kit until consolidation, and split surface by surface as each brand sheet is written; until then the old text is the only record.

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