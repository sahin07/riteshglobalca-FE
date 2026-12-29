/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  // Keep unoptimized for standalone Docker reliability; static assets are pre-compressed to WebP.
  images: {
    unoptimized: true,
    formats: ['image/webp', 'image/avif'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'riteshglobalca.com',
        pathname: '/strapi/**',
      },
    ],
  },
  output: 'standalone',
  async headers() {
    const longCache = 'public, max-age=31536000, immutable'
    const shortCache = 'public, max-age=3600, stale-while-revalidate=86400'
    return [
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|gif|ico|woff|woff2)',
        headers: [{ key: 'Cache-Control', value: longCache }],
      },
      {
        source: '/_next/static/:path*',
        headers: [{ key: 'Cache-Control', value: longCache }],
      },
      {
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: longCache }],
      },
      {
        source: '/pdfs/:path*',
        headers: [{ key: 'Cache-Control', value: shortCache }],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Content-Security-Policy-Report-Only',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data:",
              "connect-src 'self' https://riteshglobalca.com https://www.google-analytics.com https://www.googletagmanager.com https://region1.google-analytics.com",
              "frame-src https://www.google.com https://maps.google.com https://www.googletagmanager.com",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join('; '),
          },
        ],
      },
      {
        source: '/llms.txt',
        headers: [{ key: 'Content-Type', value: 'text/plain; charset=utf-8' }],
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.riteshglobalca.com' }],
        destination: 'https://riteshglobalca.com/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
