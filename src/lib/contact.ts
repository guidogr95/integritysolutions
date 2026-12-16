export const DEFAULT_WHATSAPP_NUMBER = '593995527670'
export const DEFAULT_WHATSAPP_MESSAGE = 'Hola, estoy interesado en conocer los servicios de Integrity Solutions. ¿Podrían brindarme información y asesoría, por favor?'

export function whatsappUrl(phone: string = DEFAULT_WHATSAPP_NUMBER, message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  const number = phone.replace(/\D/g, '')
  if (!number) throw new Error('WhatsApp requires a phone number')
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

const quoteMessages = new Map([
  ['integrity-report', 'Quisiera cotizar la verificación de antecedentes laborales con Integrity Report.'],
  ['amitai-honestidad', 'Quisiera cotizar el test de honestidad laboral AMITAI® para mi empresa.'],
  ['poligrafo', 'Quisiera cotizar una prueba de polígrafo para mi empresa.'],
])

export function quoteMessage(slug: string | null) {
  return slug ? quoteMessages.get(slug) : undefined
}

export function serviceContactUrl(slug: string) {
  return quoteMessage(slug) ? `/contacto?servicio=${encodeURIComponent(slug)}` : '/contacto'
}
