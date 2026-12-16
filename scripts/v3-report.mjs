import {readFile,writeFile,mkdir} from 'node:fs/promises'
const read=async path=>JSON.parse(await readFile(path,'utf8'))
const baseline=await read('evidence/v3/baseline/performance/summary.json'),final=await read('evidence/v3/performance/final/summary.json')
const median=(runs,key)=>runs.map(r=>r[key]).sort((a,b)=>a-b)[1]
const rows=[['Performance','performance',''],['Accesibilidad automática','accessibility',''],['LCP','lcp','ms'],['CLS','cls',''],['TBT','tbt','ms'],['Transferencia inicial observada','bytes','bytes']]
const totals=report=>{const nodes=report.audits['network-requests'].details.items;const total=type=>nodes.filter(n=>n.resourceType===type).reduce((sum,n)=>sum+(n.transferSize||0),0);return{javascript:total('Script'),images:total('Image'),fonts:total('Font'),models:0,textures:0,webgl:0,requests:nodes.filter(n=>/Script|Image|Font/.test(n.resourceType)).map(n=>({url:n.url,type:n.resourceType,bytes:n.transferSize}))}}
const before=totals(await read('evidence/v3/baseline/performance/run-1.json')),after=totals(await read('evidence/v3/performance/final/run-1.json'))
await writeFile('evidence/v3/performance/asset-comparison.json',JSON.stringify({before,after,warning:'Transfer sizes observed by Lighthouse run 1. Not a complete-session media budget. No model/texture/WebGL is requested by this application.'},null,2))
const costs=await read('evidence/v3/performance/scroll-cost.json')
const format=n=>Number(n).toFixed(2)
const table=rows.map(([label,key,unit])=>`| ${label} | ${format(median(baseline.runs,key))} ${unit} | ${format(median(final.runs,key))} ${unit} |`).join('\n')
const assets=['javascript','images','fonts','models','textures','webgl'].map(key=>`| ${key} | ${before[key]} | ${after[key]} | ${after[key]-before[key]} |`).join('\n')
await writeFile('docs/V3_PERFORMANCE_REPORT.md',`# Descala — performance V3

Medición nueva de producción local. Tres corridas V2 antes de cambios y tres V3 finales. No se reutilizan las cifras históricas como resultado V3.

## Condiciones

Lighthouse 13.8, Chromium 159, Windows local, Next start en puerto 3001, misma máquina y configuración. URL 127.0.0.1 en ambas versiones. Mobile 390×844, DPR 1,75, CPU slowdown 4, RTT 150 ms, throughput 1638,4 Kbps. Caché gestionada por Lighthouse en cada corrida. Benchmark index se conserva por corrida; no se interpreta la simulación como un teléfono físico o CDN.

## Medianas de las tres corridas

| Métrica | V2 medida en esta sesión | V3 final |
|---|---:|---:|
${table}

Corridas V3: ${final.runs.map(r=>`Performance ${r.performance}, accesibilidad ${r.accessibility}, LCP ${format(r.lcp)} ms, TBT ${format(r.tbt)} ms, CLS ${r.cls}`).join('; ')}.

La transferencia inicial baja ${format((1-median(final.runs,'bytes')/median(baseline.runs,'bytes'))*100)}%. La fotografía principal está visible desde primera pintura: no se ocultó el LCP ni se retrasaron sus recursos para manipular el resultado. LCP permanece aproximadamente igual; no se declara una mejora por redondear centésimas.

## Recursos observados, corrida1

| Tipo | V2 bytes | V3 bytes | Delta |
|---|---:|---:|---:|
${assets}

La cifra JavaScript incluye todos los scripts observados por Lighthouse, no una atribución exacta a un plugin. Flip se importa al accionar «Ver de cerca», fuera de esa descarga inicial; los tours y pruebas sí ejercitan esa ruta. Three 0.187 solo está en devDependencies para reproducir el laboratorio; no se importa en componentes, no hay modelo ni canvas en aplicación. Los módulos sin comprimir del prototipo no son una estimación de un bundle de producción.

Se reutilizan variantes WebP y fuentes locales. Eliminar el remate serif del hero cambia qué archivo de fuente se necesita; la galería también cambia los recursos que entran en la descarga inicial. El peso inicial no representa todos los medios de un recorrido completo. Las solicitudes reales de las fichas y los tours están en final/capture-report.json y los reportes Lighthouse conservan sus URLs y tamaños.

## Scroll y pintura

Traza CDP desktop 1440×900 sin throttling, secuencia explícita ida/vuelta del recorrido. ${costs.count} intervalos rAF; p95 ${format(costs.p95)} ms; ${costs.over50} intervalos>50ms; ${costs.longTasks.length} long tasks observadas. Esto **no mide FPS de una pantalla física ni INP de campo**.

${Object.entries(costs.cost).map(([name,c])=>`- ${name}: ${c.count} eventos, ${format(c.totalMs)}ms acumulados, máximo ${format(c.maxMs)} ms.`).join('\n')}

La muestra no demuestra coste cero; el SVG pinta y el cambio de layout con Flip exige una medición por interacción. No hay render loop de aplicación fuera de viewport. El script de traza V3 tiene un protocolo explícito propio y no se compara numéricamente con la traza histórica V2, que usaba otra secuencia de rueda.

## Regresión encontrada y corregida

Primera medición V3: Performance 99, accesibilidad 96 en las tres corridas. Fallaban contraste del rótulo decorativo «mirar de cerca» y correspondencia del nombre accesible del wordmark. Se retiró el adorno y se corrigió aria-label; después se repitieron las tres corridas completas. Los resultados previos permanecen en performance/before-accessibility-fix; no se seleccionó solo la mejor corrida.

## Límites y reproducción

SEO 66 se mantiene por noindex y bloqueo de robots deliberados. No se retiraron esas protecciones para elevar una puntuación. No hay RUM, tráfico ni INP real. Firefox/WebKit no están instalados; no se afirma compatibilidad validada allí ni en Safari físico.

Comandos: pnpm build; pnpm start --port 3001; en PowerShell, $env:PERFORMANCE_OUT='evidence/v3/performance'; node scripts/performance.mjs nueva-corrida http://127.0.0.1:3001/; node scripts/v3-trace.mjs. Ejecutar las mediciones de rendimiento sin otra captura/build simultánea. Raw JSON/HTML y comparación de recursos en [evidencia](../evidence/v3/performance/).
`)
console.log({baseline:Object.fromEntries(rows.map(([,key])=>[key,median(baseline.runs,key)])),final:Object.fromEntries(rows.map(([,key])=>[key,median(final.runs,key)]))})

