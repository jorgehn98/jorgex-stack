---
name: retro
description: Retrospective of a session, task, skill or procedure, with evidence-based improvements to propose. Use only when the user explicitly asks for one.
---

# Retro

Run only on explicit request; it is not a phase after every task.

## Scope

Use the named session or the current conversation. The user may name something wider: related sessions, a board task, a skill and its uses, an automation, a set of instructions or a project. Read only the histories and files they point to, and do not invent measurements.

## Friction to look for

- Repeated handoffs, growing worker context, repeated skill loads and blind retries.
- Reasoning spent before useful evidence.
- Speculative tests, expensive fixtures and missing cleanup.
- Human waiting, command duration and model latency, kept separate.
- Escapes: a defect found late, by CI or by the user. Name the layer that should have caught it (test, check, reviewer rule or project instruction) and why it did not.

## Instructions and skills under review

For each one ask what the agent would not know without it, which concrete error it prevents, how its result is checked and what happens if it is removed. If nothing gets worse, propose removing it. Also flag:

- General model knowledge, and rules duplicated in another file.
- Obsolete procedures, embedded history and one example turned into a universal rule.
- Data that should be read live, procedures that should be a script, rules that belong to another agent and skills that could be disabled.

## Before recommending

- Check the instructions and tools that already exist. If a rule was there, find out why it did not work instead of duplicating it. If a proposal contradicts a rule in force, name the rule and propose changing it, or drop the proposal.
- Compare equivalent bounded tasks before recommending a global model or effort change.
- Prefer deletion, consolidation or a tooling fix to a new process rule. A rule that stands in for a missing tool names it, so it goes when the gap closes.

## Output

The few changes most likely to help, each with evidence, expected benefit and uncertainty. For an escape, the smallest change that would have caught it, or none if there is no cheap one.

Change nothing without approval. End by asking which proposals to apply, naming them, so none is assumed applied. If a subagent or script runs this, return the report without the question and let whoever launched it ask.

After applying the approved ones, check that the original problem is solved, that no other procedure or important restriction was lost, and compare the size of the instructions before and after.
