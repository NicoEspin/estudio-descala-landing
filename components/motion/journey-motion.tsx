'use client'
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion } from '@/lib/motion'

gsap.registerPlugin(useGSAP,ScrollTrigger)
export function JourneyMotion({children}:{children:React.ReactNode}){
 const root=useRef<HTMLDivElement>(null)
 useGSAP(()=>{const mm=gsap.matchMedia();mm.add({desktop:'(min-width:1024px) and (min-height:740px) and (pointer:fine)',animate:'(prefers-reduced-motion:no-preference)'},(context)=>{
 if(!context.conditions?.animate)return
 const compact=!context.conditions.desktop
 const section=root.current!.querySelector<HTMLElement>('.journey')!;section.classList.add('is-enhanced');section.classList.toggle('is-compact',compact)
 const layout=section.querySelector<HTMLElement>('.journey-layout')!
 const scene=section.querySelector('.is-animated')!,layer=(name:string)=>scene.querySelector(`[data-layer="${name}"]`)
 gsap.set([layer('plan'),layer('volume'),layer('material'),layer('photo'),layer('outline')],{opacity:0});gsap.set(layer('terrain'),{opacity:.75});gsap.set(layer('topography'),{opacity:1})
 scene.querySelectorAll<SVGPathElement>('.drawing-plan path,.drawing-volume path').forEach(path=>{const n=path.getTotalLength();gsap.set(path,{strokeDasharray:n,strokeDashoffset:n})})
 const roof=scene.querySelector('[data-piece="roof"]'),walls=scene.querySelector('[data-piece="walls"]'),screens=scene.querySelector('[data-piece="screens"]')
 gsap.set(roof,{y:-155});gsap.set(walls,{y:42});gsap.set(screens,{scaleY:.6,transformOrigin:'50% 100%'})
 const surface=(name:string)=>scene.querySelector(`[data-surface="${name}"]`)
 gsap.set(surface('stone'),{x:-25,y:16,opacity:0});gsap.set(surface('ground'),{y:24,opacity:0})
 gsap.set(surface('glass'),{y:12,opacity:0});gsap.set(surface('timber'),{x:18,opacity:0})
 gsap.set(surface('roof'),{y:-38,opacity:0});gsap.set(surface('shadow'),{scaleX:.7,opacity:0,transformOrigin:'40% 50%'})
 const steps=Array.from(section.querySelectorAll<HTMLElement>('[data-journey-step]')),labels=['01 — Territorio','02 — Geometría','03 — Estructura','04 — Materia','05 — Habitar'];let index=-1
 const copies=steps.map(step=>step.querySelector<HTMLElement>('.journey-step-copy')!)
 if(compact)gsap.set(steps,{autoAlpha:0})
 const update=(progress:number)=>{const next=Math.min(4,Math.round(progress*4));if(index===next)return;index=next;section.querySelector('[data-stage-label]')!.textContent=labels[next];section.querySelectorAll('[data-journey-nav]').forEach((a,i)=>{if(i===next)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current')})
 if(compact)steps.forEach((step,i)=>{step.inert=i!==next;step.setAttribute('aria-hidden',String(i!==next))})}
 const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{id:'descala-journey',trigger:compact?layout:steps[0],start:compact?'top top':'top 110px',endTrigger:compact?layout:steps[4],end:compact?'bottom bottom':'top 110px',scrub:motion.journeyScrub,invalidateOnRefresh:true,onRefresh:self=>update(self.animation?.progress() ?? self.progress)}})
 // Text and geometry share one playhead, including reverse and rapid scrolling.
 tl.eventCallback('onUpdate',()=>update(tl.progress()))
 if(compact){
  gsap.set(steps[0],{autoAlpha:1})
  for(let i=1;i<steps.length;i++){
   const at=i-.5
   tl.to(steps[i-1],{autoAlpha:0,duration:.18},at-.09)
    .fromTo(copies[i],{y:14},{y:0,duration:.3,ease:motion.settle},at-.03)
    .to(steps[i],{autoAlpha:1,duration:.18},at)
  }
 }

 tl.to(layer('topography'),{opacity:.15,duration:.65},0).to(layer('terrain'),{opacity:.17,duration:.75},0).to(layer('plan'),{opacity:1,duration:.35},.15).to(scene.querySelectorAll('.drawing-plan path'),{strokeDashoffset:0,duration:.7,stagger:.015},.15)
 .to(layer('plan'),{opacity:0,scaleY:.35,y:65,transformOrigin:'50% 50%',duration:.6},1).to(layer('volume'),{opacity:1,duration:.45},1.15).to(scene.querySelectorAll('.drawing-volume path'),{strokeDashoffset:0,duration:.65,stagger:.01},1.2)
 .to(walls,{y:0,duration:.62,ease:motion.settle},1.68).to(screens,{scaleY:1,duration:.48,ease:motion.structural},1.88).to(roof,{y:0,duration:.78,ease:motion.structural},2.05).to(scene.querySelector('.drawing-assembly-guides'),{opacity:0,duration:.4},2.35)
 .to(layer('material'),{opacity:1,duration:.15},2.38)
 .to(surface('ground'),{y:0,opacity:1,duration:.38,ease:motion.settle},2.4)
 .to(surface('stone'),{x:0,y:0,opacity:1,duration:.48,ease:motion.structural},2.45)
 .to(surface('glass'),{y:0,opacity:1,duration:.4,ease:motion.settle},2.58)
 .to(surface('timber'),{x:0,opacity:1,duration:.4,ease:motion.structural},2.68)
 .to(surface('roof'),{y:0,opacity:1,duration:.45,ease:motion.structural},2.72)
 .to(surface('shadow'),{scaleX:1,opacity:.28,duration:.42,ease:motion.settle},2.8)
 .to(layer('volume'),{opacity:.1,duration:.45},2.65).to(layer('outline'),{opacity:.65,duration:.2},2.78)
 .to(layer('photo'),{opacity:1,duration:.6,ease:motion.structural},3.2).to(layer('terrain'),{opacity:0,duration:.6},3.2).to(layer('topography'),{opacity:0,duration:.5},3.2).to(layer('volume'),{opacity:0,duration:.5},3.35).to(layer('outline'),{opacity:0,duration:.5},3.5).to(scene.querySelector('.drawing-compass'),{opacity:0,duration:.5},3.5).to(layer('material'),{opacity:0,duration:.3},3.7)
 update(tl.progress())
 const position=(i:number)=>compact
  ? tl.scrollTrigger!.start+(tl.scrollTrigger!.end-tl.scrollTrigger!.start)*i/4
  : steps[i].getBoundingClientRect().top+scrollY-110+1
 let navigationFrame=0
 const navigate=(event:Event)=>{const a=(event.target as Element).closest<HTMLAnchorElement>('[data-journey-nav]');if(!a)return;event.preventDefault();const i=Number(a.dataset.journeyNav);history.replaceState(null,'',a.hash);if(!compact)steps[i].focus({preventScroll:true});cancelAnimationFrame(navigationFrame);navigationFrame=requestAnimationFrame(()=>window.scrollTo({top:position(i),behavior:'smooth'}))}
 const nav=section.querySelector('nav')!;nav.addEventListener('click',navigate)
 const alignHash=()=>{const step=steps.find(step=>`#${step.id}`===location.hash);if(step)window.scrollTo({top:position(steps.indexOf(step)),behavior:'instant'})}
 const anchorFrame=requestAnimationFrame(alignHash);window.addEventListener('hashchange',alignHash)
 let alive=true;const refresh=()=>{if(alive)ScrollTrigger.refresh(true)};void document.fonts.ready.then(refresh);const imgs=Array.from(scene.querySelectorAll('img'));imgs.forEach(img=>img.addEventListener('load',refresh,{once:true}))
 return ()=>{alive=false;cancelAnimationFrame(anchorFrame);cancelAnimationFrame(navigationFrame);window.removeEventListener('hashchange',alignHash);nav.removeEventListener('click',navigate);imgs.forEach(img=>img.removeEventListener('load',refresh));section.classList.remove('is-enhanced','is-compact');steps.forEach(step=>{step.inert=false;step.removeAttribute('aria-hidden')});section.querySelectorAll('[aria-current]').forEach(a=>a.removeAttribute('aria-current'))}
 });return ()=>mm.revert()},{scope:root})
 return <div ref={root}>{children}</div>
}

