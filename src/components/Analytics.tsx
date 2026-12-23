'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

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

/** Click/submit listeners that push conversion events into GTM dataLayer. */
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

  return null
}

export function trackWhatsAppClick() {
  trackClickTarget('https://wa.me/')
}
