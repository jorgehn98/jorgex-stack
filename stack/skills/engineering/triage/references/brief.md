# Delivery brief

The contract handed to `orchestrator` or `implementer` when triage ends in apply. The issue and its discussion are context; the brief is what to build. It may wait days, so it must survive refactors.

## Rules

- Describe behavior and interfaces (types, signatures, config shapes, contracts), not how to implement them. The implementer explores the code.
- No file paths and no line numbers; they go stale. Those belong in the triage report.
- For a PR, "current behavior" is the state of the diff, and the brief says what is left to finish or fix.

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
- [ ] criterion, checkable on its own

**Out of scope:**
- what must not change
```
