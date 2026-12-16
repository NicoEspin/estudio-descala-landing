# DESCALA — Creative audit V1

Fecha: 15 de diciembre de 2026. Estado: diagnóstico y dirección propuesta; implementación no iniciada.

## Dictamen

Descala tiene una base editorial coherente y una implementación pequeña que conviene conservar. Todavía se percibe como una propuesta de arquitectura premium intercambiable: grandes titulares con remate serif, imágenes conceptuales de casas, líneas finas y alternancia de fondos. La distancia respecto de las referencias no se resuelve sumando reveals. Falta una identidad fundada en obras y personas reales, una composición con más variación de escala y una continuidad narrativa propia.

La prioridad es convertir **“De la idea al espacio” en una demostración**: observar un lugar, tomar decisiones, ver su traducción en plano y reconocer esas decisiones en la obra. El motion debe ayudar a entender esa transformación. No se promete un premio ni una equivalencia certificada con Awwwards.

## Método y alcance verificable

- Leídos los tres documentos V1, todos los archivos de aplicación en `app/`, `components/`, `content/`, `config/`, `lib/` y la configuración de Next, TypeScript, Tailwind/PostCSS y paquetes. Revisados los tres recursos arquitectónicos y su utilización renderizada. Los placeholders públicos no aparecen en el recorrido principal.
- Ejecutado primero desarrollo en `127.0.0.1:3000`; navegación real por todas las secciones, acordeones, menú, etapas, contacto y fichas.
- Las primeras capturas usaron fallback tipográfico: el servidor restringido no descargó Google Fonts. **No se usan como referencia tipográfica definitiva.** Se completó un build con acceso a las fuentes y una segunda revisión de todas las secciones de home en producción en `127.0.0.1:3001`.
- Desktop: 1440 × 900. Mobile: 390 × 844. Comprobaciones adicionales: 320 × 740 y hero a 768 × 1024. Son viewports de navegador, no dispositivos físicos ni pruebas de Safari/iOS.
- Las tres fichas se abrieron en desktop; Casa entre sierras se recorrió también en mobile. Comparten template. Se probaron anclas, apertura/cierre con Escape del menú, cambio de servicio, navegación de etapas y FAQ. El formulario generó una vista previa local con datos ficticios; no se enviaron consultas.
- Referencias: navegación y capturas de MERSI, PDA, Bélanger Salach y Jesper Landberg; investigación adicional en Awwwards, demo de Codrops y sitio individual enlazado por GSAP Showcase. Ver [registro de referencias](REFERENCE_ANALYSIS.md).
- TypeScript sin emisión: aprobado. Build de producción: aprobado. Advertencia confirmada de `metadataBase` ausente. No hay scripts de lint o test en `package.json`.
- No se ejecutó Lighthouse ni se midieron CWV de campo, INP, FPS, consumo energético o compatibilidad multinavegador. Los riesgos de rendimiento siguientes no son métricas inventadas.

### Evidencia

La evidencia principal es `production-*`: build con Manrope e Instrument Serif. Las capturas `descala-*` documentan la sesión inicial, los controles y los fallbacks; no representan un cambio de código. Las capturas completas son largas: abrir al tamaño original para examinar detalles.

| Evidencia | Archivo |
|---|---|
| Home completa desktop, fuentes reales | [Producción desktop](evidence/production-desktop-full.jpg) |
| Home completa mobile, fuentes reales | [Producción mobile](evidence/production-mobile-full.jpg) |
| Apertura desktop y mobile | [Desktop](evidence/production-desktop-hero.jpg), [mobile](evidence/production-mobile-hero.jpg) |
| Manifiesto y estudio | [Manifiesto](evidence/production-desktop-manifesto.jpg), [estudio](evidence/production-desktop-studio.jpg) |
| Contacto definitivo | [Desktop](evidence/production-desktop-contact.jpg), [mobile](evidence/production-mobile-contact.jpg) |
| Vacío entre proyectos, misma composición en producción | [Portfolio](evidence/descala-desktop-portfolio-gap.jpg) |
| Menú y estado de mensaje | [Menú](evidence/descala-mobile-menu.jpg), [mensaje](evidence/descala-desktop-contact.jpg) |
| Desborde confirmado en producción a 320 px | [Overflow](evidence/production-mobile-320-overflow.jpg) |
| Fichas V1 | [Sierras](evidence/descala-desktop-project-sierras.jpg), [Patio](evidence/descala-desktop-project-patio.jpg), [Horizonte](evidence/descala-desktop-project-horizonte.jpg), [mobile](evidence/descala-mobile-project-bottom.jpg) |

