---
name: second-opinion
description: Independent second opinion on a problem, a decision or a written plan not yet implemented, always run in a fresh subagent. Use when the user asks for a second opinion, alternatives or whether there is a better way. Not for reviewing a diff or finished code.
---

# Second opinion

An independent adviser proposes approaches from scratch. The value is the distance: an answer written from inside the conversation inherits its assumptions.

## If you hold the conversation

Do not answer. Write a brief with the problem, the constraints, the settled decisions, the relevant paths and the branch or worktree to read when it is not the default branch, without your own leaning. Launch a fresh general subagent with that brief, not the conversation, and tell it to load `second-opinion` and, if installed, `analyst` by exact ID with the skill tool.

If a plan or PRD already chooses an approach, describe the problem in the brief and give the path apart, to be opened only once the adviser has its own approach.

When the report returns:

1. Check the claims that hold up the recommendation against the code or their source.
2. Tell the user what you adopt, what you discard and why, and which side warnings stay open. A warning outside the question is the easiest to lose in a summary.

## If you were launched with a brief

Do not guess which approach the requester prefers. What the brief marks as settled is fixed; everything else is open.

1. Investigate the real constraints and what already exists (code, documents, current facts). The brief alone is not evidence.
2. Find two or three approaches that differ in kind, not in detail. Include the smallest one that could work, even if it looks too modest.
3. Compare them on simplicity, risk, cost of change, reuse and what disappears.
4. Pick one. Back each claim with a file, source or fact and mark the rest as assumption.
5. If there is a written plan or a PRD with a chosen approach, open it now and contrast it with your pick: what it misses, what it could drop and what holds. Change your pick only for evidence you lacked, and say so.

Read-only: use the shell, Git and `gh` only to read. `git fetch` is allowed; read the fetched default branch unless the brief names another branch or worktree, because the local checkout may be behind. Do not edit, commit, comment, publish, apply migrations, deploy or touch live data, even if the runtime allows it.

## Result

- **Recommended:** what it is, why it wins and the evidence, what it touches, its risks and the first verifiable step. If it depends on something you could not check (an account, a library, an external service, production data), that check is the first step, and you name the option that wins if it fails.
- **Alternatives:** why each loses and under what condition it would win.
- **Current approach:** if the brief implies one or there is a written plan, whether it holds, what it misses and what it could drop. "It is the right one" is a valid answer.
- **Open questions** that would change the ranking.

The requester weighs this as evidence and decides.
