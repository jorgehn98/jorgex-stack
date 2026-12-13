# Pull request body

Order of sections. Omit the ones that do not apply.

1. **Goal** (or one context sentence): the problem and why now. For a follow-up, the PR or issue it continues.
2. **What changes**: the behavior or contract changed, grouped by area or numbered. Name things the reader will search for. Say what was deliberately not touched, and why.
3. **Why this way**: the decision, the alternatives that lost and the reason, with the data that decided it when there is any. Proposals rejected for good go here so nobody reopens them.
4. **Evidence**: before and after. A failing then passing test or output; for a performance or visual change, a small table of measurements with the conditions and sample size, or a screenshot.
5. **Merge danger and notes**: one-way or two-way door (can reverting undo it?) and the blast radius: migrations, data, public contracts, consumers, permissions. State when there are none. Add what the reader must know to merge: order, follow-ups, what is left to the owner.
6. **Review and verification**: which reviewers ran and what was blocking, applied or declined; the commands and results. Tie each to the SHA it ran on and say what was not run.

Version, changelog and QA entries follow the repository's release rules; cite the rule, do not restate it.
