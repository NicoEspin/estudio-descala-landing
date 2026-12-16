import suppliedReviews from './testimonials.json'
import { siteConfig } from '@/config/site'

// Text supplied by the user on 16/12/2026. Keep spelling and attribution intact.
// This is an editorial selection, not the total review count of the Google listing.
export const reviewSource = {
  url: siteConfig.googleMaps,
  rating: 5,
  scale: 5,
} as const

const highlights: Record<string, string> = {
  'Maria Pia Casale': 'Solo agradecerles tanta paciencia en el proceso de la construcción de mi casa!',
  'Franco Gieco': 'Siempre estuvieron atentos a cada detalle, entendieron perfectamente lo que buscaba y el resultado superó mis expectativas.',
  'Omar Avila': 'Pudieron diseñar la casa que habíamos soñado con mi esposa',
  'Marcelo Pavolosky': 'Hicimos una refacción completa con el estudio y desde el primer momento nos sentimos muy acompañados.',
  'Gabriel Lopez': 'Quiero agradecer a los arquitectos por todo el trabajo y la dedicación que le pusieron al diseño de la casa.',
  'Martin Kedikian': 'Alan siempre está predispuesto a escuchar, asesorar y encontrar la mejor solución para cada proyecto.',
}
const firstVoices = ['Maria Pia Casale', 'Franco Gieco', 'Omar Avila', 'Marcelo Pavolosky']
export const testimonials = [...suppliedReviews].sort((a, b) => {
  const rank = (name: string) => firstVoices.includes(name) ? firstVoices.indexOf(name) : firstVoices.length
  return rank(a.author) - rank(b.author)
}).map(review => ({
  ...review,
  quote: highlights[review.author] || review.text,
  excerpt: Boolean(highlights[review.author]) || review.fragment,
}))
