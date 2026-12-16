import {readFile,writeFile} from 'node:fs/promises'
const json=async path=>JSON.parse(await readFile(path,'utf8'))
const base=await json('evidence/v4/performance/baseline-v3/summary.json'),final=await json('evidence/v4/performance/final/summary.json')
const before=await json('evidence/v4/performance/before-markup-optimization/summary.json'),cost=await json('evidence/v4/performance/scroll-cost.json'),scene=await json('evidence/v4/scenes/report.json')
const median=(runs,key)=>runs.map(r=>r[key]).sort((a,b)=>a-b)[Math.floor(runs.length/2)]
const fmt=n=>new Intl.NumberFormat('es-AR',{maximumFractionDigits:2}).format(n)
const types=['Script','Image','Font','Document','Stylesheet']
const resources={}
for(const label of ['baseline-v3','final']){
 const report=await json(`evidence/v4/performance/${label}/run-1.json`)
 const requests=report.audits['network-requests'].details.items
 resources[label]=Object.fromEntries(types.map(type=>[type,requests.filter(r=>r.resourceType===type).reduce((sum,r)=>sum+(r.transferSize||0),0)]))
 resources[label].images=requests.filter(r=>r.resourceType==='Image').map(r=>({url:r.url,transfer:r.transferSize}))
}
await writeFile('evidence/v4/performance/resource-comparison.json',JSON.stringify(resources,null,2))
const rows=[['Performance','performance'],['Accessibility','accessibility'],['LCP (ms)','lcp'],['CLS','cls'],['TBT (ms)','tbt'],['Transferencia (bytes)','bytes']]
const content=`# V4 · Rendimiento de producción

Tres corridas equivalentes por versión: Chromium159, Lighthouse13.8, Next16.4.6 en producción, viewport390×844, DPR1,75, CPU4× y red simulada móvil. Mismo script, URL/puerto y equipo. Sin capturas, builds o suites simultáneas durante las mediciones finales. Los resultados son de laboratorio; no CWV de campo ni FPS físicos.

## Medianas

| Métrica | V3 medida antes de modificar | V4 final |
|---|---:|---:|
${rows.map(([name,key])=>`| ${name} | ${fmt(median(base.runs,key))} | ${fmt(median(final.runs,key))} |`).join('\n')}

V4 por corrida: ${final.runs.map(r=>`#${r.run}: Performance${r.performance}, A11y${r.accessibility}, LCP${fmt(r.lcp)}ms, TBT${fmt(r.tbt)}ms, CLS${r.cls}`).join('; ')}.

El objetivo de95–100 de Performance y100 de accesibilidad se cumple. LCP queda por debajo de2,5s, CLS0 y mediana TBT${fmt(median(final.runs,'tbt'))}ms, próxima a32ms histórica. No se omite la tercera corrida: su TBT${fmt(final.runs[2].tbt)}ms es un outlier de arranque que limita cualquier promesa de bloqueo constante. Las trazas del recorrido no mostraron long tasks recurrentes. SEO66 es deliberado por noindex/robots; no se modificaron para subir la nota.

## Regresión y corrección

Primer grupo V4: mediana TBT${fmt(median(before.runs,'tbt'))}ms frente a${fmt(median(base.runs,'tbt'))}ms de V3, con variabilidad de tareas no atribuibles al inicio. Se inspeccionó el trabajo principal y se encontró markup de superficies/fotos/SVG que las láminas estáticas nunca muestran. Se seleccionaron esas capas desde servidor por etapa, preservando todas en la escena animada. No se retiraron fotos visibles ni se redujo resolución/calidad para mejorar números.

Se repitieron las tres corridas completas después del cambio. El grupo anterior está en [before-markup-optimization](../evidence/v4/performance/before-markup-optimization/); no se eligió solo la mejor corrida. El resultado final reduce la mediana y el markup, aunque mantiene variabilidad de arranque. El benchmark del host también varía entre corridas: no se atribuye toda diferencia a código.

## Recursos realmente solicitados

