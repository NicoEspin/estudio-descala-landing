# Descala — performance V3

Medición nueva de producción local. Tres corridas V2 antes de cambios y tres V3 finales. No se reutilizan las cifras históricas como resultado V3.

## Condiciones

Lighthouse 13.8, Chromium 159, Windows local, Next start en puerto 3001, misma máquina y configuración. URL 127.0.0.1 en ambas versiones. Mobile 390×844, DPR 1,75, CPU slowdown 4, RTT 150 ms, throughput 1638,4 Kbps. Caché gestionada por Lighthouse en cada corrida. Benchmark index se conserva por corrida; no se interpreta la simulación como un teléfono físico o CDN.

## Medianas de las tres corridas

| Métrica | V2 medida en esta sesión | V3 final |
|---|---:|---:|
| Performance | 99.00  | 99.00  |
| Accesibilidad automática | 100.00  | 100.00  |
| LCP | 2106.55 ms | 2107.55 ms |
| CLS | 0.00  | 0.00  |
| TBT | 54.23 ms | 32.00 ms |
| Transferencia inicial observada | 721364.00 bytes | 523388.00 bytes |

Corridas V3: Performance 99, accesibilidad 100, LCP 2111.61 ms, TBT 79.50 ms, CLS 0; Performance 99, accesibilidad 100, LCP 2107.03 ms, TBT 32.00 ms, CLS 0; Performance 99, accesibilidad 100, LCP 2107.55 ms, TBT 28.00 ms, CLS 0.

La transferencia inicial baja 27.44%. La fotografía principal está visible desde primera pintura: no se ocultó el LCP ni se retrasaron sus recursos para manipular el resultado. LCP permanece aproximadamente igual; no se declara una mejora por redondear centésimas.

## Recursos observados, corrida1

| Tipo | V2 bytes | V3 bytes | Delta |
|---|---:|---:|---:|
| javascript | 202487 | 203644 | 1157 |
| images | 427992 | 223566 | -204426 |
| fonts | 48312 | 47216 | -1096 |
| models | 0 | 0 | 0 |
| textures | 0 | 0 | 0 |
| webgl | 0 | 0 | 0 |

La cifra JavaScript incluye todos los scripts observados por Lighthouse, no una atribución exacta a un plugin. Flip se importa al accionar «Ver de cerca», fuera de esa descarga inicial; los tours y pruebas sí ejercitan esa ruta. Three 0.187 solo está en devDependencies para reproducir el laboratorio; no se importa en componentes, no hay modelo ni canvas en aplicación. Los módulos sin comprimir del prototipo no son una estimación de un bundle de producción.

Se reutilizan variantes WebP y fuentes locales. Eliminar el remate serif del hero cambia qué archivo de fuente se necesita; la galería también cambia los recursos que entran en la descarga inicial. El peso inicial no representa todos los medios de un recorrido completo. Las solicitudes reales de las fichas y los tours están en final/capture-report.json y los reportes Lighthouse conservan sus URLs y tamaños.

## Scroll y pintura

Traza CDP desktop 1440×900 sin throttling, secuencia explícita ida/vuelta del recorrido. 1144 intervalos rAF; p95 5.60 ms; 0 intervalos>50ms; 0 long tasks observadas. Esto **no mide FPS de una pantalla física ni INP de campo**.

- Paint: 1336 eventos, 182.67ms acumulados, máximo 0.62 ms.
- Layout: 499 eventos, 104.39ms acumulados, máximo 0.86 ms.
- UpdateLayoutTree: 1152 eventos, 107.19ms acumulados, máximo 0.31 ms.

La muestra no demuestra coste cero; el SVG pinta y el cambio de layout con Flip exige una medición por interacción. No hay render loop de aplicación fuera de viewport. El script de traza V3 tiene un protocolo explícito propio y no se compara numéricamente con la traza histórica V2, que usaba otra secuencia de rueda.

## Regresión encontrada y corregida

Primera medición V3: Performance 99, accesibilidad 96 en las tres corridas. Fallaban contraste del rótulo decorativo «mirar de cerca» y correspondencia del nombre accesible del wordmark. Se retiró el adorno y se corrigió aria-label; después se repitieron las tres corridas completas. Los resultados previos permanecen en performance/before-accessibility-fix; no se seleccionó solo la mejor corrida.

## Límites y reproducción

SEO 66 se mantiene por noindex y bloqueo de robots deliberados. No se retiraron esas protecciones para elevar una puntuación. No hay RUM, tráfico ni INP real. Firefox/WebKit no están instalados; no se afirma compatibilidad validada allí ni en Safari físico.

Comandos: pnpm build; pnpm start --port 3001; en PowerShell, $env:PERFORMANCE_OUT='evidence/v3/performance'; node scripts/performance.mjs nueva-corrida http://127.0.0.1:3001/; node scripts/v3-trace.mjs. Ejecutar las mediciones de rendimiento sin otra captura/build simultánea. Raw JSON/HTML y comparación de recursos en [evidencia](../evidence/v3/performance/).
