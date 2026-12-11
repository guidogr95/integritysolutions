import type { MetadataRoute } from 'next'
import { getSitemapDocuments } from '@/lib/sanity/queries'
import { canonicalUrl, servicePath } from '@/lib/seo'

export const revalidate = 86400

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { home, contact, services } = await getSitemapDocuments()
  const entries: MetadataRoute.Sitemap = []
  const seen = new Set<string>()

  const documents = [
    { path: '/', document: home },
    { path: '/contacto', document: contact },
    ...services.map((service) => ({ path: servicePath(service.slug), document: service })),
  ]

  for (const { path, document } of documents) {
    if (seen.has(path)) continue
    seen.add(path)
    if (document?.noIndex === true) continue
    const lastModified = document?._updatedAt
    entries.push({
      url: canonicalUrl(path),
      ...(lastModified && Number.isFinite(Date.parse(lastModified)) ? { lastModified } : {}),
    })
  }

  return entries
}
