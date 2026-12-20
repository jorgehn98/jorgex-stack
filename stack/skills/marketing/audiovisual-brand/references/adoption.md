# Adopting an existing style

The brand's audiovisual style was settled before this skill ran, piece by piece with real samples in earlier sessions, and now lives scattered across style notes, a studio's build sheet, a rotation log, production scripts and work notes. The skill still starts at framing; these steps rebuild the record the phases assume exists.

## 1. Read the record before writing anything

- Read the existing documents end to end and list, by path, where each part of the style is stated today. Note duplicate copies: the same value with two owners drifts.
- Recover the conversation where the decisions were made from wherever the runtime stores it (session history, chat rooms, a message database), which often outlives what the interface still shows. Ask the user which conversation it was if it is not obvious, and read all of it.
- Copy the user's messages verbatim to the work area (index, date, exact text), one heading per message, so the record survives deletion and every quote in `decisions.md` can be checked later. Leave out the agents' replies: the log quotes the user.

## 2. Rebuild `decisions.md` from that copy

- One entry per decision: date and time of the message (not of the audit), surface, the decision in one line, the user's words in quotes.
- Extract the quotes with a script, not by hand: slice each message between a start and an end anchor and stop on any missing anchor, so no quote is silently wrong. Collapse whitespace only and keep dictation slips as written. Print how many entries passed and which failed, and check the count before saving.
- Add an interpretation note, with the message index, to every non-literal reading (a dictation slip read as the obvious word, an answer taken as approval, an ambiguous reference), and say it in the chat too.
- A decision not found in the record stays marked as not found until the user confirms it; its absence is not proof it never happened.

## 3. Map each surface from the evidence

- The user's own words over a real piece close the surface with a reference. Without a sheet in this skill's format it is closed in the map but still `validated: no`; the sheet is written from the approved pieces and their notes.
- A piece an agent accepted without asking the user, and a modality the record does not show the user checking, stay pending however many related pieces were approved. Name them in the map row.
- Keep the brand's existing names for folders and states, even where this skill uses others.

## 4. Deliver phases 0 and 1 as a draft

- Write the README (framing, surface map, phases) marked as a draft, with a line at the top saying it changes no current rule until the user confirms it, and which existing documents govern meanwhile. Fill the framing only from the record and mark what you propose as proposed.
- Ask only the blocking questions, each with a default and until when it can change (who appears, spoken pieces, grouping into families, where the folder lives), and list the other pending choices separately with a recommendation. Say plainly that the style already decided is not redone.
- Move nothing before the user confirms the destination: not the existing style notes, not the delivery folders, not the studio's files.
- No placeholder sheets for surfaces never chosen: the map row says testing or not started, and what is missing.

## 5. Two read-only asks to the production side

In the same turn, with no spending and no edits:

1. An inventory of the kit as it is today, by role (engine, templates, tools, assets) and by resolved path, with the script that proves parity with each approved piece. The reply names the symlinks and the paths the scripts read, so a later cleanup does not remove a working part ([handoff](handoff.md), "Auditing a kit that already exists").
2. In the studio's own document, what is style and moves to the brand's sheets, and what is construction and stays, following [handoff](handoff.md), "Splitting a studio sheet that became the style authority". Ask which approved pieces depend on files in test folders a later cleanup would remove, and keep those as control originals in the kit.

Send each ask through the channel the studio already works from, such as a task card or a comment on the one it already opened for the same thing; check its open tasks first, so two tasks do not measure the same thing in parallel. State the scope (what to measure, with positive and boundary controls), what must not change, where the report goes and that nothing is spent. Verify the reply's claims on disk before recording them.

Report the state read from the documents, with paths, and claim no decision closed until its gate is met.