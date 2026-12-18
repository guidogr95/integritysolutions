import type { MetadataRoute } from 'next'
import { getSitemapDocuments } from '@/lib/sanity/queries'
import { canonicalUrl, servicePath } from '@/lib/seo'
import { sitemapEntries } from '@/lib/sitemap'

export const revalidate = 86400

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { home, contact, services } = await getSitemapDocuments()
  return sitemapEntries([
    { url: canonicalUrl('/'), noIndex: home?.noIndex },
    { url: canonicalUrl('/contacto'), noIndex: contact?.noIndex },
    ...services.map(({ slug, noIndex }) => ({ url: canonicalUrl(servicePath(slug)), noIndex })),
  ])
}
