# Datos de contacto y transición a Sanity

`getSiteSettings()` aplica temporalmente `src/lib/sanity/contact-overrides.ts` sobre los datos publicados. La solución preserva los datos de Quito y asegura los canales solicitados mientras el documento existente de Sanity no esté actualizado. Cambiar el esquema o los valores iniciales no actualiza ese documento. No se ha ejecutado ningún seed ni actualización de producción.

Para retirar la solución temporal, una persona autorizada debe actualizar y publicar el documento existente `siteSettings` en Sanity: LinkedIn `https://www.linkedin.com/company/integritysolutions-ec/`, WhatsApp `593995527670`, ambos emails (conservar `email` y añadir `emails`), y la dirección, teléfonos y mapa de Guayaquil indicados en este cambio. Después verificar el contenido publicado, actualizar todas las entradas de WhatsApp en redes para usar el mensaje acordado, eliminar la aplicación y archivo de overrides, y volver a probar todas las páginas y el JSON-LD.

El mapa incrusta el pin de Ágora Ciudad Viva (CID `14917736331381568047`), que Google Maps sitúa en `-2.1563704, -79.8912538`. Al migrar a Sanity, copiar el valor de `mapEmbedUrl` de Guayaquil desde el puente temporal. [Ficha en Google Maps](https://www.google.com/maps?cid=14917736331381568047).

La dirección del edificio se comprobó con el Consulado de Colombia y la ficha del constructor. Integrity Solutions identifica la oficina 612 en su página de contacto. [Consulado de Colombia](https://guayaquil.consulado.gov.co/sala-de-prensa/noticias/consulado-de-colombia-en-guayaquil-se-trasladara-un-nuevo-lugar), [Ficha de Ágora 21](https://www.etinar.com/proyecto/%C3%A1gora-21), [Página de contacto](https://www.integritysolutions.ec/contacto).

## Destinatarios del formulario

No se cambian los destinatarios internos. Para añadir posteriormente `ppadilla@integritysolutions.ec`, una persona autorizada debe modificar el campo `to` en `src/app/contacto/actions.ts` para incluir ambos destinatarios en el arreglo compatible con Resend, revisar que el dominio remitente siga verificado y probar la entrega con consentimiento. No se necesita publicar claves ni cambiar variables de entorno para este cambio de código.

## Rollback

Antes de fusionar, cerrar el PR o revertir sus commits en la rama. Después de una eventual integración, crear un PR que revierta el commit de integración y validar la vista previa; no reescribir `master`. Si Sanity ya se hubiera actualizado por separado, revisar esos datos antes de revertir: un revert de Git no revierte documentos de Sanity.
