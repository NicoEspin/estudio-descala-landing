export const assets = {
  pavilion: { width:1536, height:1024, alt:'Pabellón conceptual de piedra, hormigón y madera frente a las sierras de Córdoba', focal:'50% 56%', mobileFocal:'48% 56%', source:'Generado para Synttek · V2', status:'Conceptual, no es una obra de Descala' },
  terrain: { width:1536, height:1024, alt:'El mismo paisaje serrano antes de la implantación del pabellón conceptual', focal:'50% 55%', mobileFocal:'58% 55%', source:'Edición generativa del sitio del pabellón · V2', status:'Sitio conceptual' },
  interior: { width:1536, height:1024, alt:'Interior conceptual de piedra y madera abierto a la luz y al paisaje serrano', focal:'50% 50%', mobileFocal:'65% 50%', source:'Generado a partir del pabellón conceptual · V2', status:'Interior conceptual' },
  material: { width:1024, height:1536, alt:'Encuentro conceptual entre piedra local, hormigón y una celosía de madera bajo luz natural', focal:'50% 50%', mobileFocal:'50% 50%', source:'Generado para el estudio de materialidad · V2', status:'Detalle conceptual' },
  worktable: { width:1536, height:1024, alt:'Mesa conceptual con maqueta de un pabellón, croquis y muestras de piedra y madera', focal:'50% 50%', mobileFocal:'50% 50%', source:'Generado para la propuesta privada · V2', status:'Mesa conceptual; no muestra una oficina real' },
  sierras: { width:1280, height:800, alt:'Vivienda contemporánea conceptual entre vegetación serrana al atardecer', focal:'50% 55%', mobileFocal:'51% 55%', source:'Recurso generativo heredado de V1', status:'No es una obra de Descala' },
  patio: { width:895, height:1120, alt:'Escalera conceptual de hormigón bajo un patio de luz', focal:'50% 50%', mobileFocal:'50% 50%', source:'Recurso generativo heredado de V1', status:'No es una obra de Descala' },
  horizonte: { width:1248, height:832, alt:'Volúmenes conceptuales de hormigón y piedra integrados a las sierras', focal:'50% 55%', mobileFocal:'58% 55%', source:'Recurso generativo heredado de V1', status:'No es una obra de Descala' },
} as const
export type AssetName = keyof typeof assets

