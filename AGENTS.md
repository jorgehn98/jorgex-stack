# JorgeX Stack

Repositorio público de skills y configuración de referencia para Claude Code, Codex CLI, OpenCode v2 y Pi oficial. No hay CLI, instalador ni producto TypeScript: `stack/` es el canon que una persona o un agente aplica a mano siguiendo la guía.

## Producto y límites

- **Skills:** veintiséis skills locales en `stack/skills/<categoría>/<skill>`, en cuatro categorías de origen (`engineering`, `productivity`, `marketing`, `agent-tooling`). skills.sh es el único canal de instalación; [`skills.sh.json`](skills.sh.json) describe la agrupación. Los cuatro roles de trabajo son skills que carga el subagente general del runtime, sin agentes propios ni modelos predeterminados. Catálogo: [README](README.md) y [delegación](docs/references/delegation.md).
- **Configuración de referencia:** `stack/config/<runtime>/` guarda fragmentos nativos de Claude Code, Codex, OpenCode y Pi (incluida la extensión local `compact-tools.ts`); `stack/system-prompt/` guarda los módulos de instrucciones globales (`AGENTS.md`, `browser-use.md`, `writing-style.md` y `browse.md`). Los valores reales se explican en la [guía de configuración](docs/guides/configuration.md).
- **Guía para agentes:** [`docs/guides/configuration.md`](docs/guides/configuration.md) tiene dos recorridos: máquina limpia y aplicar un cambio en la máquina real. Al aplicar cambios: copia previa, fusión que preserve valores ajenos, bloques con marcadores `<!-- jorgex:<sección> -->`, puente `@` de Claude y enlaces de skills al repo. No se pisan valores existentes que difieran del canon; se reportan.
- **Sin instalador:** no se añade CLI, script de instalación, menú, operación headless ni actualización de runtimes. Engram, Browse y los paquetes de Pi se instalan con sus comandos oficiales, que la guía lista en orden. Este repo no descarga binarios ni ejecuta setups.
- **Repo público:** nada de rutas absolutas de usuario, modelos, proveedores, tokens, credenciales ni secciones locales de máquina. Las rutas se escriben con `~` y los ejemplos usan marcadores como `<ruta-del-repo>`. No copiar configuración personal ni secretos desde una máquina real.
- **Límites que no se prometen:** ninguna configuración es un sandbox universal; los límites de permisos, Codex y Browse están en [`docs/references/runtime-limits.md`](docs/references/runtime-limits.md). No tocar memorias, datos de Engram, vaults ni credenciales. El dossier histórico de la skill (entonces llamada Visual Director) en `docs/research/visual-director/` es investigación propia, no instrucciones activas; no añadir binarios, transcripciones ni rutas personales a los dossiers ni reescribir historia como contrato actual.
- **Skills ajenas:** no se instalan ni mantienen skills ajenas. Se puede adaptar información de proyectos de código abierto para crear skills propias. Una skill que ya divergió por completo de su origen no lleva `NOTICE` ni referencias a él (decisión de Jorge, 21-dic-2026; hoy solo `creative-director`); las demás conservan el suyo hasta decidirlo.

## Estructura

- `stack/skills/`: las skills, por categoría. No cambiar su contenido salvo lo que exija el test de frontmatter.
- `stack/config/`: archivos de referencia nativos; los JSON no llevan comentarios y la guía explica los valores no obvios.
- `stack/system-prompt/`: módulos de instrucciones globales.
- `docs/guides/configuration.md`: procedimiento para máquina limpia y para aplicar cambios en la máquina real.
- `docs/references/`: porqué, compatibilidad y límites; solo se conserva lo que sigue aportando.
- `docs/research/`: dossiers históricos, fuera del alcance de cambios de producto.
- `tests/`: pruebas de las skills y de `skills.sh.json`, sin importar código de producto.

## Trabajo y verificación

El workflow tiene una sola fuente: [orchestrator](stack/skills/engineering/orchestrator/SKILL.md). Specs formales en `work/{nombre}/tasks/NN.md`, PRD para alcance y plan como único tablero; Engram para historia/decisiones. Implementer posee producción/pruebas y aplica simplificaciones; simplifier siempre lector. Verificación proporcional en [testing](docs/references/testing.md).

Pendientes: bugs y mejoras sin desarrollar van a issues de GitHub. `work/` es local y fuera de git: tareas pequeñas en `work/README.md` y tareas grandes (PRD, plan, tasks) en `work/{nombre}/`, con el número de su issue en la cabecera. Al terminar se borran. Regla completa en el `AGENTS.md` de la carpeta superior (`JorgeX Tech`).

Usar un worktree para trabajo no trivial, dentro de `worktrees/` de la raíz comprobada con Git y excluido localmente; también valen los worktrees nativos del runtime. No sobrescribir trabajo ni usar Git destructivo sin autorización. Mantener PR draft mientras cambia; Ready al final de implementación, verificación y revisión pertinente. Verificar checks requeridos y SHA candidato antes de integrar. Commit/push según autorización del encargo; merge siempre por orden explícita.

**pnpm siempre.** Requisitos en `package.json`; verificar la toolchain preparada antes de aislar HOME y no instalar ni cambiar herramientas implícitamente. Comandos reales:

```text
pnpm install --frozen-lockfile
pnpm exec vitest run tests/<archivo>.test.ts
pnpm test
```

No hay build, typecheck ni lint: los tests leen `stack/skills/**/SKILL.md` y `skills.sh.json` directamente con Vitest. Mantener la validación de frontmatter (YAML válido y descripción de 1024 caracteres como máximo) y las comprobaciones de agrupación, invocación manual y roles portables. Antes de temporales o procesos: teardown automático, plazos acotados y almacenamiento adecuado fuera del repo para HOME/stage; detener solo procesos propios y verificar cleanup, también al fallar. No simular checks verdes.

## CI y publicación

`Quality gate` verifica solo `pnpm install --frozen-lockfile` y `pnpm test`, con actions fijadas por SHA y checkout sin credenciales. El paquete `jorgex-stack` de npm está deprecado y no hay publicación nueva; la fuente de verdad es este repositorio. No editar pins ajenos ni publicar manualmente sin autorización.

Código/identificadores y `README.md` en inglés; resto de documentación y comunicación en español. KISS, YAGNI y lean-code antes de código significativo. Verificar APIs y rutas contra fuentes reales, no inventar contratos ni prometer enforcement de permisos. Cero secretos en código, ejemplos, documentación, logs y reportes. [Referencias](README.md#references).
