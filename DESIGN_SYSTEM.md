# DESCALA — Sistema visual V2

Revisión implementada · 15 diciembre 2026. Concepto: **De la idea al espacio**. Propuesta privada de Synttek.

## Dirección de arte

Una hoja de trabajo abierta al paisaje: fotografía dominante, horizonte largo, piedra, sombra, dibujo y espacio habitable. La geometría articula el recorrido; no se utiliza como decoración repetida. El contraste Paper/Charcoal marca capítulos, con un regreso a la luz al presentar el estudio.

Se preservaron las familias y la paleta. Se reconstruyeron hero, portfolio, recorrido y fichas; se refinaron navegación, servicios, estudio, FAQ y contacto. No se afirma que las imágenes sean obras del estudio.

## Tokens y tipografía

| Token | Valor | Función |
|---|---|---|
| Paper | #f2f0e9 | Fondo editorial |
| Stone | #d2cfc5 | Superficies y dibujo |
| Sand | #a49b8d | Información secundaria sobre oscuro |
| Olive | #73786b | Acento |
| Olive ink | #525b48 | Texto acentuado sobre Paper |
| Charcoal | #1c1d1a | Texto y capítulos oscuros |

Manrope variable 400–700: lectura, navegación, encabezados y datos. Instrument Serif: una segunda voz selectiva; archivos normal e italic reales. Fuentes locales WOFF2 y licencias OFL en `assets/fonts/`. Cuerpo base 16 px, textos de explicación 14–17 px según composición; captions secundarios 10–12 px. El titular principal utiliza dos líneas, sin repetir una terminación serif en todos los encabezados.

## Retícula y composición

Gutter desktop `clamp(24 px,4vw,80 px)`; mobile 22 px y 20 px a 320. Tracks siempre `minmax(0,…)`; hijos con mínimo intrínseco neutralizado. Sin `overflow-x:hidden` global. Clips solamente en escenas y medios.

Hero A: tipografía sobre papel y cielo, fotografía desplazada desde el 27% del ancho, CTA independiente y ubicación explícita. Mobile: foto vertical deliberada, texto y CTA propios, sin viewport vacío.

Portfolio: doce columnas explícitas; general/detalle 9+3, pieza vertical contrapuesta a un statement, cierre horizontal. Captions fuera del clipping. Fichas: pregunta, decisión, evidencia visual, interpretación geométrica y próxima exploración.

## Arquitectura y medios

`home-page`, portfolio, fichas, dibujos y footer conservan renderizado servidor. Islas cliente independientes para menú, servicios, contacto y controladores GSAP. `interactive-sections.tsx` conserva exports compatibles y ya no concentra todos los estados.

Cada media separa layout/clipping (`media-window`), parallax (`media-parallax`) y hover (`media-hover`). Los focal points y su variante mobile están en `content/assets.ts`. WebP precalculados, seis anchos, sin upscale, loader estático y `sizes` efectivos. Originales editables en `assets/architecture/`. Hero/ficha prioritarios; imágenes secundarias diferidas.

## Accesibilidad y conversión

Skip link, regiones semánticas, foco visible, dialog modal nativo con fondo inerte, Escape y restauración de foco/scroll. Acordeones `details/summary`, controles utilizables sin hover. Reduced motion devuelve las cuatro escenas al flujo vertical y elimina parallax/reveals.

CTA contextual desde servicio/proyecto; formulario corto con dos campos opcionales y vista previa local. No hay teléfono ficticio, envío real, analytics, testimonios ni equipo inventado. Ubicación local visible y HTML estático; noindex y robots bloqueados hasta autorización posterior.
