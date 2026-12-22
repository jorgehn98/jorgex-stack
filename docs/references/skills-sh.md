# Compatibilidad con skills.sh

[skills.sh](https://skills.sh) es el único canal de instalación de las skills. [`skills.sh.json`](../../skills.sh.json) apunta a `./stack/skills` y las agrupa por categoría, sin un segundo repositorio ni copias que mantener.

## Comportamiento de la CLI

Comprobado el 10-nov-2026 con `skills@1.8.0`, un HOME aislado y un clon local:

- Encuentra las skills dentro de `stack/skills/<categoría>/`. Si dos comparten nombre, se queda con la primera.
- Sin `-g` instala en el proyecto actual; con `-g`, en los directorios de usuario del agente elegido con `-a`.
- No instala por categoría: o el repositorio entero, o skills sueltas con `--skill`.
- **Sobrescribe sin avisar.** Una instalación global reemplazó una copia existente y, en otra prueba, sustituyó un enlace simbólico por un directorio copiado. Por eso no se ejecuta `skills add -g` en una máquina que enlaza las skills a un clon.

`skills.sh.json` exige `paths` o `groupings` y no admite propiedades ajenas a su [esquema](https://skills.sh/schemas/skills.sh.schema.json).

## Límites

- Solo instala carpetas de skills. Las instrucciones globales, la configuración, Engram y Browse se aplican con la [guía](../guides/configuration.md), y varias skills dan por hecho ese contexto.
- `~/.agents/.skill-lock.json` pertenece a la CLI; aquí no se lee ni se modifica.
- Que los grupos aparezcan en la web de skills.sh depende de la telemetría de la CLI al ejecutarse contra GitHub. Este repositorio solo garantiza, con `tests/skills-sh.test.ts`, que el archivo describe las carpetas reales.
