# Estudio Descala — guía para agentes

## Objetivo y alcance

Construir una web editorial de arquitectura específica de Descala: **«De la idea al espacio»**, con relación demostrable entre territorio, decisiones y obra. Comunicar en español de Argentina. Priorizar contenido, composición, accesibilidad y claridad del contacto; el motion debe explicar el relato.

Trabajar dentro del pedido vigente. La existencia de un backlog o de skills instaladas no autoriza a implementar toda la V2, instalar dependencias ni publicar. Cuando el usuario solicite implementación, avanzar con las decisiones técnicas reversibles necesarias; las restricciones de los documentos a la *fase de auditoría* no son un bloqueo permanente a nuevos pedidos.

## Contexto y fuentes

Leer al comenzar una tarea de diseño o implementación:

- [CREATIVE_AUDIT](docs/CREATIVE_AUDIT.md): diagnóstico, problemas observados y evidencia.
- [IMPLEMENTATION_PLAN](docs/IMPLEMENTATION_PLAN.md): dirección propuesta, dependencias y criterios por fase.
- [CONTENT_STATUS](CONTENT_STATUS.md): datos confirmados, contenido conceptual y material pendiente.

Según la tarea, consultar [REFERENCE_ANALYSIS](docs/REFERENCE_ANALYSIS.md) para referencias y [MOTION_ROADMAP](docs/MOTION_ROADMAP.md) para contratos M01–M12. `DESIGN_SYSTEM.md` y `MOTION_PLAN.md` describen V1: ante discrepancias de dirección, usar la revisión de `docs/` y contrastar siempre el comportamiento con el código actual. Los planes describen trabajo futuro, no funcionalidades verificadas.

## Skills: selección obligatoria por tarea

Antes de actuar, abrir el `SKILL.md` correspondiente y seguir sus referencias pertinentes. Anunciar brevemente el primer uso de cada skill en la conversación. Cargar solo las skills necesarias para la tarea; no leer todos sus archivos ni aplicar todas sus reglas indiscriminadamente.

| Tarea | Skill local | Uso en Descala |
|---|---|---|
| Diseñar o recomponer UI | [frontend-design](.agents/skills/frontend-design/SKILL.md) | Hero, retícula editorial, tipografía, portfolio y fichas. Elaborar una dirección breve antes de cambios visuales amplios y revisar capturas. |
| Escribir, revisar o refactorizar React/Next.js | [vercel-react-best-practices](.agents/skills/vercel-react-best-practices/SKILL.md) | Fronteras servidor/cliente, bundle y renderizado. Leer las reglas relacionadas con el problema concreto. |
| Integrar GSAP con React | [gsap-react](.agents/skills/gsap-react/SKILL.md) | Refs, scope, ciclo de vida, SSR y limpieza al desmontar. |
| Animar según scroll | [gsap-scrolltrigger](.agents/skills/gsap-scrolltrigger/SKILL.md) | M03/M05/M08, inicio/fin explícitos, refresh y reversa. Combinar con `gsap-react`. |
| Implementar o revisar motion significativo | [gsap-performance](.agents/skills/gsap-performance/SKILL.md) | Coste de layout/paint, lecturas y escrituras DOM, trabajo simultáneo y trazas cuando corresponda. |
| Auditar UI, UX o accesibilidad | [web-design-guidelines](.agents/skills/web-design-guidelines/SKILL.md) | Leer su `references/command.md` local antes de cada revisión. Reportar hallazgos con archivo y línea. |
| Verificar interacciones en navegador | [webapp-testing](.agents/skills/webapp-testing/SKILL.md) | Playwright para foco, menú, overflow, anclas, proceso y contacto. Ejecutar `--help` de sus helpers antes de usarlos. |
| Buscar una capacidad que falta | [find-skills](.agents/skills/find-skills/SKILL.md) | Buscar y verificar opciones; evitar instalaciones redundantes. |

Las instrucciones del usuario y el alcance de esta guía prevalecen sobre recomendaciones genéricas de las skills. Instalar una skill no instala GSAP, `@gsap/react`, Playwright ni navegadores. Verificar disponibilidad antes de invocarlos. Si una referencia menciona otra skill ausente, señalarlo cuando sea relevante y usar documentación oficial; no fingir que está instalada.

## Stack y organización

- Next.js App Router, React 19, TypeScript y Tailwind CSS 4; comprobar versiones actuales en `package.json`. Conservar el stack.
- `app/`: rutas, layout, metadata, robots/sitemap y tokens/estilos globales en `app/globals.css`.
- `components/home-page.tsx`: composición de home. `site-header.tsx`: navegación. `interactive-sections.tsx`: agrupación actual de interacciones, candidata a dividir según la tarea.
- `content/site-content.ts`: contenido y proyectos. `config/site.ts`: canales, dominio y modo demo. `app/proyectos/[slug]/page.tsx`: fichas.
- Mantener Server Components por defecto y aislar estado/efectos en islas cliente pequeñas. No hidratar toda la home para coordinar animaciones.
- Reutilizar primitivas existentes cuando sirvan. Evitar abstracciones, CMS, routers o bibliotecas adicionales sin una necesidad concreta. No borrar componentes por parecer sin uso sin revisar importaciones.
- Usar pnpm según `packageManager` y conservar `pnpm-lock.yaml`. No crear un segundo lockfile ni actualizar dependencias ajenas al alcance.

