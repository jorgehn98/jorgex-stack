# Decision record

The record always exists, even in its smallest form: for a landing, the brief with its triage and one or two records (stack, hosting). `creative-director` and `landing-launch` read it instead of asking again, so its paths and field names are a contract.

## Where it lives

`docs/decisions/`, or the folder the project already uses for decisions:

- `00-brief.md`: the brief.
- `NNNN-short-title-with-hyphens.md`: one file per decision. Numbers are sequential and never reused.
- `README.md`: the index, one line per record (number, title, status), and a "Pending" list.

**Brief**: purpose, type and lifespan; users, scale, devices and networks; data and its sensitivity; functions that condition the architecture; constraints; team, maintainer and content editors; existing assets, or "none"; audience, jurisdiction and whether there are sales; unknowns, each with an owner; triage, with the light areas and the skipped ones with their reason.

## When to write a record

Write one when the decision is hard to reverse, has real alternatives, affects structure, quality, interfaces or cost, or its reasoning would be lost. No filler records.

- **Decision taken**: status `accepted`.
- **Skipped area or topic**: a line in the brief's triage. It gets its own record ("Skip X", `accepted`, with `revisit-if` and what is assumed meanwhile) only when it has a condition for revisiting it or the user asks.
- **Pending item**: status `proposed`, with the known options and the criterion that will close it.

## Template

```markdown
---
status: proposed | accepted | rejected | deprecated | superseded by NNNN
date: YYYY-MM-DD
decision-makers: [names or roles]
supersedes: NNNN              # only if it replaces another record
revisit-if: [condition]       # context change that forces re-evaluation
---
# NNNN. Short title: problem and chosen solution

## Context and problem statement
Forces at play, in neutral full sentences. Brief requirements that justify it.

## Considered options
* Option A
* Option B

## Decision outcome
Chosen option: "A", because … (one verifiable reason).

### Consequences
* Good: … / Bad: … / Neutral: …

## More information (optional)
Links and evidence with read date; `[NEED: …]` or `[NEED: legal review]` if applicable.
```

- An accepted record is never rewritten, renumbered or deleted. A new one replaces it with `supersedes: NNNN`, and the only change in the old one is its status, `superseded by NNNN`.
- Records that depend on volatile facts carry link, read date and `revisit-if`.

## What each area leaves written

- **Type and architecture**: type and platform, content strategy, rendering model per zone, architecture style, and the signals that would reopen the decision.
- **Language and framework**: choice per layer, version and end of support, novelty spent, health check.
- **Data**: engine and operating model, RPO and RTO, backups and restore test, migrations, exit plan, and the data map (store, personal data, sensitivity, retention, region).
- **Identity and services**: each service, forms and analytics included, with build or integrate, export, SLA and region; the expensive-to-revert decisions.
- **Hosting**: provider and plan checked, environments, deployment and rollback, region, domain owner, headers, image and font pipeline, cost with alerts and cap, observability level.
- **Security and cost**: rigor level, main threats with their response, before-launch list with status, minimization and retention, reporting channel, budget.

## Optional skeleton

Only with the user's approval and once the stack is decided: a project that starts, builds and deploys, without business code or screens. Anything larger goes to `to-spec`.

- `.gitignore` committed before the first install, covering `.env` and build output.
- Example variables file with names and placeholders, never real values.
- The chosen package manager with its lockfile, and documented install, run, build and test commands.
- Minimal CI with build and tests on push and pull request.
- README, and a branch and deploy policy in one or two lines, within what the provider's plan allows.
- License decided by the owner. SECURITY, CONTRIBUTING and a code of conduct only if the repository is public or accepts contributors.
- `docs/decisions/` with the first records.

No empty folders or files by ceremony.

## Done

- Every area of the triage has a record or a skip line with its reason.
- Every record has status and date and links to a requirement of the brief.
- The index matches the folder and lists the pending items.
- No secret or real value is in the repository, and the skeleton, if there is one, starts, builds and passes its test with the documented commands.
