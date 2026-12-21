# Programmatic video

Read when the piece is authored by code or a timeline that must render the same frame deterministically. Method, beats and contract: [video routing](video-routing.md).

## Determinism and clock

- Values derive from frame time or an integration designed for that frame model. No unseeded randomness, wall-clock timers, network assets not ready before capture, or live state that changes between frames.
- Reconstruct each frame from its requested time, including seeded randomness and simulation state, so seeking or parallel rendering does not depend on previous playback. A value whose target changes several times stays a function of time when each change adds its own closed-form response (one spring step per change, summed) instead of state integrated per frame.
- Artistic exposure or jitter cadence can differ from export fps; test the intended movement, not only the metadata.
- Reused cached frames: confirm source, code, assets, fonts and timing still match, and invalidate affected frames otherwise. Filename or size is not that check.
- One owner per property, one primary orchestration model. **Remotion** (React frame by frame) fits an existing React stack and typed variants; **HyperFrames** (seekable HTML/CSS/JS) fits webpage-native sources. Neither is the default. Setup is a separately approved action: read the official README first; HyperFrames needs Node >= 22 and FFmpeg, and its `init` may refresh global skills. Do not rely on its skip flag to protect them (reported ignored); probe the installed executable with `--help` instead. For an offline 3D cinematic the 3D environment may be the primary render.
- Many personalized outputs: separate design system, scene components, input schema, assets, timing rules and text constraints; design for worst-case text and media lengths.

## Layout and frame scale

- **Layout before animation.** Build each scene's end state in static HTML/CSS first (fixed frame, text wrapped by `max-width`, no forced `<br>`), check it, then animate. Leave clearance for the peak size of anything that pulses or overshoots, away from `overflow: hidden` edges.
- **A frame is not a page.** At 1920x1080: headlines about 64-120 px, body 28-42 px, labels not under about 18 px, borders 2-4 px, decorative layers at 12-25% opacity (not web-level 3-8%); less vanishes under compression and on a phone.
- One dominant focus at a time; when the eye needs a path, anchor a quieter secondary element in another zone. Content anchored to edges or zones rather than floating centered, a background with structure rather than an empty solid. A connector, rail or underline must name its start, end and job, or be cut.

## Seekable-runtime hazards

- Iframes and live embeds do not seek: use captures.
- Ambient loops belong on the seekable timeline, not a standalone wall-clock tween.
- Two concurrent tweens writing one element's transform, or entrance tweens that render their start state at build time, can leave it invisible: merge them or split across parent and child; prefer explicit from-to tweens in scenes that begin mid-timeline.
- An infinite repeat needs a finite composition duration.
- Full-screen linear gradients on dark backgrounds band under H.264: use radial or a solid with local glow.

## Loops and blur

- Motion blur is authored: when the look needs it and budget allows, sample several sub-frame times per output frame and blend.
- A seamless loop needs every moving element to match position and velocity from last frame to first, not only a matching still.

## Hand-drawn sketch look

When the direction calls for visible hand-made line (wobbling strokes, hatched shadows, a drawing handing over to a photo), repaint a Canvas 2D every frame as a pure function of time; the timeline engine supplies only the clock, with seeded noise whose seed steps at about 6 per second. Offer it next to clean SVG stroke reveal for short, bespoke pieces where the line is part of the idea; keep SVG for diagrams that must stay crisp and editable. It costs more: shapes are authored as coordinates and the engine is code the piece owns.

- Text, photos and UI stay in the DOM; colors come from role variables; draw in the final image's coordinates when the drawing must hand over to it without a jump.
- Sample curves once; never create DOM/SVG nodes per frame (a 20 s reel went from 16 s to 2 min 43 s to render).
- Keep paper grain static: per-frame noise nearly doubled the MP4 (54 vs 24 MB).

## Export check

Render the frames at beats, transitions and text holds first; fix composition, legibility and timing there (a pre-check, not a substitute for playback). Before reporting success check render and encoder exit status, the complete expected frame sequence or stream and a decodable output; a log saying "wrote" or an existing file is insufficient, and a failed export stays failed even if a preview looked good. Then inspect playback per [quality bar](quality-bar.md).
