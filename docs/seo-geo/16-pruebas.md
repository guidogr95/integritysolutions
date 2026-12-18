# Evidencia técnica y visual · 18 de diciembre de 2026

[PR 27 y comprobaciones vigentes](https://github.com/guidogr95/integritysolutions/pull/27/checks) · [Vista previa de Netlify](https://deploy-preview-27--integritysolutions.netlify.app/) · [Auditoría y reversión](11-auditoria-2026-12-18.md)

## Resultados por entorno

| Control | Resultado observado |
| --- | --- |
| Instalación | Node 24.14.0, Next.js 16.4.6. Instalación de 1.245 paquetes con el lock existente. Avisos de dependencias entre pares. Sin dependencias del proyecto añadidas. |
| Compilación y tipos | Compilación de producción y TypeScript sin errores. La primera ejecución sin identificadores públicos del CMS falló. Se repitió con las variables públicas del workflow. Contacto pasa a renderizarse por solicitud, Inicio y sitemap se revalidan cada día. |
| ESLint | Antes, 4 errores y 7 advertencias. Después, 0 errores y 4 advertencias heredadas en PostCSS, actualización del CMS, página 404 y tipos de Sanity. Permisos de CommonJS limitados a las pruebas de Node y Playwright. |
| Node | 8 de 8 en la rama. Documentos duplicados, noIndex, fechas, aniversarios, enlaces, cambios editoriales, validación y aceptación del envío con proveedor simulado. La advertencia ESM del ejecutor no interrumpió las pruebas. |
| Producción actual | Cinco páginas con HTTP 200, H1 único, canónicas propias, OG y Twitter. Cinco redirecciones históricas directas. La raíz sin www por HTTPS redirige 301 a www. HTTP sin www pasa por HTTPS sin www y luego por www. Se conserva la configuración de dominio. |
| Build local y HTTP | Cinco canónicas, metadatos y JSON-LD válidos para los contratos. Robots permite las páginas comerciales y excluye API. Verificación de Google sin cambios, Studio con noindex y servicio inexistente con 404. |
| Sitemap | Cinco URL públicas únicas. La producción aún muestra cinco fechas de abril que se pueden interpretar como ISO. En la rama se omiten. XML idéntico entre dos compilaciones independientes, incluida la combinación temporal. SHA-256 `bf05f2ad8facc9a7c81eed70eaa6da9a344e6089147117ea5e73e7df1bb1029a`. |
| Navegador local | 16 de 16. Enlaces y anclas internas, metadatos, FAQ, entrada sin JS, teclado, animación y movimiento reducido, toque móvil y cotización. El formulario se prueba sin enviar. Se inspeccionan href, texto y codificación sin contactar a terceros. |
| Compatibilidad con 26 | En un checkout temporal se aplicó el diff de 30ccba8 a la aplicación de 0bc9cf8 y se actualizó el selector de prueba de 5f29e88. El árbol coincidió con la combinación limpia calculada por Git. Build, HTTP, 10 de 10 unitarias y 21 de 21 de navegador, incluidos ambos mapas, servicio y ciudad, WhatsApp y parámetros inválidos. Estas cifras incluyen las pruebas compartidas. |
| Revisión independiente | Otro agente revisó las correcciones y recorrió dos versiones, cinco páginas, ocho anchos y ambos estados de JS. 160 combinaciones sin desbordamiento horizontal ni superposición de cifras en la versión corregida. |
| Preview | Netlify confirmó el despliegue. HTTP y la protección noindex pasaron en las cinco rutas. En la primera ejecución de navegador, 15 de 16 pasaron. La restante leía ambas variantes de cifras antes de recibir CSS. Se reprodujo la diferencia entre DOMContentLoaded y carga completa, se esperó el CSS y la prueba individual pasó. Consultar el resultado de la repetición completa y el SHA de entrega en el PR. |
| Google | [Prueba móvil oficial de la portada en producción](https://search.google.com/test/rich-results/result?id=uKVFidi6VNqThtD-7gIX1g&hl=es) del 18 dic, 02:55. Seis elementos válidos, una ruta de migas, dos negocios locales y tres organizaciones según la clasificación de la herramienta. Advertencias opcionales de imagen y rango de precios en negocios. El informe corresponde a la versión pública previa. La rama se validó por HTTP y navegador. Indexación real y métricas de campo pendientes. |

## Comparación antes y después

Base `43b0241` y código de aplicación `0bc9cf8`. Los commits posteriores al de aplicación se limitan a pruebas y documentación. Se usaron los mismos documentos públicos, Chromium 160.0.8195.19 con Playwright 1.66.0, zona America/Guayaquil, idioma es-EC y escala 1. Se recorrió cada página, se esperó a las fuentes, la decodificación de imágenes y el final de las entradas. Se desactivó la animación solo en el instante de la captura. Se repitió la apertura del menú con el puntero apartado en ambas versiones y se verificó que cada PNG completo de Inicio siguiera siendo idéntico al de su propia versión.

Los siguientes enlaces abren vistas reducidas con **antes, después y diferencias** de izquierda a derecha. Las cifras indican píxeles RGB diferentes a resolución completa, sin máscaras ni tolerancias. Se conservan 72 PNG originales en el paquete de entrega. El menú se captura sobre la portada. Las diferencias de su fondo provienen del contenido que se ve detrás del panel.

| Vista | 320 × 720 | 390 × 844 | 768 × 1024 | 1440 × 900 |
| --- | ---: | ---: | ---: | ---: |
| Inicio | [38.834](evidencia-2026-12-18/inicio-320.webp) | [38.253](evidencia-2026-12-18/inicio-390.webp) | [42.334](evidencia-2026-12-18/inicio-768.webp) | [34.686](evidencia-2026-12-18/inicio-1440.webp) |
| Polígrafo | [71.510](evidencia-2026-12-18/poligrafo-320.webp) | [69.384](evidencia-2026-12-18/poligrafo-390.webp) | [71.567](evidencia-2026-12-18/poligrafo-768.webp) | [70.929](evidencia-2026-12-18/poligrafo-1440.webp) |
| AMITAI | [73.899](evidencia-2026-12-18/amitai-320.webp) | [73.333](evidencia-2026-12-18/amitai-390.webp) | [72.626](evidencia-2026-12-18/amitai-768.webp) | [72.473](evidencia-2026-12-18/amitai-1440.webp) |
| Integrity Report | [43.226](evidencia-2026-12-18/report-320.webp) | [42.349](evidencia-2026-12-18/report-390.webp) | [43.055](evidencia-2026-12-18/report-768.webp) | [42.826](evidencia-2026-12-18/report-1440.webp) |
| Contacto | [0](evidencia-2026-12-18/contacto-320.webp) | [0](evidencia-2026-12-18/contacto-390.webp) | [0](evidencia-2026-12-18/contacto-768.webp) | [0](evidencia-2026-12-18/contacto-1440.webp) |
| Menú | [0](evidencia-2026-12-18/inicio-320-menu.webp) | [2.873](evidencia-2026-12-18/inicio-390-menu.webp) | [6.905](evidencia-2026-12-18/inicio-768-menu.webp) | [8.108](evidencia-2026-12-18/inicio-1440-menu.webp) |

- **Composición.** Las 20 capturas completas mantienen ancho y alto, fuentes, imágenes y las coordenadas de todos los elementos preexistentes instrumentados, incluidos títulos, secciones, botones, formularios, navegación y pie. Se registraron aparte los enlaces nuevos dentro de respuestas y los campos técnicos de Next de tamaño cero. Contacto coincide píxel a píxel en los cuatro anchos.
- **Excepción de contenido que afecta al ajuste de línea.** En Inicio a 320 y 390 px las etiquetas extensas hacían que las cifras saltaran de línea y la franja se superpusiera a los botones. Al acortar «Clientes» y «Años», las cifras caben en una fila y el separador superior de esa franja queda más abajo. Se mantienen posición y tamaño de los botones, límites de la portada y rejilla original. En tableta se acortan 50.000 y 7.500 a 50k y 7,5k. La comparación incluye cada píxel de estos cambios.
- **Alcance.** Las capturas completas corresponden a JS activo. El estado sin JS se comprobó con HTML, estilos calculados, teclado y navegación. La diferencia de ancho de texto frente a la caja de un correo en tableta y de la primera cifra en escritorio ya existía en la base. No produjo recorte, cruce con otra cifra ni desplazamiento horizontal del documento en las vistas comprobadas.
- **Correcciones repetidas.** Se ajustaron colisiones de cifras, entrada directa a Contacto, conservación de ediciones, navegación temprana con canónica duplicada y acceso a la respuesta de alcance. Se corrigió un selector de prueba que incluía la cuarta cifra fuera de la primera fila. No se redujeron los criterios visuales.

## Lighthouse 13.8.0

Una ejecución por combinación de página, versión y perfil sobre el servidor local de producción. Se usaron los perfiles móvil y escritorio con el mismo navegador. Las columnas de puntuación indican rendimiento, accesibilidad, buenas prácticas y SEO, sobre 100. El LCP se expresa en segundos. El CLS fue 0 en las 20 ejecuciones. El bloqueo total fue de 10 ms en Contacto móvil y 0 ms en los demás casos, en ambas versiones.

| Ruta | Móvil antes → después | LCP móvil | Escritorio antes → después | LCP escritorio |
| --- | --- | --- | --- | --- |
| Inicio | 96/93/96/100 → 96/93/96/100 | 2,7 → 2,7 | 100/93/96/100 → 100/93/96/100 | 0,7 → 0,7 |
| Polígrafo | 96/93/96/100 → 100/93/96/100 | 2,8 → 1,1 | 100/93/96/100 → 100/93/96/100 | 0,3 → 0,3 |
| AMITAI | 96/93/96/100 → 100/93/96/100 | 2,8 → 1,1 | 100/93/96/100 → 100/93/96/100 | 0,5 → 0,3 |
| Integrity Report | 96/93/96/100 → 100/93/96/100 | 2,7 → 1,1 | 100/93/96/100 → 100/93/96/100 | 0,3 → 0,3 |
| Contacto | 100/94/96/100 → 100/94/96/100 | 1,0 → 1,0 | 100/94/96/100 → 100/94/96/100 | 0,2 → 0,2 |

Estas mediciones pueden variar por red y caché. La portada móvil requiere seguimiento. Para [Core Web Vitals](https://web.dev/articles/vitals) comprobar el percentil 75 en campo por dispositivo, LCP hasta 2,5 s, INP hasta 200 ms y CLS hasta 0,1. No se midió INP de usuarios reales. Las advertencias locales incluyen el origen de desarrollo sin permiso CORS para las suscripciones de Sanity Live. No se tocó su configuración. El contraste y el área táctil de algunos controles requieren evaluación de diseño independiente. El objetivo de esta entrega es conservar la identidad y las medidas.

## Reproducción sin envíos

Usar Node 24, las variables públicas de los workflows para leer documentos publicados y un directorio temporal de herramientas de navegador. El repositorio no necesita credenciales editoriales para estas pruebas.

```sh
export NEXT_PUBLIC_SANITY_PROJECT_ID=fmq3q28r NEXT_PUBLIC_SANITY_DATASET=production
export CONTEXT=production NEXT_TELEMETRY_DISABLED=1
npm ci --no-audit --no-fund
npm run build
./node_modules/.bin/tsc --noEmit --incremental false
npm run lint
node --test tests/*.test.mjs
npm run start -- --hostname 127.0.0.1 --port 3000
```

En una segunda terminal, desde la raíz del mismo checkout.

```sh
browser_dir="$(mktemp -d)"
npm install --prefix "$browser_dir" --no-audit --no-fund playwright@1.66.0
"$browser_dir/node_modules/.bin/playwright" install --only-shell chromium
export NODE_PATH="$browser_dir/node_modules"
export SEO_TEST_ORIGIN=http://127.0.0.1:3000
python3 scripts/check-seo.py "$SEO_TEST_ORIGIN"
node --test scripts/check-office-links.cjs scripts/check-growth.cjs
export SEO_TEST_ORIGIN=https://deploy-preview-27--integritysolutions.netlify.app
python3 scripts/check-seo.py --preview "$SEO_TEST_ORIGIN"
node --test scripts/check-office-links.cjs scripts/check-growth.cjs
```

Para repetir Lighthouse con su ejecutable 13.8.0, ejecutar `lighthouse "$origen$ruta" --chrome-flags=--headless --output=json --output-path="$archivo"` y repetir añadiendo `--preset=desktop` para cada URL y versión. Conservar también la versión del navegador y el entorno. No generar contactos reales para validar el formulario.
