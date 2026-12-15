---
name: xreview
description: Review a PR, branch or local change with an independent reviewer, on several models when the change is large or high risk. Use on explicit request, before marking a PR Ready, or when orchestrator needs independent review of a coherent candidate before delivery.
---

# Xreview

Review a coherent candidate with an independent reviewer. Not a fixed panel and not a repository audit.

## 1. Target

- A named branch, a PR, specific paths or the working tree.
- If it is ambiguous, run a cheap scan (`git status --short`, current branch, `gh pr view --json baseRefName`) and ask, offering only the options that apply.
- Do not guess: a review against the wrong target wastes every reviewer.

## 2. Base and evidence

Resolve the base in this order; never default to `main`:

1. The base the user chose.
2. The base branch of the open PR.
3. The branch directly underneath: the candidate whose merge-base with HEAD is closest to HEAD.
4. Ask.

- Compare against the freshly fetched remote base: run `git fetch` and use `origin/<base>`, never the local branch, which may lag behind. If the base exists only locally, say so in the report.
- Record base SHA, head SHA and merge-base, and say why that base was selected. Review `git diff origin/<base>...<head>`.
- Working tree: state which staged, unstaged and untracked changes are included. They are not evidence for a committed SHA; never stage files to manufacture evidence.
- Sanity check: start from `--name-only`. If the list is far larger than the work, the base is wrong: stop and resolve it again.
- Pass the exact `work/{name}` path when there is one. Do not infer it from the branch; if there is none, say so.

## 3. Reviewers

One `reviewer` covers correctness, tests, types, errors, comments and security in a single pass. It does not replace deterministic verification (tests, checks), which still runs.

- Launch one general subagent and tell it to load `reviewer` by name. Never load the reviewer skill in the agent holding the conversation: that is not an independent review.
- If you cannot launch subagents (you are one yourself), do not review it yourself either: return to the parent one brief per reviewer and model (role skill, models, scope, `base...head` with its SHAs, worktree, diff path) and stop.
- Give it the scope (paths or hunks and the main risk) and the support context it needs, not the whole parent conversation.
- Tell the reviewers not to run Git or shell. Write the diff to a temporary file outside the repository and pass its path and the SHAs; they read it in ranges with their read tool.
- Reviewers must not modify files. The existing `implementer` applies approved fixes and simplifications. No comment writer, tester or specialist chain.
- A writer finishing, a commit, a test run or marking Ready does not trigger a review.
- `simplifier` is not part of the review. Launch it, the same way, only when the user asks or complexity is the question; its proposals never block.

### Cross-model review

A large or high-risk candidate gets the same reviewer at level N4 (N3 otherwise). When the N4 line of the user's ladder names models from two providers, launch the reviewer once per model instead of once. Large or high risk means it touches authentication, permissions, secrets, money, data integrity, a migration or a trust boundary, or it changes roughly 500 lines of source or more; the user can also ask for it.

- Same brief, same diff, one subagent per model, in parallel, each at the effort its ladder entry gives (no effort when the model came from the user or the runtime without one). Models of one provider are not cross-model: the value is errors that do not coincide.
- Choose the models in this order: the ones the user named for this review; the models joined with `+` on the ladder's N4 line (see `orchestrator`, Levels); only when no N4 line is defined, and if the runtime has a way to list its connected models, the most capable model of each of two providers. Use only IDs the user or the runtime gave you; a guessed ID or a probe for access wastes the round.
- Without two usable providers, or when the runtime cannot start a child on another provider, run the single review and say so once: with the first model of the N4 line, or with your own model when N4 is not defined.
- One round that returns findings, not scores. Consolidate as in step 4: a finding raised by several models is more likely real, and one raised by a single model is still checked against the code, not dropped.

## 4. Consolidate

- Validate premises; reject duplicates and impossible scenarios.
- Distinguish a missed bug, a regression introduced by a fix and an optional suggestion.
- A blocking finding whose premise you cannot check yourself from the code at hand may get one independent check with fresh context (the `analyst` role, with the finding and the diff) before the fix is ordered. Skip it when reading two files settles it; never run it for non-blocking findings.
- Fix real blockers within scope and ask before a material scope expansion.
- Do not turn optional suggestions into compulsory refactors or pursue zero observations.

## 5. After fixes

- **Fix-check**: verify the finding, its correction and the nearby regression risk, preferably with deterministic evidence.
- **Delta review**: review changed hunks and affected contracts when a fix invalidates coverage or adds risk; reopen the reviewer.
- **Full review**: only when the effective diff or integration context changed too broadly to keep the earlier coverage.
- After a retarget or a rewritten parent in stacked PRs, recompute diff and merge-base even if the head is unchanged.
- The base branch advancing does not invalidate coverage or call for a new review. An independent PR integrates the base once, when its merge turn starts; only one PR per repository is in that turn at a time.
- If fixes keep failing, reconsider cause and approach instead of relaunching the same cycle.
- Stop when no valid blocker remains, fixes are verified and coverage of the current candidate is justified.

## Report

Write the report in the user's language.

- Scope reviewed: base, head and how the base was chosen.
- Reviewer and models run; if the change was large or high risk and the review was not cross-model, why.
- Blocking findings, then non-blocking suggestions.
- Verification run and remaining limits.

Required CI must cover the current candidate. A clean review does not authorize a merge or claim a deployment.
