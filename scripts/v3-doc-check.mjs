import {readFile,access,readdir,writeFile} from 'node:fs/promises'
import path from 'node:path'
const docs=(await readdir('docs')).filter(n=>n.startsWith('V3_')||['DESIGN_SYSTEM.md','MOTION_PLAN.md','CONTENT_STATUS.md'].includes(n))
const missing=[];let checked=0
for(const name of docs){const file=path.join('docs',name),text=await readFile(file,'utf8');for(const [,url]of text.matchAll(/\]\(([^)]+)\)/g)){if(/^(https?:|#)/.test(url))continue;checked++;try{await access(path.resolve(path.dirname(file),url.split('#')[0]))}catch{missing.push({file,url})}}}
for(const width of [1440,390]){const html=await readFile('evidence/v3/comparison.html','utf8');for(const [,pattern]of html.matchAll(/data-path="([^"]+)"/g)){const url=pattern.replace('{w}',width);checked++;try{await access(path.resolve('evidence/v3',url))}catch{missing.push({file:'comparison.html',url})}}}
const tests=JSON.parse(await readFile('evidence/v3/verification/results.json','utf8'))
const capture=JSON.parse(await readFile('evidence/v3/final/capture-report.json','utf8'))
const report={checked,missing,behaviorPassed:tests.results.filter(r=>r.pass).length,behaviorFailed:tests.results.filter(r=>r.pass===false),captureErrors:capture.flatMap(r=>r.errors),sourceArchive:'baseline/v2-source.zip'}
await writeFile('evidence/v3/delivery-check.json',JSON.stringify(report,null,2));console.log(report);if(missing.length||report.behaviorFailed.length||report.captureErrors.length)process.exitCode=1
