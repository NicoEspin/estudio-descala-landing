# DESCALA — Implementation plan

> Contexto de auditoría V1. La V2 fue implementada y la V3 autorizada posteriormente. Para el estado operativo actual leer V3_CHANGELOG.md, DESIGN_SYSTEM.md y MOTION_PLAN.md en esta carpeta. Las restricciones de la fase de auditoría no bloquean el pedido vigente.

Estado: plan para revisión, 15/12/2026. La auditoría no autoriza ni inicia los cambios siguientes. La aplicación, configuración y contenido V1 no fueron editados para implementar este plan.

## Resultado buscado y dirección de arte

**Una publicación sobre cómo se habitan las sierras, hecha por personas que pueden demostrar sus decisiones.** “De la idea al espacio” será la estructura del relato. La relación entre terreno, luz, material y vida cotidiana debe aparecer en imágenes y casos propios, no descansar en frases genéricas.

Sistema propuesto:

- Retícula editorial de 12 columnas desktop y 4 mobile, con posiciones explícitas por proyecto. Gutter orientativo 64–80 px desktop y 20–24 mobile; probar a tamaños intermedios. El espacio vacío debe separar ideas o reservar una relación visual concreta, no surgir del auto-placement.
- Dos jerarquías de títulos: capítulos principales y soporte. Reservar serif para una pregunta/idea por capítulo importante; no terminar todos los títulos con la misma cursiva. Mantener las familias actuales durante las pruebas, con variante italic real si se elige esa voz.
- Paper como base de lectura, Charcoal como sala de obras y proceso, Stone para información práctica. Olive aparece en una pausa breve o en indicadores. El color no necesita alternar en cada sección.
- Fotografía documental de obras, sitio, material y personas. Un protagonista por encuadre; recortes definidos por contenido y breakpoint. Anotaciones legibles cuando aportan datos.
- Línea arquitectónica conectada a un caso: orientación/implantación → geometría → detalle → espacio. Motion limitado a tres momentos principales. Ver [contratos](MOTION_ROADMAP.md).
- Conversión discreta y disponible: contacto visible en navegación, CTA contextual tras obras/servicios y salida directa al canal oficial; brief opcional.

Secuencia propuesta: **Hero → mirada breve → obras seleccionadas → servicios → proceso de un caso → estudio + confianza verificable → FAQ compacta → contacto.** Integrar el bloque de confianza al estudio si no hay evidencia para sostener una sección independiente. No duplicar promesas para alcanzar ocho capítulos numerados.

## Condiciones antes de implementar

La dirección anterior y los contratos de motion forman el plan coherente requerido. El siguiente paso es revisar este material y seleccionar un caso para el prototipo. No instalar GSAP/Lenis ni retocar componentes en esta fase de auditoría.

Para implementación productiva se necesitan decisiones sobre público prioritario, servicios, material publicable y canal oficial. Se puede prototipar con contenido explícitamente conceptual mientras llega el material; no aprobar como final una composición que dependa de fotografías aún inexistentes.

## Backlog clasificado

Escala: impacto creativo/comercial/técnico de 1 (bajo) a 5 (alto). Complejidad S ≲1 jornada, M 2–3, L 4–6, XL 7–10 o prototipo dependiente de material. Son rangos orientativos de ejecución enfocada; no incluyen esperas del cliente ni garantizan calendario. Prioridad P0 = habilita calidad base/lanzamiento; P1 = núcleo diferencial; P2 = mejora condicionada.

