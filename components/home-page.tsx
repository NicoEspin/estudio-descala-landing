import { SiteHeader } from '@/components/site-header'
import { Media, MediaNote } from '@/components/media'
import { SelectedWorks } from '@/components/selected-works'
import { Services } from '@/components/services'
import { Testimonials } from '@/components/testimonials'
import { ArchitecturalJourney } from '@/components/architectural-journey'
import { Contact } from '@/components/contact'
import { FAQ, SiteFooter } from '@/components/site-footer'
import { HeroScene, EditorialMotion } from '@/components/motion/editorial-motion'
import { ContextLink } from '@/components/context-link'

export function HomePage() {
  return <>
    <div id="page-top" aria-hidden="true" />
    <SiteHeader />
    <main id="inicio" tabIndex={-1}>
      <HeroScene>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy"><p className="hero-location">Arquitectura en Villa Carlos Paz, Córdoba</p><h1 id="hero-title"><span className="title-mask"><span data-hero-line>De la idea</span></span><span className="title-mask"><span data-hero-line>al espacio.</span></span></h1></div>
          <figure className="hero-photo" data-motion="hero-media"><Media asset="pavilion" priority sizes="(max-width: 359px) 84vw, (max-width: 700px) 79vw, 70vw" ratio="auto" className="hero-media" /><MediaNote>Casa entre sierras · visualización conceptual</MediaNote></figure>
          <div className="hero-bottom"><p>Una forma de mirar el lugar.<br />Otra forma de habitarlo.</p><ContextLink context="Una primera idea" className="text-link magnetic">Contanos tu idea <span aria-hidden="true">↗</span></ContextLink></div>
          <a className="scroll-cue" href="#mirada"><span>Una mirada al paisaje</span><span aria-hidden="true">↓</span></a>
          <svg className="hero-architectural-line" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true"><path data-architectural-line d="M58 138H350V82H480V45H790V22H1382" /></svg>
        </section>
        <section className="manifesto section-pad" id="mirada" tabIndex={-1} aria-labelledby="manifesto-title">
          <div className="section-meta"><span>Nuestra mirada</span><span>El paisaje como punto de partida</span></div>
          <div className="manifesto-layout"><div className="manifesto-copy"><h2 id="manifesto-title">El primer plano<br />es el lugar.</h2><p>La pendiente. La orientación. Una sombra que cambia. Pensar una casa en las sierras empieza por aprender a mirar lo que ya está.</p><p>La propuesta para Descala nace de esa relación: escuchar a quienes van a habitar un espacio y encontrar su medida en el paisaje.</p></div><figure className="manifesto-figure"><Media asset="material" ratio="4 / 5" sizes="(max-width: 700px) 70vw, 32vw" /><MediaNote>Piedra, madera y luz. Estudio conceptual de materialidad.</MediaNote></figure></div>
        </section>
      </HeroScene>
      <EditorialMotion>
        <SelectedWorks />
        <Services />
      </EditorialMotion>
      <ArchitecturalJourney />
      <EditorialMotion>
        <section className="studio section-pad" id="estudio" tabIndex={-1} aria-labelledby="studio-title">
          <div className="section-meta"><span>Estudio Descala</span><span>Villa Carlos Paz, Córdoba</span></div>
          <div className="studio-layout"><figure className="studio-figure"><Media asset="worktable" ratio="1.15 / 1" sizes="(max-width: 700px) 100vw, 52vw" parallax={4} /><MediaNote>Mesa de investigación conceptual. No muestra el estudio real.</MediaNote><p className="studio-inquiry">¿Dónde te sentarías a mirar?<span>¿Qué luz querés al despertar?</span></p></figure><div className="studio-copy"><h2 id="studio-title">La arquitectura<br />también es<br />una conversación.</h2><p>Una casa empieza mucho antes de elegir sus materiales: en los hábitos, en lo que se comparte y en los momentos que necesitan su propio lugar.</p><p>Esta propuesta imagina ese diálogo para Descala. La mesa reúne croquis, muestras y una maqueta: herramientas para poner una idea en común, discutirla y volver a mirarla.</p><a className="text-link" href="https://www.instagram.com/estudio_descala/" target="_blank" rel="noreferrer">Conocé al estudio en Instagram <span aria-hidden="true">↗</span></a><p className="content-disclosure">Presentación conceptual: el equipo, su trayectoria y el alcance de trabajo se completarán con información autorizada por Descala.</p></div></div>
        </section>
        <Testimonials />
        <FAQ />
        <Contact />
        <SiteFooter />
      </EditorialMotion>
    </main>
  </>
}


