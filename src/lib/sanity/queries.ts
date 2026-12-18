import { reviewedCopy } from './reviewed-copy'
import { sanityFetch as _sanityFetch } from './live'
import { client } from './client'
import { applyContactOverrides } from './contact-overrides'
import type {
  SiteSettingsData,
  HomepageData,
  ServiceData,
  ServiceListItem,
  ContactPageData,
  ClientLogoData,
} from './types'
import { groq } from 'next-sanity'

// Typed wrapper: sanityFetch from next-sanity/live infers return type from the
// QueryString generic, but we manage our own types. This wrapper accepts our
// known data types and casts internally.
async function sanityFetch<T>(options: { query: string; tags?: string[] }): Promise<{ data: T }> {
  const result = await (_sanityFetch as (o: { query: string; tags?: string[] }) => Promise<{ data: unknown }>)(options)
  return result as { data: T }
}

// ---------------------------------------------------------------------------
// Fragments
// ---------------------------------------------------------------------------

const seoFragment = groq`
  seo {
    metaTitle,
    metaDescription,
    ogImage { asset, hotspot, crop, alt },
    noIndex
  }
`

const ctaBannerFragment = groq`
  ctaBanner {
    heading,
    highlightedWord,
    ctaText,
    ctaHref
  }
`

const imageFragment = groq`{ asset, hotspot, crop, alt }`

// ---------------------------------------------------------------------------
// Site Settings
// ---------------------------------------------------------------------------

const siteSettingsQuery = groq`*[_type == "siteSettings"][0] {
  _id,
  _type,
  logo ${imageFragment},
  favicon ${imageFragment},
  companyName,
  companyFoundedYear,
  email,
  emails,
  whatsappNumber,
  offices[] {
    _key,
    city,
    addressLine1,
    addressLine2,
    phones,
    mapEmbedUrl
  },
  socialLinks[] {
    _key,
    platform,
    url
  },
  reportsAccessUrl,
  defaultSeo { metaTitle, metaDescription, ogImage ${imageFragment}, noIndex },
  googleAnalyticsId,
  businessHours
}`

export async function getSiteSettings(): Promise<SiteSettingsData> {
  const { data } = await sanityFetch<SiteSettingsData | null>({
    query: siteSettingsQuery,
    tags: ['siteSettings'],
  })
  return applyContactOverrides(data ?? { _id: 'siteSettings', _type: 'siteSettings', companyName: 'Integrity Solutions' })
}

// ---------------------------------------------------------------------------
// Homepage
// ---------------------------------------------------------------------------

const homepageQuery = groq`*[_type == "homepage"][0] {
  _id,
  _type,
  hero {
    heading,
    subheading,
    description,
    ctaText,
    ctaHref,
    backgroundImage ${imageFragment}
  },
  aboutHeading,
  aboutText,
  aboutImage ${imageFragment},
  certificationsHeading,
  certifications[] {
    _key,
    name,
    logo ${imageFragment},
    url
  },
  stats[] { _key, number, label },
  mission,
  vision,
  values,
  clientsHeading,
  servicesHeading,
  ${ctaBannerFragment},
  testimonials[] {
    _key,
    quote,
    authorName,
    authorRole,
    authorCompany,
    isAnonymized
  },
  processSteps[] {
    _key,
    stepNumber,
    title,
    description
  },
  faqItems[] {
    _key,
    question,
    answer
  },
  ${seoFragment}
}`

export async function getHomepage(): Promise<HomepageData> {
  const { data } = await sanityFetch<HomepageData>({
    query: homepageQuery,
    tags: ['homepage'],
  })
  if (!data) return data
  const { hero, aboutText, faqItems } = data
  return {
    ...data,
    hero: hero && { ...hero, description: reviewedCopy(hero.description) },
    aboutText: aboutText?.split('\n\n').map(paragraph => reviewedCopy(paragraph)).join('\n\n'),
    faqItems: faqItems?.map(item => ({ ...item, answer: reviewedCopy(item.answer) })),
  }
}

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------

const allServicesQuery = groq`*[_type == "service"] | order(order asc) {
  _id,
  title,
  slug,
  shortDescription,
  cardImage ${imageFragment}
}`

