import {chromium,firefox,webkit} from '@playwright/test'
import path from 'node:path'
import {mkdir,writeFile} from 'node:fs/promises'
const out='docs/evidence/journey-mobile';await mkdir(out,{recursive:true})
const browser=await chromium.launch({headless:true,executablePath:path.join(process.env.LOCALAPPDATA,'ms-playwright/chromium-1255/chrome-win64/chrome.exe')})
const report={sizes:[],errors:[],interaction:[]}
const page=await browser.newPage();page.on('pageerror',e=>report.errors.push(e.message))
const go=async p=>{await page.evaluate(p=>{const l=document.querySelector('.journey-layout');const y=l.getBoundingClientRect().top+scrollY;scrollTo({top:y+(l.offsetHeight-innerHeight)*p,behavior:'instant'})},p);await page.waitForTimeout(1100)}
for(const [width,height] of [[320,568],[360,740],[390,844],[430,932],[700,900],[768,1024],[900,900],[1024,768],[1440,900],[1920,1080],[844,390]]){
 await page.setViewportSize({width,height});await page.goto('http://127.0.0.1:3011',{waitUntil:'networkidle'});await page.waitForTimeout(500)
 const compact=await page.locator('.journey').evaluate(el=>el.classList.contains('is-compact'))
 if(compact)await go(.5);else {await page.locator('#journey-volumen').scrollIntoViewIfNeeded();await page.waitForTimeout(1000)}
 report.sizes.push({width,height,compact,...await page.evaluate(()=>{const panel=document.querySelector('.journey-stage-panel'),r=panel.getBoundingClientRect();return {overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth,panel:{top:r.top,height:r.height,scrollHeight:panel.scrollHeight},active:document.querySelector('[aria-current="step"]')?.textContent,visible:Array.from(document.querySelectorAll('.journey-step')).filter(el=>getComputedStyle(el).visibility==='visible').map(el=>el.querySelector('h3').textContent)}})})
 if([320,390,768,1440,844].includes(width))await page.screenshot({path:`${out}/${width}x${height}-midpoint.png`})
}
await page.setViewportSize({width:390,height:844});await page.goto('http://127.0.0.1:3011',{waitUntil:'networkidle'})
for(const p of [0,.25,.5,.75,1,.75,.5,.25,0]){await go(p);await page.screenshot({path:`${out}/390-stage-${p*100}.png`});report.interaction.push({p,...await page.evaluate(()=>({label:document.querySelector('[data-stage-label]').textContent,visible:Array.from(document.querySelectorAll('.journey-step')).filter(el=>getComputedStyle(el).visibility==='visible').map(el=>el.querySelector('h3').textContent),photo:getComputedStyle(document.querySelector('.is-animated [data-layer="photo"]')).opacity}))})}
await page.locator('[data-journey-nav="3"]').click();await page.waitForTimeout(1500);report.navigation=await page.evaluate(()=>({hash:location.hash,current:document.querySelector('[aria-current="step"]')?.textContent}))
await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(400);report.reduce=await page.evaluate(()=>({enhanced:document.querySelector('.journey').classList.contains('is-enhanced'),steps:Array.from(document.querySelectorAll('.journey-step')).map(el=>({inert:el.inert,visible:getComputedStyle(el).visibility}))}))
await page.emulateMedia({reducedMotion:'no-preference'});await page.waitForTimeout(600);report.restored=await page.locator('.journey').evaluate(el=>el.classList.contains('is-compact'))
await page.goto('http://127.0.0.1:3011/#journey-materia',{waitUntil:'networkidle'});await page.waitForTimeout(1500);report.direct=await page.locator('[aria-current="step"]').textContent()
report.browsers=[]
for(const [name,type,options] of [['firefox',firefox,{executablePath:path.join(process.env.LOCALAPPDATA,'ms-playwright/firefox-1586/firefox/firefox.exe')}],['webkit',webkit,{}]]){
 let b
 try{b=await type.launch({headless:true,...options});const p=await b.newPage({viewport:{width:390,height:844}});await p.goto('http://127.0.0.1:3011/#journey-materia',{waitUntil:'networkidle'});await p.waitForTimeout(1500);report.browsers.push({name,...await p.evaluate(()=>({current:document.querySelector('[aria-current="step"]')?.textContent,compact:document.querySelector('.journey').classList.contains('is-compact'),overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth}))});await p.screenshot({path:`${out}/${name}-390.png`})}catch(e){report.browsers.push({name,error:e.message})}finally{await b?.close()}
}
const nojs=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});await nojs.goto('http://127.0.0.1:3011',{waitUntil:'networkidle'});report.nojs=await nojs.locator('.journey-step').evaluateAll(els=>els.every(el=>getComputedStyle(el).visibility==='visible'&&el.offsetHeight>0));await nojs.close()
// Useful behavior assertions, independent of exact CSS values or animation duration.
report.failures=[]
for(const row of report.sizes){if(row.overflow)report.failures.push(`Overflow at ${row.width}`);if(row.compact&&row.panel.scrollHeight>row.panel.height+1)report.failures.push(`Clipped panel at ${row.width}`)}
for(const row of report.interaction){if(!row.label.startsWith(String(Math.round(row.p*4)+1).padStart(2,'0')))report.failures.push(`Incorrect label at ${row.p}`);if(row.visible.length!==1)report.failures.push(`Incorrect visible copy at ${row.p}`)}
if(report.errors.length||!report.nojs||!report.restored||report.direct!=='04Materia')report.failures.push('Lifecycle or fallback regression')
await writeFile(`${out}/report.json`,JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));if(report.failures.length)process.exitCode=1;await browser.close()
