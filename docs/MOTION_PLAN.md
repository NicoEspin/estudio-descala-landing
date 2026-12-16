# Descala — contrato de motion V4

16/12/2026. Contrato implementado; reemplaza V3 y las previsiones anteriores de M02/M03/M05/M08/M11. La descripción precisa de escenas, offsets, easings y propiedad de nodos está en [V4_MOTION_POLISH](V4_MOTION_POLISH.md). El roadmap previo se conserva como contexto, no como prueba de ejecución.

## Gramática y propiedad

Tres gestos: **abrir un encuadre**, **cambiar la relación conjunto/detalle**, **ensamblar un espacio**. El dibujo del cierre recupera el tercero sin detener el contacto. Se retiran las máscaras repetidas por fotografía y el reveal de cada metadato de V2.

Tokens en `lib/motion.ts`: power3.out para la apertura, power2.inOut para estructura, power2.out para apoyo, scrub0,55, journeyScrub0,45, exposición0,35, stagger0,14, reencuadre0,85s, parallax3%. La apertura tipográfica usa1,1s desktop/0,7s mobile. El medio LCP no recibe máscara de entrada ni opacidad inicial0. El movimiento secundario y los controles usan CSS con --ease,0,25–0,6s. Los campos y párrafos no se animan por carácter ni por frame.

## Escenas

| Escena | Inicio / desarrollo / fin | Alternativa |
|---|---|---|
| Apertura | Dos unidades semánticas entran mediante máscaras de texto. Foto visible, escala interna1,04→1 desktop. Rueda/touch completan intro. CTA siempre utilizable | Reduce estático; foto mobile sin tween |
| Hero→mirada | Timeline entre hero top/top y mirada top/25%: salida0–0,28, foto x−4vw,y110,scale1,055 al final; líneas con menor recorrido; detalle material anticipa llegada desde0,35 | Mobile/tablet en flujo con continuidad de composición |
| Portfolio | Máscaras de encuadre diferenciadas, imagen interna y detalle en capas propias; top92%→bottom25%, scrub0,35. Altura reservada para estabilizar pie de obra | Touch/reduce sin scroll transforms |
| Conjunto→detalle | Botón nativo y aria-pressed; captura de dos rectángulos con Flip.getState, cambio de columnas/crop y Flip.from0,85s. Plugin importado al primer uso. Revisiones descartan importaciones tardías obsoletas; clicks rápidos completan y reemplazan el tween previo | Reduce cambia layout de inmediato; import fallido cambia layout sin animar; sin JS los dos medios y links existen |
| Obras→servicios | El borde inferior se prolonga como una línea en Stone. Sin otra cortina ni animación de texto | Misma geometría en flujo |
| Servicios→recorrido | Línea vertical del borde derecho atraviesa el cambio Stone/Olive y llega a la regla del recorrido | Sin captura de scroll |
| Recorrido | Desktop conserva sticky CSS (ancho≥1024, alto≥740, pointer:fine). Mobile/tablet/touch y baja altura: panel sticky de 100dvh sobre 500svh de recorrido, layout top/top → bottom/bottom. Misma timeline0–4, scrub0,45; texto, indicador y geometría comparten playhead. Estado por umbral sin React por frame | Reduce o sin JS: cinco escenas verticales completas. Ventanas bajas y anchas usan dos columnas; zoom o altura extrema permiten scroll interno nativo |
| FAQ→contacto | Cubierta dibujada desde la regla superior de contacto, top95%→top20%, scrub0,55. Relaciona el cierre con el horizonte de apertura | Dibujo final estático; formulario siempre disponible |
| Ficha / Back | View Transition cross-document0,6s progresiva y enlaces HTML. Se conserva V2, sin router persistente adicional | Navegación normal donde la API no existe; reduce sin transición |

## Cinco momentos del mismo pabellón

0–1: terreno y topografía ceden presencia mientras aparece y se dibuja la planta. 1–2: planta comprimida, despiece de basamento, apoyos y cubierta con líneas de ensamblaje. 2–3,2: techo baja155 unidades SVG después de apoyos/celosía; cinco superficies fotográficas y sombra se reúnen en secuencia con easing propio. 3,2–4: fotografía completa, retiro de contornos, topografía, orientación y superficies parciales. El árbol y el encuadre se conservan.

Navegación manual y hash alinean el artículo a110px. Se cambió desde el centro del viewport al revisar el panel inicial parcialmente fuera de pantalla. Los hashes V2 de lugar/plano/volumen/espacio permanecen; materia añade uno nuevo.

## Limpieza y límites

useGSAP, refs, matchMedia y scopes locales. Se revierten triggers/tweens y se retiran listeners propios, callbacks de imágenes y frames de alineación. Flip se completa ante resize o cambio a reduce; se cancela al desmontar. No hay ticker propio, loop permanente, actualización de React por frame ni medición de layout por frame.

Stroke-dash y recorte material implican paint: quedan acotados al SVG de una escena. No se presentan como gratuitos. El prototipo WebGL tiene render bajo demanda y liberación de recursos, pero no se importa en la app. No Lenis, SplitText, MorphSVG, modelos externos o canvas global.

Evidencia vigente: [comparación](../evidence/v4/comparison.html), [estados y videos](../evidence/v4/final/), [pruebas](../evidence/v4/verification/), [coste local](../evidence/v4/performance/). Los experimentos SVG/Three V3 se conservan como historial; no se repitió WebGL sin una necesidad nueva. Los números de laboratorio y sus límites se describen en el reporte específico.

## Actualización mobile — 16/12/2026

El pedido de recorrido inmersivo mobile reemplaza la excepción mobile de M08 del roadmap y V4. No se incorporaron dependencias. Ver [alcance y evidencia](JOURNEY_MOBILE.md).

## Testimonios — 16/12/2026

Nuevo bloque después de estudio y antes de FAQ, con 22 voces suministradas por el usuario y enlace a su ficha de Google. Rating, cinco estrellas y regla editorial entran con una timeline única al alcanzar top/78%, en todos los anchos y tipos de puntero. La cita inicial acompaña la entrada con 18px de recorrido y opacidad 0,4→1. Sin pin ni captura del scroll.

Los testimonios avanzan automáticamente cada 7,5s mientras el lector está visible. El pase se detiene fuera de pantalla, con documento oculto, al entrar con foco o mouse y mediante Pausar/Reanudar. Flechas, teclado y swipe permiten navegar y reinician el intervalo. Transición anterior 0,22s y nueva cita 0,65s desde t=0,12; progreso 0,7s. Transform y opacidad en nodos propios, sin estado React por frame. Pulsaciones rápidas cancelan la transición anterior. Autoavance no anuncia cada cambio al lector de pantalla; las selecciones manuales usan anuncio polite.

Reduce desde carga o cambio durante sesión: entrada estática, cambios instantáneos y autoavance pausado hasta una reanudación explícita. Cambiar anchos mantiene la voz actual. Timers, observer, triggers, tweens y listeners tienen limpieza local. Ver [implementación y pruebas](TESTIMONIALS.md).
