# Testimonios reales y mapa

16/12/2026. Sección después de estudio y antes de FAQ. El usuario aportó los textos, confirmó 5 estrellas y suministró la ficha de Maps y el iframe del footer. Se añadieron únicamente estos bloques y su documentación.

## Contenido

22 reseñas con nombre y texto, respetando la grafía de la copia. Se excluyeron el texto inicial sin autor visible y tres valoraciones sin comentario. No se completaron finales cortados. Las voces iniciales son Maria Pia Casale, Franco Gieco, Omar Avila y Marcelo Pavolosky; las demás siguen el orden aportado. Las citas destacadas son extractos literales y el original disponible se conserva en `content/testimonials.json`. No son opiniones sobre las visualizaciones conceptuales de la web.

La puntuación 5,0 se basa en lo afirmado por el usuario. El contador 01/22 representa las voces cargadas, no el total de Google. Sin fechas relativas ni metadata AggregateRating. La ficha enlazada fue proporcionada por el usuario; el enlace corto no pudo abrirse mediante la herramienta web.

El ajuste posterior del usuario reemplazó la leyenda de fragmento por cinco estrellas, eliminó el desplegable «Leer las 22 reseñas compartidas» con sus dos bordes y activó el pase automático. Sin JavaScript queda la primera cita y el enlace a la fuente; no aparecen controles sin funcionar.

## Comportamiento

- Composición y contenido de servidor, con una isla `TestimonialsMotion` para interacción. Sin paquetes nuevos.
- Entrada al 78% de pantalla: rating, estrellas, regla y primera cita, en todos los tamaños y punteros. Manrope para título y autores; Instrument Serif para la cita; Paper y Olive ink.
- Autoavance cada 7,5s. Se pausa mediante control explícito, foco dentro del lector, mouse sobre él, salida del viewport o documento oculto. Los cambios manuales reinician el plazo. Selecciones automáticas no producen anuncios live; las manuales usan un anuncio polite.
- Flechas, ArrowLeft/ArrowRight y swipe horizontal. Scroll vertical nativo. Transiciones de transform/opacidad y escenario de altura estable; sin medición por frame. Repeticiones rápidas cancelan el tween anterior y dejan una sola voz accesible.
- Reduce desde carga: entrada estática, selección instantánea y pase automático pausado. Activarlo durante la sesión completa el tween y pausa el pase. Reanudar es una acción explícita.
- Timers, listeners, IntersectionObserver y contextos GSAP se limpian al desmontar. Cambiar ancho conserva la selección; Back reconstruye controles sin duplicarlos.
- Mapa: iframe exacto del usuario en footer, título accesible, ancho fluido, carga lazy y enlace externo siempre disponible. No se infirió una dirección postal.

## Verificación

`pnpm exec tsc --noEmit --incremental false` y `pnpm build`: aprobados. Verificaciones con `pnpm start` en puerto temporal 3011.

Chromium: 320×740, 360×740, 390×844, 430×932, 700×900, 768×1024, 900×900, 1024×768, 1440×1000, 1920×1080 y 844×390. Sin desborde horizontal en esa matriz. Capturas revisadas a 390 y 1440. Navegación, clicks rápidos, teclado, resize, reduce dinámico, carga sin JS, Google link, estrellas y eliminación del desplegable: aprobados.

Autoavance en Chromium y WebKit: 01→02 tras el intervalo, sin intervención. Pausar mantiene 02; reanudar pasa a 03; reduce mantiene 03. El test usa intervalos reales. En emulación touch Chromium, un swipe cambia voz y el gesto vertical desplaza la página sin cambiarla; vuelta completa de 22 voces verificada. WebKit también valida selección manual y overflow.

Zoom CSS 200%: la nueva sección no desborda. Se detecta overflow en otros bloques existentes de la home a ese zoom; no se presenta como un resultado global aprobado. No equivale a verificar todos los modos de zoom nativos.

Limitaciones: el contenido remoto del iframe no cargó en este entorno (`chrome-error://chromewebdata/`), por lo que se validaron atributos, layout y enlace, no la interacción con el mapa remoto. Pendiente verificación de red en el navegador del usuario y dispositivos físicos. No se midieron FPS, CWV ni puntuaciones Awwwards.

## Evidencia reproducible

- [Matriz e interacciones](evidence/testimonials/report.json)
- [Pase automático, pausa y reduce](evidence/testimonials/autoplay.json)
- [Touch y WebKit](evidence/testimonials/touch-webkit.json)
- [Video automático mobile](evidence/testimonials/autoplay-mobile.webm)
- [Captura mobile](evidence/testimonials/390x844-section.png), [desktop](evidence/testimonials/1440x1000-section.png), [footer](evidence/testimonials/390-footer-map.png)

Scripts: `scripts/testimonials-check.mjs`, `scripts/testimonials-touch.mjs`, `scripts/testimonials-autoplay.mjs`, con producción en 127.0.0.1:3011 y los navegadores ya instalados.
