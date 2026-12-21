# Audio

Use when voice, music, SFX, mixing or captions matter. Audio is optional; each element is justified by the brief and rights, not habit.

## When each element is needed

- **Voice**: when narration carries the message; otherwise text-on-screen or image-led. State whether it is recorded, synthesized or duplicated from an approved source.
- **Music**: macro rhythm and tone; image-led or silent is valid.
- **SFX**: contact, impact, movement, UI, transitions; not every beat.
- **Synthesized in code**: avoids third-party licensing, not the mix and listening checks.

## Mix

Keep speech intelligible: narration above music, ducking that sounds natural, not pumping. Mixing, loudness and peaks (clipping) are different checks. There is no canonical LUFS target; check the real platform or broadcast requirement and verify on the intended playback system.

## Cues depend on the approved audio

- If approved narration or music changes, even at the same duration, captions, cues and animations synced to it are invalid and must be re-checked; derive cue timing from the actual approved audio.
- Preserved track: keep the master untouched and clarify whether that means unchanged musical content or identical final mix. Added SFX, ducking, edits or regenerated vocals need brief approval. Fit visuals to the master timeline; do not change the song to suit generated footage.

## Captions and labels

- **Captions** (spoken audio, meaningful sound) are timed to speech; on-screen **rótulos** (titles, design text) are design. A sound-file transcript replaces neither. Verify grouping, legibility and safe areas at destination size; separate declared from measured timing.
- Phrase windows and character-count karaoke are authored approximations, not word or phoneme alignment; label their precision and verify tighter sync against the real vocals when required.
- Singing lip-sync needs its own audiovisual check; supplying lyrics or audio to a generator does not prove it. Waveform correlation or spectrogram similarity can find offsets and candidate intervals but not that mouths match the vocals: inspect paired video and audio before claiming lip-sync, and report what was compared and the denominator (accepted word time in selected singing windows is not a percentage of the film).

## One owner, one pass

One owner per audio property (voice, music, effects level). Process only where it serves intelligibility. Play the full piece on the destination before accepting; if you cannot listen, the check is pending, not passed.

## Consent

Voice cloning and likeness use need explicit permission. A model name, credits or credentials are not a license. Missing permission, budget or tool: state the fallback and its limitation. Spending, uploads and rights follow the authorization rule in the skill's Method section ([SKILL.md](../SKILL.md)).
