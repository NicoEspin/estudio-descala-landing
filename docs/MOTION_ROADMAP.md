> Roadmap histórico previo a V2. El contrato implementado V3, con cinco etapas y nuevos encuadres, está en [MOTION_PLAN](MOTION_PLAN.md).

# DESCALA — Motion roadmap

Estado: propuesta de creative development, 15/12/2026. Ninguna timeline está implementada. Los valores son puntos de partida para prototipos, no duraciones medidas de las referencias.

## Dirección narrativa

**Mirar el lugar → reconocer una obra → entender las decisiones → conocer a quienes acompañan → conversar.** La línea nace de una lectura del sitio y termina relacionada con el espacio construido. Una cota, un contorno y un encuadre tienen significado; no deben convertirse en ornamentación persistente.

Tres momentos expresivos: apertura tipográfica breve; continuidad de escala en portfolio; evolución del proceso. El último será el gesto distintivo. Las secciones de soporte no compiten con ellos.

Referencias R1–R7 y límites de observación: [REFERENCE_ANALYSIS.md](REFERENCE_ANALYSIS.md). Las adaptaciones son diseños para Descala; no afirmaciones sobre mobile/reduced motion de los sitios externos.

## Contrato global

- Contenido visible en HTML y utilizable antes de inicializar motion. Solo aplicar estados iniciales ocultos cuando el controlador esté listo; revertirlos si falla. Ningún loader bloquea lectura/contacto.
- Separar elemento de layout, máscara y media transformable. Nunca animar el wrapper que determina el tamaño de todo el capítulo cuando solo deba moverse la imagen.
- Escala de tiempos: feedback 120–200 ms; cambios de estado 220–360 ms; entrada editorial 550–800 ms; gesto principal máximo ≈1,1 s. No añadir una espera global antes de habilitar navegación.
- Familias de easing: `power2.out` para UI; `power3.out` para entradas; `power2.inOut` para continuidad espacial; `none` cuando la progresión deba corresponder al scroll. Sin rebotes ni elasticidad en arquitectura.
- Hero solo una vez por entrada inicial; no repetirlo al volver desde una ficha. Imágenes entran una vez; proceso sí puede recorrerse en ambos sentidos. Ni body copy ni CTA esencial esperan un stagger.
- Reduced motion: eliminar scrub, pin y traslación; presentar todos los pasos y estados finales. Los cambios manuales pueden ser instantáneos. Leer `prefers-reduced-motion` en JS y reaccionar si cambia durante la sesión; la regla CSS existente es insuficiente para GSAP.
- Mobile/touch: scroll nativo, sin horizontal forzado. La escena de proceso se convierte en cuatro bloques legibles. No depender de hover. Tomar ancho, altura disponible, puntero y preferencia de movimiento como condiciones, no solo un breakpoint.
- Montaje con scope por sección, cleanup al desmontar, `matchMedia().revert()`/contexto GSAP equivalente; cancelar listeners y observers. Evitar animaciones duplicadas en React Strict Mode. Recalcular al terminar carga de media y fuentes, no en cada evento scroll.
- Un solo dueño de cada propiedad transformada. No enfrentar hover CSS, GSAP y Flip sobre el mismo nodo.
- Teclado, enlaces, historial y anclas tienen prioridad funcional; animación interrumpible. `aria-live` solo para interacción manual pertinente, nunca por frame.

## M01 — Navegación y menú

