# Motion language and limits

Owns the language and limits of motion for web and programmatic video. Web implementation: [web-craft](web-craft.md); production method: [video routing](video-routing.md).

## Before animating

Ask how often it will be seen: once per visit can take its time, many times per visit stays fast and small, actions repeated all day get no animation. Every major animation needs a job (orientation, causality, hierarchy, continuity, explanation or emotion/rhythm); "it looks nice" is valid only for the signature moment. Animation does not beat a good still for teaching (Tversky et al., 2002: no reliable comprehension advantage); use it when the viewer must reorient or follow a change.

## Vocabulary

Define a project vocabulary instead of animating ad hoc: entry, exit, emphasis, transform origin, depth/parallax, overshoot, blur, mask, camera movement, transition family, idle motion. Do not mix unrelated easing personalities; feed it into the motion tokens in [design system](design-system.md). Do not add an engine that duplicates one already in the project; one owner per property, one clock.

## Easing and timing

- Ease-out for entering, ease-in for leaving, ease-in-out between positions; entrances usually longer than exits. Constant speed only for scanners, progress and technical sweeps. Spring/overshoot implies play, not every luxury or enterprise context.
- Speed carries weight: about 0.15-0.3 s energy or urgency, 0.3-0.5 s ordinary content, 0.5-0.8 s gravity or luxury, longer cinematic. Starting heuristics; test at real scale and frame rate.
- Generated motion's tell is sameness ([good design](good-design.md)): vary ease, duration and entrance by role, let the slowest scene run several times slower than the fastest, allow stillness after motion. In timed video start the first motion about 0.1-0.3 s after t=0.

## Choreography and transitions

- Sequence: focal element, what prepares attention, reveal, supporting elements follow, a moment to register, exit related to what comes next. Scene shape: build (staggered entry), breathe (one ambient motion), resolve.
- What moves first reads as most important: stagger by importance, not DOM order; overlap entrances; keep the whole stagger under about 500 ms however many items.
- Prefer motivated transitions (match shape/color, object or camera continuation, mask from existing geometry, typographic, depth/focus, data or material transformation). Crossfade says "continues", hard cut says disruption or change of register, slow dissolve says drift; do not crossfade everything or force spectacle between every scene.
- In scene video the transition is the outgoing scene's exit: do not also animate its content out first. The final scene is the exception (fade-out closes the piece). Match transition energy to the scene's: quick wipe for high energy, the slowest and simplest for the outro.
- Sound shapes timing: sync selectively, not every cut on every beat ([audio](audio.md)). Shader/particle work: [3D and shaders](3d-shaders.md).

## UI ranges and hard limits

- Starting ranges: 100-200 ms micro feedback and hover, 150-300 ms menus and panels, 250-450 ms dialogs and screen changes, 500-900 ms page and hero reveals. Leaving takes about 70% of arriving. Keyboard-driven or all-day repeated actions do not animate.
- Typographic motion: choose granularity from reading; character-level motion can destroy legibility and is costly; reserve it for short, readable text.
- WCAG: no more than three flashes per second (2.3.1); automatic motion over 5 s needs pause, stop or hide (2.2.2). Ambient loops stop when their view unmounts.
- View Transitions API does not apply `prefers-reduced-motion` by itself: handle the media query explicitly.

## Reduced motion

Remove or flatten large parallax/camera moves; replace zoom/scale travel with opacity or immediate state change; keep state feedback, hierarchy and essential explanatory transitions in simplified form. Nonessential motion keeps opacity and color changes and loses travel, scale, parallax and autoplay. The reduced state is the finished state and must look designed, not disabled. Only 35 of 99 studied award sites had any rule, so examples are not permission.
