# Estrategia SEO y local

## Intención y URL existente

| Intención comercial | URL principal | Apoyo a proponer |
| --- | --- | --- |
| Pruebas poligráficas Ecuador y poligrafía empresarial | `/` para marca y oferta. `/servicios/poligrafo` para detalle. | Describir cuándo una empresa solicita cada tipo de evaluación. |
| Pruebas poligráficas Quito, Guayaquil y polígrafo de preempleo | `/servicios/poligrafo` | Mencionar atención verificada por sede y modalidades. Enlazar al contacto existente. |
| Estudios de seguridad prelaboral y verificación de antecedentes Ecuador | `/servicios/integrity-report` | Revisar alcance, fuentes y plazos con Operaciones. |
| Evaluación de integridad y control de confianza empresarial | `/` y `/servicios/amitai-honestidad` según intención | Explicar complementariedad entre pruebas y verificación con sus límites. |
| Cotización corporativa | `/contacto` | Medir el paso entre ficha, contacto y recepción confirmada del mensaje. |

## Metadatos, CMS y mantenimiento

- Editar `seo.metaTitle`, `seo.metaDescription`, `seo.ogImage` y `seo.noIndex` por documento (Inicio, Contacto o Servicio). Dejar el título enfocado en la intención y dar contexto geográfico solo cuando la página cubre esa sede. Evitar que la marca ocupe espacio dos veces. La función de metadatos agrega la marca cuando hace falta.
- Dos títulos publicados tenían problemas concretos. El truncado de Inicio y el texto anterior de Polígrafo reciben reemplazos locales explícitos mientras esos valores sigan guardados. Una edición futura distinta hecha en Sanity tiene preferencia. La descripción anterior de Inicio recibe un reemplazo equivalente para evitar repetir una antigüedad que aparece de forma inconsistente en el sitio.
- La imagen usa primero la ficha, después el recurso global y finalmente el logo. Los servicios pueden usar la foto de cabecera entre la imagen local y la global. Revisar encuadre y derechos al cambiar una imagen en CMS.
- `defaultSeo.ogImage` se consulta con el nombre que declara el esquema. Los títulos, las descripciones y `noIndex` corresponden a una página individual, de modo que un valor global no genera títulos iguales ni retira accidentalmente varias URLs del sitemap.
- La lista de URLs públicas usa el canonical de HTTPS y el dato `_updatedAt` del documento principal publicado. Actualizaciones solo en áreas compartidas pueden cambiar el HTML sin modificar esa fecha. Puede omitirse la fecha si carece de valor fiable. Conservar el control de indexación cuando se crea, retira o cambia de slug un servicio. [Referencias de Google sobre sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- El historial de URL antigua se preserva mediante redirección al equivalente vigente. Si se retira otro servicio, buscar sustitución directa antes de preparar una redirección. Medir el interés por páginas retiradas en Search Console cuando se recupere acceso.

## Quito y Guayaquil

| Oficina | Información que coincide entre web y lectura publicada de Sanity | Contraste pendiente con GBP |
| --- | --- | --- |
| Quito | Edificio AXIOS, oficina 904. Av. De los Shyris N41-151 e Isla Floreana. La web publica dos celulares y un fijo. | Nombre, teléfono principal, pin, horarios por sede y enlace gestionado. |
| Guayaquil | Edificio Ágora XXI, oficina 612. La web publica el celular corporativo que también aparece en Quito. | Confirmar calle y numeración, pin, teléfono, horario y enlace gestionado. |

El contraste público confirmó los datos del sitio y Sanity. Los enlaces de mapas son inserciones de la propia web. La titularidad, la ficha exacta y sus campos de Google Business Profile requieren revisión desde el administrador de cada sede. Los horarios y certificaciones específicas quedaron fuera del marcado. Confirmar emisor, titular, vigencia y alcance antes de publicarlos como datos estructurados. [Contacto de Integrity Solutions](https://www.integritysolutions.ec/contacto) · [Guía de representación de negocio de Google](https://support.google.com/business/answer/3038177)

Para proponer páginas locales en otra fase, exigir demanda diferenciada y necesidad comercial observable, conversiones por sede y contenido propio de cada sucursal. Evaluar primero la ficha de Polígrafo y el perfil de negocio de cada oficina.
