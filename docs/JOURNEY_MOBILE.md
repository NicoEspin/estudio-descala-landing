# Recorrido inmersivo mobile

16/12/2026. Implementación solicitada sobre la sección «De la idea al espacio»; conserva el caso conceptual y el comportamiento de escritorio.

## Contrato

- Mobile, tablet, touch y ventanas de baja altura usan un panel sticky CSS de 100dvh, con 500svh de recorrido nativo. El encabezado de la sección y su cierre permanecen en flujo.
- La misma timeline GSAP normalizada 0–4 controla terreno, planta, despiece, superficies y fotografía. Los cinco textos se relevan con opacidad y desplazamiento de 14px; indicador, navegación y semántica siguen el playhead suavizado. No hay estado React por frame ni captura de rueda/touch.
- La proporción 3:2 se conserva en todas las capas del caso: ningún crop distinto desalinea el dibujo y la fotografía. En paisaje de poca altura, texto e imagen comparten dos columnas.
- Navegación por enlaces, teclado, hash directo y regreso desde ficha. Los paneles inactivos son inert y aria-hidden; los enlaces siguen accesibles. El contenido existe en HTML del servidor.
- Reduce desde carga o durante la sesión revierte la escena a cinco pasos verticales. Sin JavaScript se conserva esa secuencia con imágenes estáticas. En zoom o alturas extremas, el panel permite scroll interno nativo para conservar acceso al contenido.
- No se agregaron paquetes ni se modificaron las otras escenas. El modo demo y noindex permanecen.

## Verificación

TypeScript (`pnpm exec tsc --noEmit --incremental false`) y `pnpm build`: aprobados. Pruebas sobre `pnpm start`, puerto temporal 3011.

Chromium: 320×568, 360×740, 390×844, 430×932, 700×900, 768×1024, 900×900, 1024×768, 1440×900, 1920×1080 y 844×390. Sin desborde horizontal; los paneles compactos caben en su viewport sin scroll interno en esta matriz. Escenas 0/25/50/75/100%, avance y reversa, cambios rápidos, navegación manual, URL directa, reduce dinámico, sin JS, teclado, emulación touch, rotación y Back: aprobados. Zoom CSS 200%: navegación alcanzable mediante scroll interno; no equivale a una medición del zoom nativo de todos los navegadores.

WebKit: URL directa a Materia, escena compacta y ausencia de overflow a 390×844, con captura revisada. Firefox no pudo validarse: el ejecutable local falló con `Target crashed` al crear la página. No se probaron dispositivos físicos ni las barras dinámicas de Safari/iOS, ni se midieron FPS o CWV.

Evidencia:

- [Matriz y estados](evidence/journey-mobile/report.json)
- [Touch, teclado, zoom y Back](evidence/journey-mobile/interactions.json)
- [Video de avance y reversa](evidence/journey-mobile/touch-forward-reverse.webm)
- [Mobile 390](evidence/journey-mobile/390x844-midpoint.png), [320](evidence/journey-mobile/320x568-midpoint.png), [paisaje](evidence/journey-mobile/844x390-midpoint.png), [WebKit](evidence/journey-mobile/webkit-390.png), [escritorio](evidence/journey-mobile/1440x900-midpoint.png)

Scripts reproducibles: `node scripts/journey-mobile-check.mjs` y `node scripts/journey-mobile-interactions.mjs`, con producción escuchando en 127.0.0.1:3011. Utilizan los navegadores ya disponibles en el entorno local.
