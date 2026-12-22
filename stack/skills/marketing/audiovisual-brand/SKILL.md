---
name: audiovisual-brand
description: "Define how a brand's images, carousels, stories, reels, videos, covers, captions, music and voice look and sound. Use to set up, redo or tidy that style, settle one type of piece, or stop pieces coming out identical. It does not produce the final pieces."
---

# Audiovisual Brand

Help a person or brand settle how its pieces look, sound and move, and write it down so that anyone, or any agent, can make the next one without guessing.

Work one **surface** at a time: a type of piece with its own format and job, such as a reel, a video cover or a carousel. Let the user choose from real samples and write the rule afterwards; a rule nobody has seen applied gets corrected piece after piece.

## What it covers

- **It defines style; it does not produce finished pieces.** Samples are for choosing, not for publishing: say so when you show them.
- **The general identity** (logo, palette, typefaces, tone of voice) belongs to whatever already defines it, such as a brand guide or `DESIGN.md`. Link to it instead of copying it, and change it there if this work requires it.
- **Existing conventions win.** If the brand already has style files, names or folders, use them. Do not reorganize or reopen what the user has already settled.
- **Permission**: spending credits, installing tools, uploading, publishing, and cloning a voice or a likeness each need explicit permission. A connected account is not permission.

## 1. Understand the brand

Look at what exists before asking or generating: published pieces, logo files, fonts, photos, music, templates and written rules. Then ask only what is missing, in one short round with a suggested answer for each question:

- who the pieces are for and what they should achieve;
- which surfaces the brand uses or wants, and which matters most;
- who appears (the person, someone else, a character, nobody) and whether AI images or an AI voice of them are allowed;
- which published pieces or outside references they like or dislike, and why;
- the budget, and the tools they already use.

Agree on a short list of surfaces and their order. Start with the most frequent one unless the user has another priority. One surface is a valid scope.

## 2. Settle what every surface shares

Decide only what several surfaces need, on samples of the first one: the main visual style, how the subject or person is shown, how colour and type are used, and, if there is video, the rhythm, on-screen text, voice and music. What to decide for each is in [surfaces](references/surfaces.md).

- Measure the real logo and use its file. A redraw by a generator drifts, and everything built on it has to be redone.
- Pick one confirmed reference image for any recurring person or character and always generate from it, never from the previous result: each generation drifts a little further.
- Make exact text, logos and repeated layouts with templates or code. Use generation for what those cannot do at a reasonable cost.

## 3. Choose with samples

For each surface:

1. **Make two or three options that are really different**, with the brand's real content and at the real format. When only adjusting, change one thing at a time so the user can tell what they are judging. Make one before a batch; check the price before any paid run.
2. **Check them yourself first**, at full size and at the size people will see them: legible text, nothing important cropped or under the platform's buttons, no invented text, logos or odd hands. Fix defects before showing them. If the same defect survives two attempts, change the method.
3. **Show them side by side**, each with a clear label, its main advantage and drawback and, where relevant, its cost. Recommend one. For voice, use the same line in every option. Play video on a phone, and judge the picture before adding music.
4. **Adjust until the user says yes.** Silence or a general "looks good" about several things does not approve each one. If you cannot watch or listen to something, say so and ask the user to check it.

Then show two or three examples of the chosen style side by side, so the user approves the variation and not a single image.

## 4. Decide what is fixed and what varies

A style is not a template that repeats the same piece. For each surface write:

- **Fixed**: the few things that make a piece recognizable.
- **Varies**: what changes between pieces, such as layout, setting, framing, outfit, opening, music or accent colour, with the options available.
- **Limit**: what must change from one piece to the next, and how soon something may repeat.

Before approving a batch, compare neighbouring pieces. If only the text changes, the style is too rigid. If they do not look related, too little is fixed.

## 5. Write it down

As soon as the user chooses, update the files; a decision left in the chat gets lost. If the brand has no place for this, propose something this small:

```text
audiovisual/
  README.md      list of surfaces and their status, what they all share, and dated decisions
  <surface>.md   one short sheet per surface
  examples/      approved pieces, and rejected ones that teach something
```

Use the sheet in [surfaces](references/surfaces.md). Write exact values (sizes, colours, fonts, durations, voice name) instead of adjectives, and link an approved example. Record each decision with its date and the user's own words, and mark as a proposal anything the user has not confirmed. When a style is replaced, mark the old one as retired so nobody follows it by mistake.

## 6. Try it on a real piece

Before calling a surface finished, have one real piece made using only its sheet and examples, by whoever normally makes them, or in a fresh session without this conversation. Whatever they had to guess is missing from the sheet: decide it with the user and add it. The surface is finished when the user approves that piece. Until then its sheet can be used, marked as not yet tried.

## Later changes

A small correction edits the sheet and adds a line to the decisions. A correction the user makes twice becomes a rule. A real change of style goes back to samples for that surface; if it touches what every surface shares, list which ones it affects before changing them, and ask what happens to pieces already published or scheduled.

When you report, say what is decided, what still has to be tried on a real piece and what needs the user's answer.
