# Descala — laboratorio V3

Seis prototipos ejecutables independientes, antes de su selección e integración. [HTML y capturas](../evidence/v3/prototypes/). Reproducir: `node scripts/v3-lab.mjs`, abrir `http://127.0.0.1:3002/lab/index.html`. `node scripts/v3-prototypes.mjs` registra 0/25/50/75/100%, reversa y cambio de detalle en 1440 y 390. Los sliders son controles de laboratorio, no el flujo de la web final.

| Prueba | Hallazgo visual | Selección / rediseño |
|---|---|---|
| Hero A, tipografía arquitectónica | La imagen longitudinal organiza dos líneas distantes. El texto superpuesto sobre piedra tiene contraste irregular | Elegido, corrigiendo la superposición: fotografía entre planos tipográficos, caption independiente y CTA inferior |
| Hero B, abertura espacial | Máscara que abre de un recorte central a un campo ancho; el título blanco pierde legibilidad fuera de la máscara | Descartado: recorta demasiado la arquitectura y depende de superponer texto |
| Gallery A, retícula viva | Tres imágenes simultáneas, distintas profundidades; el ancho de cada una reduce la lectura del pabellón | Se conserva desplazamiento diferencial, se descarta la retícula compacta de tres obras |
| Gallery B, exposición | Protagonista y pieza secundaria; acercamiento dentro de home | Elegido y desarrollado con pares propios por caso y Flip cargado bajo demanda. Patio usa un diagrama, no una segunda foto inventada |
| Journey A, SVG y capas | Cubierta separada conserva líneas del edificio y encuadre del sitio | Elegido. Integración añade basamento, apoyos, celosía, guías, cinco pasos y ventana material con la misma fotografía |
| Journey B, Three.js procedural | Profundidad volumétrica real, techo elevado y frente transparente. Cámara/iluminación difieren de la foto; el paso final se percibe como un cambio de representación | Descartado por correspondencia espacial y acabado material. No se descarta por ser 3D ni únicamente por coste |

El prototipo Three usa 0.187.0 como dependencia de desarrollo, tres materiales opacos y uno transparente, cajas procedurales del mismo esquema longitudinal, cámara perspectiva, DPR limitado a 1,5 y render bajo demanda. Libera recursos al salir. **No es un modelo técnico exacto.** Los módulos se sirven sin compresión en el laboratorio: sus bytes no representan el coste de un bundle optimizado. No hay Three, texturas, modelos ni loop WebGL en la aplicación elegida.

La revisión no asigna puntuaciones de calidad al simple hecho de existir un prototipo. La apertura A y SVG A también tenían defectos y se rediseñaron durante la integración. Capturas iniciales se conservan para hacer visibles esas decisiones. La galería infinita, múltiples modos, cursor contextual, Lenis y reemplazo del router se descartan porque no mejoran la exploración de tres casos conceptuales.
