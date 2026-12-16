# DESCALA — Reference analysis

Revisión: 15/12/2026. Objetivo: extraer principios de composición y continuidad para Descala; no reproducir identidades ajenas.

## Protocolo de evidencia

**V** = visto en capturas/navegación. **D** = documentado por fuente técnica o ficha. **P** = propuesta para Descala. No se deduce el stack de una página por su apariencia. Duraciones, easing y timelines del roadmap son valores propuestos, no mediciones de los sitios visitados.

Se inspeccionaron las referencias principalmente en desktop, en ventanas iniciales de 1280 × 720 aproximadamente. No se hizo una auditoría exhaustiva de sus dispositivos, accesibilidad o rendimiento. Una captura intermedia no demuestra por sí sola una animación completa; se contrastaron estados sucesivos después de scroll/click. No se atribuyen comportamientos que no se observaron.

## R1 — MERSI

Fuentes: [sitio](https://www.mersi-architecture.com/), [Agence](https://www.mersi-architecture.com/agence), [ficha Awwwards](https://www.awwwards.com/sites/mersi).

**V:** la entrada muestra una marca con tratamiento material, seguida por fotografía a pantalla completa. Scroll cambia Hamelin por Naya; una placa central compacta mantiene nombre y metadatos sobre la imagen. La foto ocupa prácticamente todo el campo, sin gran párrafo superpuesto. En Agence se observó un pequeño marco fotográfico sobre tipografía negra concentrada en la zona inferior; al avanzar, la imagen gana gran superficie conservando marco y alineaciones. La jerarquía surge de proporciones y contraste de escala. No se verificó el ciclo completo del slider.

**D:** la ficha consultada identifica SOTD del 10/04/2026 y contiene el elemento “Home infinite slider”. Esa etiqueta no sustituye la comprobación de su funcionamiento completo.

**P:** traducir la relación foto dominante/metadatos compactos al portfolio y la expansión del marco al paso manifiesto→obra. No adoptar preloader obligatorio, textura, marca ni lujo parisino como identidad de Descala.

Evidencia: [Agence después de scroll](evidence/ref-mersi-agence.jpg). La home y sus dos proyectos también se capturaron y observaron en la sesión.

## R2 — PDA

Fuente: [PDA Architecture](https://pda.archi/).

**V:** apertura de arquitectura a pantalla completa con nombre distribuido horizontalmente y statement inferior. Al bajar se pasa a un campo claro con navegación compacta persistente. En proyectos, una misma fachada se vio primero grande con título encima, luego como encuadre central menor. El siguiente avance mostró la pieza anterior arriba, una imagen vertical a la izquierda y otra que entraba abajo a la derecha: continuidad a través de piezas coexistentes, no sucesión de pantallas aisladas. Textos parcialmente recortados en estados intermedios son compatibles con un reveal enmascarado; no se verificó si su implementación concreta usa `clip-path`, overflow u otra técnica. Se rechazaron cookies para despejar la lectura.

**P:** una transición de escala y una secuencia editorial de imágenes con regiones compartidas pueden resolver el vacío entre proyectos de Descala. Mantener el vínculo real a ficha y el contacto accesible. No afirmar que PDA usa Flip o un sistema específico de transiciones de ruta: eso no fue inspeccionado.

Evidencia: [coexistencia entre proyectos](evidence/ref-pda-projects.jpg).

## R3 — Bélanger Salach, 60 años

Fuente: [experiencia de aniversario](https://60.belangersalach.ca/).

**V:** introducción blanca con gran 60 tenue, silueta arquitectónica roja y botón de comienzo; progreso de carga hasta habilitarlo. Después del click, transición a fondo oscuro y archivo de edificios. En el primer tramo se vieron fotografías históricas, año 1964, identificación del edificio, una línea roja asociada al perfil construido y un mapa lineal inferior con marco indicador. El scroll desplaza las imágenes horizontalmente y cambia la relación con el contorno; el año estuvo en transición hacia 1965. Existe botón “Signature view”, pero no se probó su estado alternativo. Tampoco se recorrieron los 36 casos.

**P:** vincular una línea propia a un caso real de Descala y a sus etapas. La relación foto/dibujo es más pertinente que un SVG genérico de vivienda. No trasladar las décadas, el rojo, el archivo horizontal completo ni la carga de entrada a una landing comercial local.

Evidencia: [primer tramo y contorno](evidence/ref-belanger-timeline.jpg).

## R4 — Jesper Landberg

Fuente: [portfolio actual](https://jesperlandberg.com/).

**V:** fondo negro, retícula en perspectiva y superficies curvas con proyectos. La rueda mueve la selección lateralmente: Casa Di Solare→The Lookback→Book of Happiness. Los rótulos están ligados a cada superficie. Al activar Profile, aparece una abertura de contorno deformado sobre la galería; en el estado final el texto de perfil ocupa su interior. Se observó continuidad entre estados y conservación del contexto espacial. La deformación tiene apariencia tridimensional, pero no se inspeccionó su implementación ni se midieron FPS. No se navegó al detalle de cada trabajo ni se verificó touch.

**P:** adoptar consistencia de respuesta y continuidad de contexto como criterio de calidad. Para Descala, usar transformaciones discretas y transiciones interrumpibles. La galería curva y el portal son parte de la identidad de este portfolio; no justifican añadir WebGL a Descala.

Evidencia: [Profile abierto](evidence/ref-jesper-profile.jpg).

## R5 — Referencia adicional de Awwwards: SANTAL

Fuentes: [ficha individual](https://www.awwwards.com/sites/santal), [sitio visitado](https://santalarch.com/).

**D:** ficha con SOTD del 15/11/2026; enlaces específicos a Philosophy, Services y Contact.

**V:** gran wordmark negro que ocupa el ancho superior, índice horizontal anclado a una retícula fina y abundante espacio de lectura. Se rechazaron cookies. El scroll dejó el índice arriba y llevó a un statement central de tres líneas, con diagonales tenues que organizan el fondo. Solo se verificó apertura y primer tramo; las escenas 3D y scroll infinito mencionados por la ficha no se asumen como observados.

**P:** útil para reducir el número de recursos decorativos y hacer visible una grilla con función compositiva. En Descala puede traducirse en un índice más claro y en líneas vinculadas a estructura. No copiar el wordmark monumental ni prometer un recorrido técnico no probado.

Evidencia: [primer tramo](evidence/ref-santal-philosophy.jpg).

## R6 — Referencia adicional de Codrops: Palmer Draggable Grid

Fuentes: [artículo técnico](https://tympanus.net/codrops/2025/09/01/recreating-palmers-draggable-product-grid-with-gsap/), [demo visitada](https://tympanus.net/Tutorials/PalmerDraggableGrid/).

**V:** objetos distribuidos en una grilla amplia y escalonada sobre blanco. Click sobre Rustic Urn abre detalle a la derecha y conserva parte de la grilla a la izquierda; el objeto permanece como vínculo visual. Se observaron estado de grilla y detalle terminado, sin compra. Un primer click no produjo inmediatamente el estado final; se verificó después el panel visible.

**D:** el tutorial explica la transferencia entre posiciones con Flip y el reveal con SplitText. Esta atribución proviene del artículo, no de una deducción visual.

**P:** referencia técnica concreta para continuidad tarjeta→ficha, siempre como fase posterior. Un catálogo arrastrable de objetos no es el patrón de navegación elegido para las obras de Descala. No adoptar clones numerosos ni navegación exclusivamente por drag.

Evidencia: [grilla y detalle](evidence/ref-codrops-detail.jpg).

## R7 — Referencia adicional de GSAP Showcase: OTTO

Fuentes: [Showcase oficial, enlace OTTO](https://gsap.com/showcase/), [sitio individual visitado](https://ottoobjects.com/).

**V:** apertura con progreso de carga, luego objeto metálico de gran escala sobre fondo oscuro y encabezado estructurado. Tras avanzar se observa un campo claro con pequeñas vistas del objeto en una columna central y cotas distribuidas horizontalmente. Cambia radicalmente la escala sin cambiar el protagonista. No se probaron compra ni composición de flores, y no se atribuye el comportamiento de esas funciones al sitio.

**P:** aplicar la secuencia conjunto→detalle→dimensión a las fichas de arquitectura. El cambio de escala puede comunicar conocimiento material sin animar continuamente el texto. La fase de carga observada refuerza la decisión de evitar un preloader obligatorio en Descala. La aparición en Showcase no demuestra qué plugins usa cada escena.

Evidencia: [vistas y dimensiones](evidence/ref-otto-story.jpg).

## Comparación transversal para Descala

| Problema local | Referencia exacta | Principio transferible | Límite de la transferencia |
|---|---|---|---|
| Hero demasiado ocupado | R1 home, Hamelin/Naya | Foto dominante, metadatos compactos | Mantener propuesta local y CTA visible |
| Cambio brusco a manifiesto | R1 Agence, marco→imagen grande | Continuidad del encuadre | Una sola expansión; no preloader |
| Vacíos entre proyectos | R2 home, sección proyectos | Piezas coexistentes y variación de escala | Grilla vertical y acceso directo |
| Proceso sin evolución | R3 primer edificio/contorno | Dibujo ligado al objeto fotografiado | Un caso, cuatro pasos comprensibles |
| Interacciones inconexas | R4 Featured→Profile | Respuesta consistente y contexto conservado | Sin portal ni galería 3D |
| Retícula solo decorativa | R5 hero/primer statement | Alineaciones visibles con función | No llenar cada sección de líneas |
| Corte al abrir ficha | R6 grilla→Rustic Urn | Identidad compartida entre posiciones | Fallback de ruta normal obligatorio |
| Ficha con una sola vista | R7 objeto oscuro→vistas/cotas claras | Escala narrativa y explicación material | Sin importar el flujo de ecommerce |

## Investigación técnica y elección de herramientas

| Técnica | Fuente primaria consultada | Decisión para el plan |
|---|---|---|
| GSAP ScrollTrigger | [Documentación](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) | Coordinar la escena de proceso y una expansión; `matchMedia`, limpieza y refresh tras media/fuentes |
| SplitText | [Documentación](https://gsap.com/docs/v3/Plugins/SplitText/) | Solo títulos que lo necesiten; evaluar máscaras por línea y resplit responsive. Las cuatro líneas explícitas del hero pueden resolverse con wrappers propios |
| Flip | [Documentación](https://gsap.com/docs/v3/Plugins/Flip/) | Reservar para cambio real de disposición; no necesario en reveals ni acordeones |
| Lenis | [Repositorio oficial](https://github.com/darkroomengineering/lenis) | Condicional. Scroll nativo primero; incorporar únicamente si la prueba de sincronización demuestra mejora perceptible |
| View Transition API | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) | Investigar prototipo de transición de ruta con detección de soporte; comprobar integración real con App Router antes de elegir |
| CSS / WAAPI / IntersectionObserver | [WAAPI](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API), [IntersectionObserver](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) | Preferibles para estados locales y revelados simples; no instalar otra biblioteca general de animación |

No se instalaron dependencias de motion. La decisión principal es GSAP + ScrollTrigger para coordinación, CSS para interacción funcional y SVG propio para geometría. SplitText, Flip y Lenis tienen condiciones explícitas en el roadmap; no son requisitos automáticos. Las propuestas no dependen de Three.js, MorphSVG, Barba, un cursor personalizado o video autoplay.

## Qué falta verificar antes de producción

El comportamiento mobile y reduced motion de las referencias no se certificó. Para Descala sí se especifican alternativas propias, que deberán probarse. Tampoco se midieron los easing, tiempos exactos, peso o rendimiento de las referencias; no deben usarse como benchmarks numéricos. Las capturas fijan los estados observados en esta fecha: los sitios externos pueden cambiar.
