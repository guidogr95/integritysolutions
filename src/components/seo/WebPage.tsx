import { canonicalUrl, ORGANIZATION_ID, SITE_ORIGIN } from '@/lib/seo'
import { JsonLd } from './JsonLd'

export function WebPage({ path, name, service = false }: { path: string; name: string; service?: boolean }) {
  const url = path === '/' ? SITE_ORIGIN + '/' : canonicalUrl(path)
  return (
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': url + '#webpage',
      url,
      name,
      inLanguage: 'es-EC',
      isPartOf: { '@id': SITE_ORIGIN + '/#website' },
      mainEntity: { '@id': service ? url + '#service' : ORGANIZATION_ID },
      breadcrumb: service ? { '@id': url + '#breadcrumb' } : undefined,
    }} />
  )
}
