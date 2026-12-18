# Verificación proporcional

Implementer posee producción y pruebas. La política de testing y TDD está en [su skill](../../stack/skills/engineering/implementer/SKILL.md): escoger el riesgo real, la protección existente y el seam más cercano; no hacer suites ni snapshots de prosa por ceremonia ni una cadena fija tester/implementer.

## Comandos del repo

```text
pnpm install --frozen-lockfile
pnpm exec vitest run tests/<archivo>.test.ts
pnpm test
```

Vitest ejecuta los tests directamente con el directorio `tests/`; no hay build ni typecheck del producto. `package.json` solo declara `vitest` como dependencia de desarrollo y el script `test`.

## Qué protegen los tests

- `tests/skills-sh.test.ts`: toda skill de `stack/skills/<categoría>/` aparece en su grupo de `skills.sh.json`, sin nombres inexistentes, y `paths` apunta a una carpeta real.
- `tests/manual-skills.test.ts`: `visual-director` y `software-factory` conservan su invocación manual en el frontmatter.
- `tests/role-skills.test.ts`: los cuatro roles son skills portables con solo `name` y `description`, y las skills que resuelven modelos en tiempo de ejecución no fijan IDs de modelo.
- `tests/skill-frontmatter.test.ts`: el YAML de cada `SKILL.md` es válido y la descripción no supera los 1024 caracteres (issue #296), además de los casos de regresión de formato y límite.

Los tests no importan código de producto: leen directamente `stack/skills/**/SKILL.md` y `skills.sh.json`.

## CI

`Quality gate` ejecuta en cada PR solo `pnpm install --frozen-lockfile` y `pnpm test`. Las actions están fijadas por SHA y el checkout no conserva credenciales. No hay publicación npm ni gates de build o typecheck.

Ver [workflow canónico](../../stack/skills/engineering/orchestrator/SKILL.md) y las reglas locales del [AGENTS.md](../../AGENTS.md).