## Arquitectura y correspondencia con la documentación

`app/page.tsx → HomePage → SiteHeader + SelectedWorks + Services + ArchitecturalJourney + FAQ + Contact`. HomePage es Server Component; `interactive-sections.tsx` es una frontera cliente que reúne cinco exportaciones, incluso SelectedWorks, que no necesita estado. Las fichas son páginas de servidor con `generateStaticParams`, búsqueda por slug y `notFound`. El contenido está centralizado, pero manifiesto, estudio y confianza permanecen incrustados en JSX. CSS global concentra layout, tokens, breakpoints y estados.

La sencillez es una ventaja. No hace falta migrar de framework, introducir un CMS inmediatamente ni reescribir toda la web. Conviene separar las islas interactivas y crear contratos de contenido/media antes de motion. No se ha medido el ahorro de bundle de esa separación.

| Declaración V1 | Implementación encontrada | Consecuencia |
|---|---|---|
| Serif con moderación | El recurso aparece en hero y prácticamente todos los h2 | El énfasis deja de jerarquizar; se vuelve plantilla |
| Cambiar layout por sección | Varía la grilla, pero se repite topline + gran título + párrafo | Hay variación geométrica sin suficiente variación de ritmo |
| Portfolio editorial irregular | Grid de 12 columnas con segunda pieza que no cabe junto a la primera | Se produce una fila adicional con gran vacío a la izquierda |
| Journey vertical mobile | Es un panel apilado con una etapa activa, no cuatro etapas en lectura vertical | No permite comprender todo el proceso sin interacción |
| Preparado para motion | Existen varios `data-motion`; `project-track` no existe en el código | El futuro track no está listo solo por estar descrito |
| Reveal de manifiesto | `data-motion="image-reveal"` está en toda la grilla | Animarlo directamente movería también el texto; falta wrapper específico |
| Servicios con futura transición de imagen | Hay una sola imagen fija, sin media por servicio | No hay todavía contenido para esa transición |
| Contenido sin depender de JS | El HTML inicial es visible, pero paneles ocultos y etapas requieren hidratación | La afirmación debe acotarse; no equivale a funcionalidad completa sin JS |
| Reduced motion | Regla CSS global para duración y scroll | Buena base; no gobierna futuras timelines JS automáticamente |

El componente genérico `ui/button.tsx` y sus dependencias no se utilizan en la home. Sus tokens de variantes no constituyen el sistema visual de Descala. No eliminarlos sin revisar su uso futuro y el grafo de importación.

## Creative gap por sección

Impactos: C = creativo; V = comercial/conversión; T = técnico. A/M/B = alto/medio/bajo. Complejidad: S ≤ 1 jornada; M 2–3; L 4–6; XL requiere prototipo y contenido. Estimaciones orientativas, no presupuestos.

