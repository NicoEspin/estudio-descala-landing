# V4 · Motion polish

## Tres familias

| Familia | Función | Respuesta |
|---|---|---|
| Estructural | Ensamblaje, cambio de encuadre, cubierta | `power2.inOut` para peso y anticipación; `power2.out` para apoyo. Tiempos locales distintos, sin rebote |
| Editorial | Jerarquizar conjunto/detalle y continuidad entre secciones | Scroll nativo, scrub0,35 en exposición /0,45 en recorrido /0,55 en apertura. Deriva interna lineal moderada |
| Funcional | Menú, links, reencuadre, servicios y preview | Respuesta inmediata; CSS0,25–0,28s y Flip0,85s. Reduce cambia estado directamente |

Tokens en `lib/motion.ts`. No se usa una curva única para todas las piezas. La timeline del recorrido tiene duración narrativa0–4: no es una animación de cuatro segundos ni un reloj automático.

## Coreografía

**Apertura:** intro semántica de dos líneas; fotografía disponible desde primer paint. Rueda/touch completan intro. Hero→mirada usa salida0–0,28, transformación0,28–1 y llegada del detalle material0,35–1. La segunda línea tiene menor desplazamiento para evitar invadir el CTA. La foto del manifiesto empieza a resolver antes de terminar el hero.

**Exposición:** separación de nodos `.gallery-fit` (Flip), `.gallery-reveal` (recorte), `.media-parallax` (profundidad scroll), `.media-hover` (hover). No comparten transform entre control, scroll y hover. Primer encuadre abre desde izquierda; Patio desde arriba; Horizonte desde derecha. Detalles van en contrafase según su posición. Los enlaces nunca se sustituyen por gestos.

**Conjunto/detalle:** captura de rectángulos y pie de obra, cambio real de columnas/alturas y Flip. Altura de exposición reservada en desktop. Import diferido de Flip; revisiones cancelan respuestas de imports obsoletos; pulsaciones rápidas resuelven estado final. Resize/reduce completan y limpian el tween.

**Recorrido:** planta dibujada0,15–1; despiece1,15–2; apoyos1,68–2,3, celosía1,88–2,36, cubierta2,05–2,83. Materia: suelo2,4, piedra2,45, vidrio2,58, madera2,68, cubierta2,72, sombra2,8; cada superficie tiene llegada y recorrido propios. Foto completa3,2–3,8; contorno y orientación se retiran hasta4. Se mantiene encuadre de1536×1024 y correspondencia de edificio, árbol y horizonte. No es un modelo constructivo.

**Continuidad entre secciones:** foto hero anticipa mirada; borde obras atraviesa Stone hacia servicios; regla de servicios llega al recorrido; línea del recorrido entra en estudio; cubierta del cierre empieza antes del formulario. Estas uniones son compositivas y de scroll nativo, sin paneles superpuestos que bloqueen lectura.

## Interrupción y alternativas

`useGSAP`, refs, matchMedia y scopes locales. El cambio de preferencia reduce revierte las escenas durante la sesión; cinco etapas verticales completas en touch, altura baja, reduce y sin JS. Se cancela también el frame pendiente de navegación de etapas. Sin actualización React por frame, medición por frame, ticker propio ni scroll capturado.

Menu usa dialog nativo/foco inicial/ciclo/Escape/fondo inerte/restauración; observador local actualiza capítulo solo al cruzar secciones. Preview del contacto no se anima ni se envía. View Transition entre documentos continúa como mejora progresiva del navegador.

Recorte y stroke-dash generan pintura; no se presentan como coste cero. Evidencia0/10/25/40/50/60/75/90/100, reversa, videos y trazas en [V4](../evidence/v4/). Las mediciones y compatibilidad se reportan separadamente.
