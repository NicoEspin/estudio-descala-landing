# DESCALA — Aplicación de referencias V2

Investigación y aplicación · 15 diciembre 2026. Las observaciones siguientes separan comportamiento visto de decisiones propias. No se atribuye una librería a partir de su apariencia.

## Referencias navegadas nuevamente

| Referencia / sección | Comportamiento observado | Principio aplicado | Diferencia deliberada |
|---|---|---|---|
| [MERSI home](https://www.mersi-architecture.com/) y [Agence](https://www.mersi-architecture.com/agence) | Navegación real y scroll; fotografías dominantes, marco que modifica su relación con la imagen, información compacta y variaciones editoriales | Hero fotográfico, general/detalle del portfolio y espacio editorial del estudio | Papel y paisaje serrano propios; sin marca, fuente, preloader ni fotos ajenas |
| [PDA](https://pda.archi/) / apertura y primeros proyectos | Al atravesar apertura/contenido cambia la escala del campo fotográfico; navegación compacta y sucesión de tamaños | Fotografía y título con desplazamiento diferencial; secuencia vertical de proyectos | Sin copiar la navegación ni forzar desplazamiento horizontal |
| [Bélanger Salach](https://60.belangersalach.ca/) / inicio del recorrido y primer edificio | Se inició la experiencia; scroll hacia delante y atrás, contorno arquitectónico sobre fotografía | Dibujo específico por etapa y retiro de líneas al aparecer la materialidad | Relato de transformación de un pabellón, no cronología histórica |
| [Jesper Landberg](https://jesperlandberg.com/) / proyectos y Profile | Scroll de piezas a distintas profundidades y navegación al perfil; continuidad entre estados y respuesta espacial | Capas separadas y parallax moderado, interpolación con scrub | Solo referencia de refinamiento; sin WebGL ni reproducción del layout |
| [SANTAL](https://santalarch.com/) / primer statement | Wordmark de gran jerarquía, estructura geométrica, statement y vacío proporcionado | Escalas tipográficas distintas y retícula con posiciones explícitas | Wordmark Descala y contenido local propios; no copia de geometrías identitarias |
| [Palmer Draggable Grid](https://tympanus.net/Tutorials/PalmerDraggableGrid/) / Rustic Urn | Se abrió un objeto desde la galería y se observó continuidad visual hacia detalle | Medio compartido tarjeta→ficha | View Transition nativa entre documentos; sin reproducir grid draggable ni afirmar que usa la misma implementación |
| [OTTO](https://ottoobjects.com/) / primeras piezas y detalle dimensional | Scroll desde objeto grande sobre oscuro a objeto menor sobre blanco, con información dimensional | Ficha alterna imagen total, detalle y esquema; escala como parte del relato | Diagramas conceptuales propios, sin dimensiones inventadas |

Capturas: `evidence/v2/references/`. Los estados intermedios observados durante la navegación guiaron composición; no se midieron duraciones ni easing de estos sitios. Los tiempos de Descala son una elección propia.

## Fichas, colecciones y consultas adicionales

Se navegaron las fichas [MERSI en Awwwards](https://www.awwwards.com/sites/mersi) y [SANTAL en Awwwards](https://www.awwwards.com/sites/santal), además de [Architecture](https://www.awwwards.com/websites/architecture/) y [GSAP Showcase](https://gsap.com/showcase/). Se capturaron inicio, scroll y DOM. Las fichas muestran créditos y categorías declaradas; eso no demuestra cómo está programada cada interacción concreta. No se copiaron puntuaciones como criterio de aceptación de Descala.

La dirección indicada [Awwwards Inspiration](https://www.awwwards.com/inspiration/) devolvió una página404 real. Las fichas y categoría anteriores fueron la alternativa disponible.

Se consultó el artículo [Palmer/GSAP en Codrops](https://tympanus.net/codrops/2025/09/01/recreating-palmers-draggable-product-grid-with-gsap/) y se pudo navegar su demo interactiva. En la nueva pasada automatizada, la portada de [Codrops](https://tympanus.net/codrops/), [Magnetic Buttons](https://tympanus.net/Development/MagneticButtons/) y el artículo [SVG Mask Transitions](https://tympanus.net/codrops/2026/03/11/svg-mask-transitions-on-scroll-with-gsap-and-scrolltrigger/) quedaron en el intersticial «Un momento…». No se atribuyen comportamientos no observados a estas páginas. Los controles magnéticos y máscaras de Descala son implementación propia, no una reproducción verificada de esas demos. Evidencia del bloqueo en `references/additional/observations.json` y capturas.

Se revisó documentación oficial de [useGSAP](https://gsap.com/resources/React/), [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/), [SplitText](https://gsap.com/docs/v3/Plugins/SplitText/) y [Lenis](https://github.com/darkroomengineering/lenis). La evaluación de capacidades llevó a evitar dependencias sin interacción que las justificara.

## Comparaciones desarrolladas, no solo investigadas

1. Hero A y B: HTML funcional, desktop/mobile y recorrido grabado. A elegido por fotografía sin sombreado pesado, precisión y contraste con el resto del sitio. B descartado por composición más convencional.
2. Portfolio A y B: A editorial vertical, B sticky horizontal con desplazamiento real y profundidad. A elegido por lectura, ritmo y coste; B dejaba más distancia de scroll para la misma cantidad de información. Ambos nativos en mobile.
3. Nativo y Lenis: prototipo idéntico, GSAP y ScrollTrigger; se probaron rueda, Home y PageDown. Se mantuvo nativo. No se sustituyó una evaluación física de trackpad por una afirmación a partir de headless.
4. Transición compartida: se evaluó compatibilidad de React instalado antes de elegir. React19.2.4 no ofrece el componente ViewTransition estable esperado por otras versiones. Links normales y API nativa entre documentos evitan una actualización no necesaria del stack.

## Qué aporta identidad a Descala

Las referencias aportan proporción, continuidad y precisión. El pabellón, su sitio vacío, el árbol que permanece, la materialidad serrana, el trazo que se convierte en cubierta y la pregunta comercial final construyen el relato específico. La fotografía y la geometría fueron producidas para la propuesta; no se usaron assets de los sitios estudiados.
