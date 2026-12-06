// Evaluated in the page by measure.sh, which calls it with DATA_PATTERN (a regex source, or '' to skip).
// The resource timing buffer holds 250 entries by default: a full buffer is reported as req=250+.
// Cross-origin resources without Timing-Allow-Origin report a transfer size of 0.
(dataPattern) => {
  const r = performance.getEntriesByType('resource');
  const kb = (list) => (list.reduce((sum, e) => sum + e.transferSize, 0) / 1024).toFixed(0);
  const js = r.filter((e) => /\.m?js(\?|$)/.test(e.name));
  const img = r.filter((e) => e.initiatorType === 'img' || /\.(webp|avif|jpe?g|png|gif|svg)(\?|$)/.test(e.name));
  const data = dataPattern ? r.filter((e) => new RegExp(dataPattern).test(e.name)).length : 'NA';
  const nav = performance.getEntriesByType('navigation')[0];
  return `RES status=${nav.responseStatus} total=${kb(r)}KB req=${r.length}${r.length >= 250 ? '+' : ''} js=${js.length}/${kb(js)}KB img=${img.length}/${kb(img)}KB data=${data} html=${(nav.transferSize / 1024).toFixed(0)}KB dom=${document.getElementsByTagName('*').length}`;
}
