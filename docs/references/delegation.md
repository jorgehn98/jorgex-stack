# Delegación

Los roles de trabajo son tres skills, no agentes: `implementer` escribe código, `reviewer` revisa y `analyst` investiga una pregunta concreta. Quien delega lanza el subagente `general` de OpenCode y le dice qué skill cargar.

Están ocultas del catálogo (`opencode/autoinvoke: false`) para no ocupar contexto ni activarse solas. Siguen registradas, pero el subagente no las descubre por su cuenta: el encargo debe decir «carga la skill `<id>` con la herramienta `skill`», con el ID exacto. En una prueba con tres modelos, uno barato no la cargó cuando solo se le dijo «haz caso a la skill X». `reviewer` también se puede invocar a mano, con `@reviewer`, para revisar cualquier cosa: un diff, una PR, unos archivos, un documento o un plan. Si la conversación es la que lo escribió, la skill lanza un subagente nuevo para que la revisión sea independiente.

Las propuestas de simplificación no tienen rol propio; las cubre `lean-code`.

## Escalera

El [orchestrator](../../stack/skills/engineering/orchestrator/SKILL.md) asigna un nivel a cada encargo, de N1 (mecánico) a N4 (máximo). La correspondencia entre nivel y modelo es propia de cada máquina y va en su archivo local de instrucciones ([guía](../guides/configuration.md#2-instrucciones-globales)), no en este repositorio:

```text
## Delegación
N1 = <proveedor>/<modelo>
N2 = <proveedor>/<modelo>
N3 = <proveedor>/<modelo>#<variante>
N4 = <proveedor>/<modelo>#<variante> + <otro-proveedor>/<modelo>#<variante>
```

- Sin escalera, el subagente hereda el modelo del principal.
- Un nivel puede nombrar varios modelos unidos con `+`. Una delegación normal usa el primero; el resto solo entra en la revisión de un cambio grande o de riesgo alto, que usa un modelo de cada uno de dos proveedores. Si no hay dos, se hace una sola revisión y se dice. Para excluir un proveedor basta con no nombrarlo.

## Límites

- Los subagentes con un rol no subdelegan. Los revisores los lanza siempre la sesión principal.
- Que `analyst` y `reviewer` no escriban es una instrucción, no una barrera ([límites](runtime-limits.md)).
