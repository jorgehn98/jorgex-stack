---
name: audiovisual-brand
description: "Define a brand's audiovisual style surface by surface: images, carousels, stories, reels and shorts, YouTube video, covers, editing, motion graphics, captions, music and voice. Use when the user wants to set up, redo or tidy their audiovisual brand or video and image style, settle or change how a type of piece looks or sounds, or stop pieces coming out all the same; also when a production skill meets a surface whose style is not closed. It does not produce pieces (production skills) or direct a one-off piece (visual-director)."
compatibility: "For agents with access to the brand's files. Image, video or voice generation, a video studio and grilling are optional: use what is available and ask before installing anything, spending credits, uploading or publishing."
metadata:
  version: "1.1.0-draft"
---

# Audiovisual Brand

Turn a brand's scattered or improvised audiovisual style into a closed, written system, one **surface** at a time, by testing real options with the user and recording what they choose. The result is a single brand folder where a production agent finds, for every type of piece, how it looks, sounds and moves, what is fixed and what varies, with approved examples. "Edit this video for YouTube and make its cover" should then come out right the first time.

Work case by case with real samples and write the rule after the user chooses, not a guide up front. A written guide nobody has seen applied gets corrected piece after piece; a sample the user picked does not.

## Boundaries

- **This skill defines and tests; it does not produce.** It makes samples to choose from, not pieces to publish: a sample does not trigger scripts, recordings or other teams' work, and you say which one you are making whenever it could be read either way. Producing pieces belongs to production skills, which read the sheets this skill writes. When a surface closes, update the production skill that covers it, or propose creating one if none exists: see [handoff](references/handoff.md).
- **Visual Director** is invoked only by the user. When a round needs genuinely distinct creative directions, suggest that the user invoke it; do not load it yourself. Its craft guidance (mixing, caption sync, motion, recomposing per format) stays there.
- **The general identity** (logo, palette, typefaces, verbal tone) already has an owner, such as `DESIGN.md` or a brand kit. Link to it and keep values there; if the audiovisual work changes it, update that owner, not a copy.
- **Brand taste stays with the brand.** This skill serves any brand. What one brand prefers or measured (a lettering style, who may appear, model names, prices, pixel values, drawing recipes) goes into its sheets or its production skill. Only what would help a different brand belongs here.
- **Permissions**: spending credits, installing tools, uploading, publishing, and cloning a voice or a likeness each need explicit permission. A connected account is not permission.

## Key ideas