| ID | Mejora y decisión | Creativo | Comercial | Técnico | Complejidad | Prioridad / dependencia |
|---|---|---:|---:|---:|---|---|
| I01 | Curar proyectos, fotos, créditos y relato real — reconstruir contenido | 5 | 5 | 2 | L + cliente | P0 / ninguna |
| I02 | Resolver wordmark, jerarquía y escala de lectura — refinar | 4 | 4 | 3 | M | P0 / maqueta |
| I03 | Corregir desborde de grid a 320 px y targets — refinar | 3 | 4 | 5 | M | P0 / ninguna |
| I04 | Optimizar media y asegurar fuentes reproducibles — refinar | 3 | 4 | 5 | M | P0 / I01 para recortes finales |
| I05 | Menú con foco, fondo inerte y scroll restaurado — refinar | 2 | 4 | 5 | M | P0 / ninguna |
| I06 | Canal oficial y contacto opcional/contextual — completar | 2 | 5 | 5 | M | P0 / datos oficiales |
| I07 | Rehacer composición hero/manifiesto/obras — refinar y reconstruir | 5 | 5 | 3 | L | P1 / I01–I04 |
| I08 | Casos de proyecto con secuencia de medios — reconstruir | 5 | 5 | 3 | L | P1 / I01, I04 |
| I09 | Proceso con geometría del mismo caso — reconstruir | 5 | 4 | 4 | XL | P1 / I01, storyboard |
| I10 | Estudio humano + confianza con fuente — reconstruir | 4 | 5 | 2 | M + material | P1 / contenido autorizado |
| I11 | Islas cliente acotadas y contratos de motion — refinar arquitectura | 2 | 2 | 4 | M | P1 / diseño de estados |
| I12 | Entradas hero/portfolio y continuidad de línea — refinar | 5 | 3 | 3 | L | P1 / I07, I09, I11 |
| I13 | Servicios/FAQ con transición funcional y mejor lectura — refinar | 2 | 4 | 3 | M | P1 / contenido validado |
| I14 | Dominio, OG, favicon, medición y decisión de indexación — completar | 2 | 4 | 5 | M | P0 para lanzar / dominio y autorización |
| I15 | Transición tarjeta→ruta con historial/foco correctos — opcional | 4 | 2 | 3 | L | P2 / I08, prueba técnica |
| I16 | Lenis desktop — condicional | 2 | 1 | 2 | M | P2 / prueba que justifique la incorporación |

No ordenar por impacto creativo aislado: I01/I03/I04/I05/I06 habilitan que I09/I12 tengan sentido. La transición de rutas y el scroll suavizado pueden quedar fuera de V2 sin comprometer la dirección.

## Fase A — Contenido y tableros estáticos

**Entradas:** material del estudio, evidencia del audit y selección de un caso. **Entregables futuros:** mapa de contenido validado, tablero de fotografías, maquetas de home y ficha a 1440 y 390, comprobación adicional a 320/768 y storyboard del proceso.

1. Elegir 2–3 obras publicables, registrando ubicación, año, superficie, estado, autoría, rol del estudio y créditos de cada imagen. Si solo hay un caso fuerte, diseñar una selección honesta alrededor de ese caso.
2. Definir una pregunta y una decisión concreta por obra; evitar tres descripciones equivalentes sobre luz, contexto y habitar.
3. Obtener 4–6 fotos por caso, plano vectorial y al menos una vista de detalle; portrait y escena de trabajo reales para estudio. Marcar cuáles admiten crop panorámico y cuáles requieren relación natural.
4. Validar servicios y qué recibe el cliente en cada etapa. No inventar alcances de dirección de obra, presupuesto o cobertura geográfica.
5. Definir contacto oficial, expectativas de primera conversación y flujo de WhatsApp. No prometer tiempos de respuesta o gratuidad sin confirmación del estudio.

**Criterio de salida:** el recorrido estático ya parece específico de Descala; se distingue el rol de cada sección sin animación; las fotos sostienen los recortes y no repiten un mismo recurso en cuatro capítulos. Este criterio precede al desarrollo de motion.

## Fase B — Base funcional, responsive y media

**Archivos afectados en el futuro:** `app/globals.css`, `components/site-header.tsx`, `next.config.mjs`, `app/layout.tsx`, media y `config/site.ts`.

- Wordmark: envolver nombre/punto en una unidad inline independiente del subtítulo. No resolver la posición del punto mediante offsets distintos por viewport.
- Grid: eliminar mínimos intrínsecos que fuerzan `.studio-image` y `.journey-visual` más allá de su columna; controlar `min-width:0`, columnas y relación de aspecto/altura en anchos pequeños. Conservar tamaño de visual útil. Verificar matemáticamente `scrollWidth <= clientWidth`; no esconder el síntoma con overflow global.
- Escala: texto principal mobile 15–16 px, campos 16, datos esenciales 12; roles tipográficos y espaciados en tokens de tamaño/capítulo. Revisar contraste de Olive/Paper en textos pequeños.
- Menú: estado accesible completo, foco, Escape, retorno, bloqueo/restitución del scroll e inactividad del fondo. Enlace de salto al contenido.
- Media: elegir entre pipeline Next optimizado o variantes preexportadas con `srcset` efectivo. Desactivar `unoptimized` solo si el despliegue soporta optimizador; de otro modo exportar tamaños propios. Comprobar solicitud de red, no solo atributos JSX.
- Fonts: mantener `next/font` con descarga previsible o pasar a fuentes locales autorizadas; incluir variante italic elegida. Build limpio debe ser reproducible sin depender de una caché accidental.

