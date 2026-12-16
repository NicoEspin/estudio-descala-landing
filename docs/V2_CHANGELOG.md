# DESCALA — V2 Changelog

15 diciembre 2026. Implementación local funcional. Sin publicación.

## Resultado

Se convirtió una landing de bloques repetidos en una secuencia editorial de paisaje, materia, exploraciones, decisiones y transformación. Se preservaron Next.js/TypeScript, concepto, paleta, familias y URLs de proyectos. Se reconstruyeron hero, portfolio, recorrido y fichas.

| Cambio | Creativo | Comercial | Técnico | Complejidad |
|---|---|---|---|---|
| Hero fotográfico desplazado y entrada coordinada | Alto | Alto | Medio | Media |
| Portfolio vertical editorial | Alto | Alto | Medio | Media |
| Pabellón terreno→plano→volumen→espacio | Muy alto | Alto | Alto | Alta |
| Fichas con pregunta, decisión, galería y dibujo | Alto | Alto | Alto | Media |
| Menú modal, skip, teclado y fallback | Medio | Alto | Alto | Media |
| WebP responsive y fuentes locales | Medio | Alto | Alto | Media |
| Contexto servicio/proyecto hacia contacto local | Medio | Alto | Medio | Media |
| Estudio y confianza integrados sin datos ficticios | Alto | Alto | Medio | Baja |
| Shared image cross-document progresivo | Alto | Medio | Medio | Media |

## Base corregida

Overflow V1 a320:342 px; V2 sin desbordamiento en diez anchos320–1920. Tracks `minmax(0,…)`, mínimos intrínsecos corregidos y `.studio-image`/`.journey-visual` reemplazados por estructura dimensionada. Sin esconder problemas mediante overflow global.

Wordmark y punto inline, foco y scroll modal gestionados, Escape, retorno y fondo inerte. Tipografía mobile más legible y cursiva real. Fotografías sin sombreado pesado, imágenes optimizadas y focal points explícitos. Datos conceptuales visibles, contacto breve y contextual.

## Arquitectura y dependencias

Server Components preservados para contenido. Estados separados en `services`, `contact`, `site-header`; controladores locales `motion/editorial-motion` y `motion/journey-motion`. Los wrappers de clipping, parallax y hover evitan competir por transform. `interactive-sections` conserva solo exports compatibles. No timelines globales ni listeners acumulados conocidos.

Producción: GSAP y @gsap/react. ScrollTrigger incluido en GSAP. Desarrollo: Playwright, Lighthouse y Lenis para evaluación. Sin SplitText, Flip, WebGL ni Lenis en bundle de aplicación. Fuentes localizadas y analytics retirado de la propuesta privada. pnpm fijado a10.32.1, versión instalada verificada, corrigiendo la declaración previa que bloqueaba su ejecución normal.

## Prototipos comparados

- Hero A papel/foto desplazada: elegido por identidad y claridad de CTA. Hero B full-bleed: descartado por parecer más intercambiable y depender del overlay.
- Portfolio A vertical: elegido por continuidad de lectura y controles de navegación normales. B sticky horizontal: prototipo real descartado por recorrido artificial y contexto más fragmentado. Mobile vertical en ambos.
- Lenis vs nativo: ticker único y misma escena de prueba. Sin ventaja medible; nativo seleccionado. No se deduce de headless la sensación de un trackpad físico.

Ver capturas, HTML y videos en `evidence/v2/prototypes/` y `evidence/v2/scroll-comparison/`.

## Validación y pendientes

Build y TypeScript correctos, pruebas de menú/foco/contacto/rutas/reduced motion/resize/sin JS correctas. Performance 99 mediana, accesibilidad100, CLS0. Evidencia y límites en reportes específicos.

Pendientes de una presentación institucional: material real, verificación profesional de geometría, contacto confirmado; revisión en Safari/Firefox y dispositivos físicos; INP real. La V2 es una propuesta conceptual terminada localmente, no una acreditación de calidad Awwwards ni un sitio público autorizado.

