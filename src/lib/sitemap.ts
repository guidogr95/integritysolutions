// First record wins, matching the public service query's _id ordering.
// Sanity edits alone cannot date composed pages. Omit lastmod until a source
// accounts for significant published changes in both CMS content and code.
export function sitemapEntries(pages: readonly { url: string; noIndex?: boolean }[]) {
  const seen = new Set<string>()
  return pages.flatMap(({ url, noIndex }) => {
    if (seen.has(url)) return []
    seen.add(url)
    return noIndex ? [] : [{ url }]
  })
}
