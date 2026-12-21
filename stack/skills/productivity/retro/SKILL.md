---
name: retro
description: Review workflow friction in a session or task when the user explicitly requests a retrospective. Propose evidence-based improvements without changing instructions or tooling automatically.
---

# Retro

Run only on explicit request. A retrospective is not a phase after every task.

## Scope

- Use the named session or the current conversation. If the user names a wider scope, it is also valid: several related sessions, a Kanban task, a skill with its uses over a period, a procedure or automation, a set of instructions, or a project or profile. Read only the histories and files the user points to.
- Do not browse unrelated private histories or invent measurements.

## Friction to look for

- Repeated handoffs and growing worker context.
- Reasoning spent before useful evidence.
- Repeated skill loads and blind retries.
- Speculative tests and expensive fixtures.
- Missing cleanup.
- Human waiting, command duration and model latency, kept separate.
- Escapes: a defect found late (after review, by CI or by the user). Name the layer that should have caught it (test, check, reviewer rule or project instruction) and why it did not.

## Instructions and skills under review

For each instruction or skill in scope, ask: what does the agent need to know that it would not know alone, which concrete error it prevents, which tool or resource it needs, how the result is checked, and what happens if it is removed. If removing it neither worsens the result nor adds a relevant risk, propose removing it. Also flag:

- Rules that explain general model knowledge, or duplicate another file (`AGENTS.md`, skills, docs).
- Obsolete procedures, history embedded in instructions, and specific examples turned into universal rules.
- Data that should be read live, procedures that should be a script, rules that belong to another agent, and skills that could be disabled.

## Before recommending

- Check existing instructions and tools first: global instructions, skills and the project's guides. If a rule already exists, find out why it was not effective instead of duplicating it. If a proposal contradicts a rule in force, name that rule and propose changing it or drop the proposal.
- Compare equivalent bounded tasks before recommending a global model or effort change.
- Prefer deletion, consolidation, a better division of responsibility or a tooling fix over a new process rule. A process rule that stands in for a missing tool or rule names it, so it is removed when that gap closes.
- Do not add checks, agents, dependencies or permissions automatically.

## After applying

Only when the user authorized the changes: check that the original problem is solved, that no other procedure broke, that no important restriction was lost, and compare the size of the instructions before and after, with the evidence of the improvement.

## Output

The few changes most likely to help, each with its evidence, expected benefit and uncertainty. For an escape, the smallest change that would have caught it, or none when no cheap one exists. Proposals need normal approval before implementation. End by asking the user which proposals to apply, naming them, so none is left assumed applied; when a subagent or script runs it, return the report without that question and let whoever launched it ask.
