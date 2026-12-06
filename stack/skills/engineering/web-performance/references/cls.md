# Cumulative Layout Shift (CLS)

Read this when field CLS is poor, a trace reports layout shifts (`CLSCulprits`), or content changes size without reserved space. The element that moves is often the victim of content inserted above it: find the trigger, not just the shifted node. Shifts also happen after load (scroll, late content, interactions), so exercise the real page states and viewports, not only the first load.

## Evidence → fix

| Trigger | Fix |
| --- | --- |
| Images, video or iframes without dimensions | `width` and `height` attributes, or `aspect-ratio` on the container |
| Ads, embeds or async components | A stable container with a realistic minimum size; a placeholder that later collapses also shifts |
| Banners, notices, consent UI or validation messages inserted above content | An overlay, a pre-sized slot, or insertion below the viewport |
| Web font swap | A fallback with matched metrics (`size-adjust`, `ascent-override`, `descent-override`, `line-gap-override`), derived from the real fonts, never copied |
| Animations of `top`, `left`, `width` or `height` | `transform` and `opacity`, checking that the moved element does not cover content or change the hit area |

```html
<img src="photo.jpg" alt="…" width="800" height="600">
```

```css
.embed { aspect-ratio: 16 / 9; }
.embed iframe { width: 100%; height: 100%; }
```

Check that responsive layouts and longer translations do not overflow a reserved slot.

## Inspect one session

```javascript
new PerformanceObserver((list) => {
  for (const e of list.getEntries()) {
    if (e.hadRecentInput) continue;
    console.log('Shift', e.value, e.sources?.map((s) => [s.node, s.previousRect, s.currentRect]));
  }
}).observe({ type: 'layout-shift', buffered: true });
```

This is the current session only; claim a field improvement only after new visits.
