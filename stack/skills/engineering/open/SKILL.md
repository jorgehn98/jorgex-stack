---
name: open
description: Write and open a GitHub pull request or issue with its title, body, labels and links, claims checked against the code. Use when the user asks to open, create, draft or rewrite a PR or an issue, or to write up a finding or deferred work for the tracker. Not for deciding about an existing one (triage).
---

# Open

Write a PR or an issue that a reader who was not in the session can act on. This skill gives the structure and the checks; the repository decides the mechanics.

## 1. The repository decides

- Read the project's `AGENTS.md` and the guide it points to for PRs, releases and CI before drafting. A PR template, `CONTRIBUTING` or a rule there beats this skill; fill what it leaves open.
- Repository mechanics (changelog fragments, version decisions, QA commands, queue labels, who merges) come from the repo, never from this skill or from memory of another repo.
- Write in the repository's language, using its domain terms.

## 2. Check before writing

- Every claim in the body was verified against a named SHA (`origin/<base>` for an issue, the head for a PR). Mark what was checked by hand and what was inferred.
- Issue: search for duplicates and related work with `gh search` first. If one exists, say so instead of opening another.
- PR: the diff is the whole change and nothing else, the branch is current with its base, and the checks you cite ran on the head SHA you cite.
- Labels come from `gh label list`. Never invent one. Process labels belong to the repository's own flow.

## 3. Write

- **PR:** follow [references/pr.md](references/pr.md). **Issue:** follow [references/issue.md](references/issue.md).
- Start with the point, then the reasons.
- A section that does not apply is omitted. A one-line fix gets a short body.
- Describe the real change and the reasons, not the narrative of the session.
- Intent, decisions and risks belong in the body, especially when the repo keeps comments out of the code.
- No secrets, tokens, customer data or private company information, and no AI signature or `Co-Authored-By`.

## 4. Publish

- Drafting is free. Opening, editing or commenting is outward-facing: show the title and body and wait for the order, unless the user already authorized publishing this one.
- Pass the body from a scratch file outside the repository (`gh pr create --body-file`, `gh issue create --body-file`), never typed inside double quotes.
- A PR opens as draft and stays so while it changes. Ready follows implementation, verification and review, and merging is the user's order.
- Link it: `Closes #N` for the issue it resolves, and the origin ("from #N", in the repo's language) for work spawned from another.
- Report the URL, and say what was not done (not published, not marked Ready, check pending).
