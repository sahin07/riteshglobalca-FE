import { Metadata } from 'next'
import { ServiceHero } from '@/components/ServiceHero'
import { ServicesCardsGrid } from '@/components/shared/ServicesCardsGrid'
import { SharedTestimonials } from '@/components/shared/SharedTestimonials'
import { SharedFAQ } from '@/components/shared/SharedFAQ'
import { getMainModules, getServicesPage, getStrapiMedia } from '@/lib/strapi'
import { getSharedServicesSections } from '@/lib/sharedServicesSections'
import { moduleHref } from '@/lib/serviceHierarchy'
import { canonicalAlternates, safeBrochureOrContactLink } from '@/lib/seo'
import { FaqJsonLd } from '@/components/FaqJsonLd'
import { BreadcrumbJsonLd } from '@/components/BreadcrumbJsonLd'

export const metadata: Metadata = {
  title: 'Services | Ritesh Arora & Associates',
  description: 'Expert CA services including Incorporation, GST, Tax Advisory, and Audits.',
  alternates: canonicalAlternates('/services'),
}

export default async function ServicesPage() {
  const [pageData, modules, shared] = await Promise.all([
    getServicesPage(),
    getMainModules(),
    getSharedServicesSections(),
  ])

  const moduleCards = modules.map((mod) => ({
    title: mod.title,
    description:
      mod.intro ||
      mod.description ||
      `Explore ${mod.title} services and compliance support.`,
    href: moduleHref(mod.slug),
  }))

  const fallbackCards = [
    {
      title: 'India Practice',
      description: 'GST, direct tax, MCA compliances, audits, and end-to-end India business support.',
      href: '/services/india-practice',
    },
    {
      title: 'International Practice',
      description: 'Cross-border tax, transfer pricing, global setup, and international advisory.',
      href: '/services/international-practice',
    },
  ]

  const cards = moduleCards.length > 0 ? moduleCards : fallbackCards

  // D03: /brochure.pdf is 404 — don't link to it until a real PDF is uploaded
  const rawSecondaryLink = pageData?.secondaryButtonLink || '/contact'
  const secondaryLink = safeBrochureOrContactLink(rawSecondaryLink)
  const brochureBroken =
    /brochure\.pdf|\/brochure$/i.test(rawSecondaryLink) && secondaryLink === '/contact'
  const secondaryText = brochureBroken
    ? 'Talk to a CA'
    : pageData?.secondaryButtonText || 'Talk to a CA'

  return (
    <>
      <FaqJsonLd faqs={shared.faqs} />
      <BreadcrumbJsonLd pathname="/services" />
    <main className="flex min-h-screen flex-col bg-white">
      <ServiceHero
        title={pageData?.heroTitle || 'Our Professional CA Services'}
        subtitle={
          pageData?.heroSubtitle ||
          'Expert guidance delivered with accuracy, transparency, and long-term value.'
        }
        backgroundImage={getStrapiMedia(pageData?.heroBackgroundImage?.url)}
        primaryButtonText={pageData?.primaryButtonText || 'Book free consultation'}
        primaryButtonLink={pageData?.primaryButtonLink || '/contact'}
        secondaryButtonText={secondaryText}
        secondaryButtonLink={secondaryLink}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
      />

      <ServicesCardsGrid
        title="Our Core Services"
        subtitle="Choose a practice area to explore our full service catalogue."
        items={cards}
      />

      <SharedTestimonials
        badge="Google Reviews"
        logoSrc="/images/google-reviews-logo.png"
        items={shared.testimonials}
        googleSummary={shared.googleSummary}
      />
      <SharedFAQ items={shared.faqs} />
    </main>
    </>
  )
}
