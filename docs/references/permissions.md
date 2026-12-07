# Permisos

## Política

- Trabajo ordinario sin prompts de aprobación (Claude, en modo automático, los pide tras bloqueos repetidos): lectura, edición, shell, red y herramientas.
- Únicos denies de Stack: lectura y edición de rutas de secretos.
- Claude Code: el setup oficial de Engram, lanzado por Stack con `--allow-memory-writes`, añade `allow` para sus doce tools de escritura de memoria en los dos prefijos MCP, porque el modo automático deniega las llamadas cuyo input reescribe el hook de Engram. Quedan fuera `mem_delete` y `mem_merge_projects`; el hook sigue validando la sesión. [Detalle](claude-code-limits.md).
- Los roles de análisis no modifican archivos ni ejecutan shell: es una instrucción de la skill, no una frontera que Stack imponga. La política no autoriza merges, publicaciones ni ampliar el encargo.
- No es un sandbox: un proceso arbitrario puede leer lo que las reglas de herramientas no ven, y el agente puede editar su propio archivo de política, que dejaría de aplicarse en la sesión siguiente. Cero credenciales en ejemplos, fixtures y logs.

## Secretos denegados

`.env` y sus variantes, `.ssh/`, `.aws/credentials`, `.npmrc`, `.git-credentials`, `id_rsa`, `id_ed25519`, `*.pem`, `*.key`. `.env.example` queda legible.

Esta lista aplica a Claude, OpenCode y Pi; Codex es la excepción descrita abajo.

- **Claude** enumera variantes concretas: `.env`, `.env.local`, `.env.*.local`, `.env.dev`, `.env.development`, `.env.prod`, `.env.production`, `.env.staging`, `.env.test`. Otras, como `.env.ci` o `prod.env`, no quedan cubiertas.
- **OpenCode y Pi** usan comodines: cubren cualquier `.env.*`, pero también deniegan archivos como `config.env.ts`, `public.key` o `id_rsa.pub`.
- `.envrc` y `.aws/config` quedan legibles en todos.
 OpenCode y Pi comparten la lista de `src/lib/canonical.ts` (`*` también casa `/`; gana la última coincidencia). Claude usa su propia sintaxis en `stack/config/defaults.json`.

## Por runtime

| Runtime | Configuración fresh | Alcance del deny | Límite |
|---|---|---|---|
| Claude Code | `defaultMode: auto` (un clasificador revisa cada llamada a herramienta), `deny` de `Read`/`Edit` | Tools de archivo y comandos de shell reconocidos (`cat`, `head`, `tail`, `sed`, `tee`, redirecciones) | Deny gana siempre y no admite excepción: las variantes de `.env` se enumeran en vez de usar `.env.*`. [Límites](claude-code-limits.md) |
| Codex | `approval_policy = "never"` y perfil `jorgex-yolo`: lectura global, escritura en HOME y workspace, red activa, deny de `~/.ssh` y `~/.aws` (se crean vacíos si faltan) | Sandbox del proveedor: cubre cualquier comando | **No protege `.env`, `.npmrc` ni claves sueltas.** No es bypass: fuera de HOME y de los temporales que abre el propio sandbox no escribe |
| OpenCode v2 | `external_directory` permitido, `read`/`edit` denegados sobre secretos, cliente `autoaccept` | Tools `read` y `edit` | Shell no pasa por estas reglas. El adapter exige major 2; el canal dev (`opencode v0.0.0-dev-<build>`) cuenta como 2 |
| Pi | `yoloMode: true`, `*` y `bash` permitidos, `path` denegado sobre secretos | Todas las tools y rutas dentro de comandos bash | Depende de que cargue `@gotgenes/pi-permission-system`; que `yoloMode` conserve los deny explícitos está contrastado con la documentación del proveedor en la versión 35.0.2, no con un test propio. Doctor lee el JSON y no certifica enforcement |

