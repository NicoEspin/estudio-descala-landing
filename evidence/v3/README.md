# Descala V3 — evidencia y reproducción

[Comparativa navegable V2/V3](comparison.html). Permite alternar desktop/mobile y reproducir apertura/recorrido. Se usan capturas reales, sin retoques.

- `baseline/`: copia reproducible V2 con medios y fuentes, hash en el diagnóstico; capturas y revisión de home/tres fichas en1440/768/390; tres Lighthouse nuevos antes de cambios.
- `prototypes/`: seis HTML aislados, capturas0/25/50/75/100 y reversa en1440/390, grabaciones y resultados. Three es solo un experimento de desarrollo.
- `iteration-1/` y `iteration-2/`: estados y defectos intermedios conservados para revisión.
- `verification/`: matriz, estados, fallos controlados, resultados de101 comprobaciones y observación de zoom nativo200% restituyendo100%.
- `final/`: home/fichas desktop/mobile, tours completos y cortes individuales de hero, apertura→mirada, portfolio, recorrido, menú mobile, contacto y transición entre rutas.
- `performance/`: tres corridas finales JSON/HTML, corrida anterior a la corrección de accesibilidad, traza CDP, coste de scroll y comparación de recursos.

Aplicación: `pnpm build`, `pnpm start --port 3001`.

Pruebas: `node scripts/v3-verify.mjs`. Capturas: `node scripts/v3-capture.mjs`. Laboratorio: `node scripts/v3-lab.mjs`, abrir `http://127.0.0.1:3002/lab/index.html`; su verificación se ejecuta con `node scripts/v3-prototypes.mjs`.

Mediciones sin otras capturas/builds simultáneos: en PowerShell, `$env:PERFORMANCE_OUT='evidence/v3/performance'`; `node scripts/performance.mjs nueva-corrida http://127.0.0.1:3001/`. Traza: `node scripts/v3-trace.mjs`. El generador del reporte usa los directorios baseline/performance y performance/final: `node scripts/v3-report.mjs`.

Scripts usan el Chromium1255 instalado en esta máquina. Performance admite CHROME_PATH; ajustar la ruta de otros scripts para otro entorno. Firefox/WebKit no están instalados. Los controles nativos de Chrome confirmaron200%; sus capturas están en la sesión y sus valores en verification/native-zoom.json. No se declara prueba en Safari físico ni lector de pantalla real.

Los videos son muestras de revisión, no benchmarks de FPS. El modelo, sitio, fotos, diagramas y textos institucionales no acreditan obras reales de Descala. Sin deploy, push, indexación ni consultas enviadas.
