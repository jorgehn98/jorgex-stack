---
name: diagnose
description: Find the cause of a bug, failing or flaky test, unexpected behavior or performance regression from evidence. Use before proposing a fix.
---

# Diagnose

Find the cause from evidence before proposing a fix.

## Reproduce

- Start with the observed symptom, the decisive logs and the actual call path. If they already show the cause, do not build a list of theories.
- Redact secrets before showing evidence and keep credentials out of commands and output.
- Choose the cheapest signal that fails on this bug: a test at the seam that reaches it, a request or command with a fixture, a browser script, a replay of a captured payload, a run of the old version against the new, or `git bisect run` between two known states.
- Confirm it is the failure the user described, not a nearby one. Then remove one element at a time.
- For an intermittent bug, raise the failure rate (repeat, parallelise, narrow the timing) instead of waiting for a clean reproduction.
- For performance, measure a comparable baseline and bisect; logs do not locate a timing regression. Separate model, tool and human waiting.

## Find the cause

- State the likely cause and what would disprove it: "if X is the cause, changing Y makes the failure disappear". Change one variable at a time.
- Prefer a debugger or one probe at a boundary to scattered logs. Give temporary logs a unique prefix so one search removes them.
- No production logging, new dependencies or permanent tooling without approval.

## Fix and check

- Fix the cause at the narrowest seam that covers it, not the symptom at each caller.
- Add a regression test only if existing coverage misses the real failure. If no seam can hold it, report that.
- Never repeat a flaky test until green, widen a timeout blindly or fake data that real invariants forbid.
- Run the original reproduction again and check the nearby risks. Remove probes and stop only the processes you own.
- If the same approach keeps failing, simplify it or report the concrete blocker.
- If it cannot be reproduced, list what was tried and ask for one thing: access to the environment where it happens, a redacted capture, or permission for temporary instrumentation.

Report the cause, the fix, the verification and what is still unresolved. Record the confirmed cause in the commit or PR.
