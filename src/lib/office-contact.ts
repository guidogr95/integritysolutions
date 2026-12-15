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
