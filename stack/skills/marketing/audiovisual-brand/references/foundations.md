# Foundations

What every surface inherits. Write it in `foundations.md` with exact values, one section per block below, and approve each block on samples. A block the brand does not need (sound for a brand that only publishes stills) is marked as not applicable, not left blank.

## Visual

- **Main style and families.** The visual language and how the surfaces group into families (for example editorial, illustrated, product, brand video). Get an explicit yes on the grouping: an unconfirmed grouping resurfaces later as a dispute. Say where the main style does not apply (a sober corporate piece, for example) and what those pieces use instead; when a piece does not fit the default, ask. Say too that two styles are not mixed in one piece unless the user asks.
- **Palette by role.** Which colours, what each means and where each is forbidden (a colour reserved for errors, an accent only as a detail). Link to the identity owner for the values.
- **Typography by role.** Headline, text, interface, figures and captions. Test accented capitals, ñ and diacritics in every template: accents on capitals can collide with the line above and read as commas.
- **Grid and scale.** A base unit and an integer scale per format (a base canvas per aspect ratio multiplied by an integer factor), so the style is identical in every format instead of being rescaled.
- **Logo.** Where it goes, at what size, measured from the real file.
- **Characters, mascot or the person.** Anatomy and states, how they are cropped and grounded (never floating or cut at the edge by accident), outfits or looks, canonical facts (name, role, example business) and a **canonical reference** in the generation tool. Always generate from the canonical reference, never from a previous piece: chaining references degrades the character. For a personal brand, the person is the character: approved reference photos, wardrobe, framings, and whether AI images of them are allowed. A reusable character gets its own sheet, linked from this block: [characters](characters.md).
- **How the subject is shown.** Real screenshots or rebuilt by code, only the fields the story uses, literal texts, illustrative figures labelled as such.
- **Limits of tone.** What the brand never does visually (urgency, bait numbers, a genre's clichés).
- **Narrative.** Whether every piece carries a story, including tutorials.

## Video grammar

- **Layers.** Which layers exist (footage, brand graphics, captions, motion) and what each may and may not do; how recorded footage and the brand layer coexist (a zoom affects the footage, not the brand frame).
- **Editing recorded footage.** Silence cuts, rhythm, jump cuts, B-roll, zooms, colour, target duration per format. For a personal brand this is the central decision: it applies the style even to plain footage.
- **Motion graphics.** How much background movement and effects, transitions, text entrances, and the moments that earn emphasis. On an illustrated brand, decide whether on-screen text and overlays share the drawing's hand, secondary lines included.
- **Captions.** Always or not, style, minimum size measured on a phone, reading speed; whether a speech bubble or on-screen text replaces them; every voiced line readable without sound. The minimum size applies to every label.
- **Openings and closings.** The hook in the first seconds, brand intro and outro if they exist, end screens.
- **Technical export** per platform (codec, bitrate, container flags required by the publishing API), built into the template so it is not rediscovered.

## Recording (short)

Only what the style needs from the camera: light quantity and colour, framing, background, wardrobe, microphone, phone or camera, and how fluffs are handled. Keep it to one short section.

## Sound

- **Spoken or not** per type of piece, as settled in the framing: a script written for silent text blocks sounds robotic once voiced.
- **Voice casting** per role: the user's own recorded voice, a clone of it (explicit permission, recorded in the sheet), or a catalogue AI voice. Record provider, voice id and parameters. Make a clone from clean recordings without music, and test it on two or three sentences before any piece uses it.
- **Voice direction.** Parameters (stability, emotion tags, emphasis), recorded here as a standing rule for every surface with that voice, and checked in each generation request before spending.
- **Musical character.** The emotion the music carries, not only tempo or genre: tempo alone does not tell the emotion, so listen before choosing. Sources and licences allowed.
- **Mix.** Fixed levels (music under voice, ducking while speaking), cuts on the beat, loudness per platform.
- **Sound effects.** Which ones belong to the brand and which are banned.
- **Rotation.** How often a track may repeat, whether unused tracks can be reused, and the music log.
- **Cost** of generated voice and music per piece, and its cap.

Present voices as the same line in every candidate, and music as one recommended track plus one alternative with measurements (tempo, key, brightness). The user listens before anything is edited on top.

## Variation rule

- The dimensions that rotate between pieces, and between the parts of one piece (scene, background, outfit, layout, opening, character pose, music track, edit rhythm, colour accent within the palette).
- The minimum change between consecutive pieces of a surface (for example, at least three dimensions) and the repeat window per element (no background or track repeated within the last N pieces).
- The rotation log in `logs/` that production reads before a piece and writes after it.
- **The check that enforces it**: before showing a batch, compare neighbours dimension by dimension. When the rotation log has regular fields, add a small script that reads it and fails on a repeated value; it catches a repeated scene or track, not a change that is too small, so a person still reads each new piece. A written rule nobody checks is repeated by the user instead.
- This block holds only the shared rule; each sheet lists its own fixed and varying elements.
