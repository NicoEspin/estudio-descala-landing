'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function TestimonialsMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP((_, contextSafe) => {
    const section = root.current!.querySelector<HTMLElement>('.testimonials')!
    const reader = section.querySelector<HTMLElement>('.testimonials-reader')!
    const stage = section.querySelector<HTMLElement>('.testimonials-stage')!
    const slides = Array.from(section.querySelectorAll<HTMLElement>('[data-review]'))
    const controls = section.querySelector<HTMLElement>('.testimonials-controls')!
    const count = section.querySelector<HTMLElement>('[data-review-current]')!
    const progress = section.querySelector<HTMLElement>('[data-review-progress]')!
    const announcement = section.querySelector<HTMLElement>('[data-review-announcement]')!
    const pauseButton = section.querySelector<HTMLButtonElement>('[data-review-pause]')!
    const reduced = matchMedia('(prefers-reduced-motion:reduce)')
    let current = 0
    let transition: gsap.core.Timeline | undefined
    let timer: ReturnType<typeof setTimeout> | undefined
    let paused = reduced.matches
    let visible = false
    let focused = false
    let hovered = false
    const syncPause = () => {
      pauseButton.textContent = paused ? 'Reanudar' : 'Pausar'
      pauseButton.setAttribute('aria-label', paused ? 'Reanudar pase automático' : 'Pausar pase automático')
      pauseButton.setAttribute('aria-pressed', String(paused))
    }
    const schedule = () => {
      clearTimeout(timer)
      if (!paused && visible && !focused && !hovered && !document.hidden) {
        timer = setTimeout(() => change(1, false), 7500)
      }
    }

    section.classList.add('is-ready')
    controls.hidden = false
    gsap.set(slides, { autoAlpha: 0 })
    gsap.set(slides[0], { autoAlpha: 1 })
    gsap.set(progress, { scaleX: 1 / slides.length, transformOrigin: '0% 50%' })

    const change = contextSafe!((direction: number, announce = true) => {
      const previous = slides[current]
      current = (current + direction + slides.length) % slides.length
      const next = slides[current]
      transition?.kill()
      gsap.set(slides, { autoAlpha: 0, y: 0 })
      slides.forEach((slide, index) => {
        slide.inert = index !== current
        slide.setAttribute('aria-hidden', String(index !== current))
      })
      count.textContent = String(current + 1).padStart(2, '0')
      if (announce) announcement.textContent = `${current + 1} de ${slides.length}. ${next.querySelector('blockquote')!.textContent} ${next.querySelector('.testimonial-author')!.textContent}.`
      schedule()
      if (reduced.matches) {
        gsap.set(next, { autoAlpha: 1 })
        gsap.set(progress, { scaleX: (current + 1) / slides.length })
        return
      }
      gsap.set(previous, { autoAlpha: 1 })
      transition = gsap.timeline({ defaults: { ease: 'power3.out' } })
        .to(previous, { autoAlpha: 0, y: -16 * direction, duration: .22 }, 0)
        .fromTo(next, { autoAlpha: 0, y: 22 * direction }, { autoAlpha: 1, y: 0, duration: .65 }, .12)
        .to(progress, { scaleX: (current + 1) / slides.length, duration: .7 }, 0)
    })

    slides.forEach((slide, index) => { slide.inert = index !== current })
    const click = (event: Event) => {
      if ((event.target as Element).closest('[data-review-pause]')) {
        paused = !paused
        syncPause()
        schedule()
        return
      }
      const button = (event.target as Element).closest<HTMLElement>('[data-review-direction]')
      if (button) change(Number(button.dataset.reviewDirection))
    }
    const keydown = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      event.preventDefault()
      change(event.key === 'ArrowRight' ? 1 : -1)
    }
    let pointer: { x: number; y: number; id: number } | undefined
    const pointerdown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') return
      pointer = { x: event.clientX, y: event.clientY, id: event.pointerId }
    }
    const pointerup = (event: PointerEvent) => {
      if (!pointer || pointer.id !== event.pointerId) return
      const dx = event.clientX - pointer.x, dy = event.clientY - pointer.y
      pointer = undefined
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) change(dx < 0 ? 1 : -1)
    }
    const cancel = () => { pointer = undefined }
    const finish = () => {
      if (reduced.matches) { transition?.progress(1); paused = true; syncPause() }
      schedule()
    }
    const focusin = () => { focused = true; schedule() }
    const focusout = (event: FocusEvent) => { focused = reader.contains(event.relatedTarget as Node | null); schedule() }
    const pointerenter = (event: PointerEvent) => { if (event.pointerType === 'mouse') { hovered = true; schedule() } }
    const pointerleave = () => { hovered = false; schedule() }
    const visibility = () => schedule()
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule() }, { threshold: .15 })
    observer.observe(reader)
    syncPause()
    controls.addEventListener('click', click)
    reader.addEventListener('keydown', keydown)
    reader.addEventListener('focusin', focusin)
    reader.addEventListener('focusout', focusout)
    reader.addEventListener('pointerenter', pointerenter)
    reader.addEventListener('pointerleave', pointerleave)
    document.addEventListener('visibilitychange', visibility)
    stage.addEventListener('pointerdown', pointerdown, { passive: true })
    stage.addEventListener('pointerup', pointerup, { passive: true })
    stage.addEventListener('pointercancel', cancel)
    reduced.addEventListener('change', finish)

    // Same entrance at every width and pointer type; no pin or scroll interception.
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion:no-preference)', () => {
      gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 78%', once: true }, defaults: { ease: 'power3.out' } })
        .from(section.querySelector('.rating-value'), { y: 28, opacity: .25, duration: .9 }, 0)
        .from(section.querySelectorAll('.testimonials-rating .review-stars svg'), { scale: .45, rotation: -25, opacity: 0, stagger: .08, duration: .6, transformOrigin: '50% 50%' }, .12)
        .from(section.querySelector('.testimonial-rule'), { scaleX: 0, transformOrigin: '0% 50%', duration: 1.1 }, .1)
        .from(section.querySelector('[data-review="0"] blockquote p'), { y: 18, opacity: .4, duration: .8 }, .2)
    })
    let alive = true
    void document.fonts.ready.then(() => { if (alive) ScrollTrigger.refresh(true) })
    return () => {
      alive = false
      clearTimeout(timer)
      observer.disconnect()
      mm.revert()
      transition?.kill()
      controls.removeEventListener('click', click)
      reader.removeEventListener('keydown', keydown)
      reader.removeEventListener('focusin', focusin)
      reader.removeEventListener('focusout', focusout)
      reader.removeEventListener('pointerenter', pointerenter)
      reader.removeEventListener('pointerleave', pointerleave)
      document.removeEventListener('visibilitychange', visibility)
      stage.removeEventListener('pointerdown', pointerdown)
      stage.removeEventListener('pointerup', pointerup)
      stage.removeEventListener('pointercancel', cancel)
      reduced.removeEventListener('change', finish)
      section.classList.remove('is-ready')
      controls.hidden = true
      slides.forEach((slide, index) => {
        slide.inert = false
        if (index) slide.setAttribute('aria-hidden', 'true')
        else slide.removeAttribute('aria-hidden')
      })
    }
  }, { scope: root })

  return <div ref={root}>{children}</div>
}
