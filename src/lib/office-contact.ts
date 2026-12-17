import type { OfficeLocationData } from '@/lib/sanity/types'

function cityKey(office: OfficeLocationData) {
  return office.city?.trim().toLowerCase()
}

export function officeContactId(office: OfficeLocationData, offices: readonly OfficeLocationData[]) {
  const city = cityKey(office)
  if (city !== 'quito' && city !== 'guayaquil') return undefined
  if (offices.filter((candidate) => cityKey(candidate) === city).length !== 1) return undefined
  return `oficina-${city}`
}

export function polygraphOffices(offices: readonly OfficeLocationData[] = []) {
  return offices.flatMap((office) => {
    const contactId = officeContactId(office, offices)
    const address = [office.addressLine1, office.addressLine2]
      .map((line) => line?.trim())
      .filter(Boolean)
    if (!contactId || !address.length) return []

    const key = cityKey(office)
    return [{
      officeKey: office._key,
      key,
      city: office.city.trim(),
      address,
      contactId,
      sectionId: `poligrafo-${key}`,
    }]
  })
}

// Only link the reviewed pins while they match the embedded maps.
export function officeMap(office: OfficeLocationData) {
  if (cityKey(office) === 'quito' && office.mapEmbedUrl?.includes('0xac28efccab48eeaa')) {
    return { label: 'Ver oficina en Google Maps', url: 'https://www.google.com/maps?cid=12405428835918081706' }
  }
  if (cityKey(office) === 'guayaquil' && office.mapEmbedUrl?.includes('!4s14917736331381568047')) {
    return { label: 'Ver edificio en Google Maps', url: 'https://www.google.com/maps?cid=14917736331381568047' }
  }
}
