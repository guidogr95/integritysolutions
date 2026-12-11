# Sanity e Integrity Insights

## Qué puede editar el equipo desde Sanity

| Área | Capacidad actual | Pendiente o límite |
| --- | --- | --- |
| Servicios | Título comercial, slug, descripciones, fotos de portada y tarjeta, orden, beneficios, CTA y SEO por ficha. | Mantener slugs en uso. La FAQ por servicio requiere esquema y presentación aprobados. |
| Meta SEO | Inicio, Contacto y Servicio tienen título, descripción, imagen y noindex. Ajustes iniciales de portada y Polígrafo tienen reemplazo local de sus valores históricos. | Configuración global aporta imagen Open Graph. Los títulos y exclusiones se administran por URL. |
| Empresa y ubicaciones | Nombre comercial, logos, email, WhatsApp, teléfonos, dos líneas de dirección, mapas y redes. | El horario actual es texto global. Horarios estructurados por sede y URL de GBP requieren campos y validación de Operaciones. |
| Preguntas y certificaciones | FAQ de Inicio, certificaciones con nombre/logo/enlace, fotos e información corporativa editable en Inicio. | Un logo o enlace visible no acredita la vigencia ni el alcance de una certificación. Revisar esos datos antes de estructurarlos. |
| Material de terceros | Logos de clientes, testimonios y recursos de marca en documentos existentes. | Verificar autorización, anonimización y derechos de uso antes de cambios. |

Los ajustes de imagen social y metadatos por documento pueden hacerse desde Studio con acceso editorial y permiso del propietario. Los cambios de copy comercial, fotografías visibles, FAQ y secciones requieren aprobación previa. Las consultas de esta fase fueron de solo lectura.

## Arquitectura propuesta de Integrity Insights

- Crear `insightArticle` con título, slug único, resumen, portable text, imagen y alt, tema, autor/revisor, fuentes, referencias a servicios, SEO, fecha de publicación y última revisión editorial. Modelar autores y temas como referencias cuando el catálogo justifique su mantenimiento. Validar títulos, URLs de referencia y fechas en Studio.
- Añadir más adelante `/insights` y `/insights/[slug]`, tras aprobar diseño y arquitectura de enlaces. Renderizar artículos publicados en servidor, canonical por artículo, 404 para páginas inexistentes y noindex para vista previa autenticada. Incorporar sitemap de artículos publicados que admiten indexación. Revalidar listado, ficha y sitemap cuando se publique o retire un artículo.
- Proponer componentes de artículo con citas visibles, encabezados jerárquicos, enlaces al servicio pertinente y CTA contextual aprobado. Emitir `BlogPosting` y `BreadcrumbList` cuando el contenido visible sustente autor, imagen, fechas y ruta. Probar lectores móviles, accesibilidad, OG y rendimiento.
- Flujo editorial. Borrador → revisión de prácticas y fuentes → aprobación comercial y de protección de datos cuando aplique → publicación autorizada → revisión programada. Mantener estados y controles en un dataset separado durante la implementación.
- Primeros temas para aprobar. Modalidades de poligrafía empresarial, alcance de un estudio de seguridad prelaboral y criterios para combinar verificación y evaluación de integridad. Validar tecnicismos, límites y referencias. Evitar publicar casos con datos identificables o afirmaciones no comprobadas.
- Medir impresiones y clics de artículos, navegación hacia servicios y cotizaciones calificadas. La decisión de escalar el blog depende de capacidad editorial sostenida y evidencia de demanda.
