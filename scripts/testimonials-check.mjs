import {chromium} from '@playwright/test'
import path from 'node:path'
import {mkdir,writeFile} from 'node:fs/promises'
const out='docs/evidence/testimonials';await mkdir(out,{recursive:true})
const browser=await chromium.launch({headless:true,executablePath:path.join(process.env.LOCALAPPDATA,'ms-playwright/chromium-1255/chrome-win64/chrome.exe')})
const report={matrix:[],errors:[],failures:[]}
const p=await browser.newPage();p.on('pageerror',e=>report.errors.push(e.message));
for(const [width,height] of [[320,740],[360,740],[390,844],[430,932],[700,900],[768,1024],[900,900],[1024,768],[1440,1000],[1920,1080],[844,390]]){
 await p.setViewportSize({width,height});await p.goto('http://127.0.0.1:3011/#testimonios',{waitUntil:'domcontentloaded'});await p.locator('.testimonials.is-ready').waitFor();await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1500)
 const size=await p.locator('.testimonials').evaluate(el=>({overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth,height:el.offsetHeight,stage:el.querySelector('.testimonials-stage').getBoundingClientRect().height,active:[...el.querySelectorAll('[data-review]')].filter(s=>getComputedStyle(s).visibility==='visible').length}))
 if(size.overflow||size.active!==1)report.failures.push(`Layout ${width}`)
 report.matrix.push({width,viewportHeight:height,...size})
 if([320,390,768,1440,844].includes(width))await p.locator('.testimonials').screenshot({path:`${out}/${width}x${height}-section.png`})
}
await p.setViewportSize({width:390,height:844});await p.goto('http://127.0.0.1:3011/#testimonios',{waitUntil:'domcontentloaded'});await p.locator('.testimonials.is-ready').waitFor();await p.waitForTimeout(1200)
const active=()=>p.locator('[data-review][aria-hidden="false"], [data-review="0"]:not([aria-hidden="true"])').allTextContents()
await p.getByRole('button',{name:'Reseña siguiente'}).click();await p.waitForTimeout(850);report.next=await active()
await p.getByRole('button',{name:'Reseña siguiente'}).press('ArrowRight');await p.waitForTimeout(850);report.keyboard=await active();await p.locator('.testimonials').screenshot({path:`${out}/390-omar.png`})
for(let i=0;i<8;i++)await p.getByRole('button',{name:'Reseña siguiente'}).click({delay:5});await p.waitForTimeout(850);report.rapid=await p.locator('.testimonials').evaluate(el=>({current:el.querySelector('[data-review-current]').textContent,visible:[...el.querySelectorAll('[data-review]')].filter(s=>getComputedStyle(s).visibility==='visible').length,accessible:[...el.querySelectorAll('[data-review]')].filter(s=>!s.inert).length}))
await p.emulateMedia({reducedMotion:'reduce'});await p.getByRole('button',{name:'Reseña anterior'}).click();report.reduce=await active();await p.emulateMedia({reducedMotion:'no-preference'});await p.waitForTimeout(200)
report.archive=await p.locator('.testimonials-archive').count();report.stars=await p.locator('[data-review][aria-hidden="false"] .review-stars svg').count()
await p.setViewportSize({width:844,height:390});await p.waitForTimeout(500);report.resized=await active()
await p.setViewportSize({width:390,height:844});await p.evaluate(()=>{document.documentElement.style.zoom='2'});await p.waitForTimeout(300);report.zoom=await p.locator('.testimonials').evaluate(el=>({sectionOverflow:el.scrollWidth>el.clientWidth,pageOverflow:document.documentElement.scrollWidth>document.documentElement.clientWidth}));await p.evaluate(()=>{document.documentElement.style.zoom=''})
await p.goto('http://127.0.0.1:3011/proyectos/casa-entre-sierras',{waitUntil:'domcontentloaded'});await p.goBack({waitUntil:'domcontentloaded'});await p.locator('.testimonials.is-ready').waitFor();report.back=await p.locator('.testimonials-controls button').count()
await p.locator('.footer-location').scrollIntoViewIfNeeded();await p.waitForTimeout(1800);await p.locator('.footer-location').screenshot({path:`${out}/390-footer-map.png`});report.map=await p.locator('.footer-map').evaluate(el=>({src:el.src,loading:el.loading,title:el.title,width:el.getBoundingClientRect().width}));report.mapFrames=p.frames().map(f=>f.url())
const nojs=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});await nojs.goto('http://127.0.0.1:3011/#testimonios',{waitUntil:'domcontentloaded'});report.nojs={firstVisible:await nojs.locator('[data-review="0"]').isVisible(),controls:await nojs.locator('.testimonials-controls').isVisible(),source:await nojs.locator('.testimonials .section-meta a').getAttribute('href')};await nojs.close()
if(report.errors.length||report.rapid.visible!==1||report.rapid.accessible!==1||report.archive!==0||report.stars!==5||!report.nojs.firstVisible||report.nojs.controls||report.zoom.sectionOverflow)report.failures.push('Behavior regression')
await writeFile(`${out}/report.json`,JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));await browser.close();if(report.failures.length)process.exitCode=1
