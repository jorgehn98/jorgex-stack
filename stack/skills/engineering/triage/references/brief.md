# Delivery brief

The contract handed to `orchestrator` or `implementer` when triage ends in apply. The issue and its discussion are context; the brief is what to build. It may wait days, so it must survive refactors.

## Rules

- Describe behavior and interfaces: types, signatures, config shapes, contracts.
- No file paths and no line numbers; they go stale. Those belong in the triage report, not here.
- Say what, not how. The implementer explores the code and chooses the approach.
- Acceptance criteria are concrete and each one checkable on its own.
- State what is out of scope, to stop adjacent work.
- For a PR, "current behavior" is the state of the diff and the brief says what is left to finish or fix, not how to rebuild it.

## Template

```markdown
## Brief

**Category:** bug / enhancement
**Summary:** one line

**Current behavior:**
What happens now. For a bug, the broken behavior; for an enhancement, the status quo it builds on; for a PR, what the diff already does and where it falls short.

**Desired behavior:**
What must be true afterwards, including edge cases and errors.

**Key interfaces:**
- `Name`: what changes and why

**Acceptance criteria:**
- [ ] criterion 1
- [ ] criterion 2

**Out of scope:**
- what must not change
```

## Weak versus strong

Weak: "Fix the date bug in the handler around line 150."
Strong: "Dates before 1970 are rendered as empty. They should render in ISO format like every other date, and parsing must not change for dates after 1970. Criteria: a pre-1970 date renders; a post-1970 date renders byte for byte as before; a test covers both."
