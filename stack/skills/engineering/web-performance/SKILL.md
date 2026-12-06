---
name: web-performance
description: Measure, diagnose and improve the speed of any landing page, website or web app (Core Web Vitals LCP, INP and CLS, JavaScript weight, data requests per screen) with Chrome DevTools, and compare a candidate against its baseline without regressions. Use when asked to audit or speed up pages, fix a Core Web Vital, check whether a change (bundle, lazy loading, images, fonts, data fetching) made a page faster or slower, or report performance against production.
compatibility: Requires the Chrome DevTools MCP server (chrome-devtools-mcp) or its `chrome-devtools` CLI; batch measurement uses the CLI. The scripts need Node, bash and Python 3.
---

# Web Performance

Measure before changing, change in small waves and claim only what equivalent measurements show.

## Requirement: Chrome DevTools

- Check that the `chrome-devtools` MCP server is connected in this runtime or that the `chrome-devtools` CLI from the `chrome-devtools-mcp` package resolves. The scripts use the CLI (`CDT_CLI` overrides the command) and need a version whose `performance_start_trace` accepts `--ignoreCache`.
- If neither is available, say so and stop measuring. Installing it is the user's decision; never download it silently. Without traces you may point to likely causes in the code, but never claim that a metric fails, improved or regressed.
- The CLI daemon is one per user, whatever session ID you pass. Run `chrome-devtools status` first: if another session's daemon is running, do not stop or restart it; coordinate or wait. If none is running, start your own and stop only that one when you finish:

```bash
chrome-devtools start --isolated --headless --acceptInsecureCerts --performanceCrux=false --usageStatistics=false
# add --executablePath <chromium> when Chrome stable is not installed
chrome-devtools stop
```

`--acceptInsecureCerts` admits the local self-signed certificate, but for every site that daemon visits: use it only for local URLs, never to log in to a remote environment. `--performanceCrux=false` keeps local and private URLs away from the CrUX API; enable CrUX only for public production URLs whose field data you want. Never attach the user's own browser profile or authenticated sessions without explicit permission.

## Thresholds

Field data, 75th percentile of real visits, mobile and desktop separately:

| Metric | Good | Needs improvement | Poor |
| --- | --- | --- | --- |
| LCP | ≤ 2.5 s | ≤ 4 s | > 4 s |
| INP | ≤ 200 ms | ≤ 500 ms | > 500 ms |
| CLS | ≤ 0.1 | ≤ 0.25 | > 0.25 |

Lab traces diagnose and compare; field data (CrUX, Search Console, first-party RUM) judges. Never compare a lab value with a field p75, and never promise a field improvement before new visits are collected. A page without enough traffic has no field data: everything is lab, and the report says so. Lab load traces do not measure INP; reproduce the interaction.

## Workflow

1. **Baseline.** Measure production, or the base branch, under the exact conditions you will reuse later, and record date, profile, CLI version and URLs. Screens behind a login use a test account or a local environment, never other users' data.
2. **Diagnose per metric.** Trace with reload and read only the insights tied to the failing metric, then the matching reference: [LCP](references/lcp.md), [INP](references/inp.md), [CLS](references/cls.md). On data-driven screens, count requests per screen first (`list_network_requests`, or `DATA_PATTERN` in the scripts): that is usually where the cost is.
3. **Findings and waves.** Give each finding an ID, evidence, the expected effect and its risk. Group them into waves that share no files, so they can be built and measured in parallel, each with its own local before and after. Keep backend, cache and data-layer changes in separate waves.
4. **Combined measurement.** Merge all waves locally on one measurement branch over the same base and measure it against that base. A wave that does not regress alone can regress in the combination: two changes compete for the same bandwidth, or both split the same shared chunks.
5. **Functional QA.** Run the same steps on base and candidate and compare screens, console errors and request counts. A faster page that broke a flow is a regression.
6. **Report against production** (see Delivery).

## Measurement conditions

