---
name: triage
description: Decide what to do with a GitHub issue or PR given by URL or number, checking whether it is real, already done, worth doing and how complex, and for a PR whether it is well made and mergeable. Use when the user hands over such a reference or asks what needs attention. Not a code review of a candidate (xreview).
---

# Triage

Turn an issue or PR into a decision. A PR is an issue with code attached: same checks, plus the diff. Read-only: never comment, label, close, merge or push without the user's explicit order. Draft the text instead.

## 1. Target

- Accept a URL, `#N` or a bare number. Resolve the repo and issue versus PR with `gh`. Ask once if it is still ambiguous.
- No argument: list the open issues and PRs that need attention, oldest first, one line each tagged issue or PR, and let the user pick.
- Several numbers: run the checks for each and end with one table ordered by priority.

## 2. Gather and check

- Read the body, comments, labels, linked items and any earlier triage comment.
- Look for duplicates and related work with `gh search` and, if Engram is available, past decisions. An open PR may already resolve an issue.
- **Redundancy:** search the code for the requested behavior by concept, not by the request's wording, and say where you looked. If it exists, the verdict is already implemented: point to where it lives.
- Compare against a fresh `git fetch` and `origin/<base>`, never a lagging local branch.

## 3. Verify the claim

- Bug: reproduce it from the reporter's steps or trace the code path that would cause it. Enhancement: check that the premise holds and fits the project's scope.
- Mark each claim confirmed, not reproducible, too vague, or not verified (no environment, network or dependencies). Never report an unchecked claim as fact.
- Run code from a disposable worktree outside the user's tree and remove it afterwards. A worktree does not contain what the code does: for untrusted code (a third-party PR, an unfamiliar reproduction) read it first, and ask the user before installing dependencies or running its tests, since those execute its scripts.

## 4. Assess

- **Reality:** real, not reproducible, already done, duplicate, needs information, or a product decision rather than a bug.
- **Complexity:** S, M or L with the reason (modules touched, contracts changed, migration or data risk).
- **Risk:** security, data, compatibility, rollback, and whether it is worth the cost of maintaining it.
- If the request is ambiguous in a way that changes the verdict, use `grilling` instead of guessing.

## 5. If it is a PR

- **Mechanics:** draft or ready, base, conflicts against `origin/<base>`, and the required checks with their real status for the head SHA.
- **Fit:** does the diff solve the linked problem, and nothing more? Flag scope creep and unrelated changes.
- **Quality:** correct, minimal, consistent with existing patterns, tests that protect real behavior, docs updated when behavior changes.
- Run the relevant tests on the checked-out branch, under the rule in step 3.
- For non-trivial or risky code, run `xreview` instead of reviewing it yourself. If you are a subagent or cannot launch reviewers, recommend it in the report.
- A third-party PR also gets a look at new dependencies, install scripts, workflow changes and anything touching secrets.

## 6. Verdict

One of: **apply**, **apply with a narrower scope**, **postpone**, **close** (already done, duplicate, rejected or not reproducible), **ask for information**. For a PR: **merge as is**, **merge after changes**, **redo**, **close**. Split changes into blocking and optional.

Report short and in this order:

1. Verdict, one line.
2. Why: three to five points, each with evidence (`file:line`, command output, linked issue).
3. Complexity and risk.
4. What was not verified.
5. Next step, with any comment or closing text drafted for the user to approve.

## 7. Handoff

- When the verdict is apply (or merge after changes) and the work is more than a trivial edit, write the brief in [references/brief.md](references/brief.md) and offer it to `orchestrator`, which sizes the work and decides whether it needs `to-spec`.
- A rejected enhancement keeps its reason in the closing comment, so a similar request later finds it.
