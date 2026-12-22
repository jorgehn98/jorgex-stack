# Video, motion pieces and audio

Decide the method before the runtime: programmatic, recorded, 3D and generated material combine by scene. Motion language is in [system](system.md); generated clips in [imagery](imagery.md).

## Beats and clock

- Keep one beat map in the existing storyboard: time, takeaway, focal object, transformation, copy or audio, exit. Decide the hook, the visual peak, the end card and whether the piece must read with sound off.
- One render clock, one owner per property.
- In scene video the transition is the outgoing scene's exit: do not also animate its content out first, except in the last scene. Prefer transitions motivated by a shape, object or camera; do not crossfade everything.
- Start the first motion about 0.1-0.3 s after t=0.
- A good single frame does not prove rhythm, and fps metadata does not prove smoothness.

## Programmatic video

- Every frame is a pure function of its time: no unseeded randomness, wall-clock timers, unready network assets or state carried from previous frames, so seeking and parallel rendering work. Cached frames are reused only if code, assets, fonts and timing still match.
- Remotion fits an existing React stack; HyperFrames fits webpage-native sources. Neither is the default. Setup is a separately approved action: read the current official README first. HyperFrames' `init` may refresh global skills, and its skip flag was reported ignored, so do not rely on it to protect them.
- **Layout before animation.** Build and check each scene's end state as a still, with clearance for the peak size of anything that pulses.
- **A frame is not a page.** At 1920×1080: headlines about 64-120 px, body 28-42, labels 18 or more, lines 2-4 px. Decorative layers at web opacity vanish under compression.
- **Backgrounds** come from the scene: light, photograph, material or a committed field of colour that the composition fills. A grid, dot or stripe texture added so the ground is not empty is a [tell](direction.md).
- For personalized outputs, design for the longest text and the worst media.

Hazards of seekable runtimes:

- Iframes and live embeds do not seek: use captures. Ambient loops belong on the seekable timeline, and an infinite repeat needs a finite composition duration.
- Two tweens on one element's transform, or an entrance that renders its start state at build time, can leave it invisible: merge them, split parent and child, or use explicit from-to tweens.
- Full-screen linear gradients on dark grounds band under H.264: use radial, or a solid with local glow.
- A seamless loop matches position and velocity, not only the still.

**Hand-drawn look**, when visible line is part of the idea: repaint a Canvas 2D per frame as a pure function of time, with seeded noise stepping about 6 times per second. Never create DOM or SVG nodes per frame (a 20 s reel went from 16 s to 2 min 43 s to render) and keep paper grain static (per-frame noise nearly doubled the file). Text, photos and UI stay in the DOM.

**Export:** render beats, transitions and text holds first. Success means a clean exit status, the complete frame sequence and a decodable output; a log saying "wrote" or an existing file is not enough.

## Recorded footage

- Clarify which edit was asked for (subtitles, silence cut, reordering, rate change) and do not add others. Preserve the master.
- ASR timestamps are estimates, and forced alignment does not verify the transcript. `silencedetect` measures level, not speech. Never infer silence or a safe cut from transcript gaps alone. For audio that is not in English use a multilingual model, not an `.en` one or an automatic translator. A local ASR may download weights: say so first.
- A repetition may be emphasis: mark it and let the editor decide; do not delete it automatically.
- One contract per clip (trim, speed, offset) governs its video, its audio and its cues. Account for variable frame rate. Derive the usable range from decoded footage, not the nominal duration.
- Audio runs to the full media duration, not the last word; leave guard bands and listen at the joins. If footage ends early, choose a replacement or an intended hold, never a silent freeze.
- Never lower the frame rate and re-encode higher as if that restored motion.
- Without the source files, do not claim precise cuts. Keep timings the user declared apart from measured ones.

## Voice, music and captions

- Each element is justified by the brief; silence is valid. **Cloning a voice or using a likeness needs explicit permission.**
- Build music-led pieces from the approved track: measure its beats and onsets instead of assuming the tempo, and place a sound by its peak, not by where its file starts. Not every cut lands on a beat.
- If approved narration or music changes, even at the same length, every caption, cue and animation synced to it is invalid until re-checked. Fit visuals to the master; do not change the song to suit the footage. Editing the approved track, regenerating vocals, or adding effects or ducking to it needs approval first.
- Speech stays intelligible over music. There is no universal loudness target: check the platform's.
- Captions transcribe speech; on-screen titles are design, and neither replaces the other.
- Supplying lyrics or audio to a generator does not prove lip-sync, and neither does waveform similarity. Inspect picture and sound together, and report what share of the piece was checked.

## Delivery

Deliver the requested export, and for edited or programmatic work the editable project too.