- **Profiles** (`measure.sh`): mobile is Slow 4G, CPU ×4 and `412x915x2.625,mobile,touch`; desktop is Fast 4G, CPU ×4 and `1440x900x1`. Every traced load bypasses the cache.
- **Production build, never the dev server.** Build base and candidate the same way, with the same environment variables. If the build needs placeholder values, say what they break; requests that fail against a placeholder backend distort request counts, so measure those screens in a working local environment.
- **Locally, always HTTP/2** with `serve-h2.mjs`. HTTP/1.1 limits parallel requests per origin, so every extra chunk looks like a regression. Its compression is gzip; take absolute numbers from production only as a reference.
- **5 interleaved runs and the median.** Alternate base and candidate per URL and run (`base-r1`, `cand-r1`, `base-r2`…) so drift hits both equally. One trace is an anecdote.
- **LCP moves in steps of one round trip** (about 560 ms on Slow 4G). A difference smaller than one step with overlapping ranges is noise; check the spread `median.py` prints before calling it a regression.
- **Lazy loading and prerendering.** Every new `lazy()` or dynamic `import()` can split shared modules into small chunks that end up in the `modulepreload` list of every prerendered or static page. Diff those lists between base and candidate on each bundle change.
- **Client-rendered pages without prerender** can report LCP `NA` in a reload trace. Measure them by navigating and reading `PerformanceObserver` (`largest-contentful-paint`, `layout-shift`, buffered) and the first contentful paint from `performance`.
- **Apps with data.** With a warm cache LCP is often already low and says little. Measure requests per screen and time to content: a `navigate_page --initScript` that stores `performance.now()` when the content selector first appears (a `MutationObserver`), read afterwards with `evaluate_script`.
- **A quiet machine.** Do not measure while builds, test suites, QA runs or other measurements are running. Stop servers by the PID you recorded, never with `pkill -f`.
- **Protected previews.** Do not extract bypass secrets. Check headers with the provider's own authenticated tool and measure locally.

## Scripts

```bash
export PERF_DIR=<private work dir outside the repo>   # certificate, traces and results

# One-time certificate (the server prints this command if it is missing)
openssl req -x509 -newkey rsa:2048 -nodes -days 30 -subj /CN=localhost \
  -keyout "$PERF_DIR/key.pem" -out "$PERF_DIR/cert.pem"

# Base and candidate builds, each on its own port
node scripts/serve-h2.mjs <build-dir> 4301 --cert-dir "$PERF_DIR" [--fallback index.html] [--immutable-prefix /assets/]

# 5 interleaved runs, then medians
for r in 1 2 3 4 5; do for u in / /pricing; do
  bash scripts/measure.sh mobile base-r$r "$PERF_DIR/out.tsv" "https://localhost:4301$u"
  bash scripts/measure.sh mobile cand-r$r "$PERF_DIR/out.tsv" "https://localhost:4302$u"
done; done
python3 scripts/median.py "$PERF_DIR/out.tsv"
```

`serve-h2.mjs` resolves `/path`, `/path/index.html` and `/path.html` inside the build directory, so prerendered and static exports work; `--fallback` serves a SPA shell for anything else.

`measure.sh` writes LCP, TTFB, CLS and a resource summary per URL (`resources.js`: HTTP status, transfer size, request, JavaScript and image counts, data requests matching `DATA_PATTERN`, HTML size, DOM nodes) and keeps each trace in `$PERF_DIR/traces`. Transfer sizes are 0 for cross-origin resources without `Timing-Allow-Origin`, so third-party weight is undercounted; `req=250+` means the resource timing buffer filled up. It aborts if `PERF_DIR` is unset, the CLI is missing or too old, no daemon is running or it is not `--isolated`, a local HTTPS URL meets a daemon without `--acceptInsecureCerts`, emulation, navigation, the trace or the resource summary fails, the page does not answer with a 2xx status, or the trace format is not the expected one.

## Guardrails

- Do not remove third parties, features or content, or change cache, security or authentication policies, to gain a metric without the owner's decision. No new dependencies without approval.
- Do not attach generic savings to a fix: measure the relevant metric part before and after under the same conditions.
- Keep discarded variants with their measurement; they stop the next person from retrying them.

## Delivery

- Each PR stays a draft with its before and after table: conditions, number of runs, median and range, and the discarded variants.
- The final report gives a table per section against production (production absolutes as a reference) and the improvement measured locally from base to candidate under the same conditions. It labels everything as lab, and field results as pending until new visits arrive.
- Clean up: servers by PID, the CLI daemon only if you started it, measurement branches or worktrees, and the work directory.
