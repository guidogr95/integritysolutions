import { whatsappUrl, DEFAULT_WHATSAPP_NUMBER } from '../contact'
import type { OfficeLocationData, SiteSettingsData, SocialLinkData } from './types'

// Temporary bridge until the existing production document is updated in Sanity.
const linkedinUrl = 'https://www.linkedin.com/company/integritysolutions-ec/'
const guayaquil: OfficeLocationData = {
  _key: 'guayaquil',
  city: 'Guayaquil',
  addressLine1: 'Edificio Ágora XXI, oficina 612',
  addressLine2: 'Av. Joaquín Orrantia, manzana 60, frente al Mall del Sol',
  phones: ['+593 99 552 7670', '+593 99 552 7732'],
  // Google Maps place ID (CID) for Ágora Ciudad Viva.
  mapEmbedUrl: 'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!3m2!1m1!4s14917736331381568047',
}

export function applyContactOverrides(settings: SiteSettingsData): SiteSettingsData {
  const offices = settings.offices ?? []
  const hasGuayaquil = offices.some((office) => office.city?.trim().toLocaleLowerCase('es') === 'guayaquil')
  const socialLinks = (settings.socialLinks ?? []).map((social): SocialLinkData => {
    const platform = social.platform.toLowerCase()
    // Only replace the known IT namesake. Future CMS edits take precedence.
    if (platform === 'facebook' && /^https:\/\/(?:www\.)?facebook\.com\/IntegritySolutionsEC\/?$/i.test(social.url?.trim() ?? '')) {
      return { ...social, url: 'https://www.facebook.com/VerificaciondeIntegridad/' }
    }
    if (platform === 'linkedin') return { ...social, url: linkedinUrl }
    if (platform === 'whatsapp') return { ...social, url: whatsappUrl() }
    return social
  })
  if (!socialLinks.some((social) => social.platform.toLowerCase() === 'linkedin')) {
    socialLinks.push({ _key: 'linkedin-contact', platform: 'linkedin', url: linkedinUrl })
  }
  return {
    ...settings,
    whatsappNumber: DEFAULT_WHATSAPP_NUMBER,
    emails: Array.from(new Set([settings.email, ...(settings.emails ?? []), 'vguevara@integritysolutions.ec', 'ppadilla@integritysolutions.ec'].filter((email): email is string => Boolean(email)))),
    offices: hasGuayaquil ? offices.map((office) => office.city?.trim().toLocaleLowerCase('es') === 'guayaquil' ? { ...office, ...guayaquil, _key: office._key } : office) : [...offices, guayaquil],
    socialLinks,
  }
}
