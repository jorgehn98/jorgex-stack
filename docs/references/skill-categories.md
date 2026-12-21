# Categorías de skills

Las skills de este repositorio viven en `stack/skills/<categoría>/<skill>` y se instalan siempre planas por nombre en `~/.agents/skills/<skill>`. El catálogo completo está en el [README](../../README.md#skill-catalog); este documento recoge las decisiones y sus límites.

## Categorías

- **engineering:** flujo de trabajo, roles de delegación, revisión, evaluación (`triage`) y apertura (`open`) de issues y PR, diagnóstico y arquitectura, `core-build` (construir, reconstruir o blindar núcleos de dominio), `web-performance` (medir y mejorar el rendimiento web sin regresiones) y `software-factory`.
- **productivity:** aclarar, especificar, cerrar y explicar (`grilling`, `second-opinion`, `to-spec`, `close`, `retro`, `what`).
- **marketing:** dirección visual, marca audiovisual, páginas de conversión y crecimiento orgánico. Una sola categoría para marketing y creativo porque se usan encadenadas. `creative-director` es el límite: también sirve a interfaces de producto.
- **agent-tooling:** crear skills y servidores MCP.

No hay una categoría `core`: con veintiséis skills sería una abstracción de más, y `productivity` cumple ese papel.

## Decisiones

- **Destino plano.** No se comprobó que cada runtime descubra skills anidadas, así que no se arriesga. La instalación plana permite reorganizar categorías sin romper a nadie: skills.sh y los usuarios se refieren a las skills por nombre, y un cambio de categoría solo toca `skills.sh.json` y la carpeta en el repo.
- **`engineering` requiere `productivity`:** el orchestrator usa `to-spec`, `grilling` y `second-opinion`. skills.sh no instala por categoría, así que quien elige skills de `engineering` sueltas debe añadir las seis de `productivity`. Las referencias a `marketing` desde otras categorías dicen «si está instalada»; las de `engineering` a `productivity` son incondicionales.
- **Categorías solo en el repo.** Los runtimes reciben todas las skills planas; las categorías organizan el origen, `skills.sh.json` y la documentación, no un instalador ni un menú.
- **Nombres únicos.** Un nombre repetido entre categorías no cabe en el destino plano; por eso los nombres son únicos.

## Añadir una skill o una categoría

1. Crear la carpeta en su categoría dentro de `stack/skills/`; una categoría nueva es una carpeta nueva. No se crean carpetas vacías por anticipado.
2. Añadirla al grupo de su categoría en `skills.sh.json`; un test falla si el archivo y las carpetas no coinciden (ver [skills.sh](skills-sh.md)).
3. Actualizar el conteo y el catálogo en el `AGENTS.md`, el README y [skills.sh](skills-sh.md).
4. Ejecutar `pnpm test`, que valida también el frontmatter de todas las skills.
