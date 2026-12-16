# Descala V3 — diagnóstico y dirección

15/12/2026. Inicio sobre V2 ejecutada en producción local. Sin Git en la carpeta; copia reproducible en `evidence/v3/baseline/v2-source.zip`, SHA256 `808AA955B730FB88851E9BABBAADFFB17A3F3BF8516679E169108012D4C169ED`. Descomprimir en una carpeta nueva, `pnpm install --frozen-lockfile`, build y start. Incluye medios y fuentes, excluye dependencias y caché.

## Brecha observada

Se recorrieron home y tres fichas a 1440, 768 y 390, y estados intermedios/reversa del recorrido con `scripts/v3-baseline.mjs`. Capturas y grabaciones en [baseline](../evidence/v3/baseline/). También se extrajeron muestras de ambas grabaciones V2 existentes; no se atribuye a esas muestras una revisión cuadro por cuadro de todas las grabaciones de investigación.

1. Apertura: buena foto, clara y localizada; la cursiva bajo el titular y el marco desplazado aún resultan familiares. La foto deriva al salir pero no construye el manifiesto.
2. Portfolio: tamaños distintos, pero tres composiciones sucesivas. El visitante no puede descubrir una relación general/detalle dentro de una misma obra sin cambiar de página.
3. Proceso: sitio y foto conservan árbol y encuadre. Planta y volumen aparecen como representaciones separadas; falta ensamblaje y un momento material con profundidad.
4. Ritmo: varios títulos y metadatos tienen el mismo peso. El contacto introduce otra pregunta grande sin recuperar la geometría inicial.
5. Fichas: estructura útil y honesta. La singularidad debe provenir del material disponible, sin fabricar vistas adicionales para Patio de luz.

## Dirección antes de implementar

**Una abertura en el paisaje.** El horizonte del pabellón define el sistema: líneas largas, apoyos verticales, superficies que se separan y se vuelven a reunir. No añadir diagramas sin relación con ese caso.

Paleta preservada: Paper #f2f0e9, Stone #d2cfc5, Sand #a49b8d, Olive #73786b, Charcoal #1c1d1a. Manrope construye planos tipográficos; Instrument Serif se reserva para pausas y palabras completas. Títulos a la izquierda y fotografías con bordes explícitos.

```
apertura A:  DE LA IDEA  [paisaje]
             [pabellón longitudinal]
             AL ESPACIO                 contacto

apertura B:  texto | abertura fotográfica | texto
             marco que se abre hacia el manifiesto

galería A:   tres imágenes compactas → retícula desplegada
galería B:   conjunto protagonista + detalle desplazado
             cambiar encuadre → conservar caption y link real

proceso:     terreno → planta → piezas separadas → materia → foto
```

La primera propuesta de usar cursiva al final de cada escena se descarta: repetiría V2. La identidad se concentra en el horizonte fotográfico y el ensamblaje del mismo pabellón. Los capítulos de servicios/FAQ siguen tranquilos. Mobile recibe composición propia y cinco estados completos, sin exigir fijación o control manual.

## Protección de la base

Preservar diálogo modal, contactos locales, fuentes y variantes WebP, enlaces HTML y transición nativa progresiva. Noindex, dominio vacío, sin envíos, analytics, deploy ni push. Las cifras V2 son históricas; ejecutar mediciones nuevas y reportar también regresiones.
