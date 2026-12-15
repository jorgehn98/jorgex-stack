---
name: audiovisual-brand
description: "Define a brand's audiovisual style surface by surface: images, carousels, stories, reels and shorts, YouTube video, covers, editing, motion graphics, captions, music and voice. Use when the user wants to set up, redo or tidy their audiovisual brand or video and image style, settle or change how a type of piece looks or sounds, or stop pieces coming out all the same; also when a production skill meets a surface whose style is not closed. It does not produce pieces (production skills) or direct a one-off piece (visual-director)."
compatibility: "For agents with access to the brand's files. Image, video or voice generation, a video studio and grilling are optional: use what is available and ask before installing anything, spending credits, uploading or publishing."
metadata:
  version: "1.0.0-draft"
---

# Audiovisual Brand

Turn a brand's scattered or improvised audiovisual style into a closed, written system, one **surface** at a time, by testing real options with the user and recording what they choose. The result is a single brand folder where a production agent finds, for every type of piece, how it looks, sounds and moves, what is fixed and what varies, with approved examples. "Edit this video for YouTube and make its cover" should then come out right the first time.

Work case by case with real samples and write the rule after the user chooses, not a guide up front. A written guide nobody has seen applied gets corrected piece after piece; a sample the user picked does not.

## Boundaries

- **This skill defines and tests; it does not produce.** It makes samples to choose from, not pieces to publish. Producing pieces belongs to production skills, which read the sheets this skill writes. When a surface closes, update the production skill that covers it, or propose creating one if none exists: see [handoff](references/handoff.md).
- **Visual Director** is invoked only by the user. When a round needs genuinely distinct creative directions, suggest that the user invoke it; do not load it yourself. Its craft guidance (mixing, caption sync, motion, recomposing per format) stays there.
- **The general identity** (logo, palette, typefaces, verbal tone) already has an owner, such as `DESIGN.md` or a brand kit. Link to it and keep values there; if the audiovisual work changes it, update that owner, not a copy.
- **Permissions**: spending credits, installing tools, uploading, publishing, and cloning a voice or a likeness each need explicit permission. A connected account is not permission.

## Key ideas

- **Surface**: one type of piece with its own format and job (reel, YouTube cover, image carousel…). The brand's **surface map** lists every surface it uses or may use, with its state.
- **Sheet**: the written style of one surface, with exact values (px, hex, dB, font names, voice and reference ids), what is **fixed** and what **varies**, and links to approved and rejected examples.
- **States**: `not started`, `testing`, `closed`, `legacy`. Only a `closed` sheet is a rule for production. A sheet also says `validated: yes` once a real piece has been produced from it; until then production follows it and reports what it lacked.
- **Variation rule**: a closed style is not a template that yields identical pieces. Every sheet says what is fixed and what rotates between pieces; the shared rule and its log are in [foundations](references/foundations.md). Clone pieces with the same structure and the same audio are a failure of the system, not of production.
- **Close on the spot**: when the user confirms a choice, the old version moves to `legacy/` and the new one is written in that same turn (see "Closing a decision"). Decisions left in chat get lost.
- **Sample vs piece**: a style sample answers a style question and does not trigger scripts, recordings or other teams' work. Say which one you are making whenever it could be read either way.
- **Perception**: check what your model and tools can actually perceive. If you can listen to audio or watch video, do it. If you cannot, inspect frames, contact sheets and measurements, and ask the user explicitly to listen or watch on the target device. An unchecked modality is pending, never passed.

## Where everything lives

All audiovisual style lives in one folder inside the brand's own records (its marketing or brand folder, vault or repository), next to the general identity it links to:

```text
audiovisual/
  README.md        surface map: each surface with state, sheet, production template and
                   production skill; plus the framing (scope, decision mode, budget)
  foundations.md   what every surface inherits: visual, sound, video grammar, recording,
                   variation rule
  surfaces/        one sheet per surface
  references/      foundations/ and one folder per surface: approved-* and rejected-*
                   examples, each with a line on why
  decisions.md     log of choices: date, surface, option, the user's words, what changed
  logs/            rotation, music used, spend per batch
  legacy/          everything retired, mirroring its original path, with a README table
```

- Use the user's language for folder and file names if the brand's records use it; the names above are roles. If the brand already has an equivalent convention (`archive/` instead of `legacy/`, for example), ask once and follow it.
- **Test rounds** go in the brand's work or scratch area, one folder per surface and round (`<work>/audiovisual/<surface>/round-N/`, or `foundations/round-N/` for phases 2 to 4, with originals, a contact sheet and notes), never all in one folder. When the surface closes, approved and useful rejected examples move to `references/<surface>/` and the rest of its rounds is deleted: tests are not brand material.
- **Production assets and templates** (logos, fonts, music files, sprites, composition templates) live where production works, for example a video studio, and link to the sheet. A sheet copied into the studio drifts from the original; keep one home per datum.
- Approved style never lives only in `work/`, a task card, memory or the chat.

## Workflow

Phases have gates: do not start the next phase until the user has approved what the current one delivers. Inside a phase, recommend and move on; the user says "go ahead" or stops what they dislike. Waiting for a choice at every step makes the process slow.

### 0. Framing

Load the brand's existing rules (instructions, tone, who appears on camera) before proposing anything, and check each request against them, so the work does not drift into formats the brand never uses. Then settle, using `grilling` if it is available and the answers would change scope or risk:

- which brands are covered and who appears (the person, a spokesperson, a mascot, nobody);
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
- external references the user admires.