**Criterio de salida:** ningún overflow a 320/360/390/430/700/768/900/1024/1440/1920, 200% zoom usable, teclado y menú correctos, fotos definidas y build aprobado. Estos anchos son la matriz futura; esta auditoría no afirma haberlos ejecutado todos.

## Fase C — Composición y arquitectura editorial

**Archivos futuros:** `components/home-page.tsx`, división de `interactive-sections.tsx`, `content/site-content.ts`, `app/proyectos/[slug]/page.tsx`, CSS.

- Mantener HomePage y portfolio como Server Components cuando sea posible. Separar `Services`, proceso, FAQ y contacto en islas pequeñas. El controlador de motion referencia wrappers, no obliga a hidratar toda la página.
- Extender el modelo Project con colección de medios, créditos, focal points, alt, ficha y decisiones de diseño. El dato `year` debe usarse si es real; no mostrar campos vacíos por completar una plantilla.
- Portfolio: asignar filas/áreas explícitas para evitar que la pieza de columnas 9–12 caiga después de una pieza 1–9 dejando una fila mayormente vacía. Resolver primero la grilla, después transformarla.
- Manifiesto: síntesis y respuesta concreta; quitar sello si no aporta información. Estudio: retrato/mesa real y voz identificada. Confianza: integrar o sustituir por evidencia.
- Ficha: llegada → contexto/pregunta → secuencia general/plano/detalle → decisión material → datos → siguiente caso/consulta. Una URL directa ofrece la misma información sin transición.
- Servicios y FAQ conservan estructura semántica, con textos de alcance confirmado. La experiencia sin JS debe seguir exponiendo información esencial, incluso si el control enriquecido no se inicia.

**Criterio de salida:** comparar maquetas con implementación en capturas; alineaciones, crop y cortes correctos; las fichas aportan información que no estaba en la tarjeta. No aprobar por parecido del screenshot del hero solamente.

## Fase D — Prototipo de la firma del proceso

Construir primero M08 sobre un solo caso, con las cuatro escenas dibujadas estáticamente. El contorno final debe coincidir con la fotografía elegida. No es un morph entre ilustraciones inconexas.

Comparar dos versiones: cuatro bloques estáticos y visual sticky con evolución. Elegir sticky solo si permite entender mejor una decisión real y funciona en altura disponible. ScrollTrigger coordina progreso/estados; SVG mantiene complejidad controlada. Touch y reduce siempre reciben lectura vertical completa.

**Criterio de salida:** reconocimiento del mismo espacio en las cuatro etapas, navegación manual coherente, entrada por ancla en cualquier paso, resize/reverse sin saltos y sin demora que obstaculice llegar al contacto. Si falla, conservar secuencia estática y mejorar contenido antes de añadir más ingeniería.

## Fase E — Motion editorial y controles

Aplicar M01–M05 y M07–M12 conforme al roadmap, solo después de validar layouts. Revisar los tres gestos juntos para que compartan ritmo. No convertir cada imagen o frase en un evento.

Crear contrato `data-motion` real y acotado: título, máscara de imagen, capa transformable y path. Corregir el desacuerdo actual de `project-track` antes de basar lógica en ese selector. M03 no debe animar la grilla de manifiesto entera. Timeline de hover y scroll nunca compiten por un transform.

GSAP + ScrollTrigger son la primera opción de coordinación. SplitText se añade únicamente si la composición automática lo pide; Flip únicamente si M06 resulta viable. Para acordeones y formulario, evaluar CSS/WAAPI antes de importar plugins. Lenis se decide con una comparación real al final, no se instala como sinónimo de calidad.

**Criterio de salida:** revisar recorrido grabado, estados intermedios y final sin scripts; cero contenido esencial perdido y cero listeners/timelines acumuladas tras volver de fichas. El final de una escena prepara el comienzo de la próxima sin una animación de transición adicional por defecto.

## Fase F — Conversión y preparación de lanzamiento

