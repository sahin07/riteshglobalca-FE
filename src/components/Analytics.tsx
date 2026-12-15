'use client'

import Script from 'next/script'
import { useEffect } from 'react'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

function pushEvent(event: string, params?: Record<string, string>) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...params })
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, params)
  }
}

function trackClickTarget(href: string) {
  const lower = href.toLowerCase()
  if (lower.startsWith('tel:')) {
    pushEvent('phone_click', { link_url: href })
    return
  }
  if (lower.startsWith('mailto:')) {
    pushEvent('email_click', { link_url: href })
    return
  }
  if (lower.includes('wa.me') || lower.includes('whatsapp')) {
    pushEvent('whatsapp_click', { link_url: href })
    return
  }
  if (lower.includes('brochure') || lower.endsWith('.pdf')) {
    pushEvent('brochure_download', { link_url: href })
  }
}

/** GTM (preferred) or GA4 gtag, plus click listeners for conversion events. */
export function Analytics() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest?.('a') as HTMLAnchorElement | null
      if (!anchor?.href) return
      trackClickTarget(anchor.href)
    }

    const onSubmit = (event: Event) => {
      const form = event.target as HTMLFormElement | null
      if (!form || form.tagName !== 'FORM') return
      pushEvent('form_submit', {
        form_id: form.id || form.getAttribute('name') || 'contact_form',
      })
    }

    document.addEventListener('click', onClick, true)
    document.addEventListener('submit', onSubmit, true)
    return () => {
      document.removeEventListener('click', onClick, true)
      document.removeEventListener('submit', onSubmit, true)
    }
  }, [])

  if (!GTM_ID && !GA_ID) return null

  return (
    <>
      {GTM_ID ? (
        <Script id="gtm-init" strategy="afterInteractive">{`
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');
        `}</Script>
      ) : null}

      {!GTM_ID && GA_ID ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">{`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');
          `}</Script>
        </>
      ) : null}
    </>
  )
}

export function GtmNoscript() {
  if (!GTM_ID) return null
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
        title="Google Tag Manager"
      />
    </noscript>
  )
}

export function trackWhatsAppClick() {
  trackClickTarget('https://wa.me/')
}
