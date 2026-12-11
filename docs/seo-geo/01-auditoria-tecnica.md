# Auditoría técnica inicial

**Corte de evidencia:** 11 de diciembre de 2026, Ecuador. Se compararon respuestas HTTP del dominio público con un build de producción local del commit `9b7d76615555648f7e1896a6f27410412c7e0654` de `master`, con lecturas anónimas del contenido publicado en Sanity. La coincidencia parcial de contenido y configuración identifica el comportamiento observado. El SHA desplegado en Netlify sigue por confirmar. En AMITAI, el título y la descripción publicados difieren del build base local.

## Arquitectura y operación

- Next.js App Router 16.2.2, React 19.2.4, TypeScript 5.9.3 y Tailwind 4.2.2 en el lock. Inicio y contacto prerenderizados, servicios con `generateStaticParams` y resolución de nuevos slugs bajo demanda. Studio incrustado en `/studio`. Los cinco documentos comerciales devuelven HTML legible con JavaScript desactivado a nivel del cliente, incluidos H1, textos, enlaces y datos de contacto.
- Sanity 5.19.0 y next-sanity 12.2.1. Las consultas públicas combinan Live Content para los documentos generales con consultas parametrizadas para el detalle de servicio. La configuración local requirió el identificador público y el dataset `production`. La lectura anónima de documentos publicados funcionó. La conexión en vivo del navegador local falló por CORS en ambos builds y quedó fuera de la prueba.
- `netlify.toml` configura `npm run build`, publicación de `.next` y adaptador `@netlify/plugin-nextjs` 5.15.9. Producción respondió con `server: Netlify`. La documentación histórica de SEO señala Vercel. Los registros de GitHub de abril de 2026 para los entornos Production y Preview fueron creados por Vercel, por lo que no identifican el despliegue vigente en Netlify.
- Formulario en `/contacto`. `ContactForm` usa una Server Action que valida nombre, correo, tema y longitud del mensaje. Resend usa un remitente corporativo y un Reply-To derivado del formulario. El límite actual se almacena en memoria por proceso. La acción espera el SDK pero omite evaluar `result.error`. Un éxito del formulario requiere corregir esa condición y verificar entrega en un entorno autorizado antes de contarlo como conversión. Se inspeccionaron el formulario y los campos sin enviar mensajes.
- El repo contiene guías `.github/skills` de revisión de plan, revisión de código y diseño. Para esta etapa se conservaron sus criterios de cambios acotados y comprobación de errores. Las validaciones exigidas por el encargo se ejecutaron localmente. El trabajo de diseño visual queda fuera del alcance.

## Hallazgos iniciales

