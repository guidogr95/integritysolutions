# Datos de contacto y transición a Sanity

`getSiteSettings()` aplica temporalmente `src/lib/sanity/contact-overrides.ts` sobre los datos publicados. La solución preserva los datos de Quito y asegura los canales solicitados mientras el documento existente de Sanity no esté actualizado. Cambiar el esquema o los valores iniciales no actualiza ese documento. No se ha ejecutado ningún seed ni actualización de producción.

Para retirar la solución temporal, una persona autorizada debe actualizar y publicar el documento existente `siteSettings` en Sanity: LinkedIn `https://www.linkedin.com/company/integritysolutions-ec/`, WhatsApp `593995527670`, ambos emails (conservar `email` y añadir `emails`), y la dirección, teléfonos y mapa de Guayaquil indicados en este cambio. Después verificar el contenido publicado, actualizar todas las entradas de WhatsApp en redes para usar el mensaje acordado, eliminar la aplicación y archivo de overrides, y volver a probar todas las páginas y el JSON-LD. El mapa usa una búsqueda nominal del edificio, no un identificador de lugar verificado; confirmar el resultado en Google Maps antes de considerarlo validado físicamente.

La dirección del edificio se contrasta con la [Registraduría Nacional de Colombia](https://wapp.registraduria.gov.co/electoral/2026/presidente-de-la-republica-segunda-vuelta/IMG/pdf/puestos_votacion_exterior.pdf#page=20); la oficina 612 figura en el sitio de la empresa.

## Destinatarios del formulario

No se cambian los destinatarios internos. Para añadir posteriormente `ppadilla@integritysolutions.ec`, una persona autorizada debe modificar el campo `to` en `src/app/contacto/actions.ts` para incluir ambos destinatarios en el arreglo compatible con Resend, revisar que el dominio remitente siga verificado y probar la entrega con consentimiento. No se necesita publicar claves ni cambiar variables de entorno para este cambio de código.

## Rollback

Antes de fusionar, cerrar el PR o revertir sus commits en la rama. Después de una eventual integración, crear un PR que revierta el commit de integración y validar la vista previa; no reescribir `master`. Si Sanity ya se hubiera actualizado por separado, revisar esos datos antes de revertir: un revert de Git no revierte documentos de Sanity.
