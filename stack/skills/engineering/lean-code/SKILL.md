---
name: lean-code
description: Choose the smallest solution that works, or review code for needless complexity. Use before adding a helper, abstraction, layer or dependency, when simplifying code without changing behavior, and for a complexity review or audit.
---

# Lean Code

Aim for the smallest change that genuinely solves the problem. Trace the real flow and its callers first: a small diff at the wrong seam is not lean.

## The ladder

Stop at the first step that solves it:

1. **Delete it or do not build it**, when the need is speculative or nothing depends on the code.
2. **Reuse** a helper, component or pattern the project already has.
3. **Standard library or platform API**, without wrapping it.
4. **A dependency already installed.** A new one needs approval.
5. **The smallest obvious code.**

## Hold the line

- Lean is less complexity and less surface to change, not fewer lines. Dense one-liners and hidden intent are not lean.
- Stop when a simplification would weaken security or permissions, validation, accessibility, persistence or deletion safety, concurrency protection, a public contract or type, or a test that protects real behavior.
- Fix a bug once at the shared seam, not with a patch per caller that leaves sibling paths exposed.
- Judge a design by how hard a real change is: edits forced in unrelated places, or one responsibility spread across modules. Simplify an interface before adding a layer on top of it.
- Probes, replay scripts and harnesses are temporary: try the project's runner and fixtures first, and arrange their teardown before running them. Keep one only for a named recurring consumer the existing tools cannot serve. What stays is the regression test, not the environment.
- Record a limit you accept on purpose, with its ceiling and what would reopen it, in one place that already exists (the task, an issue or the backlog).

## Reviewing complexity

When the assignment is to propose, review or audit, change nothing: whoever writes applies what is approved. As a delegated reader, do not run a shell either. Stay in the diff or scope you were given; an audit states its scope.

Look in this order:

1. **Delete:** what can disappear, move to the standard library or platform, or lose a premature abstraction.
2. **Reuse:** duplicated flows and needless coupling.
3. **Clarify:** only after the first two. Deep nesting, long parameter lists, unnamed business numbers, names that drifted.

Not worth a proposal:

- Taste, cosmetics, or a rewrite that only moves the complexity elsewhere.
- Removing an abstraction that earns its place, or merging separate responsibilities.
- Anything that needs an unrelated redesign or widens the diff.
- Bugs, security, test gaps and comments: those are review findings, not simplifications.

Report each proposal with `file:line`, what changes, the concrete maintenance benefit and any behavior affected, highest value first. List apart what should wait because of risk or scope. "Already sufficient" is a valid result.
