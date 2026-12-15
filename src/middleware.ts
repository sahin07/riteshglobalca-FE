import { NextRequest, NextResponse } from 'next/server'

const APEX_HOST = 'riteshglobalca.com'

/**
 * D16: single-hop redirects — www → apex, force https host normalization.
 * (TLS termination may already happen at the reverse proxy; this covers Host header.)
 */
export function middleware(request: NextRequest) {
  const host = request.headers.get('host')?.toLowerCase() || ''
  const hostname = host.split(':')[0]

  if (hostname === `www.${APEX_HOST}`) {
    const url = request.nextUrl.clone()
    url.hostname = APEX_HOST
    url.protocol = 'https:'
    return NextResponse.redirect(url, 301)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Skip Next internals and static files with long-cache headers.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map)$).*)',
  ],
}