**Referencia exacta:** R2 [PDA home](https://pda.archi/), header compacto observado al salir del hero. Para el menú se parte del [overlay V1 verificado](evidence/descala-mobile-menu.jpg); no se atribuye ese menú a PDA.

- **Intención / elementos:** mantener orientación y contacto. Header, fondo de contraste, enlaces, botón de menú y panel.
- **Inicial → final:** header completo en hero → barra compacta al volver hacia arriba; menú cerrado/inaccesible → panel abierto con enlaces accesibles. Wordmark siempre estable, corregido antes de animar.
- **Trigger:** salir del hero y detectar desplazamiento ascendente; click/Enter del botón; Escape o enlace para cerrar.
- **Timeline / duración / easing:** barra `y:-100%→0`, 180 ms `power2.out`; overlay opacity 0→1 y `y:-8→0`, 240 ms; enlaces acompañan desde 60 ms, stagger 35 ms, total ≤360 ms. Cierre 180 ms sin esperar stagger inverso.
- **Scroll / siguiente sección:** sin pin. Abrir congela el fondo manteniendo su posición; cerrar restaura. Selección de ancla cierra, navega y ubica foco en el destino sin quedar tapado por header.
- **Mobile / reduced motion:** objetivo 44 px, foco inicial en primer enlace, contención y restauración al botón, fondo `inert`; en reduce apertura/cierre instantáneo. Paisaje bajo: panel con scroll propio.
- **Técnica / rendimiento:** CSS o WAAPI para panel; JS mínimo para estado y foco. No GSAP obligatorio; no blur/backdrop costoso a pantalla completa.
- **Aceptación visual:** 5 aperturas/cierres rápidos no dejan panel parcial, scrollbar perdido ni foco detrás; el logo no salta; cualquier fondo permite leer el CTA.

## M02 — Hero: primera mirada

**Referencia exacta:** R1 [MERSI home](https://www.mersi-architecture.com/), fotografía y placa del primer proyecto. Se toma la jerarquía foto/identidad; el reveal por líneas siguiente es una propuesta propia, no una animación copiada o medida allí.

- **Intención / elementos:** presentar una voz clara y permitir mirar la arquitectura. Foto, hasta tres unidades de título, kicker y CTA.
- **Inicial → final:** foto ya pintada con escala 1,025 → 1; líneas dentro de máscaras `yPercent:105→0`; CTA y descripción visibles desde el inicio.
- **Trigger:** primera visita, controlador listo y tipografía disponible. No esperar la descarga de todas las imágenes.
- **Timeline / duración / easing:** t=0 foto 750 ms `power2.out`; t=80 ms título 650 ms `power3.out`, stagger 75 ms; t=200 ms kicker opacity 0,7→1 durante 300 ms. Total ≤1 s. No ocultar el h1 si el usuario ya comenzó a desplazarse.
- **Scroll / siguiente sección:** sin pin ni scrub de h1. Scroll temprano completa/interrumpe la intro. La imagen permanece estable; M03 inicia al acercarse el límite inferior.
- **Mobile / reduced motion:** mismo orden, desplazamiento de línea reducido y total ≤650 ms; evitar escala si compromete el recorte. En reduce foto y texto finales sin timeline.
- **Técnica / rendimiento:** wrappers por línea si el corte es explícito; SplitText solo si se decide composición automática, con redivisión tras fuentes/resize y accesibilidad del h1 preservada. Transform/opacity; no blur, canvas, video ni duplicado del hero.
- **Aceptación visual:** casa y CTA comprensibles antes de 1 s; ningún descendente serif recortado; al volver desde una ficha el usuario recupera contexto sin otra intro. Validar foto real a 320, 390, 768 y 1440.

## M03 — Hero → manifiesto: el trazo encuentra una pregunta

**Referencia exacta:** R3 [Bélanger, primer edificio](https://60.belangersalach.ca/), contorno relacionado con arquitectura; R1 [Agence](https://www.mersi-architecture.com/agence), marco que conserva relación con la imagen. Continuidad entre secciones diseñada para Descala.

- **Intención / elementos:** pasar de atmósfera a observación del lugar. SVG de trazo, línea de retícula y primera foto del manifiesto; no el bloque de texto entero.
- **Inicial → final:** línea breve con path parcialmente dibujado → alineación con el borde de imagen y retiro progresivo. La foto pasa de un encuadre 8% más cerrado a su encuadre completo.
- **Trigger:** unión hero/manifiesto entre 85% y 30% de la altura del viewport.
- **Timeline / duración / easing:** progreso de scroll 0–0,6 dibuja path; 0,35–0,9 abre máscara `inset(8% 0)`→0; 0,8–1 baja presencia del trazo. `ease:none`, scrub propuesto 0,2 s. Distancia ≈0,65 viewport; no duración fija porque la controla el usuario.
- **Scroll / siguiente sección:** reversible y sin pin; al entrar en la lectura del manifiesto el trazo termina. No atraviesa párrafos ni se mantiene fijo durante todo el sitio.
- **Mobile / reduced motion:** trazo más corto, sin conexión larga entre capítulos; reveal temporal 350 ms o estático. Reduce: trazo final discreto y foto completa.
- **Técnica / rendimiento:** SVG simple con `stroke-dasharray/offset` y máscara rectangular. Calcular longitud una vez por layout; no hace falta DrawSVG ni MorphSVG. No asumir aceleración gratuita de `clip-path`: medir repaint.
- **Aceptación visual:** extremos alineados a la grilla a todas las anchuras; no parece cable arbitrario, no tapa el cue, no deja un hueco blanco al saltar por ancla. Si no comunica relación con el sitio, eliminar el gesto.

## M04 — Manifiesto: lectura y pausa

**Referencia exacta:** R1 [Agence](https://www.mersi-architecture.com/agence), relación texto concentrado/imagen; R5 [SANTAL](https://santalarch.com/), primer statement sobre retícula.

- **Intención / elementos:** dar tiempo a una idea específica. Título, párrafo y foto. La foto ya puede participar en M03; nunca recibe dos timelines simultáneas.
- **Inicial → final:** título y párrafo en posición de lectura; a lo sumo una línea de énfasis pasa opacity 0,75→1. Foto conserva el estado final de M03.
- **Trigger:** título entra al 80% del viewport, una vez.
- **Timeline / duración / easing:** opcional énfasis único 450 ms `power2.out`. Sin animación por caracteres ni secuencia palabra a palabra.
- **Scroll / siguiente sección:** lectura libre. El borde de foto y el inicio del portfolio comparten alineación; el cambio de fondo sucede en el flujo normal.
- **Mobile / reduced motion:** estático; no hacer desaparecer texto ni demorar su lectura. Reduce igual.
- **Técnica / rendimiento:** CSS/IntersectionObserver si se conserva el énfasis. Sin dependencias nuevas. No usar SplitText en párrafos.
- **Aceptación visual:** se puede leer la pregunta y su respuesta sin esperar, con una pausa de escala respecto del hero. Si el efecto apenas aporta, se entrega estático.

## M05 — Portfolio: una obra conduce a otra

**Referencia exacta:** R2 [PDA home, proyectos](https://pda.archi/), fachada grande→encuadre central→coexistencia con pieza siguiente; R1 home para el peso de la fotografía.

- **Intención / elementos:** descubrir una decisión de cada obra sin perder relación entre casos. Wrapper, máscara, foto, caption y número de cada proyecto.
- **Inicial → final:** primera pieza en encuadre expandido → encuadre editorial dentro de grilla; piezas siguientes `inset(0 0 12% 0)`→0 y media escala 1,035→1. Captions legibles desde su entrada, sin barridos de texto.
- **Trigger:** primera pieza, desde `top 80%` hasta `top 25%`; las restantes al 85% visible de entrada.
- **Timeline / duración / easing:** solo primera expansión vinculada a 0,7 viewport, `ease:none`, scrub 0,2. Resto una vez: máscara 650 ms y escala 800 ms `power3.out`. Hover opcional escala 1→1,02 en 350 ms; salida 220 ms.
- **Scroll / siguiente sección:** vertical, sin track horizontal ni snap. La última imagen comparte borde con el arranque de servicios; no agregar pin de salida. No dejar pantallas enteras sin información entre piezas.
- **Mobile / reduced motion:** grilla vertical, ancho mínimo útil mayor al actual si el detalle lo pide; reveal opacity 200 ms, sin scrub/parallax. Reduce: imágenes completas y hover sin escala.
- **Técnica / rendimiento:** GSAP + ScrollTrigger para primera pieza; observer/CSS o el mismo controlador acotado para resto. Media fuera del primer viewport lazy; `sizes` y variantes reales. No simultanear transform de hover sobre el nodo del scrub.
- **Aceptación visual:** los tres casos se distinguen por contenido y composición; foto y caption permanecen unidos; scroll rápido/ancla no dejan máscaras cerradas. La composición estática debe funcionar antes del reveal.

## M06 — Tarjeta → ficha de proyecto (fase opcional)

**Referencia exacta:** R6 [Codrops Palmer Grid](https://tympanus.net/Tutorials/PalmerDraggableGrid/), grilla→Rustic Urn; implementación Flip documentada en su [tutorial](https://tympanus.net/codrops/2025/09/01/recreating-palmers-draggable-product-grid-with-gsap/).

- **Intención / elementos:** la obra seleccionada sigue siendo el mismo objeto visual. Imagen compartida, fondo y título de destino.
- **Inicial → final:** rectángulo de la tarjeta en su posición de scroll → rectángulo hero de ficha, con un único recorte focal consistente. El resto cambia mediante fade breve.
- **Trigger:** navegación normal por enlace. Excluir abrir en nueva pestaña, teclas modificadoras, ruta externa o imagen no lista.
- **Timeline / duración / easing:** t=0 captura estado; transición de imagen 600 ms `power2.inOut`; fondo 180 ms; título destino desde t=300 ms durante 300 ms. Si destino/media no están disponibles, navegar sin bloquear.
- **Scroll / siguiente sección:** restaurar scroll al volver; foco y título del documento deben pasar al destino. La ficha continúa con galería editorial nativa y cierra con próximo caso/consulta.
- **Mobile / reduced motion:** preferir navegación directa o fade ≤150 ms; reduce directo. No overlay flotante sobre un teclado abierto ni imágenes ampliadas fuera del viewport.
- **Técnica / rendimiento:** comparar View Transition API con detección de soporte y Flip en prototipo. Flip no comparte nodos automáticamente entre rutas App Router: exige arquitectura de transición persistente y gestión del desmontaje. Evitar Barba y otro router. Elegir una técnica, no ambas. Como máximo una copia temporal, eliminada al terminar o abortar.
- **Aceptación visual:** sin frame vacío, sin doble imagen, sin salto de focal point; Back retorna al mismo caso; recarga/URL directa funcionan sin transición. Si compromete historial o carga, se descarta de V2.

## M07 — Servicios: explicar alcance

**Referencia exacta:** [acordeón V1 observado](evidence/descala-desktop-services.jpg). R2 aporta continuidad editorial; no se afirma haber probado su acordeón. La coordinación con media es una propuesta Descala.

- **Intención / elementos:** relacionar servicio con entregable. Botón, icono, panel y media contextual autorizada.
- **Inicial → final:** servicio anterior abierto → nuevo abierto; panel `height:0`/contenido sin presencia → altura medida y opacity 1; icono 0→45°. Si hay fotos diferentes, la nueva reemplaza a la anterior.
- **Trigger:** click/Enter/Space; nunca hover como único disparador.
- **Timeline / duración / easing:** altura 280 ms `power2.inOut`, fade de texto 160 ms desde t=70; icono 200 ms. Media crossfade 300 ms en área de tamaño estable. Sin imagen nueva, no fingir un cambio fotográfico.
- **Scroll / siguiente sección:** sin pin; no auto-scroll al abrir salvo corrección mínima de foco fuera de vista. El cierre conduce al proceso con una alineación común, sin wipe global.
- **Mobile / reduced motion:** mismo control, altura natural y botón 44 px; media secundaria después del texto. Reduce instantáneo, no esperar evento de animación para actualizar semántica.
- **Técnica / rendimiento:** CSS/grid o WAAPI para panel; comparar altura medida si hay contenido dinámico. No Flip para una simple expansión. Cancelar mediciones/transiciones previas ante clicks rápidos.
- **Aceptación visual:** cambio no produce dos paneles superpuestos ni saltos al terminar; `aria-expanded` coincide; el texto no se corta a 200% de zoom.

## M08 — Proceso: del sitio al espacio (firma principal)

> Actualización autorizada 16/12/2026: la excepción mobile sin sticky de este plan histórico fue reemplazada por [JOURNEY_MOBILE](JOURNEY_MOBILE.md). Reduced motion y sin JS conservan la secuencia en flujo.

**Referencia exacta:** R3 [Bélanger](https://60.belangersalach.ca/), foto del primer edificio y contorno; no se pretende copiar todo su recorrido. [Estado V1](evidence/descala-desktop-journey.jpg).

- **Intención / elementos:** demostrar cómo una observación se convierte en decisión y luego en espacio. Un caso real: foto del terreno, vector de implantación/planta, volumen simple y foto terminada, más cuatro textos breves y controles.
- **Inicial → final:** 01 sitio con una orientación relevante → 02 plano con patios/recorrido → 03 volumen y encuentro material → 04 foto de ese espacio con contorno alineado que se retira. Todos los medios deben corresponder al mismo proyecto. Mientras no haya material, prototipo explícitamente conceptual y no publicable como obra.
- **Trigger:** desktop con ancho ≥1024, altura ≥760 y sin reduce: panel sticky desde su entrada hasta terminar cuatro bloques de texto en flujo. Cada bloque activa un estado. Anclas y botones permiten seleccionar etapa sin obligar a completar scroll.
- **Timeline / duración / easing:** progreso total previsto en ≈2,4 viewports de recorrido adicional, ajustar con lectura real. Segmentos 0–0,25 / 0,25–0,5 / 0,5–0,75 / 0,75–1. Entre etapas: trazo 400 ms `power2.inOut`, imagen 350 ms `power2.out`, texto permanece legible. En modo scrub, interpolación geométrica `none` con settling ≤0,2 s; estado semántico cambia por umbral con histéresis, no por frame.
- **Scroll / siguiente sección:** sticky solo el visual, sin capturar rueda ni página completa; los cuatro textos existen en flujo. Al acabar, visual y último bloque salen normalmente hacia estudio. Botón manual mueve al bloque correspondiente; no mantener dos fuentes de estado contradictorias.
- **Mobile / reduced motion:** cuatro pasos verticales visibles, con pequeñas miniaturas; sin sticky/pin ni necesidad de tocar puntos. En reduce cada paso tiene su imagen final y contorno estático. Controles opcionales de salto, no carrusel obligatorio.
- **Técnica / rendimiento:** GSAP + ScrollTrigger, CSS sticky y SVG por capas. Paths propios compatibles: stroke drawing y crossfade; no morphing arbitrario de planta a fotografía. Mostrar/hide de capas según escena; una imagen activa y siguiente precargada, no video/3D en loop. Medir trazos y rectángulos una vez tras media/layout.
- **Aceptación visual:** sin leer rótulos se reconoce una evolución del mismo espacio; al invertir scroll se conserva continuidad; al entrar en etapa 3 por ancla no aparece etapa 1 incorrecta. Primer y último encuadre corresponden al caso real. Si no se puede demostrar esa correspondencia, simplificar a secuencia editorial estática.

## M09 — Estudio y prueba de confianza

> Actualización autorizada 16/12/2026: el usuario aportó reseñas reales y solicitó un componente con autoavance. Ver [TESTIMONIALS](TESTIMONIALS.md) para el contrato implementado, pausa, reduce y pruebas.

**Referencia exacta:** R1 [MERSI Agence](https://www.mersi-architecture.com/agence), convivencia de voz institucional, imagen y personas identificadas en contenido; contraste con la [V1 local](evidence/production-desktop-studio.jpg). La entrada de retrato se propone para Descala.

- **Intención / elementos:** pasar de decisiones a responsables reales. Retrato/mesa, nombres, roles y un testimonio autorizado o compromiso verificable.
- **Inicial → final:** encuadre humano con máscara inferior 6% → foto completa; textos visibles. La confianza se integra con estudio si falta fuente; no animar una cita inventada.
- **Trigger:** foto entra al 85% del viewport, una vez.
- **Timeline / duración / easing:** máscara y `y:12→0` durante 550 ms `power3.out`; nombre opacity 0,8→1 en 200 ms concurrentes. Una cita real puede aparecer con opacity durante 250 ms, sin carrusel automático.
- **Scroll / siguiente sección:** sin pin/parallax. El estudio desemboca en FAQ o contacto, reduciendo distancia comercial. No otra gran transición de color obligatoria.
- **Mobile / reduced motion:** retrato estable, nombre junto a foto; reduce todo final, sin desplazamiento.
- **Técnica / rendimiento:** CSS/observer o timeline local ligera. No SplitText ni Flip. Imagen responsive con crop humano controlado; no perseguir al puntero con retratos.
- **Aceptación visual:** queda claro quién habla y por qué confiar; foto y nombre nunca separados por más de una pantalla mobile; ninguna comilla decorativa simula un cliente.

## M10 — FAQ: claridad funcional

**Referencia exacta:** [FAQ V1 recorrida](evidence/descala-mobile-faq.jpg). No se propone importar un efecto de galería para preguntas.

- **Intención / elementos:** resolver dudas con respuesta inmediata. Pregunta, chevron y respuesta.
- **Inicial → final:** panel cerrado → abierto a altura natural; chevron 0→180°; política de un panel abierto o todos cerrados preservada.
- **Trigger:** click o activación por teclado.
- **Timeline / duración / easing:** panel 220 ms `power2.inOut`; opacity 120 ms; chevron 180 ms. No delay. Sin reveal de título por caracteres.
- **Scroll / siguiente sección:** nativo, sin pin. Mantener pregunta activada en su posición útil; flujo normal hacia contacto.
- **Mobile / reduced motion:** respuesta 15–16 px, targets 44 px; reduce instantáneo; lectura y orden de foco intactos.
- **Técnica / rendimiento:** CSS o WAAPI; mismo primitivo accesible que servicios con parámetros distintos, sin nueva biblioteca. Una medición por cambio si es necesaria, ninguna por frame.
- **Aceptación visual:** pulsaciones rápidas no cortan respuestas ni dejan espacios vacíos; foco visible y estado ARIA correctos; 200% zoom no pierde contenido.

## M11 — Contacto: de la idea a la conversación

**Referencia exacta:** [contacto V1 en producción](evidence/production-desktop-contact.jpg), [vista previa probada](evidence/descala-desktop-contact.jpg). R1 aporta la jerarquía de información compacta; no se presume un comportamiento no probado de su formulario.

- **Intención / elementos:** completar una acción comprensible. Título, campos, CTA, nota de canal y estado de preview.
- **Inicial → final:** formulario visible y utilizable; subrayado de foco cambia color/escala lateral 0,8→1. Preview cerrado → bloque visible. En producción, apertura del canal oficial, sin falsa confirmación de envío.
- **Trigger:** foco, selección, submit de preview o click del enlace productivo.
- **Timeline / duración / easing:** feedback de foco 140 ms `power2.out`; preview altura natural y opacity 0→1 en 180 ms. CTA flecha 2 px/140 ms al hover/focus; feedback táctil inmediato.
- **Scroll / siguiente sección:** sin pin, revelado de campos ni captura de scroll. Se accede desde cualquier ancla; footer en flujo natural.
- **Mobile / reduced motion:** campos ≥16 px propuestos, teclado sin salto de layout, CTA accesible; reduce cambios instantáneos. No mover el formulario cuando tiene foco.
- **Técnica / rendimiento:** CSS/estado React existente; no GSAP. Anuncio discreto del preview, sin transferir contenido libre a analytics. Reservar espacio o mantener el nuevo bloque cerca del botón para evitar desplazamientos sorpresivos.
- **Aceptación visual:** usuario entiende si prepara mensaje o abre canal; datos conservados al editar, no doble apertura por click rápido; nunca muestra “enviado” por abrir WhatsApp.

## M12 — Footer y retorno

**Referencia exacta:** [footer V1](evidence/descala-mobile-footer.jpg); tratamiento propio de enlaces consistente con M01/M11.

- **Intención / elementos:** cierre legible y salida rápida. Wordmark, enlaces y retorno al inicio.
- **Inicial → final:** estático; flecha del enlace cambia 2 px en interacción. Retorno lleva al inicio sin repetir intro.
- **Trigger / timeline / duración / easing:** hover/focus 140 ms `power2.out`; click de retorno usa scroll nativo suave si no hay reduce, sin fijar una duración artificial.
- **Scroll / transición:** sin pin ni footer que tape el formulario. No hay siguiente capítulo; volver restaura inicio y orientación.
- **Mobile / reduced motion:** mismo contenido; reduce scroll instantáneo y flecha estática. Mantener foco útil tras retorno.
- **Técnica / rendimiento:** CSS y ancla; ninguna dependencia.
- **Aceptación visual:** no pierde datos del formulario por efecto visual; logo y créditos legibles; sin vacío final ni animación en loop.

## Dependencias y decisiones condicionadas

| Herramienta | Uso previsto | Condición de incorporación | Alternativa |
|---|---|---|---|
| GSAP core + ScrollTrigger | M03, M05, M08 | Prototipo conjunto aprobado y mejora clara sobre estados estáticos | Sticky CSS + observer |
| SplitText | M02, solo si cortes automáticos | Demostrar resplit, semántica y ausencia de layout shift | Wrappers por línea propia |
| Flip | M06 | Prototipo de continuidad entre rutas con Back/foco correctos | View Transition API o navegación directa |
| Lenis | Opcional para sincronización desktop | Comparación A/B de rueda/trackpad que muestre mejora; targets y anclas intactos | Scroll nativo, decisión predeterminada |

Si se adopta Lenis, sincronizar con ScrollTrigger y un único reloj de actualización; no mantener dos loops RAF, no suavizar touch por defecto y destruirlo con reduce. Verificar enlaces con hash, teclado, restore de historial y overlays. No añadir ScrollSmoother junto a Lenis.

## Presupuesto y aceptación de motion

Estos son **objetivos futuros**, no mediciones de la V1:

- LCP ≤2,5 s, INP ≤200 ms, CLS ≤0,1 en campo p75 cuando exista tráfico suficiente; laboratorio móvil representativo antes del lanzamiento.
- Hero raster servido idealmente ≤300 KB mobile y ≤500 KB desktop, sujeto a comparación visual; medios bajo fold diferidos. No sacrificar arquitectura a artefactos de compresión.
- Coste incremental inicial de motion objetivo ≤50 KB gzip frente al baseline medido; cargar plugins opcionales cuando se necesiten. Si se supera, justificar con medición y recortar alcance.
- Objetivo de 60 Hz en equipo de referencia: revisar trazas de 10 s en M05/M08; ningún trabajo propio repetido >50 ms y ausencia de layout forzado por frame. No prometer 60 FPS universales.
- Revisar 0/25/50/75/100% de las escenas, scroll inverso/rápido, navegación directa a ancla, resize con escena a mitad, fallo de media, cambio de reduce y desmontaje de ruta.
- Videos de revisión desktop/mobile deben mostrar el recorrido completo y los tres gestos principales, junto a capturas de sus estados finales. Los assets de esta auditoría son capturas estáticas, no esas futuras grabaciones.

Orden: corregir contenido/layout → M01/M07/M10/M11 → prototipo M08 → M02/M03/M05 → M09/M12 → evaluar M06 y Lenis. No convertir todos los bloques en escenas antes de demostrar el núcleo.

