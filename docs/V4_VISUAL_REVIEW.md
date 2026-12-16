# V4 · Revisión visual

Aplicación revisada en desarrollo y producción. [Comparación navegable V3/V4](../evidence/v4/comparison.html), con imágenes, tours, escenas individuales y reproducción conjunta1×/0,5×. Se registran0/10/25/40/50/60/75/90/100% de apertura y recorrido, más nueve posiciones por cada pieza de la exposición. Los clips por escena tienen cortes aproximados; el tour completo se conserva.

## Resultado observado

**Apertura:** foto longitudinal más alta; la cubierta, basamento y terreno se reconocen mejor. El título conserva sus dos planos. Menor movimiento de la segunda línea evita competir con CTA. El caption se alinea a izquierda para no cruzarse con el título al50%. La salida conserva el borde derecho del detalle del manifiesto. [Desktop](../evidence/v4/final/1440-hero.jpg), [50%](../evidence/v4/final/1440-opening-50.jpg), [mobile](../evidence/v4/final/390-hero.jpg).

**Exposición:** tres relaciones de escala; encuadre lateral del pabellón, desarrollo vertical de Patio, ventana horizontal de Horizonte. Máscara, foto, detalle y hover están separados. El desplazamiento expresa profundidad sin necesitar pulsar «Ver de cerca». El pie mantiene su altura al activar Flip en desktop: comprobado en los tres motores. [Conjunto](../evidence/v4/final/1440-gallery-0.jpg), [detalle](../evidence/v4/final/1440-gallery-0-detail.jpg), [Patio](../evidence/v4/final/1440-gallery-1.jpg), [estados de scroll](../evidence/v4/scenes/).

**Cinco momentos:** trazo principal más pesado que guías y cotas; la cubierta llega después de apoyos/celosía. Materia se reúne por basamento, piedra, vidrio, madera, cubierta y sombra, conservando la fotografía de referencia. Al75% algunas piezas aún están terminando de asentarse; al100% queda el exterior completo. Se observaron ida, reversa y dos velocidades continuas. [Estructura60%](../evidence/v4/final/1440-journey-60.jpg), [materia75%](../evidence/v4/final/1440-journey-75.jpg), [habitar](../evidence/v4/final/1440-journey-100.jpg). Es una interpretación conceptual, no exactitud constructiva.

**Mobile:** secuencia vertical ligada por una línea y puntos de etapa, con diferentes anchos de láminas y resolución final a todo el ancho disponible. Cinco textos completos en touch/reduce/noJS. El hero calcula posición de foto por tamaño tipográfico para conservar separación en reflow. [Recorrido](../evidence/v4/final/390-recorrido.jpg).

**Estudio:** imagen y texto desfasados, preguntas de uso cotidiano al pie. Mesa e identidad institucional pendiente siguen identificadas. **Menú:** índice con capítulo actual, tipografía y reglas; conserva dialog y respuesta inmediata. **Fichas:** portadas y títulos diferenciados, sin inventar vistas adicionales. **Cierre:** segunda voz más compacta en mobile; primer campo queda más cerca del título y del CTA. [Estudio](../evidence/v4/final/1440-estudio.jpg), [menú](../evidence/v4/final/390-menu.jpg), [contacto](../evidence/v4/final/390-contacto.jpg).

## Segunda pasada crítica

Realizada sobre la aplicación y grabaciones, con criterio de lectura/uso separado del criterio de montaje. Es una segunda perspectiva interna del mismo agente; no una revisión externa ni un panel independiente.

| Cinco aspectos más débiles encontrados | Corrección y comprobación |
|---|---|
| Caption de hero cruzaba segunda línea al salir | `app/v3.css`: alinear al inicio del encuadre; captura50% y check geométrico |
| Tab podía salir del menú en WebKit | `components/site-header.tsx`: avance explícito por controles;77 checks por motor tras corregir |
| Foto con top fijo rozaba el título a200% | `app/v3.css`: top ligado a escala tipográfica; siete anchos320–700 con separación positiva |
| Sombra de materia parecía una plataforma negra | `architectural-drawing`/CSS/timeline: estrechar área y reducir opacidad0,28; revisar75/90/100% |
| Cierre mobile alargaba demasiado la distancia a campos | Reducir la segunda voz a una línea en390px; campo visible antes en la captura de contacto |

La alternativa inicial de foto más alta por arriba se descartó: invadía el título. También se redujo el recorrido de la segunda línea. Los estados previos permanecen en `iteration-1/`; el fallo WebKit se conserva en `browsers/before-focus-fix.json`.

En la pasada de rendimiento se excluyeron desde servidor las capas nunca visibles de cada lámina estática. Las capturas posteriores conservan los cinco estados; el DOM de home bajó de1450 a1135 nodos en el protocolo de ciclo de vida, sin alterar la escena animada ni el fallback.

## Verificación y límites

TypeScript y build aprobados. [Suite original](../evidence/v4/verification/results.json):101 intenciones preservadas más dos comprobaciones de disponibilidad,103 aprobadas. [Matriz de motores](../evidence/v4/browsers/results.json):77 por motor,231 aprobadas. [Ajuste final de layout](../evidence/v4/verification/layout-final.json): ocho comprobaciones, incluidas600/604px y caption. No overflow en la matriz320–1920 ni en baja altura/horizontal. Menú/Tab/Shift+Tab/Escape, anclas, URL directa/Back/reload, interrupciones de galería, reduce dinámico, noJS, fallo de media, contexto y preview local. Sin POST ni errores de página.

Zoom nativo Chrome200% confirmado por control del navegador; reflow sin overflow, menú y ancla operativos,100% restaurado. El cruce título/foto encontrado allí se corrigió y verificó geométricamente a600/604px. No se afirma que el preview quedara verificado con ese zoom: sí lo está en las suites automatizadas. Safari y dispositivos físicos siguen pendientes. Rendimiento en reporte separado; no hay reconocimiento externo de Awwwards.
