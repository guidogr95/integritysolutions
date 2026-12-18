import { quoteMessage, serviceContactUrl } from './contact'

// Match the entire route. Never forward query strings or free-form text.
export function serviceNavigation(pathname: string) {
  if (pathname === '/contacto') return { href: '#cotizacion', message: undefined }
  const slug = /^\/servicios\/([^/]+)$/.exec(pathname)?.[1] ?? ''
  return { href: serviceContactUrl(slug), message: quoteMessage(slug) }
}
