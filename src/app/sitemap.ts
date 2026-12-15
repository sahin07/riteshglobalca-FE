import type { MetadataRoute } from 'next'
import { HIDE_ARTICLES } from '@/lib/hideArticles'
import { HIDE_BLOGS } from '@/lib/hideBlogs'
import {
  categoryHref,
  moduleHref,
  serviceHref,
  subcategoryHref,
  findServiceAncestors,
} from '@/lib/serviceHierarchy'
import { getMainModules, getServiceCategories, getServiceSubcategories, getServices } from '@/lib/strapi'
import { SITE_URL, selfCanonical } from '@/lib/seo'

const STATIC_PATHS = [
  '/',
  '/about',
  '/services',
  '/pricing',
  '/contact',
  '/newsletter',
  '/careers',
  '/faq',
  '/insights',
  '/privacy',
  '/terms',
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const entries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: selfCanonical(path),
    lastModified: now,
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : path === '/services' || path === '/contact' ? 0.9 : 0.7,
  }))

  if (!HIDE_ARTICLES) {
    entries.push({
      url: selfCanonical('/articles'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.6,
    })
  }

  if (!HIDE_BLOGS) {
    entries.push({
      url: selfCanonical('/blog'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.6,
    })
  }

  try {
    const [modules, categories, subcategories, services] = await Promise.all([
      getMainModules(),
      getServiceCategories(),
      getServiceSubcategories(),
      getServices(),
    ])
    const tree = { modules, categories, subcategories }

    for (const mod of modules) {
      entries.push({
        url: `${SITE_URL}${moduleHref(mod.slug)}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.8,
      })
    }

    for (const cat of categories) {
      const modSlug = cat.mainModule?.slug
      if (!modSlug) continue
      entries.push({
        url: `${SITE_URL}${categoryHref(modSlug, cat.slug)}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.75,
      })
    }

    for (const sub of subcategories) {
      const cat = categories.find(
        (c) => c.id === sub.category?.id || (sub.category?.slug && c.slug === sub.category.slug)
      )
      const modSlug = cat?.mainModule?.slug
      if (!modSlug || !cat) continue
      entries.push({
        url: `${SITE_URL}${subcategoryHref(modSlug, cat.slug, sub.slug)}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.7,
      })
    }

    for (const service of services) {
      const ancestors = findServiceAncestors(service, tree)
      const path =
        ancestors?.module && ancestors?.category && ancestors?.subcategory
          ? {
              moduleSlug: ancestors.module.slug,
              categorySlug: ancestors.category.slug,
              subcategorySlug: ancestors.subcategory.slug,
            }
          : undefined
      entries.push({
        url: `${SITE_URL}${serviceHref(service.slug, path)}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.65,
      })
    }
  } catch (error) {
    console.error('sitemap: failed to load service tree', error)
  }

  // De-dupe by URL
  const seen = new Set<string>()
  return entries.filter((entry) => {
    if (seen.has(entry.url)) return false
    seen.add(entry.url)
    return true
  })
}
