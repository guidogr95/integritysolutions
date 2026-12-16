# Registro de cambios y validación

Rama local `feat/seo-technical-foundation`. Base de comparación `9b7d766` de `master`. El build final se verificó localmente sobre el dataset publicado de Sanity mediante lecturas anónimas.

## Antes y después

| Comprobación | Base y producción observada | Rama local |
| --- | --- | --- |
| Inicio | Título truncado, descripción antigua sin foco por sede y tarjeta sin imagen. | «Evaluación de integridad en Ecuador \| Integrity Solutions» y descripción de servicios corporativos en Ecuador y ambas sedes. OG/Twitter con la misma imagen de marca. |
| Contacto y tres fichas | La marca se repetía en varios títulos. Había diferencias entre tarjetas y el estado de AMITAI en el dominio público y en el build base. | Cinco títulos únicos en la muestra, una mención de marca por título, una descripción y canonical por página. Metadatos OG/Twitter coherentes. |
| Sitemap | Cinco destinos con un único timestamp de generación. | Cinco canonicals activos y fechas reales de sus documentos. Se comprobaron las exclusiones `noIndex` con datos sintéticos. |
| 404 y entradas históricas | Cinco URLs históricas con equivalente vigente devolvían 404. Las 404 heredaban el canonical de Inicio. | Cinco redirecciones 308 a páginas 200. Las URL desconocidas y las de Seguridad Vial devuelven 404 sin canonical de Inicio. |
| Verificación de Google | Etiqueta presente y archivo de verificación HTTP 404. | Etiqueta presente y archivo 200 con contenido idéntico al de Git en la revisión base. |
| Entidades | `ProfessionalService` con dos direcciones, logo 404 y proveedor independiente en cada ficha. | `Organization`, dos `LocalBusiness`, `Service` con proveedor por ID y `BreadcrumbList` en las tres fichas. |
| Studio y robots | Studio 200 con canonical heredado de Inicio. | Studio conserva 200, sin ese canonical y con `X-Robots-Tag: noindex, nofollow`. Robots permite leer el `noindex` de Studio y mantiene el bloqueo de `/api/`. |

## Archivos

| Archivo | Motivo |
| --- | --- |
| `src/lib/seo.ts` | URL canónica, normalización del título y tarjetas para las rutas comerciales. |
| `src/app/page.tsx`, `src/app/contacto/page.tsx`, `src/app/servicios/[slug]/page.tsx` | Metadatos por página y uso del campo de indexación. Ajuste de migas y proveedor de las fichas. |
| `src/app/layout.tsx`, `src/components/seo/JsonLd.tsx` | Metadatos globales mínimos y grafo de empresa y sedes. Serialización JSON-LD con escape de apertura HTML para campos de CMS. |
| `src/lib/sanity/queries.ts`, `src/app/sitemap.ts` | Lectura de `defaultSeo`, consulta compacta de documentos publicados, exclusión de noindex y fechas de origen. |
| `src/app/robots.ts` | Origen compartido para la URL de sitemap. |
| `next.config.ts` | Redirecciones permanentes y cabecera de Studio. |
| `google5e128371297fad39.html` → `public/google5e128371297fad39.html` | Mover los bytes originales a la ruta servida por Next.js. |
| `package.json`, `package-lock.json`, `eslint.config.mjs` | CLI ESLint, preset flat de Next 16 y adaptador `@eslint/compat` para sus reglas antiguas. |
| `docs/seo-geo/` | Auditoría, benchmark, estrategia, analítica, propuesta editorial y hoja de ruta. |

## Evidencia de ejecución

