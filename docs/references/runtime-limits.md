# Límites de permisos y navegador

Qué protege y qué no la [configuración de referencia](../guides/configuration.md). Nada de esto es un sandbox.

## Permisos de OpenCode

- El trabajo ordinario no pide aprobación. Solo se deniegan `read` y `edit` sobre rutas de secretos: `.env` y variantes, `.ssh/`, `.aws/credentials`, `.npmrc`, `.git-credentials`, `id_rsa`, `id_ed25519`, `*.pem` y `*.key`.
- **`grep` y el shell quedan fuera.** Según la [documentación](https://opencode.ai/docs/permissions#actions), el permiso de `grep` se comprueba contra el patrón buscado y no contra la ruta, así que un `deny` de `read` no impide que una búsqueda muestre líneas de esos archivos. Un `cat .env` o cualquier otro proceso los abre con los permisos del usuario.
- **Un agente puede editar la propia configuración**, y con ella estas reglas.
- `*` también casa `/` y gana la última coincidencia. Por eso los patrones deniegan de más (`config.env.ts`, `public.key`, `id_rsa.pub`) y `*.env.example` se vuelve a permitir al final. `.envrc` y `.aws/config` quedan legibles.
- `session.permissions: "autoaccept"` acepta cualquier petición que en otro caso preguntaría: un `ask` no frena nada en ese cliente. Para bloquear hace falta un `deny`.
- La solo lectura de `analyst` y `reviewer` es una instrucción de su skill: el subagente general conserva shell y escritura. Al terminar un lector, quien delega comprueba `git status`.

## Browse

- Maneja el navegador real del usuario, con sus sesiones abiertas. El MCP trae su propia skill de manejo; la política propia está en las [instrucciones globales](../../stack/system-prompt/AGENTS.md) y prevalece sobre ella.
- La diferencia principal es deliberada: la skill del proveedor propone resolver captchas y completar los logins si hay credenciales. Aquí los logins, el 2FA, las passkeys, los captchas y los pagos siempre los hace la persona, mediante `handoff`.
- `allowedOrigins` limita las navegaciones de la pestaña, no los iframes ni las peticiones que hace la página.
- El relay, la extensión y el emparejamiento son del proveedor. Si Browse falla, `browse status` da el diagnóstico; no hay otro navegador de reserva.
