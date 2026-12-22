---
name: skill-creator
description: Create, edit, prune or diagnose agent skills. Use when the user wants a new skill, wants to turn a workflow into one, or an existing skill triggers badly, is too long or does not change behaviour.
license: Apache-2.0, modified from the upstream skill. Terms in LICENSE.txt
compatibility: The validator needs Python 3 and PyYAML.
---

# Skill Creator

A skill earns its place by changing what the model would do on its own. Write only that.

## Before writing

Take the intent from the conversation first (steps followed, corrections the user made, formats used) and ask only for what is missing: what it must enable, when it must fire, what it produces, and which real request will exercise it first. Prefer extending an existing skill to creating one that overlaps with it.

What deserves a line: the owner's own decisions, limits on permissions, spending and security, verified traps, thresholds and steps the model tends to skip, formats another skill consumes, and gates with their reason. General knowledge, volatile facts the text itself says to check, and repeated motivation do not.

## Description

It is in context every turn and it is what makes the skill fire, so it holds triggers, not identity. One concrete trigger per branch, in the words the user would say; synonyms of the same branch are duplication. Do not summarize the body. Add what it is not for only when it competes with another skill. One line of YAML, quoted if it contains a colon followed by a space.

## Visibility

- **Visible** (default): the agent must reach it on its own.
- **Hidden**: it only runs when the user names it, or another skill or a delegation loads it by name. It then costs no context. In OpenCode, declare it in the frontmatter; the skill leaves the catalog but still loads by its exact ID:

  ```yaml
  metadata:
    opencode/autoinvoke: false
  ```

  Other runtimes may ignore the field, so a skill that must stay manual also says so in its description. Where a delegation needs a hidden skill, write "load the skill `<id>` with the skill tool", with the exact ID: a looser mention ("follow the skill X") may not load it.

## Body

- **Checkable completion.** Each step ends on a condition that tells done from not done, exhaustive where it matters ("every modified model accounted for", not "produce a change list"). A vague one invites finishing early.
- **Inline what every run needs; move to `references/` what only some runs reach.** The pointer names the condition, not just the file: "read this before migrating data".
- **One home per rule.** If another skill owns it, name that skill instead of repeating it.
- Give the reason with the instruction, so the model can apply it to cases you did not foresee. State the behaviour you want; keep prohibitions for hard limits.
- Bundle a script in `scripts/` when several uses end up writing the same one.
- Nothing in a skill may surprise the user given its description, and it never widens permissions: installations and external effects still need authorization.

## Prune

Apply the no-op test to each sentence, not each line: would a frontier model behave differently without it? If not, delete the whole sentence instead of trimming words.

Then check the opposite risk: a sentence that looks redundant can be the one holding the behaviour. Before closing an edit, go through the old text and account for every limit, permission, gate or trap that disappeared.

## Check

1. Run the validator, from any directory: `python3 <skill-creator>/scripts/quick_validate.py <skill-folder>`.
2. Check that relative links resolve and that other skills do not cite a name or path you changed.
3. Try the skill on a real request and read how it was used, not only the result. Generalize from what failed instead of patching that single case. Batches of model evaluations are out of scope.

Done when the validator passes, links and references resolve, and the real request behaved as intended, or you have said that it was not tried.
