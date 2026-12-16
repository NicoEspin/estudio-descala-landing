import {chromium} from '@playwright/test'
import {mkdir,writeFile} from 'node:fs/promises'
import path from 'node:path'
const base=process.env.BASE_URL||'http://localhost:3004',out='evidence/v4/scenes'
await mkdir(out,{recursive:true})
const browser=await chromium.launch({headless:true,executablePath:path.join(process.env.LOCALAPPDATA,'ms-playwright/chromium-1255/chrome-win64/chrome.exe')})
const report={gallery:[],resources:[],lifecycle:[],errors:[]}
try{
 for(const width of [1440,390]){
  const context=await browser.newContext({viewport:{width,height:900},recordVideo:{dir:out,size:{width,height:900}},isMobile:width===390,hasTouch:width===390})
  const p=await context.newPage();p.on('pageerror',e=>report.errors.push(e.message))
  await p.goto(base,{waitUntil:'networkidle'});await p.waitForTimeout(1500)
  const resources=()=>p.evaluate(()=>performance.getEntriesByType('resource').map(r=>({url:r.name,bytes:r.transferSize,body:r.encodedBodySize,type:r.initiatorType})))
  const initial=await resources()
  for(const [i,article] of (await p.locator('.gallery-project').all()).entries()){
   const rect=await article.evaluate(el=>({top:el.getBoundingClientRect().top+scrollY,height:el.offsetHeight}))
   for(const t of [0,.1,.25,.4,.5,.6,.75,.9,1]){
    const y=rect.top-900*.92+(rect.height+900*.67)*t
    await p.evaluate(y=>scrollTo({top:Math.max(0,y),behavior:'instant'}),y);await p.waitForTimeout(450)
    await p.screenshot({path:`${out}/${width}-gallery-${i}-${t*100}.jpg`})
    report.gallery.push({width,i,t,...await article.evaluate(el=>({mask:getComputedStyle(el.querySelector('.gallery-reveal')).clipPath,depth:getComputedStyle(el.querySelector('.gallery-detail-motion')).transform}))})
   }
  }
  await p.locator('.gallery-project button').first().click();await p.waitForTimeout(1000)
  const interacted=await resources();report.resources.push({width,initial,interacted,extra:interacted.filter(r=>!initial.some(i=>i.url===r.url))})
  const positions=await p.locator('[data-journey-step]').evaluateAll(els=>els.map(el=>el.getBoundingClientRect().top+scrollY-110))
  // Continuous forward and reverse passes, two real scroll sampling speeds.
  for(const delay of [45,120])for(const reverse of [false,true])for(let step=0;step<=60;step++){
   const progress=reverse?1-step/60:step/60
   await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),positions[0]+(positions.at(-1)-positions[0])*progress);await p.waitForTimeout(delay)
  }
  const video=p.video();await context.close();await video.saveAs(`${out}/${width}-exhibition-journey.webm`)
 }
 const p=await browser.newPage({viewport:{width:1440,height:900}});p.on('pageerror',e=>report.errors.push(e.message))
 const cdp=await p.context().newCDPSession(p)
 await p.goto(base+'/#proyectos',{waitUntil:'networkidle'});await p.waitForTimeout(1500)
 await cdp.send('HeapProfiler.collectGarbage');report.lifecycle.push({round:0,...await cdp.send('Memory.getDOMCounters')})
 for(let round=1;round<=6;round++){
  await p.locator('.gallery-project button').first().click();await p.waitForTimeout(950)
  await p.locator('.project-image-link').first().click();await p.waitForURL('**/proyectos/casa-entre-sierras');await p.goBack({waitUntil:'networkidle'});await p.waitForTimeout(600)
  await cdp.send('HeapProfiler.collectGarbage');report.lifecycle.push({round,...await cdp.send('Memory.getDOMCounters')})
 }
}finally{await browser.close()}
await writeFile(out+'/report.json',JSON.stringify(report,null,2));console.log({gallery:report.gallery.length,lifecycle:report.lifecycle,errors:report.errors})
