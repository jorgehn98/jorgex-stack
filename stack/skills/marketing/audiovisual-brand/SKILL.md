---
name: audiovisual-brand
description: "Define a brand's audiovisual style surface by surface: images, carousels, stories, reels and shorts, YouTube video, covers, editing, motion graphics, captions, music and voice. Use when the user wants to set up, redo or tidy their audiovisual brand or video and image style, settle or change how a type of piece looks or sounds, or stop pieces coming out all the same; also when a production skill meets a surface whose style is not closed. It does not produce pieces (production skills) or direct a one-off piece (creative-director)."
compatibility: "For agents with access to the brand's files. Image, video or voice generation, a video studio and grilling are optional: use what is available and ask before installing anything, spending credits, uploading or publishing."
metadata:
  version: "1.2.0-draft"
---

# Audiovisual Brand

Turn a brand's scattered or improvised audiovisual style into a written system, one **surface** at a time, by testing real options with the user and recording what they choose. The result is one brand folder where a production agent finds, for every type of piece, how it looks, sounds and moves, what is fixed and what varies, with approved examples.

Work from real samples and write the rule after the user chooses: a guide nobody has seen applied gets corrected piece after piece; a sample the user picked does not.

## Boundaries

- **This skill defines and tests; it does not produce.** Samples are for choosing, not for publishing; say which one you are making whenever it could be read either way. Production skills make the pieces from the sheets this skill writes: see [handoff](references/handoff.md).
- **Creative Director** (`creative-director`) handles one-off creative directions. When a round needs genuinely distinct directions, use it; this skill still owns the surface rules.
- **The general identity** (logo, palette, typefaces, verbal tone) has its own owner, such as `DESIGN.md` or a brand kit. Link to it; if the audiovisual work changes it, update that owner, not a copy.
- **Brand taste stays with the brand.** What one brand prefers or measured goes into its sheets or its production skill. Do not edit this skill while you work: write what the work taught about the process in `audiovisual/lessons.md` and propose it at the close (phase 8). A skill edited mid-run turns one brand's details into every brand's rules.
- **Permissions**: spending credits, installing tools, uploading, publishing, and cloning a voice or a likeness each need explicit permission. A connected account is not permission.

## Key ideas

- **Surface**: one type of piece with its own format and job (reel, YouTube cover, image carousel…). The brand's **surface map** lists every surface it uses or may use, with its state.
- **Sheet**: the written style of one surface, with exact values (px, hex, dB, font names, voice and reference ids), what is **fixed** and what **varies**, and links to approved and rejected examples.
- **States**: `not started`, `testing`, `closed`, `legacy`. Only a `closed` sheet is a rule for production. A sheet also carries `validated: no` until a real piece made from it is approved; this skill sets `yes`. Production follows a `no` sheet and reports what it lacked, without editing it.
- **Variation rule**: a closed style is not a template that yields identical pieces. Every sheet says what is fixed and what rotates; the shared rule is in [foundations](references/foundations.md). Clone pieces are a failure of the system, not of production.
- **Production route**: a sheet says how its pieces are made, not only how they look: code or templates when a piece must match the brand exactly and repeat, a generative model for what code cannot reach at a reasonable cost.
- **Perception**: check what your model and tools can actually perceive. If you cannot listen or watch, inspect frames and measurements and ask the user to listen or watch on the target device. An unchecked modality is pending, never passed.

## Where everything lives

All audiovisual style lives in one folder inside the brand's own records, next to the general identity it links to:

```text
audiovisual/
  README.md        surface map (state, sheet, template, production skill per surface),
                   framing, where the production kit lives
  foundations.md   what every surface inherits: visual, video grammar, recording, sound,
                   variation rule
  surfaces/        one sheet per surface
  references/      foundations/ and one folder per surface: approved-* and rejected-* examples, each with
                   a line on why (campaign-* for one-off examples that are not a rule)
  decisions.md     log of choices: date, surface, option, the user's words, what changed
  logs/            rotation, music used, spend per batch
  lessons.md       what the work taught about the process, proposed at the close
  legacy/          everything retired, mirroring its original path, with a README table
```

- The names above are roles: use the user's language and any equivalent convention the brand already has (ask once).
- **Test rounds** go in the brand's work area, one folder per surface and round, and one for foundations (`<work>/audiovisual/<surface>/round-N/`, with originals, a contact sheet and notes). Keep each round as it was and correct in a new one, so versions can be compared. When a surface closes, approved and useful rejected examples move to `references/<surface>/`; the rest waits for the cleanup of phase 6.
- **Production assets and templates** live where production works and link to the sheet. Keep one home per datum: a sheet copied into the studio drifts from the original.
- Approved style never lives only in work notes, a task card, memory or the chat.

## Workflow

Phases have gates: do not start the next phase until the user has approved what the current one delivers; another agent's approval does not open a gate. Inside a phase, recommend and move on; an explicit choice is needed only to close a surface or pass a gate.

**When the brand already has a style settled outside this skill**, rebuild the decisions record first and bring phases 0 and 1 as a draft: [adoption](references/adoption.md).

