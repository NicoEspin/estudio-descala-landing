import {chromium} from '@playwright/test'
import {mkdir,writeFile} from 'node:fs/promises'
import path from 'node:path'
const label=process.argv[2]||'review',base=process.argv[3]||'http://127.0.0.1:3000'
const out=`docs/evidence/v2/${label}`
await mkdir(out,{recursive:true})
const browser=await chromium.launch({headless:true,executablePath:path.join(process.env.LOCALAPPDATA,'ms-playwright/chromium-1255/chrome-win64/chrome.exe')})
const errors=[],dimensions=[]
const page=await browser.newPage()
page.on('pageerror',error=>errors.push(error.message))
for(const width of [320,360,390,430,700,768,900,1024,1440,1920]) {
 await page.setViewportSize({width,height:width<=700?844:900})
 await page.goto(base,{waitUntil:'networkidle'})
 await page.evaluate(()=>document.fonts.ready)
 await page.waitForTimeout(1050)
 dimensions.push(await page.evaluate(()=>({width:innerWidth,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,outliers:[...document.querySelectorAll('main *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>document.documentElement.clientWidth+1}).slice(0,12).map(e=>({tag:e.tagName,cls:e.getAttribute('class'),right:Math.round(e.getBoundingClientRect().right)}))})))
 if(width===390||width===1440){
  await page.screenshot({path:`${out}/${width}-hero.jpg`,type:'jpeg',quality:85})
  for(const id of ['mirada','proyectos','servicios','recorrido','estudio','preguntas','contacto']){
   await page.locator(`#${id}`).scrollIntoViewIfNeeded();await page.evaluate(id=>document.getElementById(id).scrollIntoView({block:'start',behavior:'instant'}),id);await page.waitForTimeout(700)
   await page.screenshot({path:`${out}/${width}-${id}.jpg`,type:'jpeg',quality:85})
  }
  await page.screenshot({path:`${out}/${width}-full.jpg`,type:'jpeg',quality:80,fullPage:true})
 }
}
await writeFile(`${out}/dimensions.json`,JSON.stringify(dimensions,null,2));await writeFile(`${out}/errors.json`,JSON.stringify(errors,null,2))
console.log(JSON.stringify({dimensions:dimensions.map(({width,clientWidth,scrollWidth})=>({width,clientWidth,scrollWidth})),errors},null,2))
await browser.close()
