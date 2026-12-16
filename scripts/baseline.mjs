import { chromium } from '@playwright/test'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
const out = 'docs/evidence/v2/baseline'
await mkdir(out, { recursive: true })
const browser = await chromium.launch({ executablePath: path.join(process.env.LOCALAPPDATA, 'ms-playwright/chromium-1255/chrome-win64/chrome.exe'), headless: true })
const page = await browser.newPage()
const sizes = []
for (const width of [320, 390, 768, 1440]) {
  await page.setViewportSize({width, height: width < 700 ? 844 : 900})
  await page.goto('http://127.0.0.1:3001/', {waitUntil:'networkidle'})
  await page.screenshot({path:`${out}/home-${width}.jpg`,fullPage:true,type:'jpeg',quality:80})
  sizes.push(await page.evaluate(()=>({width:innerWidth,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,images:[...document.images].map(i=>({src:i.currentSrc,width:i.naturalWidth,height:i.naturalHeight}))})))
}
await writeFile(`${out}/dimensions.json`,JSON.stringify(sizes,null,2))
console.log(sizes.map(({width,clientWidth,scrollWidth})=>({width,clientWidth,scrollWidth})))
await browser.close()
