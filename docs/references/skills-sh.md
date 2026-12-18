# Compatibilidad con skills.sh

[skills.sh](https://skills.sh) es el único canal de instalación de las skills de este repositorio. `skills.sh.json` vive en la raíz y agrupa las veintiséis skills por categoría para la página del repositorio y para que la ruta de búsqueda sea explícita, sin un segundo repositorio ni un espejo de las skills.

## Hechos verificados

Comprobados el 10-nov-2026 con `skills@1.8.0`, HOME aislado, sin telemetría y contra un clon local del repositorio:

- `skills add <repo> --list` encontró las skills en `stack/skills/<categoría>/<skill>` por su búsqueda recursiva, sin configuración. La comprobación se hizo con las 21 skills de entonces, antes de `software-factory`; no se repitió con las 26 actuales, que sí cubre `tests/skills-sh.test.ts`.
- El esquema oficial (`https://skills.sh/schemas/skills.sh.schema.json`) admite en `skills.sh.json`:
  - `paths`: carpetas contenedoras dentro del repositorio, con prefijo `./`.
  - `groupings`: `title`, `description` opcional y `skills` (nombres).
  - `notGrouped`: `top` o `bottom`.
  - Se exige al menos `groupings` o `paths`; `additionalProperties: false`.
- Comportamiento de la CLI (documentación del paquete, no del esquema): busca en las carpetas de `paths` hasta tres niveles y, si dos skills comparten nombre, solo conserva la primera.
- Sin `-g`, la CLI instala en el proyecto actual, no en el HOME. Con `-g` instala en los directorios de usuario; el destino efectivo depende del agente elegido con `-a`.
- No existe instalar por categoría: la CLI instala el repositorio entero o skills sueltas con `--skill`.
- Un nombre repetido entre categorías no cabe en el destino plano; por eso los nombres son únicos y `tests/skills-sh.test.ts` comprueba la correspondencia con `skills.sh.json`.

## Convivencia con enlaces al repositorio

La guía de [máquina limpia](../guides/configuration.md#recorrido-1-máquina-limpia) instala copias con skills.sh. En la [máquina de trabajo que enlaza las skills al repositorio](../guides/configuration.md#recorrido-2-aplicar-un-cambio-en-la-máquina-de-jorge), en cambio, `~/.agents/skills/<skill>` son enlaces simbólicos al clon y `~/.claude/skills/<skill>` apunta a `~/.agents/skills/<skill>`.

Comprobado con una instalación simulada y `skills@1.8.0`: `skills add -g -a codex -s orchestrator -y` sobrescribió la copia de `~/.agents/skills` sin avisar, y `skills add -g -a claude-code -s orchestrator -y` sustituyó el enlace simbólico por un directorio copiado. Por eso no se ejecuta `skills add -g` sobre una instalación enlazada al repositorio: editar `main` ya aplica el cambio y skills.sh solo se usa en la máquina limpia.

## Decisiones

- **Mismo repositorio.** `skills.sh.json` apunta a `./stack/skills`: no hay copia de skills ni repositorio paralelo que mantener.
- **El registro de skills.sh es de skills.sh.** `~/.agents/.skill-lock.json` pertenece a la CLI; este repositorio no lo lee, no lo modifica ni lo usa para decidir nada.
- **Sin tocar skills ajenas.** La guía crea enlaces solo para las skills de este repo y no adopta ni actualiza skills de terceros.
- **La vía de skills.sh es parcial.** Instala carpetas de skills, no las instrucciones globales, Engram, la configuración de los runtimes, los bloques del system prompt ni los archivos auxiliares. Varias skills asumen ese contexto, que se aplica con [la guía de configuración](../guides/configuration.md).

## Límite conocido

Que los grupos aparezcan en la web de skills.sh depende de la telemetría de la CLI al ejecutarse contra GitHub. Este repositorio solo garantiza que `skills.sh.json` describe las carpetas reales; no se promete que la lista pública se vea antes de que alguien ejecute la CLI.

Esa correspondencia la protege `tests/skills-sh.test.ts`: cada skill de `stack/skills/<categoría>/` aparece exactamente en el grupo de su categoría, no hay nombres inexistentes y `paths` apunta a una carpeta existente.
