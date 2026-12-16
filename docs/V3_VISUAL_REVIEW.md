# Descala — revisión visual V3

Revisión de aplicación ejecutada, no solo de fuentes. La comparativa navegable reúne V2 y V3 a los mismos anchos: [abrir comparación](../evidence/v3/comparison.html).

## Composición

**Apertura:** dos líneas en planos separados y fotografía como intervalo longitudinal. Se corrigió la superposición del prototipo A; el primer encuadre ya funciona sin animación. Mobile conserva edificio, árbol y terreno, con una proporción más completa. A1920×900 se limitó la tipografía por altura para que el CTA no compita con la segunda línea.

**Mirada:** pregunta breve con foto material al borde derecho; se retiró un rótulo decorativo que añadía ruido y fallaba contraste. La continuidad se concentra en los bordes fotográficos y el trazo, no en palabras gigantes de fondo.

**Portfolio:** reencuadre real entre dos disposiciones de un mismo par. El proyecto mantiene nombre, pregunta y enlaces de ficha. Patio combina fotografía con sección; no se inventa documentación adicional. Los estados inicial/final y sus retornos están grabados. La profundidad de scroll es moderada; el cambio más expresivo responde al botón.

**Recorrido:** cinco momentos con continuidad de sitio/árbol/cubierta. El tercer estado separa techo y apoyos; el cuarto introduce la superficie del edificio sobre el mismo terreno. El último retira las líneas. Se revisaron0/25/50/75/100%, reversa y navegación manual. Se alineó el inicio a110px para disponer del panel completo desde el primer estado desktop.

**Servicios/estudio/FAQ:** pausas de lectura. Los enlaces y acordeones mantienen su claridad; no se convirtieron en otro experimento. El menú conserva dialog, foco e inactividad de fondo y tiene una dirección editorial más marcada en sus enlaces y cierre gráfico.

**Contacto:** el título recupera escala del hero y la cubierta continúa la regla superior. Los campos están disponibles antes/durante/después de dibujar el trazo. Se corrigió una regresión responsive de dos columnas en390px y la separación de palabras del CTA.

**Fichas:** las tres URLs mantienen contenido y orden semántico; cambia el peso de imágenes y diagramas según el caso. La View Transition sigue siendo progresiva. Se revisaron llegada, recorrido y Back; no se afirma continuidad universal en motores sin soporte.

## Base funcional y accesibilidad

[Resultados](../evidence/v3/verification/results.json): 101 comprobaciones aprobadas en Chromium. No errores de página. Matriz320/360/390/430/700/768/900/1024/1440/1920; sin overflow en inicio, obras, recorrido y contacto. Tres fichas también pasan320. Se revisaron baja altura1024×600, horizontal844×390 y reflow720×900.

Menú probado con Tab/Shift+Tab, Escape, retorno de foco y restitución de scroll. Galería por teclado, pulsaciones rápidas y cambio a reduce durante Flip. Cinco etapas completas bajo reduce y sin JS; carga de medios fallida conserva narrativa y contacto. Hash directo a materia y links manuales correctos. Contexto y campos opcionales generan preview identificado como no enviado; cero solicitudes POST.

La prueba inicial de ancla usaba una espera fija de800ms y falló durante el desplazamiento nativo. Se verificó el estado final y se cambió por espera del estado observable. Los resultados iniciales se conservan en iteration-1/verification.json. La corrida completa posterior quedó aprobada.

Lighthouse detectó dos hallazgos de accesibilidad; ambos se corrigieron y se repitieron tres corridas hasta recuperar100. Referencias de código para los hallazgos corregidos: `components/home-page.tsx:26` (adorno retirado), `components/site-header.tsx:54` (nombre accesible). Una puntuación automática no reemplaza lectores de pantalla reales.

## Evidencia

- [Apertura desktop](../evidence/v3/final/1440-hero.jpg), [mobile](../evidence/v3/final/390-hero.jpg).
- [Detalle desktop](../evidence/v3/final/1440-gallery-0-detail.jpg), [mobile](../evidence/v3/final/390-gallery-0-detail.jpg).
- [Ensamblaje](../evidence/v3/final/1440-journey-50.jpg), [materia](../evidence/v3/final/1440-journey-75.jpg).
- [Cierre desktop](../evidence/v3/final/1440-contacto.jpg), [mobile](../evidence/v3/final/390-contacto.jpg).
- [Tour desktop](../evidence/v3/final/1440-tour.webm), [tour mobile](../evidence/v3/final/390-tour.webm).
- Grabaciones individuales: hero, hero-manifiesto, proyectos, recorrido, menú mobile, contacto y transición de ruta en `evidence/v3/final/`. Los cortes provienen del mismo recorrido grabado y conservan estados intermedios y reversa.
- Prototipos SVG/Three, heroes A/B y galerías A/B en `evidence/v3/prototypes/`; la secuencia de decisiones se explica en V3_EXPERIMENTS.

## Límites

La evidencia no constituye una evaluación oficial de Awwwards. Faltan obras, equipo y material institucional autorizados para sostener una identidad documental. Firefox y WebKit no están instalados; tampoco se probó Safari físico, lector de pantalla real o trackpad físico. El atajo inicial de navegador no cambió el zoom; se completó después la prueba desde el menú nativo de Chrome. Mobile de laboratorio no equivale a un teléfono físico.

## Zoom nativo 200% completado

Se confirmó «Zoom: 200 %» desde el menú nativo de Chrome, partiendo de 100%. El viewport resultante fue 604 px, con clientWidth 597 y scrollWidth 597. El recorrido pasó a flujo vertical; el menú abrió con foco contenido y su enlace llevó el foco al contacto. El formulario generó una vista previa local y mantuvo 597/597 sin overflow. Al terminar se verificó «Zoom: 100 %». Evidencia de valores en [native-zoom.json](../evidence/v3/verification/native-zoom.json); capturas de ventana/página en la sesión. Esta prueba no sustituye lectores de pantalla reales ni zoom de sistema operativo.

