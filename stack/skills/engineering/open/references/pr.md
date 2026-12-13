# Pull request body

Order of sections. Omit the ones that do not apply.

1. **Goal** (or one context sentence): the problem and why now. For a follow-up, the PR or issue it continues.
2. **What changes**: the behavior or contract changed, grouped by area or numbered. Name things the reader will search for. Say what was deliberately not touched, and why.
3. **Why this way**: the decision and the alternatives that lost, with the reason. Include the data that decided it when there is any.
4. **Discarded**: proposals considered and rejected, so nobody reopens them. Only when there were real alternatives.
5. **Evidence**: before and after. A failing then passing test or output; for a performance or visual change, a small table of measurements with the conditions, or a screenshot. State the sample size and the noise.
6. **Merge danger**: only when it matters. One-way or two-way door (can it be rolled back by reverting?), and the blast radius: migrations, data, public contracts, consumers, permissions. State when there are none.
7. **Review**: which reviewers ran, on which SHA, what was blocking and what was applied or declined.
8. **Verification**: the commands and results, each tied to the SHA it ran on. Say what was not run.
9. **Notes**: what the reader must know to merge (order, follow-ups, what is left to the owner).

## Rules

- Version, changelog and QA entries follow the repository's release rules; cite the rule, do not restate it.
- A diagram only when it makes the structure clearer than prose: a call tree, a file tree or a small sequence. Not by default.
- Do not claim a check you did not run or a result for a different SHA.
- Title: what the change achieves, in the repository's commit style, not the file edited.
