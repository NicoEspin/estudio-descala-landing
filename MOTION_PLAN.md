# DESCALA — Motion implementado V2

15 diciembre 2026. Este documento describe código existente; `MOTION_ROADMAP.md` conserva la propuesta anterior como contexto.

## Contrato y propiedad

Contrato compartido en `lib/motion.ts` (timings, stagger, easing, parallax y scrub). GSAP 3.15, ScrollTrigger y `@gsap/react`; `useGSAP` con scope local, `gsap.matchMedia` y revert al desmontar/cambiar preferencias. Refresh seguro (`ScrollTrigger.refresh(true)`) tras fuentes/imágenes y resize nativo de ScrollTrigger. Easing editorial `power3.out`; scrub 0,45–0,55 s; microestados CSS 0,25–0,6 s. No estado React por frame. Un transform por wrapper; campos, captions y textos largos permanecen quietos.

## Escenas

| Escena | Estados, trigger y tiempo | Mobile / reduced motion | Aceptación |
|---|---|---|---|
| Apertura | Texto y→110% a 0 mediante máscara; foto inset inferior 100%→0, escala interna 1,08→1; línea SVG dash→0. Timeline desktop 0,05–1,85 s; foto mobile completa a0,63s, `power3.out`, sin loader. Rueda/touch completan inmediatamente intro | Sin parallax mobile; reduce sin intro | CTA disponible siempre, arquitectura reconocible, serif sin cortar |
| Hero→mirada | Fotografía x hasta −50 px aprox., y55; título y−55 durante salida, scrub0,55; trazo permanece debajo del marco | Flujo nativo | Escena conserva relación espacial, no superpone CTA |
| Mirada→obras | Pausa clara de papel/materialidad y entrada al capítulo oscuro; primera foto se descubre con máscara de8% a0 al atravesar viewport | Misma secuencia; reduce foto completa | Cambio de capítulo compositivo, sin wipe repetido |
| Portfolio | Máscara por fotografía entre top95% y35%; interno y−3%→3% entre entrada/salida, scrub0,55. Hover independiente | Sin parallax touch; captions siempre visibles | Sin borde vacío, información no animada, sin scroll artificial |
| Obras→servicios | Cierre horizontal del proyecto, pregunta contextual y retorno a Paper | Flujo continuo | No forzar otra escena fijada |
| Servicios→recorrido | Acordeón0,28s, media0,3s; enlace explícito de idea a transformación y cambio a Charcoal | Cuatro imágenes accesibles verticales | Selección inmediata e interrumpible |
| Recorrido | Sticky CSS solo fine pointer, ancho≥1024 y alto≥740. Timeline normalizada0–3, scrub0,45: terreno/topografía→planta dibujada→planta comprimida y volumen trazado→foto del mismo sitio y retiro de contornos. No morph entre imágenes incompatibles | Cuatro etapas completas en flujo; igual alternativa para reduce, baja altura y sin JS | Ida/vuelta y links manuales coherentes; estados0/25/50/75/100 guardados |
| Recorrido→estudio | Se retira el dibujo técnico; salida textual hacia las personas y mesa de investigación en fondo Paper | Misma narrativa | No presentar fotografía conceptual como oficina real |
| FAQ→contacto | Preguntas en papel y cambio de escala/contraste hacia una pregunta directa | Sin fijación | Contacto no depende de completar efectos |
| Menú y controles | Dialog entrada CSS, subrayados y flechas; botón circular magnético máximo≈6 px con quickTo0,4s en puntero fino | Diálogo táctil; reduce instantáneo | Foco atrapado, Escape, retorno, no cursor personalizado |
| Tarjeta→ficha | Native cross-document View Transition API, nombre compartido por slug y0,6s. Links HTML normales | Progressive enhancement | Navegación y Back funcionan con o sin API |

## Decisiones técnicas

No se incorporó SplitText: dos máscaras explícitas preservan HTML y lectura sin plugin. No se incorporó Flip: la transición nativa comparte el medio entre documentos sin almacenar estado global ni depender de APIs experimentales de React. Sin WebGL ni MorphSVG: SVG dibujado y capas bastan para esta historia.

Lenis se probó como dependencia de desarrollo, con un único ticker GSAP y ScrollTrigger.update. No se incluye en la aplicación: no apareció ventaja medible en el prototipo y añadió cola de desplazamiento. Evidencia y limitaciones en `V2_PERFORMANCE_REPORT.md`. Touch mantiene scroll nativo.

No se anima globalmente todo con fade-up. La continuidad entre varios capítulos es compositiva; no se reclama que cada límite tenga un efecto técnico independiente.

## Riesgos controlados y límites

Máscaras y stroke-dashoffset implican pintura, a diferencia de transform/opacity. Se limitan a tres fotos y un SVG de pocos paths en una sola escena. No hay pin de ScrollTrigger ni scroll-jacking. Altura sticky acotada al viewport. No hay animación infinita.

La intro es más larga que el máximo conservador del roadmap V1; el CTA queda operativo y la interacción del usuario la completa. La revisión detectó LCP mediano de hasta 3,08s durante iteraciones; se corrigió sizes del hero y se acortó el reveal mobile. Medición final: LCP mediano 2,11s, tres corridas por debajo de 2,5s. Revisar además en equipo móvil físico. No hay medición de INP de campo.


