# Descala · V4

16/12/2026. Integrada y funcional en el proyecto existente. Sin deploy, push remoto, cambios de stack ni dependencias nuevas de aplicación. [Comparación](../evidence/v4/comparison.html).

## Cambios

- Apertura más fotográfica, salida en tres fases y llegada anticipada del detalle material. Caption separado del título durante el scroll; posición mobile calculada por escala tipográfica.
- Portfolio con encuadre progresivo distinto por pieza, profundidad interna y detalle en contrafase. Flip manual conservado y pie desktop estable mediante altura reservada.
- Recorrido con jerarquía de líneas, apoyos/celosía/cubierta secuenciados y cinco superficies materiales del mismo pabellón. Sombra acotada, juntas y convergencia a la foto original. Cinco pasos verticales completos en mobile/reduce.
- Estudio más editorial y preguntas domésticas concretas, manteniendo declaración conceptual. Fichas con títulos/portadas diferenciados. Cierre mobile más compacto y formulario más próximo.
- Menú con capítulo actual y corrección de Tab en WebKit, conservando dialog, Escape, fondo inerte y restitución de foco/scroll. Cancelación del frame pendiente de navegación del recorrido.
- Capas de láminas estáticas seleccionadas desde servidor: cada etapa incluye únicamente sus medios y trazos visibles. La escena animada conserva todas las capas; se reduce markup sin cambiar contenido o fallback.

## Verificación

TypeScript sin emisión y build de producción aprobados. Suite original101 checks preservada, más dos aperturas de motor:103 aprobadas. Matriz adicional77 por motor en Chromium159, Firefox162 y WebKit27.2:231 aprobadas. Ocho comprobaciones del ajuste final título/foto/caption. Nueve checkpoints de apertura/recorrido y cada pieza de portfolio, reversa, dos velocidades, noJS/media fallida, reduce dinámico, tres fichas directas/reload/Back y contacto local sin POST.

Lighthouse: tres corridas de producción antes y después, con medianas, transferencia y límites en [reporte](V4_PERFORMANCE_REPORT.md). No se reutilizan resultados históricos como prueba de V4. [Compatibilidad](V4_BROWSER_COMPATIBILITY.md), [revisión visual](V4_VISUAL_REVIEW.md), [brechas](V4_REMAINING_GAPS.md).

## Conservado

Fuentes locales, variantes WebP, modo demo, noindex/nofollow, robots cerrado, dominio/contacto vacíos y ausencia de analytics. Sin nueva fotografía ni pruebas institucionales inventadas. No WhatsApp, endpoint ni recepción real de consultas. Los archivos V3 y su [backup](../evidence/v4/baseline/v3-source.zip) se conservan.

## Reproducción

`pnpm build`, `pnpm start --port 3004`. Para revisar evidencia: abrir el HTML local o `node scripts/v4-evidence-server.mjs` y visitar `/v4/comparison.html` en localhost3002. Scripts de verificación `v4-verify`, `v4-browsers`, `v4-layout-check`; captura `v4-capture`, `v4-scenes`; coste `v4-trace`; Lighthouse `performance.mjs` con PERFORMANCE_OUT=evidence/v4/performance. Las ejecuciones Firefox/WebKit requirieron salir del aislamiento de procesos del entorno.
