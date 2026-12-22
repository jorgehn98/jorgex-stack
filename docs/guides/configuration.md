# Configuración de OpenCode

Cómo montar este entorno en una máquina limpia, aplicar un cambio en una ya configurada y activar un MCP o una skill en un solo proyecto. Todo se hace a mano o con los comandos oficiales de cada herramienta.

La configuración global vive en `~/.config/opencode`. La referencia de cada opción es la [documentación de OpenCode](https://opencode.ai/docs/config).

## Reglas al aplicar configuración

1. Guarda una copia del archivo antes de modificarlo.
2. Fusiona solo las claves que vengan de aquí y conserva el resto, también los comentarios si el archivo es JSONC.
3. Si un valor real difiere del de referencia, déjalo como está e informa de la diferencia.
4. Si un archivo no se puede leer o su JSON es inválido, para e informa; no lo trates como ausente.

## Máquina limpia

### 1. Skills

Sin clon, instálalas con skills.sh:

```sh
npx skills add jorgehn98/jorgex-stack -g
```

Con un clon, enlaza cada skill para que los cambios de `main` se apliquen sin reinstalar. OpenCode lee `~/.agents/skills`. Desde la raíz del clon:

```sh
mkdir -p ~/.agents/skills
for skill in "$PWD"/stack/skills/*/*/; do
  skill="${skill%/}"
  link="$HOME/.agents/skills/$(basename "$skill")"
  if [ -e "$link" ] || [ -L "$link" ]; then
    [ "$(readlink "$link")" = "$skill" ] || echo "ya existe, no lo toco: $link"
  else
    ln -s "$skill" "$link"
  fi
done
```

No uses las dos vías a la vez: `skills add -g` sustituye los enlaces por copias ([detalle](../references/skills-sh.md)). El clon enlazado debe quedarse en `main`, porque cambiarlo de rama cambia también las skills y las instrucciones que está usando OpenCode; para desarrollar, usa un worktree.

### 2. Instrucciones globales

[`stack/system-prompt/AGENTS.md`](../../stack/system-prompt/AGENTS.md) se usa tal cual. Si ya tienes un `~/.config/opencode/AGENTS.md`, guarda antes una copia y pasa lo que sea propio de esa máquina al archivo local.

```sh
ln -s "<ruta-del-repo>/stack/system-prompt/AGENTS.md" ~/.config/opencode/AGENTS.md
```

Sin clon, copia el archivo. Lo que solo vale para una máquina (herramientas instaladas, límites de memoria, la [escalera de modelos](../references/delegation.md#escalera)) va en un archivo aparte que no se versiona, por ejemplo `~/.config/opencode/AGENTS.local.md`, cargado con la opción `instructions`:

```json
{
  "instructions": ["~/.config/opencode/AGENTS.local.md"]
}
```

OpenCode carga esos archivos después de los `AGENTS.md`, suma las entradas de todas las configuraciones e ignora sin avisar los que no existan. Una ruta relativa se busca desde el proyecto abierto, así que en la configuración global usa `~/` o una ruta absoluta ([documentación](https://opencode.ai/docs/instructions#configuration)).

### 3. `opencode.json`

Fusiona [`stack/config/opencode/opencode.json`](../../stack/config/opencode/opencode.json) en `~/.config/opencode/opencode.json`, o en `opencode.jsonc` si es el que ya usas; no mantengas los dos. Lo que no se explica solo:

- `permissions` es una lista ordenada y gana la última coincidencia: por eso `*.env.example` se permite después de los `deny`. Si tu configuración ya tiene `permissions`, no le añadas estas reglas al final: el `allow` de `external_directory` o el de `*.env.example` anularían restricciones tuyas. Enseña la diferencia y pregunta. Qué protegen y qué no, en [límites](../references/runtime-limits.md).
- `update: "auto"` instala las versiones nuevas; el servidor en marcha no cambia hasta que se reinicia.
- `compaction` reserva el 20 % del contexto y conserva los últimos 20.000 tokens.
- `agents.plan.disabled` quita el modo plan nativo, porque planifican `orchestrator` y `to-spec`.
- `worktree.directory` crea los worktrees en `worktrees/` dentro de cada proyecto. Exclúyelo de git.
- `instructions` apunta al archivo local del paso anterior.
- `mcp.servers.browse` solo hace falta si usas Browse; si no, quítalo.

### 4. Cliente de terminal

Fusiona [`cli.json`](../../stack/config/opencode/cli.json) en `~/.config/opencode/cli.json` y copia al mismo directorio [`sounds/`](../../stack/config/opencode/sounds) y [`tui/`](../../stack/config/opencode/tui), que contiene el panel de subagentes registrado en `plugins`.

- Sustituye el `~` de las rutas de sonido por la ruta absoluta de tu HOME: no está comprobado que OpenCode lo expanda ahí. Solo suena `done`; los demás avisos usan `silent.wav` porque un archivo que falta activa el sonido integrado.
- `session.permissions: "autoaccept"` acepta sin preguntar todas las peticiones de permiso. Los `deny` siguen bloqueando.

### 5. Engram y Browse

- **Engram:** instálalo por su canal oficial y ejecuta `engram setup opencode`, que crea su plugin y su MCP. No añadas otro MCP a mano. Si el setup registra el monitor `opencode-subagent-statusline`, retíralo: su lugar lo ocupa el panel de subagentes.
- **Browse:** instala el paquete oficial `@opencode/browse` y su extensión de navegador. No ejecutes `browse install` si ya has fusionado el MCP, porque también escribe la configuración de los agentes. Comprueba la conexión con `browse status`.

### 6. Comprobación

Los JSON se pueden leer, `opencode mcp list` muestra los servidores conectados y una sesión nueva ve las skills y las instrucciones. OpenCode recarga la configuración al guardarla; `/reload` fuerza la recarga.

## Aplicar un cambio en una máquina enlazada

- **Skills e instrucciones globales:** basta con integrar el cambio en `main` y actualizar el clon.
- **Skill nueva:** ejecuta otra vez el bucle de enlaces. **Skill retirada:** borra su enlace, que habrá quedado roto. Quita solo enlaces que apunten a este repositorio; nunca una carpeta ni una skill ajena.
- **Configuración:** cambia el archivo de `stack/config/opencode/` y esta guía si hace falta, y fusiona solo esas claves en el archivo real.

## Un MCP o una skill en un solo proyecto

Cada MCP y cada skill globales ocupan contexto en todas las sesiones. Lo que solo usa un proyecto va en ese proyecto.

**MCP.** Decláralo en el `opencode.json` de la raíz del proyecto, a mano o con `opencode mcp add <nombre> --url <url>` sin `--global`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "design-tool": {
        "type": "remote",
        "url": "https://mcp.example.com/mcp"
      }
    }
  }
}
```

Los servidores remotos usan OAuth por defecto: inicia sesión desde `/mcps`. Si el servidor pide una clave, ponla como `{env:NOMBRE}`, nunca escrita en el archivo. Si estaba en la configuración global, quítalo de allí. Para lo contrario, apagar en un proyecto un MCP global, repite su definición completa con `"disabled": true`, porque la del proyecto sustituye a la global entera ([documentación](https://opencode.ai/docs/mcp-servers#config)).

**Skill.** Guárdala en el proyecto y no en `~/.agents/skills`:

```text
mi-proyecto/
├── opencode.json
└── .opencode/
    └── skills/
        └── product-render/
            └── SKILL.md
```

Si la comparten varios proyectos, déjala en una carpeta común fuera de las rutas globales y añádela en el `opencode.json` de cada uno: `"skills": ["~/shared-skills"]`. Usa `~/` o una ruta absoluta, porque las relativas se resuelven desde el directorio de trabajo y no desde el archivo ([documentación](https://opencode.ai/docs/skills#sources)).

Las dos cosas se heredan hacia abajo: OpenCode busca desde el directorio actual hacia la raíz del disco, así que puestas en una carpeta superior valen para todos los proyectos que contiene.
