import { chromium } from '@playwright/test'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
const out='evidence/v3/prototypes/captures';await mkdir(out,{recursive:true})
const browser=await chromium.launch({headless:true,executablePath:path.join(process.env.LOCALAPPDATA,'ms-playwright/chromium-1255/chrome-win64/chrome.exe')})
const results=[]
try{for(const name of ['hero-a','hero-b','gallery-a','gallery-b','journey-a','journey-b'])for(const width of [1440,390]){
 const context=await browser.newContext({viewport:{width,height:900},recordVideo:{dir:out,size:{width,height:900}}}),page=await context.newPage(),errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(`http://127.0.0.1:3002/lab/${name}.html`,{waitUntil:'networkidle'})
 for(const progress of [0,25,50,75,100,75,50,25,0]){await page.locator('input').evaluate((el,p)=>{el.value=p;el.dispatchEvent(new Event('input',{bubbles:true}))},progress);await page.waitForTimeout(200);await page.screenshot({path:`${out}/${name}-${width}-${progress}.jpg`})}
 if(name==='gallery-b'){await page.getByRole('button',{name:'Conjunto / detalle'}).click();await page.screenshot({path:`${out}/${name}-${width}-detail.jpg`})}
 results.push({name,width,errors,canvas:await page.locator('canvas').count(),overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),resources:await page.evaluate(()=>performance.getEntriesByType('resource').map(r=>({name:r.name,bytes:r.transferSize})))})
 const video=page.video();await context.close();await video.saveAs(`${out}/${name}-${width}.webm`)
}}finally{await browser.close()}
await writeFile(out+'/results.json',JSON.stringify(results,null,2));console.log(results.map(({resources,...r})=>r))
