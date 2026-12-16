# V4 · Rendimiento de producción

Tres corridas equivalentes por versión: Chromium 159, Lighthouse 13.8, Next 16.4.6 en producción, viewport 390×844, DPR1,75, CPU 4× y red simulada móvil. Mismo script, URL/puerto y equipo. Sin capturas, builds o suites simultáneas durante las mediciones finales. Los resultados son de laboratorio; no CWV de campo ni FPS físicos.

## Medianas

| Métrica | V3 medida antes de modificar | V4 final |
|---|---:|---:|
| Performance | 99 | 99 |
| Accessibility | 100 | 100 |
| LCP (ms) | 2.108,27 | 2.107,57 |
| CLS | 0 | 0 |
| TBT (ms) | 38,5 | 29,5 |
| Transferencia (bytes) | 523.389 | 524.605 |

V4 por corrida: #1: Performance 99, A11y 100, LCP 2.115,29 ms,  TBT 23 ms,  CLS 0; #2: Performance 99, A11y 100, LCP 2.107,39 ms,  TBT 29,5 ms,  CLS 0; #3: Performance 97, A11y 100, LCP 2.107,57 ms,  TBT 158 ms,  CLS 0.

El objetivo de 95–100 de Performance y 100 de accesibilidad se cumple. LCP queda por debajo de 2,5 s, CLS 0 y mediana TBT 29,5 ms,  próxima a 32 ms histórica. No se omite la tercera corrida: su TBT 158 ms es un outlier de arranque que limita cualquier promesa de bloqueo constante. Las trazas del recorrido no mostraron long tasks recurrentes. SEO66 es deliberado por noindex/robots; no se modificaron para subir la nota.

## Regresión y corrección

Primer grupo V4: mediana TBT 88,5 ms frente a 38,5 ms de V3, con variabilidad de tareas no atribuibles al inicio. Se inspeccionó el trabajo principal y se encontró markup de superficies/fotos/SVG que las láminas estáticas nunca muestran. Se seleccionaron esas capas desde servidor por etapa, preservando todas en la escena animada. No se retiraron fotos visibles ni se redujo resolución/calidad para mejorar números.

Se repitieron las tres corridas completas después del cambio. El grupo anterior está en [before-markup-optimization](../evidence/v4/performance/before-markup-optimization/); no se eligió solo la mejor corrida. El resultado final reduce la mediana y el markup, aunque mantiene variabilidad de arranque. El benchmark del host también varía entre corridas: no se atribuye toda diferencia a código.

## Recursos realmente solicitados

| Tipo, bytes transferidos en run1 | V3 | V4 |
|---|---:|---:|
| Script | 203.644 | 204.221 |
| Image | 223.566 | 223.566 |
| Font | 47.216 | 47.216 |
| Document | 19.864 | 19.681 |
| Stylesheet | 14.665 | 15.692 |

[URLs, variantes y tamaños](../evidence/v4/performance/resource-comparison.json). Dos fuentes locales conservadas; no descargas de fuentes externas. La transferencia total de Lighthouse incluye el documento; no equivale al peso completo de recorrer toda la home. Cambio total mediano: 1.216 bytes (0,23%). Sin Three/WebGL/modelos en aplicación.

[Recursos iniciales y tras interacción](../evidence/v4/scenes/report.json), sin throttling ni DPR Lighthouse:

- 1440 px: recursos iniciales 554.377 bytes; tras recorrer exposición/activar detalle 974.163 bytes. Chunk adicional diferido de Flip:9.528 bytes.
- 390 px: recursos iniciales 329.635 bytes; tras recorrer exposición/activar detalle 451.995 bytes. Chunk adicional diferido de Flip:9.528 bytes.

Ese segundo total mide recursos hasta activar el primer detalle, antes del recorrido completo; no se presenta como transferencia total de toda la web ni se compara directamente con el escenario Lighthouse.

## Scroll y ciclo de vida

Traza CDP 1440×900 sin throttling,60 posiciones ida/65 ms y 30 vuelta/45 ms: 1098 intervalos rAF, p95: 5,6 ms, 1 intervalo>50 ms, 0 long tasks. Intervalos de headless, **no FPS de monitor ni INP de campo**.

- Paint: 1252 eventos; total 168,58 ms; máximo 0,55 ms.
- Layout: 474 eventos; total 106,82 ms; máximo 1,08 ms.
- UpdateLayoutTree: 1108 eventos; total 126,25 ms; máximo 0,59 ms.

Seis idas a ficha/Back con reencuadre y GC de prueba: vuelta 0: 1 documento, 1135 nodos, 426 listeners; vuelta 1: 1 documento, 1135 nodos, 429 listeners; vuelta 2: 1 documento, 1135 nodos, 429 listeners; vuelta 3: 1 documento, 1135 nodos, 429 listeners; vuelta 4: 1 documento, 1135 nodos, 429 listeners; vuelta 5: 1 documento, 1135 nodos, 429 listeners; vuelta 6: 1 documento, 1135 nodos, 429 listeners. No crecimiento acumulativo después de la primera carga del plugin. No se contaron triggers internos directamente; se revisó cleanup de scopes, timelines/listeners y frames. No ticker propio ni estado React por frame.

## Reproducir

Build y servidor 3004; PERFORMANCE_OUT=evidence/v4/performance, luego «node scripts/performance.mjs final http://localhost:3004». Traza: «node scripts/v4-trace.mjs». Recursos/ciclo de vida: «node scripts/v4-scenes.mjs». No ejecutar Lighthouse en paralelo con capturas o compilación. Evidencia raw JSON/HTML conservada por grupo. Safari físico, consumo térmico, RUM e INP real quedan pendientes.
