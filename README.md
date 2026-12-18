# JorgeX Stack

Shared skills and reference configuration for **Claude Code, Codex CLI, OpenCode v2 and official Pi**. This repository is public and has no CLI, installer or runtime of its own: it holds the source of truth for the skills and for the native configuration that a person or an agent applies by hand.

## Install skills

[skills.sh](https://skills.sh) is the only installation channel for the skills. Without `-g`, the CLI installs into the current project; with `-g`, into the user directories.

```sh
npx skills add jorgehn98/jorgex-stack -g
npx skills add jorgehn98/jorgex-stack -g --skill implementer
```

`engineering` requires `productivity`, because the orchestrator uses `to-spec`, `grilling` and `second-opinion`. skills.sh has no per-category install, so either install the whole repository or add the six `productivity` skills alongside the ones you choose.

skills.sh installs skill folders only. Global instructions, runtime configuration, Engram, Browse and the Pi packages are applied following the [configuration guide](docs/guides/configuration.md). To work on the skills and have edits apply immediately, link the skills to a clone of the repository as described in the same guide.

## Skill catalog

Twenty-six skills live in `stack/skills/<category>/<skill>` and are installed flat by name. The category titles and descriptions are declared in [`skills.sh.json`](skills.sh.json).

### Engineering

Workflow, review, diagnosis and lean-code skills for implementing changes:

`orchestrator`, `software-factory`, `core-build`, `implementer`, `analyst`, `reviewer`, `simplifier`, `xreview`, `triage`, `open`, `diagnose`, `web-performance`, `lean-code`, `project-architect`.

### Productivity

Focused thinking and session skills: spec, clarify, review and close:

`grilling`, `second-opinion`, `close`, `retro`, `what`, `to-spec`.

### Marketing

Landing pages, organic growth, visual direction and audiovisual brand:

`visual-director`, `audiovisual-brand`, `landing-launch`, `organic-growth`.

### Agent tooling

Build and improve skills and MCP servers:

`skill-creator`, `mcp-builder`.

### Roles and workflow

The four work roles (`implementer`, `analyst`, `reviewer`, `simplifier`) are portable skills, not agent files. The runtime's primary agent loads `orchestrator` and, when delegating, uses its general subagent and tells it which role skill to load. The level-to-model ladder lives in the user's global instructions for each runtime; see [delegation](docs/references/delegation.md).

The canonical workflow is [orchestrator](stack/skills/engineering/orchestrator/SKILL.md). `software-factory`, `visual-director`, `retro`, `what` and `close` keep explicit manual invocation limits: `software-factory` only starts on request and stops at a draft PR, and `close` runs only when the user invokes it or asks to close the session.

The [active Visual Director](stack/skills/marketing/visual-director/README.md) is portable. The [historical Visual Director dossier](docs/research/visual-director/README.md) is research history, not a runtime dependency. The same applies to the [Landing Launch dossier](docs/research/landing-launch/README.md), built with material from Marketing Skills (MIT), whose notice ships in [stack/skills/marketing/landing-launch/NOTICE.md](stack/skills/marketing/landing-launch/NOTICE.md), and the [Project Architect dossier](docs/research/project-architect/README.md), whose decision record template derives from MADR (`MIT OR CC0-1.0`), noted in [stack/skills/engineering/project-architect/NOTICE.md](stack/skills/engineering/project-architect/NOTICE.md). Other reference files in Landing Launch and Organic Growth adapt Marketing Skills (MIT), enumerated in their notices ([Organic Growth notice](stack/skills/marketing/organic-growth/NOTICE.md)).

## Configuration and integrations

The repository keeps what is needed to reproduce the environment without an installer:

- [`stack/config/`](stack/config): native reference fragments for `claude-code`, `codex`, `opencode` (server config, client config, sounds and the subagent panel) and `pi` (settings, MCP and extensions).
- [`stack/system-prompt/`](stack/system-prompt): global instruction modules for the `system-prompt`, `browser` and `writing-style` blocks, plus the `Browse` guidance appended to the browser block in OpenCode and Pi.

| Runtime | What the guide applies |
| --- | --- |
| Claude Code | Skill links, `~/.agents/AGENTS.md` with an `@` bridge in `~/.claude/CLAUDE.md`, fresh permissions in `settings.json` and the official Engram setup. |
| Codex CLI | Shared skills, global instructions, permissions profile in `config.toml` and the official Engram plugin, hooks and MCP. |
| OpenCode v2 | Shared skills, global instructions, `opencode.json`, `cli.json`, sounds, `./tui/subagents`, official Engram plugin and Browse. |
| Official Pi | Shared skills, global instructions, `settings.json`, `mcp.json`, permission policy, subagent timeout, official Pi packages, `gentle-engram`, the local `compact-tools` extension and Browse. |

The step-by-step procedure for a clean machine and for applying a change to a live installation is in the [configuration guide](docs/guides/configuration.md), written in Spanish. The guide also lists the official commands for Engram, Browse and the Pi packages, the `<!-- jorgex:<section> -->` markers that delimit each managed instruction block, and how to merge configuration without overwriting existing values.

Limits of the permission rules, the Codex sandbox, the Pi permission extension and Browse are collected in [runtime limits](docs/references/runtime-limits.md). No configuration here is a universal filesystem sandbox. Never copy credentials, tokens or personal paths into this public repository.

The repository does not update runtimes, download binaries or touch Engram memories. Each runtime, Engram and Browse are installed and updated through their own official channels when the user asks.

## Repository layout

- `stack/skills/`: the twenty-six skills, organized by category.
- `stack/config/`: runtime configuration references.
- `stack/system-prompt/`: global instruction modules.
- `skills.sh.json`: skill groupings for skills.sh.
- `docs/guides/`: procedures for agents.
- `docs/references/`: rationale and compatibility notes.
- `docs/research/`: historical research dossiers, not runtime dependencies.
- `tests/`: checks for skills, frontmatter and skills.sh groupings, run with Vitest.

## Deprecated npm package

The `jorgex-stack` npm package is deprecated. It receives no further releases and has no CLI or interactive menu; use this repository as the source of truth, install skills with [skills.sh](https://skills.sh) and configure runtimes with the [configuration guide](docs/guides/configuration.md).

## Development and CI

```sh
pnpm install --frozen-lockfile
pnpm exec vitest run tests/<file>.test.ts
pnpm test
```

The toolchain is declared in `package.json`; Actions use Node 24 and pnpm 11.1.1. There is no build, typecheck or lint of product code. `Quality gate` runs the frozen install and the test suite on every pull request. See [testing](docs/references/testing.md).

## References

Reference documents are written in Spanish.

- [Configuration guide](docs/guides/configuration.md)
- [Runtime limits](docs/references/runtime-limits.md)
- [Delegation](docs/references/delegation.md)
- [skills.sh compatibility](docs/references/skills-sh.md)
- [Skill categories](docs/references/skill-categories.md)
- [Software Factory](docs/references/software-factory.md)
- [Workflow entry point](docs/references/sdd-workflow.md)
- [Testing](docs/references/testing.md)
- [Historical research](docs/research/README.md)

## License

MIT for Stack. Preserve the licenses and attribution included with skills and third-party material. The dossier keeps the project's own historical research; the external material it analyzes is not part of the repository.
