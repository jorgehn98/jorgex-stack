---
name: xreview
description: Independent review of a PR, branch or local change, cross-model when it is large or high risk. Use when asked to review a candidate, before marking a PR Ready, or when orchestrator reaches its review step.
---

# Xreview

Get a coherent candidate reviewed by someone who did not write it. It is not a panel or a repository audit, and it does not replace tests or CI.

## 1. Target and base

A wrong target or base wastes every reviewer.

- **Target:** a PR, a branch, paths or the working tree. If ambiguous, look at `git status --short`, the branch and `gh pr view`, then ask with the options that apply.
- **Base**, in this order and never `main` by default: the one the user chose; the base of the open PR; the branch directly underneath, whose merge-base is closest to HEAD; ask.
- Run `git fetch` and review `git diff origin/<base>...<head>`, because the local branch may lag. If the base exists only locally, report it.
- Record base, head and merge-base SHAs and why that base. If `--name-only` lists far more than the work, the base is wrong: resolve it again.
- For a working tree, state which staged, unstaged and untracked changes are included. They are not evidence for a commit; never stage files to make them so.

## 2. Launch the reviewer

- Launch one general subagent and tell it to load the skill `reviewer`, by that exact ID, with the skill tool; it is hidden from the catalog. Never load it in the agent holding the conversation: that review would not be independent.
- If you are a subagent and cannot launch others, do not review it yourself. Return one brief per reviewer to the parent (role, models, scope, SHAs, worktree, diff path) and stop.
- Write the diff to a temporary file outside the repository. Pass its path, the SHAs, the scope, the main risk and the exact `work/{name}` path if there is one, not the conversation. The reviewer only reads.
- A complexity review is separate: a subagent with `lean-code`, only when the user asks or complexity is the question. Its proposals never block.

### Cross-model review

A large or high-risk candidate is reviewed at level N4, by one model from each of two providers; everything else is N3. High risk is authentication, permissions, secrets, money, data integrity, a migration or a trust boundary; large is roughly 500 lines of source or more. The user can also ask for it.

- Same brief and diff, one subagent per model, in parallel, each at the effort its ladder entry gives. Two models of one provider do not count: the value is in errors that do not coincide.
- Take the models from the user's request; otherwise from the N4 line of the ladder in the user's global instructions, joined with `+`; only if N4 is not defined, from the runtime's model list, the most capable of each of two providers. Never guess an ID or probe for access.
- Without two usable providers, run one review and say so: with the first N4 model, or with your own if N4 is not defined.

## 3. Consolidate

- Check every finding against the code yourself. Reject duplicates and impossible scenarios. A finding several models share is likelier, but one raised by a single model is checked, not dropped.
- If you cannot settle the premise of a blocking finding from the code at hand, a fresh subagent, told to load `analyst` the same way, may check it once. Not for non-blocking findings.
- Order fixes for real blockers within scope from the existing writer; ask before expanding it. Suggestions stay optional: zero observations is not the goal.

## 4. After fixes

- **Fix-check** by default: the finding, its correction and the nearby regression risk, preferably with a deterministic check.
- **Delta review** when a fix adds risk or invalidates coverage: reopen the reviewer on the changed hunks and affected contracts.
- **Full review** only when the diff changed too broadly to keep the earlier coverage.
- A retarget or a rewritten parent needs a new diff and merge-base even with the same head. A base that only advanced does not call for another review.
- If fixes keep failing, reconsider the cause instead of repeating the round.
- Stop when no valid blocker remains, the fixes are verified and the review covers the current candidate.

## Report

In the user's language: base, head and how the base was chosen; reviewers and models run, and why it was not cross-model if it should have been; blocking findings, then suggestions; verification and limits. A clean review does not authorize a merge.
