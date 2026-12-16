import { reviewSource, testimonials } from '@/content/testimonials'
import { TestimonialsMotion } from '@/components/motion/testimonials-motion'

function Stars({ decorative = false }: { decorative?: boolean }) {
  return <span className="review-stars" role={decorative ? undefined : 'img'} aria-label={decorative ? undefined : '5 de 5 estrellas'} aria-hidden={decorative || undefined}>
    {Array.from({ length: 5 }, (_, i) => <svg key={i} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8l-6.2 3.3L7 14.2 2 9.3l6.9-1Z" /></svg>)}
  </span>
}

export function Testimonials() {
  return <TestimonialsMotion>
    <section className="testimonials section-pad" id="testimonios" tabIndex={-1} aria-labelledby="testimonials-title">
      <div className="section-meta"><span>Quienes confiaron en Descala</span><a href={reviewSource.url} target="_blank" rel="noreferrer">Reseñas en Google <span aria-hidden="true">↗</span></a></div>
      <div className="testimonials-heading"><h2 id="testimonials-title">La confianza<br />también se construye.</h2><p>Proyectar, decidir, acompañar.<br />La experiencia, en sus palabras.</p></div>
      <div className="testimonials-layout">
        <aside className="testimonials-rating" aria-label="Calificación del estudio: 5 de 5">
          <span className="rating-value" aria-hidden="true">5<span>,0</span></span>
          <Stars decorative />
          <p>Una forma de trabajar.<br />Muchas voces que la cuentan.</p>
          <a className="text-link" href={reviewSource.url} target="_blank" rel="noreferrer">Ver en Google <span aria-hidden="true">↗</span></a>
        </aside>
        <div className="testimonials-reader" role="region" aria-roledescription="carrusel" aria-label="Experiencias de clientes">
          <span className="testimonial-rule" aria-hidden="true" />
          <div className="testimonials-stage" id="testimonials-stage">
            {testimonials.map((review, index) => <figure className={`testimonial-slide${review.quote.length > 180 ? ' is-long' : ''}`} key={review.id} data-review={index} role="group" aria-roledescription="diapositiva" aria-label={`${index + 1} de ${testimonials.length}`} aria-hidden={index > 0 ? true : undefined}>
              <blockquote><p>{review.quote}</p></blockquote>
              <figcaption><span className="testimonial-author">{review.author}</span><Stars /></figcaption>
            </figure>)}
          </div>
          <div className="testimonials-controls" hidden>
            <span className="testimonials-count" aria-hidden="true"><span data-review-current>01</span><span> / {String(testimonials.length).padStart(2, '0')}</span></span>
            <span className="testimonials-progress" aria-hidden="true"><span data-review-progress /></span>
            <div className="testimonials-playback"><button type="button" data-review-pause aria-label="Pausar pase automático" aria-pressed="false">Pausar</button><div className="testimonials-arrows"><button type="button" data-review-direction="-1" aria-label="Reseña anterior" aria-controls="testimonials-stage"><span aria-hidden="true">←</span></button><button type="button" data-review-direction="1" aria-label="Reseña siguiente" aria-controls="testimonials-stage"><span aria-hidden="true">→</span></button></div></div>
          </div>
          <p className="sr-only" data-review-announcement aria-live="polite" aria-atomic="true" />
        </div>
      </div>
    </section>
  </TestimonialsMotion>
}
