# V4 · Compatibilidad de navegadores

Pruebas automatizadas en Windows con Playwright1.66. [Resultados completos](../evidence/v4/browsers/results.json), capturas por motor y nueve estados del recorrido en la misma carpeta.

| Motor | Versión probada | Resultado |
|---|---|---|
| Chromium | 159.0.8154.6 | 77 comprobaciones aprobadas |
| Firefox | 162.0 | 77 comprobaciones aprobadas |
| WebKit | 27.2 | 77 comprobaciones aprobadas |

Matriz320/360/390/430/700/768/900/1024/1440/1920: obras, recorrido y contacto sin overflow. Ida/vuelta del recorrido en nueve posiciones, pie de galería estable, interrupción rápida, cambio dinámico a reduce, dialog modal, diez pasos de foco por teclado, Escape, scroll restaurado, capítulo actual, ancla, preview local, tres URLs directas/reload, Back, noJS y fallo de medios. No errores de página ni POST en los recorridos registrados.

## Regresión encontrada y corregida

WebKit podía omitir enlaces al avanzar Tab según su política de navegación de teclado. El trap anterior solo envolvía extremos; tres de diez movimientos perdían foco de contenido. Se corrigió `components/site-header.tsx`, handler Tab del dialog: resolver explícitamente el próximo control elegible en ambas direcciones, sin tabindex positivo. La nueva corrida completa pasa en los tres motores. [Antes de corregir](../evidence/v4/browsers/before-focus-fix.json) conserva los fallos; no se eliminaron los checks.

## Instalación y entorno

Se descargaron los navegadores oficiales con `pnpm exec playwright install firefox webkit`. Su inicio dentro del aislamiento quedaba bloqueado; la ejecución autorizada fuera de ese aislamiento resolvió el problema. No se añadieron dependencias de aplicación ni polyfills. Los avisos internos del navegador al cerrar no se contabilizan como errores de página; los listeners `pageerror` sí se conservan en el reporte.

Los tres motores detectaron clip-path, dialog y la API de View Transition. Esa detección no garantiza todas las capacidades cross-document; la ruta normal sigue funcionando si una transición no se ejecuta. Se probaron URL directa, reload y Back. No se incorporó otro router ni se hizo depender la navegación de GSAP.

## Límites

WebKit automatizado en Windows **no equivale a Safari físico**. Pendientes Safari macOS/iOS, Chrome Android real, teclado táctil, VoiceOver/NVDA y rendimiento térmico. La prueba nativa de Chrome al200% confirmó reflow sin overflow y menú/ancla; se restauró100%. Las capturas automatizadas a600/604px comprueban además la corrección de separación título/foto, sin presentarlas como un dispositivo físico.

Reproducir con servidor de producción en3004: `node scripts/v4-verify.mjs` (BASE_URL=http://localhost:3004), `node scripts/v4-browsers.mjs`, `node scripts/v4-layout-check.mjs`.
