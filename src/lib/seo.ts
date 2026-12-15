export const SITE_URL = 'https://riteshglobalca.com'
export const SITE_HOST = 'riteshglobalca.com'

/** Build a self-referencing canonical for a path (must start with /). */
export function selfCanonical(path: string = '/'): string {
  if (!path || path === '/') return SITE_URL
  const normalized = path.startsWith('/') ? path : `/${path}`
  // Strip query/hash; trailing slash only for root
  const clean = normalized.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/'
  return clean === '/' ? SITE_URL : `${SITE_URL}${clean}`
}

/**
 * Prefer a CMS canonical only when it points at this site.
 * External domains (e.g. ca-firm.com) and empty values fall back to self.
 */
export function resolveCanonical(
  path: string,
  cmsCanonical?: string | null
): string {
  const fallback = selfCanonical(path)
  if (!cmsCanonical || typeof cmsCanonical !== 'string') return fallback

  const trimmed = cmsCanonical.trim()
  if (!trimmed) return fallback

  try {
    const url = new URL(trimmed, SITE_URL)
    const host = url.hostname.replace(/^www\./, '').toLowerCase()
    if (host !== SITE_HOST) return fallback
    return selfCanonical(url.pathname || path)
  } catch {
    // Relative path from CMS
    if (trimmed.startsWith('/')) return selfCanonical(trimmed)
    return fallback
  }
}

/** Metadata helper: self-canonical alternates block. */
export function canonicalAlternates(
  path: string,
  cmsCanonical?: string | null
) {
  return {
    canonical: resolveCanonical(path, cmsCanonical),
  }
}

/** Rewrite broken / missing brochure PDF links to a safe destination. */
export function safeBrochureOrContactLink(href?: string | null): string {
  if (!href) return '/contact'
  const value = href.trim()
  if (!value) return '/contact'
  const lower = value.toLowerCase()
  if (lower.includes('brochure.pdf') || lower.endsWith('/brochure')) {
    return '/contact'
  }
  return value
}
