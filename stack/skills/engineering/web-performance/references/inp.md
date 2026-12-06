# Interaction to Next Paint (INP)

Read this when field INP is poor, a trace shows a slow interaction, or the code does heavy work in an event handler. Load traces do not measure INP: reproduce the interaction (click, tap, key) during a trace without reload, with the same CPU throttling, and read `INPBreakdown`.

## Find the dominant phase

| Phase | Evidence | Typical fixes |
| --- | --- | --- |
| Input delay | Long tasks already on the main thread when the event arrives | Reduce startup work, split long tasks, delay non-essential third parties |
| Processing time | The event callbacks and their synchronous work | Do less, defer what the next frame does not need, move heavy computation to a Web Worker |
| Presentation delay | Style, layout and paint after the callback | Update fewer DOM nodes, avoid forced synchronous layout (interleaved reads and writes), avoid large re-renders |

## Yield and show feedback first

```javascript
const yieldToMain = () =>
  globalThis.scheduler?.yield ? scheduler.yield() : new Promise((r) => setTimeout(r, 0));

button.addEventListener('click', async () => {
  button.classList.add('loading');                               // visible feedback first
  await yieldToMain();
  updateUI(calculate());                                         // the work the user waits for
  (globalThis.requestIdleCallback ?? setTimeout)(() => track('click')); // what nobody waits for
});
```

Yielding helps only if the feedback can paint before the rest of the work; confirm the frame in the trace. Split long loops into chunks sized from the trace, not from a fixed item count.

## Common causes

- **Third-party scripts.** Attribute long tasks to their URLs. Load non-essential widgets on interaction or visibility, but do not make the first interaction pay their full start-up without feedback.
- **Framework re-renders.** Profile the state transition. Memoize only what removes measured repeated work; transitions or deferred values help when the urgent update is small.
- **Large DOM updates and layout thrashing.** Shrink what is invalidated; batch reads before writes.
- **CPU-heavy computation.** Move it to a Web Worker and measure the serialization cost.

## Inspect one session

```javascript
new PerformanceObserver((list) => {
  for (const e of list.getEntries()) {
    if (e.duration > 200) console.warn('Slow interaction', e.name, e.duration, e.target);
  }
}).observe({ type: 'event', buffered: true, durationThreshold: 40 });
```

For production attribution use the `web-vitals` library's attribution build (`onINP`), which reports the target, the event type and the long animation frame of real visits.