| Sección / decisión | Observación V1 y brecha con referencias | Intervención recomendada | C / V / T | Complejidad |
|---|---|---|---|---|
| Header — refinar | El punto del wordmark cae en una línea propia por `flex-direction: column`; se ve tanto arriba como en footer. El header desaparece al bajar. MERSI conserva identidad pequeña sobre imagen; PDA mantiene acceso a contacto/menu | Corregir estructura del wordmark; navegación compacta de retorno al subir, contraste por contexto y CTA reconocible | M / A / M | M |
| Hero — refinar composición | Imagen con franja oscura lateral, sombreado fuerte y cuatro líneas gigantes. La casa queda parcialmente subordinada al titular. MERSI libera la fotografía; Descala acumula kicker, coordenadas, nota vertical, cue, claim y línea | Elegir una obra real protagonista; reservar una zona para texto sin oscurecer todo; reducir texto accesorio. Probar título más corto y darle a la arquitectura un instante claro de lectura | A / A / M | L |
| Manifiesto — refinar | Pregunta valiosa, pero título muy largo, sello inclinado decorativo y foto de escalera reutilizada. La respuesta llega después de otra gran unidad visual | Una afirmación específica sobre habitar las sierras + foto de sitio/detalle propia. Quitar el sello si no tiene función editorial. Menos tamaño y más precisión; puente de línea entre observación y obra | A / M / B | M |
| Portfolio — reconstruir composición y contenido | Tres imágenes; la del hero reaparece. Segunda pieza empieza muy abajo en una fila nueva; vacío excesivo. Nombres no verificables. PDA relaciona grandes medios y piezas menores sin cortar la continuidad espacial | Grilla explícita de tres posiciones, alternar general/detalle/habitar. Cada proyecto cuenta una decisión, no solo una categoría. Mantener scroll vertical; una sola transición de escala destacada | A / A / M | L |
| Servicios — refinar | Acordeón claro, cambio de altura instantáneo. Foto fija de la misma escalera debajo; no explica cada servicio. Parece un segundo bloque editorial genérico | Asociar alcance, entregable y evidencia visual a cada servicio validado. Transición corta de panel; imagen contextual solo si hay material distinto y relevante | M / A / M | M |
| Recorrido — reconstruir | Controles funcionan y cambian texto/número; las cuatro etapas muestran exactamente los mismos paths. El dibujo parece una casa arquetípica independiente del paisaje y de las obras | Un caso demostrativo autorizado que evolucione sitio → plano → volumen → foto. Relacionar los contornos; la línea debe significar una decisión real. Principal firma de motion, inspirada en Bélanger | A / A / A | XL |
| Estudio — reconstruir contenido y refinar layout | “Personas detrás” acompañado de otra casa; rótulo “espacio de trabajo” no corresponde a una oficina verificada. Comillas sin voz identificada | Retrato/mesa de trabajo real, nombres y funciones confirmados. Menor titular, mayor humanidad. Conservar transparencia sobre contenido provisional hasta reemplazarlo | A / A / B | L |
| Confianza — reconstruir o integrar | Bloque oliva agradable, pero otra promesa sin evidencia. Comillas evocan testimonio sin atribución. PDA sí identifica voces de clientes en su DOM; Descala no tiene esa prueba | Integrar con estudio si no hay fuente. Si hay testimonio aprobado, una sola cita con autor/contexto; alternativa: compromiso operativo verificable. No inventar reseñas | M / A / B | M + contenido |
| FAQ — preservar estructura, refinar escala | Controles nativos funcionan. En desktop el título ocupa tres líneas por ancho y tamaño; compite con temas centrales. En mobile el cuerpo es pequeño | Título más compacto, cuerpo 15–16 px y respuesta útil sobre alcance y próximos pasos. Animación funcional breve, sin entrada espectacular | B / A / M | S–M |
| Contacto — preservar intención, completar flujo | Selector poco invasivo y mensaje contextual. CTA real ausente intencionalmente; texto “Vista de mensaje” correcto para demo. En mobile se lee el bloque institucional antes de completar el formulario | En producción, canal oficial directo y brief opcional, continuidad desde proyecto/servicio y confirmación honesta de apertura de WhatsApp. Reducir fricción; no afirmar “enviado” al abrir una app | M / A / A | M |
| Footer — refinar | Vuelve el problema del punto. Microtexto muy pequeño; crédito de propuesta correcto en la presentación privada | Cierre más legible y compacto, retorno claro, datos autorizados. No hacer del footer otro espectáculo | B / M / M | S |
| Fichas — reconstruir narrativa | Una sola imagen, pocas variables y CTA; no revelan más que la tarjeta. Año existe en el tipo pero no se presenta. No hay siguiente proyecto ni secuencia de planos/detalles | Caso con pregunta, respuesta, ficha real, secuencia de media, decisión de diseño y próximo caso. Continuidad visual tarjeta/ficha como mejora posterior | A / A / M | L |

## Tipografía, color y profundidad

