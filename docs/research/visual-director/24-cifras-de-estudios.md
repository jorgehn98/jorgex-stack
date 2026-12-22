# 24 — Cifras de los estudios de galerías y pantallas

> Registro del 2026-12-22. Estas cifras vivían en las referencias de la skill (`good-design.md`, `web-craft.md`, `imagery.md`, `product-ui.md` y `motion-graphics.md`, versión `2.2.0-draft`) y salieron de ella en la reorganización de diciembre de 2026. Se trasladan tal como estaban escritas allí; los datos originales no están en este repositorio y no se han vuelto a comprobar.

## 1. Por qué salieron de la skill

Miden moda de galería tanto como calidad, las asociaciones no son causas y la skill construida sobre ellas no superó de media a una base sin skill. Sirven para calibrar sospechas, no como reglas. En la skill quedan los criterios que se sostienen sin la cifra y las trampas de implementación.

## 2. Estudio de galerías (2026)

Unos 247 sitios de One Page Love y Awwwards, puntuados por modelos a partir de capturas, con cerca de medio punto de ruido entre pruebas; y un estudio posterior de unos 100 Sites of the Day de Awwwards.

| Rasgo | Sitios con 7,5 o más | Sitios con menos de 6,5 |
| --- | --- | --- |
| Tarjetas con icono encima | 1 % | 28 % |
| Etiquetas diminutas en mayúsculas espaciadas | 16 % | 57 % |
| Insignias en forma de píldora | 14 % | 34 % |
| Rellenos con degradado | 22 % | 52 % |
| Texto con degradado | 2 % | 13 % |
| Sombras en elementos en reposo | 24 % | 48 % |
| Emoji | 10 % | 26 % |

- Sin diferencia real: desenfoque de fondo, palabra en serif cursiva y reglas finas. Las etiquetas mono y la numeración eran más frecuentes en los mejores sitios; el dato apunta al texto diminuto y espaciado, no a la tipografía.
- Los modelos premiaron una idea propia del cliente, un elemento vivo, contenido completo y legible, una primera pantalla con un elemento dominante y una acción real, y dibujos detallados del sujeto.
- Castigaron las páginas tan calladas que parecían vacías, los titulares pequeños, el texto que se desliza sobre fotos, el cambio de color a mitad de sección, las filas cortadas a la derecha y la navegación que ocupa la primera pantalla.
- La mitad de los sitios premiados no se podía leer 2,5 s después de cargar, y los preloaders solo bajaron la usabilidad.
- Las píldoras flotantes fueron la navegación que más falló; una navegación que ocupaba el hero costó un punto entero de usabilidad.
- Las páginas con escenas fijadas eran el doble de largas y tenían menos palabras por pantalla; el secuestro del scroll se asoció a peor usabilidad.
- Dos proporciones cubrían unas tres cuartas partes de las imágenes: 4:5 en vertical y 16:9 o 16:10 en horizontal. Las páginas sin imágenes puntuaron igual, en una muestra de solo siete sitios. La galería 3D fue la única disposición asociada a peor nota y peor usabilidad.
- Solo 35 de 99 sitios premiados tenían alguna regla de movimiento reducido.
- Easings medidos: `(.16,1,.3,1)` desde unos 800 ms; `(.22,1,.36,1)` por debajo de 600 ms; `(.76,0,.24,1)` en barridos y elementos que viajan; `(.33,1,.68,1)` en la deriva de fotos. El rebote casi nunca se percibía.

## 3. Estudio de pantallas de producto

23 pantallas de escritorio de 17 productos elegidas por un solo autor. Lo relativo a móvil, carga y errores era criterio, no medición.

- Estructuras: barra lateral con etiquetas sobre el fondo (5), marco tintado con hoja blanca interior (8), una T con reglas de 1 px (4), carril de iconos de 50-60 px (3) y columna centrada sin barra lateral (3).
- Barra lateral de 210-292 px, con filas de 32 px e iconos de 14-20 px. Ninguna pantalla clara usaba una barra oscura o saturada.
- 10 de 23 tenían una rejilla que no encajaba con los datos; 8 de 23, separaciones mezcladas; ninguna usaba filas cebra.
- Filas de una línea de 36-53 px y de dos líneas de 56-92 px; cifras principales de 16-40 px; texto de 13-16 px, con mediana de 14.
- En pruebas a ciegas juzgadas por modelos, las pantallas calladas y limpias perdieron frente a otras más ricas.

## 4. Animación y comprensión

Tversky et al. (2002) no encontraron una ventaja fiable de la animación sobre una buena imagen fija para enseñar. La skill conserva la consecuencia: se anima cuando quien mira debe seguir un cambio.
