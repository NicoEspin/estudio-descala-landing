import {chromium} from '@playwright/test'
import {mkdir,writeFile} from 'node:fs/promises'
import {spawnSync} from 'node:child_process'
import path from 'node:path'
const out=process.env.CAPTURE_OUT||'evidence/v4/final';await mkdir(out,{recursive:true})
const browser=await chromium.launch({headless:true,executablePath:path.join(process.env.LOCALAPPDATA,'ms-playwright/chromium-1255/chrome-win64/chrome.exe')})
const report=[]
try{for(const width of [1440,390]){
 const height=900,context=await browser.newContext({viewport:{width,height},recordVideo:{dir:out,size:{width,height}},isMobile:width===390,hasTouch:width===390})
 const start=Date.now(),p=await context.newPage(),segments=[],errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const time=()=>((Date.now()-start)/1000)
 const mark=async(name,fn)=>{const from=time();await fn();segments.push({name,from,to:time()})}
 await mark('hero',async()=>{await p.goto('http://localhost:3004',{waitUntil:'networkidle'});await p.waitForTimeout(1600);await p.screenshot({path:`${out}/${width}-hero.jpg`})})
 const h=await p.locator('.hero').evaluate(el=>el.offsetHeight)
 await mark('hero-manifesto',async()=>{for(const percent of [0,.1,.25,.4,.5,.6,.75,.9,1,.75,.5,.25,0]){await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),h*percent);await p.waitForTimeout(650);await p.screenshot({path:`${out}/${width}-opening-${percent*100}.jpg`})}})
 for(const id of ['mirada','proyectos','servicios','recorrido','estudio','preguntas','contacto']){
  await mark(id,async()=>{
   await p.locator('#'+id).evaluate(el=>el.scrollIntoView({behavior:'instant'}));await p.waitForTimeout(800);await p.screenshot({path:`${out}/${width}-${id}.jpg`})
   if(id==='proyectos'){
    for(const [i,article]of(await p.locator('.gallery-project').all()).entries()){
     await article.evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}));await p.waitForTimeout(650)
     await p.screenshot({path:`${out}/${width}-gallery-${i}.jpg`})
     const btn=article.locator('[data-gallery-toggle]');await btn.click();await p.waitForTimeout(1100);await p.screenshot({path:`${out}/${width}-gallery-${i}-detail.jpg`});await btn.click();await p.waitForTimeout(950)
    }
   }
   if(id==='recorrido'){
    const positions=await p.locator('[data-journey-step]').evaluateAll(els=>els.map(el=>el.getBoundingClientRect().top+scrollY-110))
    for(const percent of [0,.1,.25,.4,.5,.6,.75,.9,1,.75,.5,.25,0]){await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),positions[0]+(positions.at(-1)-positions[0])*percent);await p.waitForTimeout(750);await p.screenshot({path:`${out}/${width}-journey-${percent*100}.jpg`})}
   }
   if(id==='contacto'){await p.getByRole('button',{name:'Ver mi mensaje'}).click();await p.screenshot({path:`${out}/${width}-preview.jpg`})}
  })
 }
 if(width===390)await mark('menu',async()=>{await p.getByRole('button',{name:'Menú',exact:true}).click();await p.waitForTimeout(400);await p.screenshot({path:`${out}/${width}-menu.jpg`});await p.keyboard.press('Escape');await p.waitForTimeout(300)})
 await mark('route-transition',async()=>{await p.locator('.project-image-link').first().click();await p.waitForTimeout(900);await p.screenshot({path:`${out}/${width}-project-arrival.jpg`});await p.goBack();await p.waitForTimeout(700)})
 const totalHeight=await p.evaluate(()=>document.documentElement.scrollHeight)
 await mark('continuous-tour',async()=>{await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));for(let y=0;y<totalHeight;y+=260){await p.mouse.wheel(0,260);await p.waitForTimeout(100)}})
 await p.screenshot({path:`${out}/${width}-full.jpg`,fullPage:true})
 for(const slug of ['casa-entre-sierras','patio-de-luz','casa-del-horizonte']){await p.goto('http://localhost:3004/proyectos/'+slug,{waitUntil:'networkidle'});const h=await p.evaluate(()=>document.documentElement.scrollHeight);for(let y=0;y<h;y+=600){await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await p.waitForTimeout(90)}await p.screenshot({path:`${out}/${width}-${slug}.jpg`,fullPage:true})}
 report.push({width,height,segments,errors,resources:await p.evaluate(()=>performance.getEntriesByType('resource').filter(r=>/webp|woff2|\.js/.test(r.name)).map(r=>({name:r.name,transfer:r.transferSize,decoded:r.decodedBodySize})))})
 const video=p.video();await context.close();const videoPath=`${out}/${width}-tour.webm`;await video.saveAs(videoPath)
 for(const segment of segments){const result=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-ss',String(segment.from),'-i',videoPath,'-t',String(segment.to-segment.from),'-an','-c:v','libvpx-vp9','-deadline','realtime','-cpu-used','8',`${out}/${width}-${segment.name}.webm`],{encoding:'utf8'});if(result.status!==0)console.error(result.stderr)}
}}
finally{await browser.close()}
await writeFile(out+'/capture-report.json',JSON.stringify(report,null,2));console.log(report.map(({width,errors})=>({width,errors})))



