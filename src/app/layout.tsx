import type { Metadata } from 'next'
import { Montserrat, DM_Sans } from 'next/font/google'
import Script from 'next/script'
import '@/styles/globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { getSiteSettings } from '@/lib/sanity/queries'
import { SanityLive } from '@/lib/sanity/live'
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider'
import { PageTransitionOverlay } from '@/components/providers/PageTransitionOverlay'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { JsonLd } from '@/components/seo/JsonLd'
import { urlForImage } from '@/lib/sanity/image'
import { ORGANIZATION_ID, SITE_NAME, SITE_ORIGIN } from '@/lib/seo'
import { officeContactId } from '@/lib/office-contact'
import type { SiteSettingsData } from '@/lib/sanity/types'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: SITE_NAME,
  verification: {
    google: '5e128371297fad39',
  },
}

function buildOrganizationJsonLd(siteSettings: SiteSettingsData | null) {
  const name = siteSettings?.companyName || SITE_NAME
  const officeData = siteSettings?.offices ?? []
  const offices = officeData.flatMap((office) => {
    const city = office.city?.trim()
    const streetAddress = [office.addressLine1, office.addressLine2]
      .filter((line) => line?.trim())
      .join(', ')
    if (!city || !streetAddress) return []
    const contactId = officeContactId(office, officeData)

    return [{
      '@type': 'LocalBusiness',
      '@id': `${SITE_ORIGIN}/#office-${encodeURIComponent(office._key)}`,
      name: `${name} - ${city}`,
      url: contactId ? `${SITE_ORIGIN}/contacto#${contactId}` : undefined,
      parentOrganization: { '@id': ORGANIZATION_ID },
      address: {
        '@type': 'PostalAddress',
        addressLocality: city,
        addressCountry: 'EC',
        streetAddress,
      },
      telephone: office.phones?.length ? office.phones : undefined,
    }]
  })

  const socialProfiles = siteSettings?.socialLinks
    ?.filter((link) => link.platform?.trim().toLowerCase() !== 'whatsapp')
    .map((link) => link.url?.trim())
    .filter((url) => url && url !== 'https://www.linkedin.com/company/integrity-solutions-ec/')

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': SITE_ORIGIN + '/#website',
        name,
        url: SITE_ORIGIN + '/',
        inLanguage: 'es-EC',
        publisher: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name,
        url: `${SITE_ORIGIN}/`,
        logo: siteSettings?.logo?.asset?._ref
          ? urlForImage(siteSettings.logo).width(600).url()
          : undefined,
        email: siteSettings?.emails?.length ? siteSettings.emails : siteSettings?.email || undefined,
        contactPoint: siteSettings?.emails?.map(email => ({
          '@type': 'ContactPoint',
          contactType: 'Información comercial',
          email,
          areaServed: 'EC',
          availableLanguage: 'es',
        })),
        sameAs: socialProfiles?.length ? socialProfiles : undefined,
        location: offices.length ? offices.map((office) => ({ '@id': office['@id'] })) : undefined,
      },
      ...offices,
    ],
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const siteSettings = await getSiteSettings()
  const orgJsonLd = buildOrganizationJsonLd(siteSettings)

  return (
    <html data-scroll-behavior="smooth" lang="es" className={`${montserrat.variable} ${dmSans.variable}`}>
      <body className="bg-white text-[#3F3F3F]">
        <a href="#main-content" className="skip-to-content">
          Saltar al contenido principal
        </a>

        <JsonLd data={orgJsonLd} />

        <PageTransitionOverlay />

        <SmoothScrollProvider>
          <Header siteSettings={siteSettings} />

          <main id="main-content">{children}</main>

          <Footer siteSettings={siteSettings} />
        </SmoothScrollProvider>
        <SanityLive />
        <WhatsAppButton phoneNumber={siteSettings?.whatsappNumber} />

        {siteSettings?.googleAnalyticsId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${siteSettings.googleAnalyticsId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${siteSettings.googleAnalyticsId}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