### 0. Framing

Load the brand's existing rules (instructions, tone, who appears, what the skills that script or publish each channel require) before proposing anything. Then settle, using `grilling` if it is available and the answers would change scope or risk:

- who appears (the person, a spokesperson, a mascot, nobody) and how the person is shown;
- which types of piece are spoken;
- scope: the whole surface map or only some surfaces;
- decision mode and pace: recommend-and-advance with gates (default) or a choice at every round;
- budget, spend cap per batch and paid dependencies allowed;
- what happens to published and scheduled pieces made in the old style.

**Done when** the answers are written in the README's framing section and the user has seen them.

### 1. Discovery

Inventory what exists before generating anything: published content per surface and what the user likes or dislikes in it; the brand on disk (identity, logos at real size, fonts, characters, music, voices, templates, style notes, production skills and automations); the product or subject the pieces show, from real texts and data; original sources behind published pieces, asked of whoever produced them; versions of the production tools and models; external references the user admires.

Measure canonical assets (logo, colours, grid) before any generation: an AI redraw drifts from the real logo and everything built on it has to be redone. Build the surface map from [surfaces](references/surfaces.md), marking each surface used, planned or not needed. When the user says an asset exists and you cannot find it, ask its exact name and location before concluding it is missing.

**Done when** the user confirms the map and the order of work.

### 2. Visual foundations

Fix what every surface inherits before building any component: the Visual block of [foundations](references/foundations.md). Ask style questions with images, not in the abstract. Generative tools are good for choosing a style; anything that needs exact measures, text or consistency is built deterministically (code, templates, a canonical reference). Decide here how recurring elements will be made: what has to animate, combine or repeat is cheaper built in its final medium. For a reusable character, follow [characters](references/characters.md): this phase closes its treatment and base; expressions, speech and poses continue as its own line in the map.

**Done when** the user approves the foundations on images and they are written with exact values.

### 3. Video grammar

On short samples of the first video surface, without added music or effects, settle the Video grammar and Recording blocks of [foundations](references/foundations.md). Skip this phase and the next if the brand publishes no video.

**Done when** the user approves the sample watched on a phone.

### 4. Sound foundations

Add sound to the approved sample, so sound and image are judged separately: the Sound block of [foundations](references/foundations.md). Re-check caption timing against the voice. Then propose the Variation rule block (at the end of phase 2 if the brand has no video).

**Done when** the user has listened to and approved voices, musical character and mix, and has approved the Variation rule.

### 5. Surface rounds

Close each surface on the map in the agreed order, usually the most frequent first, then its siblings. For each: confirm its job, formats and checks, start from references the user likes, run rounds, review each before showing it, and show several examples of the same system so the user sees the variation. What each sheet must decide is in [surfaces](references/surfaces.md). A surface the user says adds little closes as a rule written from their words, noting what its first real piece must settle.

**Done when** the user chooses explicitly, no named defect stays open and the decision is closed (see "Closing a decision").

### 6. Consolidation

The rounds leave tests behind, sheets written at different moments and reusable material scattered across rounds. Put it in order before real pieces depend on it, in this sequence:

1. **Audit, read-only.** Every decision has its entry with the right date and the user's words; no sheet contradicts another or keeps a superseded section; states are current; every cited path exists. Inventory the approved finals and what they depend on, following links and the paths scripts read, not folder names. A piece only an agent accepted, or many pieces covered by one general "I like it", are not approved one by one: list what still lacks its own yes.
2. **Review package.** One place, usually a single page, where the user sees every closed style with its approved examples at real proportions, finished and pending apart. Fix what the user corrects before cleaning.
3. **Cleanup.** Agree a keep-list with whoever owns the files; paid or generated masters are sources, not tests. Set aside, check that approved material still opens and every script finds its inputs, then delete with the user's go-ahead. Record what moved or was deleted and the space freed.
4. **Production kit.** Gather the approved reusable material in one place in the production tool, on final paths, and record its path in the README ([handoff](references/handoff.md)).
5. **Brief for whoever produces or builds next**, when that is another agent or session: one self-contained file written from the files as they are that day: the state of each surface, who builds and who only uses the kit, paths nobody touches, known failures and open defects, the decisions in the user's words, and where the full conversation can be read ([handoff](references/handoff.md)).

How to run steps 1 to 3 is in [consolidation](references/consolidation.md).

**Done when** the user has gone through the review package, the work area holds only what the keep-list names, and the kit or its brief exists at the path the README records.

### 7. Validation with a real piece

Before calling the system ready, produce one real piece per family using only the sheets and the kit when it exists. Whatever the piece needed that the sheet did not say goes back into the sheet.

