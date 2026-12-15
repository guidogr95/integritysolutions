import Link from 'next/link'
import { serviceContactUrl } from '@/lib/contact'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { officeContactId } from '@/lib/office-contact'
import type { OfficeLocationData } from '@/lib/sanity/types'

interface PolygraphOfficeLocationsProps {
  offices?: OfficeLocationData[]
}

export function PolygraphOfficeLocations({ offices = [] }: PolygraphOfficeLocationsProps) {
  const locations = offices.flatMap((office) => {
    const contactId = officeContactId(office, offices)
    const address = [office.addressLine1, office.addressLine2]
      .map((line) => line?.trim())
      .filter(Boolean)

    return contactId && address.length
      ? [{ contactId, city: office.city.trim(), address }]
      : []
  })

  if (locations.length === 0) return null

  return (
    <section aria-label="Atención por sede" className="py-20 lg:py-28 bg-white">
      <Container>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {locations.map(({ contactId, city, address }) => (
            <article key={contactId} className="rounded-2xl border border-[#E8E8E6] bg-white p-8">
              <SectionHeading centered={false} className="mb-4">
                Pruebas poligráficas en {city}
              </SectionHeading>
              <address className="mb-5 not-italic leading-relaxed text-[#6B6B6B]">
                {address.map((line, index) => (
                  <span key={index} className="block">{line}</span>
                ))}
              </address>
              <Link
                href={`/contacto#${contactId}`}
                className="font-semibold text-[#032D51] underline underline-offset-4 hover:text-[#1C4990]"
              >
                Ver oficina de {city}
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-8 mb-4 leading-relaxed text-[#6B6B6B]">
          Para cotizar, indique la ciudad, el tipo de prueba, el número de personas y las fechas previstas.
        </p>
        <Button href={serviceContactUrl('poligrafo')} variant="secondary">
          Cotizar prueba de polígrafo
        </Button>
      </Container>
    </section>
  )
}
