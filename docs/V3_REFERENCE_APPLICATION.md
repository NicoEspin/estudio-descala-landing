# Descala — referencias V3

15/12/2026. Se distingue investigación técnica, navegación observada y decisión propia. No se atribuyen shaders, librerías o tiempos a partir de una captura.

## Referencias principales

| Fuente | Revisión y principio | Aplicación / límite |
|---|---|---|
| [Kononenko](https://kononenkogroup.com/) y [making of completo](https://tympanus.net/codrops/2026/09/18/kononenko-architectural-bureau/) | Home, scroll y cambios Grid/List/Gallery en navegador. Fotografías conservan identidad entre disposiciones; la galería activa se distribuye en varias escalas. Artículo leído para DOM, planos WebGL, reloj e interrupción | Pares conjunto/detalle y cambio de encuadre local. Se evita una galería infinita y tres modos para solo tres casos. No se copian fotos ni contornos de KNKO |
| [MERSI](https://www.mersi-architecture.com/) y [Agence](https://www.mersi-architecture.com/agence), [making of](https://tympanus.net/codrops/2026/07/27/between-print-and-digital-the-making-of-mersis-website/) | Nueva visita con preload prolongado; después se observa fotografía enmarcada en Agence. Artículo técnico revisado para máscaras, Flip y reordenamiento. Evidencia V2 conserva recorrido más amplio | Tipografía como estructura alrededor de fotografía; Flip dentro de la galería. No se reproduce loader, split slider, Taxi.js ni scroll infinito. No se afirma nueva validación completa del slider de MERSI |
| [PDA](https://pda.archi/) | Nueva visita y scroll inicial, grandes campos fotográficos y variación de escala; un medio informa fallo de reproducción. Se conserva investigación V2 del pasaje a proyectos | Escala y ritmo de fotografía como puente, sin video obligatorio ni overlays de contraste |
| [Bélanger Salach](https://60.belangersalach.ca/) | Inicio, ingreso al recorrido, primera fotografía histórica y cambio del control Signature/Gallery. La sesión pasó por estados de preload/entrada | Geometría específica del pabellón y fotografía final alineada. No se reproduce su cronología ni se presenta el esquema como plano real |
| [Jesper Landberg](https://jesperlandberg.com/) | Nuevo scroll del campo en perspectiva y activación de Profile. La muestra captura retícula espacial y rótulos; algunas imágenes no aparecen en ese estado | Profundidad diferencial moderada y continuidad. No se declara equivalencia de acabado con su escena WebGL |
| [SANTAL](https://santalarch.com/) | Nueva visita, rechazo de cookies y primer scroll. Wordmark y columnas definen proporción y vacío | Pausas de lectura y planos tipográficos. No se copia identidad, wordmark ni composición completa |

Las capturas de estas visitas están en la sesión de revisión; la evidencia V2 de referencias permanece en `docs/evidence/v2/references/`. La evidencia V3 exportada a disco se concentra en experimentos propios y aplicación, no se presenta la evidencia V2 como una grabación nueva.

## Experimentos técnicos consultados

| Fuente | Estudio / decisión |
|---|---|
| [EXP01 · imagen dentro de tipografía](https://tympanus.net/codrops/2024/04/02/on-scroll-expanding-image-animation-within-typography/) | Principio de espacio que se abre entre palabras. Apertura A separa dos unidades semánticas; fotografía siempre visible. No copiar una composición ligada a otras palabras |
| [EXP02 · sticky grid](https://tympanus.net/codrops/2026/03/02/sticky-grid-scroll-building-a-scroll-driven-animated-grid/) | Coordinación de fases. Prototipo Gallery A usa profundidades distintas; se elige B por escala de las obras |
| [EXP03 · máscaras SVG](https://tympanus.net/codrops/2026/03/11/svg-mask-transitions-on-scroll-with-gsap-and-scrolltrigger/) | Ventana material recortada según edificio, no cortina genérica de persianas |
| [EXP04 · WebGL gallery](https://tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/) | Correspondencia DOM/plano y limpieza. Se aplica criterio de geometría compartida, no se migra stack ni se implementa un canvas global |
| [EXP05 · parallax y Flip](https://tympanus.net/codrops/2026/07/30/building-an-infinite-gsap-scroll-gallery-with-parallax-and-flip-transitions/) | Reencuadre local bajo demanda. Sin capturar rueda ni reemplazar navegación |
| [EXP06 · rotaciones 3D](https://tympanus.net/codrops/2026/06/18/exploring-3d-image-rotations-on-scroll/) | Se considera profundidad/rotación; se descarta girar fotografías durante lectura por deformación de arquitectura y captions |

También se abrieron las seis demos externas: ImageExpansionTypography (primeras dos composiciones y reversa), StickyGridScroll (apertura y despliegue de retícula), SVGMaskScrollTransition (inicio y primera imagen), pixelimageeffect.pages.dev (scroll y apertura de Morning Ascent), InfiniteScrollGSAPGallery (scroll, apertura de Red Earth Theory y retorno) y RotatingOnScrollAnimations (entrada, scroll y reversa de la primera variante). Se observaron fotogramas transitorios y carga de medios; no se consideran pruebas completas de todos sus modos o de su comportamiento mobile. La comparación ejecutable y grabada exportada corresponde a los seis prototipos propios, incluidos SVG y Three del mismo pabellón.