## Dirección visual y contenido

- Conservar como base Manrope, Instrument Serif y la paleta Paper/Stone/Sand/Olive/Charcoal. Probar jerarquías y cortes antes de sustituir fuentes o sumar familias. Serif selectiva; evitar el mismo remate cursivo en todos los títulos.
- Fotografías protagonistas, crops por breakpoint y grilla con posiciones explícitas. El vacío debe tener función compositiva. Referencias como MERSI, PDA y Bélanger aportan principios; no copiar sus identidades.
- Resolver primero la lectura estática. Orden de trabajo: contenido y layout → base responsive/accesible → prototipo del proceso M08 → motion editorial → conversión y lanzamiento dentro del alcance solicitado.
- Proyectos, imágenes, servicios y textos actuales incluyen material conceptual. No inventar obras, equipo, métricas, testimonios, credenciales, alcances o datos de contacto. Mantener su condición de demo visible hasta contar con material autorizado.
- En M08, sitio, plano, volumen y foto deben pertenecer al mismo caso. Un prototipo conceptual debe identificarse como tal. Ninguna skill reemplaza el material real del estudio.
- Mantener modo demo, `noindex` y dominio vacío mientras no haya una decisión de publicación y datos confirmados. Abrir WhatsApp no equivale a enviar ni recibir una consulta. No registrar texto libre del brief en analytics.

## Contrato de motion y accesibilidad

- Seguir los contratos de `MOTION_ROADMAP.md`; concentrar el lenguaje en tres gestos principales. Scroll nativo por defecto. Lenis y transición tarjeta→ruta son opcionales sujetos a prueba; no añadir WebGL o un router adicional por estética.
- CSS/WAAPI para feedback sencillo de menú, acordeones, FAQ y formulario. Incorporar GSAP/ScrollTrigger cuando el prototipo lo justifique. SplitText y Flip requieren una necesidad específica.
- Separar nodo de layout, máscara y capa transformable. Usar refs o `data-motion` existentes verificados; no asumir que `project-track` u otros selectores documentados existen. Hover y scroll no deben escribir el mismo transform.
- GSAP solo en cliente, con scope y limpieza de contextos, timelines, triggers, listeners y callbacks propios. Probar desmontaje y regreso desde fichas. No actualizar estado React por frame ni medir layout en cada frame.
- Respetar `prefers-reduced-motion` desde la carga y al cambiar durante la sesión. En mobile/reduce, M08 muestra cuatro pasos verticales completos, sin pin/scrub obligatorio. El contenido esencial y los enlaces deben estar disponibles si JS o una animación fallan.
- Menú con foco inicial y contenido, Escape, retorno de foco, fondo inerte y restitución de scroll. Controles nativos, foco visible, nombres accesibles y estados ARIA coherentes. No depender de hover ni capturar rueda/touch.
- Resolver overflow en su origen (`min-width`, columnas, tamaños intrínsecos); no taparlo mediante overflow global. Objetivos: cuerpo mobile 15–16 px, campos 16 px, targets 44 px y uso a 200% de zoom.

## Verificación y entrega

Adaptar las comprobaciones al riesgo y a los archivos modificados. Para cambios solo documentales, verificar enlaces y coherencia; no ejecutar builds ni crear tests sin motivo.

Para cambios de aplicación:

```powershell
pnpm exec tsc --noEmit --incremental false
pnpm build
```

Usar `pnpm dev` para iterar y `pnpm start` tras un build para validar producción. No hay scripts de lint/test declarados actualmente; no afirmar que se ejecutaron. Revisar `package.json` si esto cambia. Ante un fallo por descarga de fuentes o herramientas faltantes, distinguirlo de un error de código y explicitar qué quedó sin validar.

- Layout: capturas de secciones afectadas a 1440 y 390 px, más extremos pertinentes. Para cambios globales usar la matriz 320/360/390/430/700/768/900/1024/1440/1920; comprobar `scrollWidth <= clientWidth`, zoom y crops.
- Interacciones: teclado, apertura/cierre rápido, Escape, anclas, Back y URL directa según el cambio. Tests de comportamiento útil, sin fijar cada clase CSS o duración.
- Motion: estados 0/25/50/75/100%, reversa, scroll rápido, resize, navegación por ancla, reduce y fallo de media/JS. Revisar el recorrido, no solo el hero final.
- Rendimiento: comparar baseline y resultado de producción bajo condiciones equivalentes. Los presupuestos del roadmap son objetivos; no presentar puntuaciones, FPS o CWV como medidos sin evidencia. Verificar variantes de imagen y fuentes realmente solicitadas en red.
- Guardar evidencia relevante en `docs/evidence/` con nombres claros. Cerrar solo los servidores y procesos temporales iniciados para la tarea.

Al entregar, indicar qué cambió, por qué, qué se verificó y qué sigue pendiente. Actualizar documentación si cambia un contrato, el estado del contenido o una decisión del plan; no marcar tareas completas por haber instalado una skill.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
