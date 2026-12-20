# Foundations

What every surface inherits. Write it in `foundations.md` with exact values, one section per block, and approve each block on samples. A block the brand does not need is marked not applicable, not left blank.

## Visual

- **Main style and families.** The visual language and how surfaces group into families (for example editorial, illustrated, product, brand video), with an explicit yes on the grouping. Say where the main style does not apply and what those pieces use instead, and that two styles are not mixed in one piece unless the user asks.
- **Palette by role**: what each colour means and where it is forbidden. Link to the identity owner for the values.
- **Typography by role**: headline, text, interface, figures, captions. Test accented capitals and diacritics in every template.
- **Grid and scale**: a base canvas per aspect ratio and an integer scale, so the style is identical in every format instead of rescaled.
- **Logo**: position and size, measured from the real file.
- **Characters or the person**: states, cropping, outfits, canonical facts and a **canonical reference**. Always generate from the canonical reference, never from a previous piece: chaining references degrades the character. For a personal brand, also approved photos, framings and whether AI images of the person are allowed. A reusable character gets its own sheet: [characters](characters.md).
- **How the subject is shown**: real screenshots or rebuilt, literal texts, illustrative figures labelled as such.
- **Limits of tone**: what the brand never does visually.

## Video grammar

- **Layers**: footage, brand graphics, captions, motion, and what each may do.
- **Editing recorded footage**: silence cuts, rhythm, B-roll, zooms, colour, target duration per format. For a personal brand this is the central decision.
- **Motion graphics**: amount of movement, transitions, text entrances, the moments that earn emphasis.
- **Captions**: always or not, style, minimum size measured on a phone; every voiced line readable without sound.
- **Openings and closings**: the hook in the first seconds, intro, outro, end screens.
- **Technical export** per platform, built into the template so it is not rediscovered.

## Recording

Only what the style needs from the camera: light, framing, background, wardrobe, microphone, and how fluffs are handled. One short section.

## Sound

- **Spoken or not** per type of piece: a script written for silent text sounds robotic once voiced.
- **Voice casting** per role: the user's recorded voice, a clone (explicit permission, recorded) or a catalogue voice, with provider, voice id and parameters. Test a voice on two or three sentences before any piece uses it.
- **Voice direction**: parameters recorded as a standing rule and checked in each request before spending.
- **Musical character**: the emotion the music carries, not only tempo or genre; listen before choosing. Sources and licences allowed.
- **Mix**: levels, ducking under voice, loudness per platform. Sound effects that belong to the brand.
- **Rotation and cost**: how often a track may repeat, the music log, cost per piece and its cap.

Present voices as the same line in every candidate, and music as one recommended track plus one alternative.

## Variation rule

- The dimensions that rotate between pieces (scene, background, outfit, layout, opening, pose, track, rhythm, accent colour).
- The minimum change between consecutive pieces and the repeat window per element.
- The rotation log in `logs/` that production reads before a piece and writes after it.
- **The check that enforces it**: compare neighbours dimension by dimension before showing a batch; when the log has regular fields, a small script that fails on a repeated value. A person still reads each new piece, since a script does not see a change that is too small.