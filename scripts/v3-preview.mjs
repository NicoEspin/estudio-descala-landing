import {chromium} from '@playwright/test'
import path from 'node:path'
import {mkdir} from 'node:fs/promises'
const out='evidence/v3/iteration-1';await mkdir(out,{recursive:true})
const b=await chromium.launch({headless:true,executablePath:path.join(process.env.LOCALAPPDATA,'ms-playwright/chromium-1255/chrome-win64/chrome.exe')})
for(const width of [1440,390]){const p=await b.newPage({viewport:{width,height:900}});await p.goto('http://127.0.0.1:3003',{waitUntil:'networkidle'});await p.waitForTimeout(1800);await p.screenshot({path:`${out}/${width}-hero.jpg`});for(const id of ['mirada','proyectos','recorrido','contacto']){await p.locator('#'+id).evaluate(el=>el.scrollIntoView({behavior:'instant'}));await p.waitForTimeout(800);await p.screenshot({path:`${out}/${width}-${id}.jpg`})}await p.close()}await b.close()
