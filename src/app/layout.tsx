import type { Metadata, Viewport } from 'next'
import { Montserrat } from 'next/font/google'
import '../styles/globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { FloatingChat } from '@/components/FloatingChat'
import { ScrollReveal } from '@/components/ScrollReveal'
import { Analytics } from '@/components/Analytics'
import { GtmHeadScript, GtmNoscript } from '@/components/Gtm'
import { SharedNewsletter } from '@/components/shared/SharedNewsletter'
import { SITE_URL } from '@/lib/seo'
import { SitewideJsonLd } from '@/components/SitewideJsonLd'
import { getServices, getMainModules, getServiceCategories, getServiceSubcategories, getBlogPosts, getHeader, getFooter, getBlogSubscribe } from '@/lib/strapi'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
  preload: true,
})

const DEFAULT_TITLE = 'Chartered Accountant in Amritsar | Ritesh Arora & Associates'
const DEFAULT_DESCRIPTION =
  'Trusted CA firm in Amritsar for audit, income tax, GST and company registration. Talk to Ritesh Arora & Associates today.'

export const metadata: Metadata = {
  title: {
    default: DEFAULT_TITLE,
    template: '%s | Ritesh Arora & Associates'
  },
  description: DEFAULT_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  // Do NOT set a sitewide canonical here — child pages would inherit the homepage URL.
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    type: 'website',
    url: SITE_URL,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Ritesh Arora & Associates'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION
  },
  robots: {
    index: true,
    follow: true
  }
}

export const viewport: Viewport = {
  themeColor: '#F19020'
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [mainModules, categories, subcategories, services, blogs, header, footer, subscribe] = await Promise.all([
    getMainModules(),
    getServiceCategories(),
    getServiceSubcategories(),
    getServices(),
    getBlogPosts(),
    getHeader(),
    getFooter(),
    getBlogSubscribe(),
  ])

  return (
    <html lang="en" className={montserrat.variable} suppressHydrationWarning>
      <head>
        <GtmHeadScript />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var r=document.documentElement;r.classList.add('reveal-pending');setTimeout(function(){r.classList.remove('reveal-pending')},4000)}",
          }}
        />
      </head>
      <body className="font-sans bg-slate-950 text-white antialiased overflow-x-hidden">
        <GtmNoscript />
        <SitewideJsonLd />
        <div className="header-offset">
          <Navbar 
            mainModules={mainModules} 
            categories={categories} 
            subcategories={subcategories} 
            services={services} 
            blogs={blogs}
            header={header}
          />
        </div>
        {children}
        {/* Temporarily hidden site-wide newsletter
        <SharedNewsletter
          title={subscribe?.subscribeTitle}
          description={subscribe?.subscribeDisclaimer}
          placeholder={subscribe?.subscribePlaceholder}
          buttonText={subscribe?.subscribeButtonText}
        />
        */}
        <div className="">
          <Footer footer={footer} />
        </div>
        <FloatingChat />
        <ScrollReveal />
        <Analytics />
      </body>
    </html>
  )
}
