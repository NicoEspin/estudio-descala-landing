'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
const links = [{ href: '#proyectos', label: 'Exploraciones' }, { href: '#recorrido', label: 'El proceso' }, { href: '#estudio', label: 'El estudio' }]
export function Wordmark() { return <span className="wordmark-name" translate="no">descala<span className="wordmark-period">.</span></span> }
export function SiteHeader({ onProjectPage = false }: { onProjectPage?: boolean }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [chapter, setChapter] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const first = useRef<HTMLAnchorElement>(null)
  const prefix = onProjectPage ? '/' : ''
  useEffect(() => {
    if (onProjectPage) return
    const sections = Array.from(document.querySelectorAll<HTMLElement>('.hero,#mirada,#proyectos,#recorrido,#estudio,#servicios,#preguntas,#contacto'))
    const observer = new IntersectionObserver(entries=>{
      const visible=entries.filter(entry=>entry.isIntersecting)
      if(visible.length)setChapter('#'+visible[0].target.id)
    },{rootMargin:'-15% 0px -55% 0px',threshold:0})
    sections.forEach(section=>observer.observe(section))
    return ()=>observer.disconnect()
  },[onProjectPage])
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting), { threshold: 0 })
    const sentinel = document.getElementById('page-top')
    if (sentinel) observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!open) return
    const panel = dialog.current
    if (!panel) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panel.showModal()
    first.current?.focus({ preventScroll: true })
    const desktop = matchMedia('(min-width:701px)')
    const resize = () => { if (desktop.matches) setOpen(false) }
    desktop.addEventListener('change', resize)
    return () => {
      desktop.removeEventListener('change', resize)
      if (panel.open) panel.close()
      document.body.style.overflow = previousOverflow
      if (toggle.current?.offsetParent) toggle.current.focus({ preventScroll: true })
      else document.querySelector<HTMLElement>('.site-header .wordmark')?.focus({ preventScroll: true })
    }
  }, [open])
  const close = () => setOpen(false)
  function navigate(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    close()
    if (!onProjectPage && href.startsWith('#')) {
      event.preventDefault()
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const target = document.querySelector<HTMLElement>(href)
        history.replaceState(null, '', href)
        target?.focus({ preventScroll: true })
        target?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
      }))
    }
  }
  return <>
    <a className="skip-link" href={onProjectPage ? '#contenido' : '#inicio'}>Saltar al contenido</a>
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <Link className="wordmark" href={onProjectPage ? '/' : '#inicio'} aria-label="Descala. Estudio de arquitectura, inicio"><Wordmark /><span className="wordmark-sub">Estudio de arquitectura</span></Link>
      <nav className="desktop-nav" aria-label="Navegación principal">{links.map(link => <a className="underlined" href={`${prefix}${link.href}`} key={link.href} aria-current={chapter===link.href?'location':undefined}>{link.label}</a>)}</nav>
      <div className="header-actions"><a className="header-contact underlined" href={`${prefix}#contacto`}>Conversemos <span aria-hidden="true">↗</span></a><button ref={toggle} className="menu-toggle" type="button" aria-haspopup="dialog" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(true)}>Menú <span className="menu-glyph" aria-hidden="true"><i /><i /></span></button></div>
    </header>
    <dialog ref={dialog} id="mobile-navigation" className="menu-dialog" onKeyDown={event=>{if(event.key!=='Tab')return;const elements=Array.from(event.currentTarget.querySelectorAll<HTMLElement>('a[href],button:not([disabled])'));if(!elements.length)return;event.preventDefault();const current=elements.indexOf(document.activeElement as HTMLElement);const next=(current+(event.shiftKey?-1:1)+elements.length)%elements.length;elements[next].focus()}} onCancel={event => { event.preventDefault(); close() }} onClick={event => { if (event.target === event.currentTarget) close() }} aria-label="Navegación del sitio">
      <div className="menu-dialog-top"><span className="wordmark"><Wordmark /></span><button type="button" className="menu-close" onClick={close}>Cerrar <span aria-hidden="true">×</span></button></div>
      <p className="menu-location"><span>Villa Carlos Paz<br />Córdoba, Argentina</span><small>Una abertura<br />en el paisaje.</small></p>
      <nav aria-label="Navegación móvil">{[...links, {href:'#servicios',label:'Servicios'}, {href:'#contacto',label:'Tu próxima idea'}].map((link,index) => <a key={link.href} ref={index === 0 ? first : undefined} href={`${prefix}${link.href}`} aria-current={chapter===link.href?'location':undefined} onClick={event=>navigate(event,link.href)}><span>{link.label}</span><span aria-hidden="true">↗</span></a>)}</nav>
      <p className="menu-note">De la idea al espacio.<br /><small>Propuesta conceptual de Synttek</small></p>
    </dialog>
    <noscript><nav className="no-script-nav" aria-label="Navegación sin JavaScript">{links.map(link=><a href={`${prefix}${link.href}`} key={link.href}>{link.label}</a>)}<a href={`${prefix}#contacto`}>Contacto</a></nav></noscript>
  </>
}


