import { CareersHero } from '@/components/CareersHero'
import { JobOpenings } from '@/components/JobOpenings'
import { ContactBanner } from '@/components/ContactBanner'
import { getCareerPageData, getJobs } from '@/lib/strapi'
import { Metadata } from 'next'
import SEO from '@/components/SEO'
import { canonicalAlternates } from '@/lib/seo'
import { BreadcrumbJsonLd } from '@/components/BreadcrumbJsonLd'

export async function generateMetadata(): Promise<Metadata> {
  const careerData = await getCareerPageData()
  const seo = careerData?.seo
  return {
    title: seo?.metaTitle || 'Careers | Ritesh Arora & Associates',
    description: seo?.metaDescription || 'Join Ritesh Arora & Associates.',
    alternates: canonicalAlternates('/careers', seo?.canonicalURL || seo?.canonicalUrl),
  }
}

export default async function CareersPage() {
  const [careerData, jobs] = await Promise.all([
    getCareerPageData(),
    getJobs()
  ]);

  return (
    <>
    <BreadcrumbJsonLd pathname="/careers" />
    <main className="bg-white min-h-screen flex flex-col">
      <SEO seo={careerData?.seo} />
      <CareersHero data={careerData} />
      <JobOpenings jobs={jobs} />
    </main>
    </>
  )
}
