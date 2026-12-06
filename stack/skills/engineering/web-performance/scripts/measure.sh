#!/usr/bin/env bash
# One cold, traced load per URL under a fixed device profile; appends one TSV row per URL:
# label, profile, url, LCP ms, TTFB ms, CLS, resource summary. Aborts on any tool failure
# so a broken run never yields numbers.
set -euo pipefail

usage() {
  cat >&2 <<'USAGE'
usage: measure.sh <mobile|desktop> <label> <out.tsv> <url>...
  label    VARIANT-rN, e.g. base-r1 / cand-r1 (median.py groups by VARIANT)
env:
  CDT_CLI       chrome-devtools CLI command (default: chrome-devtools)
  PAGE          page id in the daemon (default: 1)
  PERF_DIR      work directory; traces go to $PERF_DIR/traces (default: $TMPDIR/web-perf)
  DATA_PATTERN  regex of data requests (API, RPC) to count per page (default: not counted)
USAGE
  exit 2
}
fail() { echo "measure.sh: $1" >&2; exit 1; }

[ $# -ge 4 ] || usage
PROFILE=$1 LABEL=$2 OUT=$3
shift 3
HERE=$(cd "$(dirname "$0")" && pwd)
read -r -a CDT <<< "${CDT_CLI:-chrome-devtools}"
PAGE=${PAGE:-1}
WORK=${PERF_DIR:-${TMPDIR:-/tmp}/web-perf}

case "$PROFILE" in
  mobile) EMU=(--networkConditions "Slow 4G" --cpuThrottlingRate 4 --viewport "412x915x2.625,mobile,touch") ;;
  desktop) EMU=(--networkConditions "Fast 4G" --cpuThrottlingRate 4 --viewport "1440x900x1") ;;
  *) fail "unknown profile '$PROFILE' (mobile|desktop)" ;;
esac

command -v "${CDT[0]}" >/dev/null || fail "CLI not found: ${CDT[*]} (install chrome-devtools-mcp or set CDT_CLI)"
"${CDT[@]}" performance_start_trace --help 2>&1 | grep -q -- --ignoreCache \
  || fail "this chrome-devtools CLI cannot trace a cold load (no --ignoreCache); update chrome-devtools-mcp"
# Any tool call would auto-start a daemon with default flags, so require one started on purpose.
STATUS=$("${CDT[@]}" status 2>&1) || true
grep -q 'daemon is running' <<< "$STATUS" || fail "no chrome-devtools daemon running; start one first (see SKILL.md)"
for URL in "$@"; do
  if [[ $URL =~ ^https://(localhost|127\.0\.0\.1)[:/] ]] && ! grep -q 'accept-insecure-certs' <<< "$STATUS"; then
    fail "local HTTPS needs a daemon started with --acceptInsecureCerts"
  fi
done

FN=$(node -e 'const fs = require("fs"); console.log(`() => (${fs.readFileSync(process.argv[1], "utf8").trim()})(${JSON.stringify(process.argv[2])})`)' \
  "$HERE/resources.js" "${DATA_PATTERN:-}")
mkdir -p "$WORK/traces"
"${CDT[@]}" emulate "$PAGE" "${EMU[@]}" >/dev/null 2>&1 || fail "emulate failed"

for URL in "$@"; do
  "${CDT[@]}" navigate_page "$PAGE" --url "$URL" >/dev/null 2>&1 || fail "navigate_page failed: $URL"
  sleep 2 # let post-load work settle so it does not overlap the traced reload
  TRACE="$WORK/traces/$(tr -c 'a-zA-Z0-9' '_' <<< "$LABEL-$PROFILE-$URL").md"
  "${CDT[@]}" performance_start_trace "$PAGE" --reload --autoStop --ignoreCache > "$TRACE" 2>&1 || fail "trace failed: $URL ($TRACE)"
  # A client-rendered page without prerender can legitimately report no LCP: it is recorded as NA.
  # No unit in the patterns: the trace may separate number and unit with a non-breaking space.
  LCP=$(grep -m1 -oE 'LCP: [0-9]+' "$TRACE" | grep -oE '[0-9]+' || true)
  TTFB=$(grep -m1 -oE 'TTFB: [0-9]+' "$TRACE" | grep -oE '[0-9]+' || true)
  CLS=$(grep -m1 -oE 'CLS: [0-9.]+' "$TRACE" | grep -oE '[0-9.]+$' || true)
  RES=$("${CDT[@]}" evaluate_script "$FN" --pageId "$PAGE" 2>&1 | grep -m1 -oE 'RES [^"]*') || fail "resource summary failed: $URL"
  printf '%s\t%s\t%s\t%s\t%s\t%s\t%s\n' "$LABEL" "$PROFILE" "$URL" "${LCP:-NA}" "${TTFB:-NA}" "${CLS:-NA}" "$RES" | tee -a "$OUT"
done
