import {chromium} from '@playwright/test'
import {writeFile} from 'node:fs/promises'
import path from 'node:path'
const b=await chromium.launch({headless:true,executablePath:path.join(process.env.LOCALAPPDATA,'ms-playwright/chromium-1255/chrome-win64/chrome.exe')})
const results=[]
try{const p=await b.newPage();await p.goto('http://localhost:3004',{waitUntil:'networkidle'});for(const width of [320,360,390,430,600,604,700]){
 await p.setViewportSize({width,height:900});await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await p.waitForTimeout(400)
 const rect=await p.evaluate(()=>{const first=document.querySelector('.title-mask'),photo=document.querySelector('.hero-photo');return{width:innerWidth,client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,titleEnd:first.getBoundingClientRect().bottom,photoTop:photo.getBoundingClientRect().top}})
 results.push({...rect,pass:rect.scroll<=rect.client&&rect.photoTop>=rect.titleEnd})
 await p.screenshot({path:`evidence/v4/verification/hero-final-${width}.jpg`})
}await p.setViewportSize({width:1440,height:900});await p.waitForTimeout(400);results.push({name:'caption starts at left',pass:await p.locator('.hero-photo .media-note').evaluate(el=>{const range=document.createRange();range.selectNodeContents(el);return Math.abs(range.getBoundingClientRect().left-el.getBoundingClientRect().left)<2})})}finally{await b.close()}
await writeFile('evidence/v4/verification/layout-final.json',JSON.stringify(results,null,2));console.log(results);if(results.some(r=>!r.pass))process.exitCode=1