| Prioridad | Evidencia observada | Resolución |
| --- | --- | --- |
| Alta | Contacto, Integrity Report y Polígrafo duplicaban la marca en el título del build base. Producción también la duplicaba en AMITAI. El inicio terminaba en «Talento H». La lista global contenía `policiesógrafo Ecuador`. | Títulos completos coherentes, sin plantilla global ni lista obsoleta de keywords. |
| Alta | El sitemap de producción tenía cinco URLs y la misma hora de generación como `lastmod` de todas. El código no aplicaba `noIndex` al sitemap y omitía esa señal en Contacto. | Filtrar por el mismo campo por página y utilizar `_updatedAt` del documento principal. |
| Alta | `/index.html`, `/integrityreport.html`, `/poligrafo.html`, `/integritest.html` y `/contact.html` devolvían 404. Las cinco rutas existen en el historial anterior al rediseño. | Redirecciones 308 individuales hacia los destinos vigentes. Seguridad Vial está retirada del catálogo y sus dos URL siguen con 404. |
| Alta | El archivo de verificación estaba rastreado en la raíz del repo y devolvía 404 en producción. La etiqueta de Google sí estaba en el HTML. | Servir el archivo original desde `public/` y preservar la etiqueta. |
| Media | El tipo general `ProfessionalService` agrupaba ambas direcciones como si fueran un solo local. El logo `/logo.svg` devolvía 404. Las fichas construían otra referencia de proveedor. | Organización y dos ubicaciones conectadas mediante identificadores estables. Logo de Sanity. |
| Media | Inicio y contacto carecían de imagen de compartición. OG y Twitter tenían coberturas distintas. Contacto heredaba metadatos incompletos. | Obtener las tarjetas completas de una misma función, con imagen de marca cuando falta una específica. |
| Media | `/studio` devolvía 200 y heredaba el canonical de inicio. Las 404 también heredaban ese canonical. | Canonical emitido por cada página comercial y `X-Robots-Tag` en Studio. |
| Media | `next lint` se interpreta como directorio en Next 16. La configuración usaba FlatCompat contra presets flat. Los plugins instalados fallaban con la API de ESLint 10. | Configuración flat nativa y adaptador oficial de compatibilidad para los plugins, manteniendo ESLint 10. El lint global identifica un error y siete advertencias presentes sobre el código base. |
| Seguimiento | `docs/06-seo-strategy.md` mezcla catálogo y hosting históricos con recomendaciones. El manifiesto todavía menciona Seguridad Vial. | Usar estos ocho documentos como registro de la fase. Revisar la descripción del manifiesto con el propietario de contenidos. |

## HTTP, HTML y accesibilidad

- Inicio, Contacto y tres servicios devolvieron 200. El dominio sin `www` y HTTP redirigieron permanentemente a HTTPS canónico. Las rutas inexistentes de muestra devolvieron 404 con `noindex`. El host HTTP sin `www` tuvo un salto adicional hacia HTTPS sin `www`; no se cambió la configuración del host.
- Las cinco páginas mostraron un H1, `lang=es`, enlace para saltar al contenido, elementos de navegación y formularios con etiquetas visibles. Cero imágenes sin atributo `alt` en el HTML de la muestra. Se comprobaron los enlaces internos públicos encontrados y sus fragmentos. No se probó exhaustivamente la accesibilidad con lectores de pantalla ni dispositivos físicos.
- Lighthouse local detectó contraste y tamaño de áreas activas tanto en el estado base como en el optimizado. Se mantuvieron el CSS, el menú, los componentes y las animaciones. Véase el [registro de validación](07-registro-de-cambios.md).
- El widget de oficinas cambia el panel en el navegador. Contacto expone las dos direcciones en HTML inicial y el pie expone sus datos en las rutas comerciales. Sanity publica datos de ambas oficinas. La comparación con fichas administradas de Google Business Profile queda pendiente.
- La referencia histórica de PageSpeed fue 98 móvil y 100 escritorio. Corresponde a otra medición de laboratorio. CrUX y datos de campo quedan pendientes de acceso.

## Estado de publicación y permisos

GitHub identifica `master` como rama predeterminada y devolvió `protected: false` para ese endpoint. El conector reportó permiso de lectura y escritura en el repositorio, sin permiso administrativo. Se observaron 13 PR abiertos de Dependabot al consultar la rama. Los checks GitHub visibles del commit correspondían a Dependabot. El panel de Netlify abrió en la pantalla de inicio de sesión. Quedaron por comprobar la rama de producción actual en Netlify, la publicación automática, sus branch deploys y Deploy Previews. El trabajo se conserva en la rama local `feat/seo-technical-foundation`.

Fuentes. [Repositorio y rama master](https://github.com/guidogr95/integritysolutions/tree/master), [sitio público](https://www.integritysolutions.ec/), [Contacto](https://www.integritysolutions.ec/contacto), [sitemap público](https://www.integritysolutions.ec/sitemap.xml), [robots público](https://www.integritysolutions.ec/robots.txt), [contextos de despliegue en Netlify](https://docs.netlify.com/deploy/deploy-overview/).
