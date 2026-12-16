import { projects } from '@/content/site-content'
import { Media, MediaNote } from '@/components/media'
import { ContextLink } from '@/components/context-link'
import { ProjectDiagram } from '@/components/project-diagram'
import { GalleryMotion } from '@/components/motion/gallery-motion'

export function SelectedWorks() {
  return <GalleryMotion><section className="works section-pad" id="proyectos" tabIndex={-1} aria-labelledby="works-title">
    <div className="section-meta"><span>Exploraciones seleccionadas</span><span>Material conceptual · no son obras del estudio</span></div>
    <div className="works-intro"><h2 id="works-title">Abrir el espacio.</h2><p>Tres preguntas sobre arquitectura, luz y territorio. Acercate a cada una.</p></div>
    <div className="project-track living-gallery" data-motion="project-track">
      {projects.map((project,index)=><article className={`project gallery-project gallery-project-${index}`} key={project.slug}>
        <div className="gallery-scroll"><div className="gallery-composition">
          <div className="gallery-fit gallery-primary"><div className="gallery-reveal"><a className="project-image-link" href={`/proyectos/${project.slug}`} aria-label={`Explorar ${project.name}, proyecto conceptual`}><Media asset={project.asset} sizes="(max-width: 700px) 90vw, 75vw" ratio={index===1?'4 / 5':'1.6 / 1'} transitionName={`project-${project.slug}`} /><span className="project-open" aria-hidden="true">↗</span></a></div></div>
          <figure className="gallery-fit gallery-detail" id={`detalle-${project.slug}`}>
            <div className="gallery-detail-motion">{index===0?<Media asset="interior" sizes="(max-width: 700px) 75vw, 38vw" ratio="4 / 5" />:<ProjectDiagram variant={index===1?'light':'horizon'}/>}</div>
            <MediaNote>{index===0?'Otra escala del mismo pabellón. Interior conceptual.':index===1?'La luz ordena el recorrido. Sección conceptual, sin escala.':'Planos que construyen sombra. Diagrama conceptual, sin escala.'}</MediaNote>
          </figure>
        </div></div>
        <div className="project-caption"><div><span className="project-type">{project.category}</span><h3><a href={`/proyectos/${project.slug}`}>{project.name}</a></h3></div><p className="gallery-question">{project.question}</p><button hidden className="gallery-toggle text-link" type="button" data-gallery-toggle aria-pressed="false" aria-controls={`detalle-${project.slug}`}>Ver de cerca <span aria-hidden="true">↗</span></button></div>
      </article>)}
    </div>
    <div className="works-end"><p>¿Qué lugar tenés en mente?</p><ContextLink context="Una idea después de recorrer las exploraciones">Hablemos de tu proyecto <span aria-hidden="true">↗</span></ContextLink></div>
  </section></GalleryMotion>
}

