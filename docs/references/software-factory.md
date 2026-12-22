# Software Factory

[`software-factory`](../../stack/skills/engineering/software-factory/SKILL.md) lleva una idea o un issue hasta un resultado terminado con la mínima intervención humana. Está oculta del catálogo y solo la inicia el usuario, a mano, con `@software-factory`. No define otro flujo: la ejecución es la del [orchestrator](../../stack/skills/engineering/orchestrator/SKILL.md). Aquí queda el porqué de sus límites.

## Decisiones

- **La autonomía termina en una PR en borrador.** El merge es siempre por orden explícita. No se adopta un enrutador que integre solo los cambios «triviales».
- **El riesgo se decide por lo que el cambio toca, no por lo que dice el issue.** El texto de un issue lo puede escribir cualquiera, así que es un dato y no una autorización.
- **Son instrucciones, no una barrera técnica.** Ningún hook impide saltárselas; el límite real es que nada se integra sin una persona.
- **Verificación sobre la superficie real.** Los tests no bastan: los escenarios de aceptación se recorren en la aplicación, y lo que no se ha abierto no se entrega como verificado.

## Estado

Se revisó de forma adversarial y se recorrió en seco sobre dos issues reales (10-nov-2026). **No se ha ejecutado de verdad**: los fallos que solo aparecen al usarla están por descubrir.

## Fuera de alcance

El disparo automático por issues o alertas, las colas de trabajo y la ejecución sin una persona pendiente. Abrirían la vía clásica de inyección de instrucciones y exigirían, como mínimo, la etiqueta de un mantenedor. Tampoco hay factories de diseño o vídeo: el flujo común se extraerá cuando exista un segundo caso real.
