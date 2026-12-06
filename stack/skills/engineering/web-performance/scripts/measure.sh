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
  PERF_DIR      private work directory (required); traces go to $PERF_DIR/traces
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
WORK=${PERF_DIR:-}
[ -n "$WORK" ] || fail "set PERF_DIR to a private work directory (the one holding the certificate)"

case "$PROFILE" in
  mobile) EMU=(--networkConditions "Slow 4G" --cpuThrottlingRate 4 --viewport "412x915x2.625,mobile,touch") ;;
  desktop) EMU=(--networkConditions "Fast 4G" --cpuThrottlingRate 4 --viewport "1440x900x1") ;;
  *) fail "unknown profile '$PROFILE' (mobile|desktop)" ;;
esac

command -v "${CDT[0]}" >/dev/null || fail "CLI not found: ${CDT[*]} (install chrome-devtools-mcp or set CDT_CLI)"
# Any tool call would auto-start a daemon with default flags, so require one started on purpose,
# isolated so no persistent profile or logged-in session is measured.
STATUS=$("${CDT[@]}" status 2>&1) || true
grep -q 'daemon is running' <<< "$STATUS" || fail "no chrome-devtools daemon running; start one first (see SKILL.md)"
grep -q -- '--isolated' <<< "$STATUS" || fail "the running daemon is not --isolated; do not measure in another profile or session"
HELP=$("${CDT[@]}" performance_start_trace --help 2>&1) || true
grep -q -- --ignoreCache <<< "$HELP" \
  || fail "this chrome-devtools CLI cannot trace a cold load (no --ignoreCache); update chrome-devtools-mcp"
for URL in "$@"; do
  if [[ $URL =~ ^https://(localhost|127\.0\.0\.1|\[::1\])(:|/|$) ]] && ! grep -q 'accept-insecure-certs' <<< "$STATUS"; then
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
  TRACE="$WORK/traces/$(printf '%s' "$LABEL-$PROFILE-$URL" | tr -c 'a-zA-Z0-9' '_').md"
  "${CDT[@]}" performance_start_trace "$PAGE" --reload --autoStop --ignoreCache > "$TRACE" 2>&1 || fail "trace failed: $URL ($TRACE)"
  # A client-rendered page without prerender can legitimately report no LCP: it is recorded as NA.
  # No unit in the patterns: the trace may separate number and unit with a non-breaking space.
  # Separators are captured so that a future format such as "2,345" aborts instead of truncating.
  LCP=$(grep -m1 -oE 'LCP: [0-9][0-9,.]*' "$TRACE" | cut -c6- || true)
  TTFB=$(grep -m1 -oE 'TTFB: [0-9][0-9,.]*' "$TRACE" | cut -c7- || true)
  CLS=$(grep -m1 -oE 'CLS: [0-9.]+' "$TRACE" | cut -c6- || true)
  [[ ${LCP}${TTFB} =~ ^[0-9]*$ ]] || fail "unexpected metric format in $TRACE (LCP '$LCP', TTFB '$TTFB')"
  OUTPUT=$("${CDT[@]}" evaluate_script "$FN" --pageId "$PAGE" 2>&1) || fail "resource summary failed: $URL"
  RES=$(grep -m1 -oE 'RES [^"]*' <<< "$OUTPUT") || fail "resource summary failed: $URL"
  # The CLI exits 0 even when the page did not load, so check what was actually measured.
  [[ $RES =~ status=2[0-9][0-9] ]] || fail "page did not load with a 2xx status: $URL ($RES)"
  printf '%s\t%s\t%s\t%s\t%s\t%s\t%s\n' "$LABEL" "$PROFILE" "$URL" "${LCP:-NA}" "${TTFB:-NA}" "${CLS:-NA}" "$RES" | tee -a "$OUT"
done
