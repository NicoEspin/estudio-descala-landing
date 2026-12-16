# DESCALA — Revisión visual V2

15 diciembre 2026. Revisión sobre aplicación ejecutada y navegación Chromium real automatizada, además de las visitas interactivas a las referencias. No se evaluó solamente el código.

## Gate A — Base técnica

Build Next16.4.6 y TypeScript correctos. Home y tres fichas prerenderizadas. No errores de página detectados. Imágenes WebP con variantes reales, fuentes locales, lectura sin JavaScript y navegación normal como fallback.

Matriz de home:320,360,390,430,700,768,900,1024,1440,1920. En todos, scrollWidth≤clientWidth. A320 V1 desbordaba342 px; V2 mide305 px de contenido dentro del viewport320, con15 px reservados por scrollbar-gutter en Chromium desktop. Las tres fichas también pasan320. No hay overflow-x:hidden global. Los paths SVG pueden extender sus bounds geométricos, pero están recortados localmente dentro de su escena: no desbordan el documento.

## Gate B — Dirección de arte

Dos heroes y dos portfolios funcionales comparados en desktop/mobile antes de seleccionar. Evidencia: [prototipos](evidence/v2/prototypes/). Hero A sobre papel y portfolio A vertical seleccionados.

- Hero: arquitectura visible sin overlay oscuro; dos líneas, CTA independiente y localización desde el primer encuadre. Revisado desktop y mobile; el recorte vertical mobile se concentra en piedra, sombra y frente del pabellón.
- Mirada: pausa editorial con detalle de material, diferente del hero. El trazo continúa bajo la fotografía y enlaza el inicio del capítulo.
- Portfolio: general/detalle, pieza vertical y horizontal final; captions estables, navegación a fichas y CTA contextual. Sin huecos de grilla accidentales ni altura artificial de scroll.
- Servicios: lectura compacta, selección nativa y cambio de imagen de tamaño estable. Se corrigieron acentos mal codificados detectados en revisión visual.
- Estudio: mesa conceptual explícita, sin simular oficina, equipo ni testimonios.
- FAQ/contacto: pregunta directa, datos locales y dos campos opcionales; preview identificada como no enviada.
- Fichas: pregunta y decisión de diseño, secuencia de escalas, esquema interpretativo, estado conceptual y próxima exploración. Las capturas iniciales hechas durante navegación/lazy-load mostraban placeholders; se recapturaron después de recorrer y cargar los medios. No era ausencia de assets.

## Gate C — Motion

Apertura con máscaras de texto/foto, escala interna y trazo. Hero→mirada capturado0/25/50/75/100% del recorrido. CTA no se oculta por GSAP.

Recorrido capturado en0/25/50/75/100% y navegado en reversa. Terreno, planta, volumen y foto son capas distintas del mismo ejercicio. A50% conviven brevemente la planta comprimida y el volumen naciente; a75% aparece materialidad; a100% se retiran líneas. El último estado mantiene el árbol y el encuadre del primero. No se afirma que un esquema conceptual sea un plano exacto de una obra real.

Problema hallado: refrescar ScrollTrigger inmediatamente al cargar una imagen diferida podía interrumpir el desplazamiento suave a la última etapa. Corregido con refresh seguro, foco previo al scroll y alineación de entradas por hash. Ancla directa, última etapa y recorrido inverso pasan después de la corrección.

Shared-element: navegación desde foto a ficha y retorno grabados en Chromium. Técnica progresiva, links HTML normales; no se declara soporte universal ni prueba en Safari/Firefox.

## Gate D — Responsive y accesibilidad

Menú: showModal con fondo inerte; foco inicial, ciclo Tab/Shift+Tab, Escape, restauración de foco y scroll. Se añadió ciclo explícito de Tab para evitar que el foco termine en el chrome del navegador. Resize a desktop cierra el diálogo y devuelve foco al wordmark visible.

Reduced motion: sin intro/parallax/sticky; las cuatro etapas permanecen completas. Cambio dinámico de preferencia y resize restablecen la versión adecuada. Baja altura y touch usan flujo vertical; no hay pin de múltiples viewports en mobile.

Fallback sin JS: contenido y cuatro etapas visibles, navegación y acordeones nativos. La vista previa del formulario requiere JavaScript y no habilita un canal de envío.

Pendiente: dispositivos físicos, lectores de pantalla reales, zoom de sistema y pruebas manuales específicas de Safari/Firefox. Lighthouse 100 no reemplaza esas verificaciones.

## Gate E — Experiencia comercial

Consulta contextual servicio/proyecto preservada en URL y vista previa. Contacto breve utilizable sin completar campos opcionales. Cero solicitudes POST durante la prueba. Instagram proporcionado accesible. No teléfono ficticio, indexación ni publicación. Alcance de servicios y contenido institucional pendientes de confirmación, señalados.

## Evidencia y reproducción

- [Hero desktop](evidence/v2/final/1440-hero-100.jpg) y [mobile](evidence/v2/final/390-hero-100.jpg).
- [Recorrido0%](evidence/v2/verification/journey-0.jpg), [25%](evidence/v2/verification/journey-25.jpg), [50%](evidence/v2/verification/journey-50.jpg), [75%](evidence/v2/verification/journey-75.jpg), [100%](evidence/v2/verification/journey-100.jpg).
- [Tour desktop](evidence/v2/final/1440-tour.webm), [tour mobile](evidence/v2/final/390-tour.webm), full-page y todas las secciones en el mismo directorio.
- [Resultados funcionales](evidence/v2/verification/results.json), [comprobaciones ampliadas](evidence/v2/final/extended-checks.json), [dimensiones/traza](evidence/v2/final/report.json).
- Scripts en `scripts/`: capture, verify-v2, extended-checks, visual-review, performance y compare-scroll. Chromium local configurado explícitamente; ajustar CHROME_PATH del script de performance o ruta de instalación para otra máquina.

Las etiquetas0–100 del hero de entrada son muestras temporales separadas400 ms, no una API de control exacto de su timeline. Los porcentajes de transición de scroll y recorrido sí corresponden a su intervalo geométrico. Las grabaciones documentan estados intermedios; no son un benchmark de equipos de usuarios.
