# Auditoría SEO y GEO de Integrity Solutions en Ecuador

15 de diciembre de 2026. Base `master` en `9b7d766`. Se revisaron el HTML servido, robots.txt, sitemap, rutas históricas, el contenido publicado de Sanity y las vistas previas de GitHub. La fecha de inicio del seguimiento será la del despliegue público aprobado.

## Auditoría inicial y resultado esperado en producción

| Área | Sitio publicado al inicio | Corrección validable en los PR |
| --- | --- | --- |
| Descubrimiento | Las cinco páginas comerciales devuelven 200. Variantes de la raíz convergen en `https://www.integritysolutions.ec/`. Cinco URL de la web anterior devuelven 404. | #20 redirige en un salto `/index.html`, `/contact.html`, `/poligrafo.html`, `/integrityreport.html` e `/integritest.html` a sus páginas equivalentes. |
| Sitemap | Cinco entradas con la misma fecha sintética de regeneración. | #20 conserva las URL canónicas, usa fechas del CMS publicado y excluye contenido marcado como `noIndex`. |
| Metadatos | El título de la portada termina en «Talento H». Algunos títulos interiores repiten la marca. Contacto carece de URL e imagen sociales. | #20 corrige el título de inicio, distingue portada y servicio de Polígrafo y alinea canonical, Open Graph y Twitter. |
| Entidad | El JSON-LD usa un logo que devuelve 404 y confunde la empresa con sus ubicaciones. | #20 crea una entidad `Organization`, dos entidades `LocalBusiness` respaldadas por los datos públicos, y vincula con la empresa los servicios. Este PR vincula cada sede con su sección de contacto. |
| Contacto local | Los enlaces comerciales actuales resuelven. El pie identifica ambas ciudades, y Contacto carece de destinos directos para cada sede. | Este PR reutiliza los nombres visibles como enlaces a `/contacto#oficina-quito` y `/contacto#oficina-guayaquil`. Las anclas figuran en HTML servido y en los datos estructurados. #22 actualiza la dirección de Guayaquil, LinkedIn y los correos comerciales. |
| Studio y verificación | `/studio` devuelve 200 sin `noindex` y robots bloquea sus rutas hijas. El archivo de verificación de Google devuelve 404. | #20 aplica `X-Robots-Tag: noindex, nofollow` a Studio y a las vistas previas, permite que el crawler lea la directiva de Studio y restaura el archivo de verificación. Sanity conserva su autenticación. |

