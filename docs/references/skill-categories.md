# Categorías de skills

Las skills viven en `stack/skills/<categoría>/<skill>` y se instalan planas por nombre. El catálogo está en el [README](../../README.md#skill-catalog).

- **engineering:** flujo de trabajo, roles de delegación, revisión, issues y PR, diagnóstico, arquitectura y rendimiento.
- **productivity:** aclarar, especificar, contrastar, explicar y cerrar.
- **marketing:** dirección visual, marca audiovisual, páginas de conversión y crecimiento orgánico. Van juntas porque se usan encadenadas, aunque `creative-director` también sirve a interfaces de producto.
- **agent-tooling:** crear y mejorar skills.

## Decisiones

- **Las categorías solo organizan el origen.** Los nombres son únicos, porque en el destino plano no caben dos iguales, y mover una skill de categoría no afecta a quien la tiene instalada con skills.sh.
- **`engineering` requiere `productivity`:** el orchestrator usa `to-spec`, `grilling` y `second-opinion`. Las referencias a `marketing` desde otras categorías dicen «si está instalada».

## Añadir, mover o retirar una skill

1. Cambia la carpeta en `stack/skills/` y su entrada en el grupo de `skills.sh.json`. Un test falla si no coinciden.
2. Actualiza el recuento y el catálogo en el README y el recuento del `AGENTS.md`.
3. Al retirarla, busca su nombre en las demás skills y en la documentación.
4. Ejecuta `pnpm test` y revisa los enlaces de las máquinas que usan un clon ([guía](../guides/configuration.md#aplicar-un-cambio-en-una-máquina-enlazada)).
