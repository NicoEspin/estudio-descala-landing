'use client'
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion } from '@/lib/motion'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function GalleryMotion({children}:{children:React.ReactNode}) {
  const root=useRef<HTMLDivElement>(null)
  useGSAP((context,contextSafe)=>{
    const node=root.current!
    const mm=gsap.matchMedia()
    let alive=true
    let flipModule:Promise<typeof import('gsap/Flip')>|undefined
    const revisions=new WeakMap<HTMLElement,number>()
    const running=new Map<HTMLElement,gsap.core.Animation>()
    const buttons=Array.from(node.querySelectorAll<HTMLButtonElement>('[data-gallery-toggle]'))
    buttons.forEach(button=>{button.hidden=false})
    const animate=contextSafe!((article:HTMLElement,state:ReturnType<typeof import('gsap/Flip')['Flip']['getState']>,Flip:typeof import('gsap/Flip')['Flip'])=>{
      running.set(article,Flip.from(state,{duration:motion.gallery.reframe,ease:motion.ease,absolute:false,scale:true,onComplete:()=>{running.delete(article);ScrollTrigger.refresh(true)}}))
    })
    const click=async(event:Event)=>{
      const button=(event.target as Element).closest<HTMLButtonElement>('[data-gallery-toggle]')
      if(!button)return
      const article=button.closest<HTMLElement>('.gallery-project')!
      const expanded=button.getAttribute('aria-pressed')!=='true'
      const revision=(revisions.get(article)||0)+1
      revisions.set(article,revision)
      button.setAttribute('aria-pressed',String(expanded))
      button.firstChild!.textContent=expanded?'Volver al conjunto ':'Ver de cerca '
      if(matchMedia('(prefers-reduced-motion:reduce)').matches){article.classList.toggle('is-detail',expanded);return}
      flipModule??=import('gsap/Flip')
      try{
        const {Flip}=await flipModule
        if(!alive||revisions.get(article)!==revision)return
        gsap.registerPlugin(Flip)
        running.get(article)?.progress(1).kill()
        if(matchMedia('(prefers-reduced-motion:reduce)').matches){article.classList.toggle('is-detail',expanded);return}
        const state=Flip.getState(article.querySelectorAll('.gallery-fit,.project-caption'))
        article.classList.toggle('is-detail',expanded)
        animate(article,state,Flip)
      }catch{if(alive&&revisions.get(article)===revision)article.classList.toggle('is-detail',expanded)}
    }
    node.addEventListener('click',click)
    const reduce=matchMedia('(prefers-reduced-motion:reduce)')
    const stop=()=>{if(reduce.matches){running.forEach(tween=>tween.progress(1).kill());running.clear()}}
    reduce.addEventListener('change',stop)
    const resize=()=>{running.forEach(tween=>tween.progress(1).kill());running.clear()}
    window.addEventListener('resize',resize,{passive:true})
    mm.add('(min-width:1024px) and (pointer:fine) and (prefers-reduced-motion:no-preference)',()=>{
      node.querySelectorAll<HTMLElement>('.gallery-project').forEach((article,i)=>{
        // Layout belongs to Flip; masks and depth use their own descendants.
        const reveal=article.querySelector('.gallery-reveal')
        const detail=article.querySelector('.gallery-detail-motion')
        const image=article.querySelector('.gallery-primary .media-parallax')
        const scene=gsap.timeline({scrollTrigger:{trigger:article,start:'top 92%',end:'bottom 25%',scrub:.35,invalidateOnRefresh:true}})
        scene.fromTo(reveal,{clipPath:i===1?'inset(12% 0% 0% 0%)':i===2?'inset(0% 14% 0% 0%)':'inset(0% 0% 0% 12%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:.55,ease:motion.settle},0)
        .fromTo(image,{scale:i===1?1.14:1.09,yPercent:-3},{scale:1.01,yPercent:3,duration:1,ease:'none'},0)
        .fromTo(detail,{y:i===1?-70:95,x:i===2?28:0},{y:i===1?35:-20,x:0,duration:.85,ease:motion.structural},.15)
      })
    })
    return ()=>{alive=false;mm.revert();running.forEach(tween=>tween.kill());node.removeEventListener('click',click);reduce.removeEventListener('change',stop);window.removeEventListener('resize',resize);buttons.forEach(button=>{button.hidden=true;button.setAttribute('aria-pressed','false')});node.querySelectorAll('.is-detail').forEach(el=>el.classList.remove('is-detail'))}
  },{scope:root})
  return <div ref={root}>{children}</div>
}

