import { useHead, useSeoMeta, useRuntimeConfig } from '#imports'
import { COMPANY_FULL_NAME, SITE_ORIGIN } from '~/utils/contactInfo'
import { resolvePublicAssetUrl } from '~/utils/publicAsset'

export interface SeoPageOptions {
  title: string
  description: string
  path: string
  keywords?: string
  ogImage?: string
  ogType?: 'website' | 'article'
  noindex?: boolean
}

export function buildCanonicalUrl(path: string, origin = SITE_ORIGIN): string {
  const normalizedOrigin = origin.replace(/\/$/, '')
  if (!path || path === '/') {
    return `${normalizedOrigin}/`
  }
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `${normalizedOrigin}${cleanPath.replace(/\/+$/, '')}`
}

export function useSeoPage(options: SeoPageOptions) {
  const config = useRuntimeConfig()
  const origin = config.public.siteOrigin || SITE_ORIGIN
  const canonicalUrl = buildCanonicalUrl(options.path, origin)
  const resolvedOgImage = options.ogImage
    ? options.ogImage.startsWith('http')
      ? options.ogImage
      : resolvePublicAssetUrl(options.ogImage, config.app.cdnURL || origin)
    : undefined

  useHead({
    title: options.title,
    link: options.noindex
      ? []
      : [{ rel: 'canonical', href: canonicalUrl }]
  })

  useSeoMeta({
    title: options.title,
    description: options.description,
    keywords: options.keywords,
    ogTitle: options.title,
    ogDescription: options.description,
    ogType: options.ogType || 'website',
    ogUrl: canonicalUrl,
    ogSiteName: COMPANY_FULL_NAME,
    ogImage: resolvedOgImage,
    robots: options.noindex ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large'
  })

  return { canonicalUrl }
}
