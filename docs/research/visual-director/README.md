# Visual Director — dossier de investigación

Investigación que sustenta la skill **Creative Director** (antes Visual Director), cuya fuente vive en [`stack/skills/marketing/creative-director/`](../../../stack/skills/marketing/creative-director/SKILL.md). Sirve para decidir mejoras de la skill con evidencia; no es una dependencia de la skill instalada ni un conjunto de instrucciones activas.

Este dossier no lleva la versión ni el estado de la skill: el historial está en Git.

## Cómo leerlo

- **Fechas.** La investigación se hizo el 2026-10-02 y la arquitectura se cerró el 2026-10-03. Los capítulos describen lo que se sabía entonces; lo que un capítulo llama "propuesta" hay que contrastarlo con la skill actual antes de darlo por pendiente.
- **Método.** Todo procede de leer fuentes públicas. No se instaló ni ejecutó ninguna herramienta y no hubo grabaciones de muestra, así que capacidades, precios y licencias son datos fechados que conviene volver a comprobar antes de usarlos.
- **Fuentes.** Cada afirmación externa cita un código (V01, W03, AS02…) registrado en [fuentes.md](fuentes.md) con su enlace, fecha, SHA cuando aplica, y qué evidencia aporta y cuál no.
- **Material fuente.** El material de terceros analizado y el de las rondas de evaluación no forman parte de este repositorio. No se añade aquí material de terceros, binarios, transcripciones ni rutas personales.

## Por qué la skill es ahora breve

En diciembre de 2026 se redujo a un solo `SKILL.md`. En una prueba pequeña con un mismo encargo, la versión con guías no dio mejores páginas que trabajar sin skill. No es una prueba concluyente: fue un solo encargo y el juicio fue subjetivo. La skill aporta ahora la conversación con el usuario, las ideas y los frenos, y deja el oficio de diseño al modelo. Las guías retiradas están en el historial de Git de `stack/skills/marketing/creative-director/references/`.

## Capítulos por tema

La correspondencia es orientativa.

| Tema | Capítulos |
| --- | --- |
| Conversación, fases y fronteras | [00](00-encargo-y-arquitectura.md), [04](04-conversacion-autonomia-y-revision.md), [05](05-herramientas-y-conectores.md) |
| Dirección y composición | [10](10-criterio-artistico-y-taste.md), [19](19-direccion-creativa-prototipos-y-critica.md), [23](23-impeccable-extraccion-2026-11.md), [24](24-cifras-de-estudios.md) |
| Sistema visual y movimiento | [01](01-video-metodos-y-pipelines.md), [03](03-web-narrativa-cro-y-motion.md), [09](09-brand-kit-evolutivo.md), [14](14-remotion-hyperframes-transcripcion-y-limites.md), [15](15-marca-portable-y-grafica-fija.md), [24](24-cifras-de-estudios.md) |
| Web | [03](03-web-narrativa-cro-y-motion.md), [17](17-casos-web-narrativos-y-cro.md), [21](21-web-interfaces-estados-y-experiencia.md), [24](24-cifras-de-estudios.md) |
| Interfaz de producto | [21](21-web-interfaces-estados-y-experiencia.md), [24](24-cifras-de-estudios.md) |
| Imagen y generación | [02](02-video-herramientas-y-evidencia.md), [20](20-generacion-controlada-y-referencias.md), [22](22-grafica-composicion-y-assets.md), [24](24-cifras-de-estudios.md) |
| Vídeo, edición y audio | [01](01-video-metodos-y-pipelines.md), [02](02-video-herramientas-y-evidencia.md), [06](06-clodyssey-aprendizajes.md), [08](08-edicion-y-transcripcion.md), [12](12-transcripcion-precision-y-silencios.md), [13](13-edicion-multimodal-y-flujos-reales.md), [14](14-remotion-hyperframes-transcripcion-y-limites.md), [16](16-acabado-audiovisual-y-entrega-editable.md) |
| Figuras explicativas | [22](22-grafica-composicion-y-assets.md), [24](24-cifras-de-estudios.md) |
| Revisión | [07](07-validacion-y-decisiones-pendientes.md), [10](10-criterio-artistico-y-taste.md), [15](15-marca-portable-y-grafica-fija.md), [19](19-direccion-creativa-prototipos-y-critica.md), [22](22-grafica-composicion-y-assets.md), [23](23-impeccable-extraccion-2026-11.md) |

Los capítulos nombran referencias que la skill ya no tiene (`good-design.md`, `quality-bar.md`, `video-routing.md`…); son historia y no se reescriben.

## Capítulos

### Arquitectura y validación

