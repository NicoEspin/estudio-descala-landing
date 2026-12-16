import { chromium, firefox, webkit } from '@playwright/test'
import { mkdir,writeFile } from 'node:fs/promises'
import path from 'node:path'
const out=process.env.VERIFY_OUT||'evidence/v4/verification';await mkdir(out,{recursive:true})
const base=process.env.BASE_URL||'http://localhost:3001'
const browser=await chromium.launch({headless:true,executablePath:path.join(process.env.LOCALAPPDATA,'ms-playwright/chromium-1255/chrome-win64/chrome.exe')})
const results=[],errors=[],posts=[]
const check=(name,pass,detail)=>{results.push({name,pass,detail});if(!pass)console.error('FAIL',name,detail)}
try {
 const p=await browser.newPage({viewport:{width:1440,height:900}})
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(r.method()==='POST')posts.push(r.url())})
 await p.goto(base,{waitUntil:'networkidle'});await p.waitForTimeout(1500)
 const enhanced=await p.locator('.journey').evaluate(el=>el.classList.contains('is-enhanced'))
 check('Desktop journey enhanced',enhanced,{errors,fine:await p.evaluate(()=>matchMedia('(pointer:fine)').matches)})
 check('Five stages',await p.locator('[data-journey-step]').count()===5)
 check('Photograph visible from load',await p.locator('.hero-media').evaluate(el=>getComputedStyle(el).opacity==='1'&&getComputedStyle(el).clipPath==='none'))
 const positions=await p.locator('[data-journey-step]').evaluateAll(els=>els.map(el=>el.getBoundingClientRect().top+scrollY-110))
 for(const percent of [0,.25,.5,.75,1,.75,.5,.25,0]){
  await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),positions[0]+(positions.at(-1)-positions[0])*percent);await p.waitForTimeout(750)
  await p.screenshot({path:`${out}/journey-${percent*100}.jpg`})
  if(enhanced)check(`Journey state ${percent}`,await p.locator(`[data-journey-nav="${Math.round(percent*4)}"]`).getAttribute('aria-current')==='step')
 }
 if(enhanced){for(const index of [4,0,3]){await p.locator(`[data-journey-nav="${index}"]`).click();await p.waitForTimeout(1100);check('Manual journey '+index,await p.locator(`[data-journey-nav="${index}"]`).getAttribute('aria-current')==='step')}}
 await p.goto(base+'/#journey-materia',{waitUntil:'networkidle'})
 await p.waitForFunction(()=>document.querySelector('[data-journey-nav="3"]')?.getAttribute('aria-current')==='step',{},{timeout:3500})
 check('Direct material anchor',await p.locator('[data-journey-nav="3"]').getAttribute('aria-current')==='step')
 await p.goto(base,{waitUntil:'networkidle'})
 const button=p.locator('[data-gallery-toggle]').first(),article=p.locator('.gallery-project').first()
 await button.click();await p.waitForTimeout(1100)
 check('Gallery expands',await button.getAttribute('aria-pressed')==='true'&&await article.evaluate(el=>el.classList.contains('is-detail')))
 await p.screenshot({path:out+'/gallery-detail.jpg'})
 for(let i=0;i<5;i++)await button.click({delay:20})
 await p.waitForTimeout(1000)
 check('Gallery rapid interruption settles',await button.getAttribute('aria-pressed')==='false'&&!await article.evaluate(el=>el.classList.contains('is-detail')))
 await button.focus();await p.keyboard.press('Enter');await p.waitForTimeout(100)
 await p.emulateMedia({reducedMotion:'reduce'});await p.waitForTimeout(100)
 check('Reduce during reframe',await article.evaluate(el=>el.classList.contains('is-detail')))
 check('Reduced journey in flow',!await p.locator('.journey').evaluate(el=>el.classList.contains('is-enhanced')))
 check('Five reduced visuals visible',await p.locator('.journey-mobile-visual').evaluateAll(els=>els.length===5&&els.every(el=>getComputedStyle(el).display!=='none')))
 await button.click();check('Reduced reframe immediate',!await article.evaluate(el=>el.classList.contains('is-detail')))
 await p.emulateMedia({reducedMotion:'no-preference'});await p.waitForTimeout(400)
 check('Motion can be restored',await p.locator('.journey').evaluate(el=>el.classList.contains('is-enhanced')))
 for(const width of [320,360,390,430,700,768,900,1024,1440,1920]){
  await p.setViewportSize({width,height:900});await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await p.waitForTimeout(350)
  const size=await p.evaluate(()=>({width:innerWidth,client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}))
  check('Overflow '+width,size.scroll<=size.client,size)
  await p.screenshot({path:`${out}/hero-${width}.jpg`})
  for(const id of ['proyectos','recorrido','contacto']){await p.locator('#'+id).evaluate(el=>el.scrollIntoView({behavior:'instant'}));await p.waitForTimeout(150);const size=await p.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));check(`Overflow ${width} ${id}`,size.scroll<=size.client,size)}
 }
 await p.setViewportSize({width:390,height:844});await p.goto(base,{waitUntil:'networkidle'})
 await p.getByRole('button',{name:'Menú',exact:true}).click()
 check('Modal opens and locks scroll',await p.locator('dialog').evaluate(el=>el.open)&&await p.evaluate(()=>document.body.style.overflow==='hidden'))
 for(let i=0;i<12;i++){await p.keyboard.press(i<6?'Tab':'Shift+Tab');check('Focus contained '+i,await p.locator('dialog').evaluate(el=>el.contains(document.activeElement)))}
 await p.keyboard.press('Escape')
 check('Escape restores focus',await p.getByRole('button',{name:'Menú',exact:true}).evaluate(el=>el===document.activeElement))
 check('Escape restores scroll',await p.evaluate(()=>document.body.style.overflow===''))
 await p.getByRole('button',{name:'Menú',exact:true}).click();await p.locator('dialog nav a').last().click();await p.waitForTimeout(900)
 check('Menu anchor focuses contact',await p.locator('#contacto').evaluate(el=>el===document.activeElement))
 await p.getByRole('button',{name:'Ver mi mensaje'}).click()
 check('Preview local and honest',await p.locator('.message-preview').innerText().then(t=>t.includes('no enviado')))
 await p.goto(base+'/?interes=Casa%20entre%20sierras#contacto',{waitUntil:'networkidle'})
 await p.getByLabel(/localidad/).fill('Villa Carlos Paz')
 await p.getByLabel(/Contanos un poco/).fill('Quiero explorar una casa con patio')
 await p.getByRole('button',{name:'Ver mi mensaje'}).click()
 check('Context in preview',await p.locator('.message-preview').innerText().then(t=>t.includes('Casa entre sierras')&&t.includes('Villa Carlos Paz')))
 await p.getByRole('button',{name:'Quitar el contexto'}).click()
 check('Clear contact context',await p.locator('.contact-context').count()===0)
 for(const slug of ['casa-entre-sierras','patio-de-luz','casa-del-horizonte']){
  await p.setViewportSize({width:320,height:844});const response=await p.goto(base+'/proyectos/'+slug,{waitUntil:'networkidle'});check('Direct project '+slug,response.status()===200)
  check('Project width '+slug,await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth))
  const h=await p.evaluate(()=>document.documentElement.scrollHeight);for(let y=0;y<h;y+=650){await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await p.waitForTimeout(70)}
  await p.screenshot({path:`${out}/320-${slug}.jpg`,fullPage:true})
 }
 await p.goto(base+'/#proyectos',{waitUntil:'networkidle'});await p.locator('.project-image-link').first().click();await p.waitForURL('**/proyectos/casa-entre-sierras');await p.goBack();await p.waitForTimeout(700)
 check('Back returns to gallery',new URL(p.url()).hash==='#proyectos')
 for(const size of [{width:1024,height:600},{width:844,height:390},{width:720,height:900}]){await p.setViewportSize(size);await p.waitForTimeout(250);check('Low height / reflow '+JSON.stringify(size),await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth));check('Journey available '+JSON.stringify(size),await p.locator('.journey-mobile-visual').first().isVisible())}
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}}),fallback=await nojs.newPage()
 await fallback.goto(base);check('No JS five stages',await fallback.locator('.journey-mobile-visual').count()===5)
 check('No JS essential links',await fallback.locator('.project-image-link').count()===3)
 await fallback.screenshot({path:out+'/no-js.jpg',fullPage:true});await nojs.close()
 const failed=await browser.newPage({viewport:{width:390,height:844}});await failed.route('**/*.webp',route=>route.abort());await failed.goto(base,{waitUntil:'networkidle'})
 check('Media failure preserves content',await failed.locator('[data-journey-step]').count()===5&&await failed.locator('#contacto').isVisible());await failed.screenshot({path:out+'/media-failure.jpg'});await failed.close()
 await p.goto(base,{waitUntil:'networkidle'});check('Noindex preserved',await p.locator('meta[name="robots"]').getAttribute('content').then(t=>t.includes('noindex')))
 check('No submissions',posts.length===0,posts);check('No page errors',errors.length===0,errors)
}catch(error){check('Runner completed',false,error.stack)}finally{await browser.close()}
for(const [name,engine] of [['firefox',firefox],['webkit',webkit]]){try{const b=await engine.launch({headless:true});const p=await b.newPage({viewport:{width:390,height:844}});await p.goto(base,{waitUntil:'networkidle'});check(name+' home',await p.locator('[data-journey-step]').count()===5);await b.close()}catch(e){results.push({name:name+' availability',available:false,detail:e.message.split('\n')[0]})}}
await writeFile(out+'/results.json',JSON.stringify({base,date:new Date().toISOString(),results,errors},null,2))
console.log(JSON.stringify({passed:results.filter(r=>r.pass).length,failed:results.filter(r=>r.pass===false),availability:results.filter(r=>r.available===false)},null,2));if(results.some(r=>r.pass===false))process.exitCode=1


