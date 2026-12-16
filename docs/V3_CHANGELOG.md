# Descala — V3 changelog

Implementación local integrada sobre V2. Sin deploy ni push. Propuesta comercial privada; imágenes, proyectos y geometrías conceptuales identificados.

## Resultado

Cuatro momentos distintos: apertura tipográfica alrededor de un horizonte fotográfico; portfolio con cambio conjunto/detalle; ensamblaje arquitectónico de cinco estados; cierre que recupera la cubierta del pabellón. El stack, rutas, recursos optimizados y mecanismos funcionales V2 se conservan.

| Cambio | Motivo | Implementación |
|---|---|---|
| Apertura y mirada como escena compartida | La deriva independiente de V2 no construía una relación con el capítulo siguiente | Nuevo layout, límites de ancho/alto del titular y una timeline local; fotografía visible desde carga |
| Portfolio transformable | Descubrir otra escala sin abandonar home | Pares específicos, botón nativo, Flip diferido y fallback inmediato. Scroll y Flip escriben en wrappers distintos |
| Cinco momentos del pabellón | Explicar cómo la geometría adquiere profundidad y materia | Territorio, geometría, estructura, materia y habitar; SVG por piezas y recorte fotográfico del mismo caso |
| Continuidad entre capítulos | Evitar una nueva entrada genérica por sección | Foto/trazo hacia mirada, borde de obras hacia servicios y línea compartida servicios/recorrido |
| Contacto recompuesto | Concluir el relato y mantener consulta directa | Cubierta dibujada y título a ancho completo; formulario opcional y preview local intactos |
| Fichas por composición | Dar peso propio al material de cada exploración | Pabellón panorámico, Patio desplazado/vertical y Horizonte escalonado, manteniendo estructura reusable |
| Correcciones de accesibilidad | Recuperar gate 100 después de una regresión detectada | Retiro del adorno de bajo contraste y nombre accesible del wordmark coincidente con texto visible |

## Cambios técnicos

Nuevo controlador `components/motion/gallery-motion.tsx`. `HeroScene` ahora contiene hero y manifiesto; home y portfolio conservan contenido de servidor. `JourneyStage` añade material y la secuencia tiene cinco pasos, con hashes anteriores conservados. `app/v3.css` contiene la dirección nueva después de estilos existentes. `lib/motion.ts` añade token de reencuadre. Three 0.187.0 se incorpora solo como devDependency para el experimento obligatorio; el código de aplicación no lo importa. pnpm-lock es el único lockfile.

Nuevos scripts de baseline, laboratorio, captura de prototipos, verificación, captura final, traza y reporte. Performance acepta un directorio de salida por variable, manteniendo el valor previo para reproducción V2. No se añadieron framework, router, CMS, analytics o backend.

## Comprobaciones

TypeScript y build de producción aprobados. 101 comprobaciones funcionales aprobadas: matriz 320–1920, cinco etapas y reversa, anclas, teclado, menú/foco/Escape, cambio rápido de encuadre, reduce dinámico, rutas y Back, baja altura, lectura sin JS, fallo de medios y contacto sin envíos. Tres Lighthouse finales: Performance99 y accesibilidad100; mediana LCP2,11s, CLS0, TBT32ms. La transferencia inicial observada baja27,44% respecto de V2 medida nuevamente en esta sesión.

No hay scripts de lint/test declarados: se usaron comandos TypeScript/build y scripts Playwright específicos. No se afirma validación Firefox/WebKit o Safari físico; los ejecutables no están disponibles. Zoom nativo 200% se confirmó desde el menú de Chrome, con navegación y preview utilizables y sin overflow; se restituyó100%. Siguen pendientes lectores de pantalla físicos y contenido real autorizado.

## Revisión y reproducción

- [Comparativa visual V2/V3](../evidence/v3/comparison.html).
- [Diagnóstico](V3_CREATIVE_GAP_ANALYSIS.md), [experimentos](V3_EXPERIMENTS.md), [referencias](V3_REFERENCE_APPLICATION.md).
- [Revisión visual](V3_VISUAL_REVIEW.md), [performance](V3_PERFORMANCE_REPORT.md), [scorecard interna](V3_CREATIVE_SCORECARD.md).
- [Sistema visual](DESIGN_SYSTEM.md), [motion](MOTION_PLAN.md), [contenido](CONTENT_STATUS.md).

Ejecutar `pnpm dev --port 3001` para iterar; `pnpm build` y `pnpm start --port 3001` para producción local. La copia V2, con medios y fuentes, está en `evidence/v3/baseline/v2-source.zip`. El laboratorio se inicia con `node scripts/v3-lab.mjs`; no se publica ni forma parte de rutas de Next.