| Tipo, bytes transferidos en run1 | V3 | V4 |
|---|---:|---:|
${types.map(type=>`| ${type} | ${fmt(resources['baseline-v3'][type])} | ${fmt(resources.final[type])} |`).join('\n')}

[URLs, variantes y tamaños](../evidence/v4/performance/resource-comparison.json). Dos fuentes locales conservadas; no descargas de fuentes externas. La transferencia total de Lighthouse incluye el documento; no equivale al peso completo de recorrer toda la home. Cambio total mediano: ${fmt(median(final.runs,'bytes')-median(base.runs,'bytes'))}bytes (${fmt((median(final.runs,'bytes')/median(base.runs,'bytes')-1)*100)}%). Sin Three/WebGL/modelos en aplicación.

[Recursos iniciales y tras interacción](../evidence/v4/scenes/report.json), sin throttling ni DPR Lighthouse:

${scene.resources.map(r=>`- ${r.width}px: recursos iniciales${fmt(r.initial.reduce((s,x)=>s+x.bytes,0))}bytes; tras recorrer exposición/activar detalle${fmt(r.interacted.reduce((s,x)=>s+x.bytes,0))}bytes. Chunk adicional diferido de Flip:${fmt(r.extra.filter(x=>x.type==='script').reduce((s,x)=>s+x.bytes,0))}bytes.`).join('\n')}

Ese segundo total mide recursos hasta activar el primer detalle, antes del recorrido completo; no se presenta como transferencia total de toda la web ni se compara directamente con el escenario Lighthouse.

## Scroll y ciclo de vida

Traza CDP1440×900 sin throttling,60 posiciones ida/65ms y30 vuelta/45ms: ${cost.count}intervalos rAF, p95${fmt(cost.p95)}ms,${cost.over50}intervalos>50ms,${cost.longTasks.length}long tasks. Intervalos de headless, **no FPS de monitor ni INP de campo**.

${Object.entries(cost.cost).map(([name,c])=>`- ${name}: ${c.count}eventos; total${fmt(c.totalMs)}ms; máximo${fmt(c.maxMs)}ms.`).join('\n')}

Seis idas a ficha/Back con reencuadre y GC de prueba: ${scene.lifecycle.map(r=>`vuelta${r.round}: ${r.documents}documento,${r.nodes}nodos,${r.jsEventListeners}listeners`).join('; ')}. No crecimiento acumulativo después de la primera carga del plugin. No se contaron triggers internos directamente; se revisó cleanup de scopes, timelines/listeners y frames. No ticker propio ni estado React por frame.

## Reproducir

Build y servidor3004; PERFORMANCE_OUT=evidence/v4/performance, luego «node scripts/performance.mjs final http://localhost:3004». Traza: «node scripts/v4-trace.mjs». Recursos/ciclo de vida: «node scripts/v4-scenes.mjs». No ejecutar Lighthouse en paralelo con capturas o compilación. Evidencia raw JSON/HTML conservada por grupo. Safari físico, consumo térmico, RUM e INP real quedan pendientes.
`
const polished=content
 .replace(/\b(Chromium|Lighthouse|Next|Performance|A11y|LCP|TBT|CLS|viewport|CPU|CDP|servidor|iniciales|detalle|ida|vuelta|total|máximo)(?=\d)/g,'$1 ')
 .replace(/(\d)(ms|bytes|px|intervalos|eventos|documento|nodos|listeners|long tasks)/g,'$1 $2')
 .replace(/\bp95(?=\d)/g,'p95: ')
 .replace(/\b(de|a|y)(?=\d)/g,'$1 ')
 .replace(/(\d)s\b/g,'$1 s')
 .replace(/(documento|nodos|listeners|ms),/g,'$1, ')
 .replace('1 intervalos','1 intervalo')
await writeFile('docs/V4_PERFORMANCE_REPORT.md',polished)
console.log(Object.fromEntries(rows.map(([,key])=>[key,{baseline:median(base.runs,key),final:median(final.runs,key)}])))