- **Surface**: one type of piece with its own format and job (reel, YouTube cover, image carousel…). The brand's **surface map** lists every surface it uses or may use, with its state.
- **Sheet**: the written style of one surface, with exact values (px, hex, dB, font names, voice and reference ids), what is **fixed** and what **varies**, and links to approved and rejected examples.
- **States**: `not started`, `testing`, `closed`, `legacy`. Only a `closed` sheet is a rule for production. A sheet also carries `validated: no` until a real piece made from it is approved, and this skill sets `yes`; production follows a `no` sheet and reports what it lacked, without editing it. A sample made to choose the style is not a real piece, however well it is approved; say which of the two you are making.
- **Variation rule**: a closed style is not a template that yields identical pieces. Every sheet says what is fixed and what rotates between pieces; the shared rule and its log are in [foundations](references/foundations.md). Clone pieces with the same structure and the same audio are a failure of the system, not of production. Judge variety on structure as well as on images: different photos under the same title block are one composition.
- **Production tool and style per piece**: the surface map says how each kind of piece is produced, not only how it looks. A code-driven engine suits pieces that must match the brand exactly and repeat; a generative video model suits complex action, new characters or a cinematic camera, which code cannot reach at a reasonable cost (with the user's permission to spend, probe it on one short shot before committing to a model); a sober, web-like treatment suits corporate presentations. The brand's main style is the default, not the only one: the sheet says when another applies, the brief names the style, and two styles are not mixed in one piece unless the user asks.
- **Perception**: check what your model and tools can actually perceive. If you can listen to audio or watch video, do it. If you cannot, inspect frames, contact sheets and measurements, and ask the user explicitly to listen or watch on the target device. An unchecked modality is pending, never passed. Have a sample heard or watched before building more on it.

## Where everything lives

All audiovisual style lives in one folder inside the brand's own records (its marketing or brand folder, vault or repository), next to the general identity it links to:

```text
audiovisual/
  README.md        surface map: each surface with state, sheet, production template and
                   production skill; the framing (scope, decision mode, budget); where the
                   production kit lives
  foundations.md   what every surface inherits: visual, video grammar, recording, sound,
                   variation rule
  surfaces/        one sheet per surface
  references/      foundations/ and one folder per surface: approved-* and rejected-*
                   examples, each with a line on why (campaign-* for one-off examples
                   that are not a rule)
  decisions.md     log of choices: date, surface, option, the user's words, what changed
  logs/            rotation, music used, spend per batch
  legacy/          everything retired, mirroring its original path, with a README table
```

- Use the user's language for folder and file names if the brand's records use it; the names above are roles. If the brand already has an equivalent convention (`archive/` instead of `legacy/`, for example), ask once and follow it.
- **Test rounds** go in the brand's work or scratch area, one folder per surface and round (`<work>/audiovisual/<surface>/round-N/`, or `<work>/audiovisual/foundations/round-N/` for phases 2 to 4, with originals, a contact sheet and notes), never all in one folder. A studio that renders in its own workspace still lists each round's files there. Keep every round as it was and correct in a new folder, so versions can be compared, and say which files changed and that the rest are identical. When the surface closes, approved and useful rejected examples move to `references/<surface>/`. Tests are not brand material: propose clearing the rest then, saying what goes and how much it weighs, or leave it for the cleanup of phase 6. Before deleting anything, search for what still uses it: an approved piece can depend on a layer from a failed round.
- **Production assets and templates** (logos, fonts, music files, sprites, composition templates) live where production works, for example a video studio, and link to the sheet. A sheet copied into the studio drifts from the original; keep one home per datum.
- Approved style never lives only in `work/`, a task card, memory or the chat.

## Workflow

Phases have gates: do not start the next phase until the user has approved what the current one delivers; another agent's approval does not open a gate. Inside a phase, recommend and move on; the user says "go ahead" or stops what they dislike. An explicit choice is needed only to close a surface or pass a gate: waiting for one at every step makes the process slow.

### 0. Framing

Load the brand's existing rules (instructions, tone, who appears on camera, and what the skills that script or publish each channel already require) before proposing anything, and check each request against them, so the work does not drift into formats the brand never uses. Then settle, using `grilling` if it is available and the answers would change scope or risk:

- which brands are covered and who appears (the person, a spokesperson, a mascot, nobody);
- what each surface is for in this brand and whether it will really be used, so no round goes into pieces nobody will publish;
- how the person is shown (expression, framing, real footage, photo or AI image), since every later image depends on it;
- which types of piece are spoken, since scripts and samples are written differently for voice;
- scope: the whole surface map, including channels not used yet, or only some surfaces;
- decision mode and pace: recommend-and-advance with gates (default) or a choice at every round; working now in session or over days;
- budget and spend cap per batch, and who else uses the same accounts;
- paid dependencies allowed (software, licences, fonts);
- what happens to published and scheduled pieces made in the old style.

**Done when** the answers are written in the README's framing section and the user has seen them.

### 1. Discovery

Inventory what exists before generating anything:

- published content per channel and surface, and what the user likes or dislikes in each, piece by piece;
- the brand on disk: identity records, logos at their real sizes, fonts, palettes, characters, music already used, voices, templates, previous style notes, production skills and automations that produce content;
- the product or subject, when pieces show it: real interface texts and data, never invented;
- original sources behind published pieces (voice without music, raw footage, layered files), asked of whoever produced them before extracting anything from a final file;
- versions of the production tools and generation models, updated before the first round if the user agrees, on a copy and with a control piece measured before and after;
- external references the user admires, including the level of finish they aspire to.

Measure canonical assets (logo size, colours, grid) and fix them before any generation: an AI redraw drifts from the real logo and everything built on it has to be redone. Build the surface map from [surfaces](references/surfaces.md), marking each surface used, planned or not needed. When the user says an asset exists and you cannot find it, ask its exact name, account and project before concluding it is missing.

**Done when** the user confirms the map is complete and the order of work. Save the map, the liked references and what is being replaced (it will move to `legacy/` as each part closes).

### 2. Visual foundations

Fix what every surface inherits before building any component, so a rule arriving late does not force a rebuild: the Visual block of [foundations](references/foundations.md).

Ask style questions with images, not in the abstract. Generative tools are good for choosing a style; anything that needs exact measures, text or consistency is built deterministically (code, templates, a canonical reference), because generation does not respect sizes or identity across pieces. Decide here how recurring elements will be made: what has to animate, combine or repeat exactly is cheaper built in its final medium than converted later.

For a person, mascot or illustration that will become a reusable character, follow [characters](references/characters.md).

**Done when** the user approves the foundations on images and they are written with exact values.

### 3. Video grammar

On short samples (around 12 s) of the first video surface, without added music, voice-over or effects (recorded footage keeps its direct sound, so cuts can be judged), settle the Video grammar and Recording blocks of [foundations](references/foundations.md). Skip this phase and the next if the brand publishes no video.

**Done when** the user approves the sample watched on a phone.

### 4. Sound foundations

Add sound to the approved sample, so sound and image are judged separately: the Sound block of [foundations](references/foundations.md).

Re-check caption timing against the voice. Then propose the Variation rule block, now that all its dimensions exist (at the end of phase 2 if the brand has no video).

**Done when** the user has listened to and approved voices, musical character and mix on that sample, and has approved the Variation rule block.

### 5. Surface rounds

Close each surface on the map in the agreed order (user ideas that appear on the way go into the map without derailing the current surface), usually starting with the most frequent one (it fixes what is shared) and then its sibling surfaces. For each: confirm its job, its destination formats and the checks it must pass, start from references the user likes, run rounds (next section), review each round before showing it ("Reviewing a round"), and show several examples of the same system so the user sees the variation. What each sheet must decide is in [surfaces](references/surfaces.md).

If the user says a surface adds little or will not be produced, close it as a rule written from their words, without samples, and note in the sheet what its first real piece must settle.

When the first family closes, ask whether to validate it now with a real piece or to finish the map and consolidate first. Either way, every update says how many sheets are closed and how many validated: closed sheets that no real piece has tested are still guesses.

**Done when** the user chooses explicitly, no named defect stays open and the decision is closed (see "Closing a decision").

### 6. Consolidation

The rounds leave many tests behind, sheets written at different moments and reusable material scattered across round folders. Put it in order before real pieces depend on it. Start when the user says the surfaces are done, and keep this sequence, because each step needs the one before:

1. **Audit, read-only.** Compare the whole conversation, or its record, with what is written: every decision the user made has its entry with the right date and their words; no sheet contradicts another or keeps a superseded section; states and logs are current; every cited path exists. Inventory what was produced: approved finals, the code or templates that made them, references, and which round files they depend on. For each surface name the exact approved files, with their image, audio and code versions when a piece was assembled from several rounds, or say that it closed without a reference; a general "I like it" over many items approved none of them one by one, so list what still lacks its own yes. Check the approved assets as inputs too: edges and transparency, the characters real texts need, and that no working copy is linked to an original. Nothing is moved or deleted while the audit runs. With several agents, give each reader one scope and check their reports before acting on them. Then correct the sheets and the log.
2. **Review package.** One organised place where the user sees every closed style with its approved examples at their real proportions, and for a character every expression, pose and outfit, with finished and pending kept apart. A single page works well, with each rebuilt piece next to its approved reference. Use copies or links and leave the originals where they are. Fix what the user corrects here before cleaning.
3. **Cleanup.** Agree a keep-list with whoever owns the files: approved finals and their sources, references, and every round file an approved piece still reads. Paid or generated references and master files are sources, not tests. Ask whether the rest is archived or deleted, and delete only with the user's go-ahead. An archive that other paths still point to is still in use. End with a record of what was moved or deleted and a check that approved material still opens and every script still finds its inputs.
4. **Production kit.** Gather the approved reusable material (templates, drawing or composition code, lettering, sounds, backgrounds) in one organised place in the production tool, with an index, and record its path in the README. A folder is enough; a library or a small engine pays off when pieces are built in code ([handoff](references/handoff.md), "Production kit"). It comes after the cleanup so that it is built on final paths.
5. **Brief for whoever builds or produces next** (see [handoff](references/handoff.md)), when that is another agent or session: one self-contained file, written from the files as they are that day and not from memory, with the approved catalogue, the state of each surface (approved with its reference, closed without one, pending), who builds, who only uses the kit and which paths nobody touches, the paths of the sheets, the construction rules, known failures and open defects, the decisions with the user's words, and where the full conversation can be read.

**Done when** the user has gone through the review package, the work area holds only what the keep-list names, and the kit or its brief exists at the path the README records.

### 7. Validation with a real piece

Before calling the system ready, run one real piece per family through production using only the sheets and the production kit, with a list of open corrections checked at every version. Aim for one version and one correction: agree the script before anything is built, try the riskiest shot first, and have whoever makes the piece check the finished file against a list before anyone reviews it. Whatever the piece needed that the sheet did not say goes back into the sheet. If the user chose not to have a production skill, sheets stay `validated: no` and phase 8 says so.

**Done when** the piece is approved, the sheets and templates it used reflect it and say `validated: yes`. Sibling sheets the piece did not use stay `no` until a piece uses them.

### 8. Closing the system

Every surface is `closed` or has a written reason why not; production skills and automations point to the sheets; scheduled pieces in the old style were replaced (create and verify the new before cancelling the old); `legacy/` is complete; no document cites a path that no longer exists. Then list what this brand taught that would help a different one and propose it to whoever maintains this skill; what is only this brand's taste stays in its sheets.

## Test rounds

- **Options**: two per subject when exploring a style; three named directions for a surface (four when ordering a scale, from loudest to quietest); when adjusting, one variable per round at three or four levels; A/B or A/B/C for technical choices. Hold everything else identical so only the variable is judged.
- **Presentation**: a labelled contact sheet (1A, 1B…) plus the individual files, all with absolute paths; every image at its own aspect ratio, never stretched into equal cells; at phone size and at real size; next to what exists today; real approved content, with anything illustrative marked as such.
- **With each option**: objective checks (safe area, crop, contrast, legibility at thumbnail size, accents), a short pro and con, the cost (credits, hours, licences) and a cheaper alternative when there is one. End with one recommendation and one closed question, which does not block (see Workflow).
- **Ask well**: group questions, separate the blocking ones from those with a default and say until when a default can change. When a comment does not name the option, confirm which one before acting. Translate the user's adjectives ("expressive", "natural") into parameters and test them on one or two lines before a batch; if the tool has no such setting, say which parameter you used and that it is unconfirmed. Do not ask for what the files, the references or an earlier answer already settle. When the user brings images or files, ask what they are for: to look at, to build from or to use as they are. Confirm a word that may be a dictation slip instead of interpreting it.
- **Cost and dependencies**: check the real price before launching, warn before passing the cap and log spend per batch, checked against the account balance before and after. Do not regenerate a reference only to polish it once it has served its purpose. A permission covers the use it was given for. Count words and duration with a script from the final text before quoting a voice. Look at the actual file and licence before recommending a font, track or tool.

## Reviewing a round before the user sees it

A round reaches the user only when you would defend every option in it. Most wasted rounds come from showing a defect that was already visible, or from repeating a method that cannot work.

- **Prove the method on one case first.** One object, one pose, one slide or one line of voice, approved by the user, before the batch. Choose the hardest case: it is the one that breaks the method.
- **Look at what changed.** Open each file at full size, crop the zone that changed next to the approved reference at the same scale, then check phone size and the whole piece: parts that pass in crops may not fit together. A thumbnail proves legibility, not anatomy or finish. A metric (0 px changed, matching silhouette, loudness) proves only what it measures: check that it would have caught the visible defect. A comparison in which two versions cannot be told apart proves nothing; use a difference or outline view.
- **A defect you can name is not a minor detail.** If it touches what the round is about (the hands in a hands round, the headline on a cover), fix it first. Otherwise show the option as a draft, with the defect stated first. Keep named defects on a list checked at every version: a general "looks good" does not close them, and a sheet does not close on one.
- **Judge it by its name and by its job.** An expression that does not read as its emotion, or a cover that does not say its topic, fails even when it is clean.
- **Check the claim on the rendered file**, not in the producer's report: a correction, a camera move or a level exists only if it shows there. For video, compare first, middle and last frames, measure the export, and leave rhythm, sync and mix to whoever can watch and listen.
- **Change the method after two failures.** When the same defect comes back twice, stop adjusting parameters and judge the construction: go back to it, look for a good reference to trace or edit, or ask. Repairing a wrong base never converges. If a correction changes nothing visible, check whether the defect is in the approved base.
- **Own a bad verdict.** When the user rejects what you passed, say which check missed it and apply the new check to everything still open.
- **One version at a time before the user.** While a version waits for their verdict, do not send a newer one of the same piece. Once they approve it, stop: a stricter target of your own is no reason for another round.
- **One reviewer per piece, with the decisions in front.** Whoever reviews gets the approved brief and what was already decided; a new reviewer each round reopens what the last one settled. A review separates what blocks from what is optional, and new ideas wait for the next piece. Do not schedule rounds in advance.

When several agents work together, agree at the start who makes, who reviews, who spends and who speaks to the user. One of them presents each round and asks; the other reports to that one, so the user never gets the same question twice. No agent's go-ahead replaces the user's.

## Closing a decision

When the user confirms ("this is how I want carousels"), do all of this in the same turn, before anything else; decisions left in chat get lost:

1. Write or update the sheet (or the foundations section) with exact values (an approximate answer is recorded as a guide with its margin, and a value you propose is marked as yours), fixed versus varying, and its approved and rejected examples.
2. Move what it replaces to `legacy/` (a small change follows "Changes later" instead), mirroring the original path; add a row to `legacy/README.md` (item, date, reason, **replaced by**) and point the new sheet to it with `supersedes`. Before moving, find every reference to the old path (skills, automations, templates, documents) and update it.
3. Move the approved examples from the round folder to `references/<surface>/`.
4. Update the surface's state in the README and add the entry to `decisions.md` with the real date and the user's words; if you interpreted a non-literal answer, say the interpretation in the chat.
5. Update the production skill and template that cover the surface, or propose creating them ([handoff](references/handoff.md)).
6. Tell the user what changed, with paths.

The decision is closed only when all six are done. Legacy material is kept, not deleted.

## Changes later

A small change (a few values or sentences: a margin, a track, a phrase) edits only those lines in the sheet and template and is logged in `decisions.md` with the old and new value; nothing moves to `legacy/`. A change of style on one surface reopens a short round, retires the old sheet to `legacy/`, leaves the new one `validated: no` and checks sibling surfaces derived from it. A change to foundations (palette, type, character, voice) first lists every affected sheet, sets them `validated: no`, then validates one real piece per family. A correction the user repeats once becomes a rule in the sheet.

## Reporting

Every update says what is closed, what is not yet validated, what is in progress and what is waiting for the user, so the user never takes a pending choice for stalled work. Warn as soon as something waits on them, including approvals that expire. Read states from the sheets and the log, not from memory, and drop a question once it is answered. When work runs long, report at each milestone without being asked.