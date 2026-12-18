# Quito y Guayaquil • Control de sedes y Google Business Profile

**Corte del 18 de diciembre de 2026.** La prioridad en Guayaquil es localizar la entrada existente del administrador para la oficina 612. En Quito es conciliar el horario y el nombre comercial. No se crearon fichas, no se iniciaron verificaciones, no se modificaron perfiles ni se contactó a terceros.

## Lo que se puede comprobar

Se revisaron las cinco páginas de producción por HTTP, los datos estructurados de [Contacto](https://www.integritysolutions.ec/contacto), los campos públicos de Sanity mediante lectura de `siteSettings`, [la transición de contactos](../contact-conversion.md) y el [PR 26](https://github.com/guidogr95/integritysolutions/pull/26). Las observaciones administrativas del 9 y 11 de diciembre son históricas. Falta una lectura actual del panel por el administrador. Las búsquedas web de marca y ubicación no permiten medir el puesto en Maps.

| Campo | Quito | Guayaquil |
| --- | --- | --- |
| Sitio y `LocalBusiness` en producción | [Oficina 904](https://www.integritysolutions.ec/contacto#oficina-quito), edificio AXIOS, av. de los Shyris N41-151 e Isla Floreana. Identificador `#office-quito`. | [Oficina 612](https://www.integritysolutions.ec/contacto#oficina-guayaquil), edificio Ágora XXI, av. Joaquín Orrantia, manzana 60, frente al Mall del Sol. Identificador `#office-guayaquil`. |
| Teléfonos publicados | Principal 099 552 7670, adicional 099 552 7732 y fijo (02) 513 3970. | Principal 099 552 7670 y adicional 099 552 7732. |
| Google Maps | [Integrity Solutions Ecuador](https://www.google.com/maps?cid=12405428835918081706). El identificador hexadecimal `ac28efccab48eeaa` del mapa incrustado coincide con ese CID decimal y con la sede que figuraba verificada el 11 de diciembre. | [Ágora Ciudad Viva](https://www.google.com/maps?cid=14917736331381568047) identifica el inmueble. El [Consulado de Colombia](https://guayaquil.consulado.gov.co/acerca/canales-de-contacto) confirma la manzana y [la referencia de llegada](https://guayaquil.consulado.gov.co/ayuda/datos-contacto). La web de Integrity identifica la oficina. Enlace público de la empresa para esta sede pendiente. |
| Categoría y horarios | La revisión del 9 de diciembre registró «Asesoría de recursos humanos» y lunes a viernes de 08:30 a 18:00, fin de semana cerrado. [TodosNegocios](https://ec.todosnegocios.com/integrity-solutions-ecuador-099-552-7670) coincide. | Pendientes categoría y horario propios. No usar los del edificio, los del consulado ni los de Quito. |
| Disponibilidad | [Polígrafo](https://www.integritysolutions.ec/servicios/poligrafo) publica la sede y sus datos de contacto. Confirmar franjas, acceso y prestaciones presenciales específicas. | La misma ficha enlaza a Contacto. Confirmar presencia regular de personal, instrucciones de entrada y modalidades efectivamente disponibles en 612. |

**Discordancias que afectan la publicación.** Sanity da un horario general de lunes a viernes de 08:00 a 18:00. Algunos documentos iniciales del proyecto incluyen el sábado. La web carece de un horario visible por sede. Mantener fuera de JSON-LD los horarios y coordenadas hasta tener horarios aprobados y publicados y puntos empresariales verificables. Un centro de mapa tampoco acredita la entrada. El marcado de las oficinas en el sitio web no demuestra verificación en Google.

### Identidad comercial y contactos

- [LinkedIn de Integrity](https://www.linkedin.com/company/integritysolutions-ec/) identifica la actividad, ambas ciudades, el dominio `integritysolutions.ec` y el principal 099 552 7670. Declara 2008 como año de fundación. [EMIS](https://www.emis.com/php/company-profile/EC/Integrity_Solutions_Intsolutions_Cia_Ltda_en_3968729.html) y [Encuentra](https://encuentra.ec/en/company/integrity-solutions-intsolutions-cia-ltda-1792143144001/) sitúan el inicio el 23 de junio de 2008. Son 18 años cumplidos al corte. El año 2006 de Sanity discrepa. No hay respaldo independiente para atribuir 20 años al equipo.
- La [homónima de Pedro Carbo](https://www.linkedin.com/company/integrity-solutions-is-/) anuncia tecnología y consultoría en otra dirección. Descartar sus perfiles, horarios, coordenadas, reseñas y enlaces. En producción el pie y `sameAs` aún incluyen `facebook.com/IntegritySolutionsEC`. El PR 26 sustituye ese destino por [Verificación de Integridad](https://www.facebook.com/VerificaciondeIntegridad/). [Businesses10](https://www.businesses10.com/EC/Quito/151569388871663/Integrity-Solutions) coincide en oficina 904, actividad y dominio. Facebook restringió la consulta directa del perfil. El administrador debe confirmar la titularidad y la vigencia antes de sincronizar el CMS.
- El HTML de las cinco páginas incluye ambos teléfonos móviles y enlaces de correo a `vguevara@integritysolutions.ec` y `ppadilla@integritysolutions.ec`. Los enlaces no acreditan la entrega de correo ni el funcionamiento de las líneas. El segundo correo es un canal público. La lista de destinatarios del formulario se gestiona aparte.
- En Sanity aún faltan el segundo correo y el segundo número y la calle de Guayaquil. El sitio los incorpora mediante `src/lib/sanity/contact-overrides.ts`, que también corrige LinkedIn. Conservar el puente hasta que un editor autorizado iguale los datos y se validen pie, Contacto, mapas y JSON-LD.
- El enlace general de WhatsApp usa únicamente `593995527670`. El texto decodificado una vez es «Hola, estoy interesado en conocer los servicios de Integrity Solutions. ¿Podrían brindarme información y asesoría, por favor?». La cotización por servicio admite un mensaje específico. En el PR 26 también se conserva la sede al cotizar Polígrafo. No se abrió ninguna conversación.

## Lista para el administrador de Google Business Profile

### Quito

- [ ] Comparar la ficha [del CID de Quito](https://www.google.com/maps?cid=12405428835918081706) con la entrada de AXIOS 904 en el administrador. Verificar que no haya duplicados o cambios sugeridos pendientes. Confrontar «Integrity Solutions Ecuador» y la marca de la web con el rótulo y la papelería. Usar el nombre real sin agregar una lista de servicios.
- [ ] Validar «Asesoría de recursos humanos» como categoría principal según la actividad predominante y el catálogo disponible. Comprobar 904, pin de entrada, teléfono directo, canal adicional, URL HTTPS, perfiles sociales y horario real, incluidos feriados y sábados.
- [ ] Revisar la visibilidad pública de la portada, logotipo, exteriores e interiores. La comprobación del 11 de diciembre acreditó recepción y logotipo, pero quedaron imágenes de galería por confirmar. Priorizar una foto autorizada de la puerta 904 y otra de la sala vacía sin documentos ni datos de terceros.
- [ ] Contrastar la lista aprobada con las modalidades de Polígrafo, Integrity Report y AMITAI Honestidad. Comprobar qué se presta en oficina, en línea o en campo. Validar por separado el alcance de las visitas domiciliarias citadas en LinkedIn.

### Guayaquil

- [ ] Localizar en el administrador la entrada de Integrity Solutions Ecuador en Ágora XXI, oficina 612, que el 11 de diciembre figuraba como pendiente de verificación. Documentar estado actual, duplicados, identidad y enlace público propio si existe. No crear otra ficha ni iniciar una verificación durante esta revisión.
- [ ] Comprobar señalización fija, acceso de clientes, personal de Integrity en horario de atención y nombre real de la sede. Validar con operaciones la dirección, categoría principal, teléfonos que atienden a Guayaquil y horarios ordinarios y especiales.
- [ ] Verificar los servicios y modalidades de atención locales. Reunir fotos autorizadas de la entrada, rótulo y sala vacía. Excluir expedientes, pantallas, personas sin consentimiento, matrículas y directorios de terceros.
- [ ] Mantener Ágora únicamente como referencia de llegada. Antes de un futuro cambio del mapa, contrastar el identificador de la empresa con dirección, teléfono y perfil gestionado. No usar el enlace de reseñas de Quito para Guayaquil.

[Directrices de representación de Google](https://support.google.com/business/answer/3038177?hl=es) · [Factores de posicionamiento local](https://support.google.com/business/answer/7091?hl=es). La información correcta ayuda a Google a interpretar la actividad. La distancia del usuario y la notoriedad también influyen.

## Stands QR y reseñas auténticas

1. Escanear cada soporte físico en dos dispositivos, sin publicar reseñas. Registrar fecha, sede y destino. En Quito comparar el [enlace de reseñas documentado](https://g.page/r/CaruSKvM7yisEBM/review) con el generado actualmente en la ficha de AXIOS. El identificador del enlace histórico corresponde al CID de Quito. La comprobación física sigue pendiente. En Guayaquil usar un QR de reseñas únicamente cuando se identifique la ficha propia y su enlace.
2. Dejar el soporte accesible a todos los clientes con experiencia real. La participación es voluntaria, sin selección por satisfacción, premios, cuotas, petición de estrellas, sugerencias de contenido ni presión para escribir en el lugar. No vincular la reseña con una evaluación o su resultado.
3. El equipo puede usar el texto «Si desea compartir su experiencia, puede dejar una opinión honesta en Google cuando le resulte cómodo. Por favor, evite nombres, resultados o información confidencial».
4. Responder sin revelar si alguien fue evaluado ni comentar casos. Registrar por sede el total visible y su variación mensual. No atribuir automáticamente cada reseña al soporte.

[Guía de Google sobre QR y reseñas](https://support.google.com/business/answer/3474122?hl=es) · [Política sobre manipulación e incentivos](https://support.google.com/contributionpolicy/answer/7400114?hl=es).

## Oportunidades de menciones verificables

| Prioridad | Fuente | Acción futura del responsable |
| --- | --- | --- |
| Alta | [SoyEcuatoriano](https://www.soyecuatoriano.com/integrity-solutions-intsolutions-cl-F1107C3041BD0) | Validar el registro de av. 6 de Diciembre frente a la sede vigente de AXIOS. Revisar también la categoría de agencia de empleo antes de pedir rectificación. |
| Alta | [TodosNegocios](https://ec.todosnegocios.com/integrity-solutions-ecuador-099-552-7670) y [Businesses10](https://www.businesses10.com/EC/Quito/151569388871663/Integrity-Solutions) | Conservar menciones existentes. Completar la oficina e intersección donde falten, verificar horario y sustituir enlaces HTTP por HTTPS si se dispone de gestión legítima. Confirmar el código postal antes de replicarlo, pues los directorios difieren. |
| Media | [Directorio de AIPP](https://aippolygraph.org/directorio/) y [buscador de miembros de APA](https://members.polygraph.org/members/directory/search_bootstrap.php?twocol&org_id=APAS) | Con el consentimiento de profesionales acreditados y membresías vigentes, comprobar perfil, ciudad y vínculo profesional real. Incluir URL institucional solo si el directorio lo permite. La afiliación de una persona no acredita un aval general a la empresa. |
| Media | [AMITAI Ecuador](https://amitai.com/ec/) | Si el acuerdo comercial lo permite, explorar una mención verificable como proveedor local o una guía conjunta para RR. HH. No afirmar exclusividad ni presentar como vigente una alianza sin respaldo. |

La revisión detectó dos enlaces heredados en la portada de producción. `www.aipp.com` devolvió un error de certificado caducado y `www.setec.gob.ec` no resolvió por DNS. La [AIPP](https://aippolygraph.org/) y el [portal de cualificaciones del Ministerio del Trabajo](https://portal.trabajo.gob.ec/setec-portal-web/) respondieron por HTTPS. El [Ministerio documenta la absorción de SETEC](https://www.trabajo.gob.ec/wp-content/uploads/downloads/2024/01/MDT-SCP-2021-0413.pdf#page=2). APA respondió por HTTPS. ASIS restringió la solicitud automatizada, lo que impide concluir que su enlace esté roto. Pedir evidencia de vigencia, titular y alcance de cada credencial antes de anunciar avales.

## Qué comparar en cada ciudad

En Quito, [Fextor](https://fextor.net/poligrafo-en-quito/) presenta horarios y duración junto a la opción de agendar. Confirmar esos dos datos para AXIOS permitiría resolver dudas antes del primer contacto. La auditoría del 18 de diciembre registró 8 reseñas y 4,5/5 en Integrity frente a 201 y 4,9/5 en [One True](https://www.somosonetrue.com/). Es una observación histórica del informe, sin recuento nuevo ni una cuota objetivo.

En Guayaquil, [Grupo Toledo](https://grupotoledo.ec/poligrafo-en-guayaquil.html) facilita una consulta comercial y responde preguntas de cobertura y entrega. Para la oficina 612 conviene documentar dónde se atiende, cómo concertar cita y qué plazo puede ofrecerse. No trasladar a Integrity las condiciones de terceros. La comparación de reseñas en Guayaquil queda pendiente de identificar la ficha propia.

## Cuándo revisar los resultados

El día 0 documentar versión web, nombre, identificador y estado por sede. Al día 7 revisar si los datos y las fotografías son visibles al público. En los días 28, 60 y 90 comparar ventanas equivalentes por ficha. Guardar solo agregados de visualizaciones, términos disponibles, solicitudes de indicaciones, clics de llamada y clics al sitio. Según [Google](https://support.google.com/business/answer/9918094?hl=es), las llamadas del informe contabilizan pulsaciones del botón. Registrar por separado las conversaciones, solicitudes recibidas y cotizaciones calificadas que valide el equipo comercial. Si faltan permisos o una ficha propia, reportar el dato como pendiente.

Mantener una ficha comercial nacional de Polígrafo mientras solo se distingan dirección y contacto. Reconsiderar las rutas por sede cuando ambas puedan aportar información útil propia de acceso, agenda, condiciones de evaluación, fotos y preguntas frecuentes respaldadas por operaciones. Los fragmentos de navegación siguen perteneciendo a la misma URL canónica.
