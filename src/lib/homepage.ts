// The public corporate profile and incorporation record agree (docs/seo-geo/14).
// The old Sanity value 2006 does not establish company or team experience.
export function companyYears(now = new Date()) {
  const local = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Guayaquil', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now)
  const part = (type: string) => Number(local.find(p => p.type === type)?.value)
  const beforeAnniversary = part('month') * 100 + part('day') < 623
  return part('year') - 2008 - Number(beforeAnniversary)
}

export function heroDestination(label: string, href?: string) {
  const target = href?.trim() || '#nosotros'
  return label.trim() === 'Conocer nuestros servicios' && target === '#nosotros'
    ? '#servicios'
    : target
}
