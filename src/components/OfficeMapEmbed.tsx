'use client'

import { useState } from 'react'
import { OFFICE_LOCATION } from '@/lib/officeLocation'

interface OfficeMapEmbedProps {
  className?: string
}

/** D20: click-to-load map facade — iframe not fetched until the user opts in. */
export function OfficeMapEmbed({ className = 'w-full h-80' }: OfficeMapEmbedProps) {
  const [active, setActive] = useState(false)

  return (
    <div
      className={`${className} map-facade relative overflow-hidden rounded-xl border border-slate-300 shadow-sm`}
    >
      {active ? (
        <iframe
          title={`${OFFICE_LOCATION.name} office location`}
          src={OFFICE_LOCATION.mapsEmbedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="map-facade-button absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-3 bg-[#e8eef3] px-6 text-center transition hover:bg-[#dfe7ee]"
          aria-label={`Load map for ${OFFICE_LOCATION.name}`}
        >
          <span className="rounded-full bg-[#0b293d] px-5 py-2.5 text-sm font-semibold text-white shadow-sm">
            Load Google Map
          </span>
          <span className="max-w-sm text-sm text-slate-600">
            {OFFICE_LOCATION.cityLabel} · click to view interactive map
          </span>
          <a
            href={OFFICE_LOCATION.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-sm font-medium text-[#F19020] underline-offset-2 hover:underline"
          >
            Open in Google Maps
          </a>
        </button>
      )}
    </div>
  )
}
