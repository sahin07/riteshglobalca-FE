import { OFFICE_LOCATION } from '@/lib/officeLocation'
import { SITE_URL, selfCanonical } from '@/lib/seo'

const ORG_ID = `${SITE_URL}/#organization`
const LOCAL_ID = `${SITE_URL}/#localbusiness`
const PERSON_ID = `${SITE_URL}/#ritesh-arora`

export function organizationGraph() {
  const sameAs = Object.values(OFFICE_LOCATION.social).filter(Boolean)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: OFFICE_LOCATION.name,
        url: SITE_URL,
        logo: `${SITE_URL}/logo.webp`,
        telephone: OFFICE_LOCATION.phoneTel,
        address: postalAddress(),
        sameAs,
      },
      {
        '@type': ['AccountingService', 'LocalBusiness'],
        '@id': LOCAL_ID,
        name: OFFICE_LOCATION.name,
        url: SITE_URL,
        image: `${SITE_URL}/og-image.png`,
        telephone: OFFICE_LOCATION.phoneTel,
        priceRange: '$$',
        address: postalAddress(),
        geo: {
          '@type': 'GeoCoordinates',
          latitude: OFFICE_LOCATION.geo.latitude,
          longitude: OFFICE_LOCATION.geo.longitude,
        },
        areaServed: [
          { '@type': 'City', name: 'Amritsar' },
          { '@type': 'State', name: 'Punjab' },
          { '@type': 'Country', name: 'India' },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '18:00',
          },
        ],
        parentOrganization: { '@id': ORG_ID },
        founder: { '@id': PERSON_ID },
        sameAs,
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'CA Ritesh Arora',
        jobTitle: 'Senior Partner',
        worksFor: { '@id': ORG_ID },
        url: `${SITE_URL}/about`,
        sameAs: [OFFICE_LOCATION.social.founderLinkedin],
      },
    ],
  }
}

function postalAddress() {
  return {
    '@type': 'PostalAddress',
    streetAddress: OFFICE_LOCATION.streetAddress,
    addressLocality: OFFICE_LOCATION.addressLocality,
    addressRegion: OFFICE_LOCATION.addressRegion,
    postalCode: OFFICE_LOCATION.postalCode,
    addressCountry: OFFICE_LOCATION.addressCountry,
  }
}

export function breadcrumbSchema(pathname: string) {
  const items = [{ name: 'Home', path: '/' }]
  const parts = pathname.split('/').filter(Boolean)
  let acc = ''
  for (const part of parts) {
    acc += `/${part}`
    items.push({
      name: decodeURIComponent(part).replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      path: acc,
    })
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: selfCanonical(item.path),
    })),
  }
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  const clean = faqs.filter((f) => f.question && f.answer)
  if (!clean.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: clean.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
      },
    })),
  }
}

export function serviceSchema(opts: {
  name: string
  description?: string | null
  path: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description || undefined,
    url: selfCanonical(opts.path),
    provider: { '@id': LOCAL_ID },
    areaServed: 'IN',
    serviceType: opts.name,
  }
}

export function articleSchema(opts: {
  title: string
  description?: string | null
  path: string
  datePublished?: string | null
  image?: string | null
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.description || undefined,
    url: selfCanonical(opts.path),
    datePublished: opts.datePublished || undefined,
    image: opts.image || `${SITE_URL}/og-image.png`,
    author: { '@id': PERSON_ID },
    publisher: { '@id': ORG_ID },
  }
}
