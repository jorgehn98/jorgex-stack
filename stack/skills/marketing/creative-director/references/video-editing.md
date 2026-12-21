# Recorded footage: editing and transcription

Read when the case is "I have a recording, I want an edited version". Clarify the goal first: subtitles only, silence/rough-cut, reordering, rate change. They are independent; do not silently add unrelated edits. Method and shared contract: [video routing](video-routing.md).

## Transcript: ASR, alignment, VAD

- **ASR** word timestamps are estimates. Spanish, multilingual or accented audio needs a model that declares language support (multilingual, not `.en`, not an automatic translator). Local ASR may download weights: state it before running.
- **Forced alignment** places supplied text in the audio; it does not correct or verify the transcript. Text can align to the wrong audio and still pass a source-word confidence gate, so it gives no timing-precision guarantee; missing or interpolated boundaries stay estimates.
- **VAD** classifies speech activity; FFmpeg `silencedetect` detects level under a threshold, not speech. Non-speech may be music, SFX or breathing, and transcript gaps can hide ASR omissions. Use the check that addresses the actual uncertainty, review audio where possible, and never infer silence or safe cuts solely from transcript gaps.

## Cuts and clock

- Record the source-to-timeline contract (in/out, target position, speed, reorder, audio offsets). Use a rational frame rate and account for VFR/PTS so speed changes do not drift A/V.
- Final audio runs to the **full media duration** (real tails, room tone), not the last transcribed word. Leave guard bands at cuts and review audio at the joins.
- Repetitions are an editorial decision: a repeat may be emphasis or a verbal tic. Mark the range and let the editor decide; do not auto-delete.
- Preserve the master. Update captions by mapping only retained words and splitting at cuts; re-transcription or re-alignment is optional, only when it adds value.

## Captions and QA

- Review captions for grouping, legibility, timing and safe areas, separating spoken captions from on-screen rótulos ([audio](audio.md)).
- QA by playing the full edit with audio and captions: A/V drift at start, middle and end, subtitle sync, cuts matching the editorial decision, clock inventory (duration, offset, channels, rotation, CFR/VFR). If nothing can be played, technical verification is **pending**, not passed; a separate user art approval stays distinct.
- Without source files, do not claim precise cuts or a reviewed frame list. Keep **user-declared approximate timings** apart from **measured timings**.

## Intended animation vs raw cadence

Verify a recording by metadata and decode path. Capture fps and the animation's intended timing can differ, causing dropped or duplicated frames: probe where animation actually occurs instead of rejecting intentional static holds, and never lower the frame rate and re-encode to higher fps as if that restored motion.
