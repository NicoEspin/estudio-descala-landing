# V4 · Director’s audit

16/12/2026. V3 preservada en [ZIP](../evidence/v4/baseline/v3-source.zip), SHA256 `E2D60FE33ED47A5F249FCCF66524BA6F8097BADDCFFF6DA9A7C0DC62FD748A17`. Incluye fuentes, medios, código y configuración PostCSS/Next. Restaurar en carpeta vacía, `pnpm install --frozen-lockfile`, `pnpm build`, `pnpm start --port 3001`. Sin Git disponible en este checkout.

Regrabación antes de modificar la aplicación: [desktop](../evidence/v4/baseline/visual/1440-tour.webm), [mobile](../evidence/v4/baseline/visual/390-tour.webm). Reproductor local con velocidad normal/0,5×: [review](../evidence/v4/review.html). Revisados encuadres, reversa y clips; el tour continuo usa desplazamiento rápido. La captura base se hizo en desarrollo: indicador Next visible y aviso de View Transition abortada al navegar. No confundirlo con el comportamiento de producción. Las mediciones se hacen por separado en producción.

| Prioridad / sección y evidencia base | Problema observado | Principio de referencia / solución | Aceptación |
|---|---|---|---|
| 1 · [portfolio](../evidence/v4/baseline/visual/1440-gallery-0.jpg) | Scroll cambia poco; detalle depende del botón | Kononenko: jerarquías progresivas. Encuadres, imagen y detalle con capas independientes | Tres composiciones distintas; scroll expresivo sin activar controles |
| 2 · [detalle](../evidence/v4/baseline/visual/1440-gallery-0-detail.jpg) | Cambiar proporciones desplaza el pie de obra | MERSI: conservar anclas editoriales. Reservar altura de exposición | Pie y siguiente pieza no saltan en desktop |
| 3 · [materia](../evidence/v4/baseline/visual/1440-journey-75.jpg) | Una sola ventana fotográfica aplana el armado | OTTO/SANTAL: leer cada superficie. Piedra, vidrio, cubierta y suelo independientes | Sombras y superficies llegan en secuencia; mismo encuadre final |
| 4 · [estructura](../evidence/v4/baseline/visual/1440-journey-50.jpg) | Líneas de similar peso; descenso uniforme | Bélanger: trazo que explica. Jerarquía de contorno/guía y apoyos antes de cubierta | Intermedios legibles, reversa sin piezas huérfanas |
| 5 · [apertura](../evidence/v4/baseline/visual/1440-hero.jpg) | Intervalo fotográfico demasiado fino | PDA: imagen con presencia. Aumentar ventana y ajustar resolución de segunda línea | Foto visible desde carga; sin choques con CTA |
| 6 · [transición](../evidence/v4/baseline/visual/1440-opening-50.jpg) | Movimiento paralelo sin resolución clara | MERSI: ritmo y anticipación. Separar salida, transmisión y llegada | 9 checkpoints con continuidad, sin texto tapado |
| 7 · [mobile](../evidence/v4/baseline/visual/390-recorrido.jpg) | Cinco láminas repiten peso y tamaño | Libro de arquitectura: secuencia vertical con escala variable y línea común | Cinco pasos completos, sin pin en touch/reduce |
| 8 · [estudio](../evidence/v4/baseline/visual/1440-estudio.jpg) | Texto genérico junto a mesa conceptual | PDA: personas y decisiones. Preguntas concretas y composición asimétrica | Sin inventar equipo; condición conceptual visible |
| 9 · [menú](../evidence/v4/baseline/visual/390-menu.jpg) | No orienta respecto de sección actual | Índice editorial: estado de capítulo y agrupación tipográfica | ARIA actual coherente; dialog/foco/Escape intactos |
| 10 · [ficha](../evidence/v4/baseline/visual/1440-patio-de-luz.jpg) y [cierre](../evidence/v4/baseline/visual/1440-contacto.jpg) | Aperturas similares; cierre excesivamente separado del formulario | MERSI: curaduría por pieza. Distintos pesos de portada y contacto más próximo | URL/Back/directa; formulario disponible siempre |

## Referencias: observado y adoptado

Revisitados MERSI, Kononenko, PDA, Jesper, Bélanger, SANTAL y OTTO en navegador. MERSI permitió observar la fotografía dominante y transición de apertura; PDA, el peso de fotografía y contacto inmediato; Jesper, profundidad entre piezas y jerarquía al desplazarse. Kononenko, SANTAL y OTTO mostraron cargas prolongadas durante esta visita: no se les atribuye aquí una secuencia completa no observada. Bélanger: trazo de paisaje y espera de entrada. No se adopta ningún preloader.

Los artículos de [Kononenko](https://tympanus.net/codrops/2026/09/18/kononenko-architectural-bureau/) y [MERSI](https://tympanus.net/codrops/2026/07/27/between-print-and-digital-the-making-of-mersis-website/) explican jerarquía progresiva, comparación y curaduría según proporción; esos principios se aplican con DOM y SVG propios. No se copian activos, WebGL, identidad ni sistemas de navegación. Lo observado en V3 y la geometría del pabellón deciden la implementación.
