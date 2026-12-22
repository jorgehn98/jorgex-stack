# Diagnosing LCP, INP and CLS

Name the dominant part from the trace before proposing a fix; the others rarely move the total.

## LCP

Read `LCPBreakdown`, then the insight of the part that dominates:

| Part | Insights |
| --- | --- |
| TTFB | `DocumentLatency` |
| Load delay | `LCPDiscovery`, `NetworkDependencyTree`, `RenderBlocking` |
| Load duration | `ImageDelivery` |
| Render delay | `RenderBlocking`, `FontDisplay`, main-thread long tasks |

- Preload only when the trace still shows late discovery with the image in the initial HTML, `fetchpriority="high"` and no `loading="lazy"`. Duplicate or speculative preloads compete for bandwidth and can make LCP worse.
- Moving a component from lazy to static can also make it worse: it enters the initial payload and competes with the LCP resource.
- Speculation Rules help the next page, not this one; they cost bandwidth and run its analytics early. Start with `conservative` or `moderate`.

## INP

Load traces do not measure it. Reproduce the interaction in a trace without reload, with the same CPU throttling, and read `INPBreakdown`: input delay (long tasks already running), processing time (the handler) or presentation delay (style, layout and paint).

- Yielding helps only if the feedback paints before the rest of the work; confirm that frame in the trace. Size chunks from the trace, not from a fixed item count.
- Loading a widget on interaction must not make that first interaction pay its whole start-up without feedback.
- Memoize only what removes measured repeated work. A Web Worker has a serialization cost: measure it.
- For real visits, use the attribution build of `web-vitals` (`onINP`).

## CLS

Read `CLSCulprits`. The element that moves is often the victim of content inserted above it: look for the trigger. Shifts also happen after load, so exercise scroll, late content, banners, validation messages and the real viewports.

- A placeholder that later collapses shifts as well; check reserved slots with responsive layouts and longer translations.
- Derive the metrics of a fallback font (`size-adjust` and the overrides) from the real fonts; never copy them.
