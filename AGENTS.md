# JorgeX Stack

Repositorio público con skills portables, unas instrucciones globales y la configuración de referencia de OpenCode v2. No hay CLI, instalador ni producto TypeScript: `stack/` es el canon que se aplica a mano siguiendo la [guía de configuración](docs/guides/configuration.md).

## Estructura

- `stack/skills/<categoría>/<skill>`: veinticuatro skills en `engineering`, `productivity`, `marketing` y `agent-tooling`. Catálogo en el [README](README.md); para añadir, mover o retirar una, sigue [categorías](docs/references/skill-categories.md).
- `stack/system-prompt/AGENTS.md`: instrucciones globales, un único archivo pensado para enlazarse tal cual.
- `stack/config/opencode/`: configuración de referencia. Los JSON no llevan comentarios; la guía explica los valores no obvios.
- `docs/guides/` y `docs/references/`: procedimientos, porqué y límites. `docs/research/` es historia: no son instrucciones vigentes ni se reescribe como contrato actual.
- `tests/`: comprueban las skills y `skills.sh.json`.

## Límites

- **Repo público:** ni rutas absolutas de usuario, ni credenciales, ni secciones propias de una máquina, tampoco en ejemplos, dossiers o reportes. Tampoco los modelos o proveedores de una configuración personal; `docs/research/` puede nombrarlos como historia. Las rutas se escriben con `~` y los ejemplos usan marcadores como `<ruta-del-repo>`. En `docs/research/` no entran binarios ni transcripciones.
- **Sin instalador:** no se añaden CLI, scripts de instalación ni actualización de runtimes. skills.sh es el único canal de las skills; Engram y Browse se instalan con sus comandos oficiales.
- **Configuración real:** al aplicar un cambio, copia previa y fusión que preserve lo ajeno. Un valor real que difiere del canon no se pisa: se informa. No se tocan memorias, datos de Engram, vaults ni credenciales.
- **Nada de prometer protecciones:** ninguna configuración de aquí es un sandbox ([límites](docs/references/runtime-limits.md)).
- **Skills ajenas:** no se instalan ni se mantienen. Se puede adaptar material de código abierto en skills propias, con su `NOTICE.md` o `LICENSE.txt`, según el caso. Solo una skill que ya divergió por completo de su origen deja de llevarlo, y lo decide Jorge (hoy, `creative-director`).

## Trabajo

- El flujo de desarrollo tiene una sola fuente: [orchestrator](stack/skills/engineering/orchestrator/SKILL.md).
- Los bugs y mejoras sin desarrollar van a issues de GitHub. `work/` es local y está fuera de git: lo pequeño en `work/README.md` y lo grande en `work/{nombre}/` (PRD, plan y tasks), con el número de su issue en la cabecera. Se borra al terminar.
- El trabajo no trivial va en un worktree dentro de `worktrees/`. El clon principal se queda en `main`, porque las instalaciones enlazadas leen de él.
- Commit y push, según el encargo; merge, solo por orden explícita. La PR sigue en borrador mientras cambia y pasa a Ready tras implementar, verificar y revisar. Antes de integrar, los checks requeridos deben estar en verde sobre el SHA candidato.
- Código, skills, instrucciones globales y `README.md` en inglés; el resto de la documentación y la comunicación, en español.

## Verificación

Siempre pnpm, con la versión que fija `package.json`. No hay build, typecheck ni lint.

```text
pnpm install --frozen-lockfile
pnpm exec vitest run tests/<archivo>.test.ts
pnpm test
```

El check `Quality gate` ejecuta solo la instalación congelada y los tests, con las actions fijadas por SHA y un checkout sin credenciales; no cambies esos pins sin autorización. Qué protege cada test, en [testing](docs/references/testing.md). El paquete de npm está deprecado y no se publica nada.
