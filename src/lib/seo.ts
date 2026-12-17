import type { Metadata } from 'next'
import { urlForImage } from '@/lib/sanity/image'
import type { SanityImageAsset, SeoData } from '@/lib/sanity/types'

export const SITE_ORIGIN = 'https://www.integritysolutions.ec'
export const SITE_NAME = 'Integrity Solutions'
export const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`

export function officeEntityId(key: string) {
  return `${SITE_ORIGIN}/#office-${encodeURIComponent(key)}`
}

export function canonicalUrl(path: string) {
  return path === '/' ? SITE_ORIGIN : `${SITE_ORIGIN}${path}`
}

export function servicePath(slug: string) {
  return `/servicios/${encodeURIComponent(slug)}`
}

interface PageMetadataOptions {
  path: string
  title: string
  description?: string
  noIndex?: SeoData['noIndex']
  shareImage?: SanityImageAsset
  defaultShareImage?: SanityImageAsset
  logo?: SanityImageAsset
}

export function buildPageMetadata({
  path,
  title,
  description,
  noIndex,
  shareImage,
  defaultShareImage,
  logo,
}: PageMetadataOptions): Metadata {
  const titleWithoutSuffix = title.trim().replace(/(?:\s*[|–—-]\s*Integrity Solutions®?)+$/iu, '')
  const brandedTitle = /\bIntegrity Solutions\b/iu.test(titleWithoutSuffix)
    ? titleWithoutSuffix
    : `${titleWithoutSuffix} | ${SITE_NAME}`

  const image = shareImage?.asset?._ref ? shareImage : defaultShareImage
  const socialImage = image?.asset?._ref
    ? {
        url: urlForImage(image).width(1200).height(630).format('jpg').url(),
        alt: image.alt || undefined,
        width: 1200,
        height: 630,
      }
    : logo?.asset?._ref
      ? {
          url: urlForImage(logo).ignoreImageParams().fit('fill').bg('ffffff').width(1200).height(630).format('jpg').url(),
          alt: SITE_NAME,
          width: 1200,
          height: 630,
        }
      : undefined
  const canonical = canonicalUrl(path)

  return {
    title: brandedTitle,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'es_EC',
      url: canonical,
      title: brandedTitle,
      description,
      images: socialImage ? [socialImage] : undefined,
    },
    twitter: {
      card: socialImage ? 'summary_large_image' : 'summary',
      title: brandedTitle,
      description,
      images: socialImage ? [socialImage] : undefined,
    },
    robots: noIndex ? { index: false, follow: false } : undefined,
  }
}
