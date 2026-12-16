'use client'
import { useEffect, useRef, useState } from 'react'
export function Contact() {
  const [context,setContext]=useState('')
  const [message,setMessage]=useState('')
  const form=useRef<HTMLFormElement>(null)
  const preview=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const read=()=>setContext(new URLSearchParams(location.search).get('interes')||'')
    const handle=(event:Event)=>setContext((event as CustomEvent<string>).detail)
    read();window.addEventListener('descala:contact',handle);window.addEventListener('popstate',read)
    return ()=>{window.removeEventListener('descala:contact',handle);window.removeEventListener('popstate',read)}
  },[])
  function prepare() {
    const data=new FormData(form.current!)
    const kind=String(data.get('projectType')||'una primera idea')
    const place=String(data.get('location')||'').trim()
    const idea=String(data.get('idea')||'').trim()
    setMessage(`Hola, Estudio Descala. Me gustaría conversar sobre ${kind.toLowerCase()}${place?` en ${place}`:''}.${context?` Me interesó: ${context}.`:''}${idea?` Mi idea: ${idea}.`:''} ¿Cómo podríamos empezar?`)
    requestAnimationFrame(()=>preview.current?.focus({preventScroll:true}))
  }
  return <section className="contact section-pad" id="contacto" tabIndex={-1} aria-labelledby="contact-title"><div className="section-meta"><span>Tu próxima idea</span><span>Villa Carlos Paz, Córdoba</span></div><svg className="contact-architecture" viewBox="0 0 1300 140" fill="none" aria-hidden="true"><path d="M0 0V82H350L460 35L1200 82V100L460 55L350 100H1300M460 55V140M1180 100V140" /></svg><h2 id="contact-title"><span>El próximo espacio</span><span>empieza con vos.</span></h2><div className="contact-grid"><div className="contact-intro"><p>Un terreno. Un espacio por transformar.<br />Una idea que todavía busca su forma.</p><p>El primer paso es conversar.</p><button type="button" className="round-cta magnetic" onClick={prepare}><span>Preparar una consulta breve</span><span aria-hidden="true">↗</span></button></div><div className="contact-panel"><p className="contact-demo-label">Estás recorriendo una propuesta conceptual.</p><p className="contact-demo-copy">Podés preparar tu mensaje para explorar la experiencia. En esta presentación no se envían consultas.</p>{context?<div className="contact-context"><span>Tu punto de partida</span><p>{context}</p><button type="button" onClick={()=>{setContext('');history.replaceState(null,'','#contacto')}} aria-label="Quitar el contexto de la consulta">×</button></div>:null}<form ref={form} className="contact-form" onSubmit={event=>{event.preventDefault();prepare()}}><label htmlFor="project-type">¿Qué tenés en mente?</label><select id="project-type" name="projectType" defaultValue="Una vivienda"><option>Una vivienda</option><option>Una remodelación</option><option>Un desarrollo inmobiliario</option><option>Una primera idea</option></select><label htmlFor="project-location">¿En qué localidad? <span>Opcional</span></label><input id="project-location" name="location" maxLength={100} autoComplete="address-level2" placeholder="Por ejemplo, Villa Carlos Paz…" /><label htmlFor="project-idea">Contanos un poco más <span>Opcional</span></label><textarea id="project-idea" name="idea" rows={3} maxLength={500} autoComplete="off" placeholder="Un lugar, una necesidad, una forma de vivir…" /><button className="contact-submit" type="submit">Ver mi mensaje <span aria-hidden="true">↗</span></button></form>{message?<div ref={preview} className="message-preview" tabIndex={-1} role="status"><span>Vista previa · no enviado</span><p>{message}</p></div>:null}<div className="contact-direct"><p>También podés conocer al estudio.</p><a className="text-link" href="https://www.instagram.com/estudio_descala/" target="_blank" rel="noreferrer">Ver Instagram de Descala <span aria-hidden="true">↗</span></a></div></div></div></section>
}


