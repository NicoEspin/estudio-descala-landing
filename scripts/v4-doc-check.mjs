import {readFile,stat,readdir,writeFile} from 'node:fs/promises'
import path from 'node:path'
const docs=(await readdir('docs')).filter(n=>n.startsWith('V4_')||['DESIGN_SYSTEM.md','MOTION_PLAN.md','CONTENT_STATUS.md'].includes(n))
const issues=[];let links=0
for(const name of docs){const file='docs/'+name,text=await readFile(file,'utf8');for(const match of text.matchAll(/\]\(([^)]+)\)/g)){let target=match[1];if(/^(?:https?:|#)/.test(target))continue;target=decodeURIComponent(target.split('#')[0]);links++;try{await stat(path.resolve(path.dirname(file),target))}catch{issues.push({file,target})}}}
for(const width of [1440,390]){
 for(const shot of ['hero','opening-50','mirada','gallery-0','gallery-0-detail','gallery-1','gallery-2','journey-50','journey-75','journey-100','estudio','contacto','full','casa-entre-sierras','patio-de-luz','casa-del-horizonte'])for(const dir of ['final','baseline/visual']){const file=`evidence/v4/${dir}/${width}-${shot}.jpg`;try{await stat(file)}catch{issues.push({file})}}
 for(const clip of ['tour','hero','hero-manifesto','proyectos','recorrido','estudio','contacto','route-transition','continuous-tour',...(width===390?['menu']:[])])for(const dir of ['final','baseline/visual']){const file=`evidence/v4/${dir}/${width}-${clip}.webm`;try{const info=await stat(file);if(info.size<1000)issues.push({file,size:info.size})}catch{issues.push({file})}}
 for(const n of [0,10,25,40,50,60,75,90,100])for(const scene of ['opening','journey']){const file=`evidence/v4/final/${width}-${scene}-${n}.jpg`;try{await stat(file)}catch{issues.push({file})}}
}
const verification=JSON.parse(await readFile('evidence/v4/verification/results.json','utf8')),browsers=JSON.parse(await readFile('evidence/v4/browsers/results.json','utf8')),capture=JSON.parse(await readFile('evidence/v4/final/capture-report.json','utf8'))
const result={docs:docs.length,links,issues,verification:verification.results.filter(r=>r.pass).length,browsers:browsers.map(b=>({name:b.name,passed:b.checks.filter(c=>c.pass).length,failed:b.checks.filter(c=>!c.pass),error:b.error})),captureErrors:capture.flatMap(c=>c.errors)}
await writeFile('evidence/v4/delivery-check.json',JSON.stringify(result,null,2));console.log(result)
if(issues.length||result.captureErrors.length||browsers.some(b=>b.error||b.checks.some(c=>!c.pass))||verification.results.some(r=>r.pass===false))process.exitCode=1