1. Configurar número oficial y validar el mensaje codificado; prever contacto directo sin brief y contexto desde obra/servicio. Separar “preparado”, “abierto” y “recibido”.
2. Eventos propuestos: `project_open`, `service_expand`, `contact_start`, `contact_channel_open`; confirmar recepción mediante un sistema real si se requiere esa métrica. No etiquetar el click como lead ganado ni guardar texto libre del brief en analytics.
3. Configurar dominio, `metadataBase`, canonical, OG con imagen autorizada, favicon propio y sitemap. El noindex/robots actual se cambia solo con decisión de publicación y contenido aprobado.
4. Revisar headers de producción; CSP report-only es un diagnóstico, no enforcement. Ajustar fuentes/analytics al entorno elegido.
5. Si la propuesta debe seguir privada, resolver control de acceso en hosting: noindex no es una barrera de acceso.

**Criterio de salida:** recorrido desde obra hasta canal real comprensible, metadatos con dominio correcto, contenido acreditado, no quedan frases de demo en una versión anunciada como sitio oficial. Este plan no publica ni envía mensajes.

## Verificación futura proporcionada al riesgo

| Área | Comprobación | Evidencia exigida |
|---|---|---|
| Composición | Capturas desktop/mobile de todas las secciones y fichas | Comparativa de crops, cortes, alineación y densidad |
| Responsive | Matriz de anchos de fase B, portrait/landscape | Medidas de overflow y capturas de extremos |
| Navegación | Tab/Shift+Tab/Enter/Escape, anclas, Back, URL directa | Foco visible, posición restaurada, sin bloqueo |
| Proceso | Estados 0/25/50/75/100%, reversa, click, resize | Registro de continuidad y correspondencia de caso |
| Reduced motion | Carga con preferencia activa y cambio en sesión | Sin pin/scrub, cuatro etapas presentes |
| Fallos | JS demorado/fallido, imagen no disponible, descarga lenta | Contenido y CTA accesibles, sin máscara permanente |
| Contacto | Demo, datos opcionales, encoding y apertura de canal | Estados honestos; prueba productiva con datos de prueba acordados |
| Performance | Build producción, laboratorio móvil y trace de escenas | LCP/CLS/INP donde sean medibles, red y main thread; sin score inventado |
| Compatibilidad | Chrome/Edge, Firefox y Safari/iOS disponibles | Navegación funcional y fallback de APIs opcionales |
| Técnico | TypeScript, build y pruebas de interacción con valor | Logs reproducibles, sin warnings nuevos relevantes |

No crear tests que reflejen cada clase o cada duración. Las comprobaciones automatizadas útiles cubren menú/foco, overflow, deep links, estado del proceso, reduced motion y flujo de contacto; el criterio visual requiere revisión humana y capturas.

Objetivos de performance y condiciones de dependencia están en [MOTION_ROADMAP.md](MOTION_ROADMAP.md). Obtener baseline de producción antes de optimizar y comparar bajo idénticas condiciones. Los números de desarrollo no prueban experiencia real.

## Registro de la auditoría ejecutada

- Entorno recibido sin `.git`; no hay diff/branch ni historial verificable. No se creó commit ni worktree.
- Instaladas dependencias declaradas para ejecutar el sitio, usando npm sin escribir lockfile nuevo. El comando pnpm inicial encontró restricción de escritura al preparar su versión. No se modificó `package.json` ni `pnpm-lock.yaml`.
- `node node_modules/typescript/bin/tsc --noEmit --incremental false`: salida 0.
- Primer build restringido: fallo al descargar fuentes. Segundo build con conectividad: salida 0, home y tres fichas pre-renderizadas. Warning: `metadataBase` ausente.
- Servidor de desarrollo y build de producción inspeccionados visualmente; el diagnóstico tipográfico final utiliza producción. Evidencia guardada en `docs/evidence/`.
- Sin cambios de implementación en el código fuente. Se cerraron los servidores temporales, se retiró el `AGENTS.md` generado por Next y se restauraron los imports originales de `next-env.d.ts` que el build había actualizado automáticamente. Quedan dependencias y caché de build locales para reproducir la revisión; no son implementación de V2.

## Decisiones recomendadas para la próxima revisión

Adoptar la dirección serrana/documental y el proceso de un caso como firma. Preservar stack, paleta y lenguaje local; refinar tipografía y navegación; reconstruir portfolio, fichas, proceso y contenido humano. Aprobar primero maquetas estáticas y storyboard. Dejar transición entre rutas y Lenis como opcionales sujetos a evidencia.

La calidad buscada dependerá de la relación entre contenido, composición, respuesta técnica y claridad comercial. El hito de aprobación no será “hay más animaciones”, sino que el recorrido se reconozca como Descala y se entienda sin esfuerzo.