La cobertura técnica incluye rutas públicas, redirecciones observadas en el historial y metadatos visibles en HTTP. El conector de Search Console devolvió cero propiedades conectadas. El documento público de Sanity tampoco tiene `googleAnalyticsId` configurado. URL descubiertas, posiciones, tráfico, conversiones y citas en asistentes siguen sin línea base interna. [Canonicalización](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Directivas robots](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) · [Sitio](https://www.integritysolutions.ec/)

## Datos corporativos y arquitectura

Sanity `siteSettings` es la fuente de los campos corporativos publicados. El pie, Contacto y JSON-LD leen el mismo documento. El PR #22 añade un override de contacto documentado hasta que el titular pueda actualizar Sanity. Las dos capas deben entregar los mismos valores antes de retirar el override.

| Campo | Evidencia pública |
| --- | --- |
| Marca, ámbito y servicios | Integrity Solutions, evaluación de integridad del talento humano en Ecuador. Polígrafo, Integrity Report y AMITAI® Honestidad. [Sitio](https://www.integritysolutions.ec/) |
| Quito | Edificio AXIOS, Oficina 904, Av. De los Shyris N41-151 e Isla Floreana. [Contacto](https://www.integritysolutions.ec/contacto) |
| Guayaquil | El sitio confirma Ágora XXI, Oficina 612. La dirección de #22 se puede contrastar con el consulado del mismo edificio y el mapa público. [Contacto](https://www.integritysolutions.ec/contacto) · [Dirección del edificio](https://guayaquil.consulado.gov.co/acerca/canales-de-contacto) · [Referencia al Mall del Sol](https://guayaquil.consulado.gov.co/ayuda/datos-contacto) |
| Identidad en LinkedIn | Perfil de la empresa ecuatoriana de evaluación de integridad. #22 corrige el enlace del sitio. [Perfil](https://ec.linkedin.com/company/integritysolutions-ec/) |

Los nuevos datos estructurados omiten antigüedad, reseñas, certificaciones y cifras. Hay diferencias entre la portada, Sanity y otros perfiles sobre la antigüedad. El nombre, la dirección y el teléfono de cada oficina se deben confirmar antes de cambiar fichas de Mapas. [LocalBusiness](https://developers.google.com/search/docs/appearance/structured-data/local-business) · [Elegibilidad en Google Business Profile](https://support.google.com/business/answer/3038177)

| Página | Intención comercial observada | Oferta ecuatoriana visible |
| --- | --- | --- |
| `/` | Servicios de evaluación de integridad laboral para empresas en Ecuador. | [Grupo Toledo](https://grupotoledo.ec/) |
| `/servicios/poligrafo` | Prueba de polígrafo en Quito o Guayaquil, polígrafo para preempleo y cotización empresarial. | [BZ Poligrafistas](https://bzpoligrafistas.com/) · [Grupo Fantoni](https://www.poligrafoenguayaquil.org/) · [SESEI](https://sesei.ec/poligrafo) |
| `/servicios/integrity-report` | Verificación de antecedentes laborales, estudio de seguridad prelaboral y background check para selección en Ecuador. | [Estruktura](https://www.estruktura.com.ec/index.php/servicios/20-people/28-background-check) |
| `/servicios/amitai-honestidad` | Test de honestidad laboral y AMITAI Honestidad Ecuador. | [AMITAI Ecuador](https://amitai.com/ec/) |
| `/contacto` | Direcciones, teléfonos, cotización y atención por sede. | [Oficinas de Integrity](https://www.integritysolutions.ec/contacto) |

Los términos son hipótesis de intención obtenidas al comparar páginas públicas. Los resultados observados no acreditan volumen, ranking fijo ni cuota. Conservar las URL actuales. Evaluar `/ubicaciones/quito` y `/ubicaciones/guayaquil` solo cuando cada sede tenga contenido útil propio y verificable, como indicaciones, acceso, horarios y disponibilidad real por servicio. Evitar generar combinaciones de ciudad con cada servicio. [Política de páginas puerta](https://developers.google.com/search/docs/essentials/spam-policies#doorway-abuse)

## GEO y medición durante 90 días

El 15 de diciembre, el agente de auditoría recibió 200 al solicitar la portada con los identificadores de Googlebot, Bingbot, OAI-SearchBot y PerplexityBot. Robots permite las páginas comerciales mediante el grupo general. La prueba mide el acceso desde el entorno de auditoría. Google Search tiene sus controles propios y `Google-Extended` controla ciertos usos de grounding de Gemini y de entrenamiento. El plan mantiene el HTML accesible y la política de crawlers actual. [Google Search AI](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Gemini y Google-Extended](https://developers.google.com/search/docs/fundamentals/gen-ai-controls) · [OpenAI](https://developers.openai.com/api/docs/bots) · [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)

| Período | Trabajo y criterio |
| --- | --- |
| Días 0–7 | Tras aprobar y desplegar, repetir el check HTTP en la URL pública. Verificar los cinco canónicos y redirecciones, `noindex` de Studio y sitemap. Con acceso del titular, registrar y contrastar el sitemap y las cinco URL en Search Console y Bing Webmaster Tools. Guardar los 28 días cerrados anteriores como referencia. Registrar un primer recuento agregado de consultas comerciales por canal. |
| Días 8–30 | Revisar cada semana estado de indexación, clics, impresiones, CTR y posición. Filtrar por Ecuador, página, marca y consultas con Quito o Guayaquil. Validar identidad y dirección por sede en Google Business Profile y Bing Places cuando el titular confirme elegibilidad y acceso. Registrar fecha de cualquier cambio. |
| Días 31–60 | Comparar ventanas completas de 28 días. En páginas con suficientes impresiones y CTR bajo, revisar título y descripción frente a la consulta y hacer un cambio cada vez. Priorizar evidencia de necesidades de RR. HH. y preguntas comerciales reales. |
| Días 61–90 | Comparar los últimos 28 días cerrados con la línea base. Entregar clics orgánicos de Ecuador, consultas comerciales calificadas por canal, estado de las cinco URL y citas o menciones correctas por plataforma. Decidir si hay evidencia y datos de visita propios para páginas independientes por ciudad. |

Para ChatGPT Search, Gemini y Perplexity, ejecutar cada dos semanas el mismo conjunto de preguntas en español con Ecuador explícito, guardar fecha, plataforma, pregunta, URL citada y exactitud de la oficina. Incluir búsquedas por Polígrafo y preempleo en cada ciudad, antecedentes laborales, AMITAI y ubicación o contacto por marca. Usar el informe AI Performance de Bing y el de resultados generativos de Search Console cuando la propiedad tenga acceso. Las citas de una plataforma y las visitas atribuidas se cuentan por separado. [Bing AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) · [Search Console generativo](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms)

Una consulta comercial calificada es una solicitud real de una empresa interesada en un servicio. Deduplicar una misma solicitud entre formulario, correo, teléfono y WhatsApp en el proceso interno. Mientras no exista analítica aprobada, reportar recuentos agregados. Cuando exista, registrar el envío exitoso del formulario y los clics de teléfono, correo y WhatsApp como señales distintas. Excluir datos personales de las exportaciones SEO. Establecer metas después de observar la línea base.

## Skills revisadas

La revisión fijó los commits de los cuatro proyectos y comprobó manifiestos, scripts, permisos y dependencias. Se instalaron tres skills complementarias en el directorio de usuario de Codex.

| Proyecto | Versión y decisión |
| --- | --- |
| [marketingskills](https://github.com/coreyhaines31/marketingskills/tree/913b9028f33948979784d5fe012f604d42eb9b7c) | `913b9028`, v2.14.63. Se instalaron `seo-audit` 2.3.1, `site-architecture` 2.1.3 y `ai-seo` 2.14.2. El script opcional utiliza Node ≥18 y lee robots y GET públicos. |
| [Illyism/seo-skills](https://github.com/Illyism/seo-skills/tree/2a9cbc690e88c286841500484602b854fc593de1) | `2a9cbc69`, tag 1.5.2. Los módulos de enlaces y auditoría duplican el alcance y varios flujos presuponen MDX o conectores de pago. |
| [seo-audit-skill](https://github.com/seo-skills/seo-audit-skill/tree/e313e4296b1487a0ea93c8cfa8f2ee06f8c65476) | `e313e429`, paquete 8.1.0. La alternativa añade CLI, navegador, SQLite nativo y modos opcionales MCP. La auditoría ya usa Playwright y Lighthouse. |
| [claude-seo](https://github.com/AgriciDaniel/claude-seo/tree/56bf97ddef1c700f92da6c7b2b1662ac77bd261b) | `56bf97dd`, v3.0.0. Referencias consultadas para GEO y coherencia de datos locales. El instalador usa rutas y hooks de Claude, Python y Chromium. |

## Revisión e integración

- [#20](https://github.com/guidogr95/integritysolutions/pull/20) cubre rastreo, metadatos y datos estructurados. Se actualizó la política de Studio y el título de portada durante la revisión.
- [#21](https://github.com/guidogr95/integritysolutions/pull/21) mantiene dependencias en su propia rama. La auditoría actual del lockfile da cero hallazgos críticos. En su preview se observó un error CORS de la suscripción Sanity Live al que no acompañó un fallo de navegación.
- [#22](https://github.com/guidogr95/integritysolutions/pull/22) conserva el commit que aprobó el propietario. La simulación de integración con #20 encontró un conflicto en `src/app/layout.tsx`. Al integrar ambas líneas, conservar el grafo de #20 y los datos de contacto de #22. #21 se combina limpiamente con ambos.
- Este PR parte de la rama de #20 para reutilizar su grafo y aislar el cambio local. GitHub debe mostrar únicamente este delta para su revisión. Tras integrar #20, confirmar o cambiar la base a `master` antes de integrar este PR. Si se eligió squash para #20, rebasar el delta sobre el commit resultante y volver a ejecutar CI.
