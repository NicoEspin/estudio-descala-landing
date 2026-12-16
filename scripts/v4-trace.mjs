import {chromium} from '@playwright/test'
import path from 'node:path'
import {mkdir,writeFile} from 'node:fs/promises'
const out=process.env.TRACE_OUT||'evidence/v4/performance';await mkdir(out,{recursive:true})
const b=await chromium.launch({headless:true,executablePath:path.join(process.env.LOCALAPPDATA,'ms-playwright/chromium-1255/chrome-win64/chrome.exe')})
try{
 const p=await b.newPage({viewport:{width:1440,height:900}});await p.goto('http://localhost:3004',{waitUntil:'networkidle'})
 await p.locator('#recorrido').evaluate(el=>el.scrollIntoView({behavior:'instant'}));await p.waitForTimeout(600)
 const positions=await p.locator('[data-journey-step]').evaluateAll(els=>els.map(el=>el.getBoundingClientRect().top+scrollY-110))
 await p.evaluate(()=>{window.__trace={frames:[],tasks:[],record:true,last:performance.now()};new PerformanceObserver(list=>window.__trace.tasks.push(...list.getEntries().map(e=>({time:e.startTime,duration:e.duration})))).observe({type:'longtask',buffered:false});function sample(t){const s=window.__trace;if(!s.record)return;s.frames.push(t-s.last);s.last=t;requestAnimationFrame(sample)}requestAnimationFrame(sample)})
 const client=await p.context().newCDPSession(p);await client.send('Tracing.start',{categories:'devtools.timeline',transferMode:'ReturnAsStream'})
 for(let i=0;i<=60;i++){await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),positions[0]+(positions.at(-1)-positions[0])*i/60);await p.waitForTimeout(65)}
 for(let i=60;i>=0;i-=2){await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),positions[0]+(positions.at(-1)-positions[0])*i/60);await p.waitForTimeout(45)}
 const measures=await p.evaluate(()=>{const s=window.__trace;s.record=false;const a=s.frames.slice(3).sort((a,b)=>a-b);return{count:a.length,p50:a[Math.floor(a.length*.5)],p95:a[Math.floor(a.length*.95)],over50:a.filter(x=>x>50).length,longTasks:s.tasks}})
 const complete=new Promise(resolve=>client.once('Tracing.tracingComplete',resolve));await client.send('Tracing.end');const {stream}=await complete;let data='';for(;;){const chunk=await client.send('IO.read',{handle:stream});data+=chunk.data;if(chunk.eof)break}await client.send('IO.close',{handle:stream});await writeFile(out+'/journey-trace.json',data)
 const trace=JSON.parse(data),cost={};for(const kind of ['Paint','Layout','UpdateLayoutTree']){const events=trace.traceEvents.filter(e=>e.name===kind&&e.dur);cost[kind]={count:events.length,totalMs:events.reduce((n,e)=>n+e.dur/1000,0),maxMs:Math.max(0,...events.map(e=>e.dur/1000))}}
 await writeFile(out+'/scroll-cost.json',JSON.stringify({date:new Date().toISOString(),conditions:'Chromium headless, desktop 1440×900, no CPU throttle; forward 60 steps/65ms and reverse 30 steps/45ms. Laboratory intervals, not physical-display FPS.',...measures,cost},null,2));console.log({measures,cost})
}finally{await b.close()}

