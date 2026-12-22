# Verificación

La política de pruebas está en la skill [implementer](../../stack/skills/engineering/implementer/SKILL.md). Este repositorio no tiene código de producto: los tests leen directamente las skills y `skills.sh.json`, sin build ni typecheck.

```text
pnpm install --frozen-lockfile
pnpm exec vitest run tests/<archivo>.test.ts
pnpm test
```

## Qué protegen los tests

- `tests/skills-sh.test.ts`: cada skill aparece en el grupo de su categoría, sin nombres inexistentes, y `paths` apunta a una carpeta real.
- `tests/skill-frontmatter.test.ts`: el YAML de cada `SKILL.md` es válido y la descripción no supera los 1024 caracteres (issue #296).
- `tests/manual-skills.test.ts`: las skills de invocación manual siguen declarándola en su frontmatter.
- `tests/role-skills.test.ts`: los roles son skills portables y las skills que eligen modelo al ejecutarse no fijan ninguno.

El check `Quality gate` ejecuta en cada PR la instalación congelada y `pnpm test`.
