'use client'
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion } from '@/lib/motion'
gsap.registerPlugin(useGSAP, ScrollTrigger)
function ready(root:HTMLElement){let active=true;const refresh=()=>{if(active)ScrollTrigger.refresh(true)};void document.fonts.ready.then(refresh);const imgs=Array.from(root.querySelectorAll('img'));imgs.forEach(i=>i.addEventListener('load',refresh,{once:true}));return ()=>{active=false;imgs.forEach(i=>i.removeEventListener('load',refresh))}}
export function HeroScene({children}:{children:React.ReactNode}){
 const root=useRef<HTMLDivElement>(null)
 useGSAP(()=>{const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion:no-preference)',()=>{
 const mobile=matchMedia('(max-width:700px)').matches;const q=gsap.utils.selector(root),intro=gsap.timeline({defaults:{ease:motion.ease}})
 intro.from(q('[data-hero-line]'),{yPercent:110,duration:mobile?motion.hero.mobileText:motion.hero.text,stagger:motion.stagger},.05)
 // The photograph is visible from first paint; opening never gates the LCP.
 if(!mobile)intro.from(q('.hero-media img'),{scale:1.04,duration:motion.hero.scale},0)
 const line=root.current!.querySelector<SVGPathElement>('[data-architectural-line]')
 if(line){const n=line.getTotalLength();intro.fromTo(line,{strokeDasharray:n,strokeDashoffset:n},{strokeDashoffset:0,duration:1.4},.45)}
 const stop=()=>{intro.progress(1)};window.addEventListener('wheel',stop,{once:true,passive:true});window.addEventListener('touchstart',stop,{once:true,passive:true})
 const desktop=gsap.matchMedia();desktop.add('(min-width:1024px) and (pointer:fine)',()=>{
 const scene=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{id:'descala-opening',trigger:q('.hero')[0],start:'top top',endTrigger:q('.manifesto')[0],end:'top 25%',scrub:motion.scrub,invalidateOnRefresh:true}})
 scene.to(q('.hero-photo'),{x:()=>-innerWidth*.02,y:24,scale:1.02,duration:.28},0)
 .to(q('.hero-photo'),{x:()=>-innerWidth*.04,y:110,scale:1.055,duration:.72,ease:motion.structural},.28)
 .to(q('.title-mask:first-child'),{x:()=>-Math.min(innerWidth*.018,30),y:-24,duration:.55},0)
 .to(q('.title-mask:last-child'),{y:26,duration:.7},.12)
 .from(q('.manifesto-figure'),{y:100,duration:.65,ease:motion.settle},.35)
 .to(q('.hero-architectural-line'),{y:65,scaleX:.94,transformOrigin:'100% 0',duration:1},0)
 })
 return ()=>{desktop.revert();window.removeEventListener('wheel',stop);window.removeEventListener('touchstart',stop)}
 });const dispose=ready(root.current!);return ()=>{dispose();mm.revert()}},{scope:root})
 return <div ref={root} className="hero-scene">{children}</div>
}
export function EditorialMotion({children}:{children:React.ReactNode}){
 const root=useRef<HTMLDivElement>(null)
 useGSAP(()=>{const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion:no-preference)',()=>{
 const closing=root.current!.querySelector<SVGPathElement>('.contact-architecture path')
 if(closing){const length=closing.getTotalLength();gsap.fromTo(closing,{strokeDasharray:length,strokeDashoffset:length},{strokeDashoffset:0,ease:'none',scrollTrigger:{id:'descala-closing',trigger:closing.closest('section'),start:'top 95%',end:'top 20%',scrub:motion.scrub}})}
 });mm.add('(min-width:1024px) and (pointer:fine) and (prefers-reduced-motion:no-preference)',()=>{
 root.current!.querySelectorAll('[data-parallax]').forEach(media=>gsap.fromTo(media.querySelector('.media-parallax'),{yPercent:-motion.parallax},{yPercent:motion.parallax,ease:'none',scrollTrigger:{trigger:media,start:'top bottom',end:'bottom top',scrub:motion.scrub}}))
 const cleanups:(()=>void)[]=[]
 root.current!.querySelectorAll<HTMLElement>('.round-cta').forEach(button=>{const x=gsap.quickTo(button,'x',{duration:.4,ease:motion.ease}),y=gsap.quickTo(button,'y',{duration:.4,ease:motion.ease});const move=(e:PointerEvent)=>{const r=button.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.08);y((e.clientY-r.top-r.height/2)*.08)};const leave=()=>{x(0);y(0)};button.addEventListener('pointermove',move);button.addEventListener('pointerleave',leave);cleanups.push(()=>{button.removeEventListener('pointermove',move);button.removeEventListener('pointerleave',leave)})});return ()=>cleanups.forEach(fn=>fn())
 });const dispose=ready(root.current!);return ()=>{dispose();mm.revert()}},{scope:root})
 return <div ref={root} className="editorial-scope">{children}</div>
}



