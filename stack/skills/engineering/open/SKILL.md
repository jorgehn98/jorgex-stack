---
name: open
description: Write and open a GitHub pull request or issue, with its claims checked against the code. Use to open, draft or rewrite a PR or issue, or to file a finding or deferred work. To decide about an existing one, use triage.
---

# Open

Write a PR or an issue that a reader who was not in the session can act on. This skill gives the structure and the checks; the repository decides the mechanics.

## 1. The repository decides

- Read the project's `AGENTS.md` and the guide it points to for PRs, releases and CI before drafting. A PR template, `CONTRIBUTING` or a rule there beats this skill; fill what it leaves open.
- Repository mechanics (changelog fragments, version decisions, QA commands, queue labels, who merges) come from the repo, never from memory of another repo.
- Write in the repository's language, using its domain terms.

## 2. Check before writing

- Every claim in the body was verified against a named SHA (a fresh `git fetch` and `origin/<base>` for an issue, the head for a PR). Mark what was checked by hand and what was inferred.
- Issue: search for duplicates and related work with `gh search` first. If one exists, say so instead of opening another.
- PR: the diff is the whole change and nothing else, and the checks you cite ran on the head SHA you cite.
- Labels come from `gh label list`. Process labels belong to the repository's own flow.

## 3. Write

- **PR:** [references/pr.md](references/pr.md). **Issue:** [references/issue.md](references/issue.md). Omit a section that does not apply.
- Title: what the change achieves or the symptom, in plain words, not the file or a solution.
- Describe the real change and the reasons, not the narrative of the session. Intent, decisions and risks belong in the body, especially when the repo keeps comments out of the code.
- No secrets, customer data or private company information.

## 4. Publish

- Drafting is free. Opening, editing or commenting is outward-facing: show the title and body and wait for the order, unless the user already authorized publishing this one.
- Pass the body with `--body-file` from a scratch file outside the repository.
- A PR opens as draft.
- Link it: `Closes #N` for the issue it resolves, always with the English keyword even when the rest is in another language, because GitHub ignores translations and the issue would stay open. For work spawned from another item, add a pointer to the origin in the repository's language.
- Report the URL, and say what was not done (not published, not marked Ready, check pending).
