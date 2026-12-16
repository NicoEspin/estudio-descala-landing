import {chromium,firefox,webkit} from '@playwright/test'
import {mkdir,writeFile} from 'node:fs/promises'
import path from 'node:path'
const base=process.env.BASE_URL||'http://localhost:3004',out='evidence/v4/browsers'
await mkdir(out,{recursive:true})
const results=[]
for(const [name,engine] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]]){
 let browser
 const checks=[],errors=[],posts=[]
 const check=(name,pass,detail)=>checks.push({name,pass,detail})
 try{
  browser=await engine.launch({headless:true,...(name==='chromium'?{executablePath:path.join(process.env.LOCALAPPDATA,'ms-playwright/chromium-1255/chrome-win64/chrome.exe')}:{})})
  const p=await browser.newPage({viewport:{width:1440,height:900}})
  p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(r.method()==='POST')posts.push(r.url())})
  await p.goto(base,{waitUntil:'networkidle'});await p.waitForTimeout(1700)
  const capabilities=await p.evaluate(()=>({ua:navigator.userAgent,viewTransition:'startViewTransition'in document,clip:CSS.supports('clip-path','inset(0%)'),modal:'showModal'in HTMLDialogElement.prototype,pointer:matchMedia('(pointer:fine)').matches}))
  await p.screenshot({path:`${out}/${name}-1440-hero.jpg`})
  for(const width of [320,360,390,430,700,768,900,1024,1440,1920]){
   await p.setViewportSize({width,height:900});await p.waitForTimeout(180)
   for(const id of ['proyectos','recorrido','contacto']){await p.locator('#'+id).evaluate(el=>el.scrollIntoView({behavior:'instant'}));await p.waitForTimeout(100);check(`${width} ${id} overflow`,await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth))}
  }
  await p.setViewportSize({width:1440,height:900});await p.waitForTimeout(400)
  const positions=await p.locator('[data-journey-step]').evaluateAll(els=>els.map(el=>el.getBoundingClientRect().top+scrollY-110))
  for(const fraction of [0,.1,.25,.4,.5,.6,.75,.9,1,.75,.5,.25,0]){
   await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),positions[0]+(positions.at(-1)-positions[0])*fraction);await p.waitForTimeout(600)
   check('journey '+fraction,await p.locator(`[data-journey-nav="${Math.round(fraction*4)}"]`).getAttribute('aria-current')==='step')
   await p.screenshot({path:`${out}/${name}-journey-${fraction*100}.jpg`})
  }
  const article=p.locator('.gallery-project').first(),button=article.locator('button')
  await article.scrollIntoViewIfNeeded();const before=await article.locator('.project-caption').evaluate(el=>el.getBoundingClientRect().top+scrollY)
  await button.click();await p.waitForTimeout(1000);const after=await article.locator('.project-caption').evaluate(el=>el.getBoundingClientRect().top+scrollY)
  check('desktop caption stable',Math.abs(before-after)<2,{before,after})
  await button.click();await p.waitForTimeout(950)
  for(let i=0;i<7;i++)await button.click({delay:20});await p.waitForTimeout(1000)
  check('rapid detail',await button.getAttribute('aria-pressed')==='true'&&await article.evaluate(el=>el.classList.contains('is-detail')))
  await p.emulateMedia({reducedMotion:'reduce'});await p.waitForTimeout(300)
  check('dynamic reduce',!await p.locator('.journey').evaluate(el=>el.classList.contains('is-enhanced'))&&await p.locator('.journey-mobile-visual').evaluateAll(els=>els.every(el=>getComputedStyle(el).display!=='none')))
  await button.click();check('reduce detail immediate',!await article.evaluate(el=>el.classList.contains('is-detail')))
  await p.setViewportSize({width:390,height:844});await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await p.waitForTimeout(150)
  await p.getByRole('button',{name:'Menú',exact:true}).click()
  check('dialog modal',await p.locator('dialog').evaluate(el=>el.matches(':modal')))
  for(let i=0;i<10;i++){await p.keyboard.press(i<5?'Tab':'Shift+Tab');check('menu focus '+i,await p.locator('dialog').evaluate(el=>el.contains(document.activeElement)))}
  await p.screenshot({path:`${out}/${name}-390-menu.jpg`})
  await p.keyboard.press('Escape');check('Escape focus',await p.getByRole('button',{name:'Menú',exact:true}).evaluate(el=>el===document.activeElement))
  check('scroll restored',await p.evaluate(()=>document.body.style.overflow===''))
  await p.locator('#proyectos').evaluate(el=>el.scrollIntoView({behavior:'instant'}));await p.waitForTimeout(250)
  await p.getByRole('button',{name:'Menú',exact:true}).click();check('active menu chapter',await p.locator('dialog a[aria-current="location"]').getAttribute('href')==='#proyectos')
  await p.locator('dialog a[href="#contacto"]').click();await p.waitForTimeout(300)
  check('anchor focus',await p.locator('#contacto').evaluate(el=>el===document.activeElement))
  await p.getByRole('button',{name:'Ver mi mensaje'}).click();check('local preview',await p.locator('.message-preview').innerText().then(t=>t.includes('no enviado')))
  for(const slug of ['casa-entre-sierras','patio-de-luz','casa-del-horizonte']){
   const response=await p.goto(base+'/proyectos/'+slug,{waitUntil:'networkidle'});check(slug+' direct',response.status()===200)
   check(slug+' overflow',await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth))
   await p.reload({waitUntil:'networkidle'});check(slug+' reload',await p.locator('h1').count()===1)
   await p.screenshot({path:`${out}/${name}-390-${slug}.jpg`,fullPage:true})
  }
  await p.goto(base+'/#proyectos',{waitUntil:'networkidle'});await p.locator('.project-image-link').first().click();await p.waitForURL('**/proyectos/casa-entre-sierras');await p.goBack({waitUntil:'networkidle'});check('Back',new URL(p.url()).hash==='#proyectos')
  const fallback=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});const f=await fallback.newPage();await f.goto(base);check('no JS',await f.locator('[data-journey-step]').count()===5&&await f.locator('.project-image-link').count()===3);await fallback.close()
  const failed=await browser.newPage({viewport:{width:390,height:844}});await failed.route('**/*.webp',r=>r.abort());await failed.goto(base,{waitUntil:'networkidle'});check('media failure',await failed.locator('[data-journey-step]').count()===5&&await failed.locator('#contacto').isVisible());await failed.close()
  check('no POST',posts.length===0,posts);check('no errors',errors.length===0,errors)
  results.push({name,version:browser.version(),capabilities,checks,errors,posts})
 }catch(e){results.push({name,checks,error:e.stack,errors})}finally{await browser?.close()}
}
await writeFile(out+'/results.json',JSON.stringify(results,null,2));console.log(results.map(r=>({name:r.name,passed:r.checks.filter(c=>c.pass).length,failed:r.checks.filter(c=>!c.pass),error:r.error})))
if(results.some(r=>r.error||r.checks.some(c=>!c.pass)))process.exitCode=1