**Codex:** solo se deniegan directorios. Con Codex CLI 0.158.0 y bubblewrap 0.12 se reprodujo que dos o más archivos denegados existentes hacen fallar todos los comandos del sandbox (`bwrap: Can't write data to file …: Bad file descriptor`), y `":root" = "write"` no arranca; un directorio denegado funciona. La lista de archivos se ampliará cuando el proveedor lo corrija, tras repetir la prueba con `codex sandbox -P jorgex-yolo`. Algunas herramientas pueden chocar con el sandbox (sockets de Docker, escrituras fuera de HOME).

**Codex, directorios denegados ausentes:** con Codex CLI 0.160.1 un directorio denegado que no existe hace fallar todos los comandos del sandbox (`bwrap: Destination is not a file <ruta>`); con 0.158.0 funcionaba. Un directorio existente, aunque esté vacío, funciona y se deniega. Por eso, al aplicar la configuración en una instalación real (Instalar/configurar o Actualizar, unidad completa o Configuración), Stack crea los que falten (`~/.ssh`, `~/.aws`) vacíos y con modo 700, y lo avisa. Lo hace en dos casos: al sembrar el perfil fresh, y cuando el `config.toml` existente se conserva pero tiene activo `default_permissions = "jorgex-yolo"` y ese perfil sigue denegando un directorio ausente. El segundo caso repara las máquinas sembradas por versiones que aún no los creaban, antes de que el mismo Aplicar actualice Codex; los permisos del `config.toml` conservado no se modifican.

No cambia los permisos de un directorio que ya exista, no crea nada sobre un enlace simbólico colgante, ni con otro perfil activo, ni si el perfil ya no deniega esa ruta, ni en dry-run, ni al aplicar solo skills, y no los retira al desinstalar.

Doctor avisa cuando `default_permissions = "jorgex-yolo"` sigue denegando uno de esos directorios y este no existe (por ejemplo, si se borró después), sin repararlo: es de solo lectura. Se repara aplicando la configuración o a mano:

```text
mkdir -m 700 ~/.aws
```

La alternativa es quitar esa línea `deny` del perfil en `config.toml`, tras un backup. La prueba del perfil (`codex sandbox -P jorgex-yolo -C <workspace> -- echo ok`) debe repetirse contra la versión de Codex que quede **después** de `codex update`, no contra la anterior: aplicar la configuración actualiza Codex justo después de sembrar el perfil.

## Preservación

- Se siembra solo en configuración ausente o vacía, con aviso.
- Una configuración existente no se reescribe: en Claude y Pi se conserva byte a byte. Si difiere del default se avisa sin volcar contenido; Stack no ofrece reemplazo: edítala a mano después de un backup. Excepción en Claude: las reglas `allow` de escritura de memoria las añade el setup oficial de Engram (con `--allow-memory-writes`), tras el backup `engram-setup` de `settings.json`; repetir el setup es idempotente (mismas 24 entradas, `settings.json` idéntico).
- Pi: la política se crea solo si el archivo no existe. Una instalación que no la tenga pasa del default del proveedor (preguntar) a `yoloMode` la próxima vez que se aplique la configuración.
- Desinstalar no retira los permisos sembrados en ningún runtime: el modo automático de Claude, las reglas `allow` de Engram, el perfil de Codex y la política de Pi permanecen hasta que se editen a mano.
- Configuración inválida, ilegible o en conflicto bloquea la unidad. [Retirada](../../README.md#preservation-and-removal).

## Roles

- Los cinco roles son skills; Stack no crea agentes ni aplica permisos por rol.
- `analyst`, `reviewer`, `security-auditor` y `simplifier` deben limitarse a leer: es una instrucción de la skill. El subagente general conserva las tools del padre, incluidos shell y escritura.
- El shell no queda cubierto por los denies de lectura y edición de secretos, así que un rol de análisis que ejecute comandos puede leer rutas que esas reglas deniegan. El orchestrator comprueba `git status` después de un lector.
- Codex hereda el sandbox del padre. Ningún runtime aísla por rol.
