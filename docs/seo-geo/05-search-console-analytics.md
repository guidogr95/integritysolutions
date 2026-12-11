# Search Console y Analytics

## Recuperar Search Console

1. Iniciar sesión con una cuenta corporativa en Search Console. Buscar la propiedad exacta de prefijo `https://www.integritysolutions.ec/` y la propiedad de dominio si ya existe. La cuenta disponible de GSC Wizard devolvió una lista vacía. Esa evidencia describe el conector y deja pendiente el estado de ambas propiedades en Google.
2. Si hay propietario verificado, solicitar acceso de propietario delegado para administración o acceso completo para análisis y envío de sitemap según la función. Revisar Usuarios y permisos, más Verificación de la propiedad, y documentar quién custodia el acceso.
3. Para un prefijo sin acceso recuperable, comparar la cadena exacta de verificación solicitada por Google con cada método. La metaetiqueta preexistente contiene el identificador histórico. El archivo HTML original usa el nombre público `google5e128371297fad39.html` y su contenido interno refiere ese mismo archivo. En producción observada, la etiqueta está presente y el archivo devuelve 404. La rama conserva la etiqueta y ya sirve el archivo con los mismos bytes en local. Google debe confirmar que el método pertenece a la cuenta elegida. Una propiedad de dominio requeriría el método DNS de Google y una autorización aparte.
4. Después de publicación autorizada, comprobar el archivo y el HTML desde el dominio canónico. En Sitemaps, enviar `https://www.integritysolutions.ec/sitemap.xml` y comprobar lectura sin errores. Inspeccionar inicio, contacto y los tres servicios. Comparar canonical declarado y elegido por Google, cobertura, rastreo, y tratamiento de las cinco rutas históricas. Registrar los datos de Ecuador y separar consultas de marca de las de servicio.
5. Con autorización del administrador, verificar Bing Webmaster Tools y enviar ahí el mismo sitemap. Las métricas de Google o Bing se establecen a partir de esas cuentas.

Fuentes. [Verificación de propiedad](https://support.google.com/webmasters/answer/9008080), [usuarios y permisos](https://support.google.com/webmasters/answer/7687615), [Search Console](https://search.google.com/search-console/about), [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

## Integración GA4 existente

`siteSettings.googleAnalyticsId` controla dos scripts en el layout. Si hay valor, carga `gtag.js` con `afterInteractive` y ejecuta la configuración. El documento publicado consultado no tenía un ID configurado. No se observaron scripts GA4 en el HTML inicial muestreado. La cuenta, flujo de datos, medición mejorada y consentimiento asociado aún requieren acceso administrativo. La fase local conserva el flujo existente.

## Fase independiente de medición

| Evento propuesto | Disparador | Parámetros permitidos |
| --- | --- | --- |
| `contact_click` | Activación real de WhatsApp, teléfono o correo. | `channel` enumerado, `placement` controlado, `service_slug` de lista pública cuando aplique. |
| `service_inquiry_click` | CTA de una ficha dirigido al contacto, sin inferir conversión. | `service_slug` público y `placement`. |
| `generate_lead` | Resend acepta el mensaje y la Server Action confirma éxito sin `error`. Un evento por intento exitoso. | `inquiry_type` fijo y `service_slug` público si se seleccionó inequívocamente. |
| Solicitud de cotización | Subconjunto explícito de `generate_lead` con `inquiry_type=quote`. | Marcar `generate_lead` o derivar un evento clave específico en GA4, con reglas que eviten sumar la misma solicitud dos veces. |
| Adquisición orgánica y con IA | Clasificación de referencia observada o campañas controladas. | Dominios, canal y parámetros de campaña permitidos. Sin atribución cuando el referrer falta. |

Los clics reflejan intención y el éxito de Resend refleja aceptación del envío. Para contar cotizaciones recibidas y contactos calificados, conciliar cifras agregadas con el registro comercial. Antes de instrumentar, corregir el manejo de `result.error` de Resend y probar fallo, reintento, un solo evento por éxito e interacción de cada CTA en un entorno separado. Un identificador válido del flujo de pruebas lo proporciona el administrador.

## Consentimiento y privacidad

Validar con el responsable de datos la base aplicable, finalidad, transparencia, conservación, acceso, encargados y transferencias según la Ley Orgánica de Protección de Datos Personales, su Reglamento y normativa aplicable de la SPDP. Si se utiliza consentimiento para analítica, aplicar un mecanismo previo, granular y revocable. La opción técnica más conservadora para esa fase es Consent Mode básico con etiquetas bloqueadas hasta aceptación y prueba de rechazo, revocación y ausencia de llamadas sin autorización. Separar finalidades del formulario y medición. Documentar el tratamiento propio de las integraciones externas incluidas en la web.

Permitir únicamente parámetros controlados. Excluir contenido del formulario, nombre, cédula, teléfono, correo, casos, resultados, URLs completas de `mailto:`, `tel:` o WhatsApp y parámetros de consulta libres. Revisar página/referrer y medición mejorada para evitar duplicados o transmisión accidental. Mantener publicidad y señales transversales fuera del alcance inicial. Validar tráfico con inspección de red y DebugView en entorno de prueba.

Fuentes. [Normativa SPDP](https://www.spdp.gob.ec/docs/proteccion-de-datos-personales/general/normativa/), [Ley ecuatoriana](https://www.gob.ec/sites/default/files/regulations/2025-01/01%20Ley%20Org%C3%A1nica%20de%20Protecci%C3%B3n%20de%20Datos%20Personales.pdf), [Consent Mode básico y avanzado](https://developers.google.com/tag-platform/security/concepts/consent-mode), [Google Analytics y datos identificables](https://support.google.com/analytics/answer/6366371).
