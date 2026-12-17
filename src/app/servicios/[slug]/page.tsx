import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllServiceSlugs, getService, getSiteSettings } from '@/lib/sanity/queries'
import { polygraphOffices } from '@/lib/office-contact'
import { buildPageMetadata, officeEntityId, ORGANIZATION_ID, servicePath, SITE_ORIGIN } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ServiceHero } from '@/components/service/ServiceHero'
import { PolygraphOfficeLocations } from '@/components/service/PolygraphOfficeLocations'
import { BenefitsList } from '@/components/service/BenefitsList'
import { TrainingPrograms } from '@/components/service/TrainingPrograms'
import { FaqSection } from '@/components/sections/FaqSection'
import { serviceContent } from '@/lib/service-content'
import { serviceContactUrl } from '@/lib/contact'
import { CtaBanner } from '@/components/sections/CtaBanner'

interface PageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = true

export async function generateStaticParams() {
  const slugs = await getAllServiceSlugs()
  return slugs.map(({ slug }) => ({ slug: slug.current }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const [service, siteSettings] = await Promise.all([
    getService(slug),
    getSiteSettings(),
  ])

  if (!service) return {}

  const seo = service.seo
  const cmsTitle = seo?.metaTitle?.trim()
  const content = serviceContent(slug)
  // Only replace the audited titles. Subsequent editorial changes in Sanity take precedence.
  const title = content && (!cmsTitle || cmsTitle === content.previousTitle)
    ? content.searchTitle
    : cmsTitle || service.title

  return buildPageMetadata({
    path: servicePath(slug),
    title,
    description: seo?.metaDescription?.trim() || service.shortDescription || service.description,
    noIndex: seo?.noIndex,
    shareImage: seo?.ogImage?.asset?._ref ? seo.ogImage : service.heroImage,
    defaultShareImage: siteSettings?.defaultSeo?.ogImage,
    logo: siteSettings?.logo,
  })
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params
  const isPolygraph = slug === 'poligrafo'
  const [service, siteSettings] = await Promise.all([
    getService(slug),
    isPolygraph ? getSiteSettings() : null,
  ])

  if (!service) notFound()

  const content = serviceContent(slug)
  const heading = content?.heading ?? service.title
  const contactHref = serviceContactUrl(slug)
  const hasTrainingPrograms =
    service.trainingPrograms && service.trainingPrograms.length > 0

  const serviceUrl = `${SITE_ORIGIN}${servicePath(slug)}`

  // JSON-LD BreadcrumbList
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: `${SITE_ORIGIN}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Servicios',
        item: `${SITE_ORIGIN}/#servicios`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: service.title,
        item: serviceUrl,
      },
    ],
  }

  const locations = isPolygraph ? polygraphOffices(siteSettings?.offices) : []
  // JSON-LD Service schema
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: heading,
    description: service.description ?? undefined,
    '@id': `${serviceUrl}#service`,
    url: serviceUrl,
    provider: { '@id': ORGANIZATION_ID },
    availableChannel: locations.length ? locations.map(({ officeKey }) => ({
      '@type': 'ServiceChannel',
      serviceLocation: { '@id': officeEntityId(officeKey) },
    })) : undefined,
    areaServed: {
      '@type': 'Country',
      name: 'Ecuador',
    },
  }

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={serviceJsonLd} />

      <Breadcrumb
        items={[
          { label: 'Servicios', href: '/#servicios' },
          { label: service.title },
        ]}
      />

      <ServiceHero
        title={heading}
        headingClassName={slug === 'integrity-report' ? 'max-[384px]:text-[12.5vw]' : undefined}
        contactHref={contactHref}
        description={service.description}
        heroImage={service.heroImage}
      />

      {isPolygraph && <PolygraphOfficeLocations locations={locations} />}

      {service.benefits && service.benefits.length > 0 && (
        <BenefitsList
          heading={service.benefitsHeading}
          benefits={service.benefits}
        />
      )}

      {hasTrainingPrograms && (
        <TrainingPrograms programs={service.trainingPrograms!} />
      )}

      {content && (
        <FaqSection items={content.questions} serviceIntroduction={content.introduction} />
      )}

      <CtaBanner data={service.ctaBanner} contactHref={contactHref} />
    </>
  )
}