| Prueba | Resultado |
| --- | --- |
| Dependencias | `npm ci` completado desde el lock actualizado. Las declaraciones de compatibilidad de los plugins de Next aún generan advertencias con ESLint 10. Las reglas cargan mediante `@eslint/compat` 2.1.1. |
| Producción y tipos | `npm run build` pasó en los builds base y final con Next 16.2.2. Next completó la generación estática y el build sirvió los cinco documentos comerciales. `tsc --noEmit --incremental false` pasó. |
| Lint | `next lint` dejó de ser un comando válido. Con presets flat, ESLint 10.1.0 y el adaptador oficial, el lint de todos los archivos de código modificados pasó. `npm run lint` repo completo devolvió un error de `react-hooks/set-state-in-effect` en `PageTransitionOverlay.tsx` y siete advertencias, todos reproducidos en el checkout base con el mismo linter. |
| Pruebas existentes | El repo carece de script `test` y no contiene una suite ejecutable. Se comprobó aparte con fixtures temporales la política noindex de Inicio/Contacto/Servicio, el sitemap con duplicados o fechas ausentes/inválidas, títulos con marca repetida, acentos de URL y ausencia de imagen. |
| HTTP y HTML | Cinco rutas canónicas 200, cinco 308 con destinos comprobados, 404 reales en las muestras y cabecera de Studio. Se parseó sitemap XML y se comprobó el canonical/OG/Twitter y la etiqueta de Google en cada HTML. |
| JSON-LD, enlaces e imágenes | JSON parseable y tipos, posiciones de migas e IDs relacionados comprobados en los cinco documentos. Doce enlaces internos y fragmentos válidos. Cuatro imágenes sociales únicas, cada una 200 y JPEG de 1200 × 630. |
| Contenido y responsive | Playwright/Chrome en 1440 × 1000 y 390 × 844. Las cinco rutas mostraron el mismo contenido principal, encabezados, enlaces, alto, secciones y campos requeridos, sin desbordamiento horizontal. Capturas de Inicio, Contacto y Polígrafo en ambos tamaños. Los seis pares de capturas del área visible coincidieron píxel a píxel después de que terminaron las animaciones de entrada. El botón del menú móvil se expandió en la ejecución final. |
| Formulario y Sanity Live | Se verificaron presencia del formulario, etiquetas y campos. La entrega de Resend y el entorno móvil físico quedaron sin ejecutar. Sanity Live en el navegador local registró CORS en ambos estados. |
| Integración remota | Este registro describe el cierre local previo al PR. La revisión remota se sigue en GitHub Actions y en los checks del PR. Si el proveedor comparte un Deploy Preview, se valida su URL y su cabecera de indexación. |

### Lighthouse local de portada

Una ejecución por perfil para la base y el build final con Chrome y Lighthouse 13.8.0. Referencia PageSpeed histórica proporcionada, 98/100 móvil y 100/100 escritorio. Las medidas locales son de laboratorio.

| Perfil | Rendimiento base → final | Accesibilidad base → final | LCP base → final | CLS base → final |
| --- | --- | --- | --- | --- |
| Móvil | 94 → 95 | 93 → 93 | 3,09 s → 2,87 s | 0 → 0 |
| Escritorio | 100 → 100 | 93 → 93 | 0,72 s → 0,72 s | 0 → 0 |

Auditorías de contraste y tamaño de los objetivos marcadas en ambos estados. La puntuación y el tiempo pueden variar entre corridas y redes. Quedan pendientes los datos de campo y una auditoría manual completa de accesibilidad.

## Decisiones y riesgos

- Se mantuvo la versión de ESLint del repo. Se podrá retirar la adaptación cuando los plugins bloqueados ofrezcan soporte directo para su API. [Adaptador oficial de ESLint](https://eslint.org/blog/2024/05/eslint-compatibility-utilities/)
- Se usó el catálogo publicado y la información de Contacto para el grafo. Las omisiones de horarios, direcciones adicionales, certificaciones y valoraciones siguen los datos verificables disponibles.
- El sitemap usa el documento principal y cache con revalidación diaria. Las ediciones del encabezado/pie compartidos quedan fuera de su `lastmod`. Comprobar invalidación ante una edición real en un entorno de prueba antes de prometer propagación inmediata.
- El encabezado `noindex` de Studio se comprueba en `/studio` y `/studio/structure`. El rastreo permite leer esa directiva. El acceso a la edición sigue sujeto a la autenticación de Sanity.
- El grafo omite WhatsApp y el enlace anterior de LinkedIn en `sameAs`. El PR #22 aporta el perfil corregido al origen de datos.
- Se conservaron código visible, CSS, fotos, navegación, animaciones, formularios y textos comerciales. Los cambios visibles en buscadores o al compartir enlaces son los metadatos previstos por el encargo.

## Base de revisión

El PR #20 toma como base el commit aprobado del PR #22. El layout conserva el grafo SEO y obtiene los perfiles y oficinas de la configuración que aplica los datos de contacto de #22. El orden de revisión e integración es #22, #20 y #23. Tras integrar cada base, confirmar la rama de destino del PR siguiente y repetir sus checks si se cambia.
