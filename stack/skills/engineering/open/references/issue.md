# Issue body

Order of sections. Omit the ones that do not apply.

1. **Problem** (or **Symptom**): what goes wrong or what is missing, observable and specific. Include where and when it was seen.
2. **Cause**: what the code does, with `file:line` against a named SHA of the base branch. Mark each point as checked by hand or inferred from review. If the cause is not known, say so and describe what was ruled out.
3. **Consequence**: the concrete effect on a user or on the system, with one realistic example. For several findings, order them by severity.
4. **Proposal**: the smallest change that fixes it, and alternatives with their cost. Say what is left out on purpose.
5. **Acceptance criteria**: checkboxes, each verifiable on its own. When an agent will pick it up, use the brief in the `triage` skill (`references/brief.md`) so it survives refactors: behavior and interfaces, no paths or line numbers.
6. **Origin and state**: a pointer to the PR or issue it came from; a clear status if it is parked, with who decided and what resumes it.

## Rules

- One problem per issue. Split unrelated findings; group only ones that share a cause.
- Bugs and improvements without a design go here, not in a local task file. Once it is specified, the plan carries the issue number.
- Title: the symptom or the goal, in plain words, not a solution.
- Labels only from `gh label list`; a bug gets the bug label when the repo has one.
