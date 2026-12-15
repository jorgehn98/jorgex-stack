# Delegación por niveles

Los cuatro roles de trabajo (`implementer`, `analyst`, `reviewer`, `simplifier`) son skills, no agentes. El principal de cada runtime carga `orchestrator` y, cuando delega, lanza el subagente general del runtime y le dice qué skill de rol cargar.

El orchestrator declara un nivel por rol y, cuando hace falta, un esfuerzo. El nivel no codifica un modelo: esta página solo fija cómo se resuelve y dónde vive la escalera.

## Escalera

La correspondencia `nivel → modelo` (y, si aplica, esfuerzo) vive en tus instrucciones globales de cada runtime, no en Stack. El formato es libre mientras nombres los cuatro niveles; el orchestrator aplica la tabla tal como la hayas escrito. Ejemplo:

```text
## Delegación
N1 = haiku
N2 = sonnet
N3 = opus / effort high
N4 = fable / effort medium
```

En OpenCode el modelo y la variante van en un solo campo (`provider/model#variante`); en Codex son `model` y `model_reasoning_effort`; en Pi, `model` y `thinking`; en Claude Code la tool de agente acepta `model` y `effort` por invocación.

- Si la escalera no está definida, el hijo hereda el modelo del principal y el orchestrator lo dice una vez. No inventa IDs ni prueba acceso.
- Stack no descubre catálogos, no guarda modelos por agente y no impone un modelo al principal.

## Revisión cruzada

La línea es opcional. `xreview` revisa un candidato grande o de riesgo alto con el mismo `reviewer` en dos modelos de proveedores distintos. Como la escalera, la elección vive en tus instrucciones globales y no en Stack, que no guarda modelos ni los descubre al instalar. Una línea basta; el formato es libre:

```text
## Revisión cruzada
Modelos = <proveedor>/<modelo>, <otro proveedor>/<modelo>, mismo esfuerzo en los dos
Excluir = <proveedor que no quieras usar>
```

- Hacen falta dos proveedores distintos. Sin la línea, `xreview` solo elige modelos si el runtime sabe listar los conectados; si no, hace una revisión con un modelo y lo dice.
- Que el runtime pueda lanzar un hijo en otro proveedor depende de él: en OpenCode el modelo se elige por subagente; en los demás hay que comprobarlo, y si no se puede, la revisión es de un solo modelo.

## Límites

- La solo lectura de `analyst`, `reviewer` y `simplifier` es una instrucción de la skill. Después de un lector, el orchestrator comprueba `git status`.
- Los hijos no subdelegan, y el runtime tampoco suele permitirlo: en Claude Code un subagente no puede lanzar otros, y en OpenCode `agent()` falla con «agent() cannot start agents this deep (limit 1)» salvo que se suba `experimental.subagent_depth`. Por eso lo que necesite subagentes, como los revisores de `xreview`, lo lanza el padre.
- La skill se carga por su ID exacto. En OpenCode el hijo ve el catálogo; en Pi depende del override de abajo.

## Pi

Los subagentes built-in de `pi-subagents` arrancan con `inheritSkills: false`, así que no ven el catálogo. Stack escribe una sola hoja en `~/.pi/agent/settings.json` cuando falta:

```json
{ "subagents": { "agentOverrides": { "delegate": { "inheritSkills": true } } } }
```

Un valor existente distinto de `true` no se toca: se conserva y doctor avisa. Al desinstalar se retira solo si sigue igual. El detalle de propiedad y backup es el mismo que el del resto de la configuración gestionada.
