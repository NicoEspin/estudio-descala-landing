import {chromium} from '@playwright/test'
import path from 'node:path'
import {writeFile} from 'node:fs/promises'
const out='docs/evidence/journey-mobile'
const b=await chromium.launch({headless:true,executablePath:path.join(process.env.LOCALAPPDATA,'ms-playwright/chromium-1255/chrome-win64/chrome.exe')})
const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,recordVideo:{dir:out,size:{width:390,height:844}}})
const p=await c.newPage();const report={errors:[]};p.on('pageerror',e=>report.errors.push(e.message))
await p.goto('http://127.0.0.1:3011/#journey-lugar',{waitUntil:'networkidle'});await p.waitForTimeout(1200)
const range=await p.locator('.journey-layout').evaluate(el=>({start:el.getBoundingClientRect().top+scrollY,length:el.offsetHeight-innerHeight}))
for(const reverse of [false,true])for(let i=0;i<=40;i++){const t=reverse?1-i/40:i/40;await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),range.start+range.length*t);await p.waitForTimeout(65)}
await p.waitForTimeout(800)
const last=p.locator('[data-journey-nav="4"]');await last.focus();await p.keyboard.press('Enter');await p.waitForTimeout(1500);report.keyboard=await p.locator('[aria-current="step"]').textContent()
await p.setViewportSize({width:844,height:390});await p.waitForTimeout(900);report.landscape=await p.locator('.journey-stage-panel').evaluate(el=>({height:el.offsetHeight,scrollHeight:el.scrollHeight,overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth}))
await p.setViewportSize({width:390,height:844});await p.waitForTimeout(700)
await p.evaluate(()=>{document.documentElement.style.zoom='2'});await p.waitForTimeout(700);report.zoom=await p.locator('.journey-stage-panel').evaluate(el=>{el.scrollTop=el.scrollHeight;const r=el.querySelector('nav').getBoundingClientRect();return{scrollable:getComputedStyle(el).overflowY,navReachable:r.bottom<=el.getBoundingClientRect().bottom+1}})
await p.evaluate(()=>{document.documentElement.style.zoom=''});await p.goto('http://127.0.0.1:3011/proyectos/casa-entre-sierras',{waitUntil:'networkidle'});await p.goBack({waitUntil:'networkidle'});await p.waitForTimeout(1200);report.back=await p.locator('.journey').evaluate(el=>({compact:el.classList.contains('is-compact'),panels:el.querySelectorAll('.journey-stage-panel').length,active:el.querySelector('[aria-current="step"]')?.textContent}))
const video=p.video();await c.close();await video.saveAs(`${out}/touch-forward-reverse.webm`);await b.close();await writeFile(`${out}/interactions.json`,JSON.stringify(report,null,2));console.log(report)
