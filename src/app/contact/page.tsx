import { Metadata } from 'next'
import { ContactHero } from '@/components/ContactHero'
import { ContactContent } from '@/components/ContactContent'
import { fetchContactPageData } from '@/data/strapi'
import { resolveContactDetails } from '@/lib/contactDetails'
import { canonicalAlternates } from '@/lib/seo'
import { BreadcrumbJsonLd } from '@/components/BreadcrumbJsonLd'

// Dynamically generate SEO Metadata using the CMS SEO fields
export async function generateMetadata(): Promise<Metadata> {
  const cmsData = await fetchContactPageData();
  const seo = cmsData?.seo;

  if (!seo) {
    return {
      title: 'Contact Us | Ritesh Arora & Associates',
      description: 'Get in touch for enquiries, service requests, or to book a consultation.',
      alternates: canonicalAlternates('/contact'),
    };
  }

  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    keywords: seo.keywords,
    alternates: canonicalAlternates('/contact', seo.canonicalURL || seo.canonicalUrl),
    robots: seo.metaRobots || undefined
  };
}

export default async function ContactPage() {
  const cmsData = await fetchContactPageData();

  if (!cmsData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-slate-800">
        <p className="text-lg font-medium">Please set up and publish Contact page content in Strapi.</p>
      </div>
    );
  }

  const contactDetails = resolveContactDetails(cmsData)

  const heroProps = {
    title: contactDetails.bannerTitle,
    description: contactDetails.bannerSubtitle,
  }

  const contentProps = {
    officeAddressTitle: contactDetails.officeAddressTitle,
    officeAddress: contactDetails.officeAddress,
    contactDetailsTitle: contactDetails.contactDetailsTitle,
    phone: contactDetails.phone,
    officeHoursTitle: contactDetails.officeHoursTitle,
    officeHours: contactDetails.officeHours,
    formTitle: contactDetails.formTitle,
    formDescription: contactDetails.formDescription,
  }

  return (
    <>
      <BreadcrumbJsonLd pathname="/contact" />
      <main className="bg-slate-50 min-h-screen flex flex-col">
        <ContactHero {...heroProps} />
        <ContactContent {...contentProps} />
      </main>
    </>
  );
}