Measure canonical assets (logo size, colours, grid) and fix them before any generation: an AI redraw drifts from the real logo and everything built on it has to be redone. Build the surface map from [surfaces](references/surfaces.md), marking each surface used, planned or not needed.

**Done when** the user confirms the map is complete and the order of work. Save the map, the liked references and what is being replaced (it will move to `legacy/` as each part closes).

### 2. Visual foundations

Fix what every surface inherits before building any component, so a rule arriving late does not force a rebuild: main style and families, palette by role, typography by role tested with accents and capitals, grid and scale per format, logo use, characters or the person, how the product is shown, limits of tone, the variation rule. Detail and questions are in [foundations](references/foundations.md).

Ask style questions with images, not in the abstract. Generative tools are good for choosing a style; anything that needs exact measures, text or consistency is built deterministically (code, templates, a canonical reference), because generation does not respect sizes or identity across pieces.

**Done when** the user approves the foundations on images and they are written with exact values.

### 3. Video grammar

On short silent samples (around 12 s) of the first video surface, decide editing of recorded footage, motion graphics, captions, openings and closings, technical export per platform, and the short recording guidance. Detail in [foundations](references/foundations.md). Skip this phase and the next if the brand publishes no video.

**Done when** the user approves a silent sample watched on a phone.

### 4. Sound foundations

Add sound to the approved silent sample, so sound and image are judged separately. Decide whether each type of piece is spoken before writing for it, the voice (the user's own recording, a cloned voice with permission, or a catalogue AI voice) and its direction, the character of the music (emotion, not only tempo), mix levels, sound effects, music rotation and sources. Detail in [foundations](references/foundations.md).

**Done when** the user has listened to and approved voices, musical character and mix on that sample.

### 5. Surface rounds

Close each surface on the map in the agreed order (user ideas that appear on the way go into the map without derailing the current surface), usually starting with the most frequent one (it fixes what is shared) and then its sibling surfaces. For each: start from references the user likes, run rounds (next section), check objective criteria before showing, and show several examples of the same system so the user sees the variation. What each sheet must decide is in [surfaces](references/surfaces.md).

**Done when** the user chooses explicitly and the decision is closed (see "Closing a decision").

### 6. Validation with a real piece

Before calling the system ready, run one real piece per family through production using only the sheets, with a list of open corrections checked at every version. Whatever the piece needed that the sheet did not say goes back into the sheet, which then gets `validated: yes`.

**Done when** the piece is approved and the sheet and template reflect it.

### 7. Closing the system

Every surface is `closed` or has a written reason why not; production skills and automations point to the sheets; scheduled pieces in the old style were replaced (create and verify the new before cancelling the old); `legacy/` is complete; no document cites a path that no longer exists. Report what is closed, what is not yet validated and what still waits on the user.

## Test rounds

- **Options**: two per subject when exploring a style; three named directions for a surface (four when ordering a scale, from loudest to quietest); one variable at three or four levels when adjusting; A/B or A/B/C for technical choices. Change one variable per round.
- **Presentation**: a labelled contact sheet (1A, 1B…) plus the individual files, all with absolute paths; at phone size and at real size; next to what exists today; real approved content, with anything illustrative marked as such.
- **With each option**: objective checks (safe area, crop, contrast, legibility at thumbnail size, accents), a short pro and con, the cost (credits, hours, licences) and a cheaper alternative when there is one. End with one recommendation and one closed question. The question does not block: carry on with the recommendation unless the user stops it; an explicit choice is needed only to close a surface or pass a gate.
- **Ask well**: group questions, separate the blocking ones from those with a default and say until when a default can change. When a comment does not name the option, confirm which one before acting. Translate the user's adjectives ("expressive", "natural") into parameters and test them on one or two lines before a batch.
- **Cost and dependencies**: check the real price before launching, warn before passing the cap and log spend per batch. Look at the actual file and licence before recommending a font, track or tool.

## Closing a decision

When the user confirms ("this is how I want carousels"), do all of this in the same turn, before anything else:

1. Write or update the sheet (or the foundations section) with exact values, fixed versus varying, and its approved and rejected examples.
2. Move what it replaces to `legacy/`, mirroring the original path; add a row to `legacy/README.md` (item, date, reason, **replaced by**) and point the new sheet to it with `supersedes`. Before moving, find every reference to the old path (skills, automations, templates, documents) and update it.
3. Move the approved examples from the round folder to `references/<surface>/`.
4. Update the surface's state in the README and add the entry to `decisions.md` with the user's words; if you interpreted a non-literal answer, say the interpretation in the chat.
5. Update the production skill and template that cover the surface, or propose creating them ([handoff](references/handoff.md)).
6. Tell the user what changed, with paths.

The decision is closed only when all six are done. Legacy material is kept, not deleted, unless the user orders a specific deletion with the list in front of them.

## Changes later

A small change (one value, one margin, one track) goes into the sheet, the template and `decisions.md` at once. A change of style on one surface reopens a short round, retires the old sheet to `legacy/` and checks sibling surfaces derived from it. A change to foundations (palette, type, character, voice) first lists every affected sheet, then validates one real piece per family. A correction the user repeats once becomes a rule in the sheet. Review the rotation and music logs from time to time: they go stale.

## Reporting

Every update says what is closed, what is in progress and what is waiting for the user, so the user never takes a pending choice for stalled work. Warn as soon as something waits on them, including approvals that expire.