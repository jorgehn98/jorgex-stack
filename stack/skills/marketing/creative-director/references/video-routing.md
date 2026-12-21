# Video and audiovisual routing

Decide the **method** before the runtime. Programmatic generation, recorded footage, 3D and generative media combine by scene or asset; do not start from a framework name. Read [video-programmatic](video-programmatic.md) for code-rendered video and [video-editing](video-editing.md) for recorded footage.

## Intent, beats and clock

- Hook in the first seconds where the platform demands it, then beats, information density, typography load, visual peak, transition logic, audio relationship and end card/CTA.
- Keep a beat map per scene in the existing storyboard: time, takeaway, focal object, transformation, copy/audio, exit.
- Decide whether the piece must read with sound off and which area stays safe when recropped to another aspect ratio.
- Camera grammar (lens, POV, movement, cut) is a design decision; the storyboard may be departed from to serve clarity or emotion.
- One primary render clock. Programmatic work ties animation to frame/time, never wall-clock; live capture is valid when the case asks for it.
- A good single frame does not prove rhythm, and fps metadata does not prove smoothness.

## Music-led pieces

- Build from the approved audio: map phrases and musical changes to meaning, focal element and transition. Reuse a motif and decide how its returns develop. Keep this in the existing storyboard, not a second document.
- When cuts or accents must land on the music, measure the beat grid and onsets from the approved track instead of assuming a nominal tempo, and place a synchronized sound by its measured peak, not by where its file starts.
- Lyrics: decide when text leads or supports, reserve readable space and time at the destination size. Movement, camera and typography need not all peak together or hit every beat. Across scene handoffs preserve pose, position, lighting, motif and entry/exit relationship. Master-track and sync checks: [audio](audio.md).

## Source-to-timeline contract

For each used clip, apply one contract to its video, associated source audio and cues: trims, speed and sync offsets. A separate master track keeps its approved timeline.

- Derive the usable interval from the contract and the footage actually available, not the nominal clip duration; with only approximate metadata the range stays provisional until decoded and inspected.
- Translate inherited cue times into the local time of a cover or replacement segment; review words overlapping its boundary instead of dropping them by an arbitrary start threshold.
- If footage ends early, choose a justified replacement or an intended hold, never a silent last-frame freeze.

## Mixing methods

FFmpeg and similar tools are infrastructure (transcode, mux, concatenate, overlay, audio mix/normalize, frame sequences, final encode), not the art-directed motion layer when a richer runtime is more maintainable. Combine methods by scene; keep one clock owner and one property owner across the piece.

## Delivery

Confirm the requested format, inspect the existing project directory before creating one, and handle Unicode paths. For edited or programmatic work deliver an editable project source plus the requested export; elsewhere include the source only when it is needed.
