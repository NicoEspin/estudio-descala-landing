# DESCALA — Performance V2

Mediciones locales de producción · 15 diciembre 2026. Tres corridas por versión, sin declarar datos de campo.

## Método

Lighthouse 13.8, Chromium 159, Windows local, Next start puerto 3001, misma máquina/configuración para V1 y V2. Mobile 390×844, DPR 1,75, CPU slowdown 4, RTT 150 ms, throughput 1638,4 Kbps (simulación Lighthouse). Caché gestionada por Lighthouse en cada corrida. Script `scripts/performance.mjs`; no es rendimiento de CDN ni de un teléfono físico. Se conserva baseline anterior a cambios visuales y ZIP de código V1.

## Comparación principal

| Métrica | V1 mediana | V2 final mediana | Objetivo / lectura |
|---|---:|---:|---|
| Performance | 99.00 | 99.00 | >90: cumple |
| Accesibilidad automática | 97.00 | 100.00 | No reemplaza revisión manual |
| LCP | 765.41 ms | 2109.62 ms | ≤2500 ms: cumple en las tres corridas finales |
| CLS | 0.00 | 0.00 | ≤0,1: cumple |
| TBT | 100.00 ms | 48.50 ms | Proxy de bloqueo, no INP |
| Transferencia observada | 6681371.00 bytes | 721247.00 bytes | Incluye recursos descargados durante auditoría |

Corridas finales: Performance 99, LCP2117.21 ms, TBT37.50 ms; Performance 99, LCP2109.62 ms, TBT51.50 ms; Performance 99, LCP2109.14 ms, TBT48.50 ms. CLS0 y accesibilidad100 en las tres.

Transferencia inicial observada: reducción 89.21%. JavaScript transferido en run 1:160552→202345 bytes; delta 41793 bytes, por debajo del objetivo incremental50 KB. Es delta total de JS observado, no atribución exacta de cada byte a motion. GSAP min gzip 28561 bytes y ScrollTrigger min gzip 18031 bytes como referencia de paquetes, no bundle efectivo.

El LCP de V1 era un h1 de texto; el de V2 es la fotografía. V1 tenía una puntuación alta pese a transferir 6,68 MB de medios. V2 tarda más en su elemento principal que V1 y cambia ese elemento por arquitectura visible, mientras reduce drásticamente los recursos. No se presenta la mejora de peso como una reducción del LCP frente al baseline.

## Iteraciones y regresiones

- v2: Performance mediana 98; LCP mediano 2384.52 ms.
- v2-final: Performance mediana 95; LCP mediano 2934.00 ms.
- v2-optimized: Performance mediana 94; LCP mediano 3084.08 ms.
- v2-release: Performance mediana 99; LCP mediano 2109.62 ms.

Las primeras variaciones de LCP obligaron a investigar, no a elegir el mejor número. Reducir solo la duración mobile no resolvió el coste. Se ajustó sizes al ancho real del hero:79vw en390 px, solicitando640 px/56.068 bytes en lugar de960 px/128.056 bytes bajo la emulación. El total observado puede subir por solicitar otra variante de la misma imagen más abajo en el portfolio; se prioriza la imagen crítica adecuada y se reporta el total real. No hubo pérdida del encuadre arquitectónico.

## Escena arquitectónica y pintura

Traza CDP en `evidence/v2/final/journey-trace.json`; intervalos rAF y long tasks en `final/report.json`. Muestra final:583 intervalos, p95≈5,6 ms, cero intervalos>50 ms y cero long tasks durante ese recorrido. Headless no representa la frecuencia de una pantalla física; no se deriva de ello una promesa universal de FPS.

En la traza analizada: Paint 1184 eventos, 158.37 ms acumulados, máximo0.72 ms; Layout 111 eventos, 51.51 ms acumulados, máximo1.08 ms. Son costes de toda la página durante la escena, no aislamiento causal de cada SVG. Máscaras y dash generan pintura; quedan limitados a pocos elementos. No se añade WebGL ni morph complejo.

## Scroll nativo vs Lenis

Prototipo vertical idéntico con GSAP/ScrollTrigger, un único ticker. Rueda automatizada, Home y PageDown. Nativo y Lenis:p95≈5,8 ms, sin intervalos>50 ms; Home 0 y PageDown 787 px en ambos. Nativo terminó sin cola; Lenis añadió 16 px después de soltar la rueda. No hubo ventaja medible que justificara enviarlo a producción. Lenis permanece solo como devDependency para reproducir la comparación. Videos/resultados en `evidence/v2/scroll-comparison/`. No se midió sensación física de mouse/trackpad ni historial real de sistema; no se afirma superioridad perceptiva universal.

## SEO, límites y reproducción

SEO Lighthouse 66 es esperado por noindex y bloqueo de robots en la demo. No se retiró protección para elevar la puntuación. No hay dominio/canonical ni datos empresariales inventados. INP de campo no medido; TBT no lo reemplaza. No hay RUM ni tráfico. Pendientes: teléfonos físicos, Safari/Firefox, redes reales y datos de campo cuando exista un sitio autorizado.

Producción local: `pnpm build` y `pnpm start --port 3001`. pnpm fijado a10.32.1, versión instalada y comprobada; se corrigió la declaración anterior que impedía ejecutar el gestor normalmente. Mediciones: `node scripts/performance.mjs nueva-medicion http://127.0.0.1:3001/`. Raw JSON/HTML en `evidence/v2/performance/`; nunca se sustituyeron los resultados de las iteraciones anteriores.
