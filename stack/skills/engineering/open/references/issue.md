# Issue body

Order of sections. Omit the ones that do not apply.

1. **Problem** (or **Symptom**): what goes wrong or what is missing, observable and specific. Include where and when it was seen.
2. **Cause**: what the code does, with `file:line` and the SHA of the base branch. Mark each point as checked by hand or inferred. If the cause is not known, say so and describe what was ruled out.
3. **Consequence**: the concrete effect on a user or on the system, with one realistic example. For several findings, order them by severity.
4. **Proposal**: the smallest change that fixes it, and alternatives with their cost. Say what is left out on purpose.
5. **Acceptance criteria**: checkboxes, each verifiable on its own. When an agent will pick it up, write them as behavior and interfaces with no paths or line numbers, so they survive refactors; the `file:line` evidence stays in Cause.
6. **Origin and state**: a pointer to the PR or issue it came from; if it is parked, who decided and what resumes it.

One problem per issue. Split unrelated findings; group only ones that share a cause.
