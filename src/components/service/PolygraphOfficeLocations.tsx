import Link from 'next/link'
import { serviceContactUrl } from '@/lib/contact'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { polygraphOffices } from '@/lib/office-contact'

interface PolygraphOfficeLocationsProps {
  locations: ReturnType<typeof polygraphOffices>
}

export function PolygraphOfficeLocations({ locations }: PolygraphOfficeLocationsProps) {
  if (locations.length === 0) return null

  return (
    <section aria-label="Atención por sede" className="py-20 lg:py-28 bg-white">
      <Container>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {locations.map(({ contactId, city, address, sectionId, key }) => (
            <article key={contactId} id={sectionId} className="scroll-mt-24 rounded-2xl border border-[#E8E8E6] bg-white p-8">
              <SectionHeading centered={false} className="mb-4">
                Pruebas poligráficas en {city}
              </SectionHeading>
              <address className="mb-5 not-italic leading-relaxed text-[#6B6B6B]">
                {address.map((line, index) => (
                  <span key={index} className="block">{line}</span>
                ))}
              </address>
              <div className="flex flex-wrap gap-x-5 gap-y-3 font-semibold text-[#032D51]">
                <Link href={`/contacto#${contactId}`} className="underline underline-offset-4 hover:text-[#1C4990]">
                  Ver oficina de {city}
                </Link>
                <Link href={serviceContactUrl('poligrafo', key)} className="underline underline-offset-4 hover:text-[#1C4990]">
                  Cotizar en {city}
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 mb-4 leading-relaxed text-[#6B6B6B]">
          Si aún no ha elegido una sede, puede solicitar una cotización general. Indique el tipo de prueba, el número de personas y las fechas previstas.
        </p>
        <Button href={serviceContactUrl('poligrafo')} variant="secondary">
          Cotizar prueba de polígrafo
        </Button>
      </Container>
    </section>
  )
}