- [00 — Encargo y arquitectura mínima](00-encargo-y-arquitectura.md): una skill raíz, tres rutas (web, audiovisual, gráfica fija), fases 0–6, brief, métodos compartidos, referencias con dueño y fronteras. Si otro capítulo la contradice, manda este.
- [07 — Validación y pendientes](07-validacion-y-decisiones-pendientes.md): casos de prueba propuestos, cómo evaluarlos, evidencia que falta por requisito y brechas abiertas.
- [Mapa de la skill original](visual-director-mapa.md): análisis del 2026-10-02 de la skill anterior y primera propuesta. Punto de partida histórico, superado por 00.

### Núcleo común

- [04 — Conversación, autonomía y revisión](04-conversacion-autonomia-y-revision.md): descubrimiento proporcional, dueños de cada registro, autonomía dentro del alcance y bucle de revisión.
- [10 — Criterio artístico](10-criterio-artistico-y-taste.md): ocho principios comunes atribuidos, sin prohibiciones ni cuotas; evaluación artística y funcional.
- [19 — Dirección creativa, prototipos y crítica](19-direccion-creativa-prototipos-y-critica.md): método de dirección, prototipo como pregunta y crítica por lentes separadas.
- [23 — Impeccable v4.8.0, extracción conductual](23-impeccable-extraccion-2026-11.md): los tres frenos contra el promedio, qué se adoptó y qué se rechazó en la lectura de noviembre.
- [24 — Cifras de los estudios de galerías y pantallas](24-cifras-de-estudios.md): los datos que salieron de la skill, con sus límites.
- [09 — Brand kit evolutivo](09-brand-kit-evolutivo.md): un dueño por dato, provisional frente a canónico, versionado y reutilización.
- [05 — Herramientas y conectores](05-herramientas-y-conectores.md): cómo se introduce una herramienta externa, revisión local previa y qué no autoriza instalar o conectar.
- [11 — Skills externas](11-skills-externas-aportes-y-limites.md): cuatro repositorios y cuatro fuentes profesionales, con qué adoptar, adaptar y rechazar.

### Web e interfaces

- [03 — Narrativa, CRO y motion](03-web-narrativa-cro-y-motion.md): mensaje, dos velocidades de lectura, CRO como hipótesis, patrones de motion, WCAG 2.2 y Core Web Vitals.
- [17 — Casos web narrativos y de CRO](17-casos-web-narrativos-y-cro.md): Scrollama, The Pudding, GOV.UK y Home Office; ficha creativa propuesta.
- [21 — Interfaces, estados y experiencia](21-web-interfaces-estados-y-experiencia.md): estados, foco, error, anchura 320 y contraste.

### Audiovisual

- [01 — Métodos y pipelines de vídeo](01-video-metodos-y-pipelines.md): control explícito frente a condicionamiento generativo y cinco pipelines canónicos.
- [02 — Herramientas de vídeo y evidencia](02-video-herramientas-y-evidencia.md): nueve herramientas representativas con función, disponibilidad, restricciones y licencia.
- [20 — Generación controlada y referencias](20-generacion-controlada-y-referencias.md): VACE, ATI y Wan2.2-Fun-Camera; condición frente a entrada y límites reportados.
- [06 — Aprendizajes de CLODYSSEY](06-clodyssey-aprendizajes.md): síntesis transferible de un making-of analizado; el vídeo y el audio finales no se inspeccionaron.
- [08 — Edición y transcripción](08-edicion-y-transcripcion.md): vista general del flujo para grabaciones del usuario. El detalle está en 12, 13 y 14.
- [12 — Transcripción, precisión y silencios](12-transcripcion-precision-y-silencios.md): motores ASR, `silencedetect` y pipeline propuesta.
- [13 — Edición multimodal](13-edicion-multimodal-y-flujos-reales.md): editores de plataforma y de código abierto, y contrato propuesto.
- [14 — Remotion y HyperFrames](14-remotion-hyperframes-transcripcion-y-limites.md): métodos de transcripción en runtime y sus límites.
- [16 — Acabado y entrega editable](16-acabado-audiovisual-y-entrega-editable.md): OTIO, MLT, FFmpeg, EBU R128, subtítulos y paquete entregable.

### Gráfica fija

- [15 — Marca portable y gráfica fija](15-marca-portable-y-grafica-fija.md): sistemas de tokens (DTCG, Style Dictionary, Tokens Studio) y entregable de gráfica fija.
- [22 — Composición y assets](22-grafica-composicion-y-assets.md): composición para póster, miniatura, diapositiva e ilustración, con tres pipelines por tipo de pieza.

### Registro

- [Fuentes](fuentes.md): todas las fuentes citadas, por código.
