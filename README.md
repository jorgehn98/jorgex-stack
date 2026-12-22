# JorgeX Stack

Portable agent skills, one set of global instructions and a reference configuration for **OpenCode v2**. This public repository has no CLI, installer or runtime of its own: it is the source of truth that a person or an agent applies by hand.

## Install skills

[skills.sh](https://skills.sh) is the only installation channel for the skills, and it works with any agent it supports. Without `-g`, the CLI installs into the current project; with `-g`, into the user directories.

```sh
npx skills add jorgehn98/jorgex-stack -g
npx skills add jorgehn98/jorgex-stack -g --skill diagnose
```

`engineering` requires `productivity`, because the orchestrator uses `to-spec`, `grilling` and `second-opinion`. skills.sh has no per-category install, so either install the whole repository or add the six `productivity` skills alongside the ones you choose.

skills.sh installs skill folders only. Global instructions, OpenCode settings, Engram and Browse are applied with the [configuration guide](docs/guides/configuration.md), which also explains how to link the skills to a clone so that edits apply immediately.

## Skill catalog

Twenty-three skills live in `stack/skills/<category>/<skill>` and are installed flat by name. [`skills.sh.json`](skills.sh.json) declares the category titles and descriptions.

| Category | Skills |
| --- | --- |
| Engineering (12) | `orchestrator`, `software-factory`, `core-build`, `implementer`, `analyst`, `reviewer`, `triage`, `open`, `diagnose`, `web-performance`, `lean-code`, `project-architect` |
| Productivity (6) | `grilling`, `second-opinion`, `close`, `retro`, `what`, `to-spec` |
| Marketing (4) | `creative-director`, `audiovisual-brand`, `landing-launch`, `organic-growth` |
| Agent tooling (1) | `skill-creator` |

[`orchestrator`](stack/skills/engineering/orchestrator/SKILL.md) is the only source of the development workflow. The three work roles (`implementer`, `analyst`, `reviewer`) are skills, not agent files: they are hidden from the model's catalog and the subagent loads them by name when work is delegated. `reviewer` can also be invoked by hand to review anything, with or without a diff. See [delegation](docs/references/delegation.md).

`software-factory`, `retro`, `what` and `close` run only when the user asks for them.

## Global instructions and configuration

- [`stack/system-prompt/AGENTS.md`](stack/system-prompt/AGENTS.md): the global instructions, in a single file meant to be linked as `~/.config/opencode/AGENTS.md`. Anything specific to one machine goes in a separate local file loaded through the `instructions` option.
- [`stack/config/opencode/`](stack/config/opencode): reference `opencode.json` and `cli.json`, sounds and the subagent panel.

The [configuration guide](docs/guides/configuration.md) covers a clean machine, applying a change to a live installation and enabling an MCP server or a skill in a single project. None of this is a filesystem sandbox: see [runtime limits](docs/references/runtime-limits.md). OpenCode, Engram and Browse are installed and updated through their own official channels.

## Development

```sh
pnpm install --frozen-lockfile
pnpm exec vitest run tests/<file>.test.ts
pnpm test
```

The toolchain is declared in `package.json`. There is no build, typecheck or lint; the `Quality gate` check runs the frozen install and the tests on every pull request. See [testing](docs/references/testing.md).

The `jorgex-stack` npm package is deprecated and receives no further releases.

## References

Written in Spanish.

- [Configuration guide](docs/guides/configuration.md)
- [Runtime limits](docs/references/runtime-limits.md)
- [Delegation](docs/references/delegation.md)
- [skills.sh compatibility](docs/references/skills-sh.md)
- [Skill categories](docs/references/skill-categories.md)
- [Software Factory](docs/references/software-factory.md)
- [Testing](docs/references/testing.md)
- [Historical research](docs/research/README.md): dossiers behind some skills, not runtime dependencies.

## License

MIT for Stack. Skills that adapt third-party material carry its license or attribution in a `NOTICE.md` or `LICENSE.txt`; preserve that file when you copy them.
