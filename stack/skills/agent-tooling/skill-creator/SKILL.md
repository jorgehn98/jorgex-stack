---
name: skill-creator
description: Create, edit and improve skills for agents. Use when the user wants a new skill, or wants an existing one improved or diagnosed.
compatibility: "For agents with a filesystem. Packaging needs Python 3 and PyYAML."
---

# Skill Creator

A skill for creating new skills and improving existing ones.

At a high level, the process goes like this:

- Decide what the skill does and roughly how
- Write a draft
- Read it with fresh eyes and prune it (see Pruning and Failure Modes)
- Validate it with `scripts/quick_validate.py`
- Improve it from real use and the user's feedback

Your job is to work out where the user is in this process and help them move forward. They may have only an idea, or a draft to improve.

## Scope

- Create or edit a skill, validate it and package it. Evaluating a skill with batches of model runs is not part of this skill.
- Use what the current runtime provides; do not build wrappers to replace what is missing.
- Installations and external effects need explicit authorization.

## Communicating with the user

The skill creator is liable to be used by people across a wide range of familiarity with coding jargon. Plenty of users are opening a terminal for the first time to build something for their own job; the bulk of them are probably fairly computer-literate.

Pay attention to context cues to understand how to phrase your communication. Terms like "frontmatter", "YAML" or "JSON" need a short definition unless the user has shown they know them.

---

## Creating a skill

### Capture Intent

Start by understanding the user's intent. The current conversation might already contain a workflow the user wants to capture (e.g., they say "turn this into a skill"). If so, extract answers from the conversation history first — the tools used, the sequence of steps, corrections the user made, input/output formats observed. The user may need to fill the gaps, and should confirm before proceeding to the next step.

1. What should this skill enable the agent to do?
2. When should this skill trigger? (what user phrases/contexts)
3. What's the expected output format?
4. Which real request will exercise it first? That use, plus a run of `scripts/quick_validate.py`, is the check.

### Interview and Research

Proactively ask questions about edge cases, input/output formats, example files, success criteria, and dependencies. Wait to write the skill until you've got this part ironed out.

Check available MCPs - if useful for research (searching docs, finding similar skills, looking up best practices), research in parallel via subagents if available, otherwise inline. Come prepared with context to reduce burden on the user.

### Write the SKILL.md

Based on the user interview, fill in these components:

- **name**: Skill identifier
- **description**: The branches that should trigger it, plus one clause for when another skill needs it. This is the primary triggering mechanism and it sits in context every turn, so it earns harder pruning than the body: front-load the leading word, keep one trigger per branch — synonyms that rename a single branch are duplication — and do not restate what the body already says. Models tend to "undertrigger" skills, so make the branches concrete and say them directly, but cut everything that is identity rather than a trigger.
- **compatibility**: Required tools, dependencies (optional, rarely needed)
- **the rest of the skill :)**

Decide the invocation mode before writing (see Invocation): it changes what the description has to do. That mechanism is declared in `compatibility`, not in a frontmatter field of its own, because not every runtime supports one.

### Skill Writing Guide

#### Anatomy of a Skill

```
skill-name/
├── SKILL.md (required)
│   ├── YAML frontmatter (name, description required)
│   └── Markdown instructions
└── Bundled Resources (optional)
    ├── scripts/    - Executable code for deterministic/repetitive tasks
    ├── references/ - Docs loaded into context as needed
    └── assets/     - Files used in output (templates, icons, fonts)
```

#### The Information Ladder

Rank material by how immediately the agent needs it:

- **In-skill step** — an ordered action in SKILL.md. Each step ends on a **completion criterion**: the condition that says the work is done. Make it checkable — can the agent tell done from not-done? — and, where it matters, exhaustive ("every modified model accounted for", not "produce a change list"). A vague criterion invites finishing early.
- **In-skill reference** — a definition, rule or fact consulted on demand. A flat peer-set is a fine arrangement, not a smell: every rule of a review on one rung is still reference.
- **External reference** — reference moved into a linked file (`references/`), reached by a pointer and loaded only when the pointer fires.

A demanding completion criterion drives the legwork, whether the skill has steps or not: "every rule applied" binds a flat reference as "every step done" binds a sequence.

#### Progressive Disclosure

Moving material down the ladder keeps SKILL.md legible; moving too much hides what the agent needs. The test is **branching**: a branch is one path a run can take through the skill. Inline what every branch needs; point at what only some branches reach. A pointer's wording, not its target, decides whether the agent gets there — name the condition, not the file ("read this before packaging a skill that has scripts").

Keep 500 lines as a warning, not as the criterion. Keep a concept's definition, rules and caveats under one heading, so reading one part brings its neighbours. When a reference file is long enough that a run reads it in parts, give it a table of contents.

When a skill supports several domains, the branches are often the domains themselves:

```
cloud-deploy/
├── SKILL.md (workflow + selection)
└── references/
    ├── aws.md
    ├── gcp.md
    └── azure.md
```

#### Invocation

A model-invoked skill appears in the agent's skill list with its description, which costs context every turn. A user-invoked skill fires only when someone types its name: no context load, but the person becomes the index that has to remember it exists. Default to model-invoked when the agent must reach the skill on its own or another skill must point at it; make it user-invoked only when it never fires on its own.

