import type { AssetName } from '@/content/assets'
export type Project = {
  slug: string; name: string; category: string; location: string; year: string; area: string; status: string; description: string; image: string; imageAlt: string; layout: 'wide' | 'portrait' | 'feature'; asset: AssetName; question: string; decision: string; material: string; gallery: AssetName[]; note: string;
}
export const projects: Project[] = [
  {slug:'casa-entre-sierras',name:'Casa entre sierras',category:'Vivienda / exploración conceptual',location:'Paisaje serrano de Córdoba · imaginado',year:'Conceptual',area:'Sin superficie validada',status:'Ejercicio de diseño',description:'Un pabellón horizontal que busca acompañar la pendiente, abrirse a la luz y dejar que el paisaje siga siendo protagonista. Una exploración imaginada para esta presentación; no representa una obra de Estudio Descala.',image:'/images/v2/pavilion.webp',imageAlt:'Pabellón conceptual de piedra frente a las sierras',layout:'wide',asset:'pavilion',question:'¿Cómo habitar un paisaje sin interrumpirlo?',decision:'Apoyar una cubierta ligera sobre un basamento de piedra. Reunir los espacios bajo un mismo horizonte y orientar las aperturas hacia las vistas largas.',material:'Piedra, hormigón visto y madera',gallery:['interior','material','terrain'],note:'Exterior, interior, detalle y sitio generados para el mismo ejercicio conceptual. La planta es un esquema interpretativo, sin escala ni validez constructiva.'},
  {slug:'patio-de-luz',name:'Patio de luz',category:'Espacio / exploración conceptual',location:'Córdoba · referencia imaginada',year:'Conceptual',area:'Sin superficie validada',status:'Estudio de luz',description:'Una secuencia de planos y vacíos alrededor de una escalera. El recorrido se piensa como una forma de descubrir la luz a lo largo del día.',image:'/images/v2/patio.webp',imageAlt:'Escalera conceptual de hormigón iluminada naturalmente',layout:'portrait',asset:'patio',question:'¿Puede la luz construir un recorrido?',decision:'Proponer un vacío vertical que conecte niveles, deje entrar el cielo y convierta cada cambio de dirección en una nueva relación con la materia.',material:'Hormigón, vidrio y luz natural',gallery:['patio'],note:'Imagen y geometría de estudio conceptuales. No existe ficha de una obra real asociada a esta exploración.'},
  {slug:'casa-del-horizonte',name:'Casa del horizonte',category:'Vivienda / exploración conceptual',location:'Sierras de Córdoba · imaginadas',year:'Conceptual',area:'Sin superficie validada',status:'Estudio de implantación',description:'Volúmenes que encuentran su medida entre el suelo y el horizonte. Una exploración sobre sombra, abrigo y vida al aire libre.',image:'/images/v2/horizonte.webp',imageAlt:'Vivienda conceptual entre sierras de Córdoba',layout:'feature',asset:'horizonte',question:'¿Dónde termina una casa y empieza el paisaje?',decision:'Escalonar los planos, construir lugares de sombra y prolongar la vida interior hacia patios y terrazas en contacto con la vegetación.',material:'Hormigón, piedra y vegetación nativa',gallery:['sierras','horizonte'],note:'Las vistas reúnen estudios conceptuales de una misma intención de diseño; no documentan distintos ángulos de una obra construida.'},
]

export const services = [
  {
    number: '01',
    title: 'Proyecto arquitectónico',
    description: 'Transformamos tus necesidades, ideas y las características del terreno en una propuesta arquitectónica funcional y personalizada.',
  },
  {
    number: '02',
    title: 'Dirección de obra',
    description: 'Acompañamiento técnico durante el desarrollo del proyecto, cuidando la coherencia entre lo diseñado y su ejecución.',
  },
  {
    number: '03',
    title: 'Remodelaciones',
    description: 'Nuevas posibilidades para espacios existentes, atendiendo a su historia, su uso y lo que necesitás hoy.',
  },
  {
    number: '04',
    title: 'Desarrollos inmobiliarios',
    description: 'Una mirada integral para explorar oportunidades de desarrollo con atención al contexto y a quienes lo habitan.',
  },
]

export const journey = [
  { number: '01', title: 'Escuchar', description: 'Conocemos tus ideas, necesidades y el lugar. Una buena arquitectura empieza por entender a quienes la van a habitar.', visual: 'Conversación · contexto · intención' },
  { number: '02', title: 'Proyectar', description: 'Ordenamos posibilidades y las convertimos en decisiones de espacio, luz, materialidad y uso.', visual: 'Idea · croquis · proyecto' },
  { number: '03', title: 'Dar forma', description: 'Acompañamos el paso del proyecto a la obra, con atención a cada encuentro y cada detalle.', visual: 'Documentación · obra · detalle' },
  { number: '04', title: 'Habitar', description: 'El espacio cobra sentido en la vida cotidiana. Diseñamos para las distintas maneras de vivir.', visual: 'Espacio · vida · tiempo' },
]

export const faqs = [
  { question: '¿Cómo comienzo mi proyecto de arquitectura?', answer: 'Podés escribirnos para contarnos brevemente qué tenés en mente. En una primera conversación podemos conocer tus necesidades y orientarte sobre los próximos pasos.' },
  { question: '¿Necesito tener un terreno para realizar una consulta?', answer: 'No necesariamente. Podés acercarte con una idea inicial y conversar sobre las posibilidades. La factibilidad depende de cada caso y se evalúa en conjunto.' },
  { question: '¿En qué localidades trabajan?', answer: 'El estudio está ubicado en Villa Carlos Paz, Córdoba. El alcance geográfico de cada proyecto se conversa según sus características.' },
  { question: '¿Qué etapas comprende un proyecto arquitectónico?', answer: 'Las etapas pueden variar según el alcance. Generalmente comienzan con el relevamiento de necesidades y el sitio, y continúan con el desarrollo del proyecto y la documentación correspondiente.' },
  { question: '¿Realizan proyectos residenciales y remodelaciones?', answer: 'La vivienda y la transformación de espacios forman parte de los servicios propuestos en esta presentación. El alcance definitivo debe confirmarse directamente con el estudio.' },
  { question: '¿Cómo se determinan los honorarios profesionales?', answer: 'Los honorarios se conversan en función del alcance, las características y las etapas de cada trabajo. Para recibir información precisa, compartinos los detalles iniciales de tu consulta.' },
]
