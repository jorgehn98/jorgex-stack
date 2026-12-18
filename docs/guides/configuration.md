# Configuración de los runtimes

Esta guía explica cómo reproducir el entorno de este repositorio en una máquina limpia y cómo aplicar un cambio en una instalación ya existente sin un instalador. Todo se hace a mano o con las herramientas nativas de cada runtime; este repositorio no tiene CLI ni ejecuta operaciones por ti.

Las rutas usan `~`. Si una variable nativa cambia el directorio de configuración de un runtime, adapta las rutas de esa sección; los recursos compartidos de skills siguen viviendo en `~/.agents/skills`.

## Fuente de verdad

- [`stack/skills/`](../../stack/skills): veintiséis skills agrupadas en `engineering`, `productivity`, `marketing` y `agent-tooling`. En runtime se instalan planas por nombre.
- [`stack/system-prompt/`](../../stack/system-prompt): módulos de instrucciones globales. `AGENTS.md` va en el bloque `jorgex:system-prompt`, `browser-use.md` en `jorgex:browser`, `writing-style.md` en `jorgex:writing-style` y `browse.md` se añade al final de `jorgex:browser` solo en OpenCode y Pi cuando Browse está disponible.
- [`stack/config/`](../../stack/config): fragmentos de configuración nativa por runtime. Los archivos JSON no llevan comentarios; cada valor se explica en esta guía. Son valores de referencia: al aplicarlos sobre una configuración existente se fusionan sin pisar valores ajenos.
- [`skills.sh.json`](../../skills.sh.json): agrupación de skills para [skills.sh](https://skills.sh).

## Rutas por runtime

| Runtime | Directorio de configuración | Instrucciones globales | Configuración de referencia |
| --- | --- | --- | --- |
| Claude Code | `~/.claude` (`CLAUDE_CONFIG_DIR`) | `~/.agents/AGENTS.md` con puente en `~/.claude/CLAUDE.md` | `~/.claude/settings.json` |
| Codex CLI | `~/.codex` (`CODEX_HOME`) | `~/.codex/AGENTS.md` | `~/.codex/config.toml` |
| OpenCode v2 | `~/.config/opencode` (`OPENCODE_CONFIG_DIR`, `XDG_CONFIG_HOME`) | `~/.config/opencode/AGENTS.md` | `opencode.json` o `opencode.jsonc`, `cli.json`, `sounds/`, `tui/subagents/` |
| Pi oficial | `~/.pi/agent` (`PI_CODING_AGENT_DIR`) | `~/.pi/agent/AGENTS.md` | `settings.json`, `mcp.json`, `extensions/` |

Las skills compartidas van en `~/.agents/skills/<skill>`. Claude Code no lee esa carpeta directamente: usa un enlace por skill en `~/.claude/skills/<skill>` que apunta a `~/.agents/skills/<skill>`.

## Reglas al aplicar configuración

1. Antes de modificar un archivo existente, guarda una copia con la fecha o un nombre reconocible fuera de la carpeta de configuración o junto a ella. Nunca copies credenciales, tokens ni historiales.
2. Fusiona solo las claves o bloques gestionados. Conserva el resto del archivo, sus comentarios y el orden que tenga; si el formato es JSONC, no lo reserialices a JSON puro.
3. No sustituyas permisos, instrucciones ni valores existentes por igualdad ni por ser "los de referencia". Si un valor real difiere del canon, déjalo como está y avisa al usuario con la diferencia concreta.
4. Si un archivo está ilegible, tiene JSON inválido o marcadores ambiguos, detente y repórtalo; no lo trates como ausente.
5. No instales ni actualices runtimes automáticamente. Cada runtime se instala y actualiza por su canal oficial cuando el usuario lo pide.
6. No añadas datos personales, rutas con nombre de usuario, modelos, proveedores ni tokens a este repositorio.

## Bloques de instrucciones

El contenido de cada módulo se copia tal cual, sin los comentarios HTML iniciales si los hubiera, entre estos marcadores:

```markdown
<!-- jorgex:system-prompt -->
...contenido de stack/system-prompt/AGENTS.md...
<!-- /jorgex:system-prompt -->
```

Las secciones son `jorgex:system-prompt`, `jorgex:browser` y `jorgex:writing-style`. Si ya existe un bloque con ese nombre, sustitúyelo completo, conservando el contenido que haya fuera de los marcadores. Si el archivo no existe, créalo con los bloques que correspondan. No dupliques un bloque ni anides uno dentro de otro. Los bloques retirados `jorgex:playwright`, `jorgex:chrome-devtools`, `jorgex:engram-protocol` y `jorgex:browser-control` ya no se usan: elimínalos si aparecen.

En Claude Code hay dos niveles:

- `~/.agents/AGENTS.md` contiene los bloques `jorgex:system-prompt`, `jorgex:browser` y `jorgex:writing-style`.
- `~/.claude/CLAUDE.md` contiene un único bloque `jorgex:system-prompt` que importa el archivo compartido:

```markdown
<!-- jorgex:system-prompt -->
@../.agents/AGENTS.md
<!-- /jorgex:system-prompt -->
```

Conserva cualquier contenido de `CLAUDE.md` fuera de ese bloque. Si el archivo compartido está en otra ruta relativa, ajusta el `@`.

Codex, OpenCode y Pi leen su propio `AGENTS.md`; cada uno recibe los tres bloques directamente. En OpenCode y Pi, el bloque `jorgex:browser` contiene `browser-use.md` y, separado por una línea en blanco, `browse.md`, siempre que Browse esté configurado y disponible. En Claude y Codex no se añade `browse.md`.

## Recorrido 1: máquina limpia

1. **Instala los runtimes** con sus canales oficiales: Claude Code, Codex CLI, OpenCode v2 y/o Pi oficial. Necesitarás Node >= 22.19 si vas a usar Browse.
2. **Instala las skills** con skills.sh:

   ```sh
   npx skills add jorgehn98/jorgex-stack -g
   npx skills add jorgehn98/jorgex-stack -g --skill implementer
   ```

   `-g` instala en los directorios de usuario; sin `-g` se instala en el proyecto actual. `engineering` usa `to-spec`, `grilling` y `second-opinion`, así que marca también `productivity` si eliges skills sueltas: skills.sh no instala por categoría. Si un runtime descubre `~/.agents/skills` (Codex, OpenCode y Pi), no necesita otra copia. Para Claude Code, crea un enlace por skill:

   ```sh
   for dir in ~/.agents/skills/*; do
     name="${dir##*/}"
     ln -s "$dir" ~/.claude/skills/"$name"
   done
   ```

   No crees el enlace si ya existe una skill ajena con ese nombre. Revisa el detalle y las salvedades en [skills.sh](../references/skills-sh.md).
3. **Aplica los bloques de instrucciones** en los archivos que correspondan según la sección anterior: `~/.agents/AGENTS.md` y el puente `~/.claude/CLAUDE.md` para Claude; `~/.codex/AGENTS.md`; `~/.config/opencode/AGENTS.md`; `~/.pi/agent/AGENTS.md`.
4. **Claude Code**:
   - Si `~/.claude/settings.json` no existe, crea el archivo con el [`stack/config/claude-code/settings.json`](../../stack/config/claude-code/settings.json) de referencia. Si existe, no sustituyas su bloque `permissions` ni sus valores; compara y avisa de las diferencias.
   - `permissions.defaultMode` vale `auto`: un clasificador revisa cada llamada a herramienta y pasa a aprobación manual tras bloqueos repetidos. `deny` enumera las variantes de `.env` y las rutas de secretos para `Read` y `Edit`; `.env.example` queda legible porque el `deny` de Claude no admite excepción posterior. `env.ENGRAM_NUDGE_COOLDOWN_SECS` evita que el aviso de guardado de Engram se repita más de una vez por hora. `attribution.commit` y `attribution.pr` vacías evitan firmas automáticas en commits y PR.
   - Instala Engram por su canal oficial (versión 3.7.0 o posterior para Claude) y ejecuta su setup. Usa `--protocol=slim` solo si Engram no registra ya un modo de protocolo para Claude Code; si ya existe, respeta ese modo y no fuerces `slim`. Pasa siempre `--allow-memory-writes`:

     ```sh
     engram setup claude-code --protocol=slim --allow-memory-writes
     claude plugin marketplace update engram
     claude plugin update engram
     ```

     El setup añade las reglas `allow` de las tools de escritura de memoria que el modo automático denegaría, sin `mem_delete` ni `mem_merge_projects`, y registra el MCP oficial; no escribas un MCP de Engram a mano ni dupliques esas reglas.
5. **Codex CLI**:
   - Si `~/.codex/config.toml` no existe, crea el archivo con el [`stack/config/codex/config.toml`](../../stack/config/codex/config.toml) de referencia. Si existe, conserva sus valores y avisa de las diferencias.
   - `approval_policy = "never"` evita preguntas de aprobación y `default_permissions = "jorgex-yolo"` activa el perfil. El perfil hereda `:workspace`, activa la red, permite leer cualquier ruta, escribir en `~` y en el workspace, y deniega `~/.ssh` y `~/.aws`. Codex solo permite denegar directorios y este perfil no protege `.env`, `.npmrc` ni claves sueltas.
   - Codex 0.160 o posterior hace fallar todos los comandos del sandbox si un directorio denegado no existe. Si faltan `~/.ssh` o `~/.aws`, créalos vacíos con modo `700`; no cambies los permisos de uno que ya exista ni crees nada encima de un enlace simbólico:

     ```sh
     mkdir -m 700 ~/.ssh 2>/dev/null || true
     mkdir -m 700 ~/.aws 2>/dev/null || true
     ```

     Comprueba después con `ls -ld ~/.ssh ~/.aws` que ambos son directorios y no enlaces, y que el modo es `700`.
   - Instala Engram y ejecuta su setup oficial. Después actualiza y registra el plugin:

     ```sh
     engram setup codex
     codex plugin marketplace upgrade engram
     codex plugin add engram@engram
     ```

     El setup oficial registra el MCP, los hooks y los archivos de instrucciones de Engram. No dupliques `[mcp_servers.engram]` ni el plugin a mano.
6. **OpenCode v2**:
   - Usa `~/.config/opencode/opencode.json` si no existe; si el usuario ya tiene `opencode.jsonc`, mantén ese archivo y no crees el otro. Si coexisten los dos, detente: el archivo efectivo es ambiguo. Fusiona los valores de [`stack/config/opencode/opencode.json`](../../stack/config/opencode/opencode.json): `permissions` (lista ordenada; `*.env.example` va después de los `deny` porque gana la última coincidencia), `update`, `compaction` (`auto: true`, `buffer: "20%"` reserva ese margen para la compactación y `keep.tokens: 20000`), `formatter`, `lsp`, `worktree.directory`, `agents.plan.disabled: true` (el modo plan nativo no se usa porque la planificación va por las skills `orchestrator`/`to-spec`) y `mcp.servers.browse`. Una configuración existente conserva sus valores; no sustituyas su bloque de permisos.
   - Crea o fusiona `~/.config/opencode/cli.json` con [`stack/config/opencode/cli.json`](../../stack/config/opencode/cli.json). El archivo de referencia escribe las rutas de sonido con `~` para no incluir usuarios; al aplicarlo sustituye `~` por la ruta absoluta del HOME, porque no está verificado que OpenCode expanda `~` en esas rutas. Si el directorio de configuración es otro, ajusta esas rutas. `tabs.mode: "off"` desactiva las pestañas de la TUI; `session.sidebar: "hide"` oculta la barra lateral de sesión. Copia [`stack/config/opencode/sounds/`](../../stack/config/opencode/sounds) y [`stack/config/opencode/tui/subagents/`](../../stack/config/opencode/tui/subagents) en `sounds/` y `tui/subagents/` dentro del directorio de configuración. Los sonidos de referencia son el único audible en `done` y `silent.wav` para los demás alias, para evitar el sonido integrado de reserva. El panel local se registra como `./tui/subagents` en `plugins`.
   - Instala Engram y ejecuta `engram setup opencode`. El setup oficial crea el plugin `plugins/engram.ts` y su MCP; no añadas un MCP de Engram aparte ni dupliques el plugin. Si el setup añade el monitor `opencode-subagent-statusline` a `tui.json` o `cli.json`, retíralo: esta configuración usa el panel `./tui/subagents`.
   - Instala y configura Browse si el usuario lo quiere, según la sección siguiente.
7. **Pi oficial**:
   - Instala los paquetes con el gestor de Pi, en este orden:

     ```sh
     pi install npm:pi-subagents
     pi install npm:@juicesharp/rpiv-ask-user-question
     pi install npm:pi-web-access
     pi install npm:@gotgenes/pi-permission-system
     pi install npm:gentle-engram
     pi install npm:@narumitw/pi-goal
     ```

     Pi es dueño de sus paquetes y su registro; no los fijes a versiones en este repositorio. `gentle-engram` aporta las tools y hooks oficiales de Engram en Pi: no añadas un MCP de Engram ni ejecutes `engram setup pi`.
   - Copia [`stack/config/pi/extensions/compact-tools.ts`](../../stack/config/pi/extensions/compact-tools.ts) a `~/.pi/agent/extensions/compact-tools.ts`; si antes estaba instalado como paquete, ejecuta `pi remove npm:compact-tools` para no cargarlo dos veces. `compact-tools` agrupa actividad y llamadas a herramientas contiguas en bloques desplegables con contadores: pulsar la cabecera abre o cierra el grupo y las respuestas de texto permanecen fuera. Solo cambia la presentación de la TUI; no modifica el contexto, las respuestas, los tokens ni los componentes almacenados, y no añade comandos, tools, tema ni servicio ni actúa en sesiones RPC/JSON. Usa componentes y campos internos de la TUI, así que si el host cambia o no encuentra el contenedor esperado deja la vista nativa, restaura sus handlers al descargar o recargar y no promete compatibilidad con todas las versiones de Pi. Sin configuración está habilitada; para desactivarla escribe `{ "enabled": false }` en `~/.pi/agent/extensions/compact-tools/config.json` (una configuración inválida avisa y mantiene el rendering nativo).
   - Fusiona [`stack/config/pi/settings.json`](../../stack/config/pi/settings.json) en `~/.pi/agent/settings.json`: solo la hoja `subagents.agentOverrides.delegate.inheritSkills = true`, necesaria porque los subagentes integrados de `pi-subagents` arrancan con `inheritSkills: false`. Si la hoja ya existe con otro valor, conserva el valor existente y avisa.
   - Fusiona [`stack/config/pi/mcp.json`](../../stack/config/pi/mcp.json) en `~/.pi/agent/mcp.json`: `mcpServers.browse` con `{ "command": "browse", "args": ["mcp"] }`.
   - Crea `~/.pi/agent/extensions/pi-permission-system/config.json` con [`stack/config/pi/extensions/pi-permission-system/config.json`](../../stack/config/pi/extensions/pi-permission-system/config.json) solo si no existe. `yoloMode` aprueba las peticiones y conserva los `deny` explícitos; `path` deniega las rutas de secretos y vuelve a permitir `*.env.example`. No reescribas una política existente.
   - Crea `~/.pi/agent/extensions/subagent/config.json` con `{ "timeoutMs": 7200000 }` (dos horas) solo si el campo `timeoutMs` no existe; conserva cualquier otro valor y el resto de campos.
   - Instala y configura Browse si el usuario lo quiere, según la sección siguiente.
8. **Browse (solo OpenCode y Pi)**:
   - Requiere Node >= 22.19 y el paquete oficial `@opencode/browse` (por ejemplo, `pnpm add -g @opencode/browse@latest` o el gestor que use el usuario) más la extensión de Chrome Web Store emparejada con el relay local. Si `browse` ya está en el `PATH`, no instales otra copia ni la actualices desde esta guía; se actualiza con `browse update` o con su gestor.
   - No ejecutes `browse install` cuando vayas a aplicar el MCP a mano: el instalador del proveedor también escribe configuración de agentes. Instala el binario y la extensión, y configura el MCP `browse` en `opencode.json` o `pi/mcp.json` como se ha indicado arriba.
   - Si ya existe un MCP `browse` configurado y no equivale al launcher nativo (remoto, deshabilitado u otro comando), consérvalo intacto, no añadas la guía `browse.md` al bloque `jorgex:browser` y explica que Browse queda bajo la configuración del usuario.
   - `browse doctor` y `browse status` diagnostican la instalación y la conexión. El relay, la extensión y el emparejamiento pertenecen al proveedor; no los vigiles ni los inicies por tu cuenta. No hay fallback a Playwright ni a DevTools.
9. **Verifica** que los JSON y TOML parsean, que cada bloque tiene sus dos marcadores sin duplicados, que los archivos de sonido y el panel están en su ruta y que `pnpm test` pasa en este repositorio. Si tocaste Browse, ejecuta `browse doctor` y `browse status`. No afirmes que un runtime carga las skills o aplica los permisos sin comprobarlo en el host.

## Recorrido 2: aplicar un cambio en la máquina de Jorge

En la máquina real las skills de Stack no son copias de skills.sh: son enlaces simbólicos al clon del repositorio. Editar una skill en `main` del repo ya la aplica; no hay que ejecutar ningún instalador ni copiar archivos a mano.

1. **Edita el canon en el repositorio.** Una skill se cambia en `stack/skills/<categoría>/<skill>/`; las instrucciones globales en `stack/system-prompt/`; los valores de configuración de referencia y su explicación en `stack/config/` y esta guía. No cambies el contenido de una skill para adaptarla a la máquina: la máquina se adapta al canon o se reporta la diferencia.
2. **Skills:** comprueba que `~/.agents/skills/<skill>` es un enlace simbólico a `<ruta-del-repo>/stack/skills/<categoría>/<skill>` y que `~/.claude/skills/<skill>` apunta a `~/.agents/skills/<skill>`. No ejecutes `skills add -g` sobre esas rutas: la CLI de skills.sh sobrescribe el enlace o la copia con un directorio copiado. Si hace falta crear o reparar un enlace, usa `ln -s` y conserva las skills ajenas.
3. **Instrucciones:** actualiza solo el interior del bloque `jorgex:<sección>` correspondiente en los archivos enumerados en «Bloques de instrucciones». Conserva el texto ajeno que haya fuera de los marcadores y no toques los bloques de otras secciones. En Claude Code, actualiza `~/.agents/AGENTS.md` y comprueba que el puente `@../.agents/AGENTS.md` de `~/.claude/CLAUDE.md` sigue resolviendo. Retira los bloques legacy si aparecen.
4. **Configuración nativa:** si el cambio modifica un valor de referencia, actualiza el JSON o TOML de `stack/config/<runtime>/` y esta guía, y después aplica solo esas claves en la configuración real del runtime. Haz copia previa del archivo afectado. Preserva claves ajenas, comentarios de JSONC y secciones de TOML que no gestiones. Si el valor real difiere del canon, no lo pises: deja el existente y presenta la diferencia al usuario para que decida.
5. **Engram, Browse y paquetes de Pi:** si el cambio está en una integración, aplica los comandos oficiales de la sección de máquina limpia (`engram setup …`, `claude plugin …`, `codex plugin …`, `pi install npm:…`, `browse doctor`/`browse status`). No copies credenciales ni configuración personal entre máquinas. Para actualizar un runtime, usa su comando oficial solo si el usuario lo pide.
6. **Verifica y reporta** qué archivos cambiaste, qué claves quedaron intactas por diferir y el resultado de `pnpm test` en el repo. Si un paso nativo falla a medias, deja constancia del estado parcial; no lo ocultes ni reintentes en bucle.

## Límites que conviene conocer

Los límites de los permisos, del sandbox de Codex, de la extensión de permisos de Pi y de Browse están reunidos en [límites de permisos y navegador](../references/runtime-limits.md), para no prometer protecciones que el runtime no da. La delegación y la visibilidad de skills en Pi están en [delegación](../references/delegation.md).