export async function getAllServices(): Promise<ServiceListItem[]> {
  const { data } = await sanityFetch<ServiceListItem[]>({
    query: allServicesQuery,
    tags: ['service'],
  })
  return data.map(item => ({ ...item, shortDescription: reviewedCopy(item.shortDescription) }))
}

const serviceQuery = groq`*[_type == "service" && slug.current == $slug] | order(_id asc) [0] {
  _id,
  _type,
  title,
  slug,
  description,
  shortDescription,
  heroImage ${imageFragment},
  cardImage ${imageFragment},
  benefitsHeading,
  benefits[] { _key, title, description },
  trainingPrograms[] {
    _key,
    title,
    certification,
    targetAudience,
    duration,
    topics
  },
  externalUrl,
  partnerLogo ${imageFragment},
  ${ctaBannerFragment},
  order,
  ${seoFragment}
}`

export async function getService(slug: string): Promise<ServiceData> {
  // Use client.fetch for parameterized queries — defineLive's sanityFetch
  // does not forward params to the GROQ runtime in next-sanity v12
  const data = await publishedClient.fetch<ServiceData>(
    serviceQuery,
    { slug },
    { next: { tags: [`service:${slug}`, 'service'] } },
  )
  if (!data) return data
  const { seo, benefits } = data
  return {
    ...data,
    description: reviewedCopy(data.description),
    shortDescription: reviewedCopy(data.shortDescription),
    benefits: benefits?.map(benefit => ({ ...benefit, title: reviewedCopy(benefit.title) })),
    seo: seo && { ...seo, metaDescription: reviewedCopy(seo.metaDescription) },
  }
}

const publishedClient = client.withConfig({ useCdn: false, perspective: 'published' })
const serviceWithSlug = groq`*[_type == "service" && defined(slug.current) && slug.current != ""]`
const allServiceSlugsQuery = groq`${serviceWithSlug} { slug }`

export async function getAllServiceSlugs(): Promise<Array<{ slug: { current: string } }>> {
  // Must use plain client.fetch — sanityFetch calls draftMode() which is
  // forbidden inside generateStaticParams (build-time, no HTTP request context)
  return publishedClient.fetch<Array<{ slug: { current: string } }>>(
    allServiceSlugsQuery,
    {},
    { next: { tags: ['service'] } },
  )
}

type SitemapDocument = {
  noIndex?: boolean
}

const sitemapQuery = groq`{
  "home": *[_type == "homepage"][0] { "noIndex": seo.noIndex },
  "contact": *[_type == "contactPage"][0] { "noIndex": seo.noIndex },
  "services": ${serviceWithSlug} | order(slug.current asc, _id asc) {
    "slug": slug.current,
    "noIndex": seo.noIndex
  }
}`

export async function getSitemapDocuments() {
  return publishedClient.fetch<{
    home: SitemapDocument | null
    contact: SitemapDocument | null
    services: Array<SitemapDocument & { slug: string }>
  }>(sitemapQuery, {}, { next: { tags: ['homepage', 'contactPage', 'service'] } })
}

// ---------------------------------------------------------------------------
// Contact Page
// ---------------------------------------------------------------------------

const contactPageQuery = groq`*[_type == "contactPage"][0] {
  _id,
  _type,
  heading,
  formSubjectOptions,
  whatsappCtaText,
  ${seoFragment}
}`

export async function getContactPage(): Promise<ContactPageData> {
  const { data } = await sanityFetch<ContactPageData>({
    query: contactPageQuery,
    tags: ['contactPage'],
  })
  return data
}

// ---------------------------------------------------------------------------
// Client Logos
// ---------------------------------------------------------------------------

const clientLogosQuery = groq`*[_type == "clientLogo"] | order(order asc) {
  _id,
  _type,
  name,
  logo ${imageFragment},
  url,
  order
}`

export async function getClientLogos(): Promise<ClientLogoData[]> {
  const { data } = await sanityFetch<ClientLogoData[]>({
    query: clientLogosQuery,
    tags: ['clientLogo'],
  })
  return data
}
