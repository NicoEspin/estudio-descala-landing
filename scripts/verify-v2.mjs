import {chromium} from '@playwright/test'
import {mkdir,writeFile} from 'node:fs/promises'
import path from 'node:path'
const out='docs/evidence/v2/verification';await mkdir(out,{recursive:true})
const browser=await chromium.launch({headless:true,executablePath:path.join(process.env.LOCALAPPDATA,'ms-playwright/chromium-1255/chrome-win64/chrome.exe')})
const context=await browser.newContext({viewport:{width:1440,height:900},recordVideo:{dir:out,size:{width:1440,height:900}}}),page=await context.newPage(),errors=[],results=[]
page.on('pageerror',e=>errors.push(e.message));const check=(name,pass,detail)=>{results.push({name,pass,detail});if(!pass)console.error(name,detail)}
await page.goto('http://127.0.0.1:3001',{waitUntil:'networkidle'});await page.waitForTimeout(1800)
const positions=await page.locator('[data-journey-step]').evaluateAll(steps=>steps.map(el=>el.getBoundingClientRect().top+scrollY-innerHeight*.5))
for(const percent of [0,.25,.5,.75,1]){await page.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),positions[0]+(positions[3]-positions[0])*percent);await page.waitForTimeout(900);await page.screenshot({path:`${out}/journey-${percent*100}.jpg`});results.push({name:`journey ${percent}`,layers:await page.locator('.is-animated [data-layer]').evaluateAll(nodes=>nodes.map(el=>({name:el.getAttribute('data-layer'),opacity:getComputedStyle(el).opacity})))})}
for(const percent of [1,.75,.5,.25,0]){await page.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),positions[0]+(positions[3]-positions[0])*percent);await page.waitForTimeout(450)}
await page.locator('[data-journey-nav="2"]').click();await page.waitForTimeout(1000);check('Journey manual navigation',await page.locator('[data-journey-nav="2"]').getAttribute('aria-current')==='step')
await page.setViewportSize({width:390,height:844});await page.goto('http://127.0.0.1:3001',{waitUntil:'networkidle'});await page.waitForTimeout(1800)
await page.getByRole('button',{name:'Menú',exact:true}).click();check('Dialog open',await page.locator('dialog').evaluate(d=>d.open));check('Scroll locked',await page.evaluate(()=>document.body.style.overflow==='hidden'))
await page.screenshot({path:`out/menu.jpg`.replace('out/',out+'/')});await page.keyboard.press('Escape');check('Focus restored',await page.getByRole('button',{name:'Menú',exact:true}).evaluate(el=>el===document.activeElement));check('Scroll restored',await page.evaluate(()=>document.body.style.overflow===''))
await page.getByRole('button',{name:'Menú',exact:true}).click();await page.locator('dialog nav a').last().click();await page.waitForTimeout(1000);check('Menu anchor focus',await page.locator('#contacto').evaluate(el=>el===document.activeElement))
await page.getByRole('button',{name:'Ver mi mensaje'}).click();check('Local demo preview',await page.locator('.message-preview').isVisible());await page.screenshot({path:`${out}/contact-preview.jpg`})
for(const slug of ['casa-entre-sierras','patio-de-luz','casa-del-horizonte']){const response=await page.goto('http://127.0.0.1:3001/proyectos/'+slug,{waitUntil:'networkidle'});check('Route '+slug,response.status()===200,response.status());await page.screenshot({path:`${out}/project-${slug}.jpg`,fullPage:true})}
await page.goto('http://127.0.0.1:3001',{waitUntil:'networkidle'});await page.emulateMedia({reducedMotion:'reduce'});await page.setViewportSize({width:1440,height:900});await page.waitForTimeout(600);check('Reduced motion unpins journey',await page.locator('.journey').evaluate(el=>!el.classList.contains('is-enhanced')));check('All reduced-motion stages available',await page.locator('.journey-mobile-visual').evaluateAll(nodes=>nodes.every(el=>getComputedStyle(el).display!=='none')))
await page.emulateMedia({reducedMotion:'no-preference'});await page.waitForTimeout(300);check('Resize re-enables journey',await page.locator('.journey').evaluate(el=>el.classList.contains('is-enhanced')))
check('No browser errors',errors.length===0,errors)
await writeFile(out+'/results.json',JSON.stringify(results,null,2));await context.close()
const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});const fallback=await nojs.newPage();await fallback.goto('http://127.0.0.1:3001');check('No JS content',await fallback.locator('.journey-mobile-visual').count()===4);await fallback.screenshot({path:out+'/no-js.jpg'});await nojs.close();await writeFile(out+'/results.json',JSON.stringify(results,null,2));await browser.close()
console.log(JSON.stringify({results,errors},null,2))



if(results.some(result=>result.pass===false))process.exitCode=1
