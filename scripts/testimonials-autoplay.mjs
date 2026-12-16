import {chromium,webkit} from '@playwright/test'
import path from 'node:path'
import {writeFile} from 'node:fs/promises'
const out='docs/evidence/testimonials',report={}
await Promise.all([['chromium',chromium,{executablePath:path.join(process.env.LOCALAPPDATA,'ms-playwright/chromium-1255/chrome-win64/chrome.exe')}],['webkit',webkit,{}]].map(async([name,type,options])=>{
 const b=await type.launch({headless:true,...options});const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,...(name==='chromium'?{recordVideo:{dir:out,size:{width:390,height:844}}}:{})});const p=await c.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto('http://127.0.0.1:3011/#testimonios',{waitUntil:'domcontentloaded'});await p.locator('.testimonials.is-ready').waitFor();await p.locator('.testimonials-reader').scrollIntoViewIfNeeded();await p.mouse.move(0,0);const count=()=>p.locator('[data-review-current]').textContent();const first=await count();await p.waitForTimeout(8400);const second=await count();const data={errors,auto:{first,second,passed:first!==second}}
 await p.locator('.testimonials').screenshot({path:`${out}/${name}-autoplay.png`})
 if(name==='chromium'){
  await p.getByRole('button',{name:'Pausar pase automático'}).click();await p.locator('#testimonios').focus();await p.mouse.move(0,0);const before=await count();await p.waitForTimeout(8200);data.pause={before,after:await count()};
  await p.getByRole('button',{name:'Reanudar pase automático'}).click();await p.mouse.move(0,0);await p.locator('#testimonios').focus();await p.waitForTimeout(8400);data.resumed=await count();
  await p.emulateMedia({reducedMotion:'reduce'});const reducedBefore=await count();await p.waitForTimeout(8200);data.reduce={before:reducedBefore,after:await count(),button:await p.locator('[data-review-pause]').textContent()};
  data.passed=data.auto.passed&&data.pause.before===data.pause.after&&data.resumed!==data.pause.after&&data.reduce.before===data.reduce.after
 }else data.passed=data.auto.passed
 report[name]=data;const v=p.video();await c.close();if(v)await v.saveAs(`${out}/autoplay-mobile.webm`);await b.close()
}))
await writeFile(`${out}/autoplay.json`,JSON.stringify(report,null,2));console.log(report);if(Object.values(report).some(r=>!r.passed||r.errors.length))process.exitCode=1
