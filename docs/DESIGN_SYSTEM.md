# Descala — sistema visual V4

16/12/2026. Implementación local, demo privada. Este documento y la [dirección V4](V4_ART_DIRECTION.md) describen el contrato vigente; los reportes V2/V3 permanecen como historial.

## Dirección

**Una abertura en el paisaje.** La cubierta longitudinal del pabellón organiza la apertura, los pares fotográficos, el ensamblaje y el cierre. La composición cambia de escala; no se aplica un reveal uniforme a todos los capítulos.

Paper #f2f0e9, Stone #d2cfc5, Sand #a49b8d, Olive #73786b, Olive ink #525b48 y Charcoal #1c1d1a. El recorrido usa una variación profunda de Olive (#242720). Se mantienen Manrope local 400–700 e Instrument Serif local normal/italic. La apertura usa dos planos de Manrope; la segunda voz serif se reserva para pausas y el cierre. Sin nuevas familias ni recursos de terceros.

## Composición implementada

- Apertura: «De la idea» arriba a la izquierda, fotografía longitudinal y «al espacio» debajo a la derecha. Caption independiente, contexto local y CTA disponibles. Escala tipográfica acotada tanto por ancho como por altura para no invadir el CTA en 1920×900. La foto está visible desde la primera pintura.
- Mirada: «El primer plano es el lugar», texto a la izquierda y material a la derecha. Hero y mirada comparten controlador; el encuadre se expande, las líneas se separan y la imagen secundaria encuentra el borde siguiente.
- Portfolio: tres pares editoriales. Pabellón exterior/interior; Patio fotografía/sección; Horizonte fotografía/diagrama. «Ver de cerca» modifica proporciones y crops dentro de la home. Caption, pregunta y enlaces a fichas permanecen presentes. El orden de Patio invierte el peso de las piezas.
- Servicios: conserva acordeón y contenido propuesto. El trazo de la salida del portfolio entra en la superficie Stone; la línea del cierre de servicios continúa en el borde de la escena del recorrido.
- Recorrido: cinco etapas, misma geometría y encuadre. Cubierta, apoyos, celosía y basamento se separan y se reúnen; cinco superficies fotográficas independientes incorporan materia y juntas antes del paisaje completo.
- Estudio y FAQ: pausas de lectura. La mesa sigue identificada como conceptual. El menú modal conserva su comportamiento y recibe enlaces con desplazamiento de margen y un cierre gráfico editorial.
- Contacto: «El próximo espacio empieza con vos». El dibujo de cubierta converge desde la regla superior y recupera la apertura. El formulario permanece independiente del motion.
- Fichas: una estructura compartida con composición por caso: pabellón panorámico, Patio más vertical/desplazado y Horizonte con secuencia escalonada. Se preservan rutas y transición nativa progresiva.

## Responsive y accesibilidad

Mobile tiene fotografía completa entre las dos unidades tipográficas, galería en pares verticales y detalle ampliable. Desde el pedido del 16/12/2026, el recorrido mobile/tablet ocupa 100dvh con sticky CSS: cinco momentos cambian texto e imagen sobre la misma timeline de escritorio. La secuencia en flujo se conserva para reduced motion y sin JS. Ver [contrato mobile](JOURNEY_MOBILE.md). En reduced motion no hay apertura animada, parallax, dibujo vinculado a scroll ni Flip; el reencuadre es inmediato.

Retícula con mínimos intrínsecos neutralizados; sin overflow global para tapar defectos. Gutter clamp(24px,4vw,80px), mobile 22/20px. Cuerpo 15–16px, campos 16px y botones de al menos44px. Matriz y límites de validación: [revisión visual](V4_VISUAL_REVIEW.md).

## Arquitectura

`home-page`, contenido, dibujos, `selected-works` y fichas mantienen composición de servidor. `HeroScene`, `GalleryMotion`, `JourneyMotion` y `EditorialMotion` tienen scope y limpieza locales. Los estados de formulario, menú y servicios siguen separados. `app/v3.css` se carga después de los estilos V2; las reglas anteriores se conservan para comparar y cubrir primitivas no modificadas.

La galería separa nodo de cambio de disposición, máscara, profundidad interna y hover. Flip se importa al accionar un reencuadre; Three.js es solo una dependencia del laboratorio. No hay canvas en producción. Medios y fuentes V2 se reutilizan, con sus créditos y condición conceptual intactos.

`ArchitecturalDrawing` selecciona sus capas estáticas desde servidor según la etapa. Solo la escena animada incluye el juego completo. Las láminas verticales conservan su imagen y geometría sin transportar medios/SVG que permanecerían ocultos.

## Refinamiento V4

Exposición desktop con altura reservada para estabilizar el pie de proyecto durante Flip. Tres entradas de encuadre y profundidad diferenciadas. Contorno, divisiones, cotas y topografía reciben jerarquías de trazo propias. Mobile concentra las cinco etapas en un panel sticky; el eje continuo y las láminas en flujo quedan como alternativa para reduce y sin JS. El estudio incorpora preguntas de uso cotidiano sin simular equipo real. El menú señala capítulo activo y resuelve Tab explícitamente para incluir todos los enlaces también en WebKit. La apertura gana altura fotográfica; su caption queda al inicio del encuadre para evitar competir con la segunda línea durante el scroll. A600px/zoom se calcula la posición de la fotografía según el tamaño del título. El cierre mobile reduce su segunda voz para acercar la consulta.

## Testimonios y mapa — 16/12/2026

Después de estudio, la superficie Paper continúa con un bloque editorial de confianza: Manrope para título y atribución, Instrument Serif para citas literales, calificación 5,0 y estrellas en Olive ink. La composición pone calificación a la izquierda y voz a la derecha; mobile apila y compacta la calificación. El escenario reserva la altura de las citas para que controles y sección siguiente no salten entre voces. Autoavance de 7,5s con pausa visible, navegación manual y fuente de Google. Cinco estrellas reemplazan la leyenda de fragmento/5-5. Se eliminó el desplegable «Leer las 22 reseñas compartidas» con sus bordes, según el ajuste del usuario.

El footer integra el iframe de Maps provisto por el usuario, con ancho fluido, lazy loading, título accesible y enlace permanente a la ficha; dos columnas en desktop y apilado en mobile. No se agrega dirección postal inferida ni se cambia el modo demo. Contrato y límites de validación: [TESTIMONIALS](TESTIMONIALS.md).