Conservar Manrope e Instrument Serif como hipótesis inicial: el problema principal es su empleo, no una supuesta falta de calidad de las familias. Manrope se usa con tracking de hasta `-.085em` y `-.09em`; en titulares y wordmark comprime mucho los encuentros. Instrument Serif se carga en peso 400 sin declarar variante italic; los `em` dependen de la cursiva disponible/sintetizada. Verificar una cursiva real antes de fijar la dirección final.

Propuesta de escala para maquetas: hero 96–128 px desktop / 48–64 mobile; h2 principal 64–88 / 36–48; h2 de soporte 40–56 / 28–36; texto 16–18 / 15–16; captions esenciales 12–13; labels auxiliares 10–12. Tracking sans de partida `-.04em` en display y `-.02em` en tamaños medios; ajustar ópticamente por frase. No convertir estas cifras en CSS antes de probar los cortes con contenido real.

La V1 usa textos de 7–10 px en datos y anotaciones, cuerpos mobile de 12–13 px y tamaños similares entre h2 de diferente importancia. La clase `mono` es Manrope espaciada, no una monoespaciada: no hace falta añadir una tercera fuente para resolverlo. Los saltos `<br>` deben revisarse por ancho y contenido, no heredarse como dirección de arte definitiva.

Paper, Stone, Olive, Sand y Charcoal forman una familia pertinente. Preservarla con roles: Paper para explicación; Charcoal para fotografía inmersiva; Stone para información práctica; Olive como pausa puntual, no un bloque obligatorio. La regla de alternar todos los fondos está produciendo cortes de capítulo reiterados. Profundidad propuesta: primer plano tipográfico, plano de imagen y trazo secundario; no sombras de tarjetas ni parallax universal.

El contraste de Paper sobre Olive es aproximadamente 4.0:1 y Olive sobre Paper el mismo: revisar los textos pequeños que usan esta combinación, insuficiente para el objetivo 4.5:1 de texto normal. No es una auditoría automatizada WCAG completa; transparencias y fotografía requieren medición por estado.

## Fotografía y recursos

Los tres PNG suman **6.446.866 bytes (≈6,15 MiB)**: hero 2.131.534; detalle 2.000.624; volumen 2.314.708. `images.unoptimized: true` implica que `next/image` entrega estos originales sin generar variantes optimizadas. Los atributos `sizes` no solucionan por sí solos esa configuración. La repetición del mismo URL puede aprovechar caché, pero no remedia la monotonía ni el coste del primer acceso.

Dimensiones verificadas en los originales: hero 1280 × 800; detalle 895 × 1120; volumen 1248 × 832. En pantallas amplias el hero necesita ampliación y no ofrece resolución nativa para alta densidad. Además, el OG declara 1536 × 1024 para un original de 1280 × 800: corregir dimensiones y proporción al preparar la imagen social final.

La escalera aparece en manifiesto, portfolio, servicios y su ficha. La casa de volumen aparece en portfolio, estudio y ficha. La casa del hero reaparece en portfolio y ficha. El encuadre de servicio corta una imagen vertical en formato panorámico. La dirección propuesta requiere variedad documental: contexto, llegada, interior, detalle, plano y uso; no tres vistas genéricas distribuidas por todo el sitio.

Solicitar por caso 4–6 fotos de calidad con derechos y créditos, 1 plano vectorial legible y ficha autorizada; además 2–3 fotografías humanas/proceso. Definir punto focal por breakpoint y alternativas de recorte. No emplear las referencias como banco de imágenes ni hacer pasar generación conceptual por obra propia.

## Responsive y accesibilidad

