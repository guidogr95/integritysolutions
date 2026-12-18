import { WebPage } from '@/components/seo/WebPage'
import { companyYears } from '@/lib/homepage'
import type { Metadata } from 'next'
import { getSiteSettings, getHomepage, getAllServices, getClientLogos } from '@/lib/sanity/queries'
import { buildPageMetadata } from '@/lib/seo'
import { Hero } from '@/components/sections/Hero'
import { AboutSection } from '@/components/sections/AboutSection'
import { CertificationsBar } from '@/components/sections/CertificationsBar'
import { StatsCounter } from '@/components/sections/StatsCounter'
import { MissionVisionValues } from '@/components/sections/MissionVisionValues'
import { ServiceCards } from '@/components/sections/ServiceCards'
import { ClientMarquee } from '@/components/sections/ClientMarquee'
import { CtaBanner } from '@/components/sections/CtaBanner'
import { LocationMaps } from '@/components/sections/LocationMaps'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { IndustriesSection } from '@/components/sections/IndustriesSection'
import { HowWeWork } from '@/components/sections/HowWeWork'
import { FaqSection } from '@/components/sections/FaqSection'

export const revalidate = 86400

export async function generateMetadata(): Promise<Metadata> {
  const [homepage, siteSettings] = await Promise.all([getHomepage(), getSiteSettings()])
  const seo = homepage?.seo
  const cmsTitle = seo?.metaTitle?.trim()
  // The current CMS title was saved with its last word truncated.
  const title = cmsTitle && cmsTitle !== 'Integrity Solutions | Evaluación de Integridad de Talento H'
    ? cmsTitle
    : 'Evaluación de integridad laboral en Ecuador'

  const cmsDescription = seo?.metaDescription?.trim()
  const description = cmsDescription &&
    cmsDescription !== 'Empresa ecuatoriana con 18+ años evaluando la integridad del talento humano. Polígrafo, verificación de antecedentes (Integrity Report) y AMITAI® Honestidad'
    ? cmsDescription
    : 'Compare pruebas de polígrafo, verificación de antecedentes y el test AMITAI® Honestidad para su empresa. Consulte con nuestras oficinas en Quito y Guayaquil.'

  return buildPageMetadata({
    path: '/',
    title,
    description,
    noIndex: seo?.noIndex,
    shareImage: seo?.ogImage,
    defaultShareImage: siteSettings?.defaultSeo?.ogImage,
    logo: siteSettings?.logo,
  })
}

export default async function HomePage() {
  const [siteSettings, homepage, services, clientLogos] = await Promise.all([
    getSiteSettings(),
    getHomepage(),
    getAllServices(),
    getClientLogos(),
  ])

  const years = companyYears()
  return (
    <>
      <WebPage path="/" name={siteSettings.companyName} />
      <Hero hero={homepage?.hero} years={years} />

      <AboutSection
        years={years}
        serviceCount={services.length}
        aboutHeading={homepage?.aboutHeading}
        aboutText={homepage?.aboutText}
        aboutImage={homepage?.aboutImage}
      />

      <CertificationsBar
        heading={homepage?.certificationsHeading}
        certifications={homepage?.certifications}
      />

      <StatsCounter years={years} stats={homepage?.stats} />

      <TestimonialsSection testimonials={homepage?.testimonials} />

      <MissionVisionValues
        mission={homepage?.mission}
        vision={homepage?.vision}
        values={homepage?.values}
      />

      <ServiceCards heading={homepage?.servicesHeading} services={services} />

      <IndustriesSection />

      <HowWeWork steps={homepage?.processSteps} />

      <FaqSection items={homepage?.faqItems} />

      <ClientMarquee heading={homepage?.clientsHeading} clients={clientLogos} />

      <CtaBanner data={homepage?.ctaBanner} whatsappNumber={siteSettings?.whatsappNumber} />

      <LocationMaps offices={siteSettings?.offices} />
    </>
  )
}
