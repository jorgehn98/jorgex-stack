# Largest Contentful Paint (LCP)

Read this when a trace or field data shows a slow LCP. LCP is when the largest visible element in the viewport renders: an image, a video poster, a CSS background image or a block of text.

## Find the dominant part

Read `LCPBreakdown` first and fix the part that dominates; the others rarely move the total.

| Part | Means | Insights to read |
| --- | --- | --- |
| TTFB | Server response, redirects, cold starts | `DocumentLatency` |
| Load delay | The LCP resource is discovered or requested late | `LCPDiscovery`, `NetworkDependencyTree`, `RenderBlocking` |
| Load duration | The resource itself takes long to download | `ImageDelivery` |
| Render delay | The resource is there but painting waits: blocking CSS or JS, client rendering, fonts | `RenderBlocking`, `FontDisplay`, main-thread long tasks |

## Evidence → fix

| Evidence | Typical fix |
| --- | --- |
| Slow TTFB | Cache HTML at the edge, remove redirects, reduce server work before the first byte |
| LCP image discovered late (CSS background, injected by JS, lazy) | Put an `<img>` in the initial HTML with `fetchpriority="high"` and without `loading="lazy"`; preload only if the trace still shows late discovery |
| Large image transfer | Serve the size actually displayed (`srcset`/`sizes`), AVIF or WebP, real compression |
| Render-blocking CSS or JS | Remove unused CSS, split what is not needed above the fold, `defer` or `type="module"` for scripts |
| LCP element rendered on the client | Prerender, static generation or server rendering so the element is in the initial HTML |
| Text LCP waiting for a web font | `font-display: swap` or `optional`, fewer weights, preload only the font of the LCP text |
| Long critical request chain | Shorten it: fewer sequential imports, flatter CSS `@import`s, earlier discovery |

Duplicate or speculative preloads compete for bandwidth and can make LCP worse. So can moving a component from lazy to static: it enters the initial payload and competes with the LCP resource. Measure every such change.

For predictable next navigations, Speculation Rules (`<script type="speculationrules">`) can prerender the next page. It does not fix the current page's LCP, costs bandwidth and runs analytics early; start with `conservative` or `moderate` eagerness and measure.

## Inspect one session

```javascript
new PerformanceObserver((list) => {
  const last = list.getEntries().at(-1);
  console.log('LCP', last.startTime, last.element, last.url);
}).observe({ type: 'largest-contentful-paint', buffered: true });
```

This is the current session only, not field data.