- **Pieces made before the sheet existed do not validate it.** They are approved references and regression controls.
- **The executor starts from a clean context**: the brief, the sheets, their approved references and the kit, without memory, history or instructions from earlier productions. A subagent or scheduled job of the producer usually inherits all three, and a runner that reads instruction files from parent folders picks up the studio's own; a fresh session or profile in a neutral folder is enough. Sandboxes and leak tests are optional, worth it only when a leak would be costly and hard to see.
- **Ask for the gaps first.** Before building, the executor returns what the sheets lacked, contradicted or left open, with a source for each decision; it does not edit the sheets. Agree beforehand what blocks: a content gap (it would have to invent a fact or decide from memory, or two sources contradict) is decided with the user through this skill; an environment gap (a tool or access blocks running) is the producer's; anything resolved by citing a source is noted for the edit after the piece. When a sheet and the kit disagree, the sheet wins and the kit changes.
- **If you run a rehearsal first**, it and the real piece use the same version of the sheets and the kit.
- **Steps that need a paid account or a person** (voice, photography, footage) are fed in as finished files; say which steps stay outside the test.
- **Only the sheets the piece used** move to `validated: yes`, and only with the user's approval of the piece.

**Done when** the piece is approved, the executor's decisions each cite a sheet, kit file or approved reference and you checked those citations, and the sheets it used reflect what it needed and say `validated: yes`.

### 8. Closing the system

Every surface is `closed` or has a written reason why not; production skills and automations point to the sheets; scheduled pieces in the old style were replaced (verify the new before cancelling the old); `legacy/` is complete; no document cites a path that no longer exists. Then turn the brand's lessons notes into a short list of what would help a different brand and propose it to the user, who decides whether it reaches whoever maintains this skill.

## Test rounds

- **Options**: two per subject when exploring; three named directions for a surface; when adjusting, one variable per round at three or four levels. Hold everything else identical so only the variable is judged.
- **Presentation**: a labelled contact sheet plus the individual files, with absolute paths; every image at its own aspect ratio; at phone size and real size; next to what exists today; real content, with anything illustrative marked as such.
- **With each option**: objective checks (safe area, crop, contrast, legibility at thumbnail size), a short pro and con, the cost and a cheaper alternative when there is one. End with one recommendation and one closed question.
- **Ask well**: group questions and separate those that block from those with a default. Give every question and option in one message a label used nowhere else in it (A1, B2), so a short answer such as "1" cannot point at two lists. When a comment does not name the option, confirm which one before acting. Translate the user's adjectives into parameters and test them on one line before a batch. Do not ask for what the files or an earlier answer already settle.
- **Cost**: check the real price before launching, warn before passing the cap and log spend per batch.

## Reviewing a round before the user sees it

A round reaches the user only when you would defend every option in it.

- **Prove the method on the hardest case first**, before the batch.
- **Look at what changed**: each file at full size beside the approved reference, then at phone size and as a whole piece. A metric proves only what it measures; check that it would have caught the visible defect.
- **A named defect is not a minor detail.** If it touches what the round is about, fix it first; otherwise show the option as a draft with the defect stated first. Keep named defects on a list checked at every version.
- **Judge it by its name and by its job**: an expression that does not read as its emotion, or a cover that does not say its topic, fails even when clean.
- **Check claims on the rendered file**, not in the producer's report, and recompute every figure, quote and path you write to the user. Mark a rule you propose as yours.
- **A rule an approved piece breaks is recorded, not fixed**: report it for the consolidation audit.
- **Change the method after two failures** of the same defect: judge the construction instead of adjusting parameters.
- **One version at a time before the user**, and stop once it is approved.

When several agents work together, agree at the start who makes, who reviews, who spends and who speaks to the user; one presents each round and asks, so the user never gets the same question twice.

## Closing a decision

When the user confirms, do all of this in the same turn; decisions left in chat get lost:

1. Write or update the sheet with exact values (a value you propose is marked as yours), fixed versus varying, and its approved and rejected examples.
2. Move what it replaces to `legacy/` (a small change follows "Changes later" instead), mirroring the original path, with a row in `legacy/README.md` (item, date, reason, replaced by); first update every reference to the old path.
3. Move the approved examples from the round folder to `references/<surface>/`.
4. Update the surface's state in the README and add the entry to `decisions.md` with the date and the user's words; say in the chat any interpretation of a non-literal answer.
5. Update the production skill and template that cover the surface, or propose creating them ([handoff](references/handoff.md)).
6. Tell the user what changed, with paths.

## Changes later

A small change (a margin, a track, a phrase) edits only those lines and is logged in `decisions.md` with the old and new value; nothing moves to `legacy/`. A change of style on one surface reopens a short round, retires the old sheet to `legacy/` and leaves the new one `validated: no`. A change to foundations lists every affected sheet, sets them `validated: no` and validates one real piece per family. A correction the user repeats once becomes a rule in the sheet.

## Reporting

Every update says what is closed, what is not yet validated, what is in progress and what waits on the user. Read states from the sheets and the log, not from memory. When the user asks what is left, answer with a short numbered list: first what blocks the next phase, each with a recommendation and a default, then the choices already waiting, then anything dated.

Say what keeps running without you (a scheduled job, a task another agent is working) and what waits for the next message, including any piece set to publish before the user has checked it: when, which file and how to stop it. Silence does not approve what nobody has seen or heard. An agent that only acts when written to never says it is "continuing" with something: it does the work in the turn or hands it to something that runs.