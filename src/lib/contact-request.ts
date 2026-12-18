export interface ContactFormState {
  status: 'idle' | 'success' | 'error' | 'validation_error'
  message?: string
  fieldErrors?: Partial<Record<'name' | 'phone' | 'email' | 'subject' | 'message', string>>
}

type ContactEmail = { from: string; to: string; replyTo: string; subject: string; text: string; html: string }
type Send = (mail: ContactEmail) => Promise<{ data: { id: string } | null; error: unknown }>

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;')
}

export async function processContact(formData: FormData, send: Send): Promise<ContactFormState> {
  function field(key: string) {
    const value = formData.get(key)
    return typeof value === 'string' ? value.trim() : ''
  }
  const name = field('name')
  const phone = field('phone')
  const email = field('email')
  const subject = field('subject')
  const message = field('message')

  // Server-side validation
  const fieldErrors: ContactFormState['fieldErrors'] = {}

  if (name.length < 2 || /[\r\n]/.test(name)) fieldErrors.name = 'Ingresa tu nombre completo.'
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    fieldErrors.email = 'Ingresa un correo electrónico válido.'
  if (!subject || /[\r\n]/.test(subject)) fieldErrors.subject = 'Selecciona un tema.'
  if (!message || message.length < 10)
    fieldErrors.message = 'El mensaje debe tener al menos 10 caracteres.'

  if (Object.keys(fieldErrors).length > 0) {
    return { status: 'validation_error', fieldErrors }
  }

  try {
    const { data, error } = await send({
      from: 'Formulario Web <noreply@integritysolutions.ec>',
      to: 'vguevara@integritysolutions.ec',
      replyTo: email,
      subject: `[Formulario] ${subject} — ${name}`,
      text: `Nombre: ${name}\nTeléfono: ${phone}\nEmail: ${email}\nAsunto: ${subject}\n\n${message}`,
      html: `<p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
<p><strong>Teléfono:</strong> ${escapeHtml(phone)}</p>
<p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
<p><strong>Asunto:</strong> ${escapeHtml(subject)}</p>
<hr>
<p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>`,
    })
    if (error || !data?.id) throw new Error('Mail provider did not confirm acceptance')
  } catch {
    return {
      status: 'error',
      message: 'No se pudo enviar el mensaje. Intenta de nuevo o contáctanos por WhatsApp.',
    }
  }

  return {
    status: 'success',
    message: '¡Mensaje enviado! Nos pondremos en contacto contigo pronto.',
  }
}
