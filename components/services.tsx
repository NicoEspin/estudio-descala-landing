'use client'
import { useState } from 'react'
import { services } from '@/content/site-content'
import { Media } from '@/components/media'
import { ContextLink } from '@/components/context-link'
import type { AssetName } from '@/content/assets'
const pictures:AssetName[]=['worktable','material','patio','horizonte']
export function Services() {
  const [active,setActive]=useState(0)
  return <section className="services section-pad" id="servicios" tabIndex={-1} aria-labelledby="services-title">
    <div className="section-meta"><span>Del proyecto a sus posibilidades</span><span>Servicios propuestos · alcance a confirmar</span></div>
    <div className="services-heading"><h2 id="services-title">Cada decisión<br />cuenta.</h2><p>Escuchar, proyectar, acompañar.<br />Una mirada integral para cada momento.</p></div>
    <div className="services-layout"><div className="service-visual" aria-hidden="true"><div key={active} className="service-image"><Media asset={pictures[active]} ratio="1.2 / 1" sizes="(max-width: 700px) 100vw, 36vw" /></div><span>Estudio visual conceptual</span></div><div className="service-list accordion">{services.map((service,index)=><details className="service-item" name="descala-services" key={service.number} open={active===index} onToggle={event=>{if(event.currentTarget.open)setActive(index)}}><summary><span className="service-number">{service.number}</span><h3>{service.title}</h3><span className="accordion-icon" aria-hidden="true" /></summary><div className="accordion-content"><p>{service.description}</p><ContextLink context={service.title}>Consultar por este servicio <span aria-hidden="true">↗</span></ContextLink></div></details>)}</div></div>
    <div className="service-to-journey"><p>Una idea no se transforma sola.</p><a href="#recorrido" className="text-link">Mirá cómo toma forma <span aria-hidden="true">↓</span></a></div>
  </section>
}