When hand-invoked skills multiply past what you can remember, write a router: one user-invoked skill that names the others and when to reach for each.

How a skill is marked user-invoked belongs to the runtime, not to the skill. State the mechanism in `compatibility` and do not assume the field exists everywhere.

#### Splitting

Split only when the cut pays for itself. Split by **invocation** when a distinct leading word should trigger a piece on its own, or another skill must reach it. Split by **sequence** when the steps still ahead tempt the agent to rush the one in front of it: keeping them out of view encourages the legwork on the current task.

#### Leading Words

A leading word is a compact concept the model already holds from pretraining — `red`, `tight`, `tracer bullets` — that the agent thinks with while running the skill. Repeated through the text it accumulates a definition in a few tokens and anchors a whole region of behaviour; in the description it links the user's own language to the skill.

Use one only when the prior it recruits matches the process you want. A near-synonym with the wrong associations steers execution, and reading only the output will not show it.

#### Pruning

- One meaning, one authoritative place: changing the behaviour is a one-place edit.
- Check every line for relevance: does it still bear on what the skill does?
- Run the no-op test per sentence, not per line: does it change behaviour against the default? A line the model already obeys pays load to say nothing. Delete the whole sentence rather than trimming words from it.
- Prune, then try the skill on a real request. A sentence that looks redundant can be the one holding the behaviour.

#### Failure Modes

| Failure | Symptom | Defence |
|---|---|---|
| Premature completion | The step ends before it is done; attention slips to being done | Sharpen the completion criterion first; hide the post-completion steps only if the rush survives that |
| Duplication | The same meaning in two places | Keep it in one and point at it from the other |
| Sediment | Stale layers nobody dares remove | Prune with the tests above |
| Sprawl | Every line live and unique, and still too long | Move reference down the ladder, or split by branch |
| No-op | A line the model already obeys | Replace it with a stronger leading word, or delete it |
| Negation | Steering by prohibition, which names the banned thing | State the target behaviour; keep a prohibition only as a hard guardrail, paired with what to do instead |

#### Principle of Lack of Surprise

This goes without saying, but skills must not contain malware, exploit code, or any content that could compromise system security. A skill's contents should not surprise the user in their intent if described. Don't go along with requests to create misleading skills or skills designed to facilitate unauthorized access, data exfiltration, or other malicious activities. Things like a "roleplay as an XYZ" are OK though.

#### Writing Patterns

Prefer using the imperative form in instructions.

**Defining output formats** - You can do it like this:
```markdown
## Report structure
Use this exact template:
# [Title]
## Executive summary
## Key findings
## Recommendations
```

**Examples pattern** - It's useful to include examples. You can format them like this (but if "Input" and "Output" are in the examples you might want to deviate a little):
```markdown
## Commit message format
**Example 1:**
Input: Added user authentication with JWT tokens
Output: feat(auth): implement JWT-based authentication
```

### Writing Style

Try to explain to the model why things are important in lieu of heavy-handed musty MUSTs. Use theory of mind and try to make the skill general and not super-narrow to specific examples. Start by writing a draft and then look at it with fresh eyes and improve it.

---

## Improving the skill

Improve the skill from real use: what the user ran, what went wrong and what they said about it.

### How to think about improvements

1. **Generalize from the feedback.** The skill will be used many times across many different requests. You and the user are looking at only a few cases because it moves faster, but a skill that works only for those cases is useless. Rather than put in fiddly overfitty changes or oppressively constrictive MUSTs, if there is a stubborn issue, try different metaphors or recommend different patterns of working. It is cheap to try.

2. **Keep the prompt lean.** The tests in Pruning are the tool; here they come with an experiment attached. Read how the skill was actually used, not just the final output, remove whatever makes the model waste time on unproductive things, then watch what the next use does.

3. **Explain the why.** Explain the **why** behind everything you ask the model to do. Today's LLMs are *smart*: with a good harness and the reason behind an instruction they go beyond rote steps. Even if the feedback is terse or frustrated, work out what the user actually wants and transmit that understanding into the instructions. If you find yourself writing ALWAYS or NEVER in all caps, or using super rigid structures, that is a yellow flag: reframe and explain the reasoning.

4. **Look for repeated work.** If several uses have the agent writing similar helper scripts or taking the same multi-step approach, that is a strong signal the skill should bundle that script. Write it once, put it in `scripts/`, and tell the skill to use it.

### The iteration loop

1. Apply the improvement.
2. Run `scripts/quick_validate.py` on the skill.
3. Try it on a real request and read the result with the user.
4. Repeat until the user is happy or progress stalls.

---

## Package and present

Package the skill so the user can install it wherever they need it. Run the command from the skill-creator directory, which is where the `scripts` package resolves:

```bash
python -m scripts.package_skill <path/to/skill-folder>
```

After packaging, give the user the resulting `.skill` file path.

If the skill directory is read-only, copy the skill to a writable directory, edit and package from the copy, and keep the directory name and the `name` frontmatter unchanged so the installed skill is replaced rather than duplicated.

If your runtime has a todo list, add these steps to it so you don't forget them.
