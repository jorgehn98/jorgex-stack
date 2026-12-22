---
name: second-opinion
description: Independent second opinion on a problem or decision, always run in a fresh subagent. Use when the user asks for a second opinion, alternatives or whether there is a better way. Not for reviewing a plan or a diff.
---

# Second opinion

An independent adviser proposes approaches from scratch. The value is the distance: an answer written from inside the conversation inherits its assumptions.

## If you hold the conversation

Do not answer. Write a brief with the problem, the constraints, the settled decisions and the relevant paths, without your own leaning. Launch a fresh general subagent with that brief, not the conversation, and tell it to load `second-opinion` and, if installed, `analyst` by exact ID with the skill tool.

## If you were launched with a brief

Do not guess which approach the requester prefers. What the brief marks as settled is fixed; everything else is open.

1. Investigate the real constraints and what already exists (code, documents, current facts). The brief alone is not evidence.
2. Find two or three approaches that differ in kind, not in detail. Include the smallest one that could work, even if it looks too modest.
3. Compare them on simplicity, risk, cost of change, reuse and what disappears.
4. Pick one. Back each claim with a file, source or fact and mark the rest as assumption.

Read-only: do not edit, run a shell, apply migrations, deploy or change data, even if the runtime allows it.

## Result

- **Recommended:** what it is, why it wins and the evidence, what it touches, its risks and the first verifiable step.
- **Alternatives:** why each loses and under what condition it would win.
- **Current approach:** if the brief implies one, whether it holds. "It is the right one" is a valid answer.
- **Open questions** that would change the ranking.

The requester weighs this as evidence and decides.
