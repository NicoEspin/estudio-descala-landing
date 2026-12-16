import {chromium,webkit} from '@playwright/test'
import path from 'node:path'
import {writeFile} from 'node:fs/promises'
const out='docs/evidence/testimonials',report={errors:[]}
for(const [name,type,options] of [['chromium',chromium,{executablePath:path.join(process.env.LOCALAPPDATA,'ms-playwright/chromium-1255/chrome-win64/chrome.exe')}],['webkit',webkit,{}]]){
 const b=await type.launch({headless:true,...options});const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,...(name==='chromium'?{recordVideo:{dir:out,size:{width:390,height:844}}}:{})});const p=await c.newPage();p.on('pageerror',e=>report.errors.push(e.message));await p.goto('http://127.0.0.1:3011/#testimonios',{waitUntil:'domcontentloaded'});await p.locator('.testimonials.is-ready').waitFor();await p.waitForTimeout(1200)
 const data={}
 for(let i=0;i<4;i++){await p.getByRole('button',{name:'Reseña siguiente'}).click();await p.waitForTimeout(850);if(name==='chromium')await p.locator('.testimonials').screenshot({path:`${out}/transition-final-${i+1}.png`})}
 await p.getByRole('button',{name:'Reseña anterior'}).press('Enter');await p.waitForTimeout(850)
 data.author=await p.locator('[data-review][aria-hidden="false"] .testimonial-author').textContent()
 data.overflow=await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth)
 if(name==='chromium'){
  await p.locator('.testimonials-stage').scrollIntoViewIfNeeded();const r=await p.locator('.testimonials-stage').boundingBox();const y=Math.max(100,Math.min(700,r.y+r.height/2));const cdp=await c.newCDPSession(p)
  const swipe=async(dx,dy)=>{await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:280,y}]});for(let i=1;i<=8;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:280+dx*i/8,y:y+dy*i/8}]});await p.waitForTimeout(25)}await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(850)}
  const before=await p.locator('[data-review-current]').textContent();await swipe(-180,0);data.swipe={before,after:await p.locator('[data-review-current]').textContent()}
  const scrollBefore=await p.evaluate(()=>scrollY);const indexBefore=await p.locator('[data-review-current]').textContent();await swipe(0,-120);data.vertical={scrolled:await p.evaluate(y=>scrollY>y,scrollBefore),indexUnchanged:indexBefore===await p.locator('[data-review-current]').textContent()}
  // Full wrap in both directions, including short and long voices.
  for(let i=0;i<22;i++)await p.getByRole('button',{name:'Reseña siguiente'}).click({delay:1});await p.waitForTimeout(850);data.wrap=await p.locator('[data-review-current]').textContent()
 }else await p.locator('.testimonials').screenshot({path:`${out}/webkit-390.png`})
 report[name]=data;const v=p.video();await c.close();if(v)await v.saveAs(`${out}/mobile-testimonials.webm`);await b.close()
}
await writeFile(`${out}/touch-webkit.json`,JSON.stringify(report,null,2));console.log(report)