- A 390 × 844 se recorrió toda la home sin desborde horizontal. El apilado conserva el orden y el portfolio escalonado resulta más compacto que desktop.
- **A 320 × 740, también en producción, `innerWidth=320`, `clientWidth=305`, `scrollWidth=342`.** `.studio-image` alcanza x=342 y `.journey-visual` x=323. Sus mínimos de altura combinados con `aspect-ratio` y el tamaño mínimo de los ítems de grid explican el desborde; confirmar la corrección con medidas, no esconderlo globalmente con `overflow-x:hidden`.
- El hero mobile presenta una gran zona de cielo antes del titular; revisar cuánto ayuda al ambiente y cuánto retrasa el mensaje. En altura reducida probar CTA/cue y navegación con barras del navegador.
- Menú: apertura, enlaces y Escape funcionan. Código sin gestión explícita de foco inicial/restauración, contención, `inert` del fondo o bloqueo de scroll. Escape por sí solo no completa el patrón de overlay accesible. Falta enlace de salto al contenido.
- Los controles de etapa tienen 40 × 40 px y los puntos 34 × 30: ampliarlos a objetivo interno de 44 × 44 sin agrandar necesariamente el dibujo visual.
- Cuerpos y campos pequeños requieren prueba de zoom y teclado virtual; 13 px de campo supone riesgo de autozoom en iOS, no verificado aquí.
- Mantener labels, `aria-expanded`, `aria-controls`, alt descriptivo y enlaces reales. El SVG del recorrido es decorativo dentro de `aria-hidden`; su `role=img` interno no lo vuelve accesible. El texto debe explicar el proceso completo.
- `aria-live` del recorrido cubre el visual, no todo el texto de etapa; rediseñar anuncios discretos solo para cambios manuales, nunca en cada frame de scroll.

## Conversión y confianza

El embudo actual expresa interés → muestra portfolio conceptual → ofrece servicios provisorios → presenta método genérico → muestra vista previa. Sirve para revisar una propuesta privada; no permite validar demanda ni atribuir conversiones. Instagram es la única salida externa de contacto presente. No se configuró WhatsApp, backend o captura de lead.

Antes de lanzamiento: validar públicos prioritarios y cobertura geográfica, alcance de los servicios, proyectos publicados y canal de respuesta. Conservar la brevedad del formulario y permitir contacto directo sin completar cuatro campos. Desde una ficha, prellenar el caso de interés; desde servicios, el alcance seleccionado. Medir apertura de canal y consulta recibida como eventos distintos. No transmitir el texto libre del brief a analytics.

`noindex`, robots restrictivo y canonical vacío son deliberados y deben preservarse en la presentación. No constituyen autenticación: un enlace accesible sigue siendo público para quien lo tenga. Hay warning de `metadataBase` y OG generado con localhost; resolver al disponer del dominio. Revisar favicon: los iconos genéricos del scaffold no bastan como identidad final.

## Riesgos técnicos priorizados

| Riesgo confirmado / pendiente de medición | Acción futura | Prioridad |
|---|---|---|
| PNG originales grandes y optimización desactivada | Variantes WebP/AVIF, dimensiones útiles y recortes; verificar calidad y red real | P0 |
| Dependencia de Google Fonts durante build; primer intento falló | Build reproducible con red prevista o fuentes locales autorizadas; no usar fallback como aprobación visual | P0 |
| Overflow 320 y texto pequeño | Corregir mínimos de grid y escala, revisar 200% zoom | P0 |
| Contenido y contacto no productivos | Completar antes de evaluar conversión | P0 |
| Futuras timelines pueden multiplicar layout/repaint | Transform/opacity, máscaras simples y SVG acotado; medir antes de aprobar | P1 |
| Amplia frontera cliente | Separar SelectedWorks/estáticos de controles; medir bundle antes/después | P1 |
| Menú y navegación de foco incompletos | Comportamiento accesible explícito y teclado | P1 |
| Sin transición de ruta ni conservación visual | Normal para V1; añadir después del caso editorial, con fallback | P2 |
| CSP solo report-only con reglas permisivas | Revisar en endurecimiento de producción sin romper motion/analytics | P2 |

## Preservar, refinar, reconstruir

**Preservar:** concepto rector, español argentino, ubicación visible, paleta base, separación de datos, rutas semánticas, HTML inicial legible, scroll vertical, enlaces, controles nativos, honestidad de demo y prevención de indexación accidental.

**Refinar:** tipografía y cortes, hero, manifiesto, navegación, servicios, FAQ, contacto, footer, responsive, imágenes y frontera cliente.

**Reconstruir:** narrativa de proyectos y fichas; geometría del proceso; representación humana del estudio; prueba de confianza. Integrar confianza con estudio cuando no haya evidencia para un bloque propio.

El orden de trabajo está en [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md). Las animaciones propuestas tienen contratos y criterios de aceptación en [MOTION_ROADMAP.md](MOTION_ROADMAP.md).
